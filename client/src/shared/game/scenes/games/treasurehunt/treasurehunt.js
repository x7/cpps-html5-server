import { ASSET_TYPES } from '../../../assets/assetTypes.js';
import { addWidgetDrag } from '../../widgetDrag.js';
import { FRAME_MS, ROW_EMPTY, ROW_TURN, ROW_WAIT, TableGameScene } from '../tables/tableGame.js';
import boardData from '../../../gamedata/games/treasurehunt/board.json';

const ASSET_PATH = "/shared/assets/games/treasurehunt";
const ATLAS = "treasurehunt";
const NAME_FONT = "cpCCComicrazy";
const TEXT_FONT = "cpBurbankSmall";
const SIZE = 10;
const TILE = 21;
const TURNS = 12;
const GEM_VALUE = 25;
const RARE_BONUS = GEM_VALUE * 3;
const LOOP_RESTART = 50;
const ROW_SPACE = 58;
const BOARD_SHIFT_X = -20;
const SPADE_SHIFT_X = -12;
const SPADE_SHIFT_Y = 8;

const NONE = 0;
const COIN = 1;
const GEM = 2;
const GEM_RARE = 4;

const DIRECTIONS = ["right", "down"];
const CLIPS = {
	coin: { frames: 100, repeat: 0 },
	gem: { frames: 100, repeat: 0 },
	gemrare: { frames: 90, repeat: -1 },
	shine: { frames: 80, repeat: 0 },
	burst: { frames: 11, repeat: 0 },
	emerald: { frames: 64, repeat: 0 }
};
const TEXT_STYLE = { fontFamily: TEXT_FONT, fontSize: "22px", color: "#ffffff" };
const NAME_STROKE = 6;
const NAME_GLOWS = { [ROW_WAIT]: "#003366", [ROW_TURN]: "#000000" };

function randomInt(max) {
	return Math.floor(Math.random() * max);
}

function scaled(spot) {
	return [spot[0] * 2, spot[1] * 2];
}

function lineOf(move) {
	return { dir: DIRECTIONS[Math.floor(move / SIZE)], num: move % SIZE };
}

function lineCells(dir, num) {
	const cells = [];
	for(let idx = 0; idx < SIZE; idx++) {
		cells.push(dir === "right" ? [num, idx] : [idx, num]);
	}

	return cells;
}

function createGrid(create) {
	const grid = [];
	for(let row = 0; row < SIZE; row++) {
		grid.push(Array.from({ length: SIZE }, (_, col) => create(row, col)));
	}

	return grid;
}

export class TreasureHuntScene extends TableGameScene {
	constructor(key) {
		super(key);
		this.overDelay = 3000;
		this.nameColors = { [ROW_WAIT]: "#aaccee", [ROW_TURN]: "#ffffff" };
	}

	init(data = {}) {
		super.init(data);
		this.map = createGrid(() => NONE);
		this.counts = createGrid(() => 0);
		this.gemSpots = [];
		this.digs = [];
		this.replay = [];
		this.coinsFound = 0;
		this.gemsFound = 0;
		this.rareFound = false;
		this.sent = false;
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
		this.createAnimations();
		const spin = this.createSpinAnimation(ATLAS);

		// treasureBackground
		const treasureBackground = this.add.image(0, 0, ATLAS, "background");

		// treasureSandbox
		const treasureSandbox = this.add.image(BOARD_SHIFT_X, 0, ATLAS, "sandbox");

		// treasurePlacer
		const [placerX, placerY] = scaled(boardData.placer);
		const treasurePlacer = this.add.container(placerX + BOARD_SHIFT_X, placerY);
		treasurePlacer.setScale(...boardData.placerScale);

		// treasureGems
		const treasureGems = this.add.container(...scaled(boardData.gems));

		// treasureDst
		const treasureDst = this.add.container(0, 0);

		// treasureSt
		const treasureSt = this.add.container(0, 0);

		// treasureShines
		const treasureShines = this.add.container(0, 0);

		// treasureButtons
		const treasureButtons = this.add.container(0, 0);

		// treasureBursts
		const treasureBursts = this.add.container(0, 0);

		treasurePlacer.add([treasureGems, treasureDst, treasureSt, treasureShines, treasureButtons, treasureBursts]);

		// treasureSpades
		const treasureSpades = this.add.container(0, 0);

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
		this.rows = [0, 1].map((seat) => this.createRow(treasureWidget, seat, spin));
		this.squares = createGrid((row, col) => this.addCell(treasureGems, "coin:0", col, row));
		this.tiles = {
			dst: this.createTiles(treasureDst, boardData.tiles.dst),
			st: this.createTiles(treasureSt, boardData.tiles.st)
		};
		this.shines = createGrid((row, col) => this.addCell(treasureShines, "shine:0", col, row));
		this.buttons = {
			right: this.createButtons(treasureButtons, "right", (num) => [-TILE, TILE * num]),
			down: this.createButtons(treasureButtons, "down", (num) => [TILE * num, -TILE])
		};
		this.spades = this.createSpades(treasureSpades);
		this.burstLayer = treasureBursts;
		this.emerald = treasureEmerald;
		this.foundTexts = { gems: treasureGemsText, coins: treasureCoinsText, total: treasureTotalText };
		// Setting global instances ends here

		treasureWidget.add([treasureEmerald, treasureCloseButton]);

		// Setting all interactives sprites starts here
		treasureBackground.setInteractive({ pixelPerfect: true });
		this.bindCloseButton(treasureCloseButton);
		// Setting all interactives sprites ends here

		// All interactive events start here
		addWidgetDrag(this, treasureWidget, treasureBackground);
		// All interactive events end here

		this.updateTotals();
		this.updateRows();
		if(this.started) {
			this.loadBoard(this.board);
			this.setTurn(this.turn);
		}

		this.sceneManager.sendToTop(this.scene.key);
	}

	createAnimations() {
		for(const [name, clip] of Object.entries(CLIPS)) {
			this.createClip(ATLAS, `treasurehunt_${name}`, `${name}:`, 0, clip.frames - 1, clip.repeat);
		}
	}

	createRow(widget, seat, spin) {
		const offset = seat * ROW_SPACE;
		const spinner = this.add.sprite(36.1, 31.5 + offset, ATLAS, "spinner:0");
		spinner.play(spin);

		const waiting = this.add.text(95.8, 22.1 + offset, "Waiting for Player", { fontFamily: TEXT_FONT, fontSize: "24px", color: "#ffffff" });
		const name = this.add.text(11, 7.5 + offset, "", { fontFamily: NAME_FONT, fontSize: "32px", color: "#ffffff" });
		widget.add([spinner, waiting, name]);

		return { spinner: spinner, waiting: waiting, name: name };
	}

	addCell(parent, frame, col, row) {
		const cell = this.add.sprite(col * TILE * 2, row * TILE * 2, ATLAS, frame);
		cell.visible = false;
		parent.add(cell);

		return cell;
	}

	createTiles(parent, layout) {
		return createGrid((row, col) => {
			const tile = this.add.sprite(layout.x[col] * 2, layout.y[row] * 2, ATLAS, "sand1:0");
			tile.setScale(...layout.scale);
			if(layout.tint != null) {
				tile.setTint(layout.tint);
			}

			tile.variant = boardData.variants[row][col];
			this.setTileArt(tile, 1);
			parent.add(tile);

			return tile;
		});
	}

	createButtons(parent, dir, spotOf) {
		const [bx, by] = boardData.buttons[dir];
		const buttons = [];
		for(let num = 0; num < SIZE; num++) {
			const [x, y] = spotOf(num);
			const button = this.add.image((x + bx) * 2, (y + by) * 2, ATLAS, `${dir}/up`);
			button.visible = false;
			this.bindButton(button, dir, () => this.clickDig(dir, num));
			parent.add(button);
			buttons.push(button);
		}

		return buttons;
	}

	createSpades(parent) {
		const { x, y, scale } = boardData.spades;

		return y.map((spadeY) => x.map((spadeX) => {
			const spade = this.add.image(spadeX * 2 + SPADE_SHIFT_X, spadeY * 2 + SPADE_SHIFT_Y, ATLAS, "spade");
			spade.setScale(...scale);
			parent.add(spade);

			return spade;
		}));
	}

	setTileArt(tile, frame) {
		tile.setFrame(`sand${tile.variant}:${frame - 1}`);
	}

	playLoop(sprite, name) {
		const key = `treasurehunt_${name}`;
		sprite.visible = true;
		sprite.off("animationcomplete");
		sprite.play(key);
		sprite.on("animationcomplete", () => {
			sprite.play({ key: key, startFrame: randomInt(LOOP_RESTART) + 1 });
		});
	}

	stopLoop(sprite) {
		sprite.off("animationcomplete");
		sprite.stop();
		sprite.visible = false;
	}

	loadBoard(board) {
		const cells = board.slice(0, SIZE * SIZE);
		this.map = createGrid((row, col) => cells[row * SIZE + col]);
		this.gemSpots = [];
		for(let idx = 0; idx < cells.length; idx++) {
			this.placeTreasure(Math.floor(idx / SIZE), idx % SIZE, cells[idx]);
		}

		this.replay = board.slice(SIZE * SIZE);
		for(const move of this.replay) {
			this.applyDig(move);
		}

		this.playReplay();
	}

	placeTreasure(row, col, treasure) {
		if(treasure === GEM || treasure === GEM_RARE) {
			this.gemSpots.push([row, col]);
		}

		if(treasure === COIN) {
			this.playLoop(this.squares[row][col], "coin");
		}
	}

	playReplay() {
		const move = this.replay.shift();
		if(move === undefined) {
			return;
		}

		this.playDig(move, () => this.playReplay());
	}

	applyDig(move) {
		const { dir, num } = lineOf(move);
		for(const [row, col] of lineCells(dir, num)) {
			this.digCell(row, col);
		}

		const turn = this.digs.length;
		this.spades[turn % 2][Math.floor(turn / 2)].setFrame("spadeUsed");
		this.digs.push(move);
		this.updateGems();
		this.updateTotals();
	}

	digCell(row, col) {
		const count = ++this.counts[row][col];
		const treasure = this.map[row][col];
		const shine = this.shines[row][col];
		if(count === 1 && treasure !== NONE) {
			this.playLoop(shine, "shine");
		}

		if(count !== 1) {
			this.stopLoop(shine);
		}

		if(treasure === COIN && count === 2) {
			this.coinsFound++;
		}
	}

	updateGems() {
		this.gemsFound = 0;
		for(const [row, col] of this.gemSpots) {
			const cells = [[row, col], [row + 1, col], [row, col + 1], [row + 1, col + 1]];
			const dug = cells.filter(([y, x]) => this.counts[y][x] === 2).length;
			if(dug > 0) {
				this.revealGem(row, col);
			}

			if(dug === 4) {
				this.gemsFound++;
				this.checkRare(row, col);
			}
		}
	}

	revealGem(row, col) {
		const square = this.squares[row][col];
		if(square.visible) {
			return;
		}

		if(this.map[row][col] === GEM_RARE) {
			square.visible = true;
			square.play("treasurehunt_gemrare");
			return;
		}

		this.playLoop(square, "gem");
	}

	checkRare(row, col) {
		if(this.rareFound || this.map[row][col] !== GEM_RARE) {
			return;
		}

		this.rareFound = true;
		this.emerald.visible = true;
		this.emerald.play({ key: "treasurehunt_emerald", startFrame: 1 });
		this.emerald.once("animationcomplete", () => {
			this.emerald.visible = false;
		});
	}

	updateTotals() {
		const total = this.gemsFound * GEM_VALUE + this.coinsFound + (this.rareFound ? RARE_BONUS : 0);
		this.foundTexts.gems.setText(`Gems: ${this.gemsFound}`);
		this.foundTexts.coins.setText(`Coins: ${this.coinsFound}`);
		this.foundTexts.total.setText(`Total: ${total}`);
	}

	updateButtons() {
		const canDig = this.started && !this.over && this.seat === this.turn && this.digs.length < TURNS;
		const mine = canDig ? DIRECTIONS[this.seat] : null;
		for(const dir of DIRECTIONS) {
			this.buttons[dir].forEach((button, num) => {
				button.visible = dir === mine && !this.digs.includes(this.moveOf(dir, num));
			});
		}
	}

	moveOf(dir, num) {
		return DIRECTIONS.indexOf(dir) * SIZE + num;
	}

	playDig(move, onDone) {
		const { dir, num } = lineOf(move);
		this.playBursts(dir, num);
		this.playSweep(boardData.sweeps[dir][num], onDone);
	}

	playBursts(dir, num) {
		const [ox, oy] = dir === "right" ? [0, TILE * num] : [TILE * num, 0];
		for(const [bx, by] of boardData.bursts[dir]) {
			const burst = this.add.sprite((ox + bx) * 2, (oy + by) * 2, ATLAS, "burst:0");
			this.burstLayer.add(burst);
			burst.play("treasurehunt_burst");
			burst.once("animationcomplete", () => burst.destroy());
		}
	}

	playSweep(steps, onDone) {
		let idx = 0;
		this.time.addEvent({
			delay: FRAME_MS,
			repeat: steps.length - 1,
			callback: () => {
				steps[idx].forEach(([row, col, edges]) => this.sweepCell(row, col, edges));
				idx++;
				if(idx === steps.length) {
					onDone?.();
				}
			}
		});
	}

	sweepCell(row, col, edges) {
		const layer = this.tiles.st[row][col].visible ? this.tiles.st : this.tiles.dst;
		layer[row][col].visible = false;
		for(const [y, x, frame] of edges) {
			this.setTileArt(layer[y][x], frame);
		}
	}

	clickDig(dir, num) {
		if(!this.isMyTurn() || this.sent || DIRECTIONS[this.seat] !== dir) {
			return;
		}

		this.sent = true;
		this.sendMove(this.moveOf(dir, num));
	}

	setTurn(turn) {
		super.setTurn(turn);
		this.updateButtons();
	}

	updateRow(seat, shown) {
		const row = this.rows[seat];
		row.waiting.visible = shown === ROW_EMPTY;
		row.name.setStroke(NAME_GLOWS[shown] ?? "#000000", NAME_STROKE);
	}

	receiveStart(packet) {
		if(!this.started) {
			this.loadBoard(packet.board);
		}

		super.receiveStart();
	}

	receiveMove(packet) {
		if(packet.seat === this.seat) {
			this.sent = false;
		}

		this.applyDig(packet.move);
		this.setTurn(1 - packet.seat);
		this.playDig(packet.move, null);
	}

	onGameOver() {
		this.updateButtons();
		this.closeLater();
	}

	quitText(name) {
		return `${name} has quit the game.`;
	}
}
