import levels from "../../../gamedata/games/systemdefender/levels.json";
import { loadGroups, playMusic, playSound, releaseGroups, startMovie, stopMusic } from "../movie/movieGameHelper.js";
import { hitCpu, moveEnemies } from "./defenderEnemies.js";
import { createHud, hideMenu, updateRadar } from "./defenderHud.js";
import { bindButton, showEndScreen, showStartScreen } from "./defenderMenus.js";
import { startStory, updateStory } from "./defenderStory.js";
import { findBuildSpots, fireTowers, moveHeldTower, removeTowers } from "./defenderTowers.js";
import { moveHeldUpgrades, removeUpgrades } from "./defenderUpgrades.js";

export function createGame(scene, parent) {
    const movie = startMovie(scene, parent, {
        playSound: (name) => {
            playSound(scene, name);
        }
    });
    const game = { scene: scene, root: movie.root, playing: false, killed: 0 };
    showStartScreen(game);

    return game;
}

export function loadLevel(game, levelName) {
    loadGroups(game.scene, [levels[levelName].board, "end"]);
}

export function startLevel(game, levelName) {
    const level = levels[levelName];
    const engine = game.root.attach("virusDefenseEngine", "engine", game.root.nextLayer);
    Object.assign(game, {
        level: level,
        levelName: levelName,
        engine: engine,
        board: engine.child("background").attach(level.board, "board", 0),
        time: 0,
        energy: 200,
        killed: 0,
        towersBuilt: 0,
        cpuHits: 0,
        towers: [],
        enemies: [],
        upgrades: [],
        heldTower: null,
        buildSpots: findBuildSpots(level.buildSpots),
        playing: true
    });
    releaseGroups(game.scene, ["common", "game", "end", level.board]);

    createHud(game);
    addCloseButton(game);
    playMusic(game.scene, "music");
    startStory(game);
}

function addCloseButton(game) {
    const button = game.root.attach("close_btn", "closeButton", game.root.nextLayer);
    button.setPosition(745 - button.width, 12);
    bindButton(button, () => leaveGame(game));
}

export function updateGame(game) {
    if(!game.playing) {
        return;
    }

    game.time += 1000 / game.scene.ui.frameRate;
    moveHeldTower(game);
    moveHeldUpgrades(game);
    updateStory(game);
    if(game.playing) {
        updateBattle(game);
    }
}

function updateBattle(game) {
    updateRadar(game);
    hitCpu(game);
    if(game.playing) {
        moveEnemies(game);
        fireTowers(game);
    }
}

// TODO: I need to add stamps will do it soon 
export function endLevel(game, won) {
    game.playing = false;
    for(const enemy of game.enemies) {
        enemy.clip.remove();
    }

    removeTowers(game);
    removeUpgrades(game);
    hideMenu(game);
    stopMusic(game.scene);
    
    if(won) {
        playSound(game.scene, "gameWin");
    }

    showEndScreen(game, won);
}

export function leaveGame(game) {
    game.playing = false;
    game.scene.sendGameOver(game.killed);
    game.scene.closeGame();
}
