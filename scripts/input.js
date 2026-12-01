export class Input {
	constructor(canvas) {
		this.canvas = canvas;
		this.pointer = { 'x': 0, 'y': 0, 'down': false };

		canvas.addEventListener('pointerdown', (e) => {
			const rect = canvas.getBoundingClientRect();
      this.pointer.x = (e.clientX - rect.left) * canvas.width / rect.width;
      this.pointer.y = (e.clientY - rect.top) * canvas.height / rect.height;
      this.pointer.down = true;
      this.onDown?.(this.pointer.x, this.pointer.y);
		});
		canvas.addEventListener('pointerup', () => { this.pointer.down = false; });
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.pointer.x = (e.clientX - rect.left) * canvas.width / rect.width;
      this.pointer.y = (e.clientY - rect.top) * canvas.height / rect.height;
    });
    canvas.addEventListener('pointerleave', () => {
    	this.pointer.down = false;
    });
	}

	onDown = null; // callback: (x, y) => void
}
