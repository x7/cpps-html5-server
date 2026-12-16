const DOWN_LEFT = { x: -1, y: 1 };
const DOWN_RIGHT = { x: 1, y: 1 };
const UP_LEFT = { x: -1, y: -1 };
const UP_RIGHT = { x: 1, y: -1 };

const BACKFLIP_CIRCLE = [DOWN_LEFT, DOWN_RIGHT, UP_RIGHT, UP_LEFT];
const FRONTFLIP_CIRCLE = [DOWN_RIGHT, DOWN_LEFT, UP_LEFT, UP_RIGHT];

function gestureStep(game, state, steps, direction) {
    const stage = game[state.test];
    const corner = steps[stage - 2];
    const movedX = corner.x < 0 ? game.mouseX < game[state.x] - 1 : game.mouseX > game[state.x] + 1;
    const movedY = corner.y < 0 ? game.mouseY < game[state.y] - 1 : game.mouseY > game[state.y] + 1;
    if(!(movedX && movedY)) {
        if(stage == 2) {
            game[state.test] = 1;
        }

        return;
    }

    game[state.x] = game.mouseX;
    game[state.y] = game.mouseY;
    if(stage < 5) {
        game[state.test] = stage + 1;
        game.flipSpeed += direction * state.step(game);

        return;
    }

    game[state.test] = 2;
    game.flipSpeed += direction * 4;
    game[state.other] = 0;
}

function detectGesture(game, state, steps, direction) {
    const stage = game[state.test];
    if(stage == 1 && game.falling == false && game.grinding == false && game.didGrind == false) {
        game[state.x] = game.mouseX;
        game[state.y] = game.mouseY;
        game[state.test] = 2;

        return;
    }

    if(stage >= 2 && stage <= 5) {
        gestureStep(game, state, steps, direction);
    }
}

export function detectBackflip(game) {
    const mouseCircle = {
        test: "backflipTest",
        other: "frontflipTest",
        x: "recordmouseX",
        y: "recordmouseY",
        step: () => 2
    };
    detectGesture(game, mouseCircle, BACKFLIP_CIRCLE, -1);
}

export function detectFrontflip(game) {
    const mouseCircle = {
        test: "frontflipTest",
        other: "backflipTest",
        x: "recordmouseXF",
        y: "recordmouseYF",
        step: ({ boardupgrade }) => 2 + boardupgrade * 2
    };
    detectGesture(game, mouseCircle, FRONTFLIP_CIRCLE, 1);
}
