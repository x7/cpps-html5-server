import { currentFrame } from "./missionLayer.js";

export function setUpSportShopDoor(room, { sportShopDoor, doorClosing, doorButton }) {
    room.soundOnFrames(sportShopDoor, "doorOpen", 2);
    room.soundOnFrames(sportShopDoor, "doorLock", 19);
    room.soundOnFrames(sportShopDoor, "doorBolt", 36);
    room.soundOnFrames(sportShopDoor, "doorTurn", 45);
    room.soundOnFrames(sportShopDoor, "doorThud", 57);
    room.onFrame(doorClosing, 5, () => {
        room.playSound("doorOpen");
        room.playSound("doorClose");
    });

    doorButton.on("pointerover", () => {
        room.goto(doorClosing, 1);
        room.play(sportShopDoor, 2);
    });

    doorButton.on("pointerout", () => {
        sportShopDoor.stop();
        room.play(doorClosing, 2, () => {
            room.goto(sportShopDoor, 1);
            room.goto(doorClosing, 1);
        });
    });
}

export function setUpGadgetDoor(room, { gadgetDoor, gadgetDoorButton, cameras }) {
    room.soundOnFrames(gadgetDoor, "slideOpen", 2);
    room.soundOnFrames(gadgetDoor, "slideClose", 7);
    gadgetDoorButton.on("pointerover", () => {
        cameras.forEach((camera) => room.goto(camera, 2));
        room.play(gadgetDoor, 2);
    });

    gadgetDoorButton.on("pointerout", () => {
        cameras.forEach((camera) => room.goto(camera, 1));
        room.play(gadgetDoor, 7);
    });
}

export function setUpHqProps(room, { bubble, bubbleButton, deskLamp, deskLampButton, bin, binButton }) {
    room.showOnFrames(bubble, bubbleButton, 1);
    room.soundOnFrames(bubble, "bubble", 2);
    room.soundOnFrames(deskLamp, "lampSqueak", 13);
    bubbleButton.on("pointerup", () => room.play(bubble, 2));
    deskLampButton.on("pointerup", () => room.play(deskLamp, 2));
    binButton.on("pointerup", () => room.goto(bin, currentFrame(bin) % 4 + 1));
}

export function setUpHqMessages(room, {
    coffeeButton, noticeBoardButton, mapButton, cabinetButton, inventionsButton, cameraButton, cameraButton2, cameraButton3
}) {
    coffeeButton.on("pointerup", () => room.showMessage("HQ", "message1"));
    noticeBoardButton.on("pointerup", () => room.showMessage("HQ", "message3"));
    mapButton.on("pointerup", () => room.showMessage("HQ", "message4"));
    cabinetButton.on("pointerup", () => room.showMessage("HQ", "message5"));
    inventionsButton.on("pointerup", () => room.showMessage("HQ", "message6"));
    cameraButton.on("pointerup", () => room.showMessage("HQ", "message7"));
    cameraButton2.on("pointerup", () => room.showMessage("HQ", "message7"));
    cameraButton3.on("pointerup", () => room.showMessage("HQ", "message7"));
}
