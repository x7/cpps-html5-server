import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

export class PizzaRoom extends Mission8Room {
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
        this.add.image(-51, 2, "tables");
        this.add.image(3949, 2, "tablesPart2");

        // waiter
        const waiter = this.add.sprite(2961, 208, "waiter/0001");
        const waiterPart2 = this.add.sprite(2961, 208, "waiterPart2/0001");

        // waiterPart3
        const waiterPart3 = this.add.sprite(2961, 208, "waiterPart3/0001");

        // waiterPart4
        const waiterPart4 = this.add.sprite(2961, 208, "waiterPart4/0001");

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

        const exitDoor = this.addButton("exitDoor", [3330, 156], [3330, 156], [3352, 148]);

        // counterBox
        const counterBox = this.add.sprite(3034, 409, "counterBox/0001");

        const counterBoxButton = this.addHitArea(3028, 449, "counterBoxButtonHit");

        // pizza
        const pizza = this.add.sprite(3044, 226, "pizza/0001");

        const kitchenButton = this.addHitArea(2860, 122, "kitchenButtonHit");
        const kitchenButton2 = this.addHitArea(2864, 312, "kitchenButton2Hit");
        const saltButton = this.addHitArea(5207, 123, "saltButtonHit");
        const pizzaPanButton = this.addHitArea(2165, 71, "pizzaPanButtonHit");
        const waiterButton = this.addZone(3037, 197, 222, 273);

        // Creating animations starts here
        this.createSequence("piano", 2, 18, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 42, { rewind: true });
        this.createSequence("counterBox", 2, 16, { rewind: true });
        this.createAnimation("waiter/0003", 75);
        this.createFilm("waiter", 4, 37);
        // Creating animations ends here

        waiter.labels = { start: 1, default1: 2, talking: 3, serving: 4 };
        this.characters = { pizza: waiter };
        this.followFrames(waiter, waiterPart2, waiterPart3, waiterPart4);
        this.onPoseEnd(waiter, "serving", 19, () => {
            pizza.visible = true;
        });

        this.onPoseEnd(waiter, "serving", 37, () => this.goto(waiter, "start"));
        this.showOnFrames(piano, pianoButton, 1, 2);
        this.showOnFrames(waiter, waiterButton, 1);
        this.showOnFrames(counterBox, counterBoxButton, 1);
        this.soundOnFrames(piano, "shortPiano", 3);
        this.soundOnFrames(cashRegister, "cashRegister", 3, 25);

        // Setting all interactives sprites starts here
        this.makeClickable(pizza);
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
            this.startDialog("pizza", this.pickLine());
        });

        pizza.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("misc", "message7");
                return;
            }

            this.takeItem(ITEMS.pizza, "havePizza", pizza);
            this.state.needPizza = pizza.visible;
        });

        saltButton.on("pointerup", () => this.showMessage("pizza", "message2"));
        pizzaPanButton.on("pointerup", () => this.showMessage("pizza", "message3"));
        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -400));
        this.exitButton(kitchenButton, "up", () => this.showMessage("pizza", "message1"));
        this.exitButton(kitchenButton2, "up", () => this.showMessage("pizza", "message1"));
        // All interactive events end here

        this.goto(waiter, "start");
        pizza.visible = false;
    }

    pickLine() {
        const { needPizza, havePizza } = this.state;
        if(needPizza) {
            return 1;
        }

        return havePizza ? 3 : 2;
    }
}
