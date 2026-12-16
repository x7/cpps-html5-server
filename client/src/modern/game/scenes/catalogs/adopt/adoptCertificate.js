import { ClientPenguin } from "../../../penguin/clientPenguin";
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
        nameColor: "#355257",
        certifyColor: "#73b0bb",
        dateColor: "#556b6e",
        tipColor: "#355257"
    },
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

export function hasCertificate(colour) {
    return CERTIFICATES[colour] != null;
}

export function addCertificate(scene, colour) {
    const certificate = CERTIFICATES[colour] ?? REGULAR_CERTIFICATE;
    addPicture(scene, 0, 0, certificate.picture);
    if(!hasCertificate(colour)) {
        const puffle = addPicture(scene, REGULAR_PUFFLE.x, REGULAR_PUFFLE.y, `adoptcongrats/regular/${colour}`);
        puffle.setScale(REGULAR_PUFFLE.scale);
    }

    addAdoptionDetails(scene, certificate);
    addTips(scene, certificate);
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
