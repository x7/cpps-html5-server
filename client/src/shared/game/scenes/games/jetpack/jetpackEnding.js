const CRASH_ROOMS = {
    1: [
        { before: 5, room: "BeachScene" },
        { before: 15, room: "DocksScene" },
        { before: Infinity, room: "TownScene" }
    ],
    2: [
        { before: 5, room: "TownScene" },
        { before: 17, room: "SnowFortsScene" },
        { before: Infinity, room: "PlazaScene" }
    ],
    3: [
        { before: 3, room: "PlazaScene" },
        { before: 4, room: "ForestScene" },
        { before: 9, room: "CoveScene" },
        { before: 18, room: "IceBergScene" },
        { before: Infinity, room: "SkiHillScene" }
    ]
};

const FINISH_ROOMS = { 1: "TownScene", 2: "PlazaScene", 3: "SkiHillScene" };

export function showWindow(scene) {
    scene.sendGameOver(scene.gameState?.totalCoins ?? 0);
}

export function endGame(scene, midGame, room) {
    const state = scene.gameState;
    const total = state.totalCoins ?? 0;
    const coins = state.coins ?? 0;
    let mode = midGame;
    if(state.levelNum > 1 && mode < 1) {
        mode = 1;
    }

    const scores = [total + coins, coins];
    scene.sendGameOver(scores[mode] ?? total, room);
}

function getCrashRoom(state) {
    const crash = CRASH_ROOMS[state.levelNum]?.find(({ before }) => state.hazardTileX < before);

    return crash?.room ?? "MineScene";
}

export function crashOut(scene) {
    endGame(scene, 0, getCrashRoom(scene.gameState));
}

export function finishFlight(scene) {
    endGame(scene, 2, FINISH_ROOMS[scene.gameState.levelNum] ?? "MineScene");
}
