import { afterAnimation, bindButton, disableButton, launchDrill, playHubSound, showScreen, showTitle } from "./drillsHub.js";

const ROUNDS = [0, 1, 2];

export function showChallengeStart(hub, rollsNew) {
    hub.mode = "challenge";
    const start = showScreen(hub, "ChallengeStartView", { fullFrame: true });
    bindStartButtons(hub, start);
    if(rollsNew) {
        rollChallenge(hub);
    }
}

function bindStartButtons(hub, start) {
    for(const name of ["buttonEngage", "buttonReset"]) {
        start.child(name).gotoAndStop("_up");
    }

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
    for(const round of ROUNDS) {
        start.child(`gameSlot${round}`).gotoAndPlay("numberAnim");
    }

    playHubSound(hub, "challenge_scroll");
    hub.scene.sendRoll();
}

export function revealChallenge(hub, drills, medals) {
    const progress = hub.screens.ChallengeProgressView;
    hub.challenge = { drills: drills, medals: medals, round: 0, icons: [] };
    hub.screens.ChallengeStartView.child("medalCount.countClip.countText").setText(String(medals));
    hub.challenge.icons = ROUNDS.map((round) => placeIcon(progress.child(`endgameAnim${round + 1}`), drills[round]));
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
    const { round, icons } = hub.challenge;
    const progress = showScreen(hub, "ChallengeProgressView");
    icons.forEach((icon, index) => icon.child("gameIcon").gotoAndStop(index === round ? "_over" : "_up"));
    if(round === 0) {
        resetProgress(progress);
        startCountdown(hub);
        return;
    }

    const checkmark = progress.child(`checkmark${round}`);
    const isLast = round === ROUNDS.length;
    progress.child("progressBarAnim").gotoAndPlay(isLast ? "completeAll" : `startGame${round + 1}`);
    progress.child(`endgameAnim${round}`).gotoAndPlay(2);
    checkmark.gotoAndPlay(1);
    afterAnimation(hub, checkmark, () => {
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
    for(const round of ROUNDS) {
        progress.child(`endgameAnim${round + 1}`).gotoAndStop(2);
        progress.child(`checkmark${round + 1}`).gotoAndStop(1);
    }
}

function startCountdown(hub) {
    const countdown = hub.screens.ChallengeProgressView.child("countdownAnim");
    countdown.gotoAndPlay(1);
    playHubSound(hub, "countdown", { loops: 3 });
    afterAnimation(hub, countdown, () => {
        countdown.gotoAndStop(1);
        launchDrill(hub, hub.challenge.drills[hub.challenge.round]);
    });
}

export function finishDrill(hub, won) {
    if(!won) {
        showChallengeLost(hub);
        return;
    }

    hub.challenge.round++;
    showProgress(hub);
}

function showChallengeWon(hub) {
    const { medals } = hub.challenge;
    const end = showScreen(hub, "ChallengeGameEndView");
    end.gotoAndStop("success");
    playHubSound(hub, "challenge_success");
    playHubSound(hub, "challenge_medal");

    const earned = end.child("challengeGameEndMedalCount.challengeEarnedMedalsAnim");
    earned.child("medal_count_text").setText(String(medals));
    earned.child("medalText").setText(medals === 1 ? "Medal" : "Medals");
    for(const name of ["spendMedalsBg", "successTextAnim", "challengeGameEndMedalCount"]) {
        end.child(name).gotoAndPlay(1);
    }

    bindButton(hub, end.child("buttonMenu"), () => hub.scene.leaveGame());
    bindButton(hub, end.child("buttonReplay"), () => showChallengeStart(hub, true));
    hub.scene.sendComplete();
}

function showChallengeLost(hub) {
    const end = showScreen(hub, "ChallengeGameEndView");
    end.gotoAndStop("fail");
    end.child("failAnim").gotoAndPlay(1);
    end.child("failTextAnim").gotoAndPlay(1);
    bindButton(hub, end.child("buttonMenu"), () => showTitle(hub));
    bindButton(hub, end.child("buttonReplay"), () => showChallengeStart(hub, false));
}

export function hideChallengeScreens(hub) {
    hub.updates.clear();
    hub.challenge = null;
}
