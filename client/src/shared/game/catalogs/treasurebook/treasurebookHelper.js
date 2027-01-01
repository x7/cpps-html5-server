import { showCodePage } from "./treasurebookCode.js";

const TOYS_WARNING = "To look at toys, you will be logged out of the game.\nDo you want to continue?";
const CODE_WARNING = "To unlock your toy code, you will be logged out of the game.\nDo you want to continue?";

export function showPage(scene, page) {
    if(page < 0 || page > scene.spreads.length) {
        return;
    }

    const isOpen = page > 0;
    scene.page = page;

    for(const coverObject of scene.coverObjects) {
        coverObject.visible = !isOpen;
    }

    for(const bookObject of scene.bookObjects) {
        bookObject.visible = isOpen;
    }

    for(const button of scene.headerButtons) {
        button.visible = page > 1;
    }

    for(let i = 0; i < scene.spreads.length; i++) {
        scene.spreads[i].visible = i === page - 1;
    }

    scene.nextZone.visible = isOpen && page < scene.spreads.length;
    if(scene.book != null) {
        showCodePage(scene, page);
    }
}

export function addHeaderButton(button, onClick) {
    button.setAlpha(0.001);
    button.setInteractive({ useHandCursor: true });

    button.on("pointerover", () => {
        button.setAlpha(1);
    });

    button.on("pointerout", () => {
        button.setAlpha(0.001);
    });

    button.on("pointerup", onClick);
}

export function viewToys(scene) {
    scene.askQuestion(TOYS_WARNING, () => window.location.reload());
}

export function unlockCode(scene) {
    scene.askQuestion(CODE_WARNING, () => scene.logOutToRedeem());
}
