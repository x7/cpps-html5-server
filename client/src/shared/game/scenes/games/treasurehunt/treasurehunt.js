import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { TableGameScene } from '../tables/tableGame.js';
import { bindCloseButton, createSpinAnimation, ROW_TURN, ROW_WAIT, setTurn, updateRows } from '../tables/tableGameHelper.js';
import { ATLAS, createAnimations, createButtons, createCells, createRow, createSpades, createTiles, loadBoard, NAME_FONT, resetBoard, TEXT_FONT, TREASURE_HUNT_EVENTS, updateTotals } from './treasurehuntHelper.js';

const ASSET_PATH = "/shared/assets/games/treasurehunt";
const BOARD_SHIFT_X = -20;
const TEXT_STYLE = { fontFamily: TEXT_FONT, fontSize: "22px", color: "#ffffff" };

export class TreasureHuntScene extends TableGameScene {
	constructor(key) {
		super(key);
		this.tableEvents = TREASURE_HUNT_EVENTS;
		this.quitMessage = "has quit the game.";
		this.overDelay = 3000;
		this.nameColors = { [ROW_WAIT]: "#aaccee", [ROW_TURN]: "#ffffff" };
	}

	init(data = {}) {
		super.init(data);
		resetBoard(this);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: ATLAS,
			paths: [`${ASSET_PATH}/treasurehunt.json`]
		});

		for(const font of [NAME_FONT, TEXT_FONT]) {
			this.assetManager.load({
				scene: this,
				type: ASSET_TYPES.FONT,
				name: font,
				paths: [`/shared/assets/fonts/${font}.ttf`]
			});
		}
	}

	createContent() {
		createAnimations(this);
		const spin = createSpinAnimation(this, ATLAS);

		// treasureBackground
		const treasureBackground = this.add.image(0, 0, ATLAS, "background");

		// treasureSandbox
		const treasureSandbox = this.add.image(BOARD_SHIFT_X, 0, ATLAS, "sandbox");

		// treasurePlacer
		const treasurePlacer = this.add.container(98, 223);
		treasurePlacer.setScale(0.949);

		// treasureGems
		const treasureGems = this.add.container(3, 3);

		// treasureBottomSand
		const treasureBottomSand = this.add.container(0, 0);

		// treasureTopSand
		const treasureTopSand = this.add.container(-2, -2);

		// treasureShines
		const treasureShines = this.add.container(0, 0);

		// treasureButtons
		const treasureButtons = this.add.container(0, 0);

		// treasureBursts
		const treasureBursts = this.add.container(0, 0);

		treasurePlacer.add([treasureGems, treasureBottomSand, treasureTopSand, treasureShines, treasureButtons, treasureBursts]);

		// treasureSpades
		const treasureSpades = this.add.container(323, 18);

		// treasureGemsText
		const treasureGemsText = this.add.text(65.6, 692.7, "", TEXT_STYLE);

		// treasureCoinsText
		const treasureCoinsText = this.add.text(257.6, 692.7, "", TEXT_STYLE);

		// treasureTotalText
		const treasureTotalText = this.add.text(447.6, 692.7, "", TEXT_STYLE);

		// treasureEmerald
		const treasureEmerald = this.add.sprite(BOARD_SHIFT_X, 0, ATLAS, "emerald:0");
		treasureEmerald.visible = false;

		// treasureCloseButton
		const treasureCloseButton = this.add.image(568, 31, ATLAS, "close/up");

		// treasureWidget
		const treasureWidget = this.add.container(438, 76);
		treasureWidget.add([treasureBackground, treasureSandbox, treasurePlacer, treasureSpades, treasureGemsText, treasureCoinsText, treasureTotalText]);

		// Setting global instances starts here
		this.rows = [0, 1].map((seat) => createRow(this, treasureWidget, seat, spin));
		this.squares = createCells(this, treasureGems, "coin:0");
		this.tiles = {
			bottom: createTiles(this, treasureBottomSand, { spacing: 42.4, scale: 0.962, tint: 0xd9d9d9 }),
			top: createTiles(this, treasureTopSand, { spacing: 42.8, scale: 0.972 })
		};
		this.shines = createCells(this, treasureShines, "shine:0");
		this.buttons = {
			right: createButtons(this, treasureButtons, "right"),
			down: createButtons(this, treasureButtons, "down")
		};
		this.spades = createSpades(this, treasureSpades);
		this.burstLayer = treasureBursts;
		this.emerald = treasureEmerald;
		this.foundTexts = { gems: treasureGemsText, coins: treasureCoinsText, total: treasureTotalText };
		// Setting global instances ends here

		treasureWidget.add([treasureEmerald, treasureCloseButton]);

		// Setting all interactives sprites starts here
		treasureBackground.setInteractive({ pixelPerfect: true });
		bindCloseButton(this, treasureCloseButton);
		// Setting all interactives sprites ends here

		// All interactive events start here
		addWidgetDrag(this, treasureWidget, treasureBackground);
		// All interactive events end here

		updateTotals(this);
		updateRows(this);
		if(this.started) {
			loadBoard(this, this.board);
			setTurn(this, this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}
}
