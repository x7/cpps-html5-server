import { RoomScene } from "../RoomScene";
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE, SCENE_ROOM_IGLOO } from "../../../sceneNames";
import { ClientPenguin } from "../../../../penguin/clientPenguin";
import { launchIglooEditor } from "../../../../../../shared/game/igloo/iglooEditorHelper";
import { DEFAULT_IGLOO, createIglooRoom, queueIglooAssets } from "./iglooRoomHelper";

export class IglooScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_IGLOO);
	}

	init(data) {
		super.init(data);
		this.igloo = { ...DEFAULT_IGLOO, ...data.igloo };
		this.editing = false;
		this.iglooMusic = null;
	}

	preloadContent() {
		super.preloadContent();
		queueIglooAssets(this, this.igloo);
	}

	createContent() {
		createIglooRoom(this);

		super.createContent(this);

		launchIglooEditor(this, ClientPenguin.getClient(), SCENE_INTERFACE, SCENE_IGLOO_EDITOR);
	}

	update() {
		super.update();
	}
}
