import { trackEarned } from "../../../minigames/gameTracker.js";

export function createBookShell(scene) {
    return {
        myPlayer: { Colour: scene.getColor(), Hand: scene.getHandItem() ?? 0 },
        showWindow: (name, result) => {
            trackEarned("book", result.score);
            scene.sendGameOver(result.score);
        },
        hideLoading: () => {},
        startGameMusic: () => {}
    };
}

export function createBookGlobals(shell) {
    return {
        _global: { getCurrentShell: () => shell },
        Security: { doSecurityCheck: () => {} },
        com: { clubpenguin: { util: { StringUtils: { capitalizeFirstLetter: capitalize } } } }
    };
}

function capitalize(text) {
    return text.substr(0, 1).toUpperCase() + text.substr(1);
}
