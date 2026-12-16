import { pickBuddy, previewPostcard } from "./postcardBookHelper.js";

const ROW_COUNT = 12;
const TILES_PER_ROW = 3;
const TILE_COUNT = 6;

export function createRows(scene, buddyView, nameX, fontSize) {
    const rows = [];
    for(let i = 0; i < ROW_COUNT; i++) {
        rows.push(createRow(scene, buddyView, i * 57, nameX, fontSize));
    }

    return rows;
}

function createRow(scene, buddyView, y, nameX, fontSize) {
    const background = scene.add.image(1009, 121, "postcards", "postcards/buddyRow");
    const hover = scene.add.image(1009, 121, "postcards", "postcards/buddyHover");
    const online = scene.add.image(1015, 126, "postcards", "postcards/buddyOffline");
    const name = scene.add.text(nameX, 144, "", { fontFamily: "cpBurbankSmall", fontSize: fontSize, color: "#000000" });
    const container = scene.add.container(0, y, [background, hover, online, name]);

    background.setOrigin(0, 0);
    hover.setOrigin(0, 0);
    hover.visible = false;
    online.setOrigin(0, 0);
    name.setOrigin(0, 0.5);
    buddyView.add(container);

    const row = { container: container, online: online, name: name, buddy: null };
    background.setInteractive({ useHandCursor: true });
    background.on("pointerover", () => {
        hover.visible = true;
    });

    background.on("pointerout", () => {
        hover.visible = false;
    });

    background.on("pointerup", () => {
        pickBuddy(scene, row);
    });

    return row;
}

export function createTiles(scene, postcardView, nameY, nameStyle) {
    const tiles = [];
    for(let position = 0; position < TILE_COUNT; position++) {
        const column = position % TILES_PER_ROW;
        const row = Math.floor(position / TILES_PER_ROW);
        const x = -378 + column * 398;
        const y = -168 + row * 304 + column * 7;
        tiles.push(createTile(scene, postcardView, x, y, nameY, nameStyle));
    }

    return tiles;
}

function createTile(scene, postcardView, x, y, nameY, nameStyle) {
    const background = scene.add.image(591, 409, "postcards", "postcards/tile");
    const border = scene.add.image(596, 414, "postcards", "postcards/tileHover");
    const thumb = scene.add.image(619.6, 437.8, "postcards", "postcards/tileError");
    const loading = scene.add.sprite(719, 498, "postcards", "postcards/tileLoading_2");
    const name = scene.add.text(758.6, nameY, "", { fontFamily: "cpBurbankSmall", color: "#000000", align: "center", ...nameStyle });
    const container = scene.add.container(x, y, [background, border, thumb, loading, name]);

    background.setOrigin(0, 0);
    border.setOrigin(0, 0);
    thumb.setOrigin(0, 0);
    loading.setOrigin(0, 0);
    loading.visible = false;
    loading.play("postcards_tileLoading_play");
    name.setOrigin(0.5, 0);
    postcardView.add(container);

    const tile = { container: container, thumb: thumb, loading: loading, name: name, postcard: null };
    background.setInteractive({ useHandCursor: true });
    background.on("pointerup", () => {
        previewPostcard(scene, tile);
    });

    return tile;
}
