import { ClientPenguin } from "../../penguin/clientPenguin.js";
import { displayError } from "../error/errorHelper.js";
import { SERVER_CONNECTION_FAILED, SERVER_FULL } from "../error/errorTypes.js";
import { hideLoading, showLoading } from "../loading/loadingHelper.js";
import { connect, getManager } from "../../../network/network.js";
import { connectToServer } from "../../../../shared/network/serverConnection.js";
import { subscribePackets } from "../../../network/packets/registerPackets.js";
import { sendJoinServerPacket } from "../../../network/packets/world/joinServerPacket.js";

const FULL_POPULATION = 6;

const SUGGESTED_COUNT = 5;
const SUGGESTED_X = 374;
const SUGGESTED_TOP = 178;
const SUGGESTED_ROW_HEIGHT = 102;

const MORE_PER_PAGE = 22;
const MORE_COLUMNS = 2;
const MORE_COLUMN_WIDTH = 534;
const MORE_ROW_HEIGHT = 67;
const MORE_ROW_SCALE = 0.66;

const NAME_SIZE = 50;
const NAME_WIDTH = 303;

export function createSuggestedWorlds(scene, view) {
    const suggested = scene.servers.slice(0, SUGGESTED_COUNT);
    suggested.forEach((world, row) => {
        view.add(createWorldRow(scene, world, SUGGESTED_X, SUGGESTED_TOP + row * SUGGESTED_ROW_HEIGHT));
    });
}

export function showMoreServers(scene, visible) {
    scene.suggestedView.visible = !visible;
    scene.moreView.visible = visible;

    if(visible) {
        showMorePage(scene);
    }
}

export function changeMorePage(scene, step) {
    const page = scene.morePage + step;
    const lastPage = Math.ceil(scene.servers.length / MORE_PER_PAGE) - 1;
    if(page < 0 || page > lastPage) {
        return;
    }

    scene.morePage = page;
    showMorePage(scene);
}

function showMorePage(scene) {
    const sorted = [...scene.servers].sort((first, second) => first.name.localeCompare(second.name, undefined, { sensitivity: "base" }));
    const start = scene.morePage * MORE_PER_PAGE;
    const worlds = sorted.slice(start, start + MORE_PER_PAGE);

    scene.moreList.removeAll(true);
    worlds.forEach((world, position) => {
        const column = position % MORE_COLUMNS;
        const row = Math.floor(position / MORE_COLUMNS);
        const worldRow = createWorldRow(scene, world, column * MORE_COLUMN_WIDTH, row * MORE_ROW_HEIGHT);
        worldRow.setScale(MORE_ROW_SCALE);
        scene.moreList.add(worldRow);
    });
}

function createWorldRow(scene, world, x, y) {
    const row = addRowImage(scene, -3, -3, "worldRow");
    const hover = addRowImage(scene, -3, -3, "worldRowHover");
    hover.visible = false;

    const pop = addRowImage(scene, 476, -7, "worldPop" + world.population);
    const buddy = addRowImage(scene, 19, 16, world.buddies ? "worldBuddyOnline" : "worldBuddyOffline");
    const safeChat = addRowImage(scene, 424, 19, "worldSafeChat");
    safeChat.visible = world.safeChat;

    const name = scene.add.text(95, 17, world.name, { fontFamily: "Arial", fontSize: `${NAME_SIZE}px`, color: "#ffffff" });
    shrinkToFit(name);

    row.setInteractive({ pixelPerfect: true, useHandCursor: true });

    row.on("pointerover", () => {
        hover.visible = true;
    });

    row.on("pointerout", () => {
        hover.visible = false;
    });

    row.on("pointerup", () => {
        joinWorld(scene, world);
    });

    return scene.add.container(x, y, [row, hover, pop, buddy, safeChat, name]);
}

function addRowImage(scene, x, y, frame) {
    const image = scene.add.image(x, y, "servers", "servers/" + frame);
    image.setOrigin(0, 0);

    return image;
}

function shrinkToFit(name) {
    const bottom = name.y + name.height;
    let size = NAME_SIZE;
    while(name.width > NAME_WIDTH) {
        size--;
        name.setFontSize(size);
    }

    name.y = bottom - name.height;
}

async function joinWorld(scene, world) {
    if(world.population >= FULL_POPULATION) {
        displayError({ key: SERVER_FULL });
        return;
    }

    showLoading(scene, "Joining " + world.name);
    const client = ClientPenguin.getClient();
    const connected = await connectToServer(getManager(), world, (address) => connect(client.getToken(), client.getUsername(), address)).then(() => true, () => false);
    if(!connected) {
        hideLoading(scene, () => {
            displayError({ key: SERVER_CONNECTION_FAILED });
        });
        return;
    }

    subscribePackets(getManager(), client.getUsername(), world.id);
    sendJoinServerPacket(world.id);
}
