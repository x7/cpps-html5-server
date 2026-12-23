import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission7Room } from "../mission7Room.js";

const PUFFLE_X = -1850;

export class TheatreRoom extends Mission7Room {
    create() {
        this.width = 3000;
        this.loops = true;

        // theatreBackground
        this.add.image(-19, -2, "theatreBackground");
        this.add.image(3981, -2, "theatreBackgroundPart2");

        const exitDoor = this.addButton("exitDoor", [2090, 39], [2090, 39], [2126, 173]);

        // seats
        this.add.image(-476, -18, "seats");
        this.add.image(3524, -18, "seatsPart2");

        const costumesButton = this.addHitArea(5077, 376, "costumesButtonHit");
        const pianoButton = this.addHitArea(3600, 450, "pianoButtonHit");

        // puffle
        const puffle = this.add.sprite(3826, 107, "puffle/0001/0001");
        const pufflePart2 = this.add.sprite(3826, 107, "pufflePart2/0001/0001");

        // pufflePart3
        const pufflePart3 = this.add.sprite(3826, 107, "pufflePart3/0001/0001");

        // pufflePart4
        const pufflePart4 = this.add.sprite(3826, 107, "pufflePart4/0001/0001");

        // statues
        const statues = this.add.sprite(4571, 302, "statues/0001");

        // snowPile
        const snowPile = this.add.sprite(4659, 676, "snowPile/0001");
        const puffleButton = this.addZone(4451, 605, 193, 182);
        const statueButton = this.addZone(4725, 295, 193, 492);
        const statueButton2 = this.addZone(4705, 295, 260, 492);
        const statueButton3 = this.addZone(4717, 349, 249, 438);
        const posterPuffleButton = this.addZone(4323, 605, 321, 182);
        const gearButton = this.addZone(4669, 477, 319, 310);
        const snowPileButton = this.addZone(4665, 689, 365, 107);

        // Creating animations starts here
        this.createAnimation("puffle/0001", 93, 0);
        this.createPoses("puffle", 75, [2, 5, 8, 11, 13, 16, 17, 18]);
        for(const pose of ["0003", "0006", "0009", "0014"]) {
            this.createAnimation(`puffle/${pose}`, 280, 0);
        }

        for(const pose of ["0004", "0007", "0010", "0015"]) {
            this.createAnimation(`puffle/${pose}`, 204, 0);
        }

        this.createAnimation("puffle/0012", 83, 0);
        // Creating animations ends here

        puffle.labels = {
            arriving: 1, idle: 2, bad1: 3, good1: 4, idle1: 5, bad2: 6, good2: 7, idle2: 8, bad3: 9, good3: 10, idle3: 11,
            seePoster: 12, idlePoster: 13, gearBad: 14, gearGood: 15, idleGear: 16, idleSnowPoster: 17, idleSnow: 18
        };
        this.puffle = puffle;
        this.statues = statues;
        this.snowPile = snowPile;
        this.followFrames(puffle, pufflePart2, pufflePart3, pufflePart4);
        this.showOnFrames(puffle, puffleButton, 2, 18);
        this.showOnFrames(puffle, statueButton, 5);
        this.showOnFrames(puffle, statueButton2, 8);
        this.showOnFrames(puffle, statueButton3, 11);
        this.showOnFrames(puffle, posterPuffleButton, 13);
        this.showOnFrames(puffle, gearButton, 16);
        this.showOnFrames(puffle, snowPileButton, 17);
        for(const pose of [3, 4, 6, 7, 9, 10, 12, 14, 15]) {
            this.onLoopFrame(puffle, pose, 1, () => this.playSound("pop"));
        }

        for(const pose of [3, 4, 6, 7, 9, 10, 14, 15]) {
            this.onLoopFrame(puffle, pose, 52, () => this.playSound("snowPour"));
            for(const tick of [101, 113, 124, 135]) {
                this.onLoopFrame(puffle, pose, tick, () => this.playSound("sculpt"));
            }
        }

        for(const pose of [3, 6, 9, 14]) {
            this.onLoopFrame(puffle, pose, 226, () => this.playSound("snowCollapse"));
        }

        // All interactive events start here
        puffleButton.on("pointerup", () => this.givePuffle());
        posterPuffleButton.on("pointerup", () => this.givePuffle());
        statueButton.on("pointerup", () => this.showMessage("theatre", "message21"));
        statueButton2.on("pointerup", () => this.showMessage("theatre", "message22"));
        statueButton3.on("pointerup", () => this.showMessage("theatre", "message23"));
        snowPileButton.on("pointerup", () => this.showMessage("theatre", "message25"));

        gearButton.on("pointerup", () => {
            if(!this.emptyHanded) {
                this.showMessage("misc", "message8");
                return;
            }

            if(this.game.swapItem(ITEMS.nothing, ITEMS.snowGear)) {
                this.state.madeGear = false;
                this.state.haveGear = true;
                this.goto(puffle, "idlePoster");
            }
        });

        this.exitButton(exitDoor, "up", () => this.game.goToRoom("plaza", -400));
        this.exitButton(pianoButton, "up", () => this.game.goToRoom("piano"));
        costumesButton.on("pointerup", () => this.showMessage("theatre", "message1"));
        // All interactive events end here

        this.placePuffle();
    }

    placePuffle() {
        const { puffleHappy, madeGear, gearAdded, gavePic, puffleOut } = this.state;
        if(!puffleHappy) {
            this.showObjects([this.puffle, ...this.puffle.followers], false);
            this.goto(this.puffle, "idle");

            return;
        }

        if(madeGear) {
            this.goto(this.puffle, "idleGear");
            return;
        }

        if(gavePic && !gearAdded) {
            this.goto(this.puffle, "idlePoster");
            return;
        }

        if(gearAdded || puffleOut) {
            this.goto(this.puffle, "idle");
            return;
        }

        this.playFilm("arriving", () => {
            this.state.puffleOut = true;
            this.goto(this.puffle, "idle");
        });
    }

    playFilm(pose, onComplete) {
        this.goto(this.puffle, pose);
        this.puffle.once("animationcomplete", onComplete);
    }

    givePuffle() {
        if(this.emptyHanded) {
            this.showMessage("theatre", "message20");
            return;
        }

        const { heldItem } = this.game;
        const pose = currentFrame(this.puffle);
        if(heldItem === ITEMS.poster && ![13, 16, 17].includes(pose)) {
            this.showPoster();
            return;
        }

        if(pose === 2 || pose === 13) {
            this.giveSnow(heldItem, pose);
            return;
        }

        if(pose === 16 && (heldItem === ITEMS.badSnow || heldItem === ITEMS.goodSnow)) {
            this.showMessage("theatre", "message24");
            return;
        }

        this.showMessage("misc", "message8");
    }

    showPoster() {
        this.putDown(ITEMS.poster);
        this.state.gavePic = true;
        this.game.lockControls(true);
        this.scrollTo(PUFFLE_X);
        this.playFilm("seePoster", () => {
            this.game.lockControls(false);
            this.goto(this.puffle, "idlePoster");
        });
    }

    giveSnow(heldItem, pose) {
        if(heldItem === ITEMS.bucket) {
            this.showMessage("theatre", "message26");
            return;
        }

        if(heldItem !== ITEMS.badSnow && heldItem !== ITEMS.goodSnow) {
            this.showMessage("misc", "message8");
            return;
        }

        if(pose === 13 && this.state.haveGear) {
            this.showMessage("theatre", "message24");
            return;
        }

        this.putDown(heldItem);
        this.game.lockControls(true);
        this.scrollTo(PUFFLE_X);
        const goodSnow = heldItem === ITEMS.goodSnow;
        if(pose === 13) {
            this.makeGear(goodSnow);
            return;
        }

        this.makeStatue(goodSnow, Math.floor(Math.random() * 3) + 1);
    }

    makeStatue(goodSnow, statue) {
        if(!goodSnow) {
            this.playFilm(`bad${statue}`, () => this.wasteSnow("idleSnow"));
            return;
        }

        this.playFilm(`good${statue}`, () => {
            this.returnBucket(`idle${statue}`);
            this.goto(this.statues, statue + 1);
        });
    }

    makeGear(goodSnow) {
        if(!goodSnow) {
            this.playFilm("gearBad", () => this.wasteSnow("idleSnowPoster"));
            return;
        }

        this.playFilm("gearGood", () => {
            this.state.madeGear = true;
            this.returnBucket("idleGear");
        });
    }

    wasteSnow(pose) {
        this.showMessage("theatre", "message25");
        this.returnBucket(pose);
        if(pose === "idleSnow") {
            this.goto(this.snowPile, 2);
        }
    }

    returnBucket(pose) {
        this.playSound("pop");
        this.game.heldItem = ITEMS.bucket;
        this.game.lockControls(false);
        this.goto(this.puffle, pose);
    }
}
