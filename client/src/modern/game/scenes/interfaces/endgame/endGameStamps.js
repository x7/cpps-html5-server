import Phaser from "phaser";
import stampsData from "../../../gamedata/interfaces/stamps.json";

export const PANE_X = 403;
export const PANE_WIDTH = 720;
const STAMP_WIDTH = 80;
const MAX_VISIBLE = 9;
const NOT_EARNED_TINT = 0x9999dd;

const stampInfo = new Map();

function indexStamps(category) {
    for(const stamp of category.stamps ?? []) {
        stampInfo.set(stamp.id, stamp);
    }

    for(const child of category.categories ?? []) {
        indexStamps(child);
    }
}

indexStamps(stampsData);

export function setupStamps(scene, hasStamps) {
    const view = scene.endView;
    for(const piece of [view.ratio, view.pane, view.scrollLeft, view.scrollRight]) {
        piece.visible = hasStamps;
    }

    if(!hasStamps) {
        return;
    }

    const stamps = getStampList(scene.packet);
    stamps.forEach((stamp, index) => addStamp(scene, stamp, index));

    const canScroll = stamps.length > MAX_VISIBLE;
    view.scrollLeft.visible = canScroll;
    view.scrollRight.visible = canScroll;
    view.scrollLeft.alpha = 0.5;
    scene.paneMin = PANE_X + PANE_WIDTH - STAMP_WIDTH * stamps.length;
}

export function scrollStamps(scene, direction) {
    const view = scene.endView;
    if(!view.scrollLeft.visible) {
        return;
    }

    if(direction < 0) {
        view.scrollRight.alpha = 1;
        if(view.pane.x >= PANE_X - STAMP_WIDTH) {
            view.pane.x = PANE_X;
            view.scrollLeft.alpha = 0.5;
            return;
        }

        view.pane.x += STAMP_WIDTH;
        return;
    }

    view.scrollLeft.alpha = 1;
    if(view.pane.x <= scene.paneMin + STAMP_WIDTH) {
        view.pane.x = scene.paneMin;
        view.scrollRight.alpha = 0.5;
        return;
    }

    view.pane.x -= STAMP_WIDTH;
}

function getStampList(packet) {
    const earned = packet.stamps ?? [];
    const owned = packet.ownedStamps ?? [];
    const list = (packet.gameStampList ?? []).map((id) => {
        const info = stampInfo.get(id) ?? { name: "", description: "", member: false, rank: 0 };
        let state = owned.includes(id) ? "owned" : "default";
        if(earned.includes(id)) {
            state = "justEarned";
        }

        return { id: id, state: state, name: info.name, description: info.description, member: info.member, rank: info.rank };
    });

    const byRank = (stamp, otherStamp) => stamp.rank - otherStamp.rank;
    const first = list.filter((stamp) => stamp.state === "justEarned").sort(byRank);
    const rest = list.filter((stamp) => stamp.state !== "justEarned").sort(byRank);

    return [...first, ...rest];
}

function addStamp(scene, stamp, index) {
    const x = index * STAMP_WIDTH + STAMP_WIDTH / 2;
    if(stamp.state !== "default") {
        const burst = scene.add.sprite(x, 0, "endgame", "stampBurst:0");
        burst.play("endgame_stampBurst");
        scene.endView.pane.add(burst);
    }

    const icon = scene.add.image(x, 0, "endgameStamps", String(stamp.id));
    scene.endView.pane.add(icon);

    if(stamp.state === "default") {
        const shade = scene.add.image(x, 0, "endgameStamps", String(stamp.id));
        shade.setTint(NOT_EARNED_TINT);
        shade.setTintMode(Phaser.TintModes.FILL);
        shade.setAlpha(0.7);
        scene.endView.pane.add(shade);
    }

    icon.setInteractive({ pixelPerfect: true });
    icon.on("pointerover", () => {
        if(isStampShown(scene, icon)) {
            showTooltip(scene, stamp, icon);
        }
    });
    icon.on("pointerout", () => {
        scene.endView.tooltip.visible = false;
    });
}

function isStampShown(scene, image) {
    const x = scene.endView.pane.x + image.x;

    return x > PANE_X && x < PANE_X + PANE_WIDTH;
}

function showTooltip(scene, stamp, image) {
    const tip = scene.endView.tooltip;
    tip.setPosition(scene.endView.pane.x + image.x - 101, scene.endView.pane.y - 208);
    tip.getByName("title").setText(stamp.name);
    tip.getByName("description").setText(stamp.description);
    tip.getByName("member").visible = stamp.member;
    tip.visible = true;
}
