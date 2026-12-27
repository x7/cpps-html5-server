import { playSound } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { addBoardSprite, findTile, playSprite, TUSK_MAP } from "./snowHelper.js";

const LAST_COLUMN = 8;
const LAST_ROW = 4;

export class SnowBoard {
    constructor(scene, map) {
        this.scene = scene;
        this.map = map;
        this.tiles = [];
        this.targets = new Map();
        this.marks = new Map();
        this.frame = addBoardSprite(scene, "hud", "tile_frame", -0.5, -1).setVisible(false);
        this.addScenery(map);
    }

    addScenery(map) {
        addBoardSprite(this.scene, map, "ground", 4, -2.1);
        if(map === TUSK_MAP) {
            addBoardSprite(this.scene, map, "front", 4, 5.125);
            return;
        }

        if(map === "forest") {
            addBoardSprite(this.scene, map, "front", 4, 5.1);
        }

        if(map === "crag") {
            addBoardSprite(this.scene, map, "front", 4, 5);
        }

        for(const [x, y] of [[2, 0], [6, 0], [2, 4], [6, 4]]) {
            addBoardSprite(this.scene, map === "crag" ? "crag" : "mountain", "rock", x, y);
        }
    }

    // tiles and targets

    showOptions({ tiles, targets }) {
        this.clearTiles();
        this.frame.setVisible(true);
        this.tiles = tiles.map((tile) => ({ ...tile, sprite: addBoardSprite(this.scene, "hud", `tile_${tile.kind}`, tile.x, tile.y - 0.0002) }));

        const shown = new Map(targets.map((target) => [`${target.x},${target.y}`, target]));
        for(const [key, target] of this.targets) {
            if(shown.get(key)?.kind !== target.kind) {
                target.sprite.destroy();
                this.targets.delete(key);
            }
        }

        for(const [key, target] of shown) {
            this.showTarget(key, target);
        }
    }

    async showTarget(key, { x, y, kind, selected }) {
        const old = this.targets.get(key);
        if(old?.selected === selected) {
            return;
        }

        const name = `target_${kind}${selected ? "_selected" : ""}`;
        const group = this.map === TUSK_MAP && kind === "attack" ? "tuskhud" : "hud";
        const sprite = old?.sprite ?? addBoardSprite(this.scene, group, name, x, y + 0.05);
        const target = { x: x, y: y, kind: kind, selected: selected, sprite: sprite };
        this.targets.set(key, target);
        this.playTargetSound(target);
        await playSprite(sprite, `${name}_show`);
        if(this.targets.get(key) === target) {
            playSprite(sprite, name, { loop: true });
        }
    }

    playTargetSound({ kind, selected }) {
        if(!selected) {
            playSound(this.scene, "target_show");
            return;
        }

        playSound(this.scene, kind === "heal" ? "select_tile" : "target_select");
    }

    findAction(pointer) {
        const { x, y } = findTile(pointer);
        const targets = [...this.targets.values()];
        const target = targets.find((other) => other.x === x && other.y === y) ?? targets.find(({ sprite }) => sprite.getBounds().contains(pointer.x, pointer.y));
        if(target != null) {
            return { choice: "target", x: target.x, y: target.y, kind: target.kind };
        }

        const tile = this.tiles.find((other) => other.x === x && other.y === y);

        return tile == null || tile.kind === "no_move" ? null : { choice: "tile", x: x, y: y, kind: tile.kind };
    }

    // what every ninja has picked this turn

    showChoice(fighter, { id, ghost, card, revive, ready }) {
        const ghostTile = ghost ?? [fighter.tile.x, fighter.tile.y];
        this.mark(`${id}ghost`, ghost, id, `${id}_ghost`);
        this.mark(`${id}card`, card, "hud", `card_${id}`, 0.015);
        this.markPattern(`${id}pattern`, card);
        this.mark(`${id}ready`, ready ? ghostTile : null, "hud", "ready", 0.05);

        const cardOrigins = { fire: 1.375, water: 0.5, snow: -0.53125 };
        this.mark(`${id}revive`, revive, "hud", "card_revive", 0.01)?.setOrigin(cardOrigins[id], 1.0625);
    }

    mark(key, tile, group, name, offset = 0) {
        this.marks.get(key)?.destroy();
        this.marks.delete(key);
        if(tile == null) {
            return null;
        }

        const sprite = addBoardSprite(this.scene, group, name, tile[0], tile[1] + offset);
        this.marks.set(key, sprite);

        return sprite;
    }

    markPattern(key, tile) {
        if(tile == null) {
            this.mark(key, null);
            return;
        }

        const [x, y] = tile;
        const shiftX = { 0: 0.5, [LAST_COLUMN]: -0.5 }[x] ?? 0;
        const isEdgeRow = y === 0 || y === LAST_ROW;
        const name = `pattern_${shiftX === 0 ? 3 : 2}x${isEdgeRow ? 2 : 3}`;
        this.mark(key, [x + shiftX, y === LAST_ROW ? y - 1 : y], "hud", name);
    }

    clearTiles() {
        for(const { sprite } of this.tiles) {
            sprite.destroy();
        }

        this.tiles = [];
        this.frame.setVisible(false);
    }

    clearChoices() {
        this.clearTiles();
        for(const { sprite } of this.targets.values()) {
            sprite.destroy();
        }

        for(const sprite of this.marks.values()) {
            sprite.destroy();
        }

        this.targets.clear();
        this.marks.clear();
    }
}
