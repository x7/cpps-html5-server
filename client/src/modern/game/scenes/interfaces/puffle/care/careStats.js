import { addStatBar, getStatBarWidth } from "../statBar";
import { CARE_TEXTURE, addCareImage } from "./careImageHelper";

const STATS_X = 20;
const STATS_Y = 350;
const STAT_SPACING = 50;

const ICONS = { food: "food", play: "play", clean: "care", rest: "sleep" };
const FULL_STAT = 100;
const GOLD_TIME = 250;

export function createStats(scene) {
    scene.careStats = Object.keys(ICONS).map((stat, row) => createStatBar(scene, stat, row * STAT_SPACING));

    return scene.add.container(STATS_X, STATS_Y, scene.careStats);
}

function createStatBar(scene, stat, y) {
    const gold = addStatBar(scene, 34, 9, CARE_TEXTURE, "pufflecare/statsBar/gold", scene.puffle[stat]);
    gold.visible = scene.puffle[stat] > 0;

    const bar = scene.add.container(0, y, [
        addCareImage(scene, 0, 0, "statsBar/back"),
        gold,
        addCareImage(scene, 0, 0, "statsBar/front"),
        addCareImage(scene, 2, 2, `statsIcon/${ICONS[stat]}`)
    ]);
    bar.stat = stat;
    bar.gold = gold;

    return bar;
}

export function updateStats(scene) {
    for(const { stat, gold } of scene.careStats) {
        gold.visible = scene.puffle[stat] > 0;
        scene.tweens.add({ targets: gold, width: getStatBarWidth(gold, scene.puffle[stat]), duration: GOLD_TIME });
    }
}

export function areStatsFull(puffle) {
    return Object.keys(ICONS).every((stat) => puffle[stat] >= FULL_STAT);
}
