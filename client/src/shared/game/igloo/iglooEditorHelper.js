import { setContainerInput } from "../scenes/buttonHelper.js";
import { isOwnIgloo } from "./iglooHelper.js";

let iglooLocked = true;

export function launchIglooEditor(scene, penguin, interfaceScene, editorScene) {
    if(!isOwnIgloo(penguin)) {
        return;
    }

    scene.sceneManager.get(interfaceScene).events.once("sceneReady", () => {
        if(isOwnIgloo(penguin)) {
            scene.sceneManager.launch(editorScene);
        }
    });
}

export function showIglooPanel(panel, shown) {
    panel.visible = shown;
    setContainerInput(panel, shown);
    if(!shown) {
        resetButtonFrames(panel);
    }
}

function resetButtonFrames(container) {
    for(const child of container.list) {
        if(child.list) {
            resetButtonFrames(child);
            continue;
        }

        const name = child.frame?.name;
        const base = name?.replace(/(Over|Down)$/, "");
        if(base !== name && child.texture.has(base)) {
            child.setFrame(base);
        }
    }
}

export function openIglooEditor(scene, interfaceScene) {
    showIglooPanels([scene.iglooViewer, scene.iglooRoom], false);
    showIglooPanel(scene.iglooEditor, true);
    scene.sceneManager.sleep(interfaceScene);
}

export function closeIglooEditor(scene, interfaceScene) {
    showIglooPanels([scene.iglooMusic, scene.iglooEditor], false);
    showIglooPanel(scene.iglooRoom, true);
    scene.sceneManager.wake(interfaceScene);
}

export function setIglooLocked(locked) {
    iglooLocked = locked;
}

export function toggleIglooLock(scene) {
    iglooLocked = !iglooLocked;
    showIglooLock(scene);

    return iglooLocked;
}

export function showIglooLock(scene) {
    setIglooFrame(scene.iglooLock, iglooLocked ? 1 : 2);
}

function showIglooPanels(panels, shown) {
    for(const panel of panels.filter(Boolean)) {
        showIglooPanel(panel, shown);
    }
}

export function setIglooFrame(image, frame) {
    const name = image.frame.name.replace(/Frame\d+$/, `Frame${frame}`);
    image.visible = image.texture.has(name);
    if(image.input) {
        image.input.enabled = image.visible;
    }

    if(!image.visible) {
        return;
    }

    image.setFrame(name);
}
