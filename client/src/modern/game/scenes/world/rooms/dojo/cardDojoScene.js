import { RoomScene } from "../RoomScene";
import { createCollisionMap } from "../roomSceneHelper.js";
import { SCENE_ROOM_DOJO } from "../../../sceneNames";
import { onJoinRoomTrigger } from "../../triggers/joinRoomTrigger";
import { onGamePromptTrigger } from "../../triggers/gameTrigger";
import { addHint } from "../../../hintHelper";
import { walkToPoint } from "../../walkHelper";
import { sendGetNinjaPacket } from "../../../../../network/packets/world/waddlePacket";

export class CardDojoScene extends RoomScene {
	constructor(key, dojo) {
		super(key);
		this.dojo = dojo;
	}

	preloadContent() {
		this.preloadDojo();
	}

	createContent() {
		const room = this.dojo.room;
		this.createDojo();
		this.collisionMap = createCollisionMap(this, 760, 480, `${room}_walking_trigger`);
		this.audioManager.play(`${room}_music`);
		this.dojo.setupMats(this);

		this.hasDeck = false;
		sendGetNinjaPacket(true);
		super.createContent(this);
	}

	onNinjaData(packet) {
		this.hasDeck = packet[this.dojo.deck];
	}

	joinMat(id) {
		this.dojo.joinMat(this, id);
	}

	leaveDojo() {
		onJoinRoomTrigger(SCENE_ROOM_DOJO, this.dojo.exitX, this.dojo.exitY);
	}

	talkToSensei() {
		onGamePromptTrigger(this, `${this.dojo.room}_sensei_trigger`, "Would you like to talk\nto the Sensei?", this.dojo.sensei);
	}

	addDojoHint(button, x, y) {
		addHint(this, button, this.dojo.hint, x, y);
	}

	walkTo(x, y) {
		walkToPoint(this, x, y);
	}

	playRoomSound(key) {
		this.audioManager.play(key);
	}
}
