import uiData from "../../../gamedata/games/beancounters/ui.json";
import { startGame } from "./beancountersLevels.js";

const { text: gameText } = uiData;

export function showGroups(scene, groups) {
    const allGroups = [scene.titleGroup, scene.normGroup, scene.normInstGroup, scene.advGroup, scene.advInstGroup, scene.gameGroup];
    for(const group of allGroups) {
        group.visible = groups.includes(group);
    }
}

export function showMenu(scene, menu) {
    const menus = {
        title: scene.normGroup,
        instructions: scene.normInstGroup,
        advanced: scene.advGroup,
        advancedInstructions: scene.advInstGroup
    };

    showGroups(scene, [scene.titleGroup, menus[menu]]);
}

export function showAdvPage(scene, difficulty, page) {
    scene.difficulty = difficulty;
    scene.advPage = page;
    showMenu(scene, "advancedInstructions");
    scene.advPages.forEach((advPage, index) => {
        advPage.visible = index === page;
    });

    scene.advNextLabel.setText(page === 0 ? gameText.next : gameText.start);
}

export function nextAdvPage(scene) {
    if(scene.advPage === 0) {
        showAdvPage(scene, scene.difficulty, scene.difficulty);
        return;
    }

    startGame(scene, 2, scene.difficulty);
}

export function backAdvPage(scene) {
    if(scene.advPage === 0) {
        showMenu(scene, "advanced");
        return;
    }

    showAdvPage(scene, scene.difficulty, 0);
}
