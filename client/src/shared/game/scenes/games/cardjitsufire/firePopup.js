import { playSound, stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { setButtonText, setPlaceText } from "./fireHelper.js";

const LOADING_SECONDS = 60;
const ELEMENT_BUTTONS = { btn1: "f", btn2: "s", btn3: "w" };
const FIRE_NINJA_RANK = 5;

export class FirePopup {
    constructor(game, clip) {
        this.game = game;
        this.clip = clip;
        this.opponents = [];
        this.loading = null;
    }

    open(page) {
        this.loading?.remove();
        this.clip.gotoAndStop(page);
        this.clip.visible = true;
    }

    close() {
        this.loading?.remove();
        this.clip.visible = false;
        for(const { portrait } of this.opponents) {
            portrait.clip.onRelease = null;
            portrait.clip.child("highlight_frame").visible = false;
        }

        this.opponents = [];
    }

    showLoading(onTimeUp) {
        let secondsLeft = LOADING_SECONDS;
        this.open("game_load");
        this.showSeconds(LOADING_SECONDS);
        this.loading = this.game.scene.time.addEvent({
            delay: 1000,
            repeat: LOADING_SECONDS - 1,
            callback: () => {
                secondsLeft--;
                this.showSeconds(secondsLeft);
                if(secondsLeft === 0) {
                    onTimeUp();
                }
            }
        });
    }

    showSeconds(seconds) {
        this.clip.child("title_txt").setText(String(seconds));
    }

    chooseElement(onChoose) {
        const { hand } = this.game;
        this.open("trump");
        this.clip.child("title_txt").setText(getLocaleText("text_choose_element_lc"));
        for(const [name, element] of Object.entries(ELEMENT_BUTTONS)) {
            const button = this.clip.child(name);
            button.onRollOver = () => hand.showPlayable(element);
            button.onRollOut = () => hand.show();
            button.onRelease = () => {
                hand.show();
                onChoose(element);
            };
        }
    }

    chooseOpponent(opponents, onChoose) {
        this.open("opponent");
        this.opponents = opponents;
        for(const opponent of opponents) {
            const { clip } = opponent.portrait;
            clip.child("highlight_frame").visible = true;
            clip.child("highlight_frame.btn1").onRelease = () => onChoose(opponent);
            clip.onRelease = () => onChoose(opponent);
        }
    }

    chooseCard(cards, onChoose) {
        this.open("card");
        this.game.hand.clips.forEach((clip, slot) => {
            const button = this.clip.child(`btn${slot}`);
            const card = cards.find((playable) => playable.id === slot);
            button.visible = card != null;
            button.onRelease = () => onChoose(card);
        });
    }

    showEveryoneLeft(onClose) {
        this.open("allquit");
        this.clip.child("title_txt").setText(getLocaleText("text_abort_game"));
        setButtonText(this.clip.child("btn_ok_txt"), "ui_btn_ok");
        this.clip.child("btn_ok").onRelease = onClose;
        this.clip.child("blocker_btn").useHandCursor = false;
    }
}

export class FireEnding {
    constructor(game) {
        this.game = game;
        this.scene = game.scene;
        this.award = game.movie.child("award_mc");
        this.award.visible = false;
    }

    showOnly(names) {
        for(const clip of this.game.movie.children) {
            clip.visible = names.includes(clip.name);
        }
    }

    clearGame() {
        this.game.stop();
        this.showOnly(["bkg_topArt", "board_mc", "bkg_frontArt", "status_mc", "choose_popup"]);
        stopMusic(this.scene);
    }

    showEveryoneLeft() {
        this.clearGame();
        this.game.popup.showEveryoneLeft(() => this.scene.closeGame());
    }

    showPlace(place, earnedRank) {
        this.clearGame();
        playSound(this.scene, "win");
        this.game.popup.open("gameover");

        const scroll = this.game.popup.clip.child("scroll_mc");
        const page = scroll.child("clips_mc");
        scroll.child("blocker_btn").useHandCursor = false;
        page.setMask(scroll.child("scrollMask_mc"));
        page.gotoAndStop(place);
        this.fillPage(page, place);

        scroll.child("starAnim_mc").gotoAndStop(place);
        const placeEnding = scroll.child("starAnim_mc.star_mc.superScript_mc");
        placeEnding.visible = false;
        setPlaceText(placeEnding.child("text_txt"), place);
        page.child("btn_ok").onRelease = () => this.leavePlace(earnedRank);
    }

    fillPage(page, place) {
        const lostToSensei = place === 2 && this.game.players.some((player) => player.sensei);
        const textId = lostToSensei ? "_lose_to_sensei" : place;
        page.child("title_txt").setText(getLocaleText(`ui_dialog_title${textId}`));
        page.child("message_txt").setText(getLocaleText(`ui_dialog_haiku${textId}`));
        setButtonText(page.child("btn_ok_txt"), "ui_btn_ok");
    }

    leavePlace(earnedRank) {
        if(earnedRank == null) {
            this.scene.closeGame();
            return;
        }

        this.game.popup.close();
        this.showOnly(["award_mc"]);
        this.award.gotoAndPlay(1);
        this.game.playThrough(this.award);
        this.game.next(() => this.showAward(earnedRank));
    }

    showAward(rank) {
        const items = this.award.child("sensei_art.items_mc");
        items.gotoAndStop(`rank${rank}`);
        if(rank < FIRE_NINJA_RANK) {
            this.showSpeeches([getLocaleText(`text_award${rank}`)]);
            return;
        }

        for(const gem of ["fire", "water", "snow"]) {
            items.child(`item_art.amulet_art.gem_${gem}`).gotoAndStop("empty");
        }

        this.showSpeeches([
            getLocaleText("text_award5_part1"),
            getLocaleText("text_award5_part2"),
            getLocaleText("text_award5_part3").replace("%0", this.game.localPlayer.name)
        ]);
    }

    showSpeeches([speech, ...nextSpeeches]) {
        const isLast = nextSpeeches.length === 0;
        this.award.child("sensei_art.speech.message").setText(speech);
        setButtonText(this.award.child("btn_ok_txt"), isLast ? "ui_btn_ok" : "ui_btn_next");
        this.award.child("btn_ok").onRelease = () => {
            if(isLast) {
                this.scene.closeGame();
                return;
            }

            this.showSpeeches(nextSpeeches);
        };
    }
}
