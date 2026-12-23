import { COMMON_ITEMS } from "./missionItems.js";
import { MissionTalk } from "./missionTalk.js";

const SCROLL_STEP = 40;
const STAGE_WIDTH = 760;
const STAGE_HEIGHT = 480;
const FULL_INVENTORY = 18;

export class MissionGame {
    constructor(scene, mission) {
        this.scene = scene;
        this.mission = mission;
        this.state = mission.createState();
        this.shell = null;
        this.room = null;
        this.talk = new MissionTalk(this);

        this.curLocation = null;
        this.prevLocation = null;
        this.prevX = 0;
        this.fixedRoom = false;
        this.scrollable = true;
        this.vertscrollable = false;
        this.leftscroll = false;
        this.rightscroll = false;
        this.upscroll = false;
        this.downscroll = false;
        this.invOn = true;
        this.codeOn = true;
        this.mapOn = true;
        this.inventoryNum = 0;
        this.inventoryRows = 0;
        this.roomChoice = 0;
        this.phoneCall = null;
        this.arrivalTalk = null;
        this.lastFrames = {};
    }

    get heldItem() {
        return this.shell.cursor.item;
    }

    set heldItem(item) {
        this.shell.cursor.setItem(item);
    }

    get emptyHanded() {
        return this.heldItem === COMMON_ITEMS.nothing;
    }

    start() {
        const items = this.mission.goggles && this.scene.ownsItem(102) ? [2, 7] : [2];
        this.shell.inventory.build(items);
        this.inventoryNum = items.length;
        this.updateInventoryRows();
        this.goToRoom(this.mission.firstRoom, this.mission.startX, 0, true);
    }

    showMessage(group, key) {
        this.shell.messageBox.show(this.mission.messages[group]?.[key] ?? "");
    }

    lockControls(locked) {
        this.talk.lockConv = locked;
        if(locked) {
            this.shell.blocker.visible = true;
            this.invOn = false;
            this.codeOn = false;
            this.scrollable = false;
            this.vertscrollable = false;
            this.mapOn = false;

            return;
        }

        this.shell.blocker.visible = false;
        this.invOn = true;
        this.codeOn = true;
        if(!this.fixedRoom) {
            this.scrollable = true;
        }

        this.mapOn = true;
    }

    swapItem(holding, newItem) {
        if(this.inventoryNum === FULL_INVENTORY) {
            this.showMessage("misc", "message1");
            return false;
        }

        if(this.heldItem !== holding) {
            this.showMessage("misc", "message7");
            return false;
        }

        this.heldItem = newItem;
        this.scene.playSound("getobject");

        return true;
    }

    putItemInInventory(item) {
        if(this.shell.inventory.hasItem(item)) {
            return;
        }

        if(this.shell.inventory.putItem(item)) {
            this.inventoryNum++;
        }
    }

    updateInventoryRows() {
        const lowestRow = this.shell.inventory.lowestUsedRow();
        this.inventoryRows = 0;
        if(lowestRow === 2 || this.inventoryNum >= 12) {
            this.inventoryRows = 2;
            return;
        }

        if(lowestRow === 1 || this.inventoryNum >= 6) {
            this.inventoryRows = 1;
        }
    }

    goToRoom(where, x = 0, y = 0, keepSounds = false) {
        this.talk.stop();
        this.shell.map.close();
        if(where === this.curLocation) {
            this.showMessage("misc", "message4");
            return;
        }

        this.arrivalTalk = null;
        this.prevX = this.shell.screen.x / 2;
        this.prevLocation = this.curLocation;
        if(!keepSounds) {
            this.scene.stopAllSounds();
        }

        this.scrollable = true;
        this.vertscrollable = false;
        this.curLocation = where;
        this.invOn = true;
        this.codeOn = true;
        this.shell.setScreenPosition(x, y);
        this.scene.enterRoom(where);
    }

    talkOnArrival(delay, character, line) {
        this.arrivalTalk = { delay: delay, character: character, line: line };
    }

    arrive(room) {
        this.room = room;
        room.enter();
        if(this.arrivalTalk == null) {
            return;
        }

        const { delay, character, line } = this.arrivalTalk;
        this.arrivalTalk = null;
        room.startDialogAfter(delay, character, line);
    }

    transporterBroken(place) {
        if(this.mission.divertTransporter?.(this, place)) {
            return true;
        }

        if(!this.mission.transporterBroken?.(this.state)) {
            return false;
        }

        this.showMessage("inventory", "message10");

        return true;
    }

    goToHQ() {
        if(this.transporterBroken("hq")) {
            return;
        }

        if(this.mission.rooms.hq == null) {
            this.showMessage("misc", "message10");
            return;
        }

        this.goToRoom("hq", -1850);
    }

    ringPhone(character, line) {
        this.lockControls(true);
        this.phoneCall = { character: character, line: line };
        this.shell.inventory.ringPhone(true);
    }

    answerPhone() {
        const { character, line } = this.phoneCall;
        this.phoneCall = null;
        this.shell.inventory.ringPhone(false);
        this.talk.startDialog(character, line, true);
    }

    changeRoomChoice(step) {
        const locations = this.mission.spyPhoneLocations;
        this.roomChoice = (this.roomChoice + step + locations.length) % locations.length;
        this.shell.spyPhone.showRoomName(locations[this.roomChoice].name);
    }

    joinSpyPhoneRoom() {
        if(this.transporterBroken()) {
            return;
        }

        const { file, x = 0, y = 0 } = this.mission.spyPhoneLocations[this.roomChoice];
        this.goToRoom(file, x, y);
    }

    tick() {
        this.scroll();
        this.talk.tick();
    }

    scroll() {
        if(this.room == null) {
            return;
        }

        const screen = this.shell.screen;
        if(this.scrollable) {
            this.scrollSideways(screen);
        }

        if(!this.vertscrollable) {
            return;
        }

        const bottom = -2 * (this.room.height - STAGE_HEIGHT);
        if(this.upscroll && screen.y < 0) {
            screen.y = Math.min(0, screen.y + SCROLL_STEP);
        }

        if(this.downscroll && screen.y > bottom) {
            screen.y = Math.max(bottom, screen.y - SCROLL_STEP);
        }
    }

    stopScrolling() {
        this.leftscroll = false;
        this.rightscroll = false;
        this.upscroll = false;
        this.downscroll = false;
    }

    scrollSideways(screen) {
        if(this.room.loops) {
            this.scrollAround(screen);
            return;
        }

        const right = -2 * (this.room.width - STAGE_WIDTH);
        if(this.leftscroll && screen.x < 0) {
            screen.x = Math.min(0, screen.x + SCROLL_STEP);
        }

        if(this.rightscroll && screen.x > right) {
            screen.x = Math.max(right, screen.x - SCROLL_STEP);
        }
    }

    scrollAround(screen) {
        const roomWidth = this.room.width * 2;
        if(this.leftscroll) {
            screen.x += SCROLL_STEP;
        }

        if(this.rightscroll) {
            screen.x -= SCROLL_STEP;
        }

        if(screen.x < -roomWidth) {
            screen.x += roomWidth;
        }

        if(screen.x > 0) {
            screen.x -= roomWidth;
        }
    }
}
