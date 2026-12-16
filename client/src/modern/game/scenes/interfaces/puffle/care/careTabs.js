import { addCareImage, addCentredCareImage, setCareButton, tweenBrightness } from "./careImageHelper";
import { showTabItems } from "./careItemList";
import { hideFlyout } from "./carePapersFlyout";

const TABS = ["food", "play", "care", "sleep", "head"];
const TABS_X = 848;
const TABS_Y = 130;
const TAB_WIDTH = 110;
const SLIDE_DISTANCE = 200;
const SLIDE_TIME = 250;

const ICON_X = 58;
const SELECTED_ICON = { y: 43, scale: 1 };
const OTHER_ICON = { y: 25, scale: 0.9 };
const OVER_BRIGHTNESS = 1.3;

export function createTabs(scene) {
    scene.careTabs = TABS.map((name, index) => createTab(scene, name, index * TAB_WIDTH));

    const menu = scene.add.container(TABS_X, TABS_Y + SLIDE_DISTANCE, scene.careTabs);
    menu.setAlpha(0);
    scene.tweens.add({ targets: menu, y: TABS_Y, alpha: 1, duration: SLIDE_TIME, ease: "Quad.easeInOut" });
    selectTab(scene, TABS[0]);
}

function createTab(scene, name, x) {
    const background = addCareImage(scene, 0, 0, "tab/deselected");
    const icon = addCentredCareImage(scene, ICON_X, 0, `tabIcon/${name}`);
    const tab = scene.add.container(x, 0, [background, icon]);
    tab.name = name;
    tab.background = background;
    tab.icon = icon;

    setCareButton(background);
    background.on("pointerover", () => tweenBrightness(tab, OVER_BRIGHTNESS));
    background.on("pointerout", () => tweenBrightness(tab, 1));
    background.on("pointerup", () => selectTab(scene, name));

    return tab;
}

function selectTab(scene, name) {
    const list = scene.careList;
    if(list.tab === name || list.animating) {
        return;
    }

    hideFlyout(scene);
    for(const tab of scene.careTabs) {
        showTab(tab, tab.name === name);
    }

    showTabItems(scene, name);
}

function showTab(tab, selected) {
    const { y, scale } = selected ? SELECTED_ICON : OTHER_ICON;
    tab.background.setFrame(selected ? "pufflecare/tab/selected" : "pufflecare/tab/deselected");
    tab.icon.y = y;
    tab.icon.setScale(scale);
}
