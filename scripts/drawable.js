export function XYIndex(x, y, width) {
	return y * width + x;
}

export class Drawable {
	constructor(game, graphic, palette, x, y, frame) {
		this.game = game;
		this.graphic = graphic;
		this.palette = palette;
		this.x = x || 0;
		this.y = y || 0;
		this.direction = 1;
		this.frame = frame || 0;
		this.cache = null;
	}

	updateGraphic() {
		let data = this.game.graphics[this.graphic];
		let frame = this.frame;
		if (data == null) {
			this.game.loadAsset('sprite', this.graphic, () => { this.updateGraphic(); });
			data = this.game.graphics.test;
			frame = 0;
		}
		const image = new ImageData(16 * (data[0] + 1), 16 * (data[1] + 1));
		let pixels = new Uint32Array(image.data.buffer);
		const frames = data[2];
		for (let iy = 0; iy < image.height; iy++) {
			for (let ix = 0; ix < image.width; ix++) {
				frame = (frame > frames) ? frames : frame;
				pixels[XYIndex(ix, iy, image.width)] = this.game.palettes[this.palette][data[XYIndex(ix + (frame * image.width), iy, (frames + 1) * image.width) + 3]];
			}
		}
		this.cache = new OffscreenCanvas(image.width, image.height).getContext('2d');
		this.cache.putImageData(image, 0, 0);
	}

	draw(x, y) {
		const trueX = Math.floor((x != null) ? x : this.x);
		const trueY = Math.floor((y != null) ? y : this.y);
		let data = this.game.graphics[this.graphic];
		if (data == null) {
			data = this.game.graphics.test;
		}
		// Return if out of bounds
		if (trueX > this.game.context.canvas.width) return;
		if (trueX < (-16 * (data[0] + 1))) return;
		if (trueY > this.game.context.canvas.height) return;
		if (trueY < (-16 * (data[1] + 1))) return;
		if (this.cache == null) this.updateGraphic();
		const width = (this.direction == -1) ? trueX + this.cache.canvas.width : trueX ;
		if (this.direction == -1) {
    	this.game.context.setTransform(-1, 0, 0, 1, trueX + this.cache.canvas.width, trueY);
    	this.game.context.drawImage(this.cache.canvas, 0, 0);
    	this.game.context.setTransform(1, 0, 0, 1, 0, 0);
		} else {
    	this.game.context.drawImage(this.cache.canvas, trueX, trueY);
		}
	}
}
