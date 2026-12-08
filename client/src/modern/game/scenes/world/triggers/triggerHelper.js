export function isNewTriggerEntry(scene, name) {
    const lastStep = scene.triggerSteps[name];
    scene.triggerSteps[name] = scene.physicsSteps;

    const movementManager = scene.movementManager;
    const walk = movementManager?.getClientWalks() ?? 0;
    const entered = lastStep == null || scene.physicsSteps - lastStep > 1;
    const stoppedAgain = movementManager != null && !movementManager.isMoving(scene.client) && scene.triggerWalks[name] !== walk;
    if(!entered && !stoppedAgain) {
        return false;
    }

    scene.triggerWalks[name] = walk;

    return true;
}
