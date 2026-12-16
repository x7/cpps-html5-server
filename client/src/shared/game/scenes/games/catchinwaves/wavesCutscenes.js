import { getClip } from "../timeline/player/missingClip.js";

function judgeTexts(game, cutscene, slots) {
    const seats = ["judgeone", "judgetwo", "judgethree"];
    seats.forEach((seat, position) => {
        const judge = game[slots[position]];
        getClip(cutscene, seat).gotoAndStop(judge);
        getClip(cutscene, `${seat}.judge.nameAndScore.scoreBoard`).text = String(game[`judgerating${judge}score`]);
    });
}

export function showWaveCutscene(game) {
    game.gameplay = false;
    getClip(game.root, "player").remove();
    const cutscene = game.root.attach("cutsceneendwave", "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
    game.waveOver = false;
    game.lives += 1;
    game.cutscenePlaced = true;
    getClip(cutscene, "stylePoints_tf").text = String(game.stylePointsCount);
    getClip(cutscene, "board").gotoAndStop(game.boardupgrade + 1);
    if(game.hasPuffle == false) {
        getClip(cutscene, "pufflejumpin").gotoAndStop("gone");
    }

    if(game.wave1Complete == true) {
        judgeTexts(game, cutscene, ["judge1", "judge2", "judge3"]);
    }
}

export function showResetCutscene(game) {
    game.cutscenePlaced = true;
    game.gameplay = false;
    getClip(game.root, "player").remove();
    const symbol = game.hasPuffle == true ? "cutsceneresetpuffletrue" : "cutsceneresetpufflefalse";
    const cutscene = game.root.attach(symbol, "cutscene", 105);
    cutscene.x = 380;
    cutscene.y = 240;
}
