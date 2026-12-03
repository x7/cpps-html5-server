export function isNewTriggerEntry(scene, name) {
    if(scene.triggerTimes == null) {
        scene.triggerTimes = {};
    }

    const now = scene.time.now;
    const lastTime = scene.triggerTimes[name] ?? 0;
    scene.triggerTimes[name] = now;

    return now - lastTime > 200;
}
