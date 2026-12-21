import { currentFrame } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class CrashSiteRoom extends MissionRoom {
    create() {
        this.width = 1998;

        // crashsiteBackground
        this.add.image(0, -1, "crashsiteBackground");
        this.add.image(4000, -1, "crashsiteBackgroundPart2");

        // lightMc
        const lightMc = this.add.sprite(169, 585, "lightMc/0001");
        lightMc.labels = { end: 19 };

        // chairMc
        const chairMc = this.add.sprite(1641, 496, "chairMc/0001");
        chairMc.labels = { end: 20 };

        // crashsiteLayer60
        this.add.image(2043, 691, "crashsiteLayer60");

        // guideMc
        const guideMc = this.add.sprite(2060, 586, "guideMc/0001");

        // teaCupMc
        const teaCupMc = this.add.sprite(1415, 693, "teaCupMc/0001");
        teaCupMc.labels = { end: 10 };

        // springMc
        const springMc = this.add.sprite(3048, 669, "springMc/0001");

        // brokenSki
        const brokenSki = this.add.image(3419, 729, "brokenSki");

        // crashsiteLayer102
        this.add.image(178, 589, "crashsiteLayer102");

        // stringMc
        const stringMc = this.add.sprite(604, 681, "stringMc/0001");
        const clearing1Exit = this.addHitArea(1827, 291, "clearing1ExitHit", false);
        const clearing2Exit = this.addHitArea(3269, 348, "clearing2ExitHit", false);

        // pieces
        const pieces = [
            this.add.image(2742, 738, "piece1Hit"),
            this.add.image(2893, 709, "piece2Hit"),
            this.add.image(3506, 667, "piece3Hit"),
            this.add.image(3634, 649, "piece4Hit"),
            this.add.image(1793, 768, "piece5Hit")
        ];

        // wakeMc
        this.wakeMc = this.add.sprite(0, -200, "wakeMc/0001");

        // Creating animations starts here
        this.createSequence("lightMc", 2, 19);
        this.createSequence("chairMc", 2, 20);
        this.createSequence("teaCupMc", 2, 10);
        this.createSequence("springMc", 2, 24, { rewind: true });
        this.createSequence("wakeMc", 1, 106);
        // Creating animations ends here

        this.onFrame(this.wakeMc, 2, () => this.game.lockControls(true));
        this.onFrame(this.wakeMc, 40, () => this.showMessage("crashSite", "message8"));
        this.onFrame(this.wakeMc, 66, () => this.showMessage("crashSite", "message8"));
        this.onFrame(this.wakeMc, 106, () => {
            this.game.lockControls(false);
            this.game.shell.showControls(true);
        });

        // Setting all interactives sprites starts here
        this.makeClickable(lightMc);
        this.makeClickable(chairMc);
        this.makeClickable(guideMc);
        this.makeClickable(teaCupMc);
        this.makeClickable(springMc);
        this.makeClickable(brokenSki);
        this.makeClickable(stringMc);
        for(const piece of pieces) {
            piece.alpha = 0.001;
            this.makeClickable(piece);
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.breakable(lightMc, "lightTilted", "message7");
        this.breakable(chairMc, "chairSprung", "message6");
        this.breakable(teaCupMc, "teaBroke", "message4");

        guideMc.on("pointerup", () => {
            this.showMessage("crashSite", "message5");
            this.takeItem(ITEMS.survivalGuide, "gotGuide", guideMc);
        });

        springMc.on("pointerup", () => {
            this.play(springMc, 2);
            this.showMessage("crashSite", "message3");
        });

        brokenSki.on("pointerup", () => this.showMessage("crashSite", "message3"));

        stringMc.on("pointerup", () => {
            this.showMessage("crashSite", "message2");
            this.takeItem(ITEMS.string, "gotString", stringMc);
        });

        this.exitButton(clearing1Exit, "up", () => this.game.goToRoom("clearing1", -620));
        this.exitButton(clearing2Exit, "up", () => this.game.goToRoom("clearing2", -610));

        for(const piece of pieces) {
            piece.on("pointerup", () => this.showMessage("crashSite", "message1"));
        }
        // All interactive events end here

        guideMc.visible = !this.state.gotGuide;
        stringMc.visible = !this.state.gotString;
    }

    breakable(clip, stateKey, message) {
        if(this.state[stateKey] === true) {
            this.goto(clip, "end");
        }

        clip.on("pointerup", () => {
            if(currentFrame(clip) === 1) {
                this.play(clip, 2);
                this.state[stateKey] = true;
            }

            this.showMessage("crashSite", message);
        });
    }

    enter() {
        this.state.brokenSpyPhone = true;
        this.game.fixedRoom = false;
        this.game.shell.map.setVisible(false);
        if(!this.state.wakeUp) {
            this.wakeMc.visible = false;
            this.game.scrollable = true;

            return;
        }

        this.state.wakeUp = false;
        this.play(this.wakeMc, 1);
    }
}
