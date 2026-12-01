import { Drawable } from '/scripts/drawable.js';

export class Tilemap extends Drawable {
	constructor(game, graphic, x, y) {
		super(game, graphic, 0, x, y);
		this.map = game.maps[game.level];
		this.tiles = [];

		for (let y = 0; y < this.map.length; y++) {
			for (let x = 0; x < this.map[y].length; x++) {
				if (this.map[y][x] != 0) this.tiles.push(new Drawable(this.game, this.graphic, Math.floor(this.map[y][x] / 10), x, y, (this.map[y][x] % 10) - 1));
			}
		}

		this.game.drawables.push(this);
	}

	draw() {
		for (let tile of this.tiles) {
			tile.draw(tile.x * 16 + this.x, tile.y * 16 + this.y);
		}
	}
}
