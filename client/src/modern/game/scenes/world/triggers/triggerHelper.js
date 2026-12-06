export function isNewTriggerEntry(scene, name) {
    const lastStep = scene.triggerSteps[name];
    scene.triggerSteps[name] = scene.physicsSteps;

    return lastStep == null || scene.physicsSteps - lastStep > 1;
}
