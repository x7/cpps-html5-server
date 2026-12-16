import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { TableGameScene } from '../tables/tableGame.js';
import { bindCloseButton, createSpinAnimation, ROW_TURN, ROW_WAIT, setTurn, TABLE_FONT, updateRows } from '../tables/tableGameHelper.js';
import { ATLAS, clickCup, createAnimations, CUPS, getCupSpot, hideHint, isMancala, MANCALA_EVENTS, setupStones, showHint } from './mancalaHelper.js';

const ASSET_PATH = "/shared/assets/games/mancala";

export class MancalaScene extends TableGameScene {
	constructor(key) {
		super(key);
		this.tableEvents = MANCALA_EVENTS;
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
		const spin = createSpinAnimation(this, ATLAS);
		createAnimations(this);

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
		bindCloseButton(this, mancalaCloseButton);
		const zones = Array.from({ length: CUPS }, (_, cup) => {
			const { x, y } = getCupSpot(cup);
			const zone = isMancala(cup) ? this.add.zone(x, y, 50, 100) : this.add.zone(x, y, 60, 60);
			zone.setInteractive({ useHandCursor: true });

			return zone;
		});
		// Setting all interactives sprites ends here

		// zones go under the hint so the bubble never blocks them
		mancalaWidget.add([...zones, mancalaHint, mancalaHintText, mancalaMessage, mancalaCloseButton]);

		// All interactive events start here
		zones.forEach((zone, cup) => {
			zone.on("pointerover", () => {
				showHint(this, cup);
			});

			zone.on("pointerout", () => {
				hideHint(this);
			});

			zone.on("pointerup", () => {
				clickCup(this, cup);
			});
		});

		addWidgetDrag(this, mancalaWidget, mancalaBackground);
		// All interactive events end here

		updateRows(this);
		if(this.started) {
			setupStones(this);
			setTurn(this, this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}
}
