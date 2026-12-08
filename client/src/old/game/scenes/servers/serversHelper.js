import { ClientPenguin } from "../../penguin/clientPenguin.js";
import { displayError } from "../error/errorHelper.js";
import { SERVER_FULL } from "../error/errorTypes.js";
import { showLoading } from "../loading/loadingHelper.js";
import { getManager } from "../../../network/network.js";
import { subscribePackets } from "../../../network/packets/registerPackets.js";
import { sendJoinServerPacket } from "../../../network/packets/world/joinServerPacket.js";

const FULL_POPULATION = 6;
const SUGGESTED_COUNT = 5;
const MORE_PER_PAGE = 22;

export function createSuggestedWorlds(scene, view) {
    const count = Math.min(scene.servers.length, SUGGESTED_COUNT);
    for(let i = 0; i < count; i++) {
        view.add(createWorldRow(scene, scene.servers[i], 374, 178 + i * 102));
    }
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
    const sorted = [...scene.servers].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
    const start = scene.morePage * MORE_PER_PAGE;
    const worlds = sorted.slice(start, start + MORE_PER_PAGE);

    scene.moreList.removeAll(true);
    for(let i = 0; i < worlds.length; i++) {
        const x = (i % 2) * 533.9;
        const y = Math.floor(i / 2) * 66.8;

        const row = createWorldRow(scene, worlds[i], x, y);
        row.setScale(0.6623, 0.6614);
        scene.moreList.add(row);
    }
}

function createWorldRow(scene, world, x, y) {
    const row = addRowImage(scene, -3, -3, "worldRow");
    const hover = addRowImage(scene, -3, -3, "worldRowHover");
    hover.visible = false;

    const pop = addRowImage(scene, 476, -7, "worldPop" + world.population);
    const buddy = addRowImage(scene, 19, 16, world.buddies ? "worldBuddyOnline" : "worldBuddyOffline");
    const safeChat = addRowImage(scene, 424, 19, "worldSafeChat");
    safeChat.visible = world.safeChat;

    const name = scene.add.text(95, 17, world.name, { fontFamily: "Arial", fontSize: "50px", color: "#ffffff" });
    fitText(name, 303);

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
    const img = scene.add.image(x, y, "servers", "servers/" + frame);
    img.setOrigin(0, 0);

    return img;
}

function fitText(text, maxWidth) {
    const height = text.height;
    let size = 50;
    while(text.width > maxWidth) {
        size--;
        text.setFontSize(size);
    }

    text.y += height - text.height;
}

function joinWorld(scene, world) {
    if(world.population >= FULL_POPULATION) {
        displayError({ key: SERVER_FULL });
        return;
    }

    showLoading(scene, "Joining " + world.name);
    subscribePackets(getManager(), ClientPenguin.getClient().getUsername());
    sendJoinServerPacket(world.id);
}
