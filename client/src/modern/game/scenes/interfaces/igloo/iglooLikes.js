import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { SCENE_ROOM_IGLOO, getRoomScene } from "../../../../../shared/game/igloo/iglooHelper.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { sendGetIglooLikesPacket, sendLikeIglooPacket } from "../../../../network/packets/world/iglooPacket";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { isFriend } from "../friends/friendsHelper";
import { addLikeToList, createLikeList, setLikeList, updateLikeList } from "./iglooLikeList.js";

const COME_BACK_TOMORROW = "Come back tomorrow to Like this again!";
const MAX_SHOWN_LIKES = 99999;
const COUNT_WIDTH = 64;
const LIKE_COLOR = "#ffffff";
const LIKED_COLOR = "#0280cd";

const BUBBLE_Y = 100;
const BUBBLE_RISE = 40;
const BUBBLE_TIME = 1000;

export function queueIglooLikes(scene) {
    scene.assetManager.load({ scene, type: ASSET_TYPES.MULTIATLAS, name: "igloolikes", paths: ["assets/interfaces/igloolikes/igloolikes.json"] });

    for(const font of ["cpMyriadProReg", "cpMyriadProSmBold"]) {
        scene.assetManager.load({ scene, type: ASSET_TYPES.FONT, name: font, paths: [`assets/fonts/${font}.ttf`] });
    }
}

export function isInIgloo() {
    return getRoomScene(ClientPenguin.getClient().getCurrentRoom()) === SCENE_ROOM_IGLOO;
}

export function createIglooLikes(scene) {
    scene.iglooLikes = null;
    if(!isInIgloo()) {
        return;
    }

    // iglooLikes
    const iglooLikes = scene.add.container(0, 0);
    iglooLikes.visible = false;

    const view = { scene, container: iglooLikes, nextLikeAt: 0, liked: false };
    createLikeButton(view);
    view.list = createLikeList(scene, iglooLikes);
    createBubble(view);
    scene.iglooLikes = view;

    const update = (time, delta) => {
        showLiked(view, Date.now() < view.nextLikeAt);
        updateLikeList(view.list, delta);
    };

    scene.events.on("update", update);
    scene.events.once("shutdown", () => {
        scene.events.off("update", update);
        scene.iglooLikes = null;
    });

    sendGetIglooLikesPacket();
}

export function showIglooLikes(scene, packet) {
    const view = scene?.iglooLikes;
    if(view == null) {
        return;
    }

    const friends = packet.players.filter((player) => isFriend(player.username));
    const others = packet.players.filter((player) => !friends.includes(player));

    view.layoutId = packet.layoutId;
    view.container.visible = true;
    showLikeCount(view, packet.likes);
    setNextLike(view, packet.nextLike);
    setLikeList(view.list, [...friends, ...others]);
}

export function addIglooLike(scene, packet) {
    const view = scene?.iglooLikes;
    if(view == null || view.layoutId !== packet.layoutId) {
        return;
    }

    showLikeCount(view, packet.likes);
    addLikeToList(view.list, packet.player);
    if(packet.player.username === ClientPenguin.getClient().getUsername()) {
        setNextLike(view, packet.nextLike);
    }
}

function createLikeButton(view) {
    const { scene, container } = view;

    // likeButton
    const likeButton = scene.add.image(1292, 40, "igloolikes", "igloolikes/button");
    likeButton.setOrigin(0, 0);
    likeButton.setInteractive({ pixelPerfect: true, useHandCursor: true });

    // likeText
    const likeText = scene.add.text(1307, 68, "Like", { fontFamily: "cpMyriadProSmBold", fontSize: "36px", color: LIKE_COLOR });
    likeText.setOrigin(0, 0.5);

    // likeCount
    const likeCount = scene.add.text(1448, 68, "", { fontFamily: "cpMyriadProReg", fontSize: "24px", color: "#ffffff" });
    likeCount.setOrigin(0.5, 0.5);

    addButtonStates(likeButton, "igloolikes/button");
    for(const event of ["pointerover", "pointerout", "pointerdown", "pointerup"]) {
        likeButton.on(event, () => keepLikedFrame(view));
    }

    likeButton.on("pointerup", () => likeIgloo(view));

    container.add([likeButton, likeText, likeCount]);
    Object.assign(view, { likeButton, likeText, likeCount });
}

function createBubble(view) {
    const { scene, container } = view;

    // likeBubble
    const likeBubble = scene.add.container(1240, BUBBLE_Y);
    likeBubble.alpha = 0;
    container.add(likeBubble);

    // likeBubbleArt
    const likeBubbleArt = scene.add.image(0, 0, "igloolikes", "igloolikes/bubble");
    likeBubbleArt.setOrigin(0, 0);
    likeBubble.add(likeBubbleArt);

    // likeBubbleText
    const likeBubbleText = scene.add.text(123, 70, COME_BACK_TOMORROW, { fontFamily: "cpMyriadProReg", fontSize: "24px", color: "#17335e", align: "center", wordWrap: { width: 226 } });
    likeBubbleText.setOrigin(0.5, 0.5);
    likeBubble.add(likeBubbleText);

    view.likeBubble = likeBubble;
}

function likeIgloo(view) {
    if(view.liked) {
        showBubble(view);
        return;
    }

    showLiked(view, true);
    sendLikeIglooPacket();
}

function setNextLike(view, seconds) {
    view.nextLikeAt = Date.now() + seconds * 1000;
    showLiked(view, seconds > 0);
}

function showLiked(view, liked) {
    if(view.liked === liked) {
        return;
    }

    view.liked = liked;
    view.likeText.setColor(liked ? LIKED_COLOR : LIKE_COLOR);
    view.likeButton.setFrame("igloolikes/button");
    keepLikedFrame(view);
}

function keepLikedFrame(view) {
    if(view.liked) {
        view.likeButton.setFrame("igloolikes/buttonLiked");
    }
}

function showLikeCount(view, likes) {
    const count = Math.min(likes, MAX_SHOWN_LIKES).toLocaleString("en-US");
    view.likeCount.setText(likes > MAX_SHOWN_LIKES ? `${count}+` : count);
    view.likeCount.setScale(Math.min(1, COUNT_WIDTH / view.likeCount.width));
}

function showBubble(view) {
    const { scene, likeBubble } = view;
    view.bubbleMoves?.stop();

    if(likeBubble.alpha === 0) {
        likeBubble.y = BUBBLE_Y + BUBBLE_RISE;
    }

    view.bubbleMoves = scene.tweens.chain({
        targets: likeBubble,
        tweens: [
            { y: BUBBLE_Y, alpha: 1, duration: 1000, ease: "Expo.easeOut" },
            { y: BUBBLE_Y + BUBBLE_RISE, alpha: 0, delay: BUBBLE_TIME, duration: 1000, ease: "Expo.easeOut" }
        ]
    });
}
