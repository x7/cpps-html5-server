export function isKeyDown(game, code) {
    return game.keys[code] === true;
}

export function random(range) {
    return Math.floor(Math.random() * range);
}
