import { BaseScene } from '../../baseScene';
import { ASSET_TYPES } from '../../../assets/assetTypes';
import { SCENE_ROOM_TOWN, SCENE_SERVER_SELECTION } from '../../sceneNames';
import { displayLoading, removeLoading } from '../../loading/loadingHelper';
import { connect, getManager } from '../../../../network/network';
import { CLIENT_ADD_PLAYER, CLIENT_CHAT, CLIENT_DISCONNECT, CLIENT_LEAVE_ROOM, CLIENT_PLAY_ANIMATION, CLIENT_STOP_ANIMATION, CLIENT_TEST } from '../../../../network/topics';
import packetRegistry from '../../../../network/packets/packetRegistry';
import { ClientPenguin } from '../../../penguin/clientPenguin';
import { receiveJoinRoomPacket, sendJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket';

// TODO: get the list from the server
const SERVERS = [
	{ name: "Blizzard", population: 1, buddies: false, safeChat: false }
];

const ROW_HEIGHT = 102;

export class ServerSelectionScene extends BaseScene {
	constructor() {
		super(SCENE_SERVER_SELECTION);
	}

	init(data) {
		super.init(data);
		this.sceneManager.setCurrentScene(this);
	}

	preload() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "loginscreen",
			paths: ["assets/login/loginscreen-pack.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.PACK,
			name: "serverselection",
			paths: ["assets/login/serverselection-pack.json"]
		});
	}

	createContent() {
		// server_selection_background
		const server_selection_background = this.add.image(0, 0, "loginscreen", "login-screen/background");
		server_selection_background.setOrigin(0, 0);

		// server_selection_static
		const server_selection_static = this.add.image(237, 64, "serverselection", "server-selection/static");
		server_selection_static.setOrigin(0, 0);

		// server_selection_unlock_items_button
		const server_selection_unlock_items_button = this.add.image(1319, 41, "serverselection", "server-selection/badge");
		server_selection_unlock_items_button.setOrigin(0, 0);

		// server_selection_more_servers_button
		const server_selection_more_servers_button = this.add.image(1185, 539, "serverselection", "server-selection/more");
		server_selection_more_servers_button.setOrigin(0, 0);

		// Setting all interactives sprites starts here
		server_selection_unlock_items_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		server_selection_more_servers_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// TODO: more servers page + redemption
		SERVERS.slice(0, 5).forEach((server, idx) => this.createServerRow(server, idx * ROW_HEIGHT));

		this.events.emit("scene-awake");
	}

	createServerRow(server, offsetY) {
		const tile = this.add.image(371, 179 + offsetY, "serverselection", "server-selection/tile");
		tile.setOrigin(0, 0);

		const name = this.add.text(476, 199 + offsetY, server.name, { fontFamily: "Arial", fontSize: "50px", color: "#ffffff", resolution: 2 });
		const maxWidth = 318;
		if(name.width > maxWidth) {
			name.setScale(maxWidth / name.width);
		}

		const full = server.population >= 6;
		const pop = this.add.image(full ? 858 : 870, (full ? 183 : 198) + offsetY, "serverselection", `server-selection/pop${Math.min(server.population, 6)}`);
		pop.setOrigin(0, 0);

		const buddy = this.add.image(394, 200 + offsetY, "serverselection", "server-selection/buddy");
		buddy.setOrigin(0, 0);
		buddy.visible = server.buddies;

		const safeChat = this.add.image(798, 201 + offsetY, "serverselection", "server-selection/safeChat");
		safeChat.setOrigin(0, 0);
		safeChat.visible = server.safeChat;

		tile.setInteractive({ pixelPerfect: true, useHandCursor: true });

		tile.on("pointerover", () => {
			tile.setFrame("server-selection/tileHover");
		});

		tile.on("pointerout", () => {
			tile.setFrame("server-selection/tile");
		});

		tile.on("pointerup", async () => {
			if(full) {
				return;
			}

			await this.connectToServer();
		});
	}

	async connectToServer() {
		// first we connect to the websocket once connected we send packets
		displayLoading(SCENE_SERVER_SELECTION, "Connecting to websocket");
		const networkManager = getManager();
		if(networkManager == null) {
			console.log("null");
			return;
		}

		const client = ClientPenguin.getClient();
		sendJoinRoomPacket(SCENE_ROOM_TOWN);
		networkManager.subscribe(CLIENT_CHAT);
		packetRegistry.addPacket(`/user/${client.username}/queue/join_room`, receiveJoinRoomPacket);
		networkManager.subscribe(`/user/${client.username}/queue/join_room`);
		networkManager.subscribe(CLIENT_ADD_PLAYER);
		networkManager.subscribe(CLIENT_PLAY_ANIMATION)
		networkManager.subscribe(CLIENT_STOP_ANIMATION);
		networkManager.subscribe(CLIENT_DISCONNECT);
		networkManager.subscribe(CLIENT_LEAVE_ROOM);
	}
}
