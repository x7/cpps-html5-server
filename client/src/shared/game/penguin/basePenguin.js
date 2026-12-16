import { WORLD_SLOTS, getEmptyItems, loadSpriteItem } from "./clothingHelper.js";
import { createFreeItemClock, getItemFrameFor } from "./frameHelper.js";
import { getRoomDepth } from "../roomDepth.js";

const PLAYER_DEPTH = 901;

export class BasePenguin {
    constructor(username) {
        this.username = username;
        this.color = 1;
        this.member = true;
        this.membershipBadge = 1;
        this.items = getEmptyItems();
        this.clothing = {};
        this.itemTick = { pose: null, count: 1 };
        this.freeClock = null;
        this.penguinContainer = null;
        this.labels = null;
        this.bubbles = null;
        this.body = null;
        this.overlay = null;
    }

    isLocalPlayer() {
        return false;
    }

    hasSpecialBody() {
        return false;
    }

    setVisible(visible) {
        if(this.penguinContainer == null) {
            return;
        }

        this.penguinContainer.visible = visible;
        this.labels.visible = visible;
        this.bubbles.visible = visible;
        this.body.input.enabled = visible;
    }

    createClothing(scene, scale = 1) {
        this.clothing = {};
        for(const slot of WORLD_SLOTS) {
            const sprite = scene.add.sprite(0, 0, "penguin", "penguin/body/0");
            sprite.setScale(scale);
            sprite.visible = false;
            sprite.slot = slot;
            this.penguinContainer.add(sprite);
            this.clothing[slot] = sprite;
            this.applyItem(slot);
        }

        this.body.on("animationstart", this.restartClothing, this);
        this.body.on("animationrestart", this.restartClothing, this);
        this.body.on("animationupdate", this.syncClothing, this);
        this.freeClock = createFreeItemClock(scene, this);
    }

    applyItem(slot) {
        const sprite = this.clothing[slot];
        const itemId = this.items[slot];
        sprite.visible = false;
        if(!itemId || this.hasSpecialBody()) {
            return;
        }

        loadSpriteItem(sprite.scene, itemId, () => {
            if(this.items[slot] !== itemId || sprite.scene == null) {
                return;
            }

            sprite.setTexture(`clothing_${itemId}`);
            sprite.itemId = itemId;
            this.syncSlot(sprite);
        });
    }

    syncSlot(sprite) {
        if(sprite == null || sprite.itemId == null || this.items[sprite.slot] !== sprite.itemId) {
            return;
        }

        const frame = getItemFrameFor(this, sprite);
        sprite.visible = frame != null;
        if(frame != null) {
            sprite.setFrame(frame);
        }
    }

    getItems() {
        return this.items;
    }

    setItems(items) {
        this.items = { ...getEmptyItems(), ...items };
    }

    setItem(slot, itemId) {
        if(slot === "color") {
            this.setColor(itemId);
            return;
        }

        this.items[slot] = itemId;
        if(this.penguinContainer == null || this.clothing[slot] == null) {
            return;
        }

        this.applyItem(slot);
        this.refreshAction();
    }

    getPenguinContainer() {
        return this.penguinContainer;
    }

    getUsername() {
        return this.username;
    }

    getColor() {
        return this.color;
    }

    isMember() {
        return this.member;
    }

    setMember(member) {
        this.member = member;
    }

    getMembershipBadge() {
        return this.membershipBadge;
    }

    setMembershipBadge(badge) {
        this.membershipBadge = badge ?? 1;
    }

    getX() {
        return this.penguinContainer.x;
    }

    setX(x) {
        this.penguinContainer.x = x;
        this.labels.x = x;
        this.bubbles.x = x;
    }

    getY() {
        return this.penguinContainer.y;
    }

    setY(y) {
        this.penguinContainer.y = y;
        this.labels.y = y;
        this.bubbles.y = y;
        this.updateDepth();
    }

    updateDepth() {
        this.penguinContainer.setDepth(getRoomDepth(this.getY(), PLAYER_DEPTH));
    }
}
