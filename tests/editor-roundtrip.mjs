import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base = process.cwd();
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--no-sandbox']});
try{
const p=await browser.newPage({offline:true,viewport:{width:1440,height:900}});
p.setDefaultTimeout(15000);
const pageErrors=[];
p.on('pageerror',e=>pageErrors.push(e.message));
p.on('dialog',async d=>{console.log('DIALOG',d.message());await d.accept()});
await p.goto('file://'+base+'/index.html');
await p.waitForFunction(()=>window.AppConfig?.layer);
await p.addScriptTag({path:base+'/node_modules/ag-psd/dist/bundle.js'});
const bytes=await p.evaluate(()=>{
 const surface=color=>{const c=document.createElement('canvas');c.width=c.height=16;const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,16,16);return c};
 return Array.from(new Uint8Array(agPsd.writePsd({width:16,height:16,canvas:surface('red'),children:[{name:'Red',canvas:surface('red')},{name:'Blue',canvas:surface('blue'),hidden:true,opacity:0.5}]})));
});
async function menu(label){await p.locator('#main_menu_0_0').click();await p.getByText(label,{exact:true}).last().click()}
async function file(label,name,mimeType,buffer){const event=p.waitForEvent('filechooser');await menu(label);await (await event).setFiles({name,mimeType,buffer})}
await file('PSD 열기','in.psd','application/octet-stream',Buffer.from(bytes));
await p.waitForFunction(()=>AppConfig.layers.some(x=>x.name==='Blue'));
await p.evaluate(async()=>await Layers.select(AppConfig.layers.find(x=>x.name==='Blue').id));
const visibility=()=>p.evaluate(()=>Object.fromEntries(AppConfig.layers.map(x=>[x.name,!!x.visible])));
const isolate=async()=>{
 await p.locator('#main_menu_0_4').click();
 await p.getByText('선택 레이어만 보기',{exact:true}).last().click();
};
assert.deepEqual(await visibility(),{Blue:false,Red:true});
await isolate();
await p.waitForFunction(()=>AppConfig.layers.every(x=>x.visible===(x.name==='Blue')));
assert.deepEqual(await visibility(),{Blue:true,Red:false});
await isolate(); // 이미 선택 레이어만 보이면 새 실행 취소 항목을 추가하지 않는다.
await p.evaluate(()=>State.undo_action());
assert.deepEqual(await visibility(),{Blue:false,Red:true});
console.log('PASS isolated a hidden layer, repeated action was a no-op, single undo restored visibility.');
const download=p.waitForEvent('download');await menu('PSD 저장');const out=await fs.readFile(await (await download).path());
const data=await p.evaluate(b=>{const d=agPsd.readPsd(new Uint8Array(b));return {size:[d.width,d.height],children:d.children.map(l=>[l.name,!!l.hidden,Math.round(l.opacity*255),...l.canvas.getContext('2d').getImageData(5,5,1,1).data]),pixel:[...d.canvas.getContext('2d').getImageData(5,5,1,1).data]}},[...out]);
assert.deepEqual(data,{size:[16,16],children:[['Red',false,255,255,0,0,255],['Blue',true,128,0,0,255,255]],pixel:[255,0,0,255]});
await file('텍스트 파일을 레이어로','words.txt','text/plain',Buffer.from('Hello\n안녕'));
await p.waitForFunction(()=>AppConfig.layer.type==='text');
assert.deepEqual(await p.evaluate(()=>AppConfig.layer.data.map(l=>l[0].text)),['Hello','안녕']);
const vertical = await p.evaluate(() => {
  const layer = { ...AppConfig.layer, x:0, y:0, width:240, height:240,
    params:{ ...AppConfig.layer.params, text_direction:'ttb', wrap_direction:'ltr' } };
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  Layers.render_object(ctx, layer);
  return ctx.getImageData(0,0,256,256).data.some((value,index) => index%4===3 && value>0);
});
assert.equal(vertical, true, 'mixed Korean and English vertical text paints glyphs');
const pointers = await p.evaluate(() => {
  const tracker = document.getElementById('mouse');
  const point = new Touch({identifier:1, target:document.body, clientX:28, clientY:56});
  for (const type of ['touchstart','touchend']) {
    document.body.dispatchEvent(new TouchEvent(type, {
      touches:type==='touchstart' ? [point] : [], changedTouches:[point], bubbles:true,
    }));
  }
  tracker.id = 'isolated-mouse';
  try {
    return [40,100].map(clientX => {
      const event = { bubbles:true, clientX, clientY:56 };
      document.body.dispatchEvent(new MouseEvent('mousedown', event));
      const { x, click_x, is_drag } = AppConfig.mouse;
      document.body.dispatchEvent(new MouseEvent('mouseup', event));
      return [x, click_x, is_drag];
    });
  } finally { tracker.id = 'mouse'; }
});
assert.notEqual(pointers[0][0], pointers[1][0], 'each pointer press is sampled');
for (const [x, clickX, dragging] of pointers) {
  assert.equal(clickX, x);
  assert.equal(dragging, true);
}
assert.deepEqual(pageErrors, []);
console.log('PASS PSD open/save pixel, order, visibility, opacity; editable text import.');
}finally{await browser.close()}
