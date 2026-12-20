import epfData from "../../../gamedata/catalogs/epf.json";
import { pressGear } from "./epfcatalogBuy.js";
import { moveScrollBar, setShown } from "./epfcatalogScroll.js";

export const TAB_X = 78;
const NAME_X = 869;
const COST_X = 782;
const ROW_SPACING = 60.5;

const NAME_STYLE = { fontFamily: "cpRasterGothTwentyEightCnd", fontSize: "31px", color: "#7eecde", letterSpacing: 1 };
const COST_STYLE = { ...NAME_STYLE, fontSize: "42px" };

export function createPages(scene) {
    return epfData.pages.map((page, index) => createPage(scene, page, index));
}

export function showPage(scene, pageIndex) {
    scene.pages.forEach((page, index) => {
        for(const pageObject of page.objects) {
            setShown(pageObject, index === pageIndex);
        }
    });

    const canScroll = scene.pages[pageIndex].content != null;
    setShown(scene.scrollBarHandle, canScroll);
    setShown(scene.scrollUp, canScroll);
    setShown(scene.scrollDown, canScroll);
    if(canScroll) {
        moveScrollBar(scene, 0);
    }
}

function createPage(scene, page, index) {
    const pageNumber = index + 1;
    const list = addImage(scene, 380, 261, `epf_list${pageNumber}`);

    const content = pageNumber === 1 ? addImage(scene, 405, 283, "epf_list1_content") : null;
    const rows = page.sections.flatMap((section) => createSection(scene, section));
    const tab = addImage(scene, TAB_X, page.tabY, `epf_tab${pageNumber}`);

    const objects = [list, tab];
    for(const row of rows) {
        objects.push(row.name, row.button);
        if(row.cost != null) {
            objects.push(row.cost);
        }
    }

    if(content != null) {
        objects.push(content);
    }

    return { objects, rows, content };
}

function createSection(scene, section) {
    return section.items.map((item, index) => createRow(scene, item, section.y + index * ROW_SPACING));
}

function createRow(scene, item, y) {
    const name = scene.add.text(NAME_X, y, item.name, NAME_STYLE);
    const cost = item.cost == null ? null : scene.add.text(COST_X, y - 6, String(item.cost), COST_STYLE);
    const button = scene.add.zone(688, y - 11, 566, 55);
    button.setOrigin(0, 0);
    button.setInteractive({ useHandCursor: true });
    button.on("pointerup", () => {
        pressGear(scene, item.id);
    });

    return { name, cost, button, y };
}

function addImage(scene, x, y, frame) {
    const image = scene.add.image(x, y, "epf", frame);
    image.setOrigin(0, 0);

    return image;
}
