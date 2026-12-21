import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class PizzaRoom extends MissionRoom {
    create() {
        this.width = 2810;
        this.loops = true;
        this.anchors = {
            pizza: [
                { frame: 3, x: 2479, y: 403 },
                { frame: 7, x: 2468, y: 406 },
                { frame: 12, x: 2472, y: 413 },
                { frame: 18, x: 2477, y: 404 },
                { frame: 22, x: 3130, y: 326 }
            ]
        };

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

        // sauceSpill
        const sauceSpill = this.add.image(2233, 582, "sauceSpill");

        // pizza
        const pizza = this.add.sprite(2176, 208, "pizza/0001");

        const waiterButton = this.addHitArea(2335, 252, "waiterButtonHit");
        const waiterButton2 = this.addHitArea(3037, 197, "waiterButton2Hit");

        // counter
        this.add.image(2882, 443, "counter");

        // cashRegister
        const cashRegister = this.add.sprite(2909, 269, "cashRegister/0001");

        const cashRegisterButton = this.addHitArea(2917, 311, "cashRegisterButtonHit");

        // counterBox
        const counterBox = this.add.sprite(3035, 409, "counterBox/0001");

        const counterBoxButton = this.addHitArea(3037, 451, "counterBoxButtonHit");

        // sauceBoxes
        const sauceBoxes = this.add.image(2584, 525, "sauceBoxes");

        const chocolateSauceButton = this.addHitArea(2933, 567, "chocolateSauceButtonHit");
        const hotSauceButton = this.addHitArea(2595, 593, "hotSauceButtonHit");

        // chocolateSauce
        const chocolateSauce = this.add.image(2937, 698, "chocolateSauce");

        // hotSauce
        const hotSauce = this.add.image(2598, 763, "hotSauce");

        // pizzaBox
        const pizzaBox = this.addLoop(3031, 237, "pizzaBox", 69);

        // candle3
        const candle3 = this.addLoop(1149, 381, "candle3", 14);

        // candle1
        const candle1 = this.addLoop(194, 361, "candle1", 14);

        // candle2
        const candle2 = this.addLoop(691, 431, "candle2", 14);

        const kitchenButton = this.addHitArea(2860, 122, "kitchenButtonHit");
        const kitchenButton2 = this.addHitArea(2864, 312, "kitchenButton2Hit");

        // tracks
        const tracks = this.add.image(2632, 585, "tracks");
        // Creating animations starts here
        this.createAnimation("pizza/0003", 75);
        this.createAnimation("pizza/0007", 75);
        this.createAnimation("pizza/0012", 75);
        this.createAnimation("pizza/0018", 75);
        this.createAnimation("pizza/0022", 75);
        this.createSequence("piano", 2, 18, { rewind: true });
        this.createSequence("cashRegister", 2, 22);
        this.createSequence("cashRegister", 23, 42, { rewind: true });
        this.createSequence("counterBox", 2, 16, { rewind: true });
        this.createAnimation("pizza/0001", 186);
        // Creating animations ends here

        pizza.labels = { start: 1, default1: 2, talking: 3, giggling: 7, pointing: 12, default2: 17, chatting: 18, start2: 21, talkingAtCounter: 22, default3: 23 };
        this.characters = { pizza: pizza };
        this.tracks = [tracks];
        const candles = [candle1, candle2, candle3];
        this.showOnFrames(piano, pianoButton, 1, 2);
        this.showOnFrames(pizza, waiterButton, 1);
        this.showOnFrames(pizza, waiterButton2, 21);
        this.showOnFrames(counterBox, counterBoxButton, 1);
        this.soundOnFrames(piano, "shortPiano", 3);
        this.soundOnFrames(cashRegister, "cashRegister", 3, 25);

        // Setting all interactives sprites starts here
        this.makeClickable(pizzaBox);
        this.makeClickable(candle1);
        this.makeClickable(candle2);
        this.makeClickable(candle3);
        // Setting all interactives sprites ends here

        // All interactive events start here
        pianoButton.on("pointerup", () => this.play(piano, 2));
        counterBoxButton.on("pointerup", () => this.play(counterBox, 2));

        cashRegisterButton.on("pointerup", () => {
            const frame = currentFrame(cashRegister);
            this.play(cashRegister, frame > 1 && frame < 23 ? 23 : 2);
        });

        waiterButton.on("pointerup", () => {
            this.scrollTo(-970);
            this.startDialog("pizza", this.pickLine());
            this.state.pizzaIntro = true;
        });

        waiterButton2.on("pointerup", () => {
            this.scrollTo(-1230);
            this.startDialog("pizza", 14);
        });

        chocolateSauceButton.on("pointerup", () => this.takeChocolate(chocolateSauce));

        hotSauceButton.on("pointerup", () => {
            this.takeSauce(ITEMS.hotSauce, "haveHSauce", "message23", hotSauce);
        });

        pizzaBox.on("pointerup", () => {
            if(this.emptyHanded && !this.state.deliverPizza) {
                this.showMessage("pizza", "message20");
                this.state.askPizza = true;
                return;
            }

            this.takeItem(ITEMS.pizzaBox, "havePizza", pizzaBox);
        });

        candles.forEach((candle, idx) => {
            candle.on("pointerup", () => this.takeCandle(candle, idx));
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -400));
        this.exitButton(kitchenButton, "up", () => this.showMessage("pizza", "message1"));
        this.exitButton(kitchenButton2, "up", () => this.showMessage("pizza", "message1"));
        // All interactive events end here

        const { haveTracking, haveCSauce, haveHSauce, havePizza, takenCandle } = this.state;
        this.showObjects([sauceSpill, sauceBoxes, chocolateSauceButton, hotSauceButton], !haveTracking);
        chocolateSauce.visible = !haveCSauce && !haveTracking;
        hotSauce.visible = !haveHSauce;
        pizzaBox.visible = !havePizza && !haveTracking;
        candles.forEach((candle, idx) => {
            candle.visible = takenCandle !== idx;
        });

        this.goto(pizza, haveTracking ? "start2" : "start");
    }

    pickLine() {
        const { pizzaIntro, askPizza, pizzaMessConvo, deliverPizza, takeSauces } = this.state;
        if(!pizzaIntro) {
            return askPizza ? 4 : 1;
        }

        if(pizzaMessConvo) {
            return this.pickMessLine(askPizza, deliverPizza, takeSauces);
        }

        if(deliverPizza) {
            return 6;
        }

        return askPizza ? 5 : 3;
    }

    pickMessLine(askPizza, deliverPizza, takeSauces) {
        if(deliverPizza) {
            return takeSauces ? 12 : 11;
        }

        if(takeSauces) {
            return askPizza ? 8 : 7;
        }

        return askPizza ? 9 : 10;
    }

    takeChocolate(chocolateSauce) {
        if(this.takeSauce(ITEMS.chocolateSauce, "haveCSauce", "message24", chocolateSauce)) {
            this.showMessage("pizza", "message25");
        }
    }

    takeSauce(item, stateKey, enoughKey, bottle) {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message7");
            return false;
        }

        if(!this.state.takeSauces) {
            this.showMessage("pizza", "message21");
            return false;
        }

        if(this.state[stateKey]) {
            this.showMessage("pizza", enoughKey);
            return false;
        }

        this.takeItem(item, stateKey, bottle);

        return this.state[stateKey];
    }

    takeCandle(candle, idx) {
        if(this.emptyHanded && this.state.haveCandle) {
            this.showMessage("pizza", "message22");
            return;
        }

        this.takeItem(ITEMS.candle, "haveCandle", candle);
        if(!candle.visible) {
            this.state.takenCandle = idx;
        }
    }
}
