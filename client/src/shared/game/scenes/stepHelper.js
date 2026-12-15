const STEP_TIME = 1000 / 24;

export function playSteps(scene, owner, from, to, apply) {
    owner.stepTimer?.remove();
    let step = from;
    apply(step);
    if(to <= from) {
        return;
    }

    owner.stepTimer = scene.time.addEvent({
        delay: STEP_TIME,
        repeat: to - from - 1,
        callback: () => {
            step++;
            apply(step);
        }
    });
}
