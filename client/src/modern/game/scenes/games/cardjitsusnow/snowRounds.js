import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { playFrames, pullBack, STAGE_HEIGHT, STAGE_WIDTH, tween } from "./snowHelper.js";

const TUSK_ROUND = 4;
const BAR_X = [325, 446, 597];
const BAR_WIDTHS = [75, 75, 250];
const ICON_X = [325, 446, 567, 788];
const SLICE_HEIGHT = 200;
const SLICE_X = -450;

// round titles

export async function showRound(scene, holder, { round, bonus, timeLeft }) {
    const view = holder.createEmpty("rounds", holder.nextLayer);
    view.setPosition(STAGE_WIDTH * 0.15, STAGE_HEIGHT * 0.15);
    const swipe = view.attach("swipe_anim", "swipe", 0);
    swipe.setPosition(514, 498);
    playSound(scene, "round_in");
    await playFrames(scene, swipe, "startAnimation", "startTitleAnimation");

    const content = view.createEmpty("content", 1);
    showTitle(scene, content, round, { bonus, timeLeft });
    await playFrames(scene, swipe, "startTitleAnimation", "endTitleAnimation");
    content.remove();
    playSound(scene, "round_out");
    await playFrames(scene, swipe, "endTitleAnimation", "endAnimation");
    view.remove();
}

async function showTitle(scene, content, round, goal) {
    const title = content.createEmpty("title", 1);
    const art = title.attach(`roundTitle${round}`, "art", 0);
    art.setPosition(-art.width / 2, -art.height / 2);
    const isTusk = round === TUSK_ROUND;
    title.setPosition(isTusk ? 700 : 525, isTusk ? 400 : 225);
    title.setScale(0.01);
    await tween(scene, title, 125, { scaleX: 1.15, scaleY: 1.15 });
    await tween(scene, title, 168, { scaleX: 1, scaleY: 1 });
    if(content.removed) {
        return;
    }

    if(isTusk) {
        content.attach("tusk_epic", "tusk", 2).setPosition(275, 325);
        return;
    }

    showBars(scene, content, round);
    showGoal(content, goal);
}

function showBars(scene, content, round) {
    BAR_X.forEach((x, index) => {
        const bar = content.attach("rounds_bar", `bar${index}`, 2 + index);
        bar.setPosition(x, 460);
        bar.width = BAR_WIDTHS[index];
        if(index >= round) {
            bar.setColorTransform([0.49, 0.49, 0.49, 1, 23, 9, 5, 0]);
        }
    });

    ["icon_1_ALL", "icon_2_ALL", "icon_3_ALL", "icon_bonus_ALL"].forEach((name, index) => {
        const icon = content.attach(name, name, 5 + index);
        icon.setPosition(ICON_X[index], 450);
        icon.gotoAndStop("disabled");
        if(index <= round) {
            playFrames(scene, icon, "disabled", "enabled");
        }
    });

    const lock = content.attach("lock_icon", "lock", 9);
    lock.setPosition(638, 440);
    lock.setScale(1.51);
}

function showGoal(content, { bonus, timeLeft }) {
    const goals = {
        no_ko: ["No Ninjas Down", "Unlock if no ninjas fall to enemy\nattack."],
        full_health: ["Full Health", "Unlock when all ninjas finish with\nfull health!"],
        under_time: ["", "Unlock when you beat the clock!"]
    };
    const [title, description] = goals[bonus];
    const seconds = Math.floor(timeLeft / 1000);
    const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    const goal = content.attach("criteria", "goal", 0);
    goal.setPosition(608, 525);
    goal.child("container.subtitle_field").setText(title);
    goal.child("container.description_field").setText(description);
    goal.child("container.timer_field").setText(bonus === "under_time" ? time : "");
}

// power card combos

export async function showCombo(scene, holder, elements) {
    const view = holder.createEmpty("combo", holder.nextLayer);
    view.setPosition(STAGE_WIDTH / 2, STAGE_HEIGHT / 2);
    playSound(scene, "combo_in");

    const slices = [];
    const names = ["snow", "water", "fire"].filter((element) => elements.includes(element));
    for(const name of names) {
        const slice = view.attach(`${name[0].toUpperCase()}${name.slice(1)}Slice`, name, slices.length + 1);
        slice.setPosition(SLICE_X, SLICE_HEIGHT * (slices.length - names.length / 2));
        slices.push(slice);
        await playFrames(scene, slice, "startAnimation", "sheen");
    }

    if(elements.includes("sensei")) {
        slices.push(await showSenseiSlice(scene, view, slices));
    }

    await Promise.all(slices.map((slice) => playWhole(scene, slice.child("slash"))));

    const title = view.attach("SlashCombo", "title", slices.length + 1);
    title.setPosition(40, 0);
    await playFrames(scene, title, "startAnimation", "transitionOut");
    await playWhole(scene, title.child("slash"));
    playSound(scene, "combo_out");
    playFrames(scene, title, "transitionOut", "endAnimation").then(() => title.remove());
    await Promise.all(slices.map((slice) => playFrames(scene, slice, "sheen", "endAnimation")));
    view.remove();
}

async function showSenseiSlice(scene, view, slices) {
    const slice = view.attach("SenseiSlice", "sensei", 0);
    slice.setPosition(-25, 0);
    for(const other of slices) {
        tween(scene, other, 200, { x: -100 }, pullBack);
    }

    await playFrames(scene, slice, 1, "sheen");

    return slice;
}

function playWhole(scene, clip) {
    return clip == null ? null : playFrames(scene, clip, 1, clip.totalFrames);
}
