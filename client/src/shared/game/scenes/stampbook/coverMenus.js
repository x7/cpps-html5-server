import Phaser from "phaser";
import { COVER_CLASPS, COVER_COLOURS, COVER_PATTERNS, getColourHighlights } from "./stampbookCover.js";

export const ALL_CATEGORY_ID = 9000;

const PADDING = 2;
const ROLL_OVER_COLOUR = 0x99CBEB;
const ROLL_OVER_RADIUS = 14;

const MENU_X = 123.7;
const MENU_ROWS = 3;
const CELL_WIDTH = 114;
const CELL_HEIGHT = 74;
const MENU_SLICE = [57, 58, 59, 60];

const CATEGORY_X = 72;
const CATEGORY_Y = 84;
const ROW_HEIGHT = 50;
const CATEGORY_SLICE = [67, 52, 54, 60];
const ICON_SCALE = 0.7;
const ICON_OVER_SCALE = 1.05;

function getChoices(style, type) {
    if(type === "colour") {
        return COVER_COLOURS;
    }

    if(type === "highlight") {
        return getColourHighlights(style.colour);
    }

    if(type === "pattern") {
        return COVER_PATTERNS;
    }

    return COVER_CLASPS;
}

function getToolValue(style, type) {
    const values = { colour: style.colour, highlight: style.highlight, pattern: style.pattern, icon: style.clasp };

    return values[type];
}

function addThumb(scene, holder, frame) {
    const thumb = scene.add.image(0, 0, "stampbookCover", frame);
    holder.add(thumb);

    return thumb;
}

function addThumbs(editor, holder, type, value) {
    const scene = editor.scene;
    const style = editor.style;
    if(type === "highlight") {
        addThumb(scene, holder, `highlightThumb/${value}`);
    }

    if(type === "pattern" && value > 0) {
        addThumb(scene, holder, `patternThumb/${style.colour}_${value}`);
    }

    if(type === "icon") {
        addThumb(scene, holder, `claspThumb/${value}`);
        const tint = addThumb(scene, holder, `claspHighlightThumb/${style.highlight}`);
        tint.setBlendMode(Phaser.BlendModes.MULTIPLY);
    }
}

function makeHit(scene, width, height) {
    const hit = scene.add.zone(0, 0, width, height);
    hit.setOrigin(0, 0);
    hit.setInteractive({ useHandCursor: true });

    return hit;
}

function addTool(editor, type, y, menuY, onPress) {
    const scene = editor.scene;
    const tool = scene.add.container(10.1, y);
    tool.type = type;
    tool.menuY = menuY;
    tool.art = scene.add.container(0, 0);

    const hit = makeHit(scene, 127, 87);
    tool.add([tool.art, hit]);
    editor.toolbar.add(tool);

    hit.on("pointerdown", () => {
        onPress(tool);
    });

    return tool;
}

export function createTools(editor, onPress) {
    editor.tools = [
        addTool(editor, "colour", 170.1, 100.1, onPress),
        addTool(editor, "highlight", 284.1, 212.6, onPress),
        addTool(editor, "pattern", 400.1, 328.6, onPress),
        addTool(editor, "icon", 520.1, 448.6, onPress)
    ];
}

export function showTools(editor) {
    const scene = editor.scene;
    for(const tool of editor.tools) {
        const art = tool.art;
        art.removeAll(true);
        art.add(scene.add.image(0, 0, "stampbookEdit", "cover/toolUnder"));

        const thumbs = scene.add.container(5.4, 1.5);
        addThumb(scene, thumbs, `colourThumb/${editor.style.colour}`);
        art.add([thumbs, scene.add.image(2.4, -1.5, "stampbookEdit", "cover/toolOver")]);

        const extras = scene.add.container(5.4, 1.5);
        art.add(extras);
        addThumbs(editor, extras, tool.type, getToolValue(editor.style, tool.type));
    }
}

export function pressTool(editor, tool) {
    closeCategoryMenu(editor);
    if(editor.openTool === tool) {
        closeToolMenu(editor);
        return;
    }

    editor.openTool = tool;
    fillToolMenu(editor, tool);
    editor.toolMenu.setPosition(MENU_X, tool.menuY);
    editor.toolMenu.visible = true;
    editor.toolMenuBlocker.visible = true;

    editor.toolbar.bringToTop(editor.toolMenuBlocker);
    editor.toolbar.bringToTop(editor.toolMenu);
    editor.toolbar.bringToTop(tool);
    editor.toolbar.bringToTop(editor.categoryButton);
}

export function closeToolMenu(editor) {
    editor.openTool = null;
    editor.toolMenu.visible = false;
    editor.toolMenuBlocker.visible = false;
}

function addMenuBg(scene, menu, frame, slice, width, height) {
    const [left, right, top, bottom] = slice;
    const fit = Math.min(1, width / (left + right), height / (top + bottom));
    const bg = scene.add.nineslice(0, 0, "stampbookEdit", frame, width, height, left * fit, right * fit, top * fit, bottom * fit);
    bg.setOrigin(0, 0);

    const rollOver = scene.add.graphics();
    rollOver.visible = false;
    menu.add([bg, rollOver]);

    return rollOver;
}

function getCorner(area, x, y) {
    const sideX = x === area.x || x === area.right;
    const sideY = y === area.y || y === area.bottom;

    return sideX && sideY ? ROLL_OVER_RADIUS : 0;
}

function showRollOver(rollOver, rect, area) {
    const left = Math.max(rect.x, area.x);
    const right = Math.min(rect.right, area.right);

    rollOver.clear();
    rollOver.fillStyle(ROLL_OVER_COLOUR);
    rollOver.fillRoundedRect(left, rect.y, right - left, rect.height, {
        tl: getCorner(area, left, rect.y),
        tr: getCorner(area, right, rect.y),
        bl: getCorner(area, left, rect.bottom),
        br: getCorner(area, right, rect.bottom)
    });
    rollOver.visible = true;
}

function addDivider(scene, menu, frame, x, y) {
    const divider = scene.add.image(x, y, "stampbookEdit", frame);
    menu.add(divider);

    return divider;
}

function fillToolMenu(editor, tool) {
    const scene = editor.scene;
    const menu = editor.toolMenu;
    const choices = getChoices(editor.style, tool.type);
    const columns = Math.ceil(choices.length / MENU_ROWS);
    const width = columns * CELL_WIDTH;
    const height = MENU_ROWS * CELL_HEIGHT;
    const area = new Phaser.Geom.Rectangle(PADDING, PADDING, width, height);
    menu.removeAll(true);

    const rollOver = addMenuBg(scene, menu, "cover/menuBg", MENU_SLICE, width + PADDING * 2, height + PADDING * 2);
    choices.forEach((value, idx) => {
        const x = PADDING + (idx % columns) * CELL_WIDTH;
        const y = PADDING + Math.floor(idx / columns) * CELL_HEIGHT;
        menu.add(createChoice(editor, tool, value, new Phaser.Geom.Rectangle(x, y, CELL_WIDTH, CELL_HEIGHT), rollOver, area));
    });

    for(let i = 1; i < columns; i++) {
        const divider = addDivider(scene, menu, "cover/menuDividerV", PADDING + i * CELL_WIDTH, PADDING * 2);
        divider.displayHeight = height - PADDING;
    }

    for(let i = 1; i < MENU_ROWS; i++) {
        const divider = addDivider(scene, menu, "cover/menuDividerH", PADDING * 2, PADDING + i * CELL_HEIGHT);
        divider.displayWidth = width - PADDING;
    }
}

function createChoice(editor, tool, value, rect, rollOver, area) {
    const scene = editor.scene;
    const colour = tool.type === "colour" ? value : editor.style.colour;
    const choice = scene.add.container(rect.x, rect.y);
    choice.add(scene.add.image(14, 7.5, "stampbookEdit", "cover/cellUnder"));

    const thumbs = scene.add.container(17.6, 7.9);
    thumbs.setScale(0.67);
    addThumb(scene, thumbs, `colourThumb/${colour}`);
    choice.add([thumbs, scene.add.image(15.6, 6, "stampbookEdit", "cover/cellOver")]);

    const extras = scene.add.container(17.6, 7.9);
    extras.setScale(0.67);
    choice.add(extras);
    addThumbs(editor, extras, tool.type, value);

    if(tool.type === "pattern" && value > 0 && value === editor.style.pattern) {
        choice.add(scene.add.image(14, 7, "stampbookEdit", "cover/removeOverlay"));
    }

    const hit = makeHit(scene, rect.width, rect.height);
    choice.add(hit);

    hit.on("pointerover", () => {
        showRollOver(rollOver, rect, area);
    });

    hit.on("pointerout", () => {
        rollOver.visible = false;
    });

    hit.on("pointerdown", () => {
        rollOver.visible = false;
        editor.onStyle(tool.type, value);
    });

    return choice;
}

export function pressCategoryButton(editor) {
    closeToolMenu(editor);
    if(editor.categoryMenus.length > 0) {
        closeCategoryMenu(editor);
        return;
    }

    const menu = createCategoryMenu(editor, editor.scene.book.categories, true);
    menu.setPosition(CATEGORY_X, CATEGORY_Y);
}

export function closeCategoryMenu(editor) {
    for(const menu of editor.categoryMenus) {
        menu.destroy();
    }

    editor.categoryMenus = [];
}

function closeSubMenu(editor) {
    for(const menu of editor.categoryMenus.splice(1)) {
        menu.destroy();
    }
}

function createCategoryMenu(editor, categories, isTopMenu) {
    const scene = editor.scene;
    const menu = scene.add.container(0, 0);
    editor.toolbar.add(menu);
    editor.categoryMenus.push(menu);

    const entries = isTopMenu ? [...categories, null] : categories;
    const firstRow = isTopMenu ? 1 : 0;
    const rows = entries.map((category, idx) => createCategoryRow(editor, category, PADDING + (idx + firstRow) * ROW_HEIGHT));
    const width = Math.max(...rows.map((row) => row.width));
    const height = (rows.length + firstRow) * ROW_HEIGHT;
    const area = new Phaser.Geom.Rectangle(PADDING, PADDING, width, height);

    const rollOver = addMenuBg(scene, menu, "cover/categoryBg", CATEGORY_SLICE, width + PADDING * 2, height + PADDING * 2);
    menu.width = width + PADDING * 2;

    const lines = rows.slice(0, -1).map((row) => row.y + ROW_HEIGHT);
    if(isTopMenu) {
        lines.unshift(PADDING + ROW_HEIGHT);
    }

    for(const y of lines) {
        const divider = addDivider(scene, menu, "cover/categoryDivider", PADDING * 3, y);
        divider.displayWidth = width - PADDING * 2;
    }

    for(const row of rows) {
        addCategoryRow(editor, menu, row, width, rollOver, area);
    }

    return menu;
}

function createCategoryRow(editor, category, y) {
    const scene = editor.scene;
    const id = category?.id ?? ALL_CATEGORY_ID;
    const label = scene.add.text(71, 17, category?.name ?? "All Stamps", { fontFamily: "cpBurbankSmallBold", fontSize: "25px", color: "#000000" });
    if(editor.categoryId === id) {
        label.setAlpha(0.5);
    }

    const arrow = scene.add.image(0, 18.4, "stampbookEdit", "cover/categoryArrow");
    arrow.visible = category == null || (category.categories ?? []).length > 0;

    return { category, id, label, arrow, y, width: label.width + 104 };
}

function addCategoryRow(editor, menu, row, width, rollOver, area) {
    const scene = editor.scene;
    const rect = new Phaser.Geom.Rectangle(0, row.y, width + PADDING * 2, ROW_HEIGHT);
    const container = scene.add.container(PADDING, row.y);
    row.arrow.x = width - 20;

    const icon = addCategoryIcon(scene, row.id);
    const hit = makeHit(scene, width, ROW_HEIGHT);
    container.add([row.arrow, row.label, icon, hit].filter(Boolean));
    menu.add(container);

    hit.on("pointerover", () => {
        showRollOver(rollOver, rect, area);
        icon?.setScale(ICON_OVER_SCALE);
        showSubMenu(editor, menu, row);
    });

    hit.on("pointerout", () => {
        rollOver.visible = false;
        icon?.setScale(ICON_SCALE);
    });

    hit.on("pointerdown", () => {
        rollOver.visible = false;
        editor.onCategory(row.category);
    });
}

function addCategoryIcon(scene, id) {
    const texture = id === ALL_CATEGORY_ID ? "stampbookCover" : "stampbook";
    const frame = id === ALL_CATEGORY_ID ? `category/${id}` : `stampbook/icon/${id}`;
    if(!scene.textures.get(texture).has(frame)) {
        return null;
    }

    const icon = scene.add.image(31.5, 26, texture, frame);
    icon.setScale(ICON_SCALE);

    return icon;
}

function showSubMenu(editor, menu, row) {
    if(editor.categoryMenus[0] !== menu) {
        return;
    }

    closeSubMenu(editor);
    const subs = row.category?.categories ?? [];
    if(subs.length === 0) {
        return;
    }

    const subMenu = createCategoryMenu(editor, subs, false);
    subMenu.setPosition(menu.x + menu.width - 8, menu.y + row.y - PADDING);
}
