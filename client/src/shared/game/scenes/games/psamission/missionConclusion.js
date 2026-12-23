import { MissionRoom } from "./missionRoom.js";

export class ConclusionRoom extends MissionRoom {
    create() {
        const mission = this.game.mission;
        this.extraTask = this.state[mission.giftEligibility] === true;
        this.rewardedMedals = this.extraTask ? 45 : 30;
        this.game.lockControls(false);

        // blocker
        const blocker = this.add.image(-154, -372, "blocker/0001");
        blocker.setInteractive();

        // medalsMc
        const medalsMc = this.add.sprite(-44, 179, "medalsMc/0001");

        const collectBtn = this.addMenuButton("medalButton", 1017, 361, () => this.scene.buyItem(mission.medalItemId));
        const extraBtn = this.addMenuButton("medalButton", 1018, 495, () => this.scene.buyItem(mission.giftItemId));

        // awardBtnTxt
        const awardBtnTxt = this.addLabel(1230, 385, "Get Medal", 42);
        awardBtnTxt.setOrigin(0.5, 0);

        // extraBtnTxt
        const extraBtnTxt = this.addLabel(1228, 521, mission.text.giftButton, 42);
        extraBtnTxt.setOrigin(0.5, 0);

        // medalsTxt
        const medalsTxt = this.addLabel(418, 468, `${this.rewardedMedals} Medals!`, 80, "#00e1ff");

        // earnedTxt
        const earnedTxt = this.addLabel(416, 388, "You've earned ", 72, "#00e1ff");

        this.addMenuButton("mainMenuButton", 202, 741, () => this.scene.leave(true));
        this.addMenuButton("catalogButton", 804, 741, () => this.scene.openCatalog());

        // catalogButtonText
        const catalogButtonText = this.addLabel(1058, 807, "Spy gear catalog", 46);
        catalogButtonText.setOrigin(0.5);

        // endButtonText
        const endButtonText = this.addLabel(457, 807, "Mission Menu", 46);
        endButtonText.setOrigin(0.5);

        // missionTitle
        this.addLabel(502, 55, mission.text.title, 64);

        // title2Txt
        this.addLabel(500, 127, "Mission Accomplished!", 56);

        // logoMc
        const logoMc = this.add.sprite(-44, 33, "logoMc/0001");

        // conclusionBorder
        this.add.image(0, 0, "conclusionBorder");

        // Creating animations starts here
        this.createAnimation("medalsMc", 15, 0);
        this.createLoopWithIntro("medalsMc/0015", 20, 145);
        this.createAnimation("logoMc/0001", 340);
        // Creating animations ends here

        this.onLoopFrame(logoMc, 1, 15, () => this.playSound("logo"));
        logoMc.play("conclusion/logoMc/0001");
        medalsMc.play("conclusion/medalsMc");
        this.playSound("medals");
        this.playSound("endmusic");

        const medalItems = [collectBtn, awardBtnTxt, medalsTxt, earnedTxt];
        for(const item of [...medalItems, extraBtn, extraBtnTxt]) {
            item.visible = false;
        }

        medalsMc.once("animationcomplete", () => {
            this.goto(medalsMc, 15);
            for(const item of medalItems) {
                item.visible = true;
            }

            extraBtn.visible = this.extraTask;
            extraBtnTxt.visible = this.extraTask;
        });
    }

    addLabel(x, y, text, size, color = "#99ffcc") {
        return this.addText(x, y, text, { font: "cpRasterGothTwentyEightCndBold", size: size, color: color });
    }

    addMenuButton(frame, x, y, onClick) {
        const button = this.add.image(x, y, frame);
        const over = this.add.image(x, y, `${frame}Over`);
        over.visible = false;

        this.makeClickable(button);
        button.on("pointerover", () => over.setVisible(true));
        button.on("pointerout", () => over.setVisible(false));
        button.on("pointerup", () => {
            this.playSound("sfx_select");
            onClick();
        });

        return button;
    }

    enter() {
        this.game.shell.container.add(this.container);
        this.game.shell.cursor.hide();
        this.scene.finish(this.rewardedMedals);
    }
}
