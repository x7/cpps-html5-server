import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { FOREGROUND_DEPTH, RoomScene } from '../roomScene.js';
import { SCENE_IGLOO_EDITOR, SCENE_INTERFACE, SCENE_ROOM_IGLOO } from '../../../sceneNames.js';
import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { launchIglooEditor } from '../../../../../../shared/game/igloo/iglooEditorHelper.js';
import { pickSpawnSpot } from '../../../../../../shared/game/igloo/iglooFloor.js';
import { DEFAULT_IGLOO, createIglooLayers } from './iglooRoomHelper.js';
import { queueIglooAssets } from './iglooAssets.js';
import { createIglooPuffles, queuePuffleAssets } from '../../../../puffles/puffleRoomHelper.js';

export class IglooScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_IGLOO, "Igloo");
	}

	init(data) {
		super.init(data);
		this.igloo = { ...DEFAULT_IGLOO, ...data.igloo };
		this.puffleList = data.puffles ?? [];
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloo",
			paths: ["assets/world/rooms/igloo/igloo.json"]
		});

		queueIglooAssets(this, this.igloo);
		queuePuffleAssets(this, this.puffleList);
	}

	createContent() {
		// iglooLocation
		const iglooLocation = this.add.image(0, 0, "igloo", "iglooLocation");
		iglooLocation.setOrigin(0, 0);

		createIglooLayers(this);
		this.iglooLayers.foreground.setDepth(FOREGROUND_DEPTH);
		createIglooPuffles(this);

		const spawn = pickSpawnSpot(this);
		super.createContent(spawn.x, spawn.y);

		launchIglooEditor(this, ClientPenguin.getClient(), SCENE_INTERFACE, SCENE_IGLOO_EDITOR);
	}
}
