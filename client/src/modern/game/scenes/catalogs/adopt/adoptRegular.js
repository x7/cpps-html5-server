import { addCenteredText, addTopCenteredText } from "./adoptText.js";

const ITEM_NAME_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#000000", wordWrap: { width: 197 } };

export function addRegularCongrats(scene, colour) {
    const name = scene.puffle.name;
    addPicture(scene, "adoptcongrats/regular/base");
    addPicture(scene, `adoptcongrats/regular/${colour}`);

    addCenteredText(scene, 742, 151, "Congratulations!", { fontFamily: "CatseyeCyrillicBold", fontSize: "76px", color: "#333333" });
    addCenteredText(scene, 386, 694, name, { fontFamily: "cpBurbankSmallBold", fontSize: "36px", color: "#333333", wordWrap: { width: 360 } });

    scene.add.text(698, 296, "Your new puffle comes with", { fontFamily: "cpBurbankSmall", fontSize: "26px", color: "#000000" });
    addItemIcon(scene, 943, "puffleos");
    addItemIcon(scene, 1149, "apple");
    addTopCenteredText(scene, 772, 522, "Adoption Certificate", ITEM_NAME_STYLE);
    addTopCenteredText(scene, 978, 522, "Puffle O's", ITEM_NAME_STYLE);
    addTopCenteredText(scene, 1186, 522, "Apple", ITEM_NAME_STYLE);

    scene.add.text(764, 664, `${name} will be in your igloo or backyard when you're not walking it!`, {
        fontFamily: "cpBurbankSmall",
        fontSize: "22px",
        color: "#000000",
        wordWrap: { width: 528 }
    });
}

function addPicture(scene, frame) {
    const picture = scene.add.image(0, 0, "adoptcongrats", frame);
    picture.setOrigin(0, 0);
}

function addItemIcon(scene, x, food) {
    const icon = scene.add.image(x, 395, "careicons", `care_icons/food/${food}`);
    icon.setOrigin(0, 0);
    icon.setScale(0.65);
}
