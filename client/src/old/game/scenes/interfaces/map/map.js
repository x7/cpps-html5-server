import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { onJoinIglooTrigger } from '../../world/triggers/joinRoomTrigger.js';
import { closeMenu } from '../interfaceHelper.js';
import { addMapButtonEvents, joinRoomFromMap } from './mapHelper.js';
import { SCENE_INTERFACE_MAP, SCENE_ROOM_BEACH, SCENE_ROOM_COVE, SCENE_ROOM_DOCKS, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_FOREST, SCENE_ROOM_ICE_BERG, SCENE_ROOM_ICE_RINK, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_PLAZA, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from '../../sceneNames.js';

export class InterfaceMapScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_MAP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "map",
			paths: ["assets/interfaces/map/map.json"]
		});
	}

	createContent() {
		// mapBlocker
		const mapBlocker = this.add.zone(0, 0, 1520, 960);
		mapBlocker.setOrigin(0, 0);

		// mapBackground
		const mapBackground = this.add.image(238, 102, "map", "map/map");
		mapBackground.setOrigin(0, 0);

		// mapTownButton
		const mapTownButton = this.add.image(495, 436, "map", "map/townUp");
		mapTownButton.setOrigin(0, 0);

		// mapPlazaButton
		const mapPlazaButton = this.add.image(909, 429, "map", "map/plazaUp");
		mapPlazaButton.setOrigin(0, 0);

		// mapDockButton
		const mapDockButton = this.add.image(278, 522, "map", "map/dockUp");
		mapDockButton.setOrigin(0, 0);

		// mapFortsButton
		const mapFortsButton = this.add.image(786, 449, "map", "map/fortsUp");
		mapFortsButton.setOrigin(0, 0);

		// mapBeachButton
		const mapBeachButton = this.add.image(297, 298, "map", "map/beachUp");
		mapBeachButton.setOrigin(0, 0);

		// mapSkiHillButton
		const mapSkiHillButton = this.add.image(384, 141, "map", "map/mtnUp");
		mapSkiHillButton.setOrigin(0, 0);

		// mapSkiVillageButton
		const mapSkiVillageButton = this.add.image(498, 236, "map", "map/villageUp");
		mapSkiVillageButton.setOrigin(0, 0);

		// mapRinkButton
		const mapRinkButton = this.add.image(705, 322, "map", "map/rinkUp");
		mapRinkButton.setOrigin(0, 0);

		// mapDojoButton
		const mapDojoButton = this.add.image(763, 119, "map", "map/dojoextUp");
		mapDojoButton.setOrigin(0, 0);

		// mapMineShackButton
		const mapMineShackButton = this.add.image(871, 215, "map", "map/shackUp");
		mapMineShackButton.setOrigin(0, 0);

		// mapForestButton
		const mapForestButton = this.add.image(964, 348, "map", "map/forestUp");
		mapForestButton.setOrigin(0, 0);

		// mapCoveButton
		const mapCoveButton = this.add.image(1031, 262, "map", "map/coveUp");
		mapCoveButton.setOrigin(0, 0);

		// mapIcebergButton
		const mapIcebergButton = this.add.image(1110, 240, "map", "map/bergUp");
		mapIcebergButton.setOrigin(0, 0);

		// mapIgloosButton
		const mapIgloosButton = this.add.image(929, 586, "map", "map/iglooUp");
		mapIgloosButton.setOrigin(0, 0);

		// mapCloseButton
		const mapCloseButton = this.add.image(1216, 112, "map", "map/closeUp");
		mapCloseButton.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		mapBlocker.setInteractive();
		mapBackground.setInteractive();
		mapTownButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapPlazaButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapDockButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapFortsButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapBeachButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapSkiHillButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapSkiVillageButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapRinkButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapDojoButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapMineShackButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapForestButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapCoveButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapIcebergButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapIgloosButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		mapCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addMapButtonEvents(mapTownButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_TOWN);
		});

		addMapButtonEvents(mapPlazaButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_PLAZA);
		});

		addMapButtonEvents(mapDockButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_DOCKS);
		});

		addMapButtonEvents(mapFortsButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_SNOW_FORTS);
		});

		addMapButtonEvents(mapBeachButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_BEACH);
		});

		addMapButtonEvents(mapSkiHillButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_SKI_HILL);
		});

		addMapButtonEvents(mapSkiVillageButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_SKI_VILLAGE);
		});

		addMapButtonEvents(mapRinkButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_ICE_RINK);
		});

		addMapButtonEvents(mapDojoButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_DOJO_COURTYARD);
		});

		addMapButtonEvents(mapMineShackButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_MINE_SHACK);
		});

		addMapButtonEvents(mapForestButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_FOREST);
		});

		addMapButtonEvents(mapCoveButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_COVE);
		});

		addMapButtonEvents(mapIcebergButton, () => {
			joinRoomFromMap(this, SCENE_ROOM_ICE_BERG);
		});

		addMapButtonEvents(mapIgloosButton, () => {
			closeMenu(this, SCENE_INTERFACE_MAP);
			onJoinIglooTrigger(ClientPenguin.getClient().getUsername());
		});

		addMapButtonEvents(mapCloseButton, () => {
			closeMenu(this, SCENE_INTERFACE_MAP);
		});
		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_INTERFACE_MAP);
	}
}
