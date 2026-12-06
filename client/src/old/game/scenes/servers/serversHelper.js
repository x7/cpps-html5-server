import serverData from "../../gamedata/servers/servers.json";
import { displayError } from "../error/errorHelper.js";
import { SERVER_FULL } from "../error/errorTypes.js";
import { showLoading, switchScene } from "../loading/loadingHelper.js";
import { SCENE_ROOM_TOWN } from "../sceneNames.js";

const ROW = serverData.row;
const MORE = serverData.more;

export function createSuggestedWorlds(scene, view) {
    const suggested = serverData.suggested;
    const worlds = scene.servers.slice(0, suggested.count);

    worlds.forEach((world, idx) => {
        view.add(createWorldRow(scene, world, suggested.x, suggested.y + idx * suggested.stepY));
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
    const lastPage = Math.ceil(scene.servers.length / MORE.perPage) - 1;
    if(page < 0 || page > lastPage) {
        return;
    }

    scene.morePage = page;
    showMorePage(scene);
}

function showMorePage(scene) {
    const start = scene.morePage * MORE.perPage;
    const sorted = [...scene.servers].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));

    scene.moreList.removeAll(true);
    sorted.slice(start, start + MORE.perPage).forEach((world, idx) => {
        const row = createWorldRow(scene, world, (idx % MORE.columns) * MORE.stepX, Math.floor(idx / MORE.columns) * MORE.stepY);
        row.setScale(MORE.scaleX, MORE.scaleY);
        scene.moreList.add(row);
    });
}

function createWorldRow(scene, world, x, y) {
    const row = addRowImage(scene, ROW.row, "worldRow");
    const hover = addRowImage(scene, ROW.row, "worldRowHover");
    const pop = addRowImage(scene, ROW.pop, "worldPop" + world.population);
    const buddy = addRowImage(scene, ROW.buddy, world.buddies ? "worldBuddyOnline" : "worldBuddyOffline");
    const safeChat = addRowImage(scene, ROW.safeChat, "worldSafeChat");
    hover.visible = false;
    safeChat.visible = world.safeChat;

    const name = scene.add.text(ROW.name.x, ROW.name.y, world.name, { fontFamily: "Arial", fontSize: ROW.name.fontSize + "px", color: "#ffffff" });
    fitText(name, ROW.name.maxWidth);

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

function addRowImage(scene, pos, frame) {
    const img = scene.add.image(pos.x, pos.y, "servers", "servers/" + frame);
    img.setOrigin(0, 0);

    return img;
}

function fitText(text, maxWidth) {
    const height = text.height;
    let size = parseInt(text.style.fontSize);
    while(text.width > maxWidth) {
        size--;
        text.setFontSize(size);
    }

    text.y += height - text.height;
}

function joinWorld(scene, world) {
    if(world.population >= serverData.fullPopulation) {
        displayError({ key: SERVER_FULL });
        return;
    }

    showLoading(scene, "Joining " + world.name);
    switchScene(scene, SCENE_ROOM_TOWN, "Joining Town");
}
