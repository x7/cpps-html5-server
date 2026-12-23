import { clipName } from "../../missionLayer.js";
import { isMessy, Mission8Room } from "../mission8Room.js";

export class NightClubRoom extends Mission8Room {
    static extraLayers(state) {
        return [isMessy(state) ? "nightclubmessy" : "nightclubclean"];
    }

    create() {
        this.width = 3581;
        this.loops = true;

        // nightclubBackground
        this.add.image(-2, -80, "nightclubBackground");
        this.add.image(3998, -80, "nightclubBackgroundPart2");

        // danceFloorLeft
        this.add.image(-2549, 687, "danceFloorLeft");

        // danceLightsLeft
        this.addLoop(-2185, 742, "danceLightsLeft", 60);

        // danceFloor
        this.add.image(4612, 687, "danceFloor");

        // danceLights
        this.addLoop(4975, 742, "danceLights", 60);

        // curtains
        this.add.image(98, -54, "curtains");

        // loungeDoor
        this.add.image(4098, -54, "loungeDoor");

        // loungeSign
        this.add.sprite(4663, 135, "loungeSign/0001");

        // loungeLights
        this.add.sprite(4708, 97, "loungeLights/0001");

        // fallenPosters
        this.add.image(5903, 501, "fallenPosters");

        // clubEquipment
        this.add.image(794, -61, "clubEquipment");
        this.add.image(4794, -61, "clubEquipmentPart2");

        // speaker1
        this.addLoop(1068, 439, "speaker1", 10);

        // speaker2
        this.addLoop(1706, 387, "speaker2", 10);

        // speaker3
        this.addLoop(1561, 63, "speaker3", 10);

        // speaker4
        this.addLoop(1580, 48, "speaker4", 10);

        // speaker5
        this.addLoop(1739, 74, "speaker5", 10);

        // speaker6
        this.addLoop(5493, 161, "speaker6", 10);

        // speaker7
        this.addLoop(4103, 162, "speaker7", 10);

        // speaker8
        this.addLoop(3287, 416, "speaker8", 10);

        // speaker9
        this.addLoop(2947, 25, "speaker9", 10);

        // speaker10
        this.addLoop(3526, 48, "speaker10", 10);

        // speaker11
        this.addLoop(3532, 74, "speaker11", 10);

        // spotlight1
        this.add.image(4358, 254, "spotlight1");

        // spotlight2
        this.add.image(5264, 89, "spotlight2");

        // spotlight3
        this.add.image(6602, 89, "spotlight3");

        // spotlight4
        this.add.image(5707, 102, "spotlight4");

        // spotlight5
        this.add.image(3262, 159, "spotlight5");

        // spotlight6
        this.add.image(-559, 89, "spotlight6");

        const postersButton = this.addHitArea(5903, 227, "postersButtonHit");

        // greenPuffle
        const greenPuffle = this.addLoop(4148, 140, "greenPuffle", 215);

        const greenPuffleButton = this.addHitArea(4159, 296, "greenPuffleButtonHit");

        const exitDoor = this.addButton("exitDoor", [1234, 188], [1234, 188], [1261, 203]);

        // speakerDoor
        const speakerDoor = this.add.sprite(3496, 338, "speakerDoor/0001");

        const loungeButton = this.addHitArea(4383, 233, "loungeButtonHit");
        const speakerDoorButton = this.addHitArea(3501, 342, "speakerDoorButtonHit");
        const curtainsButton = this.addHitArea(119, 65, "curtainsButtonHit");
        const djBoothButton = this.addHitArea(2477, 564, "djBoothButtonHit");

        // Creating animations starts here
        this.createAnimation("speakerDoor/0001", 10);
        this.createSequence("greenPuffle", 189, 215);
        // Creating animations ends here

        this.showOnFrames(greenPuffle, greenPuffleButton, 1, 188);

        // All interactive events start here
        greenPuffleButton.on("pointerup", () => {
            this.play(greenPuffle, 189, () => greenPuffle.play(`${this.key}/${clipName(greenPuffle)}`));
        });

        speakerDoorButton.on("pointerover", () => this.goto(speakerDoor, 2));
        speakerDoorButton.on("pointerout", () => this.goto(speakerDoor, 1));
        this.exitButton(speakerDoorButton, "up", () => {
            if(!this.state.endBoiler) {
                this.showMessage("nightClub", "message2");
                return;
            }

            this.game.goToRoom("boilerroom", -1910);
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("town", -600));
        this.exitButton(loungeButton, "up", () => this.showMessage("nightClub", "message3"));
        postersButton.on("pointerup", () => this.showMessage("nightClub", "message4"));
        curtainsButton.on("pointerup", () => this.showMessage("nightClub", "message5"));
        djBoothButton.on("pointerup", () => this.showMessage("nightClub", "message6"));
        // All interactive events end here

        this.goto(speakerDoor, 1);
    }

    enter() {
        super.enter();
        this.playSound("danceMusic", 999);
    }
}
