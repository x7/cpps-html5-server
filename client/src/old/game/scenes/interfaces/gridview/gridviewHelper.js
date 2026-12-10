import { setContainerInput } from '../../../../../shared/game/scenes/buttonHelper.js';
import { closeMenu } from '../interfaceHelper.js';
import { SCENE_INTERFACE_GRIDVIEW } from '../../sceneNames.js';

const MAX_PER_PAGE = 54;
const CELL_SIZE = 104;

export const GRID_DEFAULT_OPTIONS = { perPage: -1, showCount: false, padding: 1.35 };

const GRID_COLUMNS = [
    { most: 4, columns: 2 },
    { most: 6, columns: 3 },
    { most: 12, columns: 4 },
    { most: 20, columns: 5 },
    { most: 30, columns: 6 },
    { most: 42, columns: 8 },
    { most: 54, columns: 9 },
    { most: 80, columns: 10 }
];

export function setupGridview(scene) {
    scene.gridPage = 0;
    scene.gridCells = [];
    setContainerInput(scene.gridScrollBar, false);
    if(scene.gridItems.length === 0) {
        return;
    }

    const layout = getGridLayout(scene.gridItems.length, scene.gridOptions.perPage);
    for(let i = 0; i < layout.perPage; i++) {
        const column = i % layout.columns;
        const row = Math.floor(i / layout.columns);
        scene.gridCells.push(createCell(scene, column * layout.step, row * layout.step, layout.scale));
    }

    scene.gridHolder.setScale(layout.scale);
    scene.gridHolder.setPosition(layout.x, layout.y);
    placeScrollBar(scene, layout);
    showGridPage(scene, 0);
}

export function closeGridview(scene) {
    closeMenu(scene, SCENE_INTERFACE_GRIDVIEW);
}

export function showPreviousGridPage(scene) {
    if(scene.gridPage <= 0) {
        return;
    }

    showGridPage(scene, scene.gridPage - 1);
}

export function showNextGridPage(scene) {
    const maxPage = Math.ceil(scene.gridItems.length / scene.gridCells.length) - 1;
    if(scene.gridPage >= maxPage) {
        return;
    }

    showGridPage(scene, scene.gridPage + 1);
}

function getGridLayout(count, slots) {
    const step = CELL_SIZE + 12;
    const perPage = Math.min(slots === -1 ? count : slots, MAX_PER_PAGE);
    const columns = chooseColumns(perPage);
    const placed = Math.min(count, perPage);
    const width = (Math.min(placed, columns) - 1) * step + CELL_SIZE;
    const height = (Math.ceil(placed / columns) - 1) * step + CELL_SIZE;

    let scale = 1;
    if(width < 1160) {
        scale = 1160 / width;
    }

    if(height * scale > 740) {
        scale = 740 / height;
    }

    return {
        perPage,
        columns,
        step,
        scale,
        width: width * scale,
        height: height * scale,
        x: 760 - width * scale / 2,
        y: 464 - height * scale / 2
    };
}

function chooseColumns(count) {
    if(count === 3) {
        return 3;
    }

    for(const option of GRID_COLUMNS) {
        if(count <= option.most) {
            return option.columns;
        }
    }

    return 11;
}

function placeScrollBar(scene, layout) {
    const shown = scene.gridItems.length > layout.perPage;
    scene.gridScrollBar.visible = shown;
    setContainerInput(scene.gridScrollBar, shown);
    scene.gridScrollBar.setPosition(layout.x + layout.width + 40, layout.y + layout.height / 2 - 356.4);
}

function createCell(scene, x, y, scale) {
    const artScale = 0.125;

    const box = scene.add.image(-2.375, -2.375, "gridview", "gridview/thumbBox");
    box.setOrigin(0, 0);
    box.setScale(artScale);

    const hover = scene.add.image(-2.375, -2.375, "gridview", "gridview/thumbHover");
    hover.setOrigin(0, 0);
    hover.setScale(artScale);
    hover.visible = false;

    const available = scene.add.image(-2.375, -2.375, "gridview", "gridview/thumbAvailable");
    available.setOrigin(0, 0);
    available.setScale(artScale);
    available.visible = false;

    const blank = scene.add.image(25.25, 24.625, "gridview", "gridview/thumbBlank");
    blank.setOrigin(0, 0);
    blank.setScale(artScale);
    blank.visible = false;

    const count = scene.add.text(95.2, 78.1, "", { fontFamily: "Arial", fontSize: "18px", fontStyle: "bold", color: "#333333", resolution: Math.ceil(scale) });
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

    box.on("pointerup", () => {
        selectCell(scene, cell);
    });

    return cell;
}

function showGridPage(scene, page) {
    const perPage = scene.gridCells.length;
    scene.gridPage = page;
    for(let i = 0; i < perPage; i++) {
        showCell(scene, scene.gridCells[i], scene.gridItems[page * perPage + i]);
    }
}

function showCell(scene, cell, item) {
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
    cell.container.addAt(icon, 4);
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

function selectCell(scene, cell) {
    if(!cell.selectable) {
        return;
    }

    if(scene.gridSelect) {
        scene.gridSelect(cell.item.id);
    }

    closeGridview(scene);
}

function loadGridIcon(scene, itemId, onLoad, onError) {
    const key = `${scene.gridIcons.key}_${itemId}`;
    if(scene.textures.exists(key)) {
        onLoad();
        return;
    }

    const completeEvent = `filecomplete-multiatlas-${key}`;
    const onComplete = () => {
        scene.load.off("loaderror", onFail);
        onLoad();
    };

    const onFail = (file) => {
        if(file.key !== key) {
            return;
        }

        scene.load.off("loaderror", onFail);
        scene.load.off(completeEvent, onComplete);
        onError();
    };

    scene.load.on("loaderror", onFail);
    scene.load.once(completeEvent, onComplete);

    scene.load.multiatlas(key, `${scene.gridIcons.path}/${itemId}.json`, scene.gridIcons.path);
    if(!scene.load.isLoading()) {
        scene.load.start();
    }
}
