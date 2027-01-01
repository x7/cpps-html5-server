import Phaser from "phaser";
import drillLayouts from "../../../gamedata/games/spydrills/drillLayouts.json";
import { Drill, createDeck } from "./drill.js";
import { COLUMNS, DIRECTIONS, ROWS, createMaze, hasWall, readMaze, removeWall } from "./chipMazeMap.js";

const CELL = 20;
const TOP = 15;
const MAX_ENERGY = 10;
const ENERGY_SPEED = 0.25;
const IRIS_OPEN_FRAME = 48;
const IRIS_CLOSED_FRAME = 88;
const SIDEWAYS = ["left", "right"];
const UPRIGHT = ["up", "down"];

export class ChipMaze extends Drill {
    createPuzzle() {
        return createMaze();
    }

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

    createLayer(name) {
        return this.display.createEmpty(name, this.display.nextLayer);
    }

    startGame() {
        this.instructions.remove();
        this.instructions = null;
        this.trails.remove();
        this.music?.stop();
        this.playSound("bkg_hum", { loop: true, volume: 0.25 });

        this.maze = this.puzzle.walls == null ? this.puzzle : readMaze(this.puzzle);
        this.lastStop = 0;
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

    attachToCell(name, x, y, layer) {
        return this.attach(name, x * CELL, y * CELL, layer);
    }

    drawMaze() {
        const maze = this.maze;
        this.drawCells(this.createLayer("paths"));
        this.chips = [];
        for(const spot of maze.chips) {
            this.chips.push(this.createChip(spot.x, spot.y));
        }

        this.charger = this.attachToCell("lib_charger_anim", maze.charger.x - 1, maze.charger.y - 1, this.display);
        this.charger.gotoAndPlay("power_up");
        this.trails = this.createLayer("trails");
        this.lock = this.attachToCell("lib_lock_anim", maze.lock.x - 1, maze.lock.y, this.display);
        this.lock.gotoAndStop("normal");
        this.key = this.attachToCell("lib_key_anim", maze.key.x, maze.key.y, this.display);
        this.key.gotoAndStop("normal");
        this.player = this.attachToCell("lib_player_anim", maze.charger.x, maze.charger.y, this.display);
        this.player.gotoAndPlay("normal");

        const dealHazard = createDeck(Object.keys(drillLayouts.chipMaze.hazards));
        this.hazards = [];
        for(const spot of maze.hazards) {
            this.hazards.push(this.createHazard(spot.x, spot.y, dealHazard()));
        }
    }

    drawCells(layer) {
        const dealScenery = createDeck([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
        for(let y = 0; y < ROWS; y++) {
            for(let x = 0; x < COLUMNS; x++) {
                this.drawCell(this.maze.cells[y][x], x, y, layer, dealScenery);
            }
        }
    }

    drawCell(cell, x, y, layer, dealScenery) {
        if(cell.obstacle === "scenery") {
            const scenery = this.attachToCell("scenery", x, y, layer);
            scenery.y += 5;
            scenery.gotoAndStop(dealScenery());
        }

        if(cell.obstacle == null && cell.walls < 15) {
            this.attachToCell("pathways", x, y, layer).gotoAndStop(cell.walls + 1);
        }
    }

    createChip(x, y) {
        const clip = this.attachToCell("lib_chip_anim", x, y, this.display);
        clip.gotoAndPlay("ambient");
        setEnergy(clip, 1);

        return { clip: clip, x: x + 1, y: y + 2, energy: 1, isCharging: false };
    }

    createHazard(x, y, name) {
        const hazardData = drillLayouts.chipMaze.hazards[name];
        const clip = this.attachToCell(name, x - 1, y - 1, this.display);
        clip.y += hazardData.offset;
        clip.gotoAndPlay(Math.floor(Math.random() * clip.totalFrames) + 1);

        return { clip: clip, x: x, y: y, sound: hazardData.sound, soundFrames: hazardData.soundFrames, burns: hazardData.burns };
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
        const frame = this.instructions.child("animation").frame;
        if(frame >= 195 && frame <= 207) {
            this.addSpark(215, 140);
        }

        this.updateSparks();
        if(this.isKeyDown("ENTER")) {
            this.startGame();
        }
    }

    updatePlayer() {
        const player = this.player;
        const cell = { x: Math.floor(player.x / CELL), y: Math.floor(player.y / CELL) };
        const isOnCell = player.x % CELL === 0 && player.y % CELL === 0;
        const canMove = this.iris.frame >= IRIS_OPEN_FRAME;
        if(canMove) {
            this.movePlayer(cell, isOnCell);
        }

        if(isOnCell) {
            this.addStep(cell.y * COLUMNS + cell.x);
            this.checkKey(cell);
            this.checkCharger(cell);
            this.checkChips(cell);
        }

        this.checkHazards(cell);
        if(canMove && this.isAlive && !this.ended) {
            this.playHazardSounds(cell);
        }
    }

    // going in circles doesnt matter, so only the way from the last stop is kept
    addStep(step) {
        const visited = this.moves.indexOf(step, this.lastStop);
        if(visited !== -1) {
            this.moves.length = visited;
        }

        this.moves.push(step);
    }

    movePlayer(cell, isOnCell) {
        const side = this.pickSide(cell, isOnCell);
        if(isOnCell) {
            this.move = { x: 0, y: 0 };
        }

        if(side != null && (!isOnCell || !hasWall(this.maze, cell.x, cell.y, side))) {
            this.move = DIRECTIONS[side];
            this.isSideways = side === "left" || side === "right";
        }

        this.player.x += this.move.x * 4;
        this.player.y += this.move.y * 4;
    }

    pickSide(cell, isOnCell) {
        const straight = this.isSideways ? SIDEWAYS : UPRIGHT;
        const turns = this.isSideways ? UPRIGHT : SIDEWAYS;
        if(isOnCell) {
            const turn = this.findPressedSide(turns, cell);
            if(turn != null) {
                return turn;
            }
        }

        return this.findPressedSide(straight, null);
    }

    findPressedSide(sides, openFrom) {
        for(const side of sides) {
            const isOpen = openFrom == null || !hasWall(this.maze, openFrom.x, openFrom.y, side);
            if(isOpen && this.isKeyDown(side.toUpperCase())) {
                return side;
            }
        }

        return null;
    }

    checkKey(cell) {
        const key = this.maze.key;
        if(!this.isLocked || cell.x !== key.x || cell.y !== key.y) {
            return;
        }

        this.isLocked = false;
        this.lastStop = this.moves.length - 1;
        removeWall(this.maze, this.maze.lock.x, this.maze.lock.y, "down");
        this.key.gotoAndPlay("unlocked");
        this.playSound("key", { volume: 0.2 });
        this.lock.gotoAndPlay("unlocked");
        this.playSound("gate", { volume: 0.2 });
    }

    changeEnergy(amount) {
        this.energy += amount;
        setEnergy(this.player, Math.round(this.energy));
    }

    checkCharger(cell) {
        const charger = this.maze.charger;
        const isCharging = cell.x === charger.x && cell.y === charger.y;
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

    checkChips(cell) {
        for(const chip of this.chips) {
            if(chip.energy >= MAX_ENERGY) {
                continue;
            }

            const canCharge = cell.x === chip.x && cell.y === chip.y && this.energy > 1;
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
        this.lastStop = this.moves.length - 1;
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
        for(const hazard of this.hazards) {
            const closeness = hearingDistance - Phaser.Math.Distance.Between(hazard.x, hazard.y, cell.x, cell.y);
            if(closeness >= 0 && hazard.soundFrames.includes(hazard.clip.frame)) {
                this.playSound(hazard.sound, { volume: 0.05 + closeness / hearingDistance * 0.3 });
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
        const x = this.getShakeOffset();
        const y = this.getShakeOffset();
        this.display.setPosition(x, TOP + y);
        this.shaking = Math.max(this.shaking - 1, 0);
    }

    getShakeOffset() {
        if(this.shaking === 0) {
            return 0;
        }

        return Math.floor((Math.random() - 0.5) * this.shaking);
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

        for(let i = this.sparks.length - 1; i >= 0; i--) {
            if(this.sparks[i].frame >= 8) {
                this.sparks.splice(i, 1);
            }
        }

        for(const spark of this.sparks) {
            this.drawSpark(spark.x, spark.y, Math.floor(spark.frame));
        }
    }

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

function getBurningSide(hazard) {
    for(const side of Object.keys(hazard.burns)) {
        const frames = hazard.burns[side];
        if(hazard.clip.frame >= frames.from && hazard.clip.frame <= frames.to) {
            return side;
        }
    }

    return null;
}

function isBurning(hazard, cell) {
    const side = getBurningSide(hazard);
    if(side == null) {
        return false;
    }

    const direction = DIRECTIONS[side];

    return cell.x === hazard.x + direction.x && cell.y === hazard.y + direction.y;
}
