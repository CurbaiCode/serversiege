export class Game {
	constructor(context) {
		this.context = context;
		this.palettes = [];
		this.graphics = {
			'test': [0,0,1,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,0,1,2,2,3,3,3,3,3,1,0,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,0,0,4,5,2,4,4,5,5,6,5,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,6,6,6,6,2,2,6,6,5,6,4,6,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,6,6,6,6,5,6,6,5,5,6,4,6,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,5,5,5,5,5,6,6,6,6,6,5,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,0,6,6,6,6,6,6,6,6,5,0,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,0,1,3,7,3,3,7,7,3,3,3,1,0,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,0,1,3,7,3,3,7,7,1,3,3,1,6,4,0,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,4,6,1,2,7,7,2,2,7,1,1,6,6,6,4,
			1,1,1,2,2,3,3,4,4,5,5,6,6,7,7,7,0,4,6,7,2,7,7,2,2,7,7,7,4,6,4,0,
			7,7,7,0,0,5,5,0,0,3,3,0,0,1,1,1,0,0,3,3,3,7,7,7,7,7,7,7,7,3,1,0,
			3,3,3,3,1,1,1,7,7,7,5,5,5,0,0,0,0,0,1,3,3,3,7,7,7,7,7,7,7,3,1,0,
			3,3,3,3,1,1,1,7,7,7,5,5,5,0,0,0,0,0,0,1,3,3,3,7,0,0,7,3,3,3,1,0,
			3,3,3,3,1,1,1,7,7,7,5,5,5,0,0,0,0,0,0,0,1,1,1,1,0,0,1,1,1,1,0,0]
		};
		this.drawables = [];
	}

	loadAsset(type, asset, callback) {
		let path = '/assets/';
		switch (type) {
			case 'sprite':
				path += 'sprites/' + asset + '.csg';
				break;
			default:
				return;
		}
		fetch(path).then(response => response.arrayBuffer()).then(data => {
			const raw = new Uint8Array(data);
      let binary = '';
      for (let bytes of raw) {
          binary += bytes.toString(2).padStart(8, '0');
      }
			var graphic = binary.match(/.{1,3}/g);
      for (let octal in graphic) {
          graphic[octal] = parseInt(graphic[octal], 2);
      }
			this.graphics[asset] = graphic;
			callback();
		});
	}

	update() {}

	draw() {
		this.context.fillStyle = "#2e222f";
		this.context.fillRect(0, 0, this.context.canvas.width, this.context.canvas.height);
		for (let drawable of this.drawables) {
			drawable.draw();
		}
	}
}
