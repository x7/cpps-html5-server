import { getClip } from "../timeline/player/missingClip.js";

const WEATHER = {
    storm: showStorm,
    stormPassing: endStorm,
    roughWater: (game) => showWater(game, "angry"),
    calmWater: (game) => showWater(game, "show"),
    iceStorm: showIceStorm,
    iceStormPassing: endIceStorm
};

export function changeWeather(game, weather) {
    WEATHER[weather](game);
}

function showWater(game, frame) {
    getClip(game.root, "watersurface.watertop").gotoAndStop(frame);
}

function showStorm(game) {
    getClip(game.root, "bg").gotoAndStop("storm");
}

function endStorm(game) {
    getClip(game.root, "bg.storm").gotoAndPlay("end");
}

function showIceStorm(game) {
    getClip(game.root, "bg").gotoAndStop("icestorm");
    getClip(game.root, "map.water").gotoAndStop("waveicestorm");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("icestorm");
    showWater(game, "icestorm");
}

function endIceStorm(game) {
    endStorm(game);
    getClip(game.root, "map.water").gotoAndStop("waveendicestorm");
    getClip(game.root, "wave.wave.bulk").gotoAndStop("icestormend");
    showWater(game, "icestormend");
}
