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
let isOpen = false;

export function queueStampEarned(sceneManager, sceneKey, stamp) {
    queue.push(stamp);
    if(isOpen) {
        return;
    }

    isOpen = true;
    sceneManager.game.scene.start(sceneKey, { launchScene: true });
}

export function playNextStamp(scene) {
    if(queue.length === 0) {
        isOpen = false;
        scene.scene.stop();
        return;
    }

    const stamp = queue.shift();
    const { root, panel, icon, text } = scene.stampEarned;
    const badge = CATEGORY_BADGES[stamp.category] ?? "activities";

    icon.setFrame(`stampearned/${badge}/${Math.max(stamp.rank, 1)}`);
    text.setText(stamp.name);
    panel.y = HIDDEN_Y;
    root.visible = true;
    scene.sys.setVisible(true);
    scene.scene.bringToTop();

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
            scene.stampEarned.root.visible = false;
            playNextStamp(scene);
        }
    });
}

function playStampSound(scene) {
    if(scene.audioManager) {
        scene.audioManager.play("stampearned_sound");
        return;
    }

    scene.sound.play("stampearned_sound");
}
