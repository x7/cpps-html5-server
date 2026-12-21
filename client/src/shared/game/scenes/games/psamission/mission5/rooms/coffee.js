import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";

export class CoffeeRoom extends MissionRoom {
    create() {
        this.width = 2700;
        this.loops = true;
        this.anchors = {
            coffee: [
                { frame: 3, x: 2931, y: 455 },
                { frame: 5, x: 2935, y: 456 },
                { frame: 6, x: 2930, y: 458 }
            ]
        };

        // coffeeBackground
        this.add.image(-2, -1, "coffeeBackground");
        this.add.image(3998, -1, "coffeeBackgroundPart2");

        const exitDoor = this.addButton("exitDoor", [2289, 140], [2289, 140], [2278, 190]);

        // coffeeFurniture
        this.add.image(478, 133, "coffeeFurniture");
        this.add.image(4478, 133, "coffeeFurniturePart2");

        // wallLamp
        const wallLamp = this.add.sprite(4071, 31, "wallLamp/0001");

        const lampButton = this.addHitArea(4198, 160, "lampButtonHit");
        const lampButton2 = this.addHitArea(4198, 160, "lampButton2Hit");

        // couch
        this.add.image(4139, 345, "couch");

        // bin
        const bin = this.add.sprite(-74, 365, "bin/0001");

        const binButton = this.addHitArea(223, 544, "binButtonHit");

        // menuBoard
        const menuBoard = this.add.sprite(2838, 117, "menuBoard/0001");

        // bookRoomSign
        this.add.sprite(3559, 119, "bookRoomSign/0001");

        // lampLight
        this.add.image(-149, -16, "lampLight");
        this.add.image(3851, -16, "lampLightPart2");

        // counter
        const counter = this.add.sprite(2585, 380, "counter/0001");

        // mug
        const mug = this.add.image(3047, 405, "mug");

        // coffee
        const coffee = this.add.sprite(2811, 411, "coffee/0001");

        const baristaButton = this.addHitArea(2858, 411, "baristaButtonHit");
        const baristaButton2 = this.addHitArea(2871, 411, "baristaButton2Hit");
        const showDrawingButton = this.addHitArea(2889, 542, "showDrawingButtonHit");
        const ketchupButton = this.addHitArea(211, 375, "ketchupButtonHit");
        const employeesButton = this.addHitArea(5072, 200, "employeesButtonHit");
        const stairsButton = this.addHitArea(3296, 264, "stairsButtonHit");
        const machineButton = this.addHitArea(2966, 325, "machineButtonHit");

        // drawing
        const drawing = this.add.sprite(2623, 56, "drawing/0001");

        const drawingButton = this.addHitArea(2633, 61, "drawingButtonHit");

        // tracks
        const tracks = this.add.image(2347, 580, "tracks");
        // Creating animations starts here
        this.createAnimation("coffee/0001", 26);
        this.createAnimation("coffee/0003", 75);
        this.createAnimation("coffee/0005", 75);
        this.createAnimation("coffee/0006", 75);
        this.createAnimation("coffee/0007", 75);
        this.createAnimation("coffee/0009", 75);
        this.createSequence("wallLamp", 2, 8);
        this.createSequence("wallLamp", 9, 14, { rewind: true });
        // Creating animations ends here

        coffee.labels = { start: 1, default1: 2, talking: 3, default2: 4, surprised: 5, showingCrayons: 6, showingDrawing: 7, start2: 8, pointing: 9 };
        this.characters = { coffee: coffee };
        this.tracks = [tracks];
        this.showOnFrames(coffee, baristaButton, 1);
        this.showOnFrames(coffee, baristaButton2, 8);
        this.showOnFrames(coffee, showDrawingButton, 8);
        this.showOnFrames(drawing, drawingButton, 2);
        this.showOnFrames(wallLamp, lampButton2, 2, 8);
        this.onFrame(wallLamp, 5, () => this.playSound("switch", 1, 70));
        this.onFrame(wallLamp, 11, () => this.playSound("switch", 1, 70));

        // All interactive events start here
        lampButton.on("pointerup", () => this.play(wallLamp, 2));
        lampButton2.on("pointerup", () => this.play(wallLamp, 9));
        binButton.on("pointerup", () => this.goto(bin, currentFrame(bin) % 4 + 1));
        baristaButton.on("pointerup", () => this.talkToBarista());
        baristaButton2.on("pointerup", () => this.talkToBarista());

        showDrawingButton.on("pointerup", () => {
            this.scrollTo(-1100);
            this.useControls(false);
            this.goto(drawing, 2);
        });

        drawingButton.on("pointerup", () => {
            this.useControls(true);
            this.goto(drawing, 1);
        });

        machineButton.on("pointerup", () => {
            if(this.state.cocoaConvo) {
                this.game.goToRoom("coffeemachine");
                return;
            }

            this.showMessage("coffee", "message3");
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("town", -410));
        this.exitButton(stairsButton, "left", () => this.showMessage("coffee", "message1"));
        this.exitButton(employeesButton, "up", () => this.showMessage("coffee", "message2"));
        ketchupButton.on("pointerup", () => this.showMessage("coffee", "message4"));
        // All interactive events end here

        const { haveMug, haveTracking, cocoaFixed, fixedConvo, messConvo } = this.state;
        mug.visible = !haveMug;
        this.goto(menuBoard, haveTracking ? 2 : 1);
        this.goto(counter, haveTracking ? 2 : 1);
        this.goto(coffee, "start");
        if(cocoaFixed && !fixedConvo) {
            this.state.fixedConvo = true;
            this.scrollTo(-1100);
            this.startDialogAfter(500, "coffee", messConvo ? 7 : 9);
        }
    }

    useControls(on) {
        this.game.scrollable = on;
        this.game.codeOn = on;
        this.game.invOn = on;
    }

    talkToBarista() {
        this.scrollTo(-1100);
        this.startDialog("coffee", this.pickLine());
    }

    pickLine() {
        const { haveTracking, cocoaFixed, messConvo } = this.state;
        if(haveTracking) {
            return 12;
        }

        if(cocoaFixed) {
            return messConvo ? 8 : 11;
        }

        return messConvo ? 5 : 1;
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "surprised") {
            this.state.messConvo = true;
        }
    }
}
