import { playOnce } from "../cardjitsu/cardjitsuHelper.js";
import { getAwardSpeeches, setButtonText, setPlaceText, showSpeeches } from "../cardjitsu/suitDialogs.js";
import { getLocaleText } from "../movie/moviePlayer.js";

const WATER_NINJA_RANK = 5;
const AWARD_SHOWN_FRAME = 51;
const RESULT_SHOWN_FRAME = 22;

export class WaterDialogs {
    constructor(game, clip) {
        this.game = game;
        this.clip = clip;
        this.start = clip.child("uiDialogGameStart_mc");
        this.result = clip.child("uiDialogGameOverResult_mc");
        this.award = clip.child("uiDialogGameOverAward_mc");
        this.everyoneLeft = clip.child("uiDialogGameOverDisconnect_mc");
        this.close();
    }

    open(dialog) {
        this.close();
        dialog.visible = true;
    }

    close() {
        for(const dialog of this.clip.children) {
            dialog.visible = false;
        }
    }

    showStart() {
        this.open(this.start);
        this.start.child("title_txt").setText(getLocaleText("ui_dialog_instructions_title"));
        for(const step of [1, 2, 3]) {
            this.start.child(`step${step}_txt`).setText(getLocaleText(`ui_dialog_instructions_step${step}`));
        }
    }

    showSeconds(seconds) {
        this.start.child("number_txt").setText(String(seconds));
    }

    showEveryoneLeft() {
        this.open(this.everyoneLeft);
        this.everyoneLeft.child("title_txt").setText(getLocaleText("text_abort_game"));
        setButtonText(this.everyoneLeft.child("btn_ok_txt"), "ui_btn_ok");
        this.everyoneLeft.child("btn_ok").onRelease = () => this.game.scene.closeGame();
    }

    showResult() {
        this.open(this.result);
        this.result.gotoAndPlay("show");
        playOnce(this.result, RESULT_SHOWN_FRAME);
    }

    fillResult() {
        const { place, rangGong, lostToSensei } = this.game.getResult();
        const page = rangGong ? 0 : place;
        const textId = lostToSensei ? "_lose_to_sensei" : page;
        const scroll = this.result.child("scrollImage_mc");
        scroll.gotoAndStop(page + 1);
        scroll.child("title_txt").setText(getLocaleText(`ui_dialog_title${textId}`));
        scroll.child("message_txt").setText(getLocaleText(`ui_dialog_haiku${textId}`));
        setButtonText(scroll.child("btn_ok_txt"), "ui_btn_ok");
        scroll.child("btn_ok").onRelease = () => this.leaveResult();

        const star = this.result.child("starAnim_mc");
        star.gotoAndStop(page + 1);
        setPlaceText(star.child("star_mc.superScript_mc.text_txt"), page);
    }

    leaveResult() {
        if(this.game.award == null) {
            this.game.scene.closeGame();
            return;
        }

        this.open(this.award);
        this.award.gotoAndPlay("show");
        playOnce(this.award, AWARD_SHOWN_FRAME, () => this.startSpeeches());
    }

    fillAward() {
        const { rank, gems } = this.game.award;
        const items = this.award.child("sensei_art.items_mc");
        this.award.child("sensei_art.speechBubble_mc").visible = false;
        items.gotoAndStop(`rank${rank}`);
        if(rank < WATER_NINJA_RANK) {
            return;
        }

        const amulet = items.child("item_art.amulet.icon");
        for(const gem of gems) {
            amulet.child(`gem_${gem}`).gotoAndStop("shown");
        }

        amulet.child("gem_water").gotoAndPlay("award");
    }

    startSpeeches() {
        const bubble = this.award.child("sensei_art.speechBubble_mc");
        const speeches = getAwardSpeeches(this.game.award.rank, this.game.localPlayer.name);
        bubble.visible = true;
        showSpeeches(this.award, bubble.child("message"), speeches, () => this.game.scene.closeGame());
    }
}
