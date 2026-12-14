import { BaseScene } from '../../baseScene.js';
import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { createRace, FRAME_MS, getProgressX, getTileId, isFinishTile, receiveMove, startRace, tick, turn, updateTiles } from './sledracingGame.js';

const ASSET_PATH = "/shared/assets/games/sledracing";
const ATLAS = "sledracing";
const CAPTURE_KEYS = [37, 38, 39, 40];
const WAIT_FRAME = 10;
const READY_FRAME = 20;
const GO_FRAME = 68;
const START_TILES = 4;

export class SledRacingScene extends BaseScene {
	constructor(key) {
		super(key);
	}

	init(data = {}) {
		super.init(data);
		this.room = data.room;
		this.waddle = data.waddle;
		this.seat = data.seat;
		this.playerList = data.players ?? [];
		this.closing = false;
		this.ended = false;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: ATLAS,
			paths: [`${ASSET_PATH}/sledracing.json`]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.JSON,
			name: "sledracingData",
			paths: [`${ASSET_PATH}/sledracingData.json`]
		});

		this.load.audio("sledracingMusic", `${ASSET_PATH}/sledracing_music.mp3`);
	}

	createContent() {
		this.sledData = this.cache.json.get("sledracingData");
		this.createAnimations();

		// sledStage
		this.add.image(0, 0, ATLAS, "stage");

		// sledGame
		const sledGame = this.add.container(160, 80);

		// sledBackground
		const sledBackground = this.add.image(0, 0, ATLAS, "background");
		sledGame.add(sledBackground);

		// sledCover
		const sledCover = this.add.image(0, 0, ATLAS, "cover");
		sledGame.add(sledCover);

		// sledHill
		const sledHill = this.add.container(200, 400);
		sledGame.add(sledHill);

		// sledTiles
		const sledTiles = this.add.container(0, 0);
		sledHill.add(sledTiles);

		// sledPlayers
		const sledPlayers = this.add.container(0, 0);
		sledHill.add(sledPlayers);

		// sledFinish
		const sledFinish = this.add.container(0, 0);
		sledHill.add(sledFinish);

		// sledMessages
		const sledMessages = this.add.container(760, 602);

		// sledProgress
		const sledProgress = this.add.container(786.3, 51.9);

		// sledProgressBar
		const sledProgressBar = this.add.image(0, 0, ATLAS, "progress/bar");
		sledProgress.add(sledProgressBar);

		// sledExit
		const sledExit = this.add.image(1458, 52, ATLAS, "exit/up");

		// Setting global instances starts here
		this.background = sledBackground;
		this.hill = sledHill;
		this.tiles = sledTiles;
		this.playersLayer = sledPlayers;
		this.finishLayer = sledFinish;
		this.messages = this.createMessages(sledMessages);
		this.tileImages = new Map();
		this.race = createRace(this.waddle, this.seat, this.playerList, (code, y, time) => this.sendMove(code, y, time));
		this.clips = this.race.players.map((player, n) => this.createClip(player, n, sledProgress));
		this.keys = new Set();
		this.tickAccumulator = 0;
		this.messageFrame = WAIT_FRAME;
		this.messagePlaying = false;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		sledExit.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		sledExit.on("pointerover", () => {
			sledExit.setFrame("exit/over");
		});

		sledExit.on("pointerout", () => {
			sledExit.setFrame("exit/up");
		});

		sledExit.on("pointerdown", () => {
			sledExit.setFrame("exit/down");
		});

		sledExit.on("pointerup", () => {
			sledExit.setFrame("exit/over");
			this.askQuit(() => {
				this.closeGame();
			});
		});

		this.input.keyboard.addCapture(CAPTURE_KEYS);
		this.input.keyboard.on("keydown", (event) => {
			this.keys.add(event.keyCode);
			turn(this.race, this.keys);
		});

		this.input.keyboard.on("keyup", (event) => {
			this.keys.delete(event.keyCode);
		});

		this.events.once("shutdown", () => {
			this.input.keyboard.removeCapture(CAPTURE_KEYS);
		});
		// All interactive events end here

		for(let n = 0; n < START_TILES; n++) {
			this.addTile(n);
		}

		this.race.currentTile = START_TILES;
		this.race.players.forEach((player, n) => {
			this.setArtFrame(n, 1);
			this.drawPlayer(n, 0, 0);
		});

		this.showMessageFrame();
		this.updateCamera();

		this.hideWorld();
		this.music = this.sound.add("sledracingMusic", { loop: true });
		this.music.play();
		this.sceneManager.sendToTop(this.scene.key);
		this.sendReady();
	}

	createAnimations() {
		for(const [piece, count] of Object.entries(this.sledData.frames)) {
			if(count < 2 || this.anims.exists(piece)) {
				continue;
			}

			this.anims.create({
				key: piece,
				frames: Array.from({ length: count }, (_, idx) => ({ key: ATLAS, frame: `${piece}:${idx}` })),
				frameRate: 24,
				repeat: 0
			});
		}
	}

	createMessages(container) {
		const images = {};
		for(const frame of this.sledData.messages) {
			for(const entry of frame) {
				if(images[entry.piece] != null) {
					continue;
				}

				const image = this.add.sprite(0, 0, ATLAS, this.getFrameName(entry.piece));
				image.visible = false;
				if(this.sledData.frames[entry.piece] > 1) {
					image.play({ key: entry.piece, repeat: -1 });
				}

				container.add(image);
				images[entry.piece] = image;
			}
		}

		return images;
	}

	createClip(player, n, progress) {
		const container = this.add.container(0, 0);
		const shadow = this.add.image(0, 0, ATLAS, "shadow");
		const art = this.add.container(0, 0);
		const layers = this.add.container(0, 0);
		const name = this.add.text(0, -87.4, player.name, { fontFamily: "Arial", fontSize: "24px", fontStyle: "bold", color: "#000000" });
		name.setOrigin(0.5, 0);
		art.add([layers, name]);
		container.add([shadow, art]);
		this.playersLayer.add(container);

		const icon = this.add.image(0, 0, ATLAS, n === this.race.seat ? "progress/icon:1" : "progress/icon:0");
		progress.add(icon);
		if(n === this.race.seat) {
			progress.bringToTop(icon);
		}

		return { container, shadow, art, layers, icon, frame: 0 };
	}

	getFrameName(piece) {
		return this.sledData.frames[piece] > 1 ? `${piece}:0` : piece;
	}

	update(time, delta) {
		this.tickAccumulator = Math.min(this.tickAccumulator + delta, FRAME_MS * 5);
		while(this.tickAccumulator >= FRAME_MS) {
			this.tickAccumulator -= FRAME_MS;
			this.step();
		}
	}

	step() {
		this.advanceMessages();
		if(!this.race.started || this.race.over) {
			return;
		}

		tick(this);
		if(this.race.over) {
			return;
		}

		this.updateCamera();
		updateTiles(this);
		this.playersLayer.sort("depthKey");
	}

	advanceMessages() {
		if(!this.messagePlaying) {
			return;
		}

		this.messageFrame++;
		if(this.messageFrame > this.sledData.messages.length) {
			this.messageFrame = 1;
			this.messagePlaying = false;
		}

		this.showMessageFrame();
		if(this.messageFrame === GO_FRAME) {
			startRace(this.race);
		}
	}

	showMessageFrame() {
		for(const image of Object.values(this.messages)) {
			image.visible = false;
		}

		for(const entry of this.sledData.messages[this.messageFrame - 1]) {
			const image = this.messages[entry.piece];
			image.visible = true;
			image.setPosition(entry.x * 2, entry.y * 2);
			image.setScale(entry.sx, entry.sy);
		}
	}

	updateCamera() {
		const y = this.race.me.y;
		this.hill.setPosition((100 - y) * 2, (200 - y * 0.6) * 2);
		this.background.x = -y / 25 * 2;
	}

	addTile(n) {
		const id = getTileId(this.race, n);
		if(id == null) {
			return;
		}

		const pieces = this.sledData.tileLayers[id] ?? [`tiles/t${id}`];
		const parts = pieces.map((piece) => this.addTilePart(n, piece));
		this.tileImages.set(n, parts);
		if(!isFinishTile(id)) {
			return;
		}

		const banner = this.add.image(n * 400, n * 240, ATLAS, "tiles/t100");
		this.finishLayer.add(banner);
	}

	addTilePart(n, piece) {
		const part = this.add.sprite(n * 400, n * 240, ATLAS, this.getFrameName(piece));
		if(this.sledData.frames[piece] > 1) {
			part.play({ key: piece, repeat: -1 });
		}

		this.tiles.add(part);

		return part;
	}

	removeTile(n) {
		const images = this.tileImages.get(n);
		if(images == null) {
			return;
		}

		for(const image of images) {
			image.destroy();
		}

		this.tileImages.delete(n);
	}

	setArtFrame(n, frame) {
		const clip = this.clips[n];
		if(clip.frame === frame) {
			return;
		}

		clip.frame = frame;
		clip.layers.removeAll(true);

		const player = this.race.players[n];
		const tint = this.getBodyColor(player.colour);
		for(const layer of this.sledData.art[player.sled][frame - 1]) {
			const sprite = this.add.sprite(0, 0, ATLAS, this.getFrameName(layer.piece));
			if(layer.body) {
				sprite.setTint(tint);
			}

			if(layer.frames > 1) {
				sprite.play(layer.piece);
			}

			clip.layers.add(sprite);
		}
	}

	drawPlayer(n, row, shadow) {
		const clip = this.clips[n];
		const player = this.race.players[n];
		clip.container.setPosition((player.y + player.x) * 2, (player.y * 0.6 - player.x * 0.6) * 2);
		clip.container.depthKey = row * 10 + n + 1000;
		clip.art.y = -player.h * 2;
		clip.shadow.y = -shadow * 2;
		clip.icon.x = getProgressX(this.race, player) * 2;
	}

	startCountdown() {
		if(this.messageFrame !== WAIT_FRAME) {
			return;
		}

		this.messageFrame = READY_FRAME;
		this.messagePlaying = true;
		this.showMessageFrame();
	}

	receiveMove(packet) {
		receiveMove(this, packet);
	}

	gameOver() {
		this.time.delayedCall(0, () => {
			this.ended = true;
			this.sendGameOver(0, this.room);
		});
	}

	closeGame() {
		if(this.closing) {
			return;
		}

		this.closing = true;
		this.music.stop();
		this.music.destroy();
		this.showWorld();
		this.sceneManager.stop(this.scene.key);
		this.leaveGame(this.ended ? null : this.room);
	}
}
