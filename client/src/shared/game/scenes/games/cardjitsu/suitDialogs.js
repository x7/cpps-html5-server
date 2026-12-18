import { getLocaleText } from "../movie/moviePlayer.js";

const TEXT_LIFT = 3.5;
const BUTTON_TEXT_LIFT = 2.5;
const SUIT_NINJA_RANK = 5;

export function setPlaceText(clip, place) {
    clip.setText(getLocaleText(`ui_after_num${place}`));
}

export function raiseText(clip) {
    clip.offsetY = -TEXT_LIFT;
}

export function setButtonText(clip, textId) {
    clip.offsetY = -BUTTON_TEXT_LIFT;
    clip.setText(getLocaleText(textId));
}

export function getAwardSpeeches(rank, playerName) {
    if(rank < SUIT_NINJA_RANK) {
        return [getLocaleText(`text_award${rank}`)];
    }

    return [
        getLocaleText("text_award5_part1"),
        getLocaleText("text_award5_part2"),
        getLocaleText("text_award5_part3").replace("%0", playerName)
    ];
}

export function showSpeeches(dialog, message, [speech, ...nextSpeeches], onClose) {
    const isLast = nextSpeeches.length === 0;
    message.setText(speech);
    setButtonText(dialog.child("btn_ok_txt"), isLast ? "ui_btn_ok" : "ui_btn_next");
    dialog.child("btn_ok").onRelease = () => {
        if(isLast) {
            onClose();
            return;
        }

        showSpeeches(dialog, message, nextSpeeches, onClose);
    };
}
