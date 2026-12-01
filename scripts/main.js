import { Game } from '/scripts/game.js';

const context = document.getElementById('game').getContext('2d');
function orient() {
	if (window.screen.orientation.type.startsWith('portrait')) {
		context.canvas.classList.add('portrait');
		context.canvas.width = 224;
		context.canvas.height = 352;
	} else {
		context.canvas.classList.remove('portrait');
		context.canvas.width = 352;
		context.canvas.height = 224;
	}
}

orient();
screen.orientation.addEventListener('change', orient);

let game = new Game(context);

const MAX_FPS = 60;
const FRAME_INTERVAL = 1000 / MAX_FPS;
let previousTime = 0;

function main(currentTime) {
	window.requestAnimationFrame(main);

	const deltaTime = currentTime - previousTime;
	if (deltaTime >= FRAME_INTERVAL) {
		game.update();
		// Synchronize next frame
		previousTime = currentTime - (deltaTime % FRAME_INTERVAL);
	}
	game.draw();
}

main();
