export function tweenClip(scene, clip, seconds, props, onComplete) {
    if(clip == null) {
        return;
    }

    clip.tween?.stop();
    clip.tween = scene.tweens.add({
        targets: clip,
        ...props,
        duration: seconds * 1000,
        ease: "Quad.easeOut",
        onComplete: () => {
            clip.tween = null;
            onComplete?.();
        }
    });
}
