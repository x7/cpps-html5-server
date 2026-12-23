import { ITEMS, TRANSMITTERS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class MineShackRoom extends Mission9Room {
    create() {
        this.width = 3000;
        this.loops = true;
        this.anchors = { rory: [{ frame: 1, x: 4218, y: 216 }] };

        // mineshackBackground
        this.add.image(-181, -252, "mineshackBackground");
        this.add.image(3819, -252, "mineshackBackgroundPart2");

        // rory
        const rory = this.add.sprite(3938, 52, "rory/0001/0001");
        const roryPart2 = this.add.sprite(3938, 52, "roryPart2/0001/0001");

        // roryPart3
        const roryPart3 = this.add.sprite(3938, 52, "roryPart3/0001/0001");

        // roryPart4
        const roryPart4 = this.add.sprite(3938, 52, "roryPart4/0001/0001");

        // trough
        const trough = this.add.sprite(4275, 318, "trough/0001");

        // mineCart
        const mineCart = this.add.sprite(3810, 465, "mineCart/0001");
        const mineCartPart2 = this.add.sprite(3810, 465, "mineCartPart2/0001");

        // mineCartPart3
        const mineCartPart3 = this.add.sprite(3810, 465, "mineCartPart3/0001");

        // mineCartPart4
        const mineCartPart4 = this.add.sprite(3810, 465, "mineCartPart4/0001");

        // weldingMask
        this.add.image(4038, 676, "weldingMask");

        const weldButton = this.addHitArea(4068, 641, "weldButtonHit");
        const roryButton = this.addZone(4067, 41, 141, 149);
        const troughButton = this.addZone(4174, 283, 238, 226);
        const cartButton = this.addZone(3834, 586, 179, 122);
        const cartButton2 = this.addZone(3822, 534, 179, 122);

        // Creating animations starts here
        this.createAnimation("rory/0001", 75);
        this.createLoopWithIntro("rory/0002", 5, 80);
        this.createLoopWithIntro("rory/0004", 11, 86);
        this.createFilm("rory", 3, 6);
        this.createFilm("rory", 5, 12);
        this.createFilm("rory", 6, 17);
        this.createAnimation("mineCart/0005", 8);
        this.createFilm("mineCart", 4, 31);
        this.createFilm("mineCart", 6, 89);
        // Creating animations ends here

        rory.labels = { start: 1, talking: 2, listening: 3, pointing: 4, talking2: 5, leaving: 6, gone: 7 };
        this.followFrames(rory, roryPart2, roryPart3, roryPart4);
        mineCart.labels = { down: 1, up: 2, fixed: 3, adding: 4, trans: 5, rolling: 6, empty: 7 };
        this.followFrames(mineCart, mineCartPart2, mineCartPart3, mineCartPart4);
        this.characters = { rory: rory };
        this.busyPoses = ["leaving"];
        this.mineCart = mineCart;
        this.trough = trough;
        this.showOnFrames(rory, roryButton, 1);
        this.showOnFrames(trough, troughButton, 2);
        this.showOnFrames(mineCart, cartButton, 1, 4);
        this.showOnFrames(mineCart, cartButton2, 5);
        this.onPoseEnd(rory, "leaving", 17, () => {
            this.game.lockControls(false);
            this.state.roryGone = true;
            this.goto(rory, "gone");
        });

        this.onPoseEnd(mineCart, "adding", 31, () => this.goto(mineCart, "trans"));
        this.onPoseEnd(mineCart, "rolling", 82, () => {
            this.game.lockControls(false);
            this.goto(mineCart, "empty");
            this.reportTransmitters(0);
        });

        // All interactive events start here
        roryButton.on("pointerup", () => this.talkTo("rory", this.state.roryNeedHelp ? 4 : 1, -1640));
        troughButton.on("pointerup", () => this.game.goToRoom("trough"));
        cartButton.on("pointerup", () => this.useCart());
        cartButton2.on("pointerup", () => this.sendCart());
        weldButton.on("pointerup", () => this.useWelder());
        // All interactive events end here

        this.goto(rory, this.state.roryGone ? "gone" : "start");
        this.setCart(this.state.mineCart);
        this.showTrough();
    }

    enter() {
        super.enter();
        if(this.state.roryTrough) {
            this.state.roryTrough = false;
            this.startDialogAfter(1000, "rory", 3);
        }
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        this.showTrough();
    }

    showTrough() {
        const { troughFixed } = this.state;
        if(troughFixed === true) {
            this.goto(this.trough, 3);
            return;
        }

        this.goto(this.trough, troughFixed === "needs" ? 2 : 1);
    }

    setCart(name) {
        this.state.mineCart = name;
        this.goto(this.mineCart, name);
    }

    useCart() {
        const { mineCart, needToWeld } = this.state;
        if(mineCart === "fixed") {
            this.addTransmitter();
            return;
        }

        if(mineCart === "trans") {
            this.showMessage("mineShack", "message4");
            return;
        }

        if(!needToWeld) {
            this.showMessage("mineShack", "message5");
            return;
        }

        if(mineCart === "down") {
            this.setCart("up");
            return;
        }

        if(this.emptyHanded) {
            this.game.goToRoom("weld");
            return;
        }

        this.showMessage("misc", "message8");
    }

    sendCart() {
        this.placeTransmitter("cartT");
        this.state.mineCart = "empty";
        this.game.lockControls(true);
        this.goto(this.mineCart, "rolling");
    }

    addTransmitter() {
        if(TRANSMITTERS.includes(this.game.heldItem)) {
            this.game.heldItem = ITEMS.nothing;
            this.state.mineCart = "trans";
            this.goto(this.mineCart, "adding");

            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.showMessage("mineShack", this.state.haveMission ? "message4" : "message7");
    }

    useWelder() {
        const { cartFixed, needToWeld, mineCart } = this.state;
        if(cartFixed) {
            this.showMessage("mineShack", "message10");
            return;
        }

        if(!needToWeld) {
            this.showMessage("mineShack", "message8");
            return;
        }

        if(mineCart === "up") {
            this.game.goToRoom("weld");
            return;
        }

        this.showMessage("mineShack", "message9");
    }
}
