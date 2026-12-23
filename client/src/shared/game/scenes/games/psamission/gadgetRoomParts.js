export function setUpGadgetProps(room, {
    hqDoor, hqDoorButton, shoe, shoeButton, mallet, malletButton, balloon, balloonButton
}) {
    room.showOnFrames(shoe, shoeButton, 1);
    room.showOnFrames(balloon, balloonButton, 1);
    room.soundOnFrames(balloon, "balloon", 2);
    hqDoorButton.on("pointerover", () => room.play(hqDoor, 2));
    hqDoorButton.on("pointerout", () => room.play(hqDoor, 7));
    shoeButton.on("pointerup", () => room.play(shoe, 2));
    malletButton.on("pointerup", () => room.play(mallet, 2));
    balloonButton.on("pointerup", () => room.play(balloon, 2));
}

export function setUpGadgetMessages(room, {
    robotButton, jetPackButton, javaButton, anvilButton, messageButton, toolsButton, blueprintsButton, labCoatButton,
    notesButton
}) {
    robotButton.on("pointerup", () => room.showMessage("gadget", "message1"));
    jetPackButton.on("pointerup", () => room.showMessage("gadget", "message4"));
    javaButton.on("pointerup", () => room.showMessage("gadget", "message5"));
    anvilButton.on("pointerup", () => room.showMessage("gadget", "message6"));
    messageButton.on("pointerup", () => room.showMessage("gadget", "message7"));
    toolsButton.on("pointerup", () => room.showMessage("gadget", "message8"));
    blueprintsButton.on("pointerup", () => room.showMessage("gadget", "message11"));
    labCoatButton.on("pointerup", () => room.showMessage("gadget", "message12"));
    notesButton.on("pointerup", () => room.showMessage("gadget", "message13"));
}
