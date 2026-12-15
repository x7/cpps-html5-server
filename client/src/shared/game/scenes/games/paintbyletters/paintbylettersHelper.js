const DEFAULT_HAND = 0;

export function createBookShell(scene) {
    return {
        myPlayer: { Colour: scene.getColor(), Hand: scene.getHandItem() ?? DEFAULT_HAND },
        showWindow: (name, result) => scene.sendGameOver(result.score),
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
