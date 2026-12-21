import { MissionRoom } from "../../missionRoom.js";

export class OutsideCaveRoom extends MissionRoom {
    create() {
        this.width = 1994;
        this.anchors = {
            agent: [
                { frame: 97, x: 1732, y: 496 }
            ]
        };

        // outsidecaveBackground
        this.add.image(0, -15, "outsidecaveBackground");
        this.add.image(4000, -15, "outsidecaveBackgroundPart2");

        // bushes
        const bushes = this.add.sprite(1712, 477, "bushes/0001");
        bushes.labels = { openBushes: 2, bushesOpen: 18 };
        const bushesButton = this.addHitArea(1775, 491, "bushesButtonHit");
        const caveExit = this.addHitArea(1956, 465, "caveExitHit", false);

        // outsidecaveLayer48
        this.add.image(-21, 391, "outsidecaveLayer48");
        this.add.image(3979, 391, "outsidecaveLayer48Part2");

        // log
        const log = this.add.sprite(931, 598, "log/0001");
        const riverExit = this.addHitArea(447, 363, "riverExitHit", false);
        const pufflesExit = this.addHitArea(3280, 363, "pufflesExitHit", false);

        // agent
        const agent = this.add.sprite(1449, -445, "agent/0001");
        agent.labels = { agentFlyDown: 2, agentStanding: 96, agentTalking: 97, goBackToG: 98 };

        // Creating animations starts here
        this.createSequence("bushes", 2, 18);
        this.createAnimation("agent/0097", 75);
        this.createSequence("agent", 2, 95);
        this.createSequence("agent", 96, 98, { rewind: true });
        this.createSequence("agent", 97, 98, { rewind: true });
        this.createSequence("agent", 98, 98, { rewind: true });
        // Creating animations ends here

        this.characters.agent = agent;
        this.showOnFrames(bushes, bushesButton, 1);
        this.showOnFrames(bushes, caveExit, 18);
        this.soundOnFrames(bushes, "OCsnd25", 2);
        this.onFrame(bushes, 17, () => {
            this.state.caveOpen = true;
            this.showMessage("outsideCave", "message2");
        });
        this.onFrame(agent, 2, () => {
            this.game.lockControls(true);
            this.playSound("OCsnd57");
        });
        this.soundOnFrames(agent, "OCsnd63", 81);
        this.onFrame(agent, 95, () => {
            this.game.lockControls(false);
            this.startDialog("agent", 1);
        });
        this.onFrame(agent, 98, () => this.game.goToRoom("sportshop", -320));

        // Setting all interactives sprites starts here
        this.makeClickable(log);
        // Setting all interactives sprites ends here

        // All interactive events start here
        bushesButton.on("pointerup", () => this.play(bushes, "openBushes"));

        this.exitButton(caveExit, "up", () => this.game.goToRoom("cave"));

        log.on("pointerup", () => this.showMessage("outsideCave", "message1"));

        this.exitButton(riverExit, "up", () => this.game.goToRoom("river", -620));
        this.exitButton(pufflesExit, "up", () => this.game.goToRoom("puffles", -620));
        // All interactive events end here

        if(this.state.caveOpen) {
            this.goto(bushes, "bushesOpen");
        }

        this.agent = agent;
    }

    enter() {
        this.game.scrollable = true;
        if(this.state.rescued) {
            this.play(this.agent, "agentFlyDown");
        }
    }
}
