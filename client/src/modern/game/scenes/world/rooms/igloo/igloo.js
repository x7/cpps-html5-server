import { RoomScene } from "../RoomScene";
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE, SCENE_ROOM_IGLOO } from "../../../sceneNames";
import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { launchIglooEditor } from "../../../../../../shared/game/igloo/iglooEditorHelper";
import { DEFAULT_IGLOO, createIglooRoom, getPetArea, queueIglooAssets } from "./iglooRoomHelper";
import { createRoomPuffles } from "../../../../puffles/puffleRoomHelper";
import { getRoomOwner } from "../../../../../../shared/game/igloo/iglooHelper";

export class IglooScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_IGLOO);
	}

	init(data) {
		super.init(data);
		this.igloo = { ...DEFAULT_IGLOO, ...data.igloo };
		this.editing = false;
		this.iglooMusic = null;
		this.roomPuffles = data.puffles;
	}

	preloadContent() {
		super.preloadContent();
		queueIglooAssets(this, this.igloo);
	}

	createContent() {
		createIglooRoom(this);

		super.createContent(this);

		launchIglooEditor(this, ClientPenguin.getClient(), SCENE_INTERFACE, SCENE_IGLOO_EDITOR);
		createRoomPuffles(this, getRoomOwner(ClientPenguin.getClient().getCurrentRoom()), this.roomPuffles);
	}

	getPetArea() {
		return getPetArea(this);
	}

	update() {
		super.update();
	}
}
