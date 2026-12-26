import app from './../../app.js';
import config from './../../config.js';
import Base_layers_class from './../../core/base-layers.js';

class Layer_visibility_class {

	constructor() {
		this.Base_layers = new Base_layers_class();
	}

	// 현재 레이어를 표시하고 나머지만 숨긴다. 한 번의 실행 취소로 원래 조합을 복원한다.
	isolate() {
		if (!config.layer || !config.layers.some(layer => layer.id === config.layer.id)) return;
		const selected = config.layer.id;
		const changes = config.layers
			.filter(layer => Boolean(layer.visible) !== (layer.id === selected))
			.map(layer => new app.Actions.Toggle_layer_visibility_action(layer.id));
		if (!changes.length) return;
		return app.State.do_action(
			new app.Actions.Bundle_action('isolate_layer', '선택 레이어만 보기', changes)
		);
	}

	toggle() {
		app.State.do_action(
			new app.Actions.Toggle_layer_visibility_action(config.layer.id)
		);
	}

}

export default Layer_visibility_class;