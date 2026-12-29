const SCROLL_STEP = 0.1;
const SCROLL_TOP = -69.65;
const SCROLL_BOTTOM = 234.1;
const MAX_LIKES = 99999;
const BUBBLE_HIDDEN_Y = -20;
const BUBBLE_SHOWN_Y = -69;
const BUBBLE_TIME = 1000;
const BUBBLE_MOVE_TIME = 400;

// some buttons sit inside of a clip that changes frames

export function onClick(clip, callback) {
    const button = clip.children.find((child) => child.kind === "button") ?? clip;
    button.onRelease = callback;
}

export function setupPlayButton(button, isPlaying, callback) {
    button.gotoAndStop(isPlaying ? "finish" : "record");
    onClick(button, callback);
}

export class ScrollBar {
    constructor(control, content, areaHeight) {
        this.bar = control.child("scrollBar");
        this.drag = this.bar.child("button_drag");
        this.content = content;
        this.areaHeight = areaHeight;
        this.contentHeight = 0;
        this.scrolled = 0;
        this.dragStart = null;

        this.bar.child("button_up").onRelease = () => this.scrollTo(this.scrolled - SCROLL_STEP);
        this.bar.child("button_down").onRelease = () => this.scrollTo(this.scrolled + SCROLL_STEP);
        this.drag.onPress = () => {
            this.dragStart = this.bar.mouse.y - this.drag.y;
        };
        this.drag.onRelease = () => this.drop();
        this.drag.onReleaseOutside = () => this.drop();
    }

    setHeight(contentHeight) {
        this.contentHeight = contentHeight;
        this.scrollTo(this.scrolled);
    }

    scrollTo(scrolled) {
        const hidden = Math.max(0, this.contentHeight - this.areaHeight);
        this.scrolled = hidden === 0 ? 0 : Math.min(Math.max(scrolled, 0), 1);
        this.content.y = -hidden * this.scrolled;
        this.drag.y = SCROLL_TOP + (SCROLL_BOTTOM - SCROLL_TOP) * this.scrolled;
    }

    drop() {
        this.dragStart = null;
    }

    update() {
        if(this.dragStart != null) {
            this.scrollTo((this.bar.mouse.y - this.dragStart - SCROLL_TOP) / (SCROLL_BOTTOM - SCROLL_TOP));
        }
    }
}

export class LikesButton {
    constructor(scene, clip, onLike) {
        this.scene = scene;
        this.clip = clip;
        this.onLike = onLike;
        this.canLike = false;
        this.bubble = clip.child("notificationBubble");
        this.bubble.y = BUBBLE_HIDDEN_Y;
        this.bubble.alpha = 0;

        const button = clip.child("button");
        button.onRollOver = () => this.showState(this.canLike ? "Over" : "Idle");
        button.onPress = () => this.showState(this.canLike ? "Down" : "Idle");
        button.onRollOut = () => this.showNormal();
        button.onReleaseOutside = () => this.showNormal();
        button.onRelease = () => this.click();
    }

    show({ likes, canLike }) {
        this.canLike = canLike;
        this.clip.child("count").setText(`${Math.min(likes, MAX_LIKES)}${likes > MAX_LIKES ? "+" : ""}`);
        this.showNormal();
    }

    showNormal() {
        this.showState(this.canLike ? "Active" : "Idle");
    }

    showState(state) {
        this.clip.child("button").gotoAndStop(state);
        this.clip.child("label").gotoAndStop(state);
    }

    click() {
        if(!this.canLike) {
            this.showBubble(this.scene.ui.strings["likes.alreadyliked"]);
            return;
        }

        this.canLike = false;
        this.showNormal();
        this.onLike();
    }

    showBubble(text) {
        const { bubble, scene } = this;
        bubble.child("txt_NoteText").setText(text);
        scene.tweens.killTweensOf(bubble);
        scene.tweens.add({
            targets: bubble,
            y: BUBBLE_SHOWN_Y,
            alpha: 1,
            duration: BUBBLE_MOVE_TIME,
            ease: "Quad.easeOut",
            hold: BUBBLE_TIME,
            yoyo: true
        });
    }
}
