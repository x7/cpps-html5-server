export function setUpLodgeLamp(room, { tableLamp, lampButton, lampButton2 }) {
    room.showOnFrames(tableLamp, lampButton, 1);
    room.showOnFrames(tableLamp, lampButton2, 2);
    lampButton.on("pointerup", () => {
        room.goto(tableLamp, 2);
        room.playSound("switch", 1, 70);
    });

    lampButton2.on("pointerup", () => {
        room.goto(tableLamp, 1);
        room.playSound("switch", 1, 80);
    });
}

export function setUpLodgeMessages(room, {
    chestButton, umbrellasButton, sofaButton, couchButton, mulletButton, fireplaceButton, armchairButton, bookcaseButton,
    skiGearButton
}) {
    chestButton.on("pointerup", () => room.showMessage("lodge", "message1"));
    umbrellasButton.on("pointerup", () => room.showMessage("lodge", "message2"));
    sofaButton.on("pointerup", () => room.showMessage("lodge", "message3"));
    couchButton.on("pointerup", () => room.showMessage("lodge", "message4"));
    mulletButton.on("pointerup", () => room.showMessage("lodge", "message5"));
    fireplaceButton.on("pointerup", () => room.showMessage("lodge", "message6"));
    armchairButton.on("pointerup", () => room.showMessage("lodge", "message7"));
    bookcaseButton.on("pointerup", () => room.showMessage("lodge", "message8"));
    skiGearButton.on("pointerup", () => room.showMessage("lodge", "message9"));
}
