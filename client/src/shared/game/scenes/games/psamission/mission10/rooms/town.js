import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

const SHOP_TIME = 4400;
const SALE_X = -980;

export class TownRoom extends Mission10Room {
    create() {
        this.width = 1893;

        // townBackground
        this.add.image(-113, -71, "townBackground");

        // coffeeShop
        this.add.image(3573, 493, "coffeeShop");

        // flagPole
        this.add.image(3539, 372, "flagPole");

        // orangeFlag
        this.addLoop(3505, 380, "orangeFlag", 16);

        // snowFort
        this.add.image(3448, 428, "snowFort");

        // coffeeTables
        this.add.image(257, -5, "coffeeTables");

        // nightClubSign
        this.add.sprite(1548, 73, "nightClubSign/0001");

        // spotLight1
        this.addLoop(1414, -290, "spotLight1", 70);

        // spotLight2
        this.addLoop(1604, -337, "spotLight2", 70);

        // townFront
        this.add.image(-82, 117, "townFront");

        // table
        const table = this.add.sprite(2824, 201, "table/0001");

        // clothes
        const clothes = this.add.sprite(2909, 213, "clothes/0001");

        // box
        const box = this.add.sprite(2883, 189, "box/0001");

        // townSale
        const townSale = this.add.sprite(2073, 309, "townSale/0001");
        const townSalePart2 = this.add.sprite(2073, 309, "townSalePart2/0001");

        // townSalePart3
        const townSalePart3 = this.add.sprite(2073, 309, "townSalePart3/0001");

        // townSalePart4
        const townSalePart4 = this.add.sprite(2073, 309, "townSalePart4/0001");

        const dockButton = this.addHitArea(277, 204, "dockButtonHit");
        const fortsButton = this.addHitArea(3150, 177, "fortsButtonHit");

        const coffeeDoor = this.addButton("coffeeDoor", [1279, 479], [1279, 479], [1279, 479]);

        const nightClubDoor = this.addButton("nightClubDoor", [1585, 328], [1585, 321], [1682, 519]);

        const giftShopDoor = this.addButton("giftShopDoor", [2492, 439], [2492, 439], [2492, 439]);

        // ballBox
        this.add.image(2368, 632, "ballBox");
        const saleButton = this.addZone(2868, 546, 382, 196);

        // Creating animations starts here
        this.createSequence("table", 2, 24);
        this.createSequence("clothes", 2, 27);
        this.createSequence("box", 2, 22);
        this.createLoopWithIntro("townSale/0004", 11, 90);
        this.createFilm("townSale", 3, 27);
        this.createFilm("townSale", 5, 11);
        // Creating animations ends here

        townSale.labels = { start: 1, placeItems: 2, sale: 3, shopKeep: 4, leaving: 5, saleSet: 6 };
        this.followFrames(townSale, townSalePart2, townSalePart3, townSalePart4);
        this.townSale = townSale;
        this.pieces = {
            [ITEMS.table]: { sprite: table, stateKey: "tableSet", last: 24 },
            [ITEMS.clothes]: { sprite: clothes, stateKey: "clothesSet", last: 27 },
            [ITEMS.box]: { sprite: box, stateKey: "boxSet", last: 22 }
        };
        this.showOnFrames(townSale, saleButton, 2, 6);
        this.onPoseEnd(townSale, "sale", 27, () => this.keepShop());
        this.onPoseEnd(townSale, "leaving", 11, () => {
            this.game.lockControls(false);
            this.goto(townSale, "saleSet");
        });

        for(const { sprite, stateKey, last } of Object.values(this.pieces)) {
            this.showOnFrames(townSale, sprite, 2);
            this.goto(sprite, this.state[stateKey] ? last : 1);
        }

        // All interactive events start here
        saleButton.on("pointerup", () => this.setUpSale());
        this.exitButton(dockButton, "up", () => this.game.goToRoom("dock", -1710));
        this.exitButton(coffeeDoor, "up", () => this.showMessage("town", "message1"));
        this.exitButton(nightClubDoor, "up", () => this.game.goToRoom("nightclub", -520));
        this.exitButton(giftShopDoor, "up", () => this.game.goToRoom("giftshop", -1530));
        this.exitButton(fortsButton, "up", () => this.showMessage("town", "message2"));
        // All interactive events end here

        const { setSale, giftIntro } = this.state;
        this.goto(townSale, giftIntro ? "placeItems" : "start");
        if(setSale) {
            this.goto(townSale, "saleSet");
        }
    }

    setUpSale() {
        const { state, game } = this;
        if(state.setSale) {
            this.showMessage("town", "message33");
            return;
        }

        if(this.emptyHanded) {
            this.showMessage("town", "message30");
            return;
        }

        const item = game.heldItem;
        const piece = this.pieces[item];
        if(piece == null) {
            this.showMessage("misc", "message8");
            return;
        }

        if(item === ITEMS.clothes && !state.tableSet) {
            this.showMessage("town", "message31");
            return;
        }

        this.playSound("pop", 1, 50);
        game.heldItem = ITEMS.nothing;
        this.scrollTo(SALE_X);
        state[piece.stateKey] = true;
        this.play(piece.sprite, 2, () => this.checkSale());
    }

    checkSale() {
        const { state, townSale } = this;
        if(state.setSale || !state.clothesSet || !state.boxSet) {
            return;
        }

        this.showMessage("town", "message32");
        state.setSale = true;
        this.scrollTo(SALE_X);
        this.game.lockControls(true);
        this.goto(townSale, "sale");
    }

    keepShop() {
        this.goto(this.townSale, "shopKeep");
        this.scene.time.delayedCall(SHOP_TIME, () => this.goto(this.townSale, "leaving"));
    }
}
