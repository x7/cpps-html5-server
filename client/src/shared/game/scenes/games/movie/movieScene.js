import { MovieGameScene } from "./movieGameScene.js";
import { sendInput, startScriptedMovie, typeKey, updatePages } from "./movieSceneHelper.js";

// plays movies that run on their own scripts, page by page

export class MovieScene extends MovieGameScene {
    setMovie(settings) {
        super.setMovie({ ...settings, options: { masks: "groups", keepFieldText: true, ...settings.options } });
    }

    createShell() {
        return {};
    }

    createExtras() {
        return {};
    }

    startGame(movieHolder) {
        this.pageFrame = 0;
        this.movie = startScriptedMovie(this, movieHolder);
    }

    moveMouse(pointer) {
        super.moveMouse(pointer);
        sendInput(this.movie, "Mouse", "onMouseMove");
    }

    pressMouse(pointer) {
        sendInput(this.movie, "Mouse", "onMouseDown");
        super.pressMouse(pointer);
    }

    releaseMouse(pointer) {
        sendInput(this.movie, "Mouse", "onMouseUp");
        super.releaseMouse(pointer);
    }

    pressKey(event) {
        typeKey(this.movie, event);
    }

    createContent() {
        super.createContent();
        const handledKeys = new WeakSet();

        // All interactive events start here
        this.input.keyboard.on("keydown", (event) => {
            if(handledKeys.has(event)) {
                return;
            }

            handledKeys.add(event);
            this.pressKey(event);
        });
        // All interactive events end here

        document.activeElement?.blur();
    }

    afterRender() {
        updatePages(this);
    }
}
