// what the player did in the game, the server plays it again to work out the score
let moves = [];
let heldSteps = null;

export function clearMoves() {
    moves = [];
    heldSteps = null;
}

export function recordStep(input) {
    if(heldSteps != null && String(heldSteps[1]) === String(input)) {
        heldSteps[0]++;
        return;
    }

    heldSteps = [1, input];
    moves.push(heldSteps);
}

export function recordEvent(name, ...details) {
    heldSteps = null;
    moves.push([name, ...details]);
}

export function takeMoves() {
    const taken = moves;
    clearMoves();

    return taken;
}
