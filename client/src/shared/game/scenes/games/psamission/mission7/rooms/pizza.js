import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class PizzaRoom extends MissionRoom {
    create() {
        this.width = 2810;
        this.loops = true;
        this.anchors = { pizza: [{ frame: 1, x: 3138, y: 337 }] };

        // pizzaBackground
        this.add.image(-94, -11, "pizzaBackground");
        this.add.image(3906, -11, "pizzaBackgroundPart2");

        // piano
        const piano = this.add.sprite(4102, 212, "piano/0001");

        const pianoButton = this.addHitArea(4096, 337, "pianoButtonHit");

        // oven
        this.add.image(1410, -11, "oven");

        // ovenInside
        this.add.image(2051, 527, "ovenInside");

        // ovenFire
        this.addLoop(2050, 525, "ovenFire", 8);

        // flourSacks
        this.add.image(1633, 460, "flourSacks");

        // tables
        this.add.image(-51, 357, "tables");

        const exitDoor = this.addButton("exitDoor", [3330, 156], [3330, 156], [3352, 148]);

        // stage
        this.add.image(3636, 2, "stage");

        // waiter
        const waiter = this.add.sprite(2957, 208, "waiter/0001");

        const waiterButton = this.addHitArea(3037, 197, "waiterButtonHit");

        // sheetMusic
        const sheetMusic = this.add.sprite(3987, 469, "sheetMusic/0001");

        // counter
        this.add.image(2882, 443, "counter");

        // cashRegister
        const cashRegister = this.add.sprite(2909, 269, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(2917, 311, "cashRegisterButtonHit");

        // candle3
        this.addLoop(1149, 381, "candle3", 14);

        // candle1
        this.addLoop(194, 361, "candle1", 14);

        // candle2
        this.addLoop(691, 431, "candle2", 14);

        // counterBox
        const counterBox = this.add.sprite(3034, 409, "counterBox/0001");

        const counterBoxButton = this.addHitArea(3028, 449, "counterBoxButtonHit");
        const kitchenButton = this.addHitArea(2860, 122, "kitchenButtonHit");
        const kitchenButton2 = this.addHitArea(2864, 312, "kitchenButton2Hit");

        // Creating animations starts here
        this.createAnimation("waiter/0003", 75);
        this.createAnimation("waiter/0004", 75);
        this.createAnimation("waiter/0005", 75);
        this.createSequence("piano", 2, 18, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 42, { rewind: true });
        this.createSequence("counterBox", 2, 16, { rewind: true });
        // Creating animations ends here

        waiter.labels = { start: 1, default1: 2, talking: 3, worrying: 4, pointing: 5 };
        this.characters = { pizza: waiter };
        this.showOnFrames(piano, pianoButton, 1, 2);
        this.showOnFrames(waiter, waiterButton, 1);
        this.showOnFrames(counterBox, counterBoxButton, 1);
        this.soundOnFrames(piano, "shortPiano", 3);
        this.soundOnFrames(cashRegister, "cashRegister", 3, 25);

        // Setting all interactives sprites starts here
        this.makeClickable(sheetMusic);
        // Setting all interactives sprites ends here

        // All interactive events start here
        pianoButton.on("pointerup", () => this.play(piano, 2));
        counterBoxButton.on("pointerup", () => this.play(counterBox, 2));

        cashRegisterButton.on("pointerup", () => {
            const frame = currentFrame(cashRegister);
            this.play(cashRegister, frame > 1 && frame < 23 ? 23 : 2);
        });

        waiterButton.on("pointerup", () => {
            this.scrollTo(-1220);
            this.startDialog("pizza", this.state.needMusic ? 2 : 1);
        });

        sheetMusic.on("pointerup", () => this.takeItem(ITEMS.sheetMusic, "haveMusic", sheetMusic));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -400));
        this.exitButton(kitchenButton, "up", () => this.showMessage("pizza", "message1"));
        this.exitButton(kitchenButton2, "up", () => this.showMessage("pizza", "message1"));
        // All interactive events end here

        this.goto(waiter, "start");
        sheetMusic.visible = !this.state.haveMusic;
    }
}
