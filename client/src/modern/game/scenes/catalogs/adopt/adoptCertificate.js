import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { getPuffleColour } from "../../../puffles/puffleHelper";
import { addCenteredText, addLeftText } from "./adoptText.js";

const TEXT_X = 633;

const WILD_LAYOUT = {
    dateY: 468,
    tipsY: 728,
    locationTipX: 491,
    careTipX: 1083
};

const RAINBOW_LAYOUT = {
    dateY: 481,
    tipsY: 721,
    locationTipX: 553,
    careTipX: 1057
};

const BLUE_TEXT = { nameColor: "#355257", certifyColor: "#73b0bb", dateColor: "#556b6e", tipColor: "#355257" };
const GREEN_TEXT = { nameColor: "#003d00", certifyColor: "#78c470", dateColor: "#006600", tipColor: "#006600" };
const PINK_TEXT = { nameColor: "#382443", certifyColor: "#bd8caf", dateColor: "#b03d8e", tipColor: "#562548" };
const RED_TEXT = { nameColor: "#660000", certifyColor: "#d38d8a", dateColor: "#990000", tipColor: "#990000" };

const CERTIFICATES = {
    orange1007: {
        picture: "adoptcongrats/wild_1007",
        layout: WILD_LAYOUT,
        nameColor: "#9c2f00",
        certifyColor: "#c77b3c",
        dateColor: "#8b552a",
        tipColor: "#9b3000"
    },
    blue1006: {
        picture: "adoptcongrats/wild_1006",
        layout: WILD_LAYOUT,
        ...BLUE_TEXT
    },
    green1008: createWildCertificate(1008, GREEN_TEXT),
    orange1009: createWildCertificate(1009, { nameColor: "#681902", certifyColor: "#d89c70", dateColor: "#aa3e00", tipColor: "#aa3e00" }),
    pink1010: createWildCertificate(1010, PINK_TEXT),
    blue1011: createWildCertificate(1011, BLUE_TEXT),
    green1012: createWildCertificate(1012, GREEN_TEXT),
    pink1013: createWildCertificate(1013, PINK_TEXT),
    white1014: createWildCertificate(1014, { nameColor: "#4e4f53", certifyColor: "#989893", dateColor: "#4e4f53", tipColor: "#4e4f53" }),
    red1015: createWildCertificate(1015, RED_TEXT),
    blue1016: createWildCertificate(1016, BLUE_TEXT),
    black1017: createWildCertificate(1017, { nameColor: "#271f1a", certifyColor: "#9b9b9b", dateColor: "#333333", tipColor: "#333333" }),
    red1018: createWildCertificate(1018, { ...RED_TEXT, certifyColor: "#990000" }),
    purple1019: createWildCertificate(1019, { nameColor: "#471b55", certifyColor: "#a889b3", dateColor: "#3b313f", tipColor: "#3b313f" }),
    yellow1020: createWildCertificate(1020, { nameColor: "#325a5f", certifyColor: "#a7c6c0", dateColor: "#556b6e", tipColor: "#325a5f" }),
    rainbow: {
        picture: "adoptcongrats/rainbow",
        layout: RAINBOW_LAYOUT,
        nameColor: "#2c3157",
        certifyColor: "#3e4683",
        dateColor: "#3e4683",
        tipColor: "#325a5f"
    }
};

const REGULAR_CERTIFICATE = { ...CERTIFICATES.blue1006, picture: "adoptcongrats/certificate" };
const REGULAR_PUFFLE = { x: 69, y: 20, scale: 0.85 };

function createWildCertificate(id, colors) {
    return { image: `certificate_${id}`, layout: WILD_LAYOUT, ...colors };
}

export function loadCertificate(scene) {
    const image = CERTIFICATES[getPuffleColour(scene.puffle)]?.image;
    if(image == null) {
        return;
    }

    scene.assetManager.load({
        scene: scene,
        type: ASSET_TYPES.IMAGE,
        name: image,
        paths: [`assets/catalogs/adopt/certificates/${image}.webp`]
    });
}

export function hasCertificate(colour) {
    return CERTIFICATES[colour] != null;
}

export function addCertificate(scene, colour) {
    const certificate = CERTIFICATES[colour] ?? REGULAR_CERTIFICATE;
    addBackground(scene, certificate);
    if(!hasCertificate(colour)) {
        const puffle = addPicture(scene, REGULAR_PUFFLE.x, REGULAR_PUFFLE.y, `adoptcongrats/regular/${colour}`);
        puffle.setScale(REGULAR_PUFFLE.scale);
    }

    addAdoptionDetails(scene, certificate);
    addTips(scene, certificate);
}

function addBackground(scene, certificate) {
    if(certificate.image == null) {
        addPicture(scene, 0, 0, certificate.picture);
        return;
    }

    const background = scene.add.image(0, 0, certificate.image);
    background.setOrigin(0, 0);
}

function addPicture(scene, x, y, frame) {
    const picture = scene.add.image(x, y, "adoptcongrats", frame);
    picture.setOrigin(0, 0);

    return picture;
}

function addAdoptionDetails(scene, certificate) {
    const username = ClientPenguin.getClient().username;
    const certifyStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "30px", color: certificate.certifyColor };
    const nameStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "60px", color: certificate.nameColor, wordWrap: { width: 478 } };
    const dateStyle = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: certificate.dateColor };

    addLeftText(scene, TEXT_X, 313, "This certifies that", certifyStyle);
    addLeftText(scene, TEXT_X, 368, scene.puffle.name, nameStyle);
    addLeftText(scene, TEXT_X, 428, `was adopted by ${username}`, certifyStyle);
    addLeftText(scene, TEXT_X, certificate.layout.dateY, `Adopted on: ${getAdoptionDate(scene.puffle)}`, dateStyle);
}

function addTips(scene, certificate) {
    const { layout, tipColor } = certificate;
    const tipStyle = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: tipColor, wordWrap: { width: 488 } };

    addCenteredText(scene, layout.locationTipX, layout.tipsY, `${scene.puffle.name} will be in your igloo or backyard when you're not walking it!`, tipStyle);
    addCenteredText(scene, layout.careTipX, layout.tipsY, "Play with and care for your wild puffles at stations around the island!", tipStyle);
}

function getAdoptionDate(puffle) {
    const date = new Date(puffle.adopted * 1000);
    const month = date.toLocaleString("en-US", { month: "long" });

    return `${month} ${date.getDate()}/${date.getFullYear()}`;
}
