import { readPsd, writePsd } from 'ag-psd';
import { saveAs } from 'file-saver';
import app from '../../app.js';

const blend = {normal: 'source-over', multiply: 'multiply', screen: 'screen', overlay: 'overlay', darken: 'darken', lighten: 'lighten', difference: 'difference', exclusion: 'exclusion', hue: 'hue', saturation: 'saturation', color: 'color', luminosity: 'luminosity', 'soft light': 'soft-light', 'hard light': 'hard-light', 'color dodge': 'color-dodge', 'color burn': 'color-burn'};

function surface(width, height) {
	const canvas = document.createElement('canvas');
	canvas.width = width;
	canvas.height = height;
	return canvas;
}

export default class File_psd {
	open() {
		const picker = document.createElement('input');
		picker.type = 'file';
		picker.accept = '.psd';
		picker.onchange = async () => {
			if (!picker.files.length) return;
			try {
				await this.importDocument(await picker.files[0].arrayBuffer());
			} catch (error) {
				alert('PSD 열기 실패 · ' + error.message);
			}
		};
		picker.click();
	}

	async importDocument(buffer) {
		const psd = readPsd(buffer);
		let layers = psd.children || [];
		const composite = !layers.length || layers.some(layer => layer.children || layer.mask || layer.vectorMask || layer.adjustment || layer.effects || layer.clipping || !(layer.blendMode in blend) || !layer.canvas);
		if (composite) {
			if (!psd.canvas) throw new Error('합성 미리보기가 없습니다.');
			if (!confirm('이 파일은 합성 이미지 한 장으로 열립니다. 계속할까요?')) return;
			layers = [{name: '합성 이미지', canvas: psd.canvas}];
		}
		const project = {info: {version: VERSION, width: psd.width, height: psd.height, layer_active: layers.length, guides: []}, layers: [], data: []};
		layers.forEach((layer, index) => {
			const id = index + 1;
			project.layers.push({id, order: id, name: layer.name || '레이어 ' + id, type: 'image', x: layer.left || 0, y: layer.top || 0, width: layer.canvas.width, height: layer.canvas.height, opacity: (layer.opacity ?? 1) * 100, visible: !layer.hidden, composition: blend[layer.blendMode] || 'source-over'});
			project.data.push({id, data: layer.canvas.toDataURL('image/png')});
		});
		await app.FileOpen.load_json(project);
	}

	save() {
		try {
			const {WIDTH: width, HEIGHT: height} = app.Config;
			const canvas = surface(width, height);
			app.Layers.convert_layers_to_canvas(canvas.getContext('2d'), null, false);
			const children = app.Layers.get_sorted_layers().reverse().map(layer => {
				const mode = Object.keys(blend).find(key => blend[key] === layer.composition);
				if (!mode) throw new Error('지원하지 않는 혼합 모드 · ' + layer.composition);
				const pixels = surface(width, height);
				app.Layers.render_object(pixels.getContext('2d'), {...layer, visible: true, opacity: 100, composition: 'source-over'});
				return {name: layer.name, canvas: pixels, hidden: !layer.visible, opacity: layer.opacity / 100, blendMode: mode};
			});
			saveAs(new Blob([writePsd({width, height, canvas, children})], {type: 'image/vnd.adobe.photoshop'}), 'Raster Studio.psd');
		} catch (error) {
			alert('PSD 저장 실패 · ' + error.message);
		}
	}
}
