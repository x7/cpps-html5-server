import { RADIAL_TEXTURE, addRadialImage, playRadialFrames } from "./radialImageHelper";
import { addStatBar } from "./statBar";

const WALKING_OFFSET = { x: 4, y: -306 };
const ROOM_OFFSET = { x: -76, y: -320 };
const OPEN_FRAMES = { start: 1, end: 12 };
const CLOSE_FRAMES = { start: 14, end: 24 };

const STATS = ["food", "play", "clean", "rest"];
const FIRST_BAR = { x: 45, y: 26 };
const BAR_SPACING = 42.3;

const NAME = { x: 77, y: -17 };
const NAME_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "20px", color: "#000000" };

export function createRadialStats(scene, puffleX, puffleY) {
    const offset = scene.puffle.walking ? WALKING_OFFSET : ROOM_OFFSET;
    const x = puffleX + offset.x;
    const y = puffleY + offset.y;
    const panel = addRadialImage(scene, x, y, "stats/1");

    const name = scene.add.text(NAME.x, NAME.y, scene.puffle.name, NAME_STYLE);
    name.setOrigin(0.5, 0);

    const bars = STATS.map((stat, row) => addStatBar(scene, FIRST_BAR.x, FIRST_BAR.y + row * BAR_SPACING, RADIAL_TEXTURE, "radial/bar", scene.puffle[stat]));
    const details = scene.add.container(x, y, [addRadialImage(scene, -1, 5, "statsbars"), ...bars, name]);
    details.visible = false;
    playRadialFrames(panel, "stats", OPEN_FRAMES, () => {
        details.visible = true;
    });

    return { panel, details };
}

export function hideRadialStats({ panel, details }) {
    details.visible = false;
    playRadialFrames(panel, "stats", CLOSE_FRAMES);
}
