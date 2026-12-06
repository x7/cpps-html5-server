import hints from "../gamedata/world/hints.json";

export function addHint(scene, button, key, x, y) {
    button.on("pointerover", () => {
        showHint(scene, key, x, y);
    });

    button.on("pointerout", () => {
        closeHint(scene);
    });
}

export function showHint(scene, key, x, y) {
    const hint = getHint(scene);
    if(hint.key === key && hint.box.visible) {
        return;
    }

    closeHint(scene);

    const frameTime = 1000 / 24;
    const minWidth = 176;
    const height = 44;
    const right = 1520;

    hint.key = key;
    hint.label.text = hints[key] ?? key;

    const width = Math.max(hint.label.width + 32, minWidth);
    const centerX = Math.min(x, right - width / 2);
    hint.box.setPosition(centerX, y + 2);
    hint.label.setPosition(centerX, y + 2);
    hint.box.setSize(132, 32);

    const grow = { width: 132, height: 32 };
    hint.tween = scene.tweens.add({
        targets: grow,
        width: width,
        height: height,
        delay: frameTime * 3,
        duration: frameTime * 4,
        ease: "Quad.easeOut",
        onStart: () => {
            hint.box.visible = true;
        },
        onUpdate: () => {
            hint.box.setSize(grow.width, grow.height);
        },
        onComplete: () => {
            hint.label.visible = true;
        }
    });
}

export function closeHint(scene) {
    const hint = scene.hint;
    if(hint == null || !hint.box.active) {
        return;
    }

    hint.tween?.remove();
    hint.key = null;
    hint.box.visible = false;
    hint.label.visible = false;
}

function getHint(scene) {
    if(scene.hint != null && scene.hint.box.active) {
        return scene.hint;
    }

    const box = scene.add.nineslice(0, 0, "hint", null, 176, 44, 8, 8, 8, 8);
    box.visible = false;
    box.setDepth(2000000);

    const label = scene.add.text(0, 0, "", {
        fontFamily: "cpBurbankSmall",
        fontSize: "24px",
        color: "#000000"
    });
    label.setOrigin(0.5, 0.5);
    label.visible = false;
    label.setDepth(2000001);

    scene.hint = { key: null, box: box, label: label, tween: null };

    return scene.hint;
}
