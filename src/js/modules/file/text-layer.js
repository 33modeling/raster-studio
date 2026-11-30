import app from '../../app.js';

export default class TextLayerFile {
	open() {
		const picker = document.createElement('input');
		picker.type = 'file';
		picker.accept = '.txt,text/plain';
		picker.onchange = async () => {
			const file = picker.files[0];
			if (!file) return;
			try {
				const lines = (await file.text()).replace(/\r\n?/g, '\n').split('\n');
				if (!lines.some(line => line.trim())) throw new Error('파일에 텍스트가 없습니다.');
				await app.Layers.insert({
					name: file.name, type: 'text', is_vector: true, x: 0, y: 0,
					width: app.Config.WIDTH, height: app.Config.HEIGHT,
					params: {boundary: 'box', kerning: 'metrics', text_direction: 'ltr', wrap_direction: 'ttb', halign: 'left', valign: 'top', wrap: 'letter'},
					render_function: ['text', 'render'],
					data: lines.map(text => [{text, meta: {}}])
				}, false);
			} catch (error) {
				alert('텍스트 레이어 열기 실패 · ' + error.message);
			}
		};
		picker.click();
	}
}
