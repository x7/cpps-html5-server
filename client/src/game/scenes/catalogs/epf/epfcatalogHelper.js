import Phaser from "phaser";
import epfData from "../../../gamedata/catalogs/epf.json";
import { showFeatureNotAdded } from "../../error/errorHelper";

const viewport = epfData.viewport;
const scrollBar = epfData.scrollBar;

export function createPage(scene, index) {
    const page = epfData.pages[index];
    const isScrolling = index === 0;
    const offsetX = isScrolling ? epfData.content.x : 0;
    const offsetY = isScrolling ? epfData.content.y : 0;
    const nameStyle = { fontFamily: "cpRasterGothTwentyEightCnd", fontSize: "31px", color: "#7eecde", letterSpacing: 1 };
    const pageObjects = [];

    const list = scene.add.image(epfData.list.x, epfData.list.y, "epf", page.list);
    list.setOrigin(0, 0);
    pageObjects.push(list);

    let content = null;
    if(isScrolling) {
        content = scene.add.image(epfData.content.x, epfData.content.y, "epf", "epf_list1_content");
        content.setOrigin(0, 0);
        pageObjects.push(content);
    }

    const rows = [];
    for(const item of page.items) {
        const name = scene.add.text(offsetX + item.x, offsetY + item.y, item.name, nameStyle);
        const row = scene.add.zone(offsetX + item.x - 181, offsetY + item.y - 11, 566, 55);
        row.setOrigin(0, 0);
        row.setInteractive({ useHandCursor: true });
        row.on("pointerup", () => {
            showFeatureNotAdded();
        });

        pageObjects.push(name, row);
        rows.push({ y: item.y, name: name, row: row });
    }

    const tab = scene.add.image(page.tabX, page.tabY, "epf", page.tab);
    tab.setOrigin(0, 0);
    pageObjects.push(tab);

    return { objects: pageObjects, rows: rows, content: content };
}

export function showPage(scene, index) {
    for(let i = 0; i < scene.pages.length; i++) {
        for(const pageObject of scene.pages[i].objects) {
            setShown(pageObject, i === index);
        }
    }

    const isScrolling = index === 0;
    setShown(scene.scrollBarHandle, isScrolling);
    setShown(scene.scrollUp, isScrolling);
    setShown(scene.scrollDown, isScrolling);
    if(isScrolling) {
        moveScrollBar(scene, scrollBar.top);
    }
}

function setShown(object, shown) {
    object.visible = shown;
    if(object.input != null) {
        object.input.enabled = shown;
    }
}

function getBarBottom(scene) {
    return scrollBar.bottom - scene.scrollBarHandle.height;
}

export function moveScrollBar(scene, y) {
    const barY = Phaser.Math.Clamp(y, scrollBar.top, getBarBottom(scene));
    const ratio = (barY - scrollBar.top) / (getBarBottom(scene) - scrollBar.top);
    const scroll = ratio * (scene.pages[0].content.height - viewport.height);

    scene.scrollBarHandle.y = barY;
    scene.pages[0].content.y = epfData.content.y - scroll;
    cropToViewport(scene.pages[0].content, scene.pages[0].content.y);

    for(const row of scene.pages[0].rows) {
        const nameY = epfData.content.y + row.y - scroll;
        row.name.y = nameY;
        row.row.y = nameY - 11;
        setShown(row.row, nameY >= viewport.y && nameY + 30 <= viewport.y + viewport.height);
        cropToViewport(row.name, nameY);
    }
}

export function stepScrollBar(scene, direction) {
    moveScrollBar(scene, scene.scrollBarHandle.y + scrollBar.step * direction);
}

function cropToViewport(object, y) {
    const top = Math.max(0, viewport.y - y);
    const bottom = Math.min(object.height, viewport.y + viewport.height - y);

    object.setCrop(0, top, object.width, Math.max(0, bottom - top));
}
