import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class CaveRoom extends MissionRoom {
    create() {
        this.width = 1295;

        // caveBackground
        this.add.image(-92, -7, "caveBackground");

        // rocksMc
        const rocksMc = this.add.sprite(1155, 555, "rocksMc/0001");

        // firePit
        const firePit = [
            this.add.image(1794, 669, "caveLayer32"),
            this.add.image(1748, 686, "caveLayer33"),
            this.add.image(1706, 689, "caveLayer34"),
            this.add.image(1703, 720, "caveLayer35"),
            this.add.image(1885, 682, "caveLayer36"),
            this.add.image(1924, 688, "caveLayer37"),
            this.add.image(1958, 692, "caveLayer38"),
            this.add.image(1989, 723, "caveLayer39"),
            this.add.image(1961, 750, "caveLayer40"),
            this.add.image(1915, 770, "caveLayer41"),
            this.add.image(1866, 773, "caveLayer42"),
            this.add.image(1750, 757, "caveLayer43"),
            this.add.image(1807, 775, "caveLayer44")
        ];

        // woodDropMc
        const woodDropMc = this.add.sprite(1750, 466, "woodDropMc/0001");

        // logOnPit
        const logOnPit = this.add.image(1758, 653, "logOnPit");

        // litTinderMc
        const litTinderMc = this.add.sprite(1755, 639, "litTinderMc/0001");

        // fire
        const fireSmoke = this.addLoop(1764, 48, "fireSmoke", 10);
        const bigFlames = this.addLoop(1768, 387, "bigFlames", 10);
        const smallFlames = this.addLoop(1739, 492, "smallFlames", 10);
        const fireLogs = this.add.image(1755, 636, "fireLogs");
        const fire = [...firePit, fireSmoke, bigFlames, smallFlames, fireLogs];

        // embers
        const embersSmoke = this.addLoop(1815, 48, "embersSmoke", 39);
        const embersLogs = this.add.image(1773, 697, "embersLogs");

        // tinderMc
        const tinderMc = this.add.sprite(1746, 398, "tinderMc/0001");

        // boilMc
        this.boilMc = this.add.sprite(1810, 604, "boilMc/0001");

        // fryMc
        this.fryMc = this.add.sprite(1765, 494, "fryMc/0001");
        const exitButton = this.addHitArea(116, 252, "exitButtonHit", false);
        const pitButton = this.addHitArea(1719, 676, "pitButtonHit");
        const woodButton = this.addHitArea(1713, 669, "woodButtonHit");
        const tinderButton = this.addHitArea(1713, 669, "tinderButtonHit");
        const cookButton = this.addHitArea(1714, 597, "cookButtonHit");
        const morningButton = this.addHitArea(1719, 676, "morningButtonHit");

        // Creating animations starts here
        this.createSequence("rocksMc", 2, 20);
        this.createSequence("woodDropMc", 2, 30);
        this.createSequence("tinderMc", 2, 170);
        this.createAnimation("boilMc", 96, 0);
        this.createSequence("boilMc", 13, 96, { repeat: -1 });
        this.createAnimation("fryMc", 50, 0);
        // Creating animations ends here

        this.scenes = {
            start: [rocksMc, pitButton],
            firepit: [...firePit, woodDropMc, woodButton],
            log: [...firePit, logOnPit, tinderMc, tinderButton],
            tinder: [...firePit, litTinderMc],
            fire: [...fire, cookButton],
            boil: [...fire, this.boilMc],
            fry: [...fire, this.fryMc],
            sleep: fire,
            morning: [...firePit, embersSmoke, embersLogs, morningButton]
        };
        this.resetClips = [rocksMc, woodDropMc, tinderMc];

        this.onFrame(rocksMc, 20, () => {
            this.showMessage("cave", "message18");
            this.showScene("firepit");
        });
        this.onFrame(woodDropMc, 2, () => {
            this.game.lockControls(true);
            this.playSound("CAsnd33");
        });
        this.soundOnFrames(woodDropMc, "CAsnd36", 25);
        this.onFrame(woodDropMc, 29, () => this.game.lockControls(false));
        this.onFrame(woodDropMc, 30, () => this.showScene("log"));
        this.onFrame(tinderMc, 2, () => {
            this.game.lockControls(true);
            this.playSound("CAsnd33");
        });
        this.soundOnFrames(tinderMc, "CAsnd57", 41, 55, 70, 85);

        this.soundOnFrames(tinderMc, "CAsnd84", 155);
        this.onFrame(tinderMc, 169, () => this.game.lockControls(false));
        this.soundOnFrames(this.boilMc, "boilingwater", 13);
        this.soundOnFrames(this.fryMc, "CAsnd122", 1);
        this.onFrame(this.fryMc, 50, () => {
            this.state.fishCookAnimPlayed = true;
        });
        this.boilMc.on("animationcomplete-cave/boilMc", () => this.boilMc.play("cave/boilMc/from0013"));

        // Setting all interactives sprites starts here
        this.makeClickable(rocksMc);
        this.makeClickable(litTinderMc);
        this.makeClickable(this.boilMc);
        this.makeClickable(this.fryMc);
        // Setting all interactives sprites ends here

        // All interactive events start here
        rocksMc.on("pointerup", () => {
            if(!rocksMc.anims.isPlaying) {
                this.play(rocksMc, 2);
            }

            this.playSound("getobject");
            this.state.rocksArranged = true;
        });

        litTinderMc.on("pointerup", () => this.showMessage("cave", "message17"));
        this.boilMc.on("pointerup", () => this.drinkWater());
        this.fryMc.on("pointerup", () => this.eatFish());

        this.exitButton(exitButton, "up", () => {
            this.game.goToRoom("outsidecave", -620);
            this.game.shell.missionLayer.movePuffle(240);
        });

        pitButton.on("pointerup", () => {
            this.heldAction("cave", { [ITEMS.log]: "message1", [ITEMS.nothing]: "message2" }, "message3");
        });

        woodButton.on("pointerup", () => {
            this.heldAction("cave", {
                [ITEMS.log]: () => {
                    this.state.logOnFire = true;
                    this.play(woodDropMc, 2);
                    this.game.heldItem = ITEMS.nothing;
                },
                [ITEMS.nothing]: "message4"
            }, "message5");
        });

        tinderButton.on("pointerup", () => {
            this.heldAction("cave", {
                [ITEMS.survivalGuide]: () => {
                    this.play(tinderMc, 2);
                    this.state.tinderOnFire = true;
                    this.game.heldItem = ITEMS.nothing;
                },
                [ITEMS.nothing]: "message6"
            }, "message5");
        });

        cookButton.on("pointerup", () => {
            this.heldAction("cave", {
                [ITEMS.potOfWater]: () => this.cook("boiledWater", "boil"),
                [ITEMS.fish]: () => this.cook("cookedFish", "fry"),
                [ITEMS.nothing]: "message7"
            }, "message8");
        });

        morningButton.on("pointerup", () => this.showMessage("cave", "message9"));
        // All interactive events end here
    }

    cook(stateKey, scene) {
        this.game.heldItem = ITEMS.nothing;
        this.state[stateKey] = true;
        this.showScene(scene);
    }

    gulp(messageKey, scene) {
        this.showMessage("cave", messageKey);
        this.scene.stopAllSounds();
        this.playSound("gulp", 3, 50);
        this.showScene(scene);
    }

    fallAsleep(messageKey) {
        this.state.rescued = true;
        this.gulp(messageKey, "sleep");
    }

    drinkWater() {
        const state = this.state;
        this.heldAction("cave", {
            [ITEMS.nothing]: () => {
                if(!state.gotFish) {
                    this.fallAsleep("message15");
                    return;
                }

                if(state.ateFish) {
                    this.fallAsleep("message14");
                    return;
                }

                state.drankWater = true;
                state.boiledWater = false;
                this.gulp("message13", "fire");
            },
            [ITEMS.fish]: "message16"
        }, "message8");
    }

    eatFish() {
        const state = this.state;
        this.heldAction("cave", {
            [ITEMS.nothing]: () => {
                if(state.drankWater) {
                    this.fallAsleep("message11");
                    return;
                }

                state.ateFish = true;
                state.cookedFish = true;
                this.gulp("message10", "fire");
            },
            [ITEMS.potOfWater]: "message12"
        }, "message8");
    }

    sceneEntered(scene) {
        this.resetClips.forEach((clip) => this.goto(clip, 1));
        if(scene === "fire") {
            this.playSound("fire", 32767);
        }

        if(scene === "boil") {
            this.boilMc.play("cave/boilMc");
        }

        if(scene === "fry") {
            this.showFry();
        }

        if(scene === "sleep") {
            this.game.lockControls(true);
            this.scene.time.delayedCall(2000, () => this.game.shell.missionLayer.startSleep());
        }

        if(scene === "morning") {
            this.scene.stopAllSounds();
            this.playSound("CAsnd136", 32767);
        }
    }

    showFry() {
        if(this.state.fishCookAnimPlayed) {
            this.goto(this.fryMc, 50);
            return;
        }

        this.fryMc.play("cave/fryMc");
    }

    showMorning() {
        this.showScene("morning");
    }

    puffleBreathedFire() {
        const state = this.state;
        if(this.screen.x > -800) {
            return;
        }

        if(state.tinderOnFire) {
            this.showScene("fire");
            state.fireLite = true;

            return;
        }

        if(!state.logOnFire) {
            return;
        }

        const messages = ["message19", "message20", "message21"];
        this.showMessage("cave", messages[state.fireTryCount]);
        state.fireTryCount = Math.min(state.fireTryCount + 1, 2);
    }

    startScene() {
        const state = this.state;
        if(state.ateFish) {
            return state.boiledWater ? "boil" : "fire";
        }

        if(state.cookedFish) {
            return "fry";
        }

        if(state.boiledWater && !state.drankWater) {
            return "boil";
        }

        if(state.drankWater || state.fireLite) {
            return "fire";
        }

        if(state.tinderOnFire) {
            return "tinder";
        }

        if(state.logOnFire) {
            return "log";
        }

        return state.rocksArranged ? "firepit" : "start";
    }

    enter() {
        this.game.scrollable = true;
        this.game.shell.missionLayer.movePuffle(-240);
        this.showScene(this.startScene());
    }
}
