let helper = new OffscreenCanvas(1, 1).getContext('2d');
function XYIndex(x, y, width) {
	return y * width + x;
}

export class Drawable {
	constructor(game, graphic, palette) {
		this.game = game;
		this.graphic = graphic;
		this.palette = palette;
		this.x = 0;
		this.y = 0;
		this.frame = 0;
	}

	draw() {
		const data = this.game.graphics[this.graphic];
		const image = new ImageData(16 * (data[0] + 1), 16 * (data[1] + 1));
		const frames = data[2];
		let pixels = new Uint32Array(image.data.buffer);
		for (let y = 0; y < image.height; y++){
			for (let x = 0; x < image.width; x++){
				pixels[XYIndex(x, y, image.width)] = this.game.palettes[this.palette][data[XYIndex(x + (this.frame * image.width), y, (frames + 1) * image.width) + 3]];
			}
		}
		helper.canvas.width = image.width;
		helper.canvas.height = image.height;
		helper.putImageData(image, 0, 0);
		this.game.context.drawImage(helper.canvas, this.x, this.y);
	}
}
