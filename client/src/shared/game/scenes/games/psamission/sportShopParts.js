import { currentFrame } from "./missionLayer.js";

export function setUpShopDoors(room, { hqDoor, hqDoorButton, curtains, skiVillageDoor, skiVillageDoorButton, garysDoorButton }) {
    room.soundOnFrames(hqDoor, "doorThud", 3);
    room.soundOnFrames(hqDoor, "doorTurn", 8);
    room.soundOnFrames(hqDoor, "doorBolt", 22);
    room.soundOnFrames(hqDoor, "doorLock", 32);
    room.soundOnFrames(hqDoor, "doorSwing", 46);
    room.soundOnFrames(curtains, "doorThud", 2);
    hqDoorButton.on("pointerover", () => {
        room.goto(curtains, 1);
        room.play(hqDoor, 2);
    });

    hqDoorButton.on("pointerout", () => {
        hqDoor.stop();
        room.play(curtains, 2, () => room.goto(hqDoor, 1));
    });

    skiVillageDoorButton.on("pointerover", () => room.goto(skiVillageDoor, 2));
    skiVillageDoorButton.on("pointerout", () => room.goto(skiVillageDoor, 1));
    room.exitButton(hqDoorButton, "up", () => room.game.goToRoom("hq", -1420));
    room.exitButton(skiVillageDoorButton, "up", () => room.game.goToRoom("skivillage", -1140));
    room.exitButton(garysDoorButton, "up", () => room.showMessage("sportShop", "message12"));
}

export function setUpShopProps(room, { speaker, speakerButton, phone, phoneButton, bin, binButton }) {
    room.soundOnFrames(speaker, "bump", 3, 15, 27);
    speakerButton.on("pointerup", () => room.play(speaker, 2));
    phoneButton.on("pointerup", () => room.play(phone, 2));
    binButton.on("pointerup", () => room.goto(bin, currentFrame(bin) % 4 + 1));
}

export function setUpShopMessages(room, {
    posters, footWearButton, eyeWearButton, changeRoomsButton, clothesButton, snowboardsButton, wardrobeButton,
    cabinetButton, snowboardButton, gadgetButton, deskButton
}) {
    room.makeClickable(posters);
    posters.on("pointerup", () => room.showMessage("sportShop", "message11"));
    footWearButton.on("pointerup", () => room.showMessage("sportShop", "message1"));
    eyeWearButton.on("pointerup", () => room.showMessage("sportShop", "message2"));
    changeRoomsButton.on("pointerup", () => room.showMessage("sportShop", "message3"));
    clothesButton.on("pointerup", () => room.showMessage("sportShop", "message4"));
    snowboardsButton.on("pointerup", () => room.showMessage("sportShop", "message5"));
    wardrobeButton.on("pointerup", () => room.showMessage("sportShop", "message6"));
    cabinetButton.on("pointerup", () => room.showMessage("sportShop", "message6"));
    snowboardButton.on("pointerup", () => room.showMessage("sportShop", "message7"));
    gadgetButton.on("pointerup", () => room.showMessage("sportShop", "message9"));
    deskButton.on("pointerup", () => room.showMessage("sportShop", "message10"));
}
