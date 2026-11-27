import { Game } from '/scripts/game.js';

const context = document.getElementById('game').getContext('2d');

let game = new Game(context);

const MAX_FPS = 60;
const FRAME_INTERVAL = 1000 / MAX_FPS;
let previousTime = 0;

function main(currentTime) {
	window.requestAnimationFrame(main);

	const deltaTime = currentTime - previousTime;
	if (deltaTime >= FRAME_INTERVAL) {
		game.update(currentTime);
		// Synchronize next frame
		previousTime = currentTime - (deltaTime % FRAME_INTERVAL);
	}
	game.draw();
}

main();
