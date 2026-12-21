import { MissionRoom } from "../../missionRoom.js";

export class TelescopeRoom extends MissionRoom {
    create() {
        this.scrollAmt = 10;
        this.leftscroll = false;
        this.rightscroll = false;
        this.stripX = 380.05;

        // telescopeBackground
        this.add.image(287, 103, "telescopeBackground");

        this.strip = this.addContainer(0, 0);
        this.target = this.strip;

        // stripBackground
        this.add.image(-1983, 159, "stripBackground");
        this.add.image(2017, 159, "stripBackgroundPart2");

        // flyingPuffle
        this.addLoop(-285, 214, "puffle1", 66);
        this.addLoop(-262, 231, "puffle2", 66);
        this.addLoop(-276, 212, "puffle3", 66);
        this.add.image(-862, 210, "puffleBody");
        this.addLoop(-294, 233, "puffle4", 66);
        this.addLoop(-288, 233, "puffle5", 66);
        this.addLoop(-281, 229, "puffle6", 66);

        // stripFront
        this.add.image(318, 434, "stripFront");

        this.target = null;

        // viewfinder
        this.add.image(0, 0, "viewfinder");

        const leftButton = this.addButton("leftButton", [438, 341], [438, 341], [441, 340]);
        const rightButton = this.addButton("rightButton", [1007, 340], [1007, 340], [1010, 342]);
        const doorBtn = this.addHitArea(-114, 77, "doorBtnHit", false);
        const doorBtn2 = this.addHitArea(1234, 77, "doorBtn2Hit", false);

        // All interactive events start here
        leftButton.on("pointerdown", () => {
            this.leftscroll = true;
        });

        leftButton.on("pointerout", () => {
            this.leftscroll = false;
        });

        leftButton.on("pointerup", () => {
            this.leftscroll = false;
        });

        rightButton.on("pointerdown", () => {
            this.rightscroll = true;
        });

        rightButton.on("pointerout", () => {
            this.rightscroll = false;
        });

        rightButton.on("pointerup", () => {
            this.rightscroll = false;
        });

        this.backButton(doorBtn, "left");
        this.backButton(doorBtn2, "right");
        // All interactive events end here
    }

    backButton(hit, cursorFrame) {
        this.exitButton(hit, cursorFrame, () => {
            this.game.shell.map.setVisible(true);
            this.game.goToRoom("mountain", -375, -70);
        });
    }

    enter() {
        this.game.fixedRoom = false;
        this.game.scrollable = false;
        this.game.invOn = false;
        this.game.shell.map.setVisible(false);
    }

    tick() {
        if(this.stripX > 1580) {
            this.stripX = this.scrollAmt - 620;
        }

        if(this.stripX < -620) {
            this.stripX = 1580 - this.scrollAmt;
        }

        if(this.leftscroll) {
            this.stripX += this.scrollAmt;
        }

        if(this.rightscroll) {
            this.stripX -= this.scrollAmt;
        }

        if(this.stripX < 930 && this.stripX > 690) {
            this.state.sawPuffle = true;
        }

        this.strip.x = (this.stripX - 380.05) * 2;
    }
}
