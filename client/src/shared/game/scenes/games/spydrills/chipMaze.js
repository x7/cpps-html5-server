import Phaser from "phaser";
import drillData from "../../../gamedata/games/spydrills/drills.json";
import { Drill, createDeck } from "./drill.js";
import { COLUMNS, DIRECTIONS, ROWS, createMaze, hasWall, removeWall } from "./chipMazeMap.js";

const CELL = 20;
const TOP = 15;
const MAX_ENERGY = 10;
const ENERGY_SPEED = 0.25;
const IRIS_OPEN_FRAME = 48;
const IRIS_CLOSED_FRAME = 88;

export class ChipMaze extends Drill {
    showInstructions() {
        this.display = this.stage.createEmpty("display", this.stage.nextLayer);
        this.display.y = TOP;
        this.instructions = this.attach("lib_screen_instruction", 0, -TOP, this.display);
        const button = this.attachEngageButton(this.instructions, () => this.startGame());
        button.onRollOver = () => button.gotoAndStop(2);
        button.onRollOut = () => button.gotoAndStop(1);
        button.onReleaseOutside = button.onRollOut;
        button.onPress = () => button.gotoAndStop(3);
        this.sparks = [];
        this.trails = this.createLayer("trails");
        this.music = this.playSound("bkg_intro", { loop: true, volume: 0.15 });
    }

    skipInstructions() {
        this.startGame();
    }

    createLayer(name) {
        return this.display.createEmpty(name, this.display.nextLayer);
    }

    startGame() {
        this.instructions.remove();
        this.instructions = null;
        this.trails.remove();
        this.music?.stop();
        this.playSound("bkg_hum", { loop: true, volume: 0.25 });

        this.maze = createMaze();
        this.drawMaze();
        this.energy = 1;
        this.move = { x: 0, y: 0 };
        this.isSideways = true;
        this.isLocked = true;
        this.isAlive = true;
        this.isBlinking = false;
        this.charged = 0;
        this.shaking = 0;

        this.iris = this.attach("lib_iris_mask", this.player.x, this.player.y, this.display);
        this.iris.gotoAndPlay("opening");
        this.display.setMask(this.iris);
    }

    attachToCell(name, { x, y }, layer = this.display) {
        return this.attach(name, x * CELL, y * CELL, layer);
    }

    drawMaze() {
        const { charger, chips, hazards, lock, key } = this.maze;
        this.drawCells(this.createLayer("paths"));
        this.chips = chips.map((spot) => this.createChip(spot));
        this.charger = this.attachToCell("lib_charger_anim", { x: charger.x - 1, y: charger.y - 1 });
        this.charger.gotoAndPlay("power_up");
        this.trails = this.createLayer("trails");
        this.lock = this.attachToCell("lib_lock_anim", { x: lock.x - 1, y: lock.y });
        this.lock.gotoAndStop("normal");
        this.key = this.attachToCell("lib_key_anim", key);
        this.key.gotoAndStop("normal");
        this.player = this.attachToCell("lib_player_anim", charger);
        this.player.gotoAndPlay("normal");

        const dealHazard = createDeck(Object.keys(drillData.chipMaze.hazards));
        this.hazards = hazards.map((spot) => this.createHazard(spot, dealHazard()));
    }

    drawCells(layer) {
        const dealScenery = createDeck([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
        for(let spot = 0; spot < COLUMNS * ROWS; spot++) {
            const x = spot % COLUMNS;
            const y = Math.floor(spot / COLUMNS);
            const { walls, obstacle } = this.maze.cells[y][x];
            if(obstacle === "scenery") {
                const scenery = this.attachToCell("scenery", { x: x, y: y }, layer);
                scenery.y += 5;
                scenery.gotoAndStop(dealScenery());
            }

            if(obstacle == null && walls < 15) {
                this.attachToCell("pathways", { x: x, y: y }, layer).gotoAndStop(walls + 1);
            }
        }
    }

    createChip({ x, y }) {
        const clip = this.attachToCell("lib_chip_anim", { x: x, y: y });
        clip.gotoAndPlay("ambient");
        setEnergy(clip, 1);

        return { clip: clip, x: x + 1, y: y + 2, energy: 1, isCharging: false };
    }

    createHazard({ x, y }, name) {
        const clip = this.attachToCell(name, { x: x - 1, y: y - 1 });
        const hazard = drillData.chipMaze.hazards[name];
        clip.y += hazard.offset;
        clip.gotoAndPlay(Math.floor(Math.random() * clip.totalFrames) + 1);

        return { ...hazard, clip: clip, x: x, y: y };
    }

    update() {
        if(this.instructions != null) {
            this.updateInstructions();
            return;
        }

        if(this.isAlive) {
            this.updatePlayer();
        }

        if(!this.isAlive && this.iris.frame >= IRIS_CLOSED_FRAME) {
            this.fail();
            return;
        }

        this.updateSparks();
        this.updateWarning();
        this.updateShake();
    }

    updateInstructions() {
        const { frame } = this.instructions.child("animation");
        if(frame >= 195 && frame <= 207) {
            this.addSpark(215, 140);
        }

        this.updateSparks();
        if(this.isKeyDown("ENTER")) {
            this.startGame();
        }
    }

    updatePlayer() {
        const { player } = this;
        const cell = { x: Math.floor(player.x / CELL), y: Math.floor(player.y / CELL) };
        const isOnCell = player.x % CELL === 0 && player.y % CELL === 0;
        const canMove = this.iris.frame >= IRIS_OPEN_FRAME;
        if(canMove) {
            this.movePlayer(cell, isOnCell);
        }

        if(isOnCell) {
            this.checkKey(cell);
            this.checkCharger(cell);
            this.checkChips(cell);
        }

        this.checkHazards(cell);
        if(canMove && this.isAlive && !this.ended) {
            this.playHazardSounds(cell);
        }
    }

    // a new way can only be picked on a cell, turns go before straight on
    movePlayer(cell, isOnCell) {
        const sideways = ["left", "right"];
        const upright = ["up", "down"];
        const straight = this.isSideways ? sideways : upright;
        const turns = this.isSideways ? upright : sideways;
        const isOpen = (side) => !hasWall(this.maze, cell.x, cell.y, side);
        const pressed = (side) => this.isKeyDown(side.toUpperCase());
        const turn = isOnCell ? turns.find((side) => pressed(side) && isOpen(side)) : null;
        const side = turn ?? straight.find(pressed);
        if(isOnCell) {
            this.move = { x: 0, y: 0 };
        }

        if(side != null && (!isOnCell || isOpen(side))) {
            this.move = DIRECTIONS[side];
            this.isSideways = sideways.includes(side);
        }

        this.player.x += this.move.x * 4;
        this.player.y += this.move.y * 4;
    }

    checkKey({ x, y }) {
        const { key, lock } = this.maze;
        if(!this.isLocked || x !== key.x || y !== key.y) {
            return;
        }

        this.isLocked = false;
        removeWall(this.maze, lock.x, lock.y, "down");
        this.key.gotoAndPlay("unlocked");
        this.playSound("key", { volume: 0.2 });
        this.lock.gotoAndPlay("unlocked");
        this.playSound("gate", { volume: 0.2 });
    }

    changeEnergy(amount) {
        this.energy += amount;
        setEnergy(this.player, Math.round(this.energy));
    }

    checkCharger({ x, y }) {
        const { charger } = this.maze;
        const isCharging = x === charger.x && y === charger.y;
        if(isCharging && !this.isCharging) {
            this.charger.gotoAndPlay("power_up");
            this.playSound("charger", { volume: 0.3 });
            this.player.child("energy.level").gotoAndStop("normal");
        }

        if(!isCharging && this.isCharging) {
            this.charger.gotoAndPlay("power_down");
        }

        this.isCharging = isCharging;
        if(isCharging && this.energy < MAX_ENERGY) {
            this.changeEnergy(ENERGY_SPEED);
        }
    }

    checkChips({ x, y }) {
        for(const chip of this.chips.filter(({ energy }) => energy < MAX_ENERGY)) {
            const canCharge = x === chip.x && y === chip.y && this.energy > 1;
            if(canCharge) {
                this.chargeChip(chip);
                continue;
            }

            if(chip.isCharging) {
                chip.isCharging = false;
                chip.clip.gotoAndPlay("ambient");
            }
        }
    }

    chargeChip(chip) {
        if(!chip.isCharging) {
            chip.isCharging = true;
            chip.clip.gotoAndPlay("charging");
            this.playSound("chip", { volume: 0.4 });
        }

        chip.energy += ENERGY_SPEED * 2;
        setEnergy(chip.clip, chip.energy);
        this.changeEnergy(-ENERGY_SPEED);
        if(chip.energy < MAX_ENERGY) {
            return;
        }

        chip.clip.gotoAndPlay("charged");
        this.playSound("chip_done", { volume: 0.4 });
        this.charged++;
        if(this.charged === this.chips.length) {
            this.succeed();
        }
    }

    checkHazards(cell) {
        for(const hazard of this.hazards) {
            if(this.isAlive && isBurning(hazard, cell)) {
                this.hurtPlayer();
            }
        }
    }

    hurtPlayer() {
        if(this.shaking === 0) {
            this.playSound("damage", { volume: 0.5 });
        }

        this.shaking = 12;
        this.player.gotoAndPlay("hurt");
        this.addSpark(this.player.x + 10, this.player.y + 10);
        if(this.energy > 1) {
            this.changeEnergy(-ENERGY_SPEED);
            return;
        }

        this.isAlive = false;
        this.changeEnergy(-this.energy);
        this.player.child("energy.level").gotoAndStop("normal");
        this.player.gotoAndStop("hurt");
        this.warning?.stop();
        this.iris.setPosition(this.player.x, this.player.y);
        this.iris.gotoAndPlay("closing");
    }

    playHazardSounds(cell) {
        const hearingDistance = 3.5;
        for(const { clip, x, y, sound, soundFrames } of this.hazards) {
            const closeness = hearingDistance - Phaser.Math.Distance.Between(x, y, cell.x, cell.y);
            if(closeness >= 0 && soundFrames.includes(clip.frame)) {
                this.playSound(sound, { volume: 0.05 + closeness / hearingDistance * 0.3 });
            }
        }
    }

    updateWarning() {
        const isLow = this.energy < 2;
        if(isLow === this.isBlinking) {
            return;
        }

        this.isBlinking = isLow;
        this.warning?.stop();
        this.player.child("energy.level").gotoAndPlay(isLow ? "blinking" : "normal");
        if(isLow && this.isAlive && this.iris.frame >= IRIS_OPEN_FRAME) {
            this.warning = this.playSound("danger", { loop: true, volume: 0.5 });
        }
    }

    updateShake() {
        const shift = () => this.shaking === 0 ? 0 : Math.floor((Math.random() - 0.5) * this.shaking);
        this.display.setPosition(shift(), TOP + shift());
        this.shaking = Math.max(this.shaking - 1, 0);
    }

    addSpark(x, y) {
        this.sparks.push({
            x: x + Math.random() * 20 - 10,
            y: y + Math.random() * 20 - 10,
            speedX: Math.floor(Math.random() * 9) - 4,
            speedY: -Math.floor(Math.random() * 6) - 4,
            fall: 0,
            frame: 1,
            frameSpeed: Math.random() + 0.5
        });
    }

    updateSparks() {
        for(const spark of this.sparks) {
            spark.fall += 0.3;
            spark.speedY = Math.min(spark.speedY + spark.fall, 24);
            spark.x += spark.speedX;
            spark.y += spark.speedY;
            spark.frame += spark.frameSpeed;
        }

        this.sparks = this.sparks.filter(({ frame }) => frame < 8);
        for(const { x, y, frame } of this.sparks) {
            this.drawSpark(x, y, Math.floor(frame));
        }
    }

    // sparks leave a fading trail behind
    drawSpark(x, y, frame) {
        const picture = this.attach("spark", x, y, this.trails);
        picture.gotoAndStop(frame);
        picture.onEnterFrame = () => {
            picture.alpha *= 0.65;
            if(picture.alpha < 0.02) {
                picture.remove();
            }
        };
    }
}

function setEnergy(clip, energy) {
    clip.child("energy.level").scaleY = energy / 11;
}

function isBurning({ clip, x, y, burns }, cell) {
    const isOn = ([start, end]) => clip.frame >= start && clip.frame <= end;
    const side = Object.keys(burns).find((name) => isOn(burns[name]));
    if(side == null) {
        return false;
    }

    const direction = DIRECTIONS[side];

    return cell.x === x + direction.x && cell.y === y + direction.y;
}
