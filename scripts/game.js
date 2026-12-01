import { Input } from '/scripts/input.js';
import { Tilemap } from '/scripts/tilemap.js';

export class Game {
	constructor(context) {
		this.context = context;
		this.colors = {
			'alpha': 0x00000000,
			'copper': [0xFF2f222e, 0xFF46353e, 0xFF655562, 0xFF6c6c96, 0xFF7a94ab],
			'metal': [0xFF624f69, 0xFF8a707f, 0xFFb2ab9b, 0xFFd0dcc7],
			'white': 0xFFffffff,
			'red': [0xFF27276e, 0xFF3138b3, 0xFF364fea, 0xFF4a7df5],
			'orange': [0xFF3423ae, 0xFF3b3be8, 0xFF1d6bfb, 0xFF1796f7, 0xFF2bc2f9],
			'brown': [0xFF45307a, 0xFF39459e, 0xFF3d68cd, 0xFF4e90e6, 0xFF54b9fb],
			'lime': [0xFF243e4c, 0xFF336667, 0xFF47a9a2, 0xFF4be0d5, 0xFF86fffb],
			'green': [0xFF4c5a16, 0xFF639023, 0xFF73bc1e, 0xFF69db91, 0xFF6cdfcd],
			'olive': [0xFF383631, 0xFF4a4e37, 0xFF647e54, 0xFF84a992, 0xFF90bab2],
			'cyan': [0xFF655e0b, 0xFF8f8a0b, 0xFF9baf0e, 0xFFb9e130, 0xFFe2f88f],
			'blue': [0xFF533332, 0xFF774a48, 0xFFb4654d, 0xFFe69b4d, 0xFFffd38f],
			'purple': [0xFF3f2945, 0xFF753e6b, 0xFFa95e90, 0xFFf384a8, 0xFFedadea],
			'magenta': [0xFF543c75, 0xFF6f4ba2, 0xFF7f65cf, 0xFF9980ed],
			'pink': [0xFF5d1c83, 0xFF5424c3, 0xFF784ff0, 0xFF8181f6, 0xFF90a7fc, 0xFFb0cbf]
		};
		this.palettes = [
			[this.colors['alpha'], this.colors['green'][1], this.colors['white'], this.colors['green'][2], this.colors['pink'][3], this.colors['brown'][0], this.colors['pink'][4], this.colors['blue'][1]],
			[this.colors['alpha'], this.colors['red'][1], this.colors['white'], this.colors['red'][2], this.colors['pink'][3], this.colors['brown'][0], this.colors['pink'][4], this.colors['blue'][1]]
		];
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
		this.level = 0;
		this.maps = [
			[ [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 4, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 1, 2, 4, 4, 4, 5, 0, 0, 0, 0, 0, 0, 1],
				[ 1, 3, 6, 0, 0, 3, 0,13,13, 0,13, 0, 0, 3,13, 0, 3, 1, 1, 1, 1, 1, 1, 2, 4, 0,13, 0, 0, 0, 7, 1],
				[ 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 2, 1, 1],
				[ 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
				[ 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] ]
		];
		this.tilemap = new Tilemap(this, 'test');
		this.input = new Input(this.context.canvas);
		this.move = { 'x': null, 'y': null, 'px': null, 'py': null};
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

	update() {
		if (this.input.pointer.down) {
			if (this.move.x == null) {
				this.move.x = this.tilemap.x;
				this.move.y = this.tilemap.y;
				this.move.px = this.input.pointer.x;
				this.move.py = this.input.pointer.y;
			}
			this.tilemap.x = Math.min(0, Math.max(this.move.x + this.input.pointer.x - this.move.px, -this.tilemap.map[0].length * 16 + this.context.canvas.width));
			this.tilemap.y = Math.min(0, Math.max(this.move.y + this.input.pointer.y - this.move.py, -this.tilemap.map.length * 16 + this.context.canvas.height));
		} else {
			this.move.x = null;
			this.move.y = null;
			this.move.px = null;
			this.move.py = null;
		}
	}

	draw() {
		this.context.fillStyle = "#2e222f";
		this.context.fillRect(0, 0, this.context.canvas.width, this.context.canvas.height);
		for (let drawable of this.drawables) {
			drawable.draw();
		}
	}
}
