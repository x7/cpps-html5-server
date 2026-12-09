const BADGES = { 5: "events", 7: "activities", 8: "games" };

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
    const badge = BADGES[next.stamp.category] ?? "activities";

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
        panel.y = 10;
        slideOut(scene);
        return;
    }

    panel.y = -150;
    scene.time.delayedCall(420, () => {
        playStampSound(scene);
    });

    scene.tweens.add({
        targets: panel,
        y: 10,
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
        y: -150,
        delay: 1540,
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
