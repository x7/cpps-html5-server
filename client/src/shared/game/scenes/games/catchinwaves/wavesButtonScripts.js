import { finishGame } from "./wavesEnding.js";
import { resetLevel } from "./wavesReset.js";

export const BUTTON_SCRIPTS = {
    continueAfterJudges: (owner, game) => {
        if(owner.parent?.vars.wave3Complete == true) {
            finishGame(game.scene);
            return;
        }

        owner.gotoAndStop("newjudges");
    },
    startCompetition: (owner, game) => {
        owner.gotoAndStop(game.hasPuffle == true ? "liftedpuffletrue" : "liftedpufflefalse");
        owner.play();
    },
    skipIntro: (owner) => owner.parent.gotoAndStop("gameplay"),
    skipCutscene: (owner, game) => resetLevel(game.scene),
    exit: (owner, game) => {
        game.quit = true;
        getCoins(game);
    },
    playLesson: (owner, game) => chooseMode(game, "freestyle", "beginner", true),
    playFreestyle: (owner, game) => chooseMode(game, "freestyle", "freestyle", false),
    playSurvival: (owner, game) => chooseMode(game, "survival", "survival", false),
    playCompetition: (owner, game) => chooseMode(game, "competition", "competition", false),
    howToPlay: (owner) => owner.gotoAndStop("howtoplay1"),
    closeHowToPlay: (owner) => {
        owner.gotoAndStop("main");
        owner.play();
    },
    nextPages: (owner) => owner.nextFrame(),
    previousPage: (owner) => owner.prevFrame(),
    collectCoins: (owner, game) => getCoins(game)
};

function chooseMode(game, playstyle, teaser, showsTips) {
    game.playstyle = playstyle;
    game.teaser = teaser;
    game.showsTips = showsTips;
    game.root.gotoAndPlay("drop");
}

function getCoins(game) {
    game.scene.sendGameOver(game.coinsCountTotal ?? 0);
}
