import Phaser from "phaser";
import { PhoneInventory } from "../mission3/interface.js";
import { currentFrame, MissionLayer } from "../missionLayer.js";
import { MissionMap } from "../missionMap.js";
import { MissionPhoneMessage } from "../missionSpeech.js";
import { ITEMS } from "./items.js";

const PAPERS = [ITEMS.paper1, ITEMS.paper2, ITEMS.paper3, ITEMS.paper4];
const MOUSE_SCALE = 0.78;
const RUB_TICKS = 100;

export class Mission11Map extends MissionMap {
    createPlaces() {
        const { game } = this;
        this.addPlace("skiVillageButton", [503, 258], [503, 197], () => game.goToRoom("skivillage", -1140));
        this.addPlace("beachButton", [299, 386], [299, 257], () => game.goToRoom("beach", -340));
        this.addPlace("dockButton", [447, 517], [315, 474], () => game.goToRoom("dock", -2940));
        this.addPlace("townButton", [586, 489], [532, 389], () => game.goToRoom("town", -550));

        // mineShackLabel
        this.mineShackLabel = this.add.image(952, 125, "mineShackButton");
        this.mineShackLabel.visible = false;
        this.mineShackButton = this.addPlace("mineShackButton", [952, 125], [904, 125], () => game.goToRoom("mineshack", -1620));

        this.addPlace("closeButton", [1238, 71], [1241, 73], () => this.close());
    }

    open() {
        super.open();
        const { tracedLocation } = this.game.state;
        this.mineShackLabel.visible = tracedLocation;
        this.mineShackButton.visible = tracedLocation;
    }

    close() {
        super.close();
        this.mineShackLabel.visible = false;
    }

    mapLocked() {
        if(!this.game.state.inHerbCamp) {
            return false;
        }

        this.game.showMessage("herbDesk", "message1");

        return true;
    }
}

export class Mission11Inventory extends PhoneInventory {
    useItem(slot, slotItem) {
        if(slotItem === ITEMS.goggles) {
            this.game.showMessage("inventory", "message4");
            return;
        }

        if(this.isPair(slotItem, ITEMS.cleaningKit, ITEMS.dirtyDisc)) {
            this.takeBoth(slot);
            this.game.shell.missionLayer.cleaner.open();

            return;
        }

        const pile = this.combinePapers(slotItem);
        if(pile != null) {
            this.swapWithSlot(slot, ITEMS.nothing, pile);
            this.playSound("placeobject");
            this.showDirections(pile === ITEMS.directions);

            return;
        }

        super.useItem(slot, slotItem);
    }

    combinePapers(slotItem) {
        const pair = [this.game.heldItem, slotItem];
        const papers = pair.filter((item) => PAPERS.includes(item)).length;
        if(papers === 2) {
            return ITEMS.twoPapers;
        }

        if(papers === 1 && pair.includes(ITEMS.twoPapers)) {
            return ITEMS.threePapers;
        }

        const isWholePage = papers === 1 && pair.includes(ITEMS.threePapers);

        return isWholePage || pair.every((item) => item === ITEMS.twoPapers) ? ITEMS.directions : null;
    }

    placedItem(item) {
        if(item === ITEMS.directions) {
            this.showDirections(true);
        }
    }

    takeOut(slot, item) {
        super.takeOut(slot, item);
        if(item === ITEMS.directions) {
            this.showDirections(false);
        }
    }

    removeItem(item) {
        const slot = this.slots.find((entry) => currentFrame(entry) === item);
        if(slot == null) {
            return;
        }

        this.goto(slot, ITEMS.nothing);
        slot.gridItem = ITEMS.nothing;
        this.game.inventoryNum--;
    }

    showDirections(visible) {
        this.game.shell.missionLayer.showDirections(visible);
    }
}

export class Mission11PhoneMessage extends MissionPhoneMessage {
    createBubbles() {
        super.createBubbles();
        this.avatar.labels = { talking: 2, phoneBad: 3, searching: 4 };
    }

    layout() {
        const { frames, linePos } = this.game.talk;
        const pose = frames[linePos];
        this.goto(this.avatar, pose);
        if(pose === "searching") {
            this.game.state.computerHacked = true;
            this.scrambleRoomName();
        }
    }

    scrambleRoomName() {
        const { shell, mission, state } = this.game;
        if(!state.computerHacked || this.scrambling?.getRemaining() > 0) {
            return;
        }

        shell.spyPhone.showRoomName(Phaser.Math.RND.pick(mission.spyPhoneLocations).name);
        this.scrambling = this.scene.time.delayedCall(Phaser.Math.Between(2, 10) * 100, () => this.scrambleRoomName());
    }
}

export class Mission11ShellLayer extends MissionLayer {
    create() {
        this.createDirections();
        this.createNote();
        this.cleaner = new DiscCleaner(this.scene, "shell", this.addContainer(0, 0));
        this.cleaner.create();

        // Creating animations starts here
        this.createAnimation("gPhone/0002", 75);
        this.createAnimation("gPhone/0003", 130, 0);
        this.createAnimation("gPhone/0004", 30);
        // Creating animations ends here
    }

    createDirections() {
        // directionsIcon
        this.directionsIcon = this.addContainer(160, 45);
        this.directionsIcon.angle = -15;
        this.directionsIcon.visible = false;
        this.target = this.directionsIcon;
        const iconButton = this.addButton("directionsIcon", [-2, -2], [-6, -6]);

        // directions
        this.directions = this.addContainer(0, 0);
        this.directions.visible = false;
        this.target = this.directions;
        this.addZone(0, 0, 1520, 960, false);

        // directionsPage
        const page = this.add.image(490, 205, "directionsPage");
        page.setDisplayOrigin(7, 5).setAngle(-6);

        // directionsClose
        const closeHolder = this.addContainer(974, 183, this.directions);
        closeHolder.setScale(0.57);
        this.target = closeHolder;
        const closeButton = this.addButton("directionsClose", [-28, -28], [-28, -28], [-25, -26]);
        this.target = null;

        iconButton.on("pointerup", () => this.openDirections());
        closeButton.on("pointerup", () => {
            this.playSound("switch");
            this.directions.visible = false;
        });
    }

    createNote() {
        // note
        this.note = this.addContainer(0, 0);
        this.note.visible = false;
        this.target = this.note;
        this.addZone(0, 0, 1520, 960, false);

        // notePage
        this.add.image(482, 33, "notePage").setScale(0.85);
        const closeZone = this.addZone(518, 165, 457, 694);
        this.target = null;

        closeZone.on("pointerup", () => {
            this.note.visible = false;
            this.game.scrollable = true;
        });
    }

    openNote() {
        this.note.visible = true;
        this.game.scrollable = false;
    }

    openDirections() {
        const { game } = this;
        if(!game.emptyHanded) {
            game.showMessage("misc", "message6");
            return;
        }

        if(game.mapOn && !game.talk.havingConv) {
            this.playSound("map", 1, 75);
            this.directions.visible = true;
        }
    }

    showDirections(visible) {
        this.directionsIcon.visible = visible;
        if(!visible) {
            this.directions.visible = false;
        }
    }

    tick() {
        this.cleaner.tick();
    }
}

class DiscCleaner extends MissionLayer {
    create() {
        this.container.visible = false;

        // background
        this.place(this.scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4)).setInteractive();

        // disc
        const disc = this.add.image(487, 155, "disc");

        // scratches
        this.scratches = this.add.image(574, 206, "scratches");

        // bottleShadow
        this.add.image(1309, 90, "bottleShadow");

        // clothShadow
        this.add.image(1288, 416, "clothShadow");

        // bottleIcon
        this.bottleIcon = this.add.sprite(1309, 91, "bottleIcon/0001");

        // clothIcon
        this.clothIcon = this.add.sprite(1288, 416, "clothIcon/0002");

        // shine
        this.shine = this.add.sprite(491, 146, "shine/0001");

        const bottleButton = this.addZone(1307, 49, 154, 294);
        const clothButton = this.addZone(1291, 389, 196, 222);

        // foamHolder
        this.foamHolder = this.addContainer(0, 0);
        const discMask = this.add.image(490, 160, "discMask");
        discMask.visible = false;
        this.foamHolder.enableFilters();
        this.foamHolder.filters.external.addMask(discMask);

        const leaveLeft = this.addZone(0, 0, 140, 959);
        const leaveRight = this.addZone(1380, 639, 140, 320);

        // cloth
        this.cloth = this.add.image(0, 0, "cloth");
        this.cloth.setDisplayOrigin(161, 56).setScale(MOUSE_SCALE);

        // bottle
        this.bottle = this.add.sprite(0, 0, "bottle/0001");
        this.bottle.setDisplayOrigin(224, 107).setScale(MOUSE_SCALE);

        // Creating animations starts here
        this.createSequence("bottle", 2, 11, { rewind: true });
        this.createSequence("shine", 2, 59);
        // Creating animations ends here

        // Setting all interactives sprites starts here
        this.makeClickable(disc, false);
        // Setting all interactives sprites ends here

        // All interactive events start here
        disc.on("pointerup", () => this.lookAtDisc());
        bottleButton.on("pointerup", () => this.clickTool("bottle", this.canSpray, "message3"));
        clothButton.on("pointerup", () => this.clickTool("cloth", !this.canSpray, "message2"));
        leaveLeft.on("pointerup", () => this.close(ITEMS.dirtyDisc));
        leaveRight.on("pointerup", () => this.close(ITEMS.dirtyDisc));
        this.scene.input.on("pointerdown", (pointer) => this.spray(pointer));
        // All interactive events end here
    }

    get canSpray() {
        return this.foamCount < this.foamNeeded;
    }

    open() {
        const { game } = this;
        game.shell.spyPhone.close();
        game.invOn = false;
        game.codeOn = false;
        game.mapOn = false;
        game.scrollable = false;

        this.foamCount = 0;
        this.foamNeeded = Phaser.Math.Between(5, 7);
        this.isClean = false;
        this.foamHolder.removeAll(true);
        this.foamHolder.alpha = 1;
        this.scratches.alpha = 1;
        this.goto(this.bottleIcon, 1);
        this.goto(this.clothIcon, 2);
        this.goto(this.shine, 1);
        this.holdTool(null);
        this.rubSound = this.scene.playSound("rub", 99999, 0);
        this.container.visible = true;
    }

    close(disc) {
        const { game } = this;
        this.container.visible = false;
        this.rubSound?.stop();
        this.rubSound?.destroy();
        this.rubSound = null;
        game.lockControls(false);
        game.heldItem = disc;
        game.putItemInInventory(ITEMS.cleaningKit);
        game.updateInventoryRows();
    }

    lookAtDisc() {
        if(this.tool == null && !this.isClean) {
            this.game.showMessage("DVD", this.canSpray ? "message5" : "message4");
        }
    }

    clickTool(tool, isUseful, message) {
        if(this.tool === tool) {
            this.holdTool(null);
            this.playSound("placeobject");

            return;
        }

        if(!isUseful) {
            this.game.showMessage("DVD", message);
            return;
        }

        this.holdTool(tool);
        this.playSound("getobject");
    }

    holdTool(tool) {
        this.tool = tool;
        this.bottle.visible = tool === "bottle";
        this.bottleIcon.visible = tool !== "bottle";
        this.cloth.visible = tool === "cloth";
        this.clothIcon.visible = tool !== "cloth";
    }

    spray({ x, y }) {
        if(!this.container.visible || this.tool !== "bottle") {
            return;
        }

        this.play(this.bottle, 2);
        this.scene.time.delayedCall(292, () => this.addFoam(x - 150, y - 10));
    }

    addFoam(x, y) {
        // foam
        this.target = this.foamHolder;
        this.add.image(x - 83, y - 90, "foam");
        this.target = null;

        if(Phaser.Math.Distance.Between(x, y, 770, 440) > 294) {
            return;
        }

        this.foamCount++;
        if(this.canSpray) {
            return;
        }

        this.goto(this.clothIcon, 1);
        this.goto(this.bottleIcon, 2);
        this.game.showMessage("DVD", "message1");
    }

    tick() {
        if(!this.container.visible) {
            return;
        }

        const { x, y } = this.scene.input.activePointer;
        this.bottle.setPosition(x, y);
        this.cloth.setPosition(x, y);

        const isRubbing = this.tool === "cloth" && Phaser.Math.Distance.Between(x, y, 770, 440) <= 280;
        this.rubSound?.setVolume(isRubbing ? 0.7 : 0);
        if(isRubbing) {
            this.rubDisc();
        }
    }

    rubDisc() {
        this.scratches.alpha -= 1 / RUB_TICKS;
        this.foamHolder.alpha -= 1.2 / RUB_TICKS;
        if(this.scratches.alpha > 0 || this.isClean) {
            return;
        }

        this.isClean = true;
        this.play(this.shine, 2);
        this.game.showMessage("DVD", "message6");
        this.game.lockControls(true);
        this.scene.time.delayedCall(3000, () => this.close(ITEMS.cleanDisc));
    }
}

export function divertTransporter(game, place) {
    const { state, mission, curLocation } = game;
    if(state.endScene) {
        game.showMessage("misc", "message33");
        return true;
    }

    if(state.inHerbCamp) {
        game.showMessage("herbDesk", "message1");
        return true;
    }

    const isSafeWay = place === "hq" && ["sportshop", "gadgetroom"].includes(curLocation);
    if(!state.computerHacked || isSafeWay) {
        return false;
    }

    const { file, x } = Phaser.Math.RND.pick(mission.spyPhoneLocations);
    game.goToRoom(file, x);
    game.showMessage("misc", "message31");

    return true;
}
