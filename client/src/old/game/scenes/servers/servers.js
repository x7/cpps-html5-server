import { BaseScene } from '../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../shared/animations/animations.js';
import { addButtonStates } from '../../../../shared/game/scenes/buttonHelper.js';
import { loadServerList } from '../../../../shared/network/serverUrl.js';
import { ClientPenguin } from '../../penguin/clientPenguin.js';
import { createSuggestedWorlds, showMoreServers, changeMorePage } from './serversHelper.js';
import { loadScene } from '../loading/loadingHelper.js';
import { SCENE_REDEMPTION, SCENE_SERVER_SELECTION } from '../sceneNames.js';

export class ServerSelectionScene extends BaseScene {
	constructor() {
		super(SCENE_SERVER_SELECTION);
	}

	init(data) {
		super.init(data);

		this.morePage = 0;
		this.cache.json.remove("serverList");
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "login",
			paths: ["assets/login/login.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "servers",
			paths: ["assets/servers/servers.json"]
		});

		loadServerList(this, "serverList", "old/servers", ClientPenguin.getClient()?.getToken());
	}

	createContent() {
		this.servers = this.cache.json.get("serverList").data.servers;

		// serversBackground
		const serversBackground = this.add.image(0, 0, "login", "login/background");
		serversBackground.setOrigin(0, 0);

		// serversWorldTitle
		const serversWorldTitle = this.add.image(443, 55, "servers", "servers/worldTitle");
		serversWorldTitle.setOrigin(0, 0);

		// serversLegend
		const serversLegend = this.add.image(237, 888, "servers", "servers/legend");
		serversLegend.setOrigin(0, 0);

		// serversMoreServers
		const serversMoreServers = this.add.image(1186, 535, "servers", "servers/moreServers");
		serversMoreServers.setOrigin(0, 0);

		// serversRedemption
		const serversRedemption = this.add.sprite(1309, 24, "servers", "servers/redemption0001");
		serversRedemption.setOrigin(0, 0);

		// serversSuggestedView
		const serversSuggestedView = this.add.container(0, 0, [serversWorldTitle, serversLegend, serversMoreServers, serversRedemption]);
		createSuggestedWorlds(this, serversSuggestedView);

		// serversMoreWindow
		const serversMoreWindow = this.add.image(108, 32, "servers", "servers/moreWindow");
		serversMoreWindow.setOrigin(0, 0);

		// serversMoreTitle
		const serversMoreTitle = this.add.image(461, 76, "servers", "servers/moreTitle");
		serversMoreTitle.setOrigin(0, 0);

		// serversMoreClose
		const serversMoreClose = this.add.image(1350, 64, "servers", "servers/moreClose");
		serversMoreClose.setOrigin(0, 0);

		// serversMoreUp
		const serversMoreUp = this.add.image(1284, 156, "servers", "servers/moreUp");
		serversMoreUp.setOrigin(0, 0);

		// serversMoreDown
		const serversMoreDown = this.add.image(1284, 824, "servers", "servers/moreDown");
		serversMoreDown.setOrigin(0, 0);

		// serversMoreList
		const serversMoreList = this.add.container(214, 156);

		// serversMoreView
		const serversMoreView = this.add.container(0, 0, [serversMoreWindow, serversMoreTitle, serversMoreClose, serversMoreUp, serversMoreDown, serversMoreList]);
		serversMoreView.visible = false;

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "servers_redemption",
			"phaserAnimationKey": "servers_redemption_play",
			"textureKey": "servers",
			"framePrefix": "servers/redemption",
			"frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1,
			"repeatDelay": 13750
		});

		serversRedemption.play("servers_redemption_play");
		// Creating animations ends here

		// Setting global instances starts here
		this.suggestedView = serversSuggestedView;
		this.moreView = serversMoreView;
		this.moreList = serversMoreList;
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		serversMoreServers.setInteractive({ pixelPerfect: true, useHandCursor: true });
		serversRedemption.setInteractive({ pixelPerfect: true, useHandCursor: true });
		serversMoreClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		serversMoreUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
		serversMoreDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(serversMoreClose, "servers/moreClose");
		addButtonStates(serversMoreUp, "servers/moreUp");
		addButtonStates(serversMoreDown, "servers/moreDown");

		serversMoreServers.on("pointerup", () => {
			showMoreServers(this, true);
		});

		serversRedemption.on("pointerup", () => {
			loadScene(this, SCENE_REDEMPTION, "Loading Content");
		});

		serversMoreClose.on("pointerup", () => {
			showMoreServers(this, false);
		});

		serversMoreUp.on("pointerup", () => {
			changeMorePage(this, -1);
		});

		serversMoreDown.on("pointerup", () => {
			changeMorePage(this, 1);
		});
		// All interactive events end here
	}
}
