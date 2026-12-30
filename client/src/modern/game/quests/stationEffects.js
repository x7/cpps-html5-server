export function playEffect(effect, onComplete) {
    if(effect.idle != null) {
        effect.idle.visible = false;
    }

    effect.sprite.visible = true;
    effect.sprite.play(effect.key);
    if(onComplete != null) {
        effect.sprite.once(`animationcomplete-${effect.key}`, onComplete);
    }
}

export function stopEffect(effect) {
    if(!effect.sprite.active) {
        return;
    }

    effect.sprite.off(`animationcomplete-${effect.key}`);
    effect.sprite.stop();
    effect.sprite.visible = false;
    if(effect.idle != null) {
        effect.idle.visible = true;
    }
}
