import { BaseScene } from '../../baseScene.js';
import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { ATLAS, createAnimations, createMessages, createPlayer } from './sledracingArt.js';
import { createRace, receiveMove, turn } from './sledracingGame.js';
import { drawStart, showCountdown, updateGame, WAIT_FRAME } from './sledracingHelper.js';
import { ARROW_KEYS } from "../keys.js";

const ASSET_PATH = "/shared/assets/games/sledracing";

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
		createAnimations(this);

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
		this.messages = createMessages(this, sledMessages);
		this.tileSprites = {};
		this.race = createRace(this.waddle, this.seat, this.playerList, (code, y, time) => this.sendMove(code, y, time));
		this.playerSprites = this.race.players.map((player) => createPlayer(this, player, sledProgress));
		this.keys = new Set();
		this.unplayedTime = 0;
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

		this.input.keyboard.addCapture(ARROW_KEYS);
		this.input.keyboard.on("keydown", (event) => {
			this.keys.add(event.keyCode);
			turn(this.race, this.keys);
		});

		this.input.keyboard.on("keyup", (event) => {
			this.keys.delete(event.keyCode);
		});

		this.events.once("shutdown", () => {
			this.input.keyboard.removeCapture(ARROW_KEYS);
		});
		// All interactive events end here

		drawStart(this);
		this.hideWorld();
		this.music = this.sound.add("sledracingMusic", { loop: true });
		this.music.play();
		this.sceneManager.sendToTop(this.scene.key);
		this.sendReady();
	}

	update(time, delta) {
		updateGame(this, delta);
	}

	receiveMove(packet) {
		receiveMove(this, packet);
	}

	startCountdown() {
		showCountdown(this);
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
