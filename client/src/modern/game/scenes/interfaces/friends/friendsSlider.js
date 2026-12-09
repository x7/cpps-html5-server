import Phaser from "phaser";

export function createSlider(scene, onChange) {
    const slider = scene.add.container(0, 0);
    slider.value = 0;
    slider.hiddenHeight = 0;
    slider.stepAmount = 0;
    slider.handleHeight = 44;
    slider.handleRange = 1;
    slider.onChange = onChange;

    slider.track = scene.add.image(0, 21, "friends", "friends/sliderTrack");
    slider.track.setOrigin(0, 0);

    slider.up = scene.add.image(0, 0, "friends", "friends/sliderUp");
    slider.up.setOrigin(0, 0);

    slider.down = scene.add.image(0, 0, "friends", "friends/sliderDown");
    slider.down.setOrigin(0, 0);

    slider.handle = scene.add.container(0, 25);

    slider.handleMiddle = scene.add.image(0, 8, "friends", "friends/handleMiddle");
    slider.handleMiddle.setOrigin(0, 0);

    const handleTop = scene.add.image(0, 0, "friends", "friends/handleTop");
    handleTop.setOrigin(0, 0);

    slider.handleBottom = scene.add.image(0, 0, "friends", "friends/handleBottom");
    slider.handleBottom.setOrigin(0, 0);

    slider.handleGrip = scene.add.image(0, 0, "friends", "friends/handleGrip");
    slider.handleGrip.setOrigin(0, 0);

    slider.handleZone = scene.add.zone(0, 0, 26, 44);
    slider.handleZone.setOrigin(0, 0);

    slider.handle.add([slider.handleMiddle, handleTop, slider.handleBottom, slider.handleGrip, slider.handleZone]);
    slider.add([slider.track, slider.up, slider.down, slider.handle]);

    addArrowButton(scene, slider, slider.up, -1);
    addArrowButton(scene, slider, slider.down, 1);

    slider.track.setInteractive({ useHandCursor: true });
    slider.track.on("pointerdown", (pointer) => {
        const point = slider.getLocalPoint(pointer.worldX, pointer.worldY);
        moveHandle(slider, point.y - slider.handleHeight / 2);
    });

    slider.handleZone.setInteractive({ draggable: true, useHandCursor: true });
    slider.handleZone.on("dragstart", (pointer) => {
        const point = slider.getLocalPoint(pointer.worldX, pointer.worldY);
        slider.grabOffset = point.y - slider.handle.y;
    });

    slider.handleZone.on("drag", (pointer) => {
        const point = slider.getLocalPoint(pointer.worldX, pointer.worldY);
        moveHandle(slider, point.y - slider.grabOffset);
    });

    return slider;
}

function addArrowButton(scene, slider, button, direction) {
    button.setInteractive({ useHandCursor: true });

    button.on("pointerdown", () => {
        stopHolding(slider);
        stepSlider(slider, direction);
        slider.holdTimer = scene.time.addEvent({
            delay: 100,
            loop: true,
            callback: () => {
                stepSlider(slider, direction);
            }
        });
    });

    button.on("pointerup", () => {
        stopHolding(slider);
    });

    button.on("pointerout", () => {
        stopHolding(slider);
    });
}

function stopHolding(slider) {
    if(slider.holdTimer == null) {
        return;
    }

    slider.holdTimer.remove();
    slider.holdTimer = null;
}

export function resizeSlider(slider, height, hiddenHeight, stepSize) {
    slider.hiddenHeight = hiddenHeight;
    slider.visible = hiddenHeight > 0;
    if(!slider.visible) {
        slider.value = 0;
        slider.stepAmount = 0;
        return;
    }

    slider.stepAmount = stepSize / hiddenHeight;

    const percentShown = Math.round(100 * height / (height + hiddenHeight));
    let handleHeight = Math.round((height - 50) * percentShown / 200) * 2;
    if(handleHeight < 44) {
        handleHeight = 44;
    }

    slider.handleHeight = handleHeight;
    slider.handleRange = Math.max(1, height - 50 - handleHeight);

    slider.track.setDisplaySize(26, height - 42);
    slider.down.y = height - 21;
    slider.handleMiddle.setDisplaySize(26, handleHeight - 16);
    slider.handleBottom.y = handleHeight - 8;
    slider.handleGrip.y = (handleHeight - 14) / 2;
    slider.handleZone.setSize(26, handleHeight);
    placeHandle(slider);
}

function placeHandle(slider) {
    slider.handle.y = 25 + Math.round(slider.handleRange * slider.value);
}

function moveHandle(slider, y) {
    setSliderValue(slider, (y - 25) / slider.handleRange);
}

export function stepSlider(slider, direction) {
    setSliderValue(slider, slider.value + direction * slider.stepAmount);
}

function setSliderValue(slider, value) {
    const clamped = Phaser.Math.Clamp(value, 0, 1);
    if(!slider.visible || clamped === slider.value) {
        return;
    }

    slider.value = clamped;
    placeHandle(slider);
    slider.onChange();
}

export function getScroll(slider) {
    return Math.round(slider.hiddenHeight * slider.value);
}
