import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base = process.cwd();
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--no-sandbox']});
try{
const p=await browser.newPage({viewport:{width:1440,height:900}});
p.setDefaultTimeout(7000);
p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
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
const download=p.waitForEvent('download');await menu('PSD 저장');const out=await fs.readFile(await (await download).path());
const data=await p.evaluate(b=>{const d=agPsd.readPsd(new Uint8Array(b));return {size:[d.width,d.height],children:d.children.map(l=>[l.name,!!l.hidden,Math.round(l.opacity*255),...l.canvas.getContext('2d').getImageData(5,5,1,1).data]),pixel:[...d.canvas.getContext('2d').getImageData(5,5,1,1).data]}},[...out]);
assert.deepEqual(data,{size:[16,16],children:[['Red',false,255,255,0,0,255],['Blue',true,128,0,0,255,255]],pixel:[255,0,0,255]});
await file('텍스트 파일을 레이어로','words.txt','text/plain',Buffer.from('Hello\n안녕'));
await p.waitForFunction(()=>AppConfig.layer.type==='text');
assert.deepEqual(await p.evaluate(()=>AppConfig.layer.data.map(l=>l[0].text)),['Hello','안녕']);
console.log('PASS PSD open/save pixel, order, visibility, opacity; editable text import.');
}finally{await browser.close()}
