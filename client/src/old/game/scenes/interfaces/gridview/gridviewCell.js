import { loadGridIcon } from './gridviewIcons.js';

export const CELL_SIZE = 104;
const ART_SCALE = 1 / 8;
const BOX_OFFSET = -2.4;
const ICON_LAYER = 4;

export function createCell(scene, x, y, scale) {
    const box = addCellArt(scene, BOX_OFFSET, BOX_OFFSET, "thumbBox");
    const hover = addCellArt(scene, BOX_OFFSET, BOX_OFFSET, "thumbHover");
    const available = addCellArt(scene, BOX_OFFSET, BOX_OFFSET, "thumbAvailable");
    const blank = addCellArt(scene, 25, 25, "thumbBlank");
    hover.visible = false;
    available.visible = false;
    blank.visible = false;

    const countStyle = { fontFamily: "Arial", fontSize: "18px", fontStyle: "bold", color: "#333333", resolution: Math.ceil(scale) };
    const count = scene.add.text(95, 78, "", countStyle);
    count.setOrigin(1, 0);

    const container = scene.add.container(x, y, [box, hover, available, blank, count]);
    scene.gridHolder.add(container);

    const cell = { container, box, hover, available, blank, count, icon: null, item: null, selectable: false };
    box.setInteractive({ useHandCursor: true });
    box.on("pointerover", () => {
        hover.visible = true;
    });

    box.on("pointerout", () => {
        hover.visible = false;
    });

    return cell;
}

function addCellArt(scene, x, y, name) {
    const image = scene.add.image(x, y, "gridview", `gridview/${name}`);
    image.setOrigin(0, 0);
    image.setScale(ART_SCALE);

    return image;
}

export function showCell(scene, cell, item) {
    clearCell(cell);
    cell.item = item ?? null;
    cell.container.visible = item != null;
    cell.container.alpha = item?.disabled ? 0.5 : 1;
    cell.box.input.enabled = item != null && !item.disabled;
    if(item == null) {
        return;
    }

    loadGridIcon(scene, item.id, () => {
        showCellIcon(scene, cell, item);
    }, () => {
        showCellError(cell, item);
    });
}

function clearCell(cell) {
    cell.hover.visible = false;
    cell.available.visible = false;
    cell.blank.visible = false;
    cell.count.setText("");
    cell.selectable = false;
    if(cell.icon) {
        cell.icon.destroy();
        cell.icon = null;
    }
}

function showCellIcon(scene, cell, item) {
    if(cell.item !== item || !cell.container.scene) {
        return;
    }

    const maxSize = CELL_SIZE / scene.gridOptions.padding;
    const icon = scene.add.image(50, 50, `${scene.gridIcons.key}_${item.id}`, `icons/${item.id}`);
    icon.setScale(Math.min(1, maxSize / icon.width, maxSize / icon.height));
    cell.container.addAt(icon, ICON_LAYER);
    cell.icon = icon;
    if(!scene.gridOptions.showCount) {
        cell.selectable = !item.disabled;
        return;
    }

    cell.count.setText(String(item.count));
    if(item.count === 0) {
        cell.available.visible = true;
        cell.hover.visible = false;
        cell.box.input.enabled = false;
        return;
    }

    cell.selectable = !item.disabled;
}

function showCellError(cell, item) {
    if(cell.item !== item) {
        return;
    }

    cell.hover.visible = false;
    cell.box.input.enabled = false;
    cell.blank.visible = true;
}
