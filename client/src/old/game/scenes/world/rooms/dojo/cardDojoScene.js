import { RoomScene } from '../roomScene.js';
import { createCollisionMap, playMusic, playSound } from '../roomSceneHelper.js';
import { SCENE_ROOM_DOJO_HIDEOUT } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class CardDojoScene extends RoomScene {
	constructor(key, roomName, dojo) {
		super(key, roomName);
		this.dojo = dojo;
	}

	preloadContent() {
		super.preloadContent();
		this.preloadDojo();
	}

	createContent() {
		const room = this.dojo.room;
		this.createDojo();
		this.collisionMap = createCollisionMap(this, 760, 480, `${room}_walking_trigger`);
		playMusic(this, `${room}_music`);
		this.dojo.setupMats(this);

		super.createContent(this.dojo.spawnX, this.dojo.spawnY);
	}

	joinMat(id) {
		this.dojo.joinMat(this, id);
	}

	leaveDojo() {
		onJoinRoomTrigger(this, SCENE_ROOM_DOJO_HIDEOUT, this.dojo.exitX, this.dojo.exitY);
	}

	talkToSensei() {
		onGameTrigger(this, this.dojo.sensei);
	}

	addDojoHint(button, x, y) {
		addHint(button, this.dojo.hint, x, y);
	}

	walkTo(x, y) {
		this.roomMouseMovement.movePlayer(x, y);
	}

	playRoomSound(key) {
		playSound(this, key);
	}
}
