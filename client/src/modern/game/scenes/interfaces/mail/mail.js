import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { createAnimation } from "../../../../../shared/animations/animations.js";
import { acceptPrompt, addMailHover, askIgnore, askTrash, closePrompt, getOpenMail, pageMail } from "../../../../../shared/game/scenes/mail/mailHelper.js";
import { getDisplayName, isSameUsername } from "../../../../../shared/game/penguin/displayNames.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { preloadPostcards } from "../../../../../shared/game/scenes/mail/postcardHelper.js";
import { sendDeleteMailFromPacket, sendDeleteMailPacket, sendGetMailPacket, sendReadMailPacket, setUnreadMail } from "../../../../network/packets/penguin/mailPacket.js";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger.js";
import { getFriendList } from "../friends/friendsHelper.js";
import { showScene } from "../../sceneHelper.js";
import { SCENE_INTERFACE_MAIL, SCENE_INTERFACE_POSTCARDS } from "../../sceneNames.js";

export class InterfaceMailScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_MAIL);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "mail",
            paths: ["assets/interfaces/mail/mail.json"]
        });

        for(const font of ["cpCCComicrazyBoldItal", "cpBurbankSmall", "cpBurbankSmallBold"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        preloadPostcards(this);
    }

    createContent() {
        const promptStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#ffffff", align: "center" };

        // mailDim
        const mailDim = this.add.image(0, 0, "mail", "mail/dim");
        mailDim.setOrigin(0, 0);

        // mailInbox
        const mailInbox = this.add.image(0, 0, "mail", "mail/inbox");
        mailInbox.setOrigin(0, 0);

        // mailCard
        const mailCard = this.add.container(245.3, 173.1);
        mailCard.setAngle(-4.77);

        // mailCardLoading
        const mailCardLoading = this.add.sprite(622, 345, "mail", "mail/loading_2");
        mailCardLoading.setOrigin(0, 0);
        mailCardLoading.visible = false;

        // mailCardError
        const mailCardError = this.add.image(246, 90, "mail", "mail/cardError");
        mailCardError.setOrigin(0, 0);
        mailCardError.visible = false;

        // mailFront
        const mailFront = this.add.image(227, 807, "mail", "mail/front");
        mailFront.setOrigin(0, 0);

        // mailNoMail
        const mailNoMail = this.add.image(569, 280, "mail", "mail/noMail");
        mailNoMail.setOrigin(0, 0);
        mailNoMail.visible = false;

        // mailNewMessage
        const mailNewMessage = this.add.sprite(36, 0, "mail", "mail/newMessage_1");
        mailNewMessage.setOrigin(0, 0);

        // mailIgnore
        const mailIgnore = this.add.sprite(0, 545, "mail", "mail/ignore_1");
        mailIgnore.setOrigin(0, 0);

        // mailTrash
        const mailTrash = this.add.sprite(1224, 409, "mail", "mail/trash_1");
        mailTrash.setOrigin(0, 0);

        // mailReply
        const mailReply = this.add.sprite(1035, 0, "mail", "mail/reply_1");
        mailReply.setOrigin(0, 0);
        mailReply.visible = false;

        // mailNext
        const mailNext = this.add.image(121, 388, "mail", "mail/next");
        mailNext.setOrigin(0, 0);

        // mailPrev
        const mailPrev = this.add.image(1265, 350, "mail", "mail/prev");
        mailPrev.setOrigin(0, 0);

        // mailClose
        const mailClose = this.add.image(1381, 0, "mail", "mail/close");
        mailClose.setOrigin(0, 0);

        // mailCount
        const mailCount = this.add.text(1344, 270, "", { fontFamily: "cpCCComicrazyBoldItal", fontSize: "26px", color: "#ffffff", align: "center" });
        mailCount.setOrigin(0.5, 0);

        // prompt
        const prompt = this.add.container(0, 0);
        prompt.visible = false;

        // promptBlock
        const promptBlock = this.add.image(0, 0, "mail", "mail/promptBlock");
        promptBlock.setOrigin(0, 0);
        prompt.add(promptBlock);

        // promptBg
        const promptBg = this.add.image(406, 219, "mail", "mail/prompt");
        promptBg.setOrigin(0, 0);
        prompt.add(promptBg);

        // promptYes
        const promptYes = this.add.image(552, 386, "mail", "mail/promptYes");
        promptYes.setOrigin(0, 0);
        prompt.add(promptYes);

        // promptNo
        const promptNo = this.add.image(772, 386, "mail", "mail/promptNo");
        promptNo.setOrigin(0, 0);
        prompt.add(promptNo);

        // promptText
        const promptText = this.add.text(760, 318, "", { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000", align: "center", wordWrap: { width: 570 } });
        promptText.setOrigin(0.5, 0.5);
        prompt.add(promptText);

        // promptYesText
        const promptYesText = this.add.text(651, 416, "Yes", promptStyle);
        promptYesText.setOrigin(0.5, 0);
        prompt.add(promptYesText);

        // promptNoText
        const promptNoText = this.add.text(871, 416, "No", promptStyle);
        promptNoText.setOrigin(0.5, 0);
        prompt.add(promptNoText);

        this.card = mailCard;
        this.cardLoading = mailCardLoading;
        this.trash = mailTrash;
        this.cardError = mailCardError;
        this.noMail = mailNoMail;
        this.reply = mailReply;
        this.count = mailCount;
        this.prompt = prompt;
        this.promptText = promptText;
        this.mailParts = [mailCard, mailIgnore, mailTrash, mailNext, mailPrev, mailCount];
        this.mail = null;
        this.mailPos = 0;
        this.replyShown = false;
        this.packets = { read: sendReadMailPacket, trash: sendDeleteMailPacket, ignore: sendDeleteMailFromPacket };
        this.updateUnread = setUnreadMail;
        this.joinRoom = (room) => onJoinRoomTrigger(room);
        this.username = getDisplayName(ClientPenguin.getClient().getUsername());
        this.isBuddy = (username) => getFriendList().some((friend) => isSameUsername(friend.username, username));

        for(const part of this.mailParts) {
            part.visible = false;
        }

        // Creating animations starts here
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_newMessage",
            "phaserAnimationKey": "mail_newMessage_play",
            "textureKey": "mail",
            "framePrefix": "mail/newMessage_",
            "frames": [2, 3, 4, 5, 6, 7, 8],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_ignore",
            "phaserAnimationKey": "mail_ignore_play",
            "textureKey": "mail",
            "framePrefix": "mail/ignore_",
            "frames": [2, 3, 4, 5, 6, 7],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_trash",
            "phaserAnimationKey": "mail_trash_play",
            "textureKey": "mail",
            "framePrefix": "mail/trash_",
            "frames": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_replyOut",
            "phaserAnimationKey": "mail_replyOut_play",
            "textureKey": "mail",
            "framePrefix": "mail/reply_",
            "frames": [1, 2, 3, 4, 5, 6, 7, 8],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_replyIn",
            "phaserAnimationKey": "mail_replyIn_play",
            "textureKey": "mail",
            "framePrefix": "mail/reply_",
            "frames": [10, 11, 12, 13, 14, 15, 16, 17],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_replyHover",
            "phaserAnimationKey": "mail_replyHover_play",
            "textureKey": "mail",
            "framePrefix": "mail/reply_h",
            "frames": [2, 3, 4, 5, 6, 7, 8],
            "frameRate": 24,
            "repeat": 0
        });
        createAnimation({
            "scene": this,
            "logicalAnimationKey": "mail_loading",
            "phaserAnimationKey": "mail_loading_play",
            "textureKey": "mail",
            "framePrefix": "mail/loading_",
            "frames": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
            "frameRate": 24,
            "repeat": -1
        });
        // Creating animations ends here

        mailCardLoading.play("mail_loading_play");

        // Setting all interactives sprites starts here
        mailDim.setInteractive();
        mailNewMessage.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailIgnore.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailTrash.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailReply.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailPrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        mailClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        promptBlock.setInteractive();
        promptYes.setInteractive({ pixelPerfect: true, useHandCursor: true });
        promptNo.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(mailNext, "mail/next");
        addButtonStates(mailPrev, "mail/prev");
        addButtonStates(mailClose, "mail/close");
        addButtonStates(promptYes, "mail/promptYes");
        addButtonStates(promptNo, "mail/promptNo");
        addMailHover(mailNewMessage, "mail/newMessage_1", "mail_newMessage_play");
        addMailHover(mailIgnore, "mail/ignore_1", "mail_ignore_play");
        addMailHover(mailTrash, "mail/trash_1", "mail_trash_play");
        addMailHover(mailReply, "mail/reply_1", "mail_replyHover_play");

        mailReply.on("animationcomplete-mail_replyOut_play", () => {
            mailReply.visible = false;
        });

        mailNewMessage.on("pointerup", () => {
            showScene(SCENE_INTERFACE_POSTCARDS);
        });

        mailReply.on("pointerup", () => {
            showScene(SCENE_INTERFACE_POSTCARDS, { recipient: getOpenMail(this).sender_username });
        });

        mailIgnore.on("pointerup", () => {
            askIgnore(this);
        });

        mailTrash.on("pointerup", () => {
            askTrash(this);
        });

        mailNext.on("pointerup", () => {
            pageMail(this, -1);
        });

        mailPrev.on("pointerup", () => {
            pageMail(this, 1);
        });

        mailClose.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_MAIL);
        });

        promptYes.on("pointerup", () => {
            acceptPrompt(this);
        });

        promptNo.on("pointerup", () => {
            closePrompt(this);
        });
        // All interactive events end here

        sendGetMailPacket();
        this.sceneManager.sendToTop(SCENE_INTERFACE_MAIL);
    }
}
