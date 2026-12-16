import { addButtonStates } from "../../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_TREASURE_TIPS } from "../../../sceneNames";

const BROWN = "#645442";
const TITLE_STYLE = { fontFamily: "cpFeltTipRomanHvy", fontSize: "54px", color: "#EDE3D3", stroke: BROWN, strokeThickness: 10 };
const HEADING_STYLE = { fontFamily: "cpFeltTipRomanHvy", fontSize: "26px", color: BROWN, align: "center" };
const TIP_STYLE = { ...HEADING_STYLE, fontFamily: "cpFeltTipRoman" };
const OK_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "28px", color: "#FEFAD5" };

const TITLE_Y = 144;
const HEADING_Y = 248;
const TIP_Y = 594;

const TIPS = [
    { x: 361, heading: "Take good care\nof your pet!", tip: "Healthy puffles can\ndig up more coins." },
    { x: 729, heading: "Take a break\nwhile walking.", tip: "Puffles can hunt for\ntreasure when you stop." },
    { x: 1116, heading: "If your puffle finds\ntreasure, it'll start digging.", tip: "If not, try another spot." }
];

export function createTreasureTips(scene) {
    addPicture(scene, "background");
    addText(scene, 742, TITLE_Y, "Puffle Treasure Hunting", TITLE_STYLE);
    for(const { x, heading, tip } of TIPS) {
        addText(scene, x, HEADING_Y, heading, HEADING_STYLE);
        addText(scene, x, TIP_Y, tip, TIP_STYLE);
    }

    const okButton = addCloseButton(scene, "ok");
    addButtonStates(okButton, "treasuretips/ok");
    addText(scene, 1085, 702, "OK", OK_STYLE);

    addCloseButton(scene, "close");
}

function addPicture(scene, frame) {
    const picture = scene.add.image(0, 0, "treasuretips", `treasuretips/${frame}`);
    picture.setOrigin(0, 0);

    return picture;
}

function addText(scene, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0);
}

function addCloseButton(scene, frame) {
    const button = addPicture(scene, frame);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    button.on("pointerup", () => scene.sceneManager.stop(SCENE_INTERFACE_TREASURE_TIPS));

    return button;
}
