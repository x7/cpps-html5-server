import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class AnalyzerRoom extends MissionRoom {
    create() {
        this.still = true;

        // analyzerBackground
        this.add.image(0, -20, "analyzerBackground");

        // combScanPart1
        const combScanPart1 = this.add.sprite(306, 305, "combScanPart1/0001");
        const combScanPart2 = this.add.sprite(306, 485, "combScanPart2/0001");
        const combScanPart3 = this.add.sprite(426, 105, "combScanPart3/0001");
        const combScanPart4 = this.add.sprite(686, 105, "combScanPart4/0001");

        // sampleScanPart1
        const sampleScanPart1 = this.add.sprite(331, 545, "sampleScanPart1/0001");
        const sampleScanPart2 = this.add.sprite(431, 105, "sampleScanPart2/0001");
        const sampleScanPart3 = this.add.sprite(431, 305, "sampleScanPart3/0001");
        const sampleScanPart4 = this.add.sprite(431, 345, "sampleScanPart4/0001");

        // tuftScanPart1
        const tuftScanPart1 = this.add.sprite(331, 545, "tuftScanPart1/0001");
        const tuftScanPart2 = this.add.sprite(431, 105, "tuftScanPart2/0001");
        const tuftScanPart3 = this.add.sprite(431, 305, "tuftScanPart3/0001");
        const tuftScanPart4 = this.add.sprite(431, 345, "tuftScanPart4/0001");

        const screenButton = this.addHitArea(402, 81, "screenButtonHit");
        const leftExit = this.addHitArea(-9, 47, "leftExitHit", false);
        const rightExit = this.addHitArea(1284, 47, "rightExitHit", false);
        const slotButton = this.addHitArea(340, 504, "slotButtonHit");
        // Creating animations starts here
        this.createSequence("combScanPart1", 1, 505);
        this.createSequence("sampleScanPart1", 1, 800);
        this.createSequence("tuftScanPart1", 1, 365);
        // Creating animations ends here

        const combScan = [combScanPart1, combScanPart2, combScanPart3, combScanPart4];
        this.scenes = {
            broken: combScan,
            comb: combScan,
            sample: [sampleScanPart1, sampleScanPart2, sampleScanPart3, sampleScanPart4],
            tuft: [tuftScanPart1, tuftScanPart2, tuftScanPart3, tuftScanPart4]
        };
        this.followFrames(...this.scenes.comb);
        this.followFrames(...this.scenes.sample);
        this.followFrames(...this.scenes.tuft);
        this.soundOnFrames(combScanPart1, "pop", 10, 135);
        this.soundOnFrames(combScanPart1, "comb", 43, 71, 98);
        this.soundOnFrames(combScanPart1, "analyzerStart", 152);
        this.soundOnFrames(combScanPart1, "analyzerScan", 175, 263);
        this.soundOnFrames(combScanPart1, "scanPicture", 404);
        this.soundOnFrames(combScanPart1, "scanMatch", 445);
        this.soundOnFrames(combScanPart1, "scanResult", 483);
        this.soundOnFrames(sampleScanPart1, "analyzerStart", 9);
        this.soundOnFrames(sampleScanPart1, "analyzerScan", 32, 120);
        this.soundOnFrames(sampleScanPart1, "scanFailed", 277, 292, 307);
        this.soundOnFrames(sampleScanPart1, "showClue", 464, 574, 685, 786);
        this.soundOnFrames(sampleScanPart1, "typeClue", 476, 586, 697);
        this.soundOnFrames(tuftScanPart1, "analyzerStart", 10);
        this.soundOnFrames(tuftScanPart1, "analyzerScan", 33, 121);
        this.soundOnFrames(tuftScanPart1, "scanPicture", 262);
        this.soundOnFrames(tuftScanPart1, "scanMatch", 303);
        this.soundOnFrames(tuftScanPart1, "scanResult", 341);

        // All interactive events start here
        screenButton.on("pointerup", () => this.readScreen());

        slotButton.on("pointerup", () => {
            if(!this.state.fur1Analyzed) {
                this.fixAnalyzer();
                return;
            }

            this.heldAction("analyzer", {
                [ITEMS.furSample]: () => this.scan("sample", "fur2Analyzed"),
                [ITEMS.tuftOfFur]: () => this.scan("tuft", "fur3Analyzed"),
                [ITEMS.nothing]: "message4"
            }, "message3");
        });

        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("gadgetroom", -1580));
        // All interactive events end here

        this.showLastScan();
    }

    fixAnalyzer() {
        this.heldAction("analyzer", {
            [ITEMS.comb]: () => this.scan("comb", "fur1Analyzed"),
            [ITEMS.nothing]: this.triedPulling ? "message5" : "message1"
        }, "message2");
        this.triedPulling ||= this.emptyHanded;
    }

    scan(name, stateKey) {
        const { game } = this;
        game.heldItem = ITEMS.nothing;
        game.lockControls(true);
        this.state[stateKey] = true;
        this.showScene(name);
        this.play(this.scenes[name][0], 1, () => game.lockControls(false));
    }

    showLastScan() {
        const { fur1Analyzed, fur2Analyzed, fur3Analyzed } = this.state;
        const lastFrames = { broken: 1, comb: 505, sample: 800, tuft: 365 };
        const scans = [fur1Analyzed && "comb", fur2Analyzed && "sample", fur3Analyzed && "tuft"].filter(Boolean);
        const name = scans.at(-1) ?? "broken";
        this.showScene(name);
        for(const part of this.scenes[name]) {
            this.goto(part, lastFrames[name]);
        }
    }

    readScreen() {
        const messages = { broken: "message7", comb: "message8", sample: "message9", tuft: "message10" };
        this.showMessage("analyzer", messages[this.sceneName]);
    }
}
