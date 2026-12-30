import { createAnimation } from "../../../../../shared/animations/animations";
import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_EPF_PHONE } from "../../sceneNames";
import { callFlare, closeApp, closePhone, dragPhone, pressHome, pressIcon, pressSlider, setupPhone, startPhoneDrag, stopPhoneDrag } from "./epfphoneHelper";
import { cancelTeleport, createRoomList, dragScrollBar, startScrollDrag, stepScrollBar, stopScrollDrag, syncListMasks } from "./epfphoneTeleport";

const MENU_ICONS = ["agentStatus", "gadgets", "teleport", "puffle", "communication", "mission"];

export class InterfaceEpfPhoneScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_EPF_PHONE);
    }

    init(data = {}) {
        super.init(data);
        this.views = {};
        this.menuIcons = {};
        this.closing = false;
        this.homeEnabled = true;
        this.stadium = false;
        this.teleporting = false;
        this.teleportTimer = null;
        this.phoneDrag = null;
        this.scrollDrag = null;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "epfphonemenu",
            paths: ["assets/interfaces/epfphone/phone.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpRasterGothTwentyEightCnd",
            paths: ["assets/fonts/cpRasterGothTwentyEightCnd.ttf"]
        });
    }

    createContent() {
        // epfphonePhone
        const epfphonePhone = this.add.container(580, 140);

        // epfphoneBase
        const epfphoneBase = this.add.image(-58, -103, "epfphonemenu", "phone/phone/base");
        epfphoneBase.setOrigin(0, 0);

        // epfphoneBezel
        const epfphoneBezel = this.add.zone(-60.4, -104.4, 473, 775);
        epfphoneBezel.setOrigin(0, 0);

        // epfphoneClose
        const epfphoneClose = this.add.image(386, -99, "epfphonemenu", "phone/phone/close");
        epfphoneClose.setOrigin(0, 0);

        // epfphoneHome
        const epfphoneHome = this.add.image(148, 592, "epfphonemenu", "phone/phone/home");
        epfphoneHome.setOrigin(0, 0);

        // epfphoneRecruit
        const epfphoneRecruit = this.add.image(0, 0, "epfphonemenu", "phone/recruit/base");
        epfphoneRecruit.setOrigin(0, 0);

        // epfphoneRecruitClose
        const epfphoneRecruitClose = this.add.image(20, 21, "epfphonemenu", "phone/recruit/close");
        epfphoneRecruitClose.setOrigin(0, 0);

        // epfphoneTeleport
        const epfphoneTeleport = this.add.image(0, 0, "epfphonemenu", "phone/teleport/base");
        epfphoneTeleport.setOrigin(0, 0);

        // epfphoneTeleportClose
        const epfphoneTeleportClose = this.add.image(14, 25, "epfphonemenu", "phone/teleport/close");
        epfphoneTeleportClose.setOrigin(0, 0);

        // epfphoneRoomList
        const epfphoneRoomList = this.add.container(0, 0);

        // epfphoneTeleportTrack
        const epfphoneTeleportTrack = this.add.image(322, 119, "epfphonemenu", "phone/teleport/track");
        epfphoneTeleportTrack.setOrigin(0, 0);

        // epfphoneTeleportBar
        const epfphoneTeleportBar = this.add.image(327, 123, "epfphonemenu", "phone/teleport/bar");
        epfphoneTeleportBar.setOrigin(0, 0);

        // epfphoneTeleportUp
        const epfphoneTeleportUp = this.add.image(320, 98, "epfphonemenu", "phone/teleport/up");
        epfphoneTeleportUp.setOrigin(0, 0);

        // epfphoneTeleportDown
        const epfphoneTeleportDown = this.add.image(320, 543, "epfphonemenu", "phone/teleport/down");
        epfphoneTeleportDown.setOrigin(0, 0);

        // epfphoneSwirlBack
        const epfphoneSwirlBack = this.add.image(95, 128, "epfphonemenu", "phone/teleport/swirlBack");
        epfphoneSwirlBack.setOrigin(0, 0);

        // epfphoneSwirl
        const epfphoneSwirl = this.add.sprite(-580, -140, "epfphonemenu", "phone/teleport/swirl/1");
        epfphoneSwirl.setOrigin(0, 0);

        // epfphoneSwirlFront
        const epfphoneSwirlFront = this.add.image(88, 121, "epfphonemenu", "phone/teleport/swirlFront");
        epfphoneSwirlFront.setOrigin(0, 0);

        // epfphoneCancel
        const epfphoneCancel = this.add.image(57, 426, "epfphonemenu", "phone/teleport/cancel");
        epfphoneCancel.setOrigin(0, 0);

        // epfphoneCountdown
        const epfphoneCountdown = this.add.image(91, 344, "epfphonemenu", "phone/teleport/countdown");
        epfphoneCountdown.setOrigin(0, 0);

        // epfphoneDestination
        const epfphoneDestination = this.add.text(172.3, 378.8, "", {
            fontFamily: "cpRasterGothTwentyEightCnd",
            fontSize: "29px",
            color: "#538f89",
            align: "center"
        });
        epfphoneDestination.setOrigin(0.5, 0);

        // epfphonePuffle
        const epfphonePuffle = this.add.image(0, 0, "epfphonemenu", "phone/puffle/base");
        epfphonePuffle.setOrigin(0, 0);

        // epfphoneFlare
        const epfphoneFlare = this.add.image(78, 454, "epfphonemenu", "phone/puffle/flare");
        epfphoneFlare.setOrigin(0, 0);

        // epfphoneFlareTitle
        const epfphoneFlareTitle = this.add.image(127, 470, "epfphonemenu", "phone/puffle/flareTitle");
        epfphoneFlareTitle.setOrigin(0, 0);

        // epfphonePuffleClose
        const epfphonePuffleClose = this.add.image(14, 21, "epfphonemenu", "phone/puffle/close");
        epfphonePuffleClose.setOrigin(0, 0);

        // epfphoneMission
        const epfphoneMission = this.add.image(0, 0, "epfphonemenu", "phone/mission/base");
        epfphoneMission.setOrigin(0, 0);

        // epfphoneMissionClose
        const epfphoneMissionClose = this.add.image(14, 21, "epfphonemenu", "phone/mission/close");
        epfphoneMissionClose.setOrigin(0, 0);

        // epfphoneCommunication
        const epfphoneCommunication = this.add.image(0, 0, "epfphonemenu", "phone/communication/base");
        epfphoneCommunication.setOrigin(0, 0);

        // epfphoneMessageList
        const epfphoneMessageList = this.add.image(13, 98, "epfphonemenu", "phone/communication/list");
        epfphoneMessageList.setOrigin(0, 0);

        // epfphoneMessageTrack
        const epfphoneMessageTrack = this.add.image(328, 116, "epfphonemenu", "phone/communication/track");
        epfphoneMessageTrack.setOrigin(0, 0);

        // epfphoneMessageUp
        const epfphoneMessageUp = this.add.image(326, 95, "epfphonemenu", "phone/communication/up");
        epfphoneMessageUp.setOrigin(0, 0);

        // epfphoneMessageDown
        const epfphoneMessageDown = this.add.image(326, 540, "epfphonemenu", "phone/communication/down");
        epfphoneMessageDown.setOrigin(0, 0);

        // epfphoneCommunicationClose
        const epfphoneCommunicationClose = this.add.image(14, 25, "epfphonemenu", "phone/communication/close");
        epfphoneCommunicationClose.setOrigin(0, 0);

        // epfphoneGadgets
        const epfphoneGadgets = this.add.image(0, 0, "epfphonemenu", "phone/gadgets/base");
        epfphoneGadgets.setOrigin(0, 0);

        // epfphoneTrackerOff
        const epfphoneTrackerOff = this.add.image(20, 113, "epfphonemenu", "phone/gadgets/off");
        epfphoneTrackerOff.setOrigin(0, 0);

        // epfphoneTrackerOnBase
        const epfphoneTrackerOnBase = this.add.image(20, 113, "epfphonemenu", "phone/gadgets/onBase");
        epfphoneTrackerOnBase.setOrigin(0, 0);

        // epfphoneTrackerOn
        const epfphoneTrackerOn = this.add.sprite(-580, -140, "epfphonemenu", "phone/gadgets/on/1");
        epfphoneTrackerOn.setOrigin(0, 0);

        // epfphoneSlider
        const epfphoneSlider = this.add.sprite(-580, -140, "epfphonemenu", "phone/gadgets/slider/1");
        epfphoneSlider.setOrigin(0, 0);

        // epfphoneSliderHit
        const epfphoneSliderHit = this.add.zone(55, 480, 253, 62);
        epfphoneSliderHit.setOrigin(0, 0);

        // epfphoneGadgetsClose
        const epfphoneGadgetsClose = this.add.image(14, 21, "epfphonemenu", "phone/gadgets/close");
        epfphoneGadgetsClose.setOrigin(0, 0);

        // epfphoneMenuLabels
        const epfphoneMenuLabels = this.add.image(57, 161, "epfphonemenu", "phone/menu/labels");
        epfphoneMenuLabels.setOrigin(0, 0);

        // epfphoneMenuPuffleLabel
        const epfphoneMenuPuffleLabel = this.add.image(206, 504, "epfphonemenu", "phone/menu/puffleLabel");
        epfphoneMenuPuffleLabel.setOrigin(0, 0);

        // epfphoneIconAgentStatus
        const epfphoneIconAgentStatus = this.add.sprite(50, 51, "epfphonemenu", "phone/menu/agentStatus/1");
        epfphoneIconAgentStatus.setOrigin(0, 0);

        // epfphoneIconGadgets
        const epfphoneIconGadgets = this.add.sprite(56, 395, "epfphonemenu", "phone/menu/gadgets/1");
        epfphoneIconGadgets.setOrigin(0, 0);

        // epfphoneIconTeleport
        const epfphoneIconTeleport = this.add.sprite(54, 223, "epfphonemenu", "phone/menu/teleport/1");
        epfphoneIconTeleport.setOrigin(0, 0);

        // epfphoneIconPuffle
        const epfphoneIconPuffle = this.add.sprite(211, 402, "epfphonemenu", "phone/menu/puffle/1");
        epfphoneIconPuffle.setOrigin(0, 0);

        // epfphoneIconCommunication
        const epfphoneIconCommunication = this.add.sprite(214, 234, "epfphonemenu", "phone/menu/communication/1");
        epfphoneIconCommunication.setOrigin(0, 0);

        // epfphoneIconMission
        const epfphoneIconMission = this.add.sprite(210, 43, "epfphonemenu", "phone/menu/mission/1");
        epfphoneIconMission.setOrigin(0, 0);

        epfphonePhone.add([
            epfphoneBase, epfphoneBezel, epfphoneClose, epfphoneHome,
            epfphoneRecruit, epfphoneRecruitClose,
            epfphoneTeleport, epfphoneRoomList, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown,
            epfphoneSwirlBack, epfphoneSwirl, epfphoneSwirlFront, epfphoneCancel, epfphoneCountdown, epfphoneDestination, epfphoneTeleportClose,
            epfphonePuffle, epfphoneFlare, epfphoneFlareTitle, epfphonePuffleClose,
            epfphoneMission, epfphoneMissionClose,
            epfphoneCommunication, epfphoneMessageList, epfphoneMessageTrack, epfphoneMessageUp, epfphoneMessageDown, epfphoneCommunicationClose,
            epfphoneGadgets, epfphoneTrackerOff, epfphoneTrackerOnBase, epfphoneTrackerOn, epfphoneSlider, epfphoneSliderHit, epfphoneGadgetsClose,
            epfphoneMenuLabels, epfphoneMenuPuffleLabel,
            epfphoneIconAgentStatus, epfphoneIconGadgets, epfphoneIconTeleport, epfphoneIconPuffle, epfphoneIconCommunication, epfphoneIconMission
        ]);

        // Setting instances starts here
        this.epfphone_phone = epfphonePhone;
        this.epfphone_roomList = epfphoneRoomList;
        this.epfphone_scrollBar = epfphoneTeleportBar;
        this.epfphone_swirl = epfphoneSwirl;
        this.epfphone_destination = epfphoneDestination;
        this.epfphone_trackerOn = epfphoneTrackerOn;
        this.epfphone_slider = epfphoneSlider;
        this.epfphone_puffleIcon = epfphoneIconPuffle;
        this.epfphone_puffleLabel = epfphoneMenuPuffleLabel;
        this.epfphone_listParts = [epfphoneRoomList, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown];

        this.views["appMenu"] = [epfphoneMenuLabels, epfphoneMenuPuffleLabel, epfphoneIconAgentStatus, epfphoneIconGadgets, epfphoneIconTeleport, epfphoneIconPuffle, epfphoneIconCommunication, epfphoneIconMission];
        this.views["recruit"] = [epfphoneRecruit, epfphoneRecruitClose];
        this.views["teleport"] = [epfphoneTeleport, epfphoneRoomList, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown, epfphoneTeleportClose];
        this.views["countdown"] = [epfphoneSwirlBack, epfphoneSwirl, epfphoneSwirlFront, epfphoneCancel, epfphoneCountdown, epfphoneDestination];
        this.views["puffle"] = [epfphonePuffle, epfphoneFlare, epfphoneFlareTitle, epfphonePuffleClose];
        this.views["mission"] = [epfphoneMission, epfphoneMissionClose];
        this.views["communication"] = [epfphoneCommunication, epfphoneMessageList, epfphoneMessageTrack, epfphoneMessageUp, epfphoneMessageDown, epfphoneCommunicationClose];
        this.views["gadgets"] = [epfphoneGadgets, epfphoneSlider, epfphoneSliderHit, epfphoneGadgetsClose];
        this.views["trackerOff"] = [epfphoneTrackerOff];
        this.views["trackerOn"] = [epfphoneTrackerOnBase, epfphoneTrackerOn];

        this.menuIcons["agentStatus"] = epfphoneIconAgentStatus;
        this.menuIcons["gadgets"] = epfphoneIconGadgets;
        this.menuIcons["teleport"] = epfphoneIconTeleport;
        this.menuIcons["puffle"] = epfphoneIconPuffle;
        this.menuIcons["communication"] = epfphoneIconCommunication;
        this.menuIcons["mission"] = epfphoneIconMission;
        // Setting instances ends here

        // Creating animations starts here
        for(const name of MENU_ICONS) {
            createAnimation({
                "scene": this,
                "logicalAnimationKey": `epfphone_icon_${name}`,
                "phaserAnimationKey": `epfphone_icon_${name}_play`,
                "textureKey": "epfphonemenu",
                "framePrefix": `phone/menu/${name}/`,
                "frames": Array.from({ length: 11 }, (_, i) => String(i + 2)),
                "frameRate": 24,
                "repeat": 0
            });
        }

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "epfphone_swirl",
            "phaserAnimationKey": "epfphone_swirl_play",
            "textureKey": "epfphonemenu",
            "framePrefix": "phone/teleport/swirl/",
            "frames": Array.from({ length: 32 }, (_, i) => String(i + 2)),
            "frameRate": 24,
            "repeat": -1
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "epfphone_tracker_on",
            "phaserAnimationKey": "epfphone_tracker_on_play",
            "textureKey": "epfphonemenu",
            "framePrefix": "phone/gadgets/on/",
            "frames": Array.from({ length: 19 }, (_, i) => String(i + 1)),
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "epfphone_slider_on",
            "phaserAnimationKey": "epfphone_slider_on_play",
            "textureKey": "epfphonemenu",
            "framePrefix": "phone/gadgets/slider/",
            "frames": ["2", "3", "4", "5"],
            "frameRate": 24,
            "repeat": 0
        });

        createAnimation({
            "scene": this,
            "logicalAnimationKey": "epfphone_slider_off",
            "phaserAnimationKey": "epfphone_slider_off_play",
            "textureKey": "epfphonemenu",
            "framePrefix": "phone/gadgets/slider/",
            "frames": ["6", "7", "8", "9", "1"],
            "frameRate": 24,
            "repeat": 0
        });
        // Creating animations ends here

        // Setting all interactives sprites starts here
        epfphoneBezel.setInteractive();
        epfphoneClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfphoneHome.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfphoneCancel.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfphoneFlare.setInteractive({ pixelPerfect: true, useHandCursor: true });
        epfphoneTeleportBar.setInteractive({ useHandCursor: true });
        epfphoneTeleportUp.setInteractive({ useHandCursor: true });
        epfphoneTeleportDown.setInteractive({ useHandCursor: true });
        epfphoneSliderHit.setInteractive({ useHandCursor: true });

        for(const close of [epfphoneRecruitClose, epfphoneTeleportClose, epfphonePuffleClose, epfphoneMissionClose, epfphoneCommunicationClose, epfphoneGadgetsClose]) {
            close.setInteractive({ pixelPerfect: true, useHandCursor: true });
        }

        for(const icon of Object.values(this.menuIcons)) {
            icon.setInteractive({ pixelPerfect: true, useHandCursor: true });
        }
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(epfphoneHome, "phone/phone/home");
        addButtonStates(epfphoneCancel, "phone/teleport/cancel");
        addButtonStates(epfphoneFlare, "phone/puffle/flare");

        epfphoneBezel.on("pointerdown", (pointer) => {
            startPhoneDrag(this, pointer);
        });

        this.input.on("pointermove", (pointer) => {
            dragPhone(this, pointer);
            dragScrollBar(this, pointer);
        });

        this.input.on("pointerup", () => {
            stopPhoneDrag(this);
            stopScrollDrag(this);
        });

        epfphoneClose.on("pointerdown", () => {
            closePhone(this);
        });

        epfphoneHome.on("pointerup", () => {
            pressHome(this);
        });

        for(const close of [epfphoneRecruitClose, epfphoneTeleportClose, epfphonePuffleClose, epfphoneMissionClose, epfphoneCommunicationClose, epfphoneGadgetsClose]) {
            const frame = close.frame.name;
            close.on("pointerover", () => {
                close.setFrame(frame + "Over");
            });

            close.on("pointerout", () => {
                close.setFrame(frame);
            });

            close.on("pointerup", () => {
                closeApp(this);
            });
        }

        for(const [name, icon] of Object.entries(this.menuIcons)) {
            icon.alpha = 0.65;
            icon.on("pointerover", () => {
                icon.alpha = 1;
            });

            icon.on("pointerout", () => {
                icon.alpha = 0.65;
            });

            icon.on("pointerdown", () => {
                pressIcon(this, name);
            });
        }

        epfphoneCancel.on("pointerdown", () => {
            cancelTeleport(this);
        });

        epfphoneTeleportBar.on("pointerdown", (pointer) => {
            startScrollDrag(this, pointer);
        });

        epfphoneTeleportUp.on("pointerdown", () => {
            stepScrollBar(this, -1);
        });

        epfphoneTeleportDown.on("pointerdown", () => {
            stepScrollBar(this, 1);
        });

        epfphoneSliderHit.on("pointerup", () => {
            pressSlider(this);
        });

        epfphoneFlare.on("pointerdown", () => {
            callFlare(this);
        });
        // All interactive events end here

        createRoomList(this);
        setupPhone(this);
        this.sceneManager.sendToTop(SCENE_INTERFACE_EPF_PHONE);
    }

    update() {
        syncListMasks(this);
    }
}
