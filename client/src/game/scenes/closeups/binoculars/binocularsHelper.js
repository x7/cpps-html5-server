const BOATS = [
    "binoculars_boat1_play",
    "binoculars_boat2_play",
    "binoculars_fish1_play"
];

export function playRandomBoat(boats) {
    if(boats.anims.isPlaying) {
        return;
    }

    const randomBoat = BOATS[Math.floor(Math.random() * BOATS.length)];
    boats.play(randomBoat);
}
