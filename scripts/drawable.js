function XYIndex(x, y, width) {
	return y * width + x;
}

export class Drawable {
	constructor(game, graphic, palette, x, y, frame) {
		this.game = game;
		this.graphic = graphic;
		this.palette = palette;
		this.x = x || 0;
		this.y = y || 0;
		this.frame = frame || 0;
		this.frames = game.graphics[graphic][2];
		this.cache = null;
	}

	updateGraphic() {
		const data = this.game.graphics[this.graphic];
		const image = new ImageData(16 * (data[0] + 1), 16 * (data[1] + 1));
		let pixels = new Uint32Array(image.data.buffer);
		for (let iy = 0; iy < image.height; iy++) {
			for (let ix = 0; ix < image.width; ix++) {
				pixels[XYIndex(ix, iy, image.width)] = this.game.palettes[this.palette][data[XYIndex(ix + (((this.frame > this.frames) ? this.frames : this.frame) * image.width), iy, (this.frames + 1) * image.width) + 3]];
			}
		}
		this.cache = new OffscreenCanvas(image.width, image.height).getContext('2d');
		this.cache.putImageData(image, 0, 0);
	}

	draw(x, y) {
		const trueX = Math.floor((x != null) ? x : this.x);
		const trueY = Math.floor((y != null) ? y : this.y);
		const data = this.game.graphics[this.graphic];
		// Return if out of bounds
		if (trueX > this.game.context.canvas.width) return;
		if (trueX < (-16 * (data[0] + 1))) return;
		if (trueY > this.game.context.canvas.height) return;
		if (trueY < (-16 * (data[1] + 1))) return;
		if (this.cache == null) this.updateGraphic();
		this.game.context.drawImage(this.cache.canvas, trueX, trueY);
	}
}
