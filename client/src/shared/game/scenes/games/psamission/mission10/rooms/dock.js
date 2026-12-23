import { ITEMS } from "../items.js";
import { Mission10Room } from "../mission10Room.js";

const KLUTZY_X = -850;

export class DockRoom extends Mission10Room {
    create() {
        this.width = 3140;
        this.loops = true;
        this.anchors = { dockPeng: [{ frame: 1, x: 581, y: 353 }] };

        // dockBackground
        this.add.image(-7, 20, "dockBackground");
        this.add.image(3993, 20, "dockBackgroundPart2");

        // searchLight1
        this.addLoop(4504, 87, "searchLight1", 69);

        // searchLight2
        this.addLoop(4672, 124, "searchLight2", 69);

        // boat
        const boat = this.add.sprite(643, 353, "boat/0001");

        // dockPosts
        this.add.image(643, 353, "dockPosts");

        // dockPeng
        const dockPeng = this.add.sprite(442, 280, "dockPeng/0001/0001");
        const dockPengPart2 = this.add.sprite(442, 280, "dockPengPart2/0001/0001");

        // dockPengPart3
        const dockPengPart3 = this.add.sprite(442, 280, "dockPengPart3/0001/0001");

        // dockPengPart4
        const dockPengPart4 = this.add.sprite(442, 280, "dockPengPart4/0001/0001");

        // klutzy
        const klutzy = this.add.sprite(2282, 113, "klutzy/0001/0001");
        const klutzyPart2 = this.add.sprite(2282, 113, "klutzyPart2/0001/0001");

        // klutzyPart3
        const klutzyPart3 = this.add.sprite(2282, 113, "klutzyPart3/0001/0001");

        // klutzyPart4
        const klutzyPart4 = this.add.sprite(2282, 113, "klutzyPart4/0001/0001");

        // town
        this.add.image(1939, 199, "town");

        // tubes
        const tubes = this.add.sprite(153, 287, "tubes/0001");

        const tubesButton = this.addHitArea(195, 410, "tubesButtonHit");

        // dockFront
        this.add.image(476, 424, "dockFront");

        const skiVillageButton = this.addHitArea(2403, 292, "skiVillageButtonHit");
        const beachButton = this.addHitArea(1585, 292, "beachButtonHit");
        const townButton = this.addHitArea(4309, 254, "townButtonHit");
        const boatButton = this.addZone(646, 355, 438, 172);
        const dockPengButton = this.addZone(515, 291, 125, 247);
        const signButton = this.addZone(2662, 523, 317, 107);

        // Creating animations starts here
        this.createSequence("tubes", 2, 33, { rewind: true });
        this.createAnimation("dockPeng/0001", 75);
        this.createPoses("dockPeng", 76, [2, 3, 4, 5, 6, 7, 8, 10, 12, 14]);
        this.createPoses("dockPeng", 65, [9, 11, 13], 10);
        this.createAnimation("klutzy/0001", 44);
        this.createFilm("klutzy", 2, 318);
        // Creating animations ends here

        dockPeng.labels = {
            start1: 1, phew: 2, listening1: 3, cannotLeave: 4, listening2: 5, iDo: 6, listening3: 7, alright: 8,
            listening4: 9, sure: 10, listening5: 11, asking: 12, start2: 13, maybe: 14, gone: 15
        };
        this.followFrames(dockPeng, dockPengPart2, dockPengPart3, dockPengPart4);
        klutzy.labels = { signing: 1, sneakingAway: 2, sign: 3, gone: 4 };
        this.followFrames(klutzy, klutzyPart2, klutzyPart3, klutzyPart4);
        this.characters = { dockPeng: dockPeng };
        this.klutzy = klutzy;
        this.showOnFrames(dockPeng, dockPengButton, 1, 14);
        this.showOnFrames(klutzy, signButton, 3);
        this.soundOnFrames(tubes, "tubes", 15, 17, 25, 28);
        this.onPoseEnd(klutzy, "sneakingAway", 318, () => {
            this.goto(klutzy, "sign");
            this.game.ringPhone("rookiePhone", 1);
        });

        // All interactive events start here
        dockPengButton.on("pointerup", () => this.talkTo("dockPeng", this.nextLine(), 0));
        boatButton.on("pointerup", () => this.showMessage("dock", this.boatGone ? "message31" : "message1"));
        signButton.on("pointerup", () => this.showMessage("dock", "message30"));
        tubesButton.on("pointerup", () => this.play(tubes, 2));
        this.exitButton(beachButton, "up", () => this.game.goToRoom("beach"));
        this.exitButton(skiVillageButton, "up", () => this.game.goToRoom("skivillage", -1410));
        this.exitButton(townButton, "up", () => this.game.goToRoom("town", -80));
        // All interactive events end here

        const { haveRope, needFuel, seeKlutzy, seenKlutzy } = this.state;
        this.boatGone = haveRope;
        this.goto(boat, haveRope ? 2 : 1);
        this.goto(dockPeng, haveRope || !needFuel ? "gone" : "start1");
        this.goto(klutzy, seeKlutzy ? "signing" : "gone");
        if(seenKlutzy) {
            this.goto(klutzy, "sign");
        }
    }

    enter() {
        super.enter();
        this.playSound("waves", 999);
    }

    nextLine() {
        if(this.state.haveRope) {
            return 4;
        }

        return this.state.jetPackGuyAirborne ? 5 : 1;
    }

    gotoCharacter(name, frame) {
        super.gotoCharacter(name, frame);
        if(frame === "start2" && !this.gotRope) {
            this.gotRope = true;
            this.game.putItemInInventory(ITEMS.rope);
        }
    }

    tick() {
        const { state, screen, klutzy } = this;
        if(!state.seeKlutzy || this.spotted || screen.x >= -920 || screen.x <= -2500) {
            return;
        }

        this.spotted = true;
        this.scrollTo(KLUTZY_X);
        this.game.lockControls(true);
        this.scene.time.delayedCall(1500, () => {
            state.seenKlutzy = true;
            state.seeKlutzy = false;
            this.goto(klutzy, "sneakingAway");
        });
    }
}
