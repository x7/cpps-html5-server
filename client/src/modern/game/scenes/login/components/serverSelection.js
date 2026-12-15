import { BaseScene } from '../../../../../shared/game/scenes/baseScene';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes';
import { SCENE_SERVER_SELECTION, SCENE_UNLOCK_ITEMS } from '../../sceneNames';
import { displayLoading, removeLoading } from '../../loading/loadingHelper';
import { connect, getManager } from '../../../../network/network';
import { CLIENT_ADD_PLAYER, CLIENT_CHAT, CLIENT_DISCONNECT, CLIENT_LEAVE_ROOM, CLIENT_PLAY_ANIMATION, CLIENT_STOP_ANIMATION, CLIENT_THROW_SNOWBALL, CLIENT_UPDATE_CLOTHING, CLIENT_UPDATE_TABLE, CLIENT_UPDATE_WADDLE } from '../../../../network/topics';
import { ClientPenguin } from '../../../penguin/clientPenguin';
import { receiveJoinRoomPacket } from '../../../../network/packets/world/joinRoomPacket';
import { loadServerList } from '../../../../../shared/network/serverUrl';
import { receiveJoinServerPacket, sendJoinServerPacket } from '../../../../network/packets/world/joinServerPacket';
import { receiveBannedMessagePacket } from '../../../../network/packets/world/bannedMessagePacket';
import { receiveModerationPacket } from '../../../../network/packets/world/moderationPacket';
import { receiveWarningPacket } from '../../../../network/packets/world/warningPacket';
import { receiveInventoryPacket } from '../../../../network/packets/penguin/inventoryPacket';
import { receiveBuyItemPacket } from "../../../../network/packets/penguin/buyItemPacket.js";
import { receiveNewspaperPacket } from "../../../../network/packets/penguin/newspaperPacket.js";
import { receiveRecentStampsPacket, receiveStampEarnedPacket, receiveStampsPacket } from "../../../../network/packets/penguin/stampPacket.js";
import { receiveMailPacket, receiveNewMailPacket, receiveSendMailPacket } from "../../../../network/packets/penguin/mailPacket.js";
import { displayError } from '../../error/errorHelper';
import { SERVER_FULL } from '../../error/errorTypes';
import { IGLOO_QUEUES } from '../../../../network/packets/world/iglooPacket';
import { PUFFLE_QUEUES } from '../../../../network/packets/puffle/pufflePacket';
import { RAINBOW_PUFFLE_QUEST_QUEUES } from '../../../../network/packets/quests/rainbowPuffleQuestPacket';
import { WADDLE_QUEUES } from '../../../../network/packets/world/waddlePacket';
import { TABLE_QUEUES } from '../../../../network/packets/world/tablePacket';
import { GAME_QUEUES } from '../../../../network/packets/world/gamePacket';
import { receiveFindBuddyPacket, receiveModeratorPlayerPacket, receiveIgnoreUpdatePacket, receiveFindPlayerPacket, receiveFriendAddPacket, receiveFriendErrorPacket, receiveFriendOnlinePacket, receiveFriendRemovePacket, receiveFriendRequestPacket, receiveFriendsPacket } from '../../../../network/packets/friends/friendPacket';

const FULL_POPULATION = 6;
const SUGGESTED_COUNT = 5;
const SERVERS_PER_PAGE = 22;

const FRIEND_QUEUES = {
	"friends": receiveFriendsPacket,
	"friend_request": receiveFriendRequestPacket,
	"friend_add": receiveFriendAddPacket,
	"friend_remove": receiveFriendRemovePacket,
	"friend_online": receiveFriendOnlinePacket,
	"friend_error": receiveFriendErrorPacket,
	"find_player": receiveFindPlayerPacket,
	"find_buddy": receiveFindBuddyPacket,
	"moderator_player": receiveModeratorPlayerPacket,
	"ignore_update": receiveIgnoreUpdatePacket
};

const SUGGESTED_LAYOUT = {
	prefix: "server-selection",
	tile: [371, 179],
	name: [476, 199],
	fontSize: 50,
	maxWidth: 318,
	pop: [870, 198],
	popFull: [848, 186],
	buddy: [394, 200],
	safeChat: [798, 201]
};

const MORE_LAYOUT = {
	prefix: "more-servers",
	tile: [212, 158],
	name: [281, 171],
	fontSize: 33,
	maxWidth: 210,
	pop: [542, 170],
	popFull: [528, 161],
	buddy: [227, 172],
	safeChat: [495, 172]
};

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

		this.createSuggestedServers();
		this.createMoreServers();

		this.events.emit("scene-awake");
	}

	createSuggestedServers() {
		// server_selection_static
		const server_selection_static = this.add.image(237, 64, "serverselection", "server-selection/static");
		server_selection_static.setOrigin(0, 0);

		// server_selection_unlock_items_button
		const server_selection_unlock_items_button = this.add.image(1319, 41, "serverselection", "server-selection/badge");
		server_selection_unlock_items_button.setOrigin(0, 0);

		// server_selection_more_servers_button
		const server_selection_more_servers_button = this.add.image(1185, 539, "serverselection", "server-selection/more");
		server_selection_more_servers_button.setOrigin(0, 0);

		this.suggestedServers.add([server_selection_static, server_selection_unlock_items_button, server_selection_more_servers_button]);

		server_selection_unlock_items_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		server_selection_more_servers_button.setInteractive({ pixelPerfect: true, useHandCursor: true });

		server_selection_unlock_items_button.on("pointerup", () => {
			displayLoading(SCENE_SERVER_SELECTION, "Loading Unlock Items");
			removeLoading({
				currentScene: SCENE_SERVER_SELECTION,
				goToScene: SCENE_UNLOCK_ITEMS,
				goToSceneText: null,
				callback: null
			});
		});

		server_selection_more_servers_button.on("pointerup", () => {
			this.showMoreServers(true);
		});

		this.servers.slice(0, SUGGESTED_COUNT).forEach((server, idx) => {
			this.createServerRow(this.suggestedServers, SUGGESTED_LAYOUT, server, 0, idx * 102);
		});
	}

	createMoreServers() {
		// more_servers_panel
		const more_servers_panel = this.add.image(107, 36, "serverselection", "more-servers/panel");
		more_servers_panel.setOrigin(0, 0);

		// more_servers_close_button
		const more_servers_close_button = this.add.image(1349, 68, "serverselection", "more-servers/close");
		more_servers_close_button.setOrigin(0, 0);

		// more_servers_up_button
		const more_servers_up_button = this.add.image(1283, 160, "serverselection", "more-servers/up");
		more_servers_up_button.setOrigin(0, 0);

		// more_servers_down_button
		const more_servers_down_button = this.add.image(1283, 828, "serverselection", "more-servers/down");
		more_servers_down_button.setOrigin(0, 0);

		this.moreServersList = this.add.container(0, 0);
		this.moreServers.add([more_servers_panel, more_servers_close_button, more_servers_up_button, more_servers_down_button, this.moreServersList]);

		this.setupButton(more_servers_close_button, "close", () => {
			this.showMoreServers(false);
		});

		this.setupButton(more_servers_up_button, "up", () => {
			this.changeMorePage(-1);
		});

		this.setupButton(more_servers_down_button, "down", () => {
			this.changeMorePage(1);
		});

		this.renderMorePage();
	}

	showMoreServers(show) {
		this.suggestedServers.visible = !show;
		this.moreServers.visible = show;
	}

	changeMorePage(dir) {
		const maxPage = Math.max(0, Math.ceil(this.servers.length / SERVERS_PER_PAGE) - 1);
		const page = Math.min(Math.max(this.morePage + dir, 0), maxPage);
		if(page == this.morePage) {
			return;
		}

		this.morePage = page;
		this.renderMorePage();
	}

	renderMorePage() {
		this.moreServersList.removeAll(true);

		const sorted = [...this.servers].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
		const start = this.morePage * SERVERS_PER_PAGE;
		sorted.slice(start, start + SERVERS_PER_PAGE).forEach((server, idx) => {
			this.createServerRow(this.moreServersList, MORE_LAYOUT, server, (idx % 2) * 534, Math.floor(idx / 2) * 66);
		});
	}

	createServerRow(container, layout, server, dx, dy) {
		const frame = (name) => `${layout.prefix}/${name}`;
		const full = server.population >= FULL_POPULATION;

		const tile = this.add.image(layout.tile[0] + dx, layout.tile[1] + dy, "serverselection", frame("tile"));
		tile.setOrigin(0, 0);

		const name = this.add.text(layout.name[0] + dx, layout.name[1] + dy, server.name, { fontFamily: "Arial", fontSize: `${layout.fontSize}px`, color: "#ffffff", resolution: 2 });
		if(name.width > layout.maxWidth) {
			name.setScale(layout.maxWidth / name.width);
		}

		const popPos = full ? layout.popFull : layout.pop;
		const pop = this.add.image(popPos[0] + dx, popPos[1] + dy, "serverselection", frame(`pop${Math.min(server.population, FULL_POPULATION)}`));
		pop.setOrigin(0, 0);

		const buddy = this.add.image(layout.buddy[0] + dx, layout.buddy[1] + dy, "serverselection", frame("buddy"));
		buddy.setOrigin(0, 0);
		buddy.visible = server.buddies;

		const safeChat = this.add.image(layout.safeChat[0] + dx, layout.safeChat[1] + dy, "serverselection", frame("safeChat"));
		safeChat.setOrigin(0, 0);
		safeChat.visible = server.safeChat;

		container.add([tile, name, pop, buddy, safeChat]);

		tile.setInteractive({ pixelPerfect: true, useHandCursor: true });

		tile.on("pointerover", () => {
			tile.setFrame(frame("tileHover"));
		});

		tile.on("pointerout", () => {
			tile.setFrame(frame("tile"));
		});

		tile.on("pointerup", async () => {
			if(full) {
				displayError({ key: SERVER_FULL });
				return;
			}

			await this.connectToServer(server.id);
		});
	}

	setupButton(button, frame, onClick) {
		button.setInteractive({ pixelPerfect: true, useHandCursor: true });

		button.on("pointerover", () => {
			button.setFrame(`more-servers/${frame}Over`);
		});

		button.on("pointerout", () => {
			button.setFrame(`more-servers/${frame}`);
		});

		button.on("pointerdown", () => {
			button.setFrame(`more-servers/${frame}Down`);
		});

		button.on("pointerup", () => {
			button.setFrame(`more-servers/${frame}Over`);
			onClick();
		});
	}

	async connectToServer(serverId) {
		displayLoading(SCENE_SERVER_SELECTION, "Connecting to websocket");
		const networkManager = getManager();
		if(networkManager == null) {
			console.log("null");
			return;
		}

		const client = ClientPenguin.getClient();
		networkManager.subscribe(CLIENT_CHAT);
		networkManager.subscribeUserQueue(client.username, "join_room", receiveJoinRoomPacket);
		networkManager.subscribeUserQueue(client.username, "join_server", receiveJoinServerPacket);
		networkManager.subscribeUserQueue(client.username, "banned_message", receiveBannedMessagePacket);
		networkManager.subscribeUserQueue(client.username, "moderation", receiveModerationPacket);
		networkManager.subscribeUserQueue(client.username, "warning", receiveWarningPacket);
		networkManager.subscribeUserQueue(client.username, "inventory", receiveInventoryPacket);
		networkManager.subscribeUserQueue(client.username, "buy_item", receiveBuyItemPacket);
		networkManager.subscribeUserQueue(client.username, "newspaper", receiveNewspaperPacket);
		networkManager.subscribeUserQueue(client.username, "stamp_earned", receiveStampEarnedPacket);
		networkManager.subscribeUserQueue(client.username, "stamps", receiveStampsPacket);
		networkManager.subscribeUserQueue(client.username, "recent_stamps", receiveRecentStampsPacket);
		networkManager.subscribeUserQueue(client.username, "mail", receiveMailPacket);
		networkManager.subscribeUserQueue(client.username, "receive_mail", receiveNewMailPacket);
		networkManager.subscribeUserQueue(client.username, "send_mail", receiveSendMailPacket);
		for(const [queue, callback] of Object.entries({ ...FRIEND_QUEUES, ...IGLOO_QUEUES, ...PUFFLE_QUEUES, ...RAINBOW_PUFFLE_QUEST_QUEUES, ...WADDLE_QUEUES, ...TABLE_QUEUES, ...GAME_QUEUES })) {
			networkManager.subscribeUserQueue(client.username, queue, callback);
		}

		networkManager.subscribe(CLIENT_ADD_PLAYER);
		networkManager.subscribe(CLIENT_PLAY_ANIMATION)
		networkManager.subscribe(CLIENT_STOP_ANIMATION);
		networkManager.subscribe(CLIENT_THROW_SNOWBALL);
		networkManager.subscribe(CLIENT_DISCONNECT);
		networkManager.subscribe(CLIENT_LEAVE_ROOM);
		networkManager.subscribe(CLIENT_UPDATE_CLOTHING);
		networkManager.subscribe(CLIENT_UPDATE_WADDLE);
		networkManager.subscribe(CLIENT_UPDATE_TABLE);
		sendJoinServerPacket(serverId);
	}
}
