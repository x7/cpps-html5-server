import { BaseScene } from "../../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { createAnimation } from "../../../../../shared/animations/animations.js";
import { closeMailScenes, preloadPostcards } from "../../../../../shared/game/scenes/mail/postcardHelper.js";
import { closePreview, createBook, openBook, pageBuddies, pageCards, pickBuddy, previewPostcard, sendPostcard } from "../../../../../shared/game/scenes/mail/postcardBookHelper.js";
import { sendMailPacket } from "../../../../network/packets/penguin/mailPacket.js";
import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { getFriendList } from "../friends/friendsHelper.js";
import { SCENE_INTERFACE_POSTCARDS } from "../../sceneNames.js";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger.js";
import postcardsData from "../../../gamedata/interfaces/postcards.json";

export class InterfacePostcardsScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_POSTCARDS);
    }

    init(data) {
        super.init(data);
        this.recipient = data.recipient ?? null;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "postcards",
            paths: ["assets/interfaces/postcards/postcards.json"]
        });

        for(const font of ["cpBurbankSmall", "cpBurbankSmallBold"]) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: font,
                paths: [`assets/fonts/${font}.ttf`]
            });
        }

        preloadPostcards(this);
    }

    createRows(buddyView) {
        const rows = [];
        for(let idx = 0; idx < 12; idx++) {
            const row = this.add.container(0, idx * 57);
            const hit = this.add.image(1009, 121, "postcards", "postcards/buddyRow");
            const hover = this.add.image(1009, 121, "postcards", "postcards/buddyHover");
            const online = this.add.image(1015, 126, "postcards", "postcards/buddyOffline");
            const name = this.add.text(1067, 144, "", { fontFamily: "cpBurbankSmall", fontSize: "25.5px", color: "#000000" });

            hit.setOrigin(0, 0);
            hover.setOrigin(0, 0);
            hover.visible = false;
            online.setOrigin(0, 0);
            name.setOrigin(0, 0.5);
            row.add([hit, hover, online, name]);
            buddyView.add(row);

            const ret = { container: row, online: online, name: name, buddy: null };
            hit.setInteractive({ useHandCursor: true });
            hit.on("pointerover", () => {
                hover.visible = true;
            });

            hit.on("pointerout", () => {
                hover.visible = false;
            });

            hit.on("pointerup", () => {
                pickBuddy(this, ret);
            });

            rows.push(ret);
        }

        return rows;
    }

    createTile(postcardView, x, y) {
        const tile = this.add.container(x, y);
        const frame = this.add.image(591, 409, "postcards", "postcards/tile");
        const border = this.add.image(596, 414, "postcards", "postcards/tileHover");
        const thumb = this.add.image(619.6, 437.8, "postcards", "postcards/tileError");
        const loading = this.add.sprite(719, 498, "postcards", "postcards/tileLoading_2");
        const name = this.add.text(758.6, 660.2, "", { fontFamily: "cpBurbankSmall", fontSize: "21px", color: "#000000", align: "center", wordWrap: { width: 342 } });

        frame.setOrigin(0, 0);
        border.setOrigin(0, 0);
        thumb.setOrigin(0, 0);
        loading.setOrigin(0, 0);
        name.setOrigin(0.5, 0);
        loading.visible = false;
        loading.play("postcards_tileLoading_play");
        tile.add([frame, border, thumb, loading, name]);
        postcardView.add(tile);

        const ret = { container: tile, thumb: thumb, loading: loading, name: name, postcard: null };
        frame.setInteractive({ useHandCursor: true });
        frame.on("pointerup", () => {
            previewPostcard(this, ret);
        });

        return ret;
    }

    createTiles(postcardView) {
        return [
            this.createTile(postcardView, -377, -168),
            this.createTile(postcardView, 19, -160),
            this.createTile(postcardView, 419, -154),
            this.createTile(postcardView, -377, 136),
            this.createTile(postcardView, 19, 142),
            this.createTile(postcardView, 419, 150)
        ];
    }

    createContent() {
        const okStyle = { fontFamily: "cpBurbankSmall", fontSize: "40px", color: "#ffffff", align: "center" };
        const buttonStyle = { fontFamily: "cpBurbankSmallBold", fontSize: "40px", color: "#333333", align: "center" };
        const messageStyle = { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", align: "center", wordWrap: { width: 658 } };

        createBook(this, postcardsData);

        // book
        const book = this.add.container(0, 0);

        // bookDim
        const bookDim = this.add.image(0, 2, "postcards", "postcards/dim");
        bookDim.setOrigin(0, 0);
        book.add(bookDim);

        // bookBinder
        const bookBinder = this.add.image(0, 34, "postcards", "postcards/binder");
        bookBinder.setOrigin(0, 0);
        book.add(bookBinder);

        // buddyView
        const buddyView = this.add.container(0, 0);

        // buddyPage
        const buddyPage = this.add.image(135, 57, "postcards", "postcards/buddyPage");
        buddyPage.setOrigin(0, 0);
        buddyView.add(buddyPage);

        // buddyScrollUp
        const buddyScrollUp = this.add.image(1339, 121, "postcards", "postcards/scrollPrev");
        buddyScrollUp.setOrigin(0, 0);
        buddyView.add(buddyScrollUp);

        // buddyScrollDown
        const buddyScrollDown = this.add.image(1338, 741, "postcards", "postcards/scrollNext");
        buddyScrollDown.setOrigin(0, 0);
        buddyView.add(buddyScrollDown);

        // postcardView
        const postcardView = this.add.container(0, 0);

        // postcardPage
        const postcardPage = this.add.image(276, 142, "postcards", "postcards/postcardPage");
        postcardPage.setOrigin(0, 0);
        postcardView.add(postcardPage);

        // postcardTitle
        const postcardTitle = this.add.text(578.2, 149.8, "", { fontFamily: "cpBurbankSmall", fontSize: "37.6px", color: "#333333" });
        postcardView.add(postcardTitle);

        // postcardPageText
        const postcardPageText = this.add.text(1378.7, 87.8, "", { fontFamily: "cpBurbankSmall", fontSize: "20px", color: "#bbbbbb" });
        postcardPageText.setOrigin(1, 0);
        postcardView.add(postcardPageText);

        // postcardNext
        const postcardNext = this.add.image(1328, 653, "postcards", "postcards/next");
        postcardNext.setOrigin(0, 0);
        postcardView.add(postcardNext);

        // postcardPrev
        const postcardPrev = this.add.image(34, 705, "postcards", "postcards/prev");
        postcardPrev.setOrigin(0, 0);
        postcardView.add(postcardPrev);

        // bookClose
        const bookClose = this.add.image(1330, 48, "postcards", "postcards/close");
        bookClose.setOrigin(0, 0);

        // preview
        const preview = this.add.container(0, 0);

        // previewDim
        const previewDim = this.add.image(5, 14, "postcards", "postcards/previewDim");
        previewDim.setOrigin(0, 0);
        preview.add(previewDim);

        // previewBg
        const previewBg = this.add.image(244, 37, "postcards", "postcards/preview");
        previewBg.setOrigin(0, 0);
        preview.add(previewBg);

        // previewCard
        const previewCard = this.add.container(269.5, 68.5);
        preview.add(previewCard);

        // previewLoading
        const previewLoading = this.add.sprite(628, 281, "postcards", "postcards/previewLoading_2");
        previewLoading.setOrigin(0, 0);
        previewLoading.visible = false;
        preview.add(previewLoading);

        // previewError
        const previewError = this.add.image(271, 67, "postcards", "postcards/previewError");
        previewError.setOrigin(0, 0);
        previewError.visible = false;
        preview.add(previewError);

        // previewClose
        const previewClose = this.add.image(1212, 49, "postcards", "postcards/previewClose");
        previewClose.setOrigin(0, 0);
        preview.add(previewClose);

        // previewYes
        const previewYes = this.add.image(474, 822, "postcards", "postcards/previewYes");
        previewYes.setOrigin(0, 0);
        preview.add(previewYes);

        // previewNo
        const previewNo = this.add.image(804, 822, "postcards", "postcards/previewNo");
        previewNo.setOrigin(0, 0);
        preview.add(previewNo);

        // previewText
        const previewText = this.add.text(760.2, 773.6, "", { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" });
        previewText.setOrigin(0.5, 0);
        preview.add(previewText);

        // previewYesText
        const previewYesText = this.add.text(604.6, 834, "Yes", buttonStyle);
        previewYesText.setOrigin(0.5, 0);
        preview.add(previewYesText);

        // previewNoText
        const previewNoText = this.add.text(933.7, 834, "No", buttonStyle);
        previewNoText.setOrigin(0.5, 0);
        preview.add(previewNoText);

        // sent
        const sent = this.add.container(0, 0);

        // sentBlock
        const sentBlock = this.add.zone(0, 0, 1520, 960);
        sentBlock.setOrigin(0, 0);
        sent.add(sentBlock);

        // sentBg
        const sentBg = this.add.image(407, 228, "postcards", "postcards/sent");
        sentBg.setOrigin(0, 0);
        sent.add(sentBg);

        // sentOk
        const sentOk = this.add.image(601, 582, "postcards", "postcards/sentOk");
        sentOk.setOrigin(0, 0);
        sent.add(sentOk);

        // sentText
        const sentText = this.add.text(760, 490.3, "", messageStyle);
        sentText.setOrigin(0.5, 0);
        sent.add(sentText);

        // sentOkText
        const sentOkText = this.add.text(760, 612.1, "Ok", okStyle);
        sentOkText.setOrigin(0.5, 0);
        sent.add(sentOkText);

        // full
        const full = this.add.container(0, 0);

        // fullBlock
        const fullBlock = this.add.zone(0, 0, 1520, 960);
        fullBlock.setOrigin(0, 0);
        full.add(fullBlock);

        // fullBg
        const fullBg = this.add.image(405, 230, "postcards", "postcards/full");
        fullBg.setOrigin(0, 0);
        full.add(fullBg);

        // fullOk
        const fullOk = this.add.image(599, 590, "postcards", "postcards/fullOk");
        fullOk.setOrigin(0, 0);
        full.add(fullOk);

        // fullText
        const fullText = this.add.text(758, 466.3, "", messageStyle);
        fullText.setOrigin(0.5, 0);
        full.add(fullText);

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "postcards_tileLoading",
            "phaserAnimationKey": "postcards_tileLoading_play",
            "textureKey": "postcards",
            "framePrefix": "postcards/tileLoading_",
            "frames": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "postcards_previewLoading",
            "phaserAnimationKey": "postcards_previewLoading_play",
            "textureKey": "postcards",
            "framePrefix": "postcards/previewLoading_",
            "frames": [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
            "frameRate": 24,
            "repeat": -1
        });

        previewLoading.play("postcards_previewLoading_play");

        this.username = ClientPenguin.getClient().getUsername();
        this.buddyRows = this.createRows(buddyView);
        this.tiles = this.createTiles(postcardView);
        this.cardTitle = postcardTitle;
        this.cardPageText = postcardPageText;
        this.previewCard = previewCard;
        this.previewError = previewError;
        this.previewLoading = previewLoading;
        this.previewText = previewText;
        this.previewButtons = [previewYes, previewNo, previewYesText, previewNoText];
        this.resultText = { sent: sentText, full: fullText };
        this.allViews = [book, buddyView, postcardView, bookClose, preview, sent, full];
        this.views = {
            buddies: [book, buddyView, bookClose],
            postcards: [book, postcardView, bookClose],
            preview: [book, postcardView, bookClose, preview],
            sent: [sent],
            full: [full]
        };
        this.packets = { send: sendMailPacket };
        this.joinRoom = (room) => onJoinRoomTrigger(room);
        this.getBuddies = () => getFriendList();

        // Setting all interactives sprites starts here
        bookDim.setInteractive();
        bookClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        buddyScrollUp.setInteractive({ pixelPerfect: true, useHandCursor: true });
        buddyScrollDown.setInteractive({ pixelPerfect: true, useHandCursor: true });
        postcardNext.setInteractive({ pixelPerfect: true, useHandCursor: true });
        postcardPrev.setInteractive({ pixelPerfect: true, useHandCursor: true });
        previewDim.setInteractive();
        previewClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        previewYes.setInteractive({ pixelPerfect: true, useHandCursor: true });
        previewNo.setInteractive({ pixelPerfect: true, useHandCursor: true });
        sentBlock.setInteractive();
        sentOk.setInteractive({ pixelPerfect: true, useHandCursor: true });
        fullBlock.setInteractive();
        fullOk.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(bookClose, "postcards/close");
        addButtonStates(buddyScrollUp, "postcards/scrollPrev");
        addButtonStates(buddyScrollDown, "postcards/scrollNext");
        addButtonStates(postcardNext, "postcards/next");
        addButtonStates(postcardPrev, "postcards/prev");
        addButtonStates(previewClose, "postcards/previewClose");
        addButtonStates(previewYes, "postcards/previewYes");
        addButtonStates(previewNo, "postcards/previewNo");
        addButtonStates(sentOk, "postcards/sentOk");
        addButtonStates(fullOk, "postcards/fullOk");

        bookClose.on("pointerup", () => {
            closeMailScenes(this);
        });

        for(const button of [sentOk, fullOk]) {
            button.on("pointerup", () => {
                this.sceneManager.stop(SCENE_INTERFACE_POSTCARDS);
            });
        }

        buddyScrollUp.on("pointerup", () => {
            pageBuddies(this, -1);
        });

        buddyScrollDown.on("pointerup", () => {
            pageBuddies(this, 1);
        });

        postcardNext.on("pointerup", () => {
            pageCards(this, 1);
        });

        postcardPrev.on("pointerup", () => {
            pageCards(this, -1);
        });

        previewYes.on("pointerup", () => {
            sendPostcard(this);
        });

        for(const button of [previewNo, previewClose]) {
            button.on("pointerup", () => {
                closePreview(this);
            });
        }
        // All interactive events end here

        openBook(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_POSTCARDS);
    }
}
