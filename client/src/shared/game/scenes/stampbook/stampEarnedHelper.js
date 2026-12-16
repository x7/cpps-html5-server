const CATEGORY_BADGES = {
    5: "events",
    7: "activities",
    8: "games"
};

const SHOWN_Y = 10;
const HIDDEN_Y = -150;
const SOUND_DELAY = 420;
const TIME_ON_SCREEN = 1540;

const queue = [];

export function queueStampEarned(scene, stamp) {
    queue.push({ stamp, shown: false });
    playNextStamp(scene);
}

export function playNextStamp(scene) {
    if(!scene?.stampEarned || scene.stampEarnedPlaying || queue.length === 0) {
        return;
    }

    const next = queue.shift();
    const { root, panel, icon, text } = scene.stampEarned;
    const badge = CATEGORY_BADGES[next.stamp.category] ?? "activities";

    icon.setFrame(`stampearned/${badge}/${Math.max(next.stamp.rank, 1)}`);
    text.setText(next.stamp.name);
    root.visible = true;
    scene.stampEarnedPlaying = true;

    scene.stampEarnedStop = () => {
        queue.unshift(next);
        scene.stampEarnedPlaying = false;
    };
    scene.events.once("shutdown", scene.stampEarnedStop);

    if(next.shown) {
        panel.y = SHOWN_Y;
        slideOut(scene);
        return;
    }

    panel.y = HIDDEN_Y;
    scene.time.delayedCall(SOUND_DELAY, () => {
        playStampSound(scene);
    });

    scene.tweens.add({
        targets: panel,
        y: SHOWN_Y,
        delay: 250,
        duration: 290,
        ease: "Quad.Out",
        onComplete: () => {
            next.shown = true;
            slideOut(scene);
        }
    });
}

function slideOut(scene) {
    scene.tweens.add({
        targets: scene.stampEarned.panel,
        y: HIDDEN_Y,
        delay: TIME_ON_SCREEN,
        duration: 210,
        ease: "Quad.In",
        completeDelay: 210,
        onComplete: () => {
            finishStamp(scene);
        }
    });
}

function finishStamp(scene) {
    scene.stampEarned.root.visible = false;
    scene.stampEarnedPlaying = false;
    scene.events.off("shutdown", scene.stampEarnedStop);
    playNextStamp(scene);
}

function playStampSound(scene) {
    if(scene.audioManager) {
        scene.audioManager.play("stampearned_sound");
        return;
    }

    scene.sound.play("stampearned_sound");
}
