import { setContainerInput } from '../../../../../shared/game/scenes/buttonHelper.js';
import { closeMenu } from '../interfaceHelper.js';
import { CELL_SIZE, createCell, showCell } from './gridviewCell.js';
import { SCENE_INTERFACE_GRIDVIEW } from '../../sceneNames.js';

const MAX_PER_PAGE = 54;
const SHOW_ALL = -1;
export const GRID_DEFAULT_OPTIONS = { perPage: SHOW_ALL, showCount: false, padding: 1.35 };

const CELL_GAP = 12;
const CELL_SPACING = CELL_SIZE + CELL_GAP;

const GRID_MIDDLE = { x: 760, y: 464 };
const GRID_WIDTH = 1160;
const GRID_MAX_HEIGHT = 740;

const SCROLL_BAR_GAP = 40;
const SCROLL_BAR_HALF_HEIGHT = 356;

const COLUMN_RULES = [
    { upTo: 2, columns: 2 },
    { upTo: 3, columns: 3 },
    { upTo: 4, columns: 2 },
    { upTo: 6, columns: 3 },
    { upTo: 12, columns: 4 },
    { upTo: 20, columns: 5 },
    { upTo: 30, columns: 6 },
    { upTo: 42, columns: 8 },
    { upTo: MAX_PER_PAGE, columns: 9 }
];

export function setupGridview(scene) {
    scene.gridPage = 0;
    scene.gridCells = [];
    setContainerInput(scene.gridScrollBar, false);
    if(scene.gridItems.length === 0) {
        return;
    }

    const layout = getGridLayout(scene.gridItems.length, scene.gridOptions.perPage);
    for(let position = 0; position < layout.perPage; position++) {
        const column = position % layout.columns;
        const row = Math.floor(position / layout.columns);
        const cell = createCell(scene, column * CELL_SPACING, row * CELL_SPACING, layout.scale);
        cell.box.on("pointerup", () => {
            selectCell(scene, cell);
        });

        scene.gridCells.push(cell);
    }

    scene.gridHolder.setScale(layout.scale);
    scene.gridHolder.setPosition(layout.left, layout.top);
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

function getGridLayout(itemCount, itemsPerPage) {
    const perPage = Math.min(itemsPerPage === SHOW_ALL ? itemCount : itemsPerPage, MAX_PER_PAGE);
    const { columns } = COLUMN_RULES.find((rule) => perPage <= rule.upTo);
    const shownItems = Math.min(itemCount, perPage);
    const width = getGridLength(Math.min(shownItems, columns));
    const height = getGridLength(Math.ceil(shownItems / columns));
    const scale = Math.min(Math.max(GRID_WIDTH / width, 1), GRID_MAX_HEIGHT / height);

    return {
        perPage,
        columns,
        scale,
        left: GRID_MIDDLE.x - width * scale / 2,
        right: GRID_MIDDLE.x + width * scale / 2,
        top: GRID_MIDDLE.y - height * scale / 2
    };
}

function getGridLength(cellCount) {
    return cellCount * CELL_SPACING - CELL_GAP;
}

function placeScrollBar(scene, layout) {
    const hasMorePages = scene.gridItems.length > layout.perPage;
    scene.gridScrollBar.visible = hasMorePages;
    setContainerInput(scene.gridScrollBar, hasMorePages);
    scene.gridScrollBar.setPosition(layout.right + SCROLL_BAR_GAP, GRID_MIDDLE.y - SCROLL_BAR_HALF_HEIGHT);
}

function showGridPage(scene, page) {
    const firstItem = page * scene.gridCells.length;
    scene.gridPage = page;
    scene.gridCells.forEach((cell, position) => {
        showCell(scene, cell, scene.gridItems[firstItem + position]);
    });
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
