import { SCENE_SERVER_SELECTION } from "../../sceneNames.js";
import { displayLoading, removeLoading } from "../../loading/loadingHelper.js";
import { displayError } from "../../error/errorHelper.js";
import { FAILED_TO_CONNECT_TO_SERVER, SERVER_FULL } from "../../error/errorTypes.js";
import { connect, getManager } from "../../../../network/network.js";
import { subscribePackets } from "../../../../network/packets/registerPackets.js";
import { sendJoinServerPacket } from "../../../../network/packets/world/joinServerPacket.js";
import { connectToServer } from "../../../../../shared/network/serverConnection.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";

const FULL_POPULATION = 6;

const BUDDY_X = 49;
const NAME_X = 105;
const SAFE_CHAT_X = 455;
const POPULATION_X = 605;

const NAME_MAX_WIDTH = 318;
const NAME_STYLE = { fontFamily: "Arial", fontSize: "50px", color: "#ffffff", resolution: 2 };

export function createServerRow(scene, server, x, y) {
	const tile = addRowImage(scene, 0, "tile");
	tile.setOrigin(0, 0.5);
	setupTile(tile, server);

	const buddy = addRowImage(scene, BUDDY_X, "buddy");
	buddy.visible = server.buddies;

	const safeChat = addRowImage(scene, SAFE_CHAT_X, "safeChat");
	safeChat.visible = server.safeChat;

	const population = addRowImage(scene, POPULATION_X, `pop${Math.min(server.population, FULL_POPULATION)}`);

	return scene.add.container(x, y, [tile, createServerName(scene, server.name), population, buddy, safeChat]);
}

function addRowImage(scene, x, name) {
	return scene.add.image(x, 0, "serverselection", `server-selection/${name}`);
}

function createServerName(scene, serverName) {
	const name = scene.add.text(NAME_X, 0, serverName, NAME_STYLE);
	name.setOrigin(0, 0.5);
	if(name.width > NAME_MAX_WIDTH) {
		name.setScale(NAME_MAX_WIDTH / name.width);
	}

	return name;
}

function setupTile(tile, server) {
	tile.setInteractive({ pixelPerfect: true, useHandCursor: true });

	tile.on("pointerover", () => {
		tile.setFrame("server-selection/tileHover");
	});

	tile.on("pointerout", () => {
		tile.setFrame("server-selection/tile");
	});

	tile.on("pointerup", () => {
		if(server.population >= FULL_POPULATION) {
			displayError({ key: SERVER_FULL });
			return;
		}

		joinServer(server);
	});
}

async function joinServer(server) {
	displayLoading(SCENE_SERVER_SELECTION, "Connecting to websocket");
	const client = ClientPenguin.getClient();
	const connected = await connectToServer(getManager(), server, (address) => connect(client.getToken(), address)).then(() => true, () => false);
	if(!connected) {
		removeLoading({
			currentScene: SCENE_SERVER_SELECTION,
			goToScene: null,
			goToSceneText: null,
			callback: () => {
				displayError({ key: FAILED_TO_CONNECT_TO_SERVER });
			}
		});
		return;
	}

	subscribePackets(getManager(), client.username, server.id);
	sendJoinServerPacket(server.id);
}
