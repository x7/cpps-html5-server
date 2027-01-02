import Phaser from "phaser";
import { afterAnimation, bindButton, disableButton, launchDrill, playHubSound, showScreen, showTitle } from "./drillsHub.js";

const ROUND_COUNT = 3;

export function showChallengeStart(hub, rollsNew) {
    hub.mode = "challenge";
    const start = showScreen(hub, "ChallengeStartView", true);
    bindStartButtons(hub, start);
    if(rollsNew) {
        rollChallenge(hub);
    }
}

function bindStartButtons(hub, start) {
    start.child("buttonEngage").gotoAndStop("_up");
    start.child("buttonReset").gotoAndStop("_up");
    start.child("resetClip").gotoAndStop("_normal");
    bindButton(hub, start.child("buttonReset"), () => rollChallenge(hub));
    bindButton(hub, start.child("buttonEngage"), () => {
        hub.challenge.round = 0;
        showProgress(hub);
    });
}

function rollChallenge(hub) {
    const start = hub.screens.ChallengeStartView;
    hub.challenge = null;
    disableButton(start.child("buttonEngage"));
    disableButton(start.child("buttonReset"));
    hub.frame.child("backButton").visible = false;

    start.child("medalCount").visible = false;
    for(let round = 0; round < ROUND_COUNT; round++) {
        start.child(`gameSlot${round}`).gotoAndPlay("numberAnim");
    }

    playHubSound(hub, "challenge_scroll");
    hub.scene.sendRoll();
}

export function revealChallenge(hub, drills, medals) {
    const progress = hub.screens.ChallengeProgressView;
    hub.challenge = { drills: drills, medals: medals, round: 0, icons: [] };
    hub.screens.ChallengeStartView.child("medalCount.countClip.countText").setText(String(medals));
    for(let round = 0; round < ROUND_COUNT; round++) {
        hub.challenge.icons.push(placeIcon(progress.child(`endgameAnim${round + 1}`), drills[round]));
    }

    revealSlot(hub, 0);
}

function placeIcon(holder, drill) {
    holder.child("drillIcon")?.remove();
    const icon = holder.attach(drill, "drillIcon", 0);
    icon.child("gameIcon").gotoAndStop("_up");

    return icon;
}

function revealSlot(hub, round) {
    const start = hub.screens.ChallengeStartView;
    const slot = start.child(`gameSlot${round}`);
    if(slot == null) {
        revealMedals(hub);
        return;
    }

    slot.gotoAndPlay("cycleAnim");
    afterAnimation(hub, slot, () => {
        placeIcon(slot.child("gameIcon.gameIconHolder"), hub.challenge.drills[round]);
        revealSlot(hub, round + 1);
    });
}

function revealMedals(hub) {
    const start = hub.screens.ChallengeStartView;
    const medalCount = start.child("medalCount");
    medalCount.visible = true;
    medalCount.gotoAndPlay("anim");
    playHubSound(hub, "challenge_medal");
    afterAnimation(hub, medalCount, () => {
        bindStartButtons(hub, start);
        hub.frame.child("backButton").visible = true;
    });
}

function showProgress(hub) {
    const round = hub.challenge.round;
    const icons = hub.challenge.icons;
    const progress = showScreen(hub, "ChallengeProgressView", false);
    for(let i = 0; i < icons.length; i++) {
        icons[i].child("gameIcon").gotoAndStop(i === round ? "_over" : "_up");
    }

    if(round === 0) {
        resetProgress(progress);
        startCountdown(hub);

        return;
    }

    const checkmark = progress.child(`checkmark${round}`);
    const isLast = round === ROUND_COUNT;
    progress.child("progressBarAnim").gotoAndPlay(isLast ? "completeAll" : `startGame${round + 1}`);
    progress.child(`endgameAnim${round}`).gotoAndPlay(2);
    checkmark.gotoAndPlay(1);
    afterAnimation(hub, checkmark, () => {
        hub.scene.sendDrillWon(hub.challenge.drills[round - 1], hub.challenge.moves);
        if(isLast) {
            showChallengeWon(hub);
            return;
        }

        startCountdown(hub);
    });
}

function resetProgress(progress) {
    progress.child("countdownAnim").gotoAndStop(1);
    progress.child("progressBarAnim").gotoAndStop(1);
    for(let round = 1; round <= ROUND_COUNT; round++) {
        progress.child(`endgameAnim${round}`).gotoAndStop(2);
        progress.child(`checkmark${round}`).gotoAndStop(1);
    }
}

function startCountdown(hub) {
    const challenge = hub.challenge;
    challenge.isCountedDown = false;
    challenge.puzzle = null;
    challenge.attempt = Phaser.Math.Between(1, 1000000);
    hub.scene.sendDrillStart(challenge.drills[challenge.round], challenge.attempt);

    const countdown = hub.screens.ChallengeProgressView.child("countdownAnim");
    countdown.gotoAndPlay(1);
    playHubSound(hub, "countdown", { loops: 3 });
    afterAnimation(hub, countdown, () => {
        countdown.gotoAndStop(1);
        challenge.isCountedDown = true;
        hub.loading.visible = true;
        startRound(hub);
    });
}

export function receivePuzzle(hub, puzzle, attempt) {
    if(hub.challenge == null || hub.challenge.attempt !== attempt) {
        return;
    }

    hub.challenge.puzzle = puzzle;
    startRound(hub);
}

function startRound(hub) {
    const { drills, round, puzzle, isCountedDown } = hub.challenge;
    if(puzzle != null && isCountedDown) {
        launchDrill(hub, drills[round], puzzle);
    }
}

export function finishDrill(hub, won, moves) {
    if(!won) {
        showChallengeLost(hub);
        return;
    }

    hub.challenge.moves = moves;
    hub.challenge.round++;
    showProgress(hub);
}

function showChallengeWon(hub) {
    const medals = hub.challenge.medals;
    const end = showScreen(hub, "ChallengeGameEndView", false);
    end.gotoAndStop("success");
    playHubSound(hub, "challenge_success");
    playHubSound(hub, "challenge_medal");

    const earned = end.child("challengeGameEndMedalCount.challengeEarnedMedalsAnim");
    earned.child("medal_count_text").setText(String(medals));
    earned.child("medalText").setText(medals === 1 ? "Medal" : "Medals");
    end.child("spendMedalsBg").gotoAndPlay(1);
    end.child("successTextAnim").gotoAndPlay(1);
    end.child("challengeGameEndMedalCount").gotoAndPlay(1);

    bindButton(hub, end.child("buttonMenu"), () => hub.scene.leaveGame());
    bindButton(hub, end.child("buttonReplay"), () => showChallengeStart(hub, true));
}

function showChallengeLost(hub) {
    const end = showScreen(hub, "ChallengeGameEndView", false);
    end.gotoAndStop("fail");
    end.child("failAnim").gotoAndPlay(1);
    end.child("failTextAnim").gotoAndPlay(1);
    bindButton(hub, end.child("buttonMenu"), () => showTitle(hub));
    bindButton(hub, end.child("buttonReplay"), () => showChallengeStart(hub, false));
}

export function hideChallengeScreens(hub) {
    hub.animationWaits.clear();
    hub.challenge = null;
}
