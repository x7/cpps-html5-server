import { BaseScene } from '../../../../../shared/game/scenes/baseScene';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes';
import { SCENE_SERVER_SELECTION } from "../../sceneNames";
import { ClientPenguin } from '../../../penguin/clientPenguin';
import { loadServerList } from '../../../../../shared/network/serverUrl';
import { createSuggestedServers, createMoreServers } from "./serverSelectionHelper.js";

export class ServerSelectionScene extends BaseScene {
	constructor() {
		super(SCENE_SERVER_SELECTION);
	}

	init(data) {
		super.init(data);
		this.sceneManager.setCurrentScene(this);
		this.morePage = 0;

		// always grab the live population
		this.cache.json.remove("servers");
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "loginscreen",
			paths: ["assets/login/loginscreen.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "serverselection",
			paths: ["assets/login/serverselection.json"]
		});

		loadServerList(this, "servers", "servers", ClientPenguin.getClient()?.getToken());
	}

	createContent() {
		// server_selection_background
		const server_selection_background = this.add.image(0, 0, "loginscreen", "login-screen/background");
		server_selection_background.setOrigin(0, 0);

		this.servers = this.cache.json.get("servers").data.servers;

		this.suggestedServers = this.add.container(0, 0);
		this.moreServers = this.add.container(0, 0);
		this.moreServers.visible = false;

		createSuggestedServers(this);
		createMoreServers(this);

		this.events.emit("scene-awake");
	}
}
