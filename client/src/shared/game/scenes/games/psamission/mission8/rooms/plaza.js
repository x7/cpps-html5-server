import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission8Room } from "../mission8Room.js";

export class PlazaRoom extends Mission8Room {
    create() {
        this.width = 1662;

        this.anchors = { newsPeng: [{ frame: 1, x: 1180, y: 616 }] };

        // plazaBackground
        this.add.image(-14, 0, "plazaBackground");

        // petShop
        this.add.image(405, 422, "petShop");

        // flagPole
        this.add.image(371, 302, "flagPole");

        // orangeFlag
        this.addLoop(337, 310, "orangeFlag", 16);

        // snowFort
        this.add.image(279, 358, "snowFort");

        // plazaFront
        this.add.image(-21, -4, "plazaFront");

        // stage
        this.add.image(1304, 5, "stage");

        // stageLights
        this.addLoop(1373, 123, "stageLights", 16);

        // stageSign
        this.add.image(1378, 135, "stageSign");

        // stageFront
        this.add.image(1396, 156, "stageFront");

        const forestButton = this.addHitArea(2670, 164, "forestButtonHit");
        const petShopButton = this.addHitArea(901, 439, "petShopButtonHit");
        const stageButton = this.addHitArea(1423, 425, "stageButtonHit");
        const stageButton2 = this.addHitArea(1739, 423, "stageButton2Hit");
        const fortsButton = this.addHitArea(192, 196, "fortsButtonHit");

        const pizzaDoor = this.addButton("pizzaDoor", [2013, 402], [2013, 402], [2011, 397]);

        // queuePenguin3
        this.add.image(1573, 459, "queuePenguin3");

        // queuePenguin1
        this.addLoop(1517, 442, "queuePenguin1", 187);

        // queuePenguin2
        this.addLoop(1420, 447, "queuePenguin2", 183);

        // queuePenguin4
        this.add.image(1279, 477, "queuePenguin4");

        // queuePenguin5
        this.add.image(906, 504, "queuePenguin5");

        // newsPeng
        const newsPeng = this.add.sprite(412, 201, "newsPeng/0001");
        const newsPengPart2 = this.add.sprite(412, 201, "newsPengPart2/0001");

        // newsPengPart3
        const newsPengPart3 = this.add.sprite(412, 201, "newsPengPart3/0001");

        // newsPengPart4
        const newsPengPart4 = this.add.sprite(412, 201, "newsPengPart4/0001");
        const newsPengButton = this.addZone(1126, 593, 141, 259);

        // Creating animations starts here
        this.createFilm("newsPeng", 2, 112);
        this.createPoses("newsPeng", 76, [3, 4, 7, 9]);
        this.createPoses("newsPeng", 62, [5, 6, 8, 10]);
        this.createPoses("newsPeng", 15, [11, 12]);
        // Creating animations ends here

        newsPeng.labels = {
            reading: 1, map: 2, start: 3, talking: 4, default1: 5, default2: 6, eating: 7, default3: 8, givingPaper: 9,
            default4: 10, fed: 11, enjoying: 12
        };
        this.characters = { newsPeng: newsPeng };
        this.followFrames(newsPeng, newsPengPart2, newsPengPart3, newsPengPart4);
        this.onPoseEnd(newsPeng, "map", 112, () => {
            this.game.lockControls(false);
            this.goto(newsPeng, "start");
        });

        // All interactive events start here
        newsPengButton.on("pointerup", () => this.talkToNewsPeng(currentFrame(newsPeng)));
        this.exitButton(pizzaDoor, "up", () => this.game.goToRoom("pizza", -1580));
        this.exitButton(petShopButton, "up", () => this.showMessage("plaza", "message1"));
        this.exitButton(stageButton, "up", () => this.showMessage("plaza", "message2"));
        this.exitButton(stageButton2, "up", () => this.showMessage("plaza", "message2"));
        this.exitButton(fortsButton, "up", () => this.game.goToRoom("forts", -880));
        this.exitButton(forestButton, "up", () => this.showMessage("plaza", "message10"));
        // All interactive events end here

        const { haveNews, plazaMap } = this.state;
        this.goto(newsPeng, plazaMap ? "start" : "reading");
        if(haveNews) {
            this.goto(newsPeng, "fed");
        }
    }

    enter() {
        super.enter();
        const { state } = this;
        if(state.fortsMap !== "plaza" || state.plazaMap) {
            return;
        }

        state.plazaMap = true;
        this.scrollTo(-20);
        this.game.lockControls(true);
        this.goto(this.characters.newsPeng, "map");
    }

    talkToNewsPeng(pose) {
        if(pose === 1) {
            this.chatTo("newsPeng", 1, -180);
            return;
        }

        if(pose === 11) {
            this.chatTo("newsPeng", 5, -180);
            return;
        }

        if(this.holding(ITEMS.pizza)) {
            this.game.heldItem = ITEMS.nothing;
            this.chatTo("newsPeng", 4, -180);

            return;
        }

        this.talkTo("newsPeng", 2, -180);
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "fed" && !this.state.haveNews) {
            this.takeItem(ITEMS.newspaper, "haveNews");
        }
    }
}
