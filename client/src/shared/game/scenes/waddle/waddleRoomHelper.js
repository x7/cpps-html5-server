import { launchLoadingScene } from "../loadingHelper.js";
import { refreshWaddle } from "./waddleSceneHelper.js";

export function prepareWaddles(scene, setup) {
	scene.waddleGame = setup.game;
	scene.waddleSetups = setup.waddles;
	scene.waddleSeatImages = setup.seatImages ?? {};
	scene.waddleWidget = setup.widget;
	scene.waddles = {};
	scene.activeWaddle = null;
	scene.leftForGame = false;
}

export function canJoinWaddle(scene, id) {
	const seats = scene.waddles[id];

	return scene.activeWaddle == null && seats != null && seats.includes(null);
}

export function updateWaddle(scene, id, seats) {
	scene.waddles[id] = seats;
	const images = scene.waddleSeatImages[id] ?? [];
	images.forEach((image, seat) => {
		image.visible = seats[seat] != null;
	});

	if(scene.sceneManager.isActive(scene.waddleWidget)) {
		refreshWaddle(scene.sceneManager.get(scene.waddleWidget));
	}
}

export function takeSeat(scene, id, seat) {
	scene.activeWaddle = { id, seat };
	scene.sceneManager.launch(scene.waddleWidget, { room: scene, waddle: id, title: scene.waddleGame.title });

	return scene.waddleSetups[id].seats[seat];
}

export function leaveSeat(scene) {
	const { id, seat } = scene.activeWaddle;
	const { seats, stepOff } = scene.waddleSetups[id];
	scene.activeWaddle = null;

	return { x: seats[seat].x + stepOff.x, y: seats[seat].y + stepOff.y };
}

export function launchWaddleGame(scene, packet) {
	const game = scene.waddleGame;
	scene.activeWaddle = null;
	scene.leftForGame = true;
	scene.sceneManager.stop(scene.waddleWidget);
	if(game.loading != null) {
		launchLoadingScene(scene.sceneManager, game.loading);
	}

	scene.sceneManager.launch(game.scene, {
		room: scene.scene.key,
		waddle: packet.waddle,
		seat: packet.seat,
		mode: packet.mode,
		players: packet.players
	});
}
