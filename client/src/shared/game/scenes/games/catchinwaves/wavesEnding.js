import { getClip } from "../timeline/player/missingClip.js";
import { earnStamp, STAMPS } from "./wavesStamps.js";
import { clearWorld } from "./wavesWorld.js";

const PODIUM = [
    { scoreAbove: 9, prize: 500, screen: "endcompetitionfirst" },
    { scoreAbove: 7, prize: 300, screen: "endcompetitionsecond" },
    { scoreAbove: 5, prize: 100, screen: "endcompetitionthird" }
];

function endFreestyle(game) {
    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.prizeBonusCount = 0;
    game.coinsCountEarned = Math.round(Number(game.stylePointsCount) / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    game.root.gotoAndStop("endnormal");
}

function endSurvival(game) {
    game.prizeBonusCount = Math.round(game.distanceTravelled / 100);
    game.prizeBonusCount *= 200;
    game.prizeBonusCount = Math.round(game.prizeBonusCount / 10);
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
    if(game.wave4Complete == true) {
        game.coinsCountTotal += 500;
        earnStamp(game, STAMPS.survivor);
        game.root.gotoAndStop("endsurvivalgood");
    }

    if(game.wave4Complete != true) {
        game.root.gotoAndStop("endsurvivalbad");
    }

    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("showendscreen");
    }
}

function awardPlace(game, place) {
    game.prizeBonusCount = place.prize;
    if(place === PODIUM[0]) {
        earnStamp(game, STAMPS.firstPlace);
    }

    game.root.gotoAndStop(place.screen);
    showEndPuffle(game);
    finishCompetitionCoins(game);
}

function endCompetition(game) {
    const averageScore = game.judgeScoreCount / 9;
    const place = PODIUM.find(({ scoreAbove }) => averageScore > scoreAbove);
    if(place != null) {
        awardPlace(game, place);
        return;
    }

    game.prizeBonusCount = 0;
    finishCompetitionCoins(game);
    if(game.hasPuffle == true) {
        getClip(game.root, "cutscenepuffle").gotoAndStop("show");
    }

    game.root.gotoAndStop("endnormal");
}

function showEndPuffle(game) {
    const endscreen = getClip(game.root, "endscreen");
    if(game.hasPuffle == true) {
        earnStamp(game, STAMPS.podiumPuffle);
        endscreen.gotoAndStop("haspuffle");

        return;
    }

    endscreen.gotoAndStop("nopuffle");
}

function finishCompetitionCoins(game) {
    game.coinsCountEarned = Math.round(game.stylePointsCount / 10);
    game.coinsCountTotal = game.coinsCountEarned + game.prizeBonusCount;
}

export function finishGame(scene) {
    const game = scene.gameState;
    clearWorld(game);
    const endings = { freestyle: endFreestyle, survival: endSurvival, competition: endCompetition };
    const ending = endings[game.playstyle];
    if(ending != null) {
        ending(game);
    }
}

export function showEndScreen(scene, scoreField = "stylePoints_tf") {
    const { root, stylePointsCount, coinsCountEarned, coinsCountTotal } = scene.gameState;
    getClip(root, scoreField).text = String(stylePointsCount);
    getClip(root, "coinsEarned_tf").text = String(coinsCountEarned);
    getClip(root, "coinsTotal_tf").text = String(coinsCountTotal);
}

export function showPrizeScreen(scene, scoreField) {
    const { root, prizeBonusCount } = scene.gameState;
    showEndScreen(scene, scoreField);
    getClip(root, "prizeBonus_tf").text = String(prizeBonusCount);
}
