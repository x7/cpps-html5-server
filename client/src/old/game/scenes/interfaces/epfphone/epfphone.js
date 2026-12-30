import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { createAnimation } from '../../../../../shared/animations/animations.js';
import { SCENE_INTERFACE_EPF_PHONE } from '../../sceneNames.js';
import { createAgentStatus } from './epfphoneAgent.js';
import { addCloseStates, callFlare, closePhone, dragPhone, goToCommandRoom, iconTitle, pressHome, pressIcon, setupPhone, showMenu, showTooltip, startPhoneDrag, stopPhoneDrag } from './epfphoneHelper.js';
import { syncScrollMask } from './epfphoneScroll.js';
import { cancelTeleport, createRoomList } from './epfphoneTeleport.js';

export class InterfaceEpfPhoneScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_EPF_PHONE);
	}

	init(data = {}) {
		super.init(data);
		this.views = {};
		this.menuIcons = {};
		this.agent = {};
		this.fieldOps = {};
		this.closing = false;
		this.homeEnabled = true;
		this.stadium = false;
		this.teleporting = false;
		this.teleportTimer = null;
		this.phoneDrag = null;
		this.layout = null;
		this.distortionTimer = null;
		this.teleportScroll = null;
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "epfphone",
			paths: ["assets/interfaces/epfphone/phone.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "epfphonefieldops",
			paths: ["assets/interfaces/epfphone/fieldops.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpRasterGothTwentyEightCnd",
			paths: ["assets/fonts/cpRasterGothTwentyEightCnd.ttf"]
		});
	}

	createContent() {
		// epfphoneBlocker
		const epfphoneBlocker = this.add.zone(0, 0, 1520, 960);
		epfphoneBlocker.setOrigin(0, 0);

		// epfphonePhone
		const epfphonePhone = this.add.container(580, 140);

		// epfphoneBase
		const epfphoneBase = this.add.image(-102, -116, "epfphone", "phone/phone/base");
		epfphoneBase.setOrigin(0, 0);

		// epfphoneClose
		const epfphoneClose = this.add.image(394, -76, "epfphone", "phone/phone/close");
		epfphoneClose.setOrigin(0, 0);

		// epfphoneHome
		const epfphoneHome = this.add.zone(124, 582, 115, 136);
		epfphoneHome.setOrigin(0, 0);

		// epfphoneRecruit
		const epfphoneRecruit = this.add.image(0, 0, "epfphone", "phone/recruit/base");
		epfphoneRecruit.setOrigin(0, 0);

		// epfphoneRecruitClose
		const epfphoneRecruitClose = this.add.image(12, 18, "epfphone", "phone/recruit/close");
		epfphoneRecruitClose.setOrigin(0, 0);

		// epfphoneTeleport
		const epfphoneTeleport = this.add.image(0, 0, "epfphone", "phone/teleport/base");
		epfphoneTeleport.setOrigin(0, 0);

		// epfphoneRoomList
		const epfphoneRoomList = this.add.container(0, 0);

		// epfphoneTeleportTrackBG
		const epfphoneTeleportTrackBG = this.add.image(319, 121, "epfphone", "phone/teleport/trackBG");
		epfphoneTeleportTrackBG.setOrigin(0, 0);

		// epfphoneTeleportTrack
		const epfphoneTeleportTrack = this.add.image(324, 128, "epfphone", "phone/teleport/track");
		epfphoneTeleportTrack.setOrigin(0, 0);

		// epfphoneTeleportBar
		const epfphoneTeleportBar = this.add.image(324, 128, "epfphone", "phone/teleport/bar");
		epfphoneTeleportBar.setOrigin(0, 0);

		// epfphoneTeleportUp
		const epfphoneTeleportUp = this.add.image(314, 97, "epfphone", "phone/teleport/up");
		epfphoneTeleportUp.setOrigin(0, 0);

		// epfphoneTeleportDown
		const epfphoneTeleportDown = this.add.image(314, 438, "epfphone", "phone/teleport/down");
		epfphoneTeleportDown.setOrigin(0, 0);

		// epfphoneSwirlBack
		const epfphoneSwirlBack = this.add.image(95, 128, "epfphone", "phone/teleport/swirlBack");
		epfphoneSwirlBack.setOrigin(0, 0);

		// epfphoneSwirl
		const epfphoneSwirl = this.add.sprite(-580, -140, "epfphone", "phone/teleport/swirl/1");
		epfphoneSwirl.setOrigin(0, 0);

		// epfphoneSwirlFront
		const epfphoneSwirlFront = this.add.image(88, 121, "epfphone", "phone/teleport/swirlFront");
		epfphoneSwirlFront.setOrigin(0, 0);

		// epfphoneCancel
		const epfphoneCancel = this.add.image(72, 426, "epfphone", "phone/teleport/cancel");
		epfphoneCancel.setOrigin(0, 0);

		// epfphoneCountdown
		const epfphoneCountdown = this.add.image(93, 344, "epfphone", "phone/teleport/countdown");
		epfphoneCountdown.setOrigin(0, 0);

		// epfphoneDestination
		const epfphoneDestination = this.add.text(175.7, 374, "", {
			fontFamily: "cpRasterGothTwentyEightCnd",
			fontSize: "30px",
			color: "#00e1ff",
			align: "center"
		});
		epfphoneDestination.setOrigin(0.5, 0);

		// epfphoneTeleportClose
		const epfphoneTeleportClose = this.add.image(6, 21, "epfphone", "phone/teleport/close");
		epfphoneTeleportClose.setOrigin(0, 0);

		// epfphonePuffle
		const epfphonePuffle = this.add.image(0, 0, "epfphone", "phone/puffle/base");
		epfphonePuffle.setOrigin(0, 0);

		// epfphoneFlare
		const epfphoneFlare = this.add.image(99, 382, "epfphone", "phone/puffle/flare");
		epfphoneFlare.setOrigin(0, 0);

		// epfphoneFlareTitle
		const epfphoneFlareTitle = this.add.image(124, 398, "epfphone", "phone/puffle/flareTitle");
		epfphoneFlareTitle.setOrigin(0, 0);

		// epfphonePuffleClose
		const epfphonePuffleClose = this.add.image(6, 18, "epfphone", "phone/puffle/close");
		epfphonePuffleClose.setOrigin(0, 0);

		// epfphoneFieldOps
		const epfphoneFieldOps = this.add.image(0, 0, "epfphone", "phone/fieldops/base");
		epfphoneFieldOps.setOrigin(0, 0);

		// epfphoneFieldOpsOrders
		const epfphoneFieldOpsOrders = this.add.text(23, 126, "", {
			fontFamily: "cpRasterGothTwentyEightCnd",
			fontSize: "24px",
			color: "#00e1ff",
			wordWrap: { width: 320 }
		});
		epfphoneFieldOpsOrders.setOrigin(0, 0);

		// epfphoneFieldOpsGoThere
		const epfphoneFieldOpsGoThere = this.add.image(91, 436, "epfphonefieldops", "phone/fieldops/goThere");
		epfphoneFieldOpsGoThere.setOrigin(0, 0);

		// epfphoneFieldOpsClose
		const epfphoneFieldOpsClose = this.add.image(6, 17, "epfphone", "phone/fieldops/close");
		epfphoneFieldOpsClose.setOrigin(0, 0);

		// epfphoneCommunication
		const epfphoneCommunication = this.add.image(0, 0, "epfphone", "phone/communication/base");
		epfphoneCommunication.setOrigin(0, 0);

		// epfphoneMessageList
		const epfphoneMessageList = this.add.image(13, 100, "epfphone", "phone/communication/list");
		epfphoneMessageList.setOrigin(0, 0);

		// epfphoneMessageScroll
		const epfphoneMessageScroll = this.add.image(322, 96, "epfphone", "phone/communication/scroll");
		epfphoneMessageScroll.setOrigin(0, 0);

		// epfphoneCommunicationClose
		const epfphoneCommunicationClose = this.add.image(6, 21, "epfphone", "phone/communication/close");
		epfphoneCommunicationClose.setOrigin(0, 0);

		// epfphoneDistortion
		const epfphoneDistortion = this.add.sprite(-580, -140, "epfphone", "phone/phone/distortion/1");
		epfphoneDistortion.setOrigin(0, 0);
		epfphoneDistortion.visible = false;

		// epfphoneMenu
		const epfphoneMenu = this.add.image(0, 523, "epfphone", "phone/menu/base");
		epfphoneMenu.setOrigin(0, 0);

		// epfphoneIconAgentStatus
		const epfphoneIconAgentStatus = this.add.image(52, 51, "epfphone", "phone/menu/agentStatus");
		epfphoneIconAgentStatus.setOrigin(0, 0);

		// epfphoneIconFieldOps
		const epfphoneIconFieldOps = this.add.image(200, 41, "epfphone", "phone/menu/fieldOps");
		epfphoneIconFieldOps.setOrigin(0, 0);

		// epfphoneIconTeleport
		const epfphoneIconTeleport = this.add.image(52, 224, "epfphone", "phone/menu/teleport");
		epfphoneIconTeleport.setOrigin(0, 0);

		// epfphoneIconRecruit
		const epfphoneIconRecruit = this.add.image(216, 233, "epfphone", "phone/menu/recruit");
		epfphoneIconRecruit.setOrigin(0, 0);

		// epfphoneIconPuffle
		const epfphoneIconPuffle = this.add.image(52, 401, "epfphone", "phone/menu/puffle");
		epfphoneIconPuffle.setOrigin(0, 0);

		// epfphoneIconCommunication
		const epfphoneIconCommunication = this.add.image(216, 397, "epfphone", "phone/menu/communication");
		epfphoneIconCommunication.setOrigin(0, 0);

		// epfphoneTooltip
		const epfphoneTooltip = this.add.text(180, 525, "", {
			fontFamily: "cpRasterGothTwentyEightCnd",
			fontSize: "48px",
			color: "#00e0ff",
			align: "center"
		});
		epfphoneTooltip.setOrigin(0.5, 0);

		epfphonePhone.add([
			epfphoneBase, epfphoneClose, epfphoneHome,
			epfphoneRecruit, epfphoneRecruitClose,
			epfphoneTeleport, epfphoneRoomList, epfphoneTeleportTrackBG, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown,
			epfphoneSwirlBack, epfphoneSwirl, epfphoneSwirlFront, epfphoneCancel, epfphoneCountdown, epfphoneDestination, epfphoneTeleportClose,
			epfphonePuffle, epfphoneFlare, epfphoneFlareTitle, epfphonePuffleClose,
			epfphoneFieldOps, epfphoneFieldOpsOrders, epfphoneFieldOpsGoThere, epfphoneFieldOpsClose,
			epfphoneCommunication, epfphoneMessageList, epfphoneMessageScroll, epfphoneCommunicationClose,
			epfphoneDistortion,
			epfphoneMenu, epfphoneIconAgentStatus, epfphoneIconFieldOps, epfphoneIconTeleport, epfphoneIconRecruit, epfphoneIconPuffle, epfphoneIconCommunication,
			epfphoneTooltip
		]);

		// agentLayer
		const agentLayer = this.add.container(0, 0);
		agentLayer.visible = false;

		// agentPhone
		const agentPhone = this.add.image(0, 0, "epfphone", "phone/agent/phone/1");
		agentPhone.setOrigin(0, 0);

		// agentBase
		const agentBase = this.add.image(55, 59, "epfphone", "phone/agent/base");
		agentBase.setOrigin(0, 0);

		// agentStatus
		const agentStatus = this.add.image(829, 82, "epfphone", "phone/agent/status");
		agentStatus.setOrigin(0, 0);

		// agentRadarSweep
		const agentRadarSweep = this.add.image(184, 184.6, "epfphone", "phone/agent/radarSweep");
		agentRadarSweep.setOrigin(71 / 72, 78 / 138);
		agentRadarSweep.alpha = 0.5;

		// agentRadar
		const agentRadar = this.add.image(104, 104, "epfphone", "phone/agent/radar");
		agentRadar.setOrigin(0, 0);

		// agentScan
		const agentScan = this.add.sprite(0, 0, "epfphone", "phone/agent/scan/1");
		agentScan.setOrigin(0, 0);

		// agentUnused
		const agentUnused = this.add.text(627, 87, "0", {
			fontFamily: "cpRasterGothTwentyEightCnd",
			fontSize: "95px",
			fontStyle: "bold",
			color: "#ffffff"
		});

		// agentTotal
		const agentTotal = this.add.text(831, 769, "0", {
			fontFamily: "cpRasterGothTwentyEightCnd",
			fontSize: "65px",
			fontStyle: "bold",
			color: "#ffffff"
		});

		// agentListBg
		const agentListBg = this.add.image(375, 260, "epfphone", "phone/agent/listBg");
		agentListBg.setOrigin(0, 0);

		// agentTab1
		const agentTab1 = this.add.image(72, 377, "epfphone", "phone/agent/tab/1");
		agentTab1.setOrigin(0, 0);

		// agentTab2
		const agentTab2 = this.add.image(72, 450, "epfphone", "phone/agent/tab/2");
		agentTab2.setOrigin(0, 0);

		// agentTab3
		const agentTab3 = this.add.image(72, 523, "epfphone", "phone/agent/tab/3");
		agentTab3.setOrigin(0, 0);

		// agentTab4
		const agentTab4 = this.add.image(72, 596, "epfphone", "phone/agent/tab/4");
		agentTab4.setOrigin(0, 0);

		// agentTab5
		const agentTab5 = this.add.image(72, 669, "epfphone", "phone/agent/tab/5");
		agentTab5.setOrigin(0, 0);

		// agentTitle
		const agentTitle = this.add.image(201, 110, "epfphone", "phone/agent/title");
		agentTitle.setOrigin(0, 0);

		// agentTabHit1
		const agentTabHit1 = this.add.zone(105, 381, 262, 60);
		agentTabHit1.setOrigin(0, 0);

		// agentTabHit2
		const agentTabHit2 = this.add.zone(105, 453, 262, 60);
		agentTabHit2.setOrigin(0, 0);

		// agentTabHit3
		const agentTabHit3 = this.add.zone(105, 524, 262, 60);
		agentTabHit3.setOrigin(0, 0);

		// agentTabHit4
		const agentTabHit4 = this.add.zone(105, 596, 262, 60);
		agentTabHit4.setOrigin(0, 0);

		// agentTabHit5
		const agentTabHit5 = this.add.zone(105, 671, 262, 61);
		agentTabHit5.setOrigin(0, 0);

		// agentTrackBG
		const agentTrackBG = this.add.image(1269, 313, "epfphone", "phone/agent/trackBG");
		agentTrackBG.setOrigin(0, 0);

		// agentTrack
		const agentTrack = this.add.image(1275, 322, "epfphone", "phone/agent/track");
		agentTrack.setOrigin(0, 0);

		// agentBar
		const agentBar = this.add.image(1275, 322, "epfphone", "phone/agent/bar");
		agentBar.setOrigin(0, 0);

		// agentUp
		const agentUp = this.add.image(1264, 280, "epfphone", "phone/agent/up");
		agentUp.setOrigin(0, 0);

		// agentDown
		const agentDown = this.add.image(1264, 728, "epfphone", "phone/agent/down");
		agentDown.setOrigin(0, 0);

		// agentHelp
		const agentHelp = this.add.image(1332, 832, "epfphone", "phone/agent/help");
		agentHelp.setOrigin(0, 0);

		// agentHelpIcon
		const agentHelpIcon = this.add.image(1343, 838, "epfphone", "phone/agent/helpIcon");
		agentHelpIcon.setOrigin(0, 0);

		// agentClose
		const agentClose = this.add.image(1332, 93, "epfphone", "phone/agent/close");
		agentClose.setOrigin(0, 0);

		// agentCloseIcon
		const agentCloseIcon = this.add.image(1341, 101, "epfphone", "phone/agent/closeIcon");
		agentCloseIcon.setOrigin(0, 0);

		// agentExists
		const agentExists = this.add.image(0, 0, "epfphone", "phone/agent/exists/base");
		agentExists.setOrigin(0, 0);

		// agentExistsText
		const agentExistsText = this.add.image(515, 280, "epfphone", "phone/agent/exists/text");
		agentExistsText.setOrigin(0, 0);

		// agentExistsOk
		const agentExistsOk = this.add.image(676, 565, "epfphone", "phone/agent/exists/ok");
		agentExistsOk.setOrigin(0, 0);

		// agentInsufficient
		const agentInsufficient = this.add.image(0, 0, "epfphone", "phone/agent/insufficient/base");
		agentInsufficient.setOrigin(0, 0);

		// agentInsufficientText
		const agentInsufficientText = this.add.image(515, 280, "epfphone", "phone/agent/insufficient/text");
		agentInsufficientText.setOrigin(0, 0);

		// agentInsufficientOk
		const agentInsufficientOk = this.add.image(676, 565, "epfphone", "phone/agent/insufficient/ok");
		agentInsufficientOk.setOrigin(0, 0);

		// agentConfirm
		const agentConfirm = this.add.image(0, 0, "epfphone", "phone/agent/confirm/base");
		agentConfirm.setOrigin(0, 0);

		// agentConfirmText
		const agentConfirmText = this.add.image(515, 280, "epfphone", "phone/agent/confirm/text");
		agentConfirmText.setOrigin(0, 0);

		// agentConfirmOk
		const agentConfirmOk = this.add.image(583, 565, "epfphone", "phone/agent/confirm/ok");
		agentConfirmOk.setOrigin(0, 0);

		// agentConfirmCancel
		const agentConfirmCancel = this.add.image(777, 565, "epfphone", "phone/agent/confirm/cancel");
		agentConfirmCancel.setOrigin(0, 0);

		// agentInstructions
		const agentInstructions = this.add.image(0, 0, "epfphone", "phone/agent/instructions/base");
		agentInstructions.setOrigin(0, 0);

		// agentInstructionsText
		const agentInstructionsText = this.add.image(338, 282, "epfphone", "phone/agent/instructions/text");
		agentInstructionsText.setOrigin(0, 0);

		// agentInstructionsClose
		const agentInstructionsClose = this.add.image(1129, 273, "epfphone", "phone/agent/instructions/close");
		agentInstructionsClose.setOrigin(0, 0);

		// agentInstructionsCloseIcon
		const agentInstructionsCloseIcon = this.add.image(1139, 281, "epfphone", "phone/agent/instructions/closeIcon");
		agentInstructionsCloseIcon.setOrigin(0, 0);

		agentLayer.add([
			agentPhone, agentBase, agentStatus, agentRadarSweep, agentRadar, agentScan,
			agentListBg, agentTab1, agentTab2, agentTab3, agentTab4, agentTab5, agentTitle, agentUnused, agentTotal,
			agentTabHit1, agentTabHit2, agentTabHit3, agentTabHit4, agentTabHit5,
			agentTrackBG, agentTrack, agentBar, agentUp, agentDown,
			agentHelp, agentHelpIcon, agentClose, agentCloseIcon,
			agentExists, agentExistsOk, agentExistsText,
			agentInsufficient, agentInsufficientOk, agentInsufficientText,
			agentConfirm, agentConfirmOk, agentConfirmCancel, agentConfirmText,
			agentInstructions, agentInstructionsClose, agentInstructionsCloseIcon, agentInstructionsText
		]);

		// Setting instances starts here
		this.epfphone_phone = epfphonePhone;
		this.epfphone_close = epfphoneClose;
		this.epfphone_roomList = epfphoneRoomList;
		this.epfphone_teleportTrack = epfphoneTeleportTrack;
		this.epfphone_teleportBar = epfphoneTeleportBar;
		this.epfphone_teleportUp = epfphoneTeleportUp;
		this.epfphone_teleportDown = epfphoneTeleportDown;
		this.epfphone_swirl = epfphoneSwirl;
		this.epfphone_destination = epfphoneDestination;
		this.epfphone_distortion = epfphoneDistortion;
		this.epfphone_tooltip = epfphoneTooltip;

		this.views["appMenu"] = [epfphoneMenu, epfphoneIconAgentStatus, epfphoneIconFieldOps, epfphoneIconTeleport, epfphoneIconRecruit, epfphoneIconPuffle, epfphoneIconCommunication];
		this.views["recruit"] = [epfphoneRecruit, epfphoneRecruitClose];
		this.views["teleport"] = [epfphoneTeleport, epfphoneRoomList, epfphoneTeleportTrackBG, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown, epfphoneTeleportClose];
		this.views["teleportList"] = [epfphoneRoomList, epfphoneTeleportTrackBG, epfphoneTeleportTrack, epfphoneTeleportBar, epfphoneTeleportUp, epfphoneTeleportDown];
		this.views["countdown"] = [epfphoneSwirlBack, epfphoneSwirl, epfphoneSwirlFront, epfphoneCountdown, epfphoneDestination, epfphoneCancel];
		this.views["puffle"] = [epfphonePuffle, epfphoneFlare, epfphoneFlareTitle, epfphonePuffleClose];
		this.views["fieldOps"] = [epfphoneFieldOps, epfphoneFieldOpsOrders, epfphoneFieldOpsGoThere, epfphoneFieldOpsClose];
		this.views["communication"] = [epfphoneCommunication, epfphoneMessageList, epfphoneMessageScroll, epfphoneCommunicationClose];

		this.menuIcons["agentStatus"] = epfphoneIconAgentStatus;
		this.menuIcons["fieldOps"] = epfphoneIconFieldOps;
		this.menuIcons["teleport"] = epfphoneIconTeleport;
		this.menuIcons["recruit"] = epfphoneIconRecruit;
		this.menuIcons["puffle"] = epfphoneIconPuffle;
		this.menuIcons["communication"] = epfphoneIconCommunication;

		this.fieldOps = { blocker: epfphoneBlocker, base: epfphoneFieldOps, orders: epfphoneFieldOpsOrders, goThere: epfphoneFieldOpsGoThere };

		this.agent = {
			layer: agentLayer,
			listBg: agentListBg,
			scan: agentScan,
			unused: agentUnused,
			total: agentTotal,
			tabs: [agentTab1, agentTab2, agentTab3, agentTab4, agentTab5],
			tabHits: [agentTabHit1, agentTabHit2, agentTabHit3, agentTabHit4, agentTabHit5],
			track: agentTrack,
			bar: agentBar,
			up: agentUp,
			down: agentDown,
			help: agentHelp,
			close: agentClose,
			instructionsClose: agentInstructionsClose,
			dialogs: {
				exists: { parts: [agentExists, agentExistsText, agentExistsOk], ok: agentExistsOk },
				insufficient: { parts: [agentInsufficient, agentInsufficientText, agentInsufficientOk], ok: agentInsufficientOk },
				confirm: { parts: [agentConfirm, agentConfirmText, agentConfirmOk, agentConfirmCancel], ok: agentConfirmOk, cancel: agentConfirmCancel },
				instructions: { parts: [agentInstructions, agentInstructionsText, agentInstructionsClose, agentInstructionsCloseIcon] }
			}
		};
		// Setting instances ends here

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "epfphone_swirl",
			"phaserAnimationKey": "epfphone_swirl_play",
			"textureKey": "epfphone",
			"framePrefix": "phone/teleport/swirl/",
			"frames": Array.from({ length: 32 }, (_, i) => String(i + 2)),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "epfphone_distortion",
			"phaserAnimationKey": "epfphone_distortion_play",
			"textureKey": "epfphone",
			"framePrefix": "phone/phone/distortion/",
			"frames": Array.from({ length: 18 }, (_, i) => String(i + 1)),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "epfphone_scan",
			"phaserAnimationKey": "epfphone_scan_play",
			"textureKey": "epfphone",
			"framePrefix": "phone/agent/scan/",
			"frames": [
				...Array(11).fill("1"), "12",
				...Array.from({ length: 10 }, (_, i) => Array(4).fill(String(13 + i * 4))).flat()
			],
			"frameRate": 24,
			"repeat": -1
		});
		// Creating animations ends here

		this.agent.radarTween = this.tweens.add({
			targets: agentRadarSweep,
			angle: 360,
			duration: 3750,
			repeat: -1,
			paused: true
		});

		// Setting all interactives sprites starts here
		epfphoneBlocker.setInteractive();
		epfphoneBase.setInteractive({ pixelPerfect: true });
		epfphoneClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		epfphoneHome.setInteractive({ useHandCursor: true });
		epfphoneCancel.setInteractive({ pixelPerfect: true, useHandCursor: true });
		epfphoneFlare.setInteractive({ pixelPerfect: true, useHandCursor: true });
		epfphoneFieldOpsGoThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentHelp.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		agentInstructionsClose.setInteractive({ pixelPerfect: true, useHandCursor: true });

		for(const blocker of [agentPhone, agentExists, agentInsufficient, agentConfirm, agentInstructions]) {
			blocker.setInteractive({ pixelPerfect: true });
		}

		for(const hit of this.agent.tabHits) {
			hit.setInteractive({ useHandCursor: true });
		}

		for(const button of [agentExistsOk, agentInsufficientOk, agentConfirmOk, agentConfirmCancel]) {
			button.setInteractive({ pixelPerfect: true, useHandCursor: true });
		}

		for(const close of [epfphoneRecruitClose, epfphoneTeleportClose, epfphonePuffleClose, epfphoneFieldOpsClose, epfphoneCommunicationClose]) {
			close.setInteractive({ pixelPerfect: true, useHandCursor: true });
		}

		for(const icon of Object.values(this.menuIcons)) {
			icon.setInteractive({ pixelPerfect: true, useHandCursor: true });
		}
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(epfphoneCancel, "phone/teleport/cancel");
		addButtonStates(epfphoneFlare, "phone/puffle/flare");
		addButtonStates(epfphoneFieldOpsGoThere, "phone/fieldops/goThere");
		addButtonStates(agentHelp, "phone/agent/help");
		addButtonStates(agentClose, "phone/agent/close");
		addButtonStates(agentInstructionsClose, "phone/agent/instructions/close");
		addButtonStates(agentExistsOk, "phone/agent/exists/ok");
		addButtonStates(agentInsufficientOk, "phone/agent/insufficient/ok");
		addButtonStates(agentConfirmOk, "phone/agent/confirm/ok");
		addButtonStates(agentConfirmCancel, "phone/agent/confirm/cancel");

		addCloseStates(this, epfphoneClose);

		epfphoneBase.on("pointerdown", (pointer) => {
			const pos = epfphonePhone.pointToContainer(pointer);
			if(pos.x >= 0 && pos.x <= 360 && pos.y >= 0 && pos.y <= 579) {
				return;
			}

			startPhoneDrag(this, pointer);
		});

		this.input.on("pointermove", (pointer) => {
			dragPhone(this, pointer);
		});

		this.input.on("pointerup", () => {
			stopPhoneDrag(this);
		});

		epfphoneClose.on("pointerdown", () => {
			closePhone(this);
		});

		epfphoneHome.on("pointerover", () => {
			showTooltip(this, "EPF Command Room");
		});

		epfphoneHome.on("pointerout", () => {
			showTooltip(this, "");
		});

		epfphoneHome.on("pointerup", () => {
			pressHome(this);
		});

		epfphoneCancel.on("pointerup", () => {
			cancelTeleport(this);
		});

		epfphoneFlare.on("pointerup", () => {
			callFlare(this);
		});

		epfphoneFieldOpsGoThere.on("pointerup", () => {
			goToCommandRoom(this);
		});

		epfphoneDistortion.on("animationcomplete", () => {
			epfphoneDistortion.visible = false;
		});

		for(const close of [epfphoneRecruitClose, epfphoneTeleportClose, epfphonePuffleClose, epfphoneFieldOpsClose, epfphoneCommunicationClose]) {
			addButtonStates(close, close.frame.name);
			close.on("pointerup", () => {
				showMenu(this);
			});
		}

		for(const [name, icon] of Object.entries(this.menuIcons)) {
			icon.setAlpha(0.65);
			icon.on("pointerover", () => {
				icon.setAlpha(1);
				showTooltip(this, iconTitle(name));
			});

			icon.on("pointerout", () => {
				icon.setAlpha(0.65);
				showTooltip(this, "");
			});

			icon.on("pointerdown", () => {
				icon.setAlpha(0.65);
				pressIcon(this, name);
			});
		}
		// All interactive events end here

		createRoomList(this);
		createAgentStatus(this);
		setupPhone(this);
		this.sceneManager.sendToTop(SCENE_INTERFACE_EPF_PHONE);
	}

	update() {
		syncScrollMask(this.teleportScroll);
	}
}
