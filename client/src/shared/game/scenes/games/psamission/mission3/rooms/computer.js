import Phaser from "phaser";
import { MissionLayer } from "../../missionLayer.js";
import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

const LINE_HEIGHT = 27;
const VISIBLE_LINES = 18;
const CLOTHING_ITEMS = [
    ["Clothing Items (March 2007)", ""], ["", ""], ["Newspaper Hat", 50], ["Raincoat", 450], ["Rubber Boots", 280],
    ["Floppy Hat", 300], ["Trendy Sunglasses", 200], ["Pink Duffle Coat", 625], ["Star Necklace", 280], ["Pendant", 110],
    ["Princess Dress", 400], ["Snowflake Mask", 200], ["Tiara", 200], ["Blue Earmuffs", 250], ["Shamrock Dress", 450],
    ["Leprechaun Tuxedo", 560], ["Kimono", 460], ["Matador Outfit", 460], ["Festive Sombrero", 350], ["Fruit Headdress", 350],
    ["Flamenco Dress", 640], ["Top Hat", 350], ["Cane", 170], ["Bowtie", 50], ["Electric Guitar", 975], ["Acoustic Guitar", 700],
    ["Sunglasses", 200], ["Magenta Scarf", 150], ["Russian Hat", 600], ["Winter Boots", 450], ["Burgundy Turtleneck Sweater", 440],
    ["Green Turtleneck Sweater", 440], ["Night-Vision Goggles", 1000], ["Jester Hat", 250], ["Blue Scarf", 150],
    ["Green Toque", 120], ["Red Ball Cap", 200], ["Blue Ball Cap", 200], ["Snowshoes", 300], ["Black Sneakers", 250],
    ["Purple Hooded Sweatshirt", 400], ["Black Hooded Sweatshirt", 400], ["Hard Hat", 50], ["Roman Soldier Helmet", 800],
    ["Black Eyeglasses", 225], ["Gold Eyeglasses", 225], ["Green Necktie", 125], ["Suede Jacket", 700], ["Quilted Vest", 450],
    ["Winter Cape", 550], ["Earflap Cap", 180], ["Chef Hat", 50], ["Pizza Apron", 100], ["Blue Sneakers", 330],
    ["Coffee Apron", 100], ["Backpack", 410], ["", ""], ["", ""], ["", ""], ["Clearance Items", ""], ["", ""],
    ["Snowboard Helmet", 400], ["Parka", 500], ["Ski Goggles", 480], ["Pink Letterman Jacket", 550],
    ["Green Letterman Jacket", 550], ["Black Letterman Jacket", 550], ["Bunny Slippers", 200], ["Hockey Stick", 260],
    ["Hockey Helmet", 220]
];

const BRICK_MAPS = [
    ["0000000", "0000000", "0011100", "0111110", "0011100"],
    ["0001000", "0011100", "0111110", "0011100", "0001000"],
    ["0011100", "0100010", "0101010", "0100010", "0011100"],
    ["0000000", "0111110", "0111110", "0111110", "0011100"],
    ["1011101", "1110111", "0101010", "1110111", "1011101"],
    ["0101010", "0101010", "0101010", "0101010", "0101010", "0101010"],
    ["0000000", "0111110", "1111111", "1111111", "0111110"],
    ["1101011", "0111110", "1101011", "0111110", "1101011", "0111110"],
    ["1111111", "1111111", "1111111", "1111111", "1111111"],
    ["0111110", "1111111", "1111111", "1111111", "1111111", "0111110"]
];

export class ComputerRoom extends MissionRoom {
    create() {
        this.still = true;

        // desk
        this.add.image(0, 0, "desk");

        // screen
        this.pcScreen = this.add.sprite(627, 49, "screen/0001");

        // logo
        this.logo = this.add.sprite(917, 199, "logo/0001");

        // bootText
        this.bootText = this.addText(642, 325, "", { font: "CCFaceFrontBold", size: 36, color: "#02ca3e", align: "center", width: 750 });

        this.files = new ComputerFiles(this.scene, this.key, this.addContainer(0, 0));
        this.files.create();

        // monitor
        this.add.image(-32, -8, "monitor");

        // powerLight
        this.powerLight = this.add.sprite(282, 274, "powerLight/0001");

        // diskLight
        this.diskLight = this.add.sprite(397, 360, "diskLight/0001");
        const leftExit = this.addHitArea(-5, 65, "leftExitHit", false);
        const rightExit = this.addHitArea(1412, 65, "rightExitHit", false);
        const powerButton = this.addHitArea(354, 197, "powerButtonHit");
        const driveButton = this.addHitArea(136, 383, "driveButtonHit");

        // disk
        this.disk = this.add.sprite(-144, 405, "disk/0001");

        // Creating animations starts here
        this.createSequence("screen", 2, 72);
        this.createSequence("logo", 1, 75);
        this.createSequence("disk", 2, 15);
        // Creating animations ends here

        this.soundOnFrames(this.pcScreen, "computerOn", 2);
        this.soundOnFrames(this.pcScreen, "computerBeep", 54);

        // All interactive events start here
        powerButton.on("pointerup", () => this.pressPower());
        driveButton.on("pointerup", () => {
            this.heldAction("computer", {
                [ITEMS.nothing]: this.state.diskInComputer ? "message1" : "message2",
                [ITEMS.bootDisk]: () => this.insertDisk()
            }, "message3");
        });

        this.exitButton(leftExit, "left", () => this.game.goToRoom("office", -1860));
        this.exitButton(rightExit, "right", () => this.game.goToRoom("office", -1860));
        // All interactive events end here

        this.showBlank();
        this.showLights();
        if(!this.state.computerOn) {
            return;
        }

        this.goto(this.pcScreen, 72);
        if(this.state.diskInComputer) {
            this.showFiles();
            return;
        }

        this.blinkText("Please insert boot disk...", 20);
    }

    showBlank() {
        this.blink = null;
        this.bootText.setText("");
        this.logo.stop();
        this.logo.visible = false;
        this.files.container.visible = false;
    }

    showLights() {
        const { computerOn, diskInComputer } = this.state;
        this.goto(this.powerLight, computerOn ? 2 : 1);
        this.goto(this.diskLight, computerOn && diskInComputer ? 2 : 1);
    }

    pressPower() {
        const { state } = this;
        state.computerOn = !state.computerOn;
        this.showBlank();
        this.showLights();
        if(!state.computerOn) {
            this.goto(this.pcScreen, 1);
            return;
        }

        this.play(this.pcScreen, 2, () => this.boot());
    }

    insertDisk() {
        this.game.heldItem = ITEMS.nothing;
        this.state.diskInComputer = true;
        this.play(this.disk, 2);
        this.showLights();
        if(this.state.computerOn) {
            this.goto(this.pcScreen, 72);
            this.boot();
        }
    }

    boot() {
        this.showBlank();
        if(!this.state.diskInComputer) {
            this.blinkText("Please insert boot disk...", 20);
            return;
        }

        this.playSound("diskLoading");
        this.blinkText("Loading...", 19, 94);
    }

    blinkText(text, shownTicks, lastTick) {
        this.blink = { text: text, shownTicks: shownTicks, lastTick: lastTick, tick: 0 };
    }

    showLogo() {
        this.showBlank();
        this.logo.visible = true;
        this.play(this.logo, 1, () => this.showFiles());
    }

    showFiles() {
        this.showBlank();
        this.files.open();
    }

    tick() {
        this.files.tick();
        if(this.blink == null) {
            return;
        }

        const { text, shownTicks, lastTick, tick } = this.blink;
        this.bootText.setText(tick % 26 < shownTicks ? text : "");
        this.blink.tick++;
        if(tick === lastTick) {
            this.showLogo();
        }
    }
}

class ComputerPanel extends MissionLayer {
    label(x, y, text, color = "#ffffff") {
        return this.addText(x, y, text, { font: "sans", size: 24, color: color });
    }
}

class ComputerFiles extends ComputerPanel {
    create() {
        // filesWindow
        this.add.image(627, 49, "filesWindow");
        this.label(707, 163, "My Files");
        this.clock = this.label(1232, 104, "").setAlign("right").setFixedSize(114, 0);

        // folder
        this.folder = this.add.sprite(717, 170, "folder/0001");
        this.fileList = this.addContainer(0, 0);
        this.target = this.fileList;
        const itemsFile = this.label(786, 204, "Items");
        const combinationFile = this.label(786, 240, "Combination_Number");
        const bricksFile = this.label(786, 275, "Ice_Bricks");
        this.target = null;

        this.items = this.openPart(ClothingItems);
        this.combination = this.openPart(VaultCombination);
        this.bricks = this.openPart(IceBricks);

        // All interactive events start here
        const folderButton = this.addZone(712, 168, 145, 27);
        folderButton.on("pointerup", () => this.showList(!this.fileList.visible));
        this.openOnPress(itemsFile, this.items);
        this.openOnPress(combinationFile, this.combination);
        this.openOnPress(bricksFile, this.bricks);
        // All interactive events end here
    }

    openPart(Part) {
        const part = new Part(this.scene, this.key, this.addContainer(0, 0));
        part.create();
        part.container.visible = false;

        return part;
    }

    openOnPress(file, part) {
        file.setInteractive({ useHandCursor: true });
        file.on("pointerdown", () => {
            part.container.visible = true;
            part.open?.();
        });
    }

    showList(open) {
        this.goto(this.folder, open ? 2 : 1);
        this.fileList.visible = open;
    }

    open() {
        this.container.visible = true;
        this.showList(false);
        for(const part of [this.items, this.combination, this.bricks]) {
            part.container.visible = false;
        }

        const now = new Date();
        const minutes = String(now.getMinutes()).padStart(2, "0");
        this.clock.setText(`${now.getHours() % 12 || 12}:${minutes}`);
    }

    tick() {
        if(this.container.visible && this.bricks.container.visible) {
            this.bricks.tick();
        }
    }
}

class ComputerWindow extends ComputerPanel {
    createWindow(frame, title, titleFont) {
        this.addBlocker(677, 99, frame).alpha = 1;

        // title
        this.addText(689, 104, title, { font: titleFont, size: 24, color: "#ffffff" });
        const closeButton = this.addZone(1318, 109, 28, 28);
        closeButton.on("pointerup", () => {
            this.container.visible = false;
        });
    }
}

class VaultCombination extends ComputerWindow {
    create() {
        this.createWindow("comboWindow", "Combination_Number", "BurbankBigCondensedBlack");
        const { combination } = this.game.state;
        ["N", "E", "S", "W"].forEach((side, idx) => {
            const y = 145 + idx * 28.6;
            this.label(709, y, side, "#000000");
            this.label(741, y, combination[idx], "#000000");
        });
    }
}

class ClothingItems extends ComputerWindow {
    create() {
        this.createWindow("itemsWindow", "Items", "CCFaceFrontBold");
        this.names = this.label(709, 145, "", "#000000");
        this.prices = this.label(1069, 145, "", "#000000");

        // scrollTrack
        this.add.image(1315, 167, "scrollTrack");

        // scrollThumb
        this.thumb = this.add.image(1317, 169, "scrollThumb");
        this.thumb.setDisplaySize(29, 449 * VISIBLE_LINES / CLOTHING_ITEMS.length);
        this.lastLine = CLOTHING_ITEMS.length - VISIBLE_LINES;
        this.lineStep = (449 - this.thumb.displayHeight) / this.lastLine;

        const upButton = this.addZone(1317, 139, 30, 30);
        const downButton = this.addZone(1317, 619, 30, 30);

        // All interactive events start here
        upButton.on("pointerdown", () => this.scrollTo(this.line - 1));
        downButton.on("pointerdown", () => this.scrollTo(this.line + 1));
        this.thumb.setInteractive({ useHandCursor: true, draggable: true });
        this.thumb.on("drag", (pointer, x, y) => this.scrollTo(Math.round((y - 169) / this.lineStep)));
        // All interactive events end here

        this.scrollTo(0);
    }

    scrollTo(line) {
        this.line = Phaser.Math.Clamp(line, 0, this.lastLine);
        const shown = CLOTHING_ITEMS.slice(this.line, this.line + VISIBLE_LINES);
        this.names.setText(shown.map(([name]) => name));
        this.prices.setText(shown.map(([, price]) => price));
        this.names.setLineSpacing(LINE_HEIGHT - 28);
        this.prices.setLineSpacing(LINE_HEIGHT - 28);
        this.thumb.y = 169 + this.line * this.lineStep;
    }
}

class IceBricks extends ComputerWindow {
    create() {
        this.createWindow("gameWindow", "Ice_Bricks", "CCFaceFrontBold");
        const board = this.addContainer(787, 140);
        board.setScale(0.71);
        this.target = board;

        // gameWalls
        this.add.image(0, 0, "gameWalls");

        this.balls = [31, 57, 83].map((x) => this.add.image(x - 10, 10, "ball"));
        this.label(412, 4, "LEVEL").setAlign("right").setFixedSize(168, 0);
        this.levelNum = this.label(583, 4, "1");

        // player
        this.player = this.add.image(320, 630, "player").setOrigin(0.5, 0.5);
        this.player.setInteractive({ useHandCursor: true });

        // ball
        this.ball = this.add.image(320, 608, "ball").setOrigin(0.5, 0.5);
        this.brickHolder = this.addContainer(40, 80, board);

        // levelUpText
        this.levelUpText = this.message(142, 269, "LEVEL UP", "#ffffff", 354);

        // gameOverText
        this.gameOverText = this.message(70, 222, "", "#ffffff", 488);

        // playAgain
        this.playAgain = this.add.image(200, 383, "playAgain");
        this.playAgainText = this.label(207, 387, "PLAY AGAIN?", "#000000").setAlign("center").setFixedSize(225, 0);
        this.target = null;

        this.player.on("pointerdown", () => {
            this.moving = true;
        });

        this.playAgain.setInteractive({ useHandCursor: true });
        this.playAgain.on("pointerdown", () => this.startGame());
        this.startGame();
    }

    message(x, y, text, color, width) {
        return this.addText(x, y, text, { font: "CCFaceFrontBold", size: 48, color: color, align: "center", width: width });
    }

    startGame() {
        this.level = 1;
        this.lives = 3;
        this.levelUpTick = 0;
        this.showEnd("", "#ffffff");
        this.showLives();
        this.buildMap();
        this.resetPlayer();
    }

    showEnd(text, color) {
        this.gameOverText.setText(text).setColor(color);
        this.player.visible = text === "";
        this.ball.visible = this.player.visible;
        this.playAgain.visible = !this.player.visible;
        this.playAgainText.visible = this.playAgain.visible;
    }

    showLives() {
        this.balls.forEach((ball, idx) => {
            ball.visible = idx < this.lives;
        });
    }

    buildMap() {
        this.brickHolder.removeAll(true);
        this.target = this.brickHolder;
        BRICK_MAPS[this.level - 1].forEach((bricks, row) => {
            [...bricks].forEach((brick, col) => {
                if(brick === "1") {
                    this.add.image(col * 80, row * 30, "brick");
                }
            });
        });

        this.target = null;
        this.levelNum.setText(this.level);
    }

    resetPlayer() {
        this.moving = false;
        this.speedX = 10;
        this.speedY = -10;
        this.player.x = 320;
        this.ball.setPosition(320, 608);
    }

    tick() {
        this.levelUpTick = Math.max(0, this.levelUpTick - 1);
        this.levelUpText.visible = this.levelUpTick > 0 && this.levelUpTick % 10 > 3;
        if(!this.moving) {
            return;
        }

        const pointer = this.scene.input.activePointer;
        this.player.x = Phaser.Math.Clamp((pointer.x - 787) / 0.71, 90, 550);
        this.ball.x += this.speedX;
        this.ball.y += this.speedY;
        this.hitWalls();
        this.hitBricks();
        this.hitPlayer();
        if(this.ball.y >= 698) {
            this.loseLife();
        }

        if(this.moving && this.brickHolder.length === 0) {
            this.levelUp();
        }
    }

    hitWalls() {
        const { ball } = this;
        if(ball.x + 10 >= 600) {
            ball.x -= 10;
            this.speedX *= -1;
        }

        if(ball.x - 10 <= 40) {
            ball.x += 10;
            this.speedX *= -1;
        }

        if(ball.y - 10 <= 60) {
            ball.y += 10;
            this.speedY *= -1;
        }
    }

    hitPlayer() {
        const { ball, player } = this;
        if(Math.abs(ball.x - player.x) > 60 || Math.abs(ball.y - player.y) > 20) {
            return;
        }

        const offset = (ball.x - player.x) / 100;
        this.speedY = -10 - Math.abs(offset) * 10;
        this.speedX = offset * 20;
    }

    hitBricks() {
        const { ball } = this;
        const ballArea = new Phaser.Geom.Rectangle(ball.x - 50, ball.y - 90, 20, 20);
        for(const brick of [...this.brickHolder.list]) {
            const touches = (x, y, width, height) => Phaser.Geom.Rectangle.Overlaps(ballArea, new Phaser.Geom.Rectangle(brick.x + x, brick.y + y, width, height));
            const topOrBottom = touches(0, 0, 80, 4) || touches(0, 26, 80, 4);
            if(topOrBottom) {
                this.speedY *= -1;
                brick.destroy();
                continue;
            }

            if(touches(0, 0, 4, 30) || touches(76, 0, 4, 30)) {
                this.speedX *= -1;
                brick.destroy();
            }
        }
    }

    loseLife() {
        this.resetPlayer();
        this.lives--;
        this.showLives();
        if(this.lives === 0) {
            this.showEnd("GAME\nOVER", "#ff0000");
        }
    }

    levelUp() {
        this.resetPlayer();
        this.level++;
        if(this.level > BRICK_MAPS.length) {
            this.levelNum.setText(0);
            this.showEnd("GAME\nCOMPLETE", "#ffffff");
            return;
        }

        this.levelUpTick = 30;
        this.buildMap();
    }
}
