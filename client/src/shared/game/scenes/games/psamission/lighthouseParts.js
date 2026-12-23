export function setUpInstruments(room, {
    piano, pianoButton, guitar, guitarButton, cymbal, cymbalButton, cymbal2, cymbal2Button, tomTom, tomTomButton, tomTom2,
    tomTom2Button, hiHat, hiHatButton, floorDrum, floorDrumButton, bassDrum, bassDrumButton
}) {
    room.soundOnFrames(guitar, "guitar", 2);
    room.soundOnFrames(cymbal, "cymbal", 2);
    room.soundOnFrames(cymbal2, "cymbal2", 2);
    room.soundOnFrames(tomTom, "tomTom", 2);
    room.soundOnFrames(tomTom2, "tomTom2", 2);
    room.soundOnFrames(hiHat, "hiHat", 2);
    room.soundOnFrames(floorDrum, "floorDrum", 2);
    room.soundOnFrames(bassDrum, "bassDrum", 2);
    guitarButton.on("pointerover", () => room.play(guitar, 2));
    pianoButton.on("pointerup", () => room.play(piano, 2));
    cymbalButton.on("pointerup", () => room.play(cymbal, 2));
    cymbal2Button.on("pointerup", () => room.play(cymbal2, 2));
    tomTomButton.on("pointerup", () => room.play(tomTom, 2));
    tomTom2Button.on("pointerup", () => room.play(tomTom2, 2));
    hiHatButton.on("pointerup", () => room.play(hiHat, 2));
    floorDrumButton.on("pointerup", () => room.play(floorDrum, 2));
    bassDrumButton.on("pointerup", () => room.play(bassDrum, 2));
}
