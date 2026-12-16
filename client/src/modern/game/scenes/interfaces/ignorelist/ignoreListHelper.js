import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { getIgnoredNames } from "../../../../../shared/game/friends/ignoreList.js";
import { getDisplayName } from "../../../../../shared/game/penguin/displayNames.js";
import { clickIgnoreButton } from "../friends/friendsHelper";

const ROWS_PER_PAGE = 9;
const ROW_HEIGHT = 52;
const FIRST_ROW_Y = 274;
const NAME_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "24px", color: "#ffffff" };

export function createRows(scene, container) {
    const rows = [];
    for(let i = 0; i < ROWS_PER_PAGE; i++) {
        rows.push(createRow(scene, container, FIRST_ROW_Y + i * ROW_HEIGHT));
    }

    return rows;
}

function createRow(scene, container, y) {
    const button = scene.add.image(1118, y, "ignorelist", "row");
    const ignoreIcon = scene.add.image(982, y, "ignorelist", "icon:5");
    const name = scene.add.text(1012, y - 16, "", NAME_STYLE);
    container.add([button, ignoreIcon, name]);

    const row = { button, ignoreIcon, name, username: null };
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, "row");
    button.on("pointerup", () => {
        clickIgnoreButton(row.username);
    });

    return row;
}

export function changePage(scene, step) {
    const page = scene.page + step;
    const count = getIgnoredNames().length;
    if(page < 0 || page * ROWS_PER_PAGE >= count) {
        return;
    }

    scene.page = page;
    refreshList(scene);
}

export function refreshList(scene) {
    const names = getIgnoredNames();
    const maxPage = Math.max(0, Math.ceil(names.length / ROWS_PER_PAGE) - 1);
    scene.page = Math.min(scene.page, maxPage);

    const start = scene.page * ROWS_PER_PAGE;
    for(let i = 0; i < scene.rows.length; i++) {
        setRow(scene.rows[i], names[start + i]);
    }
}

function setRow(row, username) {
    const shown = username != null;
    row.username = username ?? null;
    row.button.input.enabled = shown;
    row.ignoreIcon.setVisible(shown);
    row.name.setText(shown ? getDisplayName(username) : "");
}
