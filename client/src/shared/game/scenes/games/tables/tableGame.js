import { receiveEarlyMessages } from '../../../tables/roomTables.js';
import { BaseScene } from '../../baseScene.js';

export class TableGameScene extends BaseScene {
	constructor(key) {
		super(key);
		this.overDelay = 1500;
		this.quitMessage = "has left the game.";
	}

	init(data = {}) {
		super.init(data);
		this.room = data.room;
		this.table = data.table;
		this.seat = data.seat;
		this.names = data.names ?? ["", ""];
		this.board = data.board ?? [];
		this.turn = data.turn ?? 0;
		this.started = data.started ?? false;
		this.over = false;
		this.closed = false;
		this.events.once("create", () => receiveEarlyMessages(this));
	}
}
