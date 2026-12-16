import { getClip } from "../timeline/player/missingClip.js";
import { SURFACES } from "./wavesWater.js";

export function placeShark(game) {
    const shark = game.root.attach("shark", "shark", 102);
    shark.x = -3000;
    shark.y = getClip(game.root, "map.water").y + 500;
    shark.gotoAndStop("gone");
    game.sharkSpeed = 2;
    game.sharkEnergy = 10;
}

export function placePlayer(game) {
    const player = game.root.attach("player", "player", 100);
    player.x = 480;
    player.y = 0;
    game.playercamera = 480;
    if(game.hasPuffle != true) {
        return;
    }

    const puffle = game.root.attach("puffle", "puffle", 99);
    puffle.x = player.x + 100;
    puffle.y = player.y - 300;
    puffle.gotoAndStop("air");
    game.root.attach("puffleswap", "puffleswap", 101);
    game.puffleBehindPlayer = true;
}

export function placeSurfaces(game) {
    const water = getClip(game.root, "map.water");
    for(const { name } of SURFACES) {
        const surface = getClip(game.root, name);
        surface.x = 380;
        surface.y = water.y + 502;
    }
}

export function placeWorld(game) {
    const map = game.root.attach("map", "map", -1004);
    const water = getClip(map, "water");
    water.x = 380;
    water.y = 240;
    game.root.attach("playerswake", "playerswake", -1002);
    const curl = game.root.attach("wavecurl", "wavecurl", -1001);
    curl.x = getClip(game.root, "wave").x + 1510;
    curl.y = water.y - map.y;
    game.root.attach("watersurface", "watersurface", -1003);
    game.root.attach("watersurface2", "watersurface2", -1000);
    game.root.attach("watersurface3", "watersurface3", -999);
    game.root.attach("watersurface4", "watersurface4", -998);
    placeSurfaces(game);
    const wave = game.root.attach("wave", "wave", 103);
    wave.x = -1400;
    wave.y = 240;
}

export function placeInterface(game) {
    const ui = game.root.attach("screeninterface", "screeninterface", 104);
    ui.x = 0;
    ui.y = 0;
    game.lives = 3;
    getClip(ui, "livesRemaining").gotoAndStop(game.lives + 1);
    getClip(ui, "displayscore.stylePoints_tf").text = String(game.stylePointsCount);
    if(game.playstyle == "freestyle" && game.showsTips == false) {
        getClip(ui, "tips").visible = false;
        getClip(ui, "speedhelper").visible = false;
    }

    if(game.playstyle == "freestyle" && game.showsTips != false) {
        getClip(ui, "tips").gotoAndStop("freestyletips");
    }

    if(game.playstyle == "competition") {
        getClip(ui, "judgescores").gotoAndStop("judgebars");
    }

    if(game.playstyle == "survival") {
        getClip(ui, "displayscore").gotoAndStop("survival");
        getClip(ui, "displayscore.survivalScore_tf").text = "0";
    }
}

export function clearWorld(game) {
    game.gameplay = false;
    for(const name of ["player", "shark", "puffle"]) {
        getClip(game.root, name).remove();
    }

    getClip(game.root, "map").gotoAndStop("gone");
    for(const { name } of SURFACES) {
        getClip(game.root, name).gotoAndStop("gone");
    }

    getClip(game.root, "playerswake").y += 9000;
    for(const name of ["wave", "screeninterface", "cutscene"]) {
        getClip(game.root, name).remove();
    }
}
