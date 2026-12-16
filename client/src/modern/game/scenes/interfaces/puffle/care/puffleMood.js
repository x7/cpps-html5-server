const LOW_STAT = 20;

export function getPuffleLook(puffle) {
    return { ...getFace(puffle), body: getBody(puffle), hair: puffle.clean === 0 ? "dirty" : "neutral" };
}

function getFace(puffle) {
    const average = Math.ceil((puffle.food + puffle.play + puffle.rest) / 3);
    if(average >= 80) {
        return { eyes: "neutral", mouth: "happy" };
    }

    if(average >= 50) {
        return { eyes: "neutral", mouth: "neutral" };
    }

    const mood = average >= 10 ? "sad" : "angry";

    return { eyes: isTired(puffle) ? "sleepy" : mood, mouth: mood };
}

function getBody(puffle) {
    if(isHungry(puffle)) {
        return "hungry";
    }

    return puffle.clean === 0 ? "dirty" : "neutral";
}

export function isHungry(puffle) {
    return puffle.food <= LOW_STAT;
}

export function isTired(puffle) {
    return puffle.rest <= LOW_STAT;
}
