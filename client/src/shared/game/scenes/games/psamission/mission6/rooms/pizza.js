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
        const waiter = this.add.sprite(2961, 208, "waiter/0001");

        const waiterButton = this.addHitArea(3037, 197, "waiterButtonHit");

        // counter
        this.add.image(2882, 443, "counter");

        // cashRegister
        const cashRegister = this.add.sprite(2909, 269, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(2917, 311, "cashRegisterButtonHit");

        // counterBox
        const counterBox = this.add.sprite(3034, 409, "counterBox/0001");

        const counterBoxButton = this.addHitArea(3036, 452, "counterBoxButtonHit");

        // candle3
        this.addLoop(1149, 381, "candle3", 14);

        // candle1
        this.addLoop(194, 361, "candle1", 14);

        // candle2
        this.addLoop(691, 431, "candle2", 14);

        // readyPizza
        const readyPizza = this.add.sprite(3028, 235, "readyPizza/0001");

        const kitchenButton = this.addHitArea(2860, 122, "kitchenButtonHit");
        const kitchenButton2 = this.addHitArea(2864, 312, "kitchenButton2Hit");

        // Creating animations starts here
        this.createAnimation("waiter/0002", 75);
        this.createAnimation("waiter/0005", 37);
        this.createSequence("piano", 2, 18, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 42, { rewind: true });
        this.createSequence("counterBox", 2, 16, { rewind: true });
        this.createAnimation("waiter/0004", 37, 0);
        this.createAnimation("readyPizza/0002", 69);
        // Creating animations ends here

        waiter.labels = { start: 1, talking: 2, default1: 3, serve: 4, start2: 5 };
        this.characters = { pizza: waiter };
        this.readyPizza = readyPizza;
        this.showOnFrames(piano, pianoButton, 1, 2);
        this.showOnFrames(waiter, waiterButton, 1, 5);
        this.showOnFrames(counterBox, counterBoxButton, 1);
        this.soundOnFrames(piano, "shortPiano", 3);
        this.soundOnFrames(cashRegister, "cashRegister", 3, 25);
        this.onLoopFrame(waiter, 4, 19, () => this.showPizza());
        this.onLoopFrame(waiter, 4, 37, () => this.goto(waiter, "start2"));

        // Setting all interactives sprites starts here
        this.makeClickable(readyPizza);
        // Setting all interactives sprites ends here

        // All interactive events start here
        pianoButton.on("pointerup", () => this.play(piano, 2));
        counterBoxButton.on("pointerup", () => this.play(counterBox, 2));

        cashRegisterButton.on("pointerup", () => {
            const frame = currentFrame(cashRegister);
            this.play(cashRegister, frame > 1 && frame < 23 ? 23 : 2);
        });

        waiterButton.on("pointerup", () => {
            this.scrollTo(-1230);
            this.startDialog("pizza", this.pickLine(currentFrame(waiter)));
        });

        readyPizza.on("pointerup", () => this.takeItem(ITEMS.pizza, "havePizza", readyPizza));

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -400));
        this.exitButton(kitchenButton, "up", () => this.showMessage("pizza", "message1"));
        this.exitButton(kitchenButton2, "up", () => this.showMessage("pizza", "message1"));
        // All interactive events end here

        this.goto(waiter, "start");
        readyPizza.visible = false;
    }

    pickLine(pose) {
        if(pose === 5) {
            return 3;
        }

        return this.state.havePizza ? 2 : 1;
    }

    showPizza() {
        this.goto(this.readyPizza, this.state.pizzaType === "candy" ? 1 : 2);
        this.readyPizza.visible = true;
    }
}
