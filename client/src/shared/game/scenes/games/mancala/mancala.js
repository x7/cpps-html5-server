import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { FRAME_MS, ROW_EMPTY, ROW_TURN, ROW_WAIT, TABLE_FONT, TableGameScene } from '../tables/tableGame.js';

const ASSET_PATH = "/shared/assets/games/mancala";
const ATLAS = "mancala";
const CUPS = 14;
const MANCALAS = [6, 13];
const STONE_ARTS = 5;
const DROP_WAIT = 4;
const CAPTURE_WAIT = 3;

// cup centres and sizes from cups_mc, the hint/button spots sit a little off them
const CUP_SPOTS = [
	[160, 247], [216, 247], [272, 247], [328, 247], [384, 247], [440, 247], [500, 224],
	[440, 189], [384, 189], [328, 189], [272, 189], [216, 189], [160, 189], [102, 224]
];
const HINT_SPOTS = [
	[160.5, 248.5], [216.5, 248.5], [272.5, 248.5], [328.5, 248.5], [384.5, 248.5], [440.5, 248.5], [495.5, 219.5],
	[440.5, 190.5], [384.5, 190.5], [328.5, 190.5], [272.5, 190.5], [216.5, 190.5], [160.5, 190.5], [105.5, 219.5]
];
const PIT_SIZE = [15, 15];
const MANCALA_SIZE = [20, 50];

// first frame of each 5 frame stone clip
const STONE_STATES = { hand: 9, drop: 19, capture: 29 };
const HINTS = {
	player: { start: 7, end: 10, color: "#000000" },
	other: { start: 22, end: 25, color: "#ffffff" }
};
const MESSAGES = {
	free: { start: 4, end: 64 },
	capture: { start: 69, end: 129 }
};
const SCORE_STYLES = {
	[ROW_WAIT]: { color: "#ffffff", alpha: 0.5 },
	[ROW_TURN]: { color: "#000000", alpha: 1 }
};

function isMancala(cup) {
	return MANCALAS.includes(cup);
}

function isOwnCup(seat, cup) {
	const mancala = MANCALAS[seat];

	return cup < mancala && cup >= mancala - 6;
}

function randomInt(max) {
	return Math.floor(Math.random() * max);
}

export class MancalaScene extends TableGameScene {
	constructor(key) {
		super(key);
		this.nameColors = { [ROW_WAIT]: "#d5e1ff", [ROW_TURN]: "#ffffff" };
	}

	init(data = {}) {
		super.init(data);
		this.cups = [];
		this.moves = [];
		this.moving = false;
		this.sent = false;
		this.scores = [0, 0];
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: ATLAS,
			paths: [`${ASSET_PATH}/mancala.json`]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: TABLE_FONT,
			paths: [`/shared/assets/fonts/${TABLE_FONT}.ttf`]
		});

		this.load.audio("mancala_drop", `${ASSET_PATH}/mancala_drop.mp3`);
	}

	createContent() {
		const spin = this.createSpinAnimation(ATLAS);
		this.createAnimations();

		// mancalaBackground
		const mancalaBackground = this.add.image(0, 0, ATLAS, "background");

		// mancalaPlayer0
		const mancalaPlayer0 = this.add.image(0, 0, ATLAS, "player0:0");

		// mancalaSpinner0
		const mancalaSpinner0 = this.add.sprite(110.4, 344, ATLAS, "spinner:0");
		mancalaSpinner0.play(spin);

		// mancalaName0
		const mancalaName0 = this.add.text(59.3, 322, "", { fontFamily: TABLE_FONT, fontSize: "32px", color: "#ffffff" });

		// mancalaScore0
		const mancalaScore0 = this.add.text(540.1, 331.4, "", { fontFamily: "Arial", fontSize: "24px", color: "#ffffff" });
		mancalaScore0.setOrigin(1, 0);

		// mancalaPlayer1
		const mancalaPlayer1 = this.add.image(0, 0, ATLAS, "player1:0");

		// mancalaSpinner1
		const mancalaSpinner1 = this.add.sprite(110.4, 104, ATLAS, "spinner:0");
		mancalaSpinner1.play(spin);

		// mancalaName1
		const mancalaName1 = this.add.text(59.3, 82, "", { fontFamily: TABLE_FONT, fontSize: "32px", color: "#ffffff" });

		// mancalaScore1
		const mancalaScore1 = this.add.text(540.1, 91.4, "", { fontFamily: "Arial", fontSize: "24px", color: "#ffffff" });
		mancalaScore1.setOrigin(1, 0);

		// mancalaBoard
		const mancalaBoard = this.add.image(0, 0, ATLAS, "board");

		// mancalaStones
		const mancalaStones = this.add.container(0, 0);

		// mancalaHint
		const mancalaHint = this.add.sprite(0, 0, ATLAS, "hint:0");
		mancalaHint.visible = false;

		// mancalaHintText
		const mancalaHintText = this.add.text(0, 0, "", { fontFamily: "Arial", fontStyle: "bold", fontSize: "32px", color: "#000000" });
		mancalaHintText.setOrigin(0.5, 0);
		mancalaHintText.visible = false;

		// mancalaMessage
		const mancalaMessage = this.add.sprite(300, 224, ATLAS, "message:0");
		mancalaMessage.visible = false;

		// mancalaCloseButton
		const mancalaCloseButton = this.add.image(552, 48, ATLAS, "close/up");

		// mancalaWidget
		const mancalaWidget = this.add.container(460, 176);
		mancalaWidget.add([mancalaBackground, mancalaPlayer0, mancalaSpinner0, mancalaName0, mancalaScore0, mancalaPlayer1, mancalaSpinner1, mancalaName1, mancalaScore1, mancalaBoard, mancalaStones]);

		// Setting global instances starts here
		this.rows = [
			{ art: mancalaPlayer0, spinner: mancalaSpinner0, name: mancalaName0, score: mancalaScore0, prefix: "player0" },
			{ art: mancalaPlayer1, spinner: mancalaSpinner1, name: mancalaName1, score: mancalaScore1, prefix: "player1" }
		];
		this.stones = mancalaStones;
		this.hint = mancalaHint;
		this.hintText = mancalaHintText;
		this.message = mancalaMessage;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		mancalaBackground.setInteractive({ pixelPerfect: true });
		this.bindCloseButton(mancalaCloseButton);
		const zones = HINT_SPOTS.map(([x, y], cup) => {
			const [w, h] = isMancala(cup) ? [50, 100] : [60, 60];
			const zone = this.add.zone(x, y, w, h);
			zone.setInteractive({ useHandCursor: true });

			return zone;
		});
		// Setting all interactives sprites ends here

		// zones go under the hint so the bubble never blocks them
		mancalaWidget.add([...zones, mancalaHint, mancalaHintText, mancalaMessage, mancalaCloseButton]);

		// All interactive events start here
		zones.forEach((zone, cup) => {
			zone.on("pointerover", () => {
				this.showHint(cup);
			});

			zone.on("pointerout", () => {
				this.hideHint();
			});

			zone.on("pointerup", () => {
				this.clickCup(cup);
			});
		});

		addWidgetDrag(this, mancalaWidget, mancalaBackground);
		// All interactive events end here

		this.updateRows();
		if(this.started) {
			this.setupStones();
			this.setTurn(this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}

	createAnimations() {
		for(let art = 1; art <= STONE_ARTS; art++) {
			for(const [state, start] of Object.entries(STONE_STATES)) {
				this.createClip(`mancala_stone${art}_${state}`, `stone${art}:`, start, start + 4);
			}
		}

		for(const [name, hint] of Object.entries(HINTS)) {
			this.createClip(`mancala_hint_${name}`, "hint:", hint.start, hint.end);
		}

		for(const [name, message] of Object.entries(MESSAGES)) {
			this.createClip(`mancala_message_${name}`, "message:", message.start, message.end);
		}
	}

	createClip(key, prefix, start, end) {
		if(this.anims.exists(key)) {
			return;
		}

		this.anims.create({
			key: key,
			frames: this.anims.generateFrameNames(ATLAS, { prefix: prefix, start: start, end: end }),
			frameRate: 24
		});
	}

	setupStones() {
		let art = 1;
		for(let cup = 0; cup < CUPS; cup++) {
			this.cups[cup] = [];
			for(let idx = 0; idx < this.board[cup]; idx++) {
				const stone = this.add.sprite(0, 0, ATLAS, `stone${art}:0`);
				stone.art = art;
				this.stones.add(stone);
				this.placeStone(stone, cup);
				art = art % STONE_ARTS + 1;
			}
		}

		this.updateScore();
	}

	// same spread as the original: random angle, random distance inside the cup
	placeStone(stone, cup) {
		const [x, y] = CUP_SPOTS[cup];
		const [w, h] = isMancala(cup) ? MANCALA_SIZE : PIT_SIZE;
		const angle = Math.random() * Math.PI * 2;
		stone.x = x + Math.sin(angle) * randomInt(w / 2) * 2;
		stone.y = y + Math.cos(angle) * randomInt(h / 2) * 2;
		this.cups[cup].push(stone);
	}

	playStone(stone, state) {
		stone.play(`mancala_stone${stone.art}_${state}`);
	}

	dropStone(stone, cup, state) {
		this.placeStone(stone, cup);
		this.playStone(stone, state);
		this.sound.play("mancala_drop", { volume: isMancala(cup) ? 0.5 : 0.2 });
	}

	nextCup(cup, seat) {
		const next = (cup + 1) % CUPS;
		if(next === MANCALAS[1 - seat]) {
			return (next + 1) % CUPS;
		}

		return next;
	}

	updateScore() {
		for(let seat = 0; seat < 2; seat++) {
			const mancala = MANCALAS[seat];
			let total = 0;
			for(let cup = mancala - 6; cup <= mancala; cup++) {
				total += this.cups[cup].length;
			}

			this.scores[seat] = total;
			this.rows[seat].score.setText(`Score: ${total}`);
		}
	}

	updateRow(seat, shown) {
		const score = this.rows[seat].score;
		const style = SCORE_STYLES[shown];
		score.visible = shown !== ROW_EMPTY;
		score.setText(`Score: ${this.scores[seat]}`);
		if(style == null) {
			return;
		}

		score.setColor(style.color);
		score.alpha = style.alpha;
	}

	showHint(cup) {
		if(!this.started || this.moving || !this.cups[cup]?.length) {
			return;
		}

		const name = this.isMyTurn() && isOwnCup(this.turn, cup) ? "player" : "other";
		const [x, y] = HINT_SPOTS[cup];
		this.hint.setPosition(x, y);
		this.hint.visible = true;
		this.hint.play(`mancala_hint_${name}`);
		this.hintText.setPosition(x, y - 57.7);
		this.hintText.setText(String(this.cups[cup].length));
		this.hintText.setColor(HINTS[name].color);
		this.hintText.visible = false;
		this.hint.once("animationcomplete", () => {
			this.hintText.visible = this.hint.visible;
		});
	}

	hideHint() {
		this.hint.off("animationcomplete");
		this.hint.stop();
		this.hint.visible = false;
		this.hintText.visible = false;
	}

	playMessage(name, onDone) {
		this.message.visible = true;
		this.message.off("animationcomplete");
		this.message.play(`mancala_message_${name}`);
		this.message.once("animationcomplete", () => {
			this.message.visible = false;
			onDone?.();
		});
	}

	clickCup(cup) {
		if(!this.isMyTurn() || this.moving || this.sent) {
			return;
		}

		if(!isOwnCup(this.seat, cup) || this.cups[cup].length === 0) {
			return;
		}

		this.sent = true;
		this.sendMove(cup);
	}

	receiveStart() {
		this.setupStones();
		super.receiveStart();
	}

	receiveMove(packet) {
		if(packet.seat === this.seat) {
			this.sent = false;
		}

		this.moves.push(packet);
		if(!this.moving) {
			this.nextMove();
		}
	}

	nextMove() {
		const move = this.moves.shift();
		if(move == null) {
			this.moving = false;
			if(this.over) {
				this.closeLater();
			}

			return;
		}

		this.moving = true;
		this.hideHint();
		this.sowStones(move);
	}

	sowStones(move) {
		const hand = this.cups[move.cup].splice(0);
		for(const stone of hand) {
			this.playStone(stone, "hand");
			this.stones.bringToTop(stone);
		}

		let cup = move.cup;
		this.time.addEvent({
			delay: FRAME_MS * DROP_WAIT,
			repeat: hand.length - 1,
			callback: () => {
				cup = this.nextCup(cup, move.seat);
				this.dropStone(hand.shift(), cup, "drop");
				if(hand.length === 0) {
					this.finishSowing(move, cup);
				}
			}
		});
	}

	finishSowing(move, last) {
		if(move.command === "c") {
			this.captureStones(move.seat, last);
			return;
		}

		this.updateScore();
		if(move.command === "f") {
			this.playMessage("free");
			this.nextMove();
			return;
		}

		this.setTurn(1 - move.seat);
		this.nextMove();
	}

	captureStones(seat, last) {
		const capture = [this.cups[last].pop(), ...this.cups[12 - last].splice(0)];
		this.time.addEvent({
			delay: FRAME_MS * CAPTURE_WAIT,
			repeat: capture.length - 1,
			callback: () => {
				this.dropStone(capture.pop(), MANCALAS[seat], "capture");
				if(capture.length > 0) {
					return;
				}

				this.playMessage("capture", () => {
					this.updateScore();
					this.setTurn(1 - seat);
					this.nextMove();
				});
			}
		});
	}

	onGameOver() {
		this.hideHint();
		if(!this.moving) {
			this.closeLater();
		}
	}
}
