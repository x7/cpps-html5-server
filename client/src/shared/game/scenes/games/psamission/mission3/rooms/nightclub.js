import { clipName } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class NightClubRoom extends MissionRoom {
    create() {
        this.width = 3581;
        this.loops = true;
        this.anchors = {
            sad: [
                { frame: 2, x: -178, y: 604 }
            ]
        };

        const exitDoor = this.addButton("exitDoor", [1260, 202], [1212, 202], [1258, 203]);

        // nightclubBackground
        this.add.image(-2, -80, "nightclubBackground");
        this.add.image(3998, -80, "nightclubBackgroundPart2");

        // danceFloor
        const danceFloor = this.add.sprite(4612, 687, "danceFloor/0001");

        // curtains
        this.add.image(98, -54, "curtains");

        // loungeDoor
        this.add.image(4098, -54, "loungeDoor");

        // loungeSign
        const loungeSign = this.add.sprite(4663, 135, "loungeSign/0001");

        // posters
        this.add.image(5902, 233, "posters");

        // loungeLights
        const loungeLights = this.add.sprite(4708, 97, "loungeLights/0001");

        // clubEquipment
        this.add.image(949, -61, "clubEquipment");
        this.add.image(4949, -61, "clubEquipmentPart2");

        // speakerDoor
        const speakerDoor = this.add.sprite(3498, 338, "speakerDoor/0001");

        // speaker1
        const speaker1 = this.addLoop(1068, 439, "speaker1", 10);

        // speaker2
        const speaker2 = this.addLoop(1706, 387, "speaker2", 10);

        // speaker3
        const speaker3 = this.addLoop(2309, 429, "speaker3", 10);

        // speaker4
        const speaker4 = this.addLoop(1580, 48, "speaker4", 10);

        // speaker5
        const speaker5 = this.addLoop(1739, 74, "speaker5", 10);

        // speaker6
        const speaker6 = this.addLoop(5493, 161, "speaker6", 10);

        // speaker7
        const speaker7 = this.addLoop(6971, 162, "speaker7", 10);

        // speaker8
        const speaker8 = this.addLoop(4103, 439, "speaker8", 10);

        // speaker9
        const speaker9 = this.addLoop(2948, 429, "speaker9", 10);

        // speaker10
        const speaker10 = this.addLoop(3698, 48, "speaker10", 10);

        // speaker11
        const speaker11 = this.addLoop(3532, 74, "speaker11", 10);

        const speakerDoorButton = this.addHitArea(3505, 344, "speakerDoorButtonHit");

        // spotlight1
        const spotlight1 = this.add.image(4358, 254, "spotlight1");

        // spotlight2
        const spotlight2 = this.add.image(5264, 89, "spotlight2");

        // spotlight3
        const spotlight3 = this.add.image(6602, 89, "spotlight3");

        // spotlight4
        const spotlight4 = this.add.image(5707, 102, "spotlight4");

        // spotlight5
        const spotlight5 = this.add.image(3262, 159, "spotlight5");

        // spotlight6
        const spotlight6 = this.add.image(-559, 89, "spotlight6");

        const loungeButton = this.addHitArea(4383, 233, "loungeButtonHit");

        // greenPuffle
        const greenPuffle = this.addLoop(4148, 140, "greenPuffle", 188);

        const greenPuffleButton = this.addHitArea(4159, 296, "greenPuffleButtonHit");

        // worriedPuffle
        const worriedPuffle = this.addLoop(4144, 272, "worriedPuffle", 87);

        const worriedPuffleButton = this.addHitArea(4170, 310, "worriedPuffleButtonHit");

        // sad
        const sad = this.add.sprite(-416, 495, "sad/0001");

        const sadButton = this.addHitArea(-365, 534, "sadButtonHit");

        // Creating animations starts here
        this.createAnimation("speakerDoor/0001", 10);
        this.createAnimation("sad/0001", 59);
        this.createAnimation("sad/0002", 59);
        this.createSequence("greenPuffle", 189, 215);
        this.createSequence("worriedPuffle", 88, 157);
        // Creating animations ends here

        sad.labels = { dancing: 1, dancingSpeak: 2 };
        this.characters = { sad: sad };
        this.showOnFrames(greenPuffle, greenPuffleButton, 1, 215);
        this.showOnFrames(worriedPuffle, worriedPuffleButton, 1, 157);
        this.showOnFrames(sad, sadButton, 1);

        // All interactive events start here
        greenPuffleButton.on("pointerup", () => this.pokePuffle(greenPuffle, 189));
        worriedPuffleButton.on("pointerup", () => this.pokePuffle(worriedPuffle, 88));
        sadButton.on("pointerup", () => this.talkTo("sad", 2, -3190));

        speakerDoorButton.on("pointerover", () => this.goto(speakerDoor, 2));
        speakerDoorButton.on("pointerout", () => this.closeSpeaker(speakerDoor));

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("town", -600));
        this.exitButton(speakerDoorButton, "up", () => this.game.goToRoom("boilerroom", -1910));
        this.exitButton(loungeButton, "left", () => this.showMessage("nightClub", "message1"));
        // All interactive events end here

        const { powerOn, boxBlown } = this.state;
        greenPuffle.visible = powerOn;
        worriedPuffle.visible = !powerOn;
        sad.visible = powerOn && boxBlown;
        this.refresh(greenPuffle);
        this.refresh(worriedPuffle);
        this.goto(sad, 1);
        this.goto(speakerDoor, 1);
        if(powerOn) {
            return;
        }

        speakerDoor.stop();
        for(const speaker of [speaker1, speaker2, speaker3, speaker4, speaker5, speaker6, speaker7, speaker8, speaker9, speaker10, speaker11]) {
            speaker.stop();
        }

        for(const light of [danceFloor, loungeSign, loungeLights]) {
            this.goto(light, 2);
        }

        for(const spotlight of [spotlight1, spotlight2, spotlight3, spotlight4, spotlight5, spotlight6]) {
            spotlight.visible = false;
        }
    }

    enter() {
        super.enter();
        if(!this.state.powerOn) {
            this.state.visitedNC = true;
            return;
        }

        this.playSound("danceMusic", 999);
    }

    pokePuffle(puffle, frame) {
        this.play(puffle, frame, () => puffle.play(`nightclub/${clipName(puffle)}`));
    }

    closeSpeaker(speakerDoor) {
        this.goto(speakerDoor, 1);
        if(!this.state.powerOn) {
            speakerDoor.stop();
        }
    }
}
