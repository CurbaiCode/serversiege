import { Drawable, XYIndex } from '/scripts/drawable.js';

export class Tilemap extends Drawable {
	constructor(game, graphic, x, y) {
		super(game, graphic, 0, x, y);
		this.map = null;
		this.tiles = [];

		this.updateMap();
	}

	updateMap() {
		this.map = this.game.maps[this.game.level];
		let map = this.map;
		if (map == null) {
			this.game.loadAsset('map', this.game.level, () => { this.updateMap(); });
			map = [];
		}
		for (let y = 0; y < map[1]; y++) {
			for (let x = 0; x < map[0]; x++) {
				let tile = map[XYIndex(x, y, map[0]) + 2];
				if (tile != 0) this.tiles.push(new Drawable(this.game, this.graphic, Math.floor(tile / 10), x, y, (tile % 10) - 1));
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
