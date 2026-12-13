import { getSceneManager } from "../../../../main";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { SCENE_CATALOG_ADOPT_CONGRATS, SCENE_PUFFLE_WALK_PROMPT } from "../../sceneNames";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const REGULAR_COLOURS = ["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "white"];

const ITEM_ICONS = [
    { frame: "care_icons/food/puffleos", x: 942.7, y: 394.7 },
    { frame: "care_icons/food/apple", x: 1149.1, y: 394.7 }
];
const ITEM_ICON_SCALE = 0.65;

const BUTTON_TEXT = { text: "OK", box: [642, 808, 216.69, 55.24], font: "cpBurbankSmallBold", size: 36, color: "#ffffff", align: "center", valign: "center" };

const REGULAR_TEXTS = [
    { text: "Congratulations!", box: [423.8, 94, 637.01, 113.89], font: "CatseyeCyrillicBold", size: 76, color: "#333333", align: "center", valign: "center" },
    { text: "%name%", box: [206, 662, 360, 63.99], font: "cpBurbankSmallBold", size: 36, color: "#333333", align: "center", valign: "center" },
    { text: "Your new puffle comes with", box: [697.9, 296, 579.02, 41.96], font: "cpBurbankSmall", size: 26, color: "#000000", align: "left", valign: "top" },
    { text: "Adoption Certificate", box: [673.7, 521.7, 197, 88], font: "cpBurbankSmall", size: 26, color: "#000000", align: "center", valign: "top" },
    { text: "Puffle O's", box: [879.7, 521.7, 197, 88], font: "cpBurbankSmall", size: 26, color: "#000000", align: "center", valign: "top" },
    { text: "Apple", box: [1087.7, 521.7, 197, 88], font: "cpBurbankSmall", size: 26, color: "#000000", align: "center", valign: "top" },
    { text: "%name% will be in your igloo or backyard when you're not walking it!", box: [764, 664, 527.87, 72], font: "cpBurbankSmall", size: 22, color: "#000000", align: "left", valign: "top" },
    BUTTON_TEXT
];

const CERTIFICATES = {
    orange1007: {
        frame: "wild_1007",
        colors: { name: "#9c2f00", certify: "#c77b3c", date: "#8b552a", text: "#9b3000" },
        boxes: { location: [246.8, 671.9, 487.87, 112.05], care: [839.2, 671.8, 488, 112], date: [632.5, 436, 485.99, 64] }
    },
    blue1006: {
        frame: "wild_1006",
        colors: { name: "#355257", certify: "#73b0bb", date: "#556b6e", text: "#355257" },
        boxes: { location: [246.7, 671.8, 488, 112], care: [839.2, 671.8, 488, 112], date: [632.5, 436, 485.99, 64] }
    },
    rainbow: {
        frame: "rainbow",
        colors: { name: "#2c3157", certify: "#3e4683", date: "#3e4683", text: "#325a5f" },
        boxes: { location: [308.7, 665.8, 488, 112], care: [813.2, 663.8, 488, 112], date: [634.7, 448.9, 485.99, 64] }
    }
};

export function showAdoptCongrats(puffle, options = {}) {
    const colour = getPuffleColour(puffle);
    if(!REGULAR_COLOURS.includes(colour) && CERTIFICATES[colour] == null) {
        walkAdoptedPuffle(puffle);
        return;
    }

    getSceneManager().launch(SCENE_CATALOG_ADOPT_CONGRATS, { puffle: puffle, closeWith: options.closeWith, walkIcon: options.walkIcon });
}

export function createAdoptCongrats(scene) {
    const colour = getPuffleColour(scene.puffle);

    const blocker = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    const certificate = CERTIFICATES[colour];
    if(certificate == null) {
        addRegular(scene, colour);
        return;
    }

    addCertificate(scene, certificate);
}

function addRegular(scene, colour) {
    addImage(scene, "adoptcongrats/regular/base");
    addImage(scene, `adoptcongrats/regular/${colour}`);
    for(const icon of ITEM_ICONS) {
        const image = scene.add.image(icon.x, icon.y, "careicons", icon.frame);
        image.setOrigin(0, 0);
        image.setScale(ITEM_ICON_SCALE);
    }

    addButtons(scene, "adoptcongrats/close");
    for(const text of REGULAR_TEXTS) {
        addText(scene, text);
    }
}

function addCertificate(scene, certificate) {
    const colors = certificate.colors;
    const boxes = certificate.boxes;
    const date = new Date(scene.puffle.adopted * 1000);
    const username = ClientPenguin.getClient().username;

    addImage(scene, `adoptcongrats/${certificate.frame}`);
    addButtons(scene, "adoptcongrats/closeWild");

    addText(scene, { text: "This certifies that", box: [632.5, 280.9, 661.81, 64], font: "cpBurbankSmallBold", size: 30, color: colors.certify, align: "left", valign: "center" });
    addText(scene, { text: "%name%", box: [632.5, 325, 477.54, 86.02], font: "cpBurbankSmallBold", size: 60, color: colors.name, align: "left", valign: "center" });
    addText(scene, { text: `was adopted by ${username}`, box: [632.5, 396.4, 712.83, 64], font: "cpBurbankSmallBold", size: 30, color: colors.certify, align: "left", valign: "center" });
    addText(scene, { text: `Adopted on: ${MONTHS[date.getMonth()]} ${date.getDate()}/${date.getFullYear()}`, box: boxes.date, font: "cpBurbankSmall", size: 24, color: colors.date, align: "left", valign: "center" });
    addText(scene, { text: "%name% will be in your igloo or backyard when you're not walking it!", box: boxes.location, font: "cpBurbankSmall", size: 24, color: colors.text, align: "center", valign: "center" });
    addText(scene, { text: "Play with and care for your wild puffles at stations around the island!", box: boxes.care, font: "cpBurbankSmall", size: 24, color: colors.text, align: "center", valign: "center" });
    addText(scene, BUTTON_TEXT);
}

function addImage(scene, frame) {
    const image = scene.add.image(0, 0, "adoptcongrats", frame);
    image.setOrigin(0, 0);

    return image;
}

function addButtons(scene, closeFrame) {
    const okButton = addImage(scene, "adoptcongrats/ok");
    okButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(okButton, "adoptcongrats/ok");
    okButton.on("pointerup", () => closeAdoptCongrats(scene));

    const closeButton = addImage(scene, closeFrame);
    closeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    closeButton.on("pointerup", () => closeAdoptCongrats(scene));
}

function addText(scene, data) {
    const [x, y, width, height] = data.box;
    const centered = data.align === "center";
    const middle = data.valign === "center";

    const text = scene.add.text(centered ? x + width / 2 : x, middle ? y + height / 2 : y, data.text.replaceAll("%name%", scene.puffle.name), {
        fontFamily: data.font,
        fontSize: `${data.size}px`,
        color: data.color,
        align: data.align,
        wordWrap: { width: width }
    });
    text.setOrigin(centered ? 0.5 : 0, middle ? 0.5 : 0);

    return text;
}

function closeAdoptCongrats(scene) {
    scene.sceneManager.stop(SCENE_CATALOG_ADOPT_CONGRATS);
    if(scene.walkIcon != null) {
        const puffle = scene.puffle;
        scene.sceneManager.launch(SCENE_PUFFLE_WALK_PROMPT, { puffle: puffle, icon: scene.walkIcon, closeWith: scene.closeWith, onWalk: () => walkAdoptedPuffle(puffle) });
        return;
    }

    walkAdoptedPuffle(scene.puffle);
    for(const name of scene.closeWith) {
        scene.sceneManager.stop(name);
    }
}

function walkAdoptedPuffle(puffle) {
    sendPuffleActionPacket(puffle.id, "walk", { walking: true });
}
