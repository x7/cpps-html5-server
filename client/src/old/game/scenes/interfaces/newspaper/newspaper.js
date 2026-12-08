import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addCatalogButtonStates, createCatalogClip, goToCatalogPage, refreshCatalogInput, setCatalogClipFrame, setCatalogHitArea, stepCatalogClip } from '../../catalogs/catalogHelper.js';
import { addNewspaperDots } from './newspaperHelper.js';
import { showFeatureNotAdded } from '../../error/errorHelper.js';
import { SCENE_INTERFACE_NEWSPAPER } from '../../sceneNames.js';

// dot to dot
const DOT_POSITIONS = [
    { x: 1223.91, y: 705.74 },
    { x: 1147.01, y: 701.08 },
    { x: 1066.29, y: 660.49 },
    { x: 1014.24, y: 600.4 },
    { x: 1007.09, y: 534.53 },
    { x: 1086.55, y: 503.14 },
    { x: 1083.08, y: 419.2 },
    { x: 1131.18, y: 367.36 },
    { x: 1158.13, y: 306.89 },
    { x: 1151.89, y: 236.0 },
    { x: 1211.2, y: 201.96 },
    { x: 1277.91, y: 241.79 },
    { x: 1250.1, y: 310.28 },
    { x: 1288.95, y: 415.6 },
    { x: 1313.94, y: 472.16 },
    { x: 1343.28, y: 548.65 },
    { x: 1374.23, y: 603.11 },
    { x: 1298.05, y: 650.44 }
];
const DOT_PICS = [
    { frame: "newspaper/pageArtcomicsDotsPic1", x: 795, y: 169 },
    { frame: "newspaper/pageArtcomicsDotsPic2", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic3", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic4", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic5", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic6", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic7", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic8", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic9", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic10", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic11", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic12", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic13", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic14", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic15", x: 768, y: 139 },
    { frame: "newspaper/pageArtcomicsDotsPic16", x: 768, y: 139 }
];

export class InterfaceNewspaperScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_NEWSPAPER);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "newspaper",
			paths: ["assets/interfaces/newspaper/newspaper.json"]
		});
	}

	createContent() {
		// newspaperBlocker
		const newspaperBlocker = this.add.zone(0, 0, 1520, 960);
		newspaperBlocker.setOrigin(0, 0);

		// newspaperPageMainArt1
		const newspaperPageMainArt1 = this.add.image(170, 41, "newspaper", "newspaper/pageMainArt1");
		newspaperPageMainArt1.setOrigin(0, 0);

		// newspaperPageMainArt2
		const newspaperPageMainArt2 = this.add.image(205, 528, "newspaper", "newspaper/pageMainArt2");
		newspaperPageMainArt2.setOrigin(0, 0);

		// newspaperPageMainToPageJokes1
		const newspaperPageMainToPageJokes1 = this.add.image(209, 711, "newspaper", "newspaper/pageMainToPageJokes1");
		newspaperPageMainToPageJokes1.setOrigin(0, 0);

		// newspaperPageMainToPageJokes1Button
		const newspaperPageMainToPageJokes1Button = this.add.zone(209, 711, 202, 43);
		newspaperPageMainToPageJokes1Button.setOrigin(0, 0);

		// newspaperPageMainToPageArtcomics1
		const newspaperPageMainToPageArtcomics1 = this.add.image(209, 749, "newspaper", "newspaper/pageMainToPageArtcomics1");
		newspaperPageMainToPageArtcomics1.setOrigin(0, 0);

		// newspaperPageMainToPageArtcomics1Button
		const newspaperPageMainToPageArtcomics1Button = this.add.zone(209, 749, 203, 39);
		newspaperPageMainToPageArtcomics1Button.setOrigin(0, 0);

		// newspaperPageMainToPageTopSecrets
		const newspaperPageMainToPageTopSecrets = this.add.image(206, 602, "newspaper", "newspaper/pageMainToPageTopSecrets");
		newspaperPageMainToPageTopSecrets.setOrigin(0, 0);

		// newspaperPageMainToPageTopSecretsButton
		const newspaperPageMainToPageTopSecretsButton = this.add.zone(206, 602, 203, 40);
		newspaperPageMainToPageTopSecretsButton.setOrigin(0, 0);

		// newspaperPageMainToPageEvents
		const newspaperPageMainToPageEvents = this.add.image(210, 785, "newspaper", "newspaper/pageMainToPageEvents");
		newspaperPageMainToPageEvents.setOrigin(0, 0);

		// newspaperPageMainToPageEventsButton
		const newspaperPageMainToPageEventsButton = this.add.zone(210, 785, 202, 41);
		newspaperPageMainToPageEventsButton.setOrigin(0, 0);

		// newspaperPageMainToPageJokes2
		const newspaperPageMainToPageJokes2 = this.add.image(208, 639, "newspaper", "newspaper/pageMainToPageJokes2");
		newspaperPageMainToPageJokes2.setOrigin(0, 0);

		// newspaperPageMainToPageJokes2Button
		const newspaperPageMainToPageJokes2Button = this.add.zone(208, 639, 200, 40);
		newspaperPageMainToPageJokes2Button.setOrigin(0, 0);

		// newspaperPageMainToPageAdvice1
		const newspaperPageMainToPageAdvice1 = this.add.image(206, 566, "newspaper", "newspaper/pageMainToPageAdvice1");
		newspaperPageMainToPageAdvice1.setOrigin(0, 0);

		// newspaperPageMainToPageAdvice1Button
		const newspaperPageMainToPageAdvice1Button = this.add.zone(206, 566, 201, 40);
		newspaperPageMainToPageAdvice1Button.setOrigin(0, 0);

		// newspaperPageMainToPageArtcomics2
		const newspaperPageMainToPageArtcomics2 = this.add.image(208, 674, "newspaper", "newspaper/pageMainToPageArtcomics2");
		newspaperPageMainToPageArtcomics2.setOrigin(0, 0);

		// newspaperPageMainToPageArtcomics2Button
		const newspaperPageMainToPageArtcomics2Button = this.add.zone(208, 674, 202, 41);
		newspaperPageMainToPageArtcomics2Button.setOrigin(0, 0);

		// newspaperPageMainToPageTour1
		const newspaperPageMainToPageTour1 = this.add.image(205, 530, "newspaper", "newspaper/pageMainToPageTour1");
		newspaperPageMainToPageTour1.setOrigin(0, 0);

		// newspaperPageMainToPageTour1Button
		const newspaperPageMainToPageTour1Button = this.add.zone(205, 530, 201, 39);
		newspaperPageMainToPageTour1Button.setOrigin(0, 0);

		// newspaperPageMainArt3
		const newspaperPageMainArt3 = this.add.image(59, 271, "newspaper", "newspaper/pageMainArt3");
		newspaperPageMainArt3.setOrigin(0, 0);

		// newspaperPageMainNext1
		const newspaperPageMainNext1 = this.add.image(1115, 816, "newspaper", "newspaper/pageMainNext1");
		newspaperPageMainNext1.setOrigin(0, 0);

		// newspaperPageMainNext1Button
		const newspaperPageMainNext1Button = this.add.zone(1108, 810, 220, 35);
		newspaperPageMainNext1Button.setOrigin(0, 0);

		// newspaperPageMainArt4
		const newspaperPageMainArt4 = this.add.image(1118, 260, "newspaper", "newspaper/pageMainArt4");
		newspaperPageMainArt4.setOrigin(0, 0);

		// newspaperPageMainAuntMcClipFrame1Art
		const newspaperPageMainAuntMcClipFrame1Art = this.add.image(999, 259, "newspaper", "newspaper/pageMainAuntMcClipFrame1Art");
		newspaperPageMainAuntMcClipFrame1Art.setOrigin(0, 0);

		// newspaperPageMainAuntMcClipFrame1
		const newspaperPageMainAuntMcClipFrame1 = this.add.container(0, 0, [
			newspaperPageMainAuntMcClipFrame1Art
		]);

		// newspaperPageMainAuntMcClipFrame2Art
		const newspaperPageMainAuntMcClipFrame2Art = this.add.image(999, 259, "newspaper", "newspaper/pageMainAuntMcClipFrame2Art");
		newspaperPageMainAuntMcClipFrame2Art.setOrigin(0, 0);

		// newspaperPageMainAuntMcClipFrame2
		const newspaperPageMainAuntMcClipFrame2 = this.add.container(0, 0, [
			newspaperPageMainAuntMcClipFrame2Art
		]);

		// newspaperPageMainArt5
		const newspaperPageMainArt5 = this.add.image(172, 50, "newspaper", "newspaper/pageMainArt5");
		newspaperPageMainArt5.setOrigin(0, 0);

		// newspaperPageMainToPageWeNeedYou
		const newspaperPageMainToPageWeNeedYou = this.add.image(192, 105, "newspaper", "newspaper/pageMainToPageWeNeedYou");
		newspaperPageMainToPageWeNeedYou.setOrigin(0, 0);

		// newspaperPageMainToPageWeNeedYouButton
		const newspaperPageMainToPageWeNeedYouButton = this.add.zone(190, 102, 148, 90);
		newspaperPageMainToPageWeNeedYouButton.setOrigin(0, 0);

		// newspaperPageMainNext2Button
		const newspaperPageMainNext2Button = this.add.zone(430, 476, 880, 338);
		newspaperPageMainNext2Button.setOrigin(0, 0);

		// newspaperPageMainToPageAdvice2Button
		const newspaperPageMainToPageAdvice2Button = this.add.zone(979, 245, 336, 202);
		newspaperPageMainToPageAdvice2Button.setOrigin(0, 0);

		// newspaperPageMainToPage03Button
		const newspaperPageMainToPage03Button = this.add.zone(202, 258, 400, 203);
		newspaperPageMainToPage03Button.setOrigin(0, 0);

		// newspaperPageMainToPageTour2Button
		const newspaperPageMainToPageTour2Button = this.add.zone(612, 251, 358, 203);
		newspaperPageMainToPageTour2Button.setOrigin(0, 0);

		// newspaperPageMainClose
		const newspaperPageMainClose = this.add.image(1225, 47, "newspaper", "newspaper/pageMainClose");
		newspaperPageMainClose.setOrigin(0, 0);

		// newspaperPageMainCloseButton
		const newspaperPageMainCloseButton = this.add.zone(1184, 19, 177, 282);
		newspaperPageMainCloseButton.setOrigin(0, 0);

		// newspaperPageMain
		const newspaperPageMain = this.add.container(0, 0, [
			newspaperPageMainArt1,
			newspaperPageMainArt2,
			newspaperPageMainToPageJokes1,
			newspaperPageMainToPageJokes1Button,
			newspaperPageMainToPageArtcomics1,
			newspaperPageMainToPageArtcomics1Button,
			newspaperPageMainToPageTopSecrets,
			newspaperPageMainToPageTopSecretsButton,
			newspaperPageMainToPageEvents,
			newspaperPageMainToPageEventsButton,
			newspaperPageMainToPageJokes2,
			newspaperPageMainToPageJokes2Button,
			newspaperPageMainToPageAdvice1,
			newspaperPageMainToPageAdvice1Button,
			newspaperPageMainToPageArtcomics2,
			newspaperPageMainToPageArtcomics2Button,
			newspaperPageMainToPageTour1,
			newspaperPageMainToPageTour1Button,
			newspaperPageMainArt3,
			newspaperPageMainNext1,
			newspaperPageMainNext1Button,
			newspaperPageMainArt4,
			newspaperPageMainAuntMcClipFrame1,
			newspaperPageMainAuntMcClipFrame2,
			newspaperPageMainArt5,
			newspaperPageMainToPageWeNeedYou,
			newspaperPageMainToPageWeNeedYouButton,
			newspaperPageMainNext2Button,
			newspaperPageMainToPageAdvice2Button,
			newspaperPageMainToPage03Button,
			newspaperPageMainToPageTour2Button,
			newspaperPageMainClose,
			newspaperPageMainCloseButton
		]);

		// newspaperPage02Art1
		const newspaperPage02Art1 = this.add.image(0, 15, "newspaper", "newspaper/page02Art1");
		newspaperPage02Art1.setOrigin(0, 0);

		// newspaperPage02Previous1
		const newspaperPage02Previous1 = this.add.image(27, 56, "newspaper", "newspaper/page02Previous1");
		newspaperPage02Previous1.setOrigin(0, 0);

		// newspaperPage02Previous1Button
		const newspaperPage02Previous1Button = this.add.zone(1, 23, 198, 330);
		newspaperPage02Previous1Button.setOrigin(0, 0);

		// newspaperPage02Art2
		const newspaperPage02Art2 = this.add.image(580, 43, "newspaper", "newspaper/page02Art2");
		newspaperPage02Art2.setOrigin(0, 0);

		// newspaperPage02Next
		const newspaperPage02Next = this.add.image(1358, 639, "newspaper", "newspaper/page02Next");
		newspaperPage02Next.setOrigin(0, 0);

		// newspaperPage02NextButton
		const newspaperPage02NextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPage02NextButton.setOrigin(0, 0);

		// newspaperPage02Previous2
		const newspaperPage02Previous2 = this.add.image(38, 664, "newspaper", "newspaper/page02Previous2");
		newspaperPage02Previous2.setOrigin(0, 0);

		// newspaperPage02Previous2Button
		const newspaperPage02Previous2Button = this.add.zone(16, 626, 175, 282);
		newspaperPage02Previous2Button.setOrigin(0, 0);

		// newspaperPage02Close
		const newspaperPage02Close = this.add.image(1345, 32, "newspaper", "newspaper/page02Close");
		newspaperPage02Close.setOrigin(0, 0);

		// newspaperPage02CloseButton
		const newspaperPage02CloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPage02CloseButton.setOrigin(0, 0);

		// newspaperPage02
		const newspaperPage02 = this.add.container(0, 0, [
			newspaperPage02Art1,
			newspaperPage02Previous1,
			newspaperPage02Previous1Button,
			newspaperPage02Art2,
			newspaperPage02Next,
			newspaperPage02NextButton,
			newspaperPage02Previous2,
			newspaperPage02Previous2Button,
			newspaperPage02Close,
			newspaperPage02CloseButton
		]);
		newspaperPage02.visible = false;

		// newspaperPage03Art1
		const newspaperPage03Art1 = this.add.image(28, 15, "newspaper", "newspaper/page03Art1");
		newspaperPage03Art1.setOrigin(0, 0);

		// newspaperPage03ToPageMain
		const newspaperPage03ToPageMain = this.add.image(27, 56, "newspaper", "newspaper/page03ToPageMain");
		newspaperPage03ToPageMain.setOrigin(0, 0);

		// newspaperPage03ToPageMainButton
		const newspaperPage03ToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPage03ToPageMainButton.setOrigin(0, 0);

		// newspaperPage03Art2
		const newspaperPage03Art2 = this.add.image(580, 43, "newspaper", "newspaper/page03Art2");
		newspaperPage03Art2.setOrigin(0, 0);

		// newspaperPage03Next
		const newspaperPage03Next = this.add.image(1358, 639, "newspaper", "newspaper/page03Next");
		newspaperPage03Next.setOrigin(0, 0);

		// newspaperPage03NextButton
		const newspaperPage03NextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPage03NextButton.setOrigin(0, 0);

		// newspaperPage03Previous
		const newspaperPage03Previous = this.add.image(38, 664, "newspaper", "newspaper/page03Previous");
		newspaperPage03Previous.setOrigin(0, 0);

		// newspaperPage03PreviousButton
		const newspaperPage03PreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPage03PreviousButton.setOrigin(0, 0);

		// newspaperPage03Close
		const newspaperPage03Close = this.add.image(1345, 32, "newspaper", "newspaper/page03Close");
		newspaperPage03Close.setOrigin(0, 0);

		// newspaperPage03CloseButton
		const newspaperPage03CloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPage03CloseButton.setOrigin(0, 0);

		// newspaperPage03
		const newspaperPage03 = this.add.container(0, 0, [
			newspaperPage03Art1,
			newspaperPage03ToPageMain,
			newspaperPage03ToPageMainButton,
			newspaperPage03Art2,
			newspaperPage03Next,
			newspaperPage03NextButton,
			newspaperPage03Previous,
			newspaperPage03PreviousButton,
			newspaperPage03Close,
			newspaperPage03CloseButton
		]);
		newspaperPage03.visible = false;

		// newspaperPageTourArt1
		const newspaperPageTourArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageTourArt1");
		newspaperPageTourArt1.setOrigin(0, 0);

		// newspaperPageTourToPageMain
		const newspaperPageTourToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageTourToPageMain");
		newspaperPageTourToPageMain.setOrigin(0, 0);

		// newspaperPageTourToPageMainButton
		const newspaperPageTourToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageTourToPageMainButton.setOrigin(0, 0);

		// newspaperPageTourArt2
		const newspaperPageTourArt2 = this.add.image(66, 43, "newspaper", "newspaper/pageTourArt2");
		newspaperPageTourArt2.setOrigin(0, 0);

		// newspaperPageTourNext
		const newspaperPageTourNext = this.add.image(1358, 639, "newspaper", "newspaper/pageTourNext");
		newspaperPageTourNext.setOrigin(0, 0);

		// newspaperPageTourNextButton
		const newspaperPageTourNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageTourNextButton.setOrigin(0, 0);

		// newspaperPageTourPrevious
		const newspaperPageTourPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageTourPrevious");
		newspaperPageTourPrevious.setOrigin(0, 0);

		// newspaperPageTourPreviousButton
		const newspaperPageTourPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageTourPreviousButton.setOrigin(0, 0);

		// newspaperPageTourClose
		const newspaperPageTourClose = this.add.image(1345, 32, "newspaper", "newspaper/pageTourClose");
		newspaperPageTourClose.setOrigin(0, 0);

		// newspaperPageTourCloseButton
		const newspaperPageTourCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageTourCloseButton.setOrigin(0, 0);

		// newspaperPageTour
		const newspaperPageTour = this.add.container(0, 0, [
			newspaperPageTourArt1,
			newspaperPageTourToPageMain,
			newspaperPageTourToPageMainButton,
			newspaperPageTourArt2,
			newspaperPageTourNext,
			newspaperPageTourNextButton,
			newspaperPageTourPrevious,
			newspaperPageTourPreviousButton,
			newspaperPageTourClose,
			newspaperPageTourCloseButton
		]);
		newspaperPageTour.visible = false;

		// newspaperPageTour2Art1
		const newspaperPageTour2Art1 = this.add.image(28, 15, "newspaper", "newspaper/pageTour2Art1");
		newspaperPageTour2Art1.setOrigin(0, 0);

		// newspaperPageTour2ToPageMain
		const newspaperPageTour2ToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageTour2ToPageMain");
		newspaperPageTour2ToPageMain.setOrigin(0, 0);

		// newspaperPageTour2ToPageMainButton
		const newspaperPageTour2ToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageTour2ToPageMainButton.setOrigin(0, 0);

		// newspaperPageTour2Art2
		const newspaperPageTour2Art2 = this.add.image(580, 43, "newspaper", "newspaper/pageTour2Art2");
		newspaperPageTour2Art2.setOrigin(0, 0);

		// newspaperPageTour2Next
		const newspaperPageTour2Next = this.add.image(1358, 639, "newspaper", "newspaper/pageTour2Next");
		newspaperPageTour2Next.setOrigin(0, 0);

		// newspaperPageTour2NextButton
		const newspaperPageTour2NextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageTour2NextButton.setOrigin(0, 0);

		// newspaperPageTour2Previous
		const newspaperPageTour2Previous = this.add.image(38, 664, "newspaper", "newspaper/pageTour2Previous");
		newspaperPageTour2Previous.setOrigin(0, 0);

		// newspaperPageTour2PreviousButton
		const newspaperPageTour2PreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageTour2PreviousButton.setOrigin(0, 0);

		// newspaperPageTour2Close
		const newspaperPageTour2Close = this.add.image(1345, 32, "newspaper", "newspaper/pageTour2Close");
		newspaperPageTour2Close.setOrigin(0, 0);

		// newspaperPageTour2CloseButton
		const newspaperPageTour2CloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageTour2CloseButton.setOrigin(0, 0);

		// newspaperPageTour2
		const newspaperPageTour2 = this.add.container(0, 0, [
			newspaperPageTour2Art1,
			newspaperPageTour2ToPageMain,
			newspaperPageTour2ToPageMainButton,
			newspaperPageTour2Art2,
			newspaperPageTour2Next,
			newspaperPageTour2NextButton,
			newspaperPageTour2Previous,
			newspaperPageTour2PreviousButton,
			newspaperPageTour2Close,
			newspaperPageTour2CloseButton
		]);
		newspaperPageTour2.visible = false;

		// newspaperPageAdviceArt1
		const newspaperPageAdviceArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageAdviceArt1");
		newspaperPageAdviceArt1.setOrigin(0, 0);

		// newspaperPageAdviceAuntMcClipFrame1Art
		const newspaperPageAdviceAuntMcClipFrame1Art = this.add.image(67, 161, "newspaper", "newspaper/pageAdviceAuntMcClipFrame1Art");
		newspaperPageAdviceAuntMcClipFrame1Art.setOrigin(0, 0);

		// newspaperPageAdviceAuntMcClipFrame1
		const newspaperPageAdviceAuntMcClipFrame1 = this.add.container(0, 0, [
			newspaperPageAdviceAuntMcClipFrame1Art
		]);

		// newspaperPageAdviceAuntMcClipFrame2Art
		const newspaperPageAdviceAuntMcClipFrame2Art = this.add.image(67, 161, "newspaper", "newspaper/pageAdviceAuntMcClipFrame2Art");
		newspaperPageAdviceAuntMcClipFrame2Art.setOrigin(0, 0);

		// newspaperPageAdviceAuntMcClipFrame2
		const newspaperPageAdviceAuntMcClipFrame2 = this.add.container(0, 0, [
			newspaperPageAdviceAuntMcClipFrame2Art
		]);

		// newspaperPageAdviceHoverButton
		const newspaperPageAdviceHoverButton = this.add.zone(91, 195, 72, 45);
		newspaperPageAdviceHoverButton.setOrigin(0, 0);

		// newspaperPageAdviceArt2
		const newspaperPageAdviceArt2 = this.add.image(64, 50, "newspaper", "newspaper/pageAdviceArt2");
		newspaperPageAdviceArt2.setOrigin(0, 0);

		// newspaperPageAdviceToPageMain
		const newspaperPageAdviceToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageAdviceToPageMain");
		newspaperPageAdviceToPageMain.setOrigin(0, 0);

		// newspaperPageAdviceToPageMainButton
		const newspaperPageAdviceToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageAdviceToPageMainButton.setOrigin(0, 0);

		// newspaperPageAdviceArt3
		const newspaperPageAdviceArt3 = this.add.image(580, 43, "newspaper", "newspaper/pageAdviceArt3");
		newspaperPageAdviceArt3.setOrigin(0, 0);

		// newspaperPageAdviceNext
		const newspaperPageAdviceNext = this.add.image(1358, 639, "newspaper", "newspaper/pageAdviceNext");
		newspaperPageAdviceNext.setOrigin(0, 0);

		// newspaperPageAdviceNextButton
		const newspaperPageAdviceNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageAdviceNextButton.setOrigin(0, 0);

		// newspaperPageAdvicePrevious
		const newspaperPageAdvicePrevious = this.add.image(38, 664, "newspaper", "newspaper/pageAdvicePrevious");
		newspaperPageAdvicePrevious.setOrigin(0, 0);

		// newspaperPageAdvicePreviousButton
		const newspaperPageAdvicePreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageAdvicePreviousButton.setOrigin(0, 0);

		// newspaperPageAdviceClose
		const newspaperPageAdviceClose = this.add.image(1345, 32, "newspaper", "newspaper/pageAdviceClose");
		newspaperPageAdviceClose.setOrigin(0, 0);

		// newspaperPageAdviceCloseButton
		const newspaperPageAdviceCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageAdviceCloseButton.setOrigin(0, 0);

		// newspaperPageAdvice
		const newspaperPageAdvice = this.add.container(0, 0, [
			newspaperPageAdviceArt1,
			newspaperPageAdviceAuntMcClipFrame1,
			newspaperPageAdviceAuntMcClipFrame2,
			newspaperPageAdviceHoverButton,
			newspaperPageAdviceArt2,
			newspaperPageAdviceToPageMain,
			newspaperPageAdviceToPageMainButton,
			newspaperPageAdviceArt3,
			newspaperPageAdviceNext,
			newspaperPageAdviceNextButton,
			newspaperPageAdvicePrevious,
			newspaperPageAdvicePreviousButton,
			newspaperPageAdviceClose,
			newspaperPageAdviceCloseButton
		]);
		newspaperPageAdvice.visible = false;

		// newspaperPageTopSecretsArt1
		const newspaperPageTopSecretsArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageTopSecretsArt1");
		newspaperPageTopSecretsArt1.setOrigin(0, 0);

		// newspaperPageTopSecretsForm
		const newspaperPageTopSecretsForm = this.add.image(462, 697, "newspaper", "newspaper/pageTopSecretsForm");
		newspaperPageTopSecretsForm.setOrigin(0, 0);

		// newspaperPageTopSecretsFormButton
		const newspaperPageTopSecretsFormButton = this.add.zone(462, 697, 186, 54);
		newspaperPageTopSecretsFormButton.setOrigin(0, 0);

		// newspaperPageTopSecretsArt2
		const newspaperPageTopSecretsArt2 = this.add.image(64, 50, "newspaper", "newspaper/pageTopSecretsArt2");
		newspaperPageTopSecretsArt2.setOrigin(0, 0);

		// newspaperPageTopSecretsToPageMain
		const newspaperPageTopSecretsToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageTopSecretsToPageMain");
		newspaperPageTopSecretsToPageMain.setOrigin(0, 0);

		// newspaperPageTopSecretsToPageMainButton
		const newspaperPageTopSecretsToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageTopSecretsToPageMainButton.setOrigin(0, 0);

		// newspaperPageTopSecretsArt3
		const newspaperPageTopSecretsArt3 = this.add.image(580, 43, "newspaper", "newspaper/pageTopSecretsArt3");
		newspaperPageTopSecretsArt3.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1Art
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1Art = this.add.image(801, 652, "newspaper", "newspaper/pageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1Art");
		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1Art.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1 = this.add.container(0, 0, [
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1Art
		]);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art1
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art1 = this.add.image(785, 60, "newspaper", "newspaper/pageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art1");
		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art1.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton = this.add.zone(785, 60, 652, 744);
		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art2
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art2 = this.add.image(819, 78, "newspaper", "newspaper/pageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art2");
		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art2.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2
		const newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2 = this.add.container(0, 0, [
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art1,
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton,
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2Art2
		]);

		// newspaperPageTopSecretsClip297ClipFrame1Secret
		const newspaperPageTopSecretsClip297ClipFrame1Secret = this.add.image(781, 665, "newspaper", "newspaper/pageTopSecretsClip297ClipFrame1Secret");
		newspaperPageTopSecretsClip297ClipFrame1Secret.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1SecretButton
		const newspaperPageTopSecretsClip297ClipFrame1SecretButton = this.add.zone(781, 665, 646, 139);
		newspaperPageTopSecretsClip297ClipFrame1SecretButton.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1Art
		const newspaperPageTopSecretsClip297ClipFrame1Art = this.add.image(822, 735, "newspaper", "newspaper/pageTopSecretsClip297ClipFrame1Art");
		newspaperPageTopSecretsClip297ClipFrame1Art.setOrigin(0, 0);

		// newspaperPageTopSecretsClip297ClipFrame1
		const newspaperPageTopSecretsClip297ClipFrame1 = this.add.container(0, 0, [
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1,
			newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2,
			newspaperPageTopSecretsClip297ClipFrame1Secret,
			newspaperPageTopSecretsClip297ClipFrame1SecretButton,
			newspaperPageTopSecretsClip297ClipFrame1Art
		]);

		// newspaperPageTopSecretsNext
		const newspaperPageTopSecretsNext = this.add.image(1358, 639, "newspaper", "newspaper/pageTopSecretsNext");
		newspaperPageTopSecretsNext.setOrigin(0, 0);

		// newspaperPageTopSecretsNextButton
		const newspaperPageTopSecretsNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageTopSecretsNextButton.setOrigin(0, 0);

		// newspaperPageTopSecretsPrevious
		const newspaperPageTopSecretsPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageTopSecretsPrevious");
		newspaperPageTopSecretsPrevious.setOrigin(0, 0);

		// newspaperPageTopSecretsPreviousButton
		const newspaperPageTopSecretsPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageTopSecretsPreviousButton.setOrigin(0, 0);

		// newspaperPageTopSecretsClose
		const newspaperPageTopSecretsClose = this.add.image(1345, 32, "newspaper", "newspaper/pageTopSecretsClose");
		newspaperPageTopSecretsClose.setOrigin(0, 0);

		// newspaperPageTopSecretsCloseButton
		const newspaperPageTopSecretsCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageTopSecretsCloseButton.setOrigin(0, 0);

		// newspaperPageTopSecrets
		const newspaperPageTopSecrets = this.add.container(0, 0, [
			newspaperPageTopSecretsArt1,
			newspaperPageTopSecretsForm,
			newspaperPageTopSecretsFormButton,
			newspaperPageTopSecretsArt2,
			newspaperPageTopSecretsToPageMain,
			newspaperPageTopSecretsToPageMainButton,
			newspaperPageTopSecretsArt3,
			newspaperPageTopSecretsClip297ClipFrame1,
			newspaperPageTopSecretsNext,
			newspaperPageTopSecretsNextButton,
			newspaperPageTopSecretsPrevious,
			newspaperPageTopSecretsPreviousButton,
			newspaperPageTopSecretsClose,
			newspaperPageTopSecretsCloseButton
		]);
		newspaperPageTopSecrets.visible = false;

		// newspaperPageJokesArt1
		const newspaperPageJokesArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageJokesArt1");
		newspaperPageJokesArt1.setOrigin(0, 0);

		// newspaperPageJokesToPageMain
		const newspaperPageJokesToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageJokesToPageMain");
		newspaperPageJokesToPageMain.setOrigin(0, 0);

		// newspaperPageJokesToPageMainButton
		const newspaperPageJokesToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageJokesToPageMainButton.setOrigin(0, 0);

		// newspaperPageJokesArt2
		const newspaperPageJokesArt2 = this.add.image(580, 43, "newspaper", "newspaper/pageJokesArt2");
		newspaperPageJokesArt2.setOrigin(0, 0);

		// newspaperPageJokesAnswers
		const newspaperPageJokesAnswers = this.add.image(414, 574, "newspaper", "newspaper/pageJokesAnswers");
		newspaperPageJokesAnswers.setOrigin(0, 0);

		// newspaperPageJokesAnswersButton
		const newspaperPageJokesAnswersButton = this.add.zone(411, 575, 171, 36);
		newspaperPageJokesAnswersButton.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame1
		const newspaperPageJokesAnswersClipFrame1 = this.add.container(0, 0);

		// newspaperPageJokesAnswersClipFrame2Answers1Button
		const newspaperPageJokesAnswersClipFrame2Answers1Button = this.add.zone(123, 268, 546, 389);
		newspaperPageJokesAnswersClipFrame2Answers1Button.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame2Art1
		const newspaperPageJokesAnswersClipFrame2Art1 = this.add.image(124, 269, "newspaper", "newspaper/pageJokesAnswersClipFrame2Art1");
		newspaperPageJokesAnswersClipFrame2Art1.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame2Answers2
		const newspaperPageJokesAnswersClipFrame2Answers2 = this.add.image(524, 587, "newspaper", "newspaper/pageJokesAnswersClipFrame2Answers2");
		newspaperPageJokesAnswersClipFrame2Answers2.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame2Answers2Button
		const newspaperPageJokesAnswersClipFrame2Answers2Button = this.add.zone(517, 583, 117, 38);
		newspaperPageJokesAnswersClipFrame2Answers2Button.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame2Art2
		const newspaperPageJokesAnswersClipFrame2Art2 = this.add.image(249, 322, "newspaper", "newspaper/pageJokesAnswersClipFrame2Art2");
		newspaperPageJokesAnswersClipFrame2Art2.setOrigin(0, 0);

		// newspaperPageJokesAnswersClipFrame2
		const newspaperPageJokesAnswersClipFrame2 = this.add.container(0, 0, [
			newspaperPageJokesAnswersClipFrame2Answers1Button,
			newspaperPageJokesAnswersClipFrame2Art1,
			newspaperPageJokesAnswersClipFrame2Answers2,
			newspaperPageJokesAnswersClipFrame2Answers2Button,
			newspaperPageJokesAnswersClipFrame2Art2
		]);

		// newspaperPageJokesSecretClipFrame1
		const newspaperPageJokesSecretClipFrame1 = this.add.container(0, 0);

		// newspaperPageJokesSecretClipFrame2Secret1Button
		const newspaperPageJokesSecretClipFrame2Secret1Button = this.add.zone(96, 229, 599, 520);
		newspaperPageJokesSecretClipFrame2Secret1Button.setOrigin(0, 0);

		// newspaperPageJokesSecretClipFrame2Art1
		const newspaperPageJokesSecretClipFrame2Art1 = this.add.image(99, 222, "newspaper", "newspaper/pageJokesSecretClipFrame2Art1");
		newspaperPageJokesSecretClipFrame2Art1.setOrigin(0, 0);

		// newspaperPageJokesSecretClipFrame2Secret2
		const newspaperPageJokesSecretClipFrame2Secret2 = this.add.image(552, 681, "newspaper", "newspaper/pageJokesSecretClipFrame2Secret2");
		newspaperPageJokesSecretClipFrame2Secret2.setOrigin(0, 0);

		// newspaperPageJokesSecretClipFrame2Secret2Button
		const newspaperPageJokesSecretClipFrame2Secret2Button = this.add.zone(545, 677, 117, 38);
		newspaperPageJokesSecretClipFrame2Secret2Button.setOrigin(0, 0);

		// newspaperPageJokesSecretClipFrame2Art2
		const newspaperPageJokesSecretClipFrame2Art2 = this.add.image(157, 273, "newspaper", "newspaper/pageJokesSecretClipFrame2Art2");
		newspaperPageJokesSecretClipFrame2Art2.setOrigin(0, 0);

		// newspaperPageJokesSecretClipFrame2
		const newspaperPageJokesSecretClipFrame2 = this.add.container(0, 0, [
			newspaperPageJokesSecretClipFrame2Secret1Button,
			newspaperPageJokesSecretClipFrame2Art1,
			newspaperPageJokesSecretClipFrame2Secret2,
			newspaperPageJokesSecretClipFrame2Secret2Button,
			newspaperPageJokesSecretClipFrame2Art2
		]);

		// newspaperPageJokesNext
		const newspaperPageJokesNext = this.add.image(1358, 639, "newspaper", "newspaper/pageJokesNext");
		newspaperPageJokesNext.setOrigin(0, 0);

		// newspaperPageJokesNextButton
		const newspaperPageJokesNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageJokesNextButton.setOrigin(0, 0);

		// newspaperPageJokesPrevious
		const newspaperPageJokesPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageJokesPrevious");
		newspaperPageJokesPrevious.setOrigin(0, 0);

		// newspaperPageJokesPreviousButton
		const newspaperPageJokesPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageJokesPreviousButton.setOrigin(0, 0);

		// newspaperPageJokesClose
		const newspaperPageJokesClose = this.add.image(1345, 32, "newspaper", "newspaper/pageJokesClose");
		newspaperPageJokesClose.setOrigin(0, 0);

		// newspaperPageJokesCloseButton
		const newspaperPageJokesCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageJokesCloseButton.setOrigin(0, 0);

		// newspaperPageJokes
		const newspaperPageJokes = this.add.container(0, 0, [
			newspaperPageJokesArt1,
			newspaperPageJokesToPageMain,
			newspaperPageJokesToPageMainButton,
			newspaperPageJokesArt2,
			newspaperPageJokesAnswers,
			newspaperPageJokesAnswersButton,
			newspaperPageJokesAnswersClipFrame1,
			newspaperPageJokesAnswersClipFrame2,
			newspaperPageJokesSecretClipFrame1,
			newspaperPageJokesSecretClipFrame2,
			newspaperPageJokesNext,
			newspaperPageJokesNextButton,
			newspaperPageJokesPrevious,
			newspaperPageJokesPreviousButton,
			newspaperPageJokesClose,
			newspaperPageJokesCloseButton
		]);
		newspaperPageJokes.visible = false;

		// newspaperPageArtcomicsArt1
		const newspaperPageArtcomicsArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageArtcomicsArt1");
		newspaperPageArtcomicsArt1.setOrigin(0, 0);

		// newspaperPageArtcomicsArt2
		const newspaperPageArtcomicsArt2 = this.add.image(1002, 149, "newspaper", "newspaper/pageArtcomicsArt2");
		newspaperPageArtcomicsArt2.setOrigin(0, 0);

		// newspaperPageArtcomicsDotsButton
		const newspaperPageArtcomicsDotsButton = this.add.zone(0, 0, 42, 42);

		// newspaperPageArtcomicsDotsLine
		const newspaperPageArtcomicsDotsLine = this.add.graphics();

		// newspaperPageArtcomicsDotsPic
		const newspaperPageArtcomicsDotsPic = this.add.image(795, 169, "newspaper", "newspaper/pageArtcomicsDotsPic1");
		newspaperPageArtcomicsDotsPic.setOrigin(0, 0);

		// newspaperPageArtcomicsArt3
		const newspaperPageArtcomicsArt3 = this.add.image(64, 50, "newspaper", "newspaper/pageArtcomicsArt3");
		newspaperPageArtcomicsArt3.setOrigin(0, 0);

		// newspaperPageArtcomicsToPageMain
		const newspaperPageArtcomicsToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageArtcomicsToPageMain");
		newspaperPageArtcomicsToPageMain.setOrigin(0, 0);

		// newspaperPageArtcomicsToPageMainButton
		const newspaperPageArtcomicsToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageArtcomicsToPageMainButton.setOrigin(0, 0);

		// newspaperPageArtcomicsArt4
		const newspaperPageArtcomicsArt4 = this.add.image(580, 43, "newspaper", "newspaper/pageArtcomicsArt4");
		newspaperPageArtcomicsArt4.setOrigin(0, 0);

		// newspaperPageArtcomicsNext
		const newspaperPageArtcomicsNext = this.add.image(1358, 639, "newspaper", "newspaper/pageArtcomicsNext");
		newspaperPageArtcomicsNext.setOrigin(0, 0);

		// newspaperPageArtcomicsNextButton
		const newspaperPageArtcomicsNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageArtcomicsNextButton.setOrigin(0, 0);

		// newspaperPageArtcomicsPrevious
		const newspaperPageArtcomicsPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageArtcomicsPrevious");
		newspaperPageArtcomicsPrevious.setOrigin(0, 0);

		// newspaperPageArtcomicsPreviousButton
		const newspaperPageArtcomicsPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageArtcomicsPreviousButton.setOrigin(0, 0);

		// newspaperPageArtcomicsClose
		const newspaperPageArtcomicsClose = this.add.image(1345, 32, "newspaper", "newspaper/pageArtcomicsClose");
		newspaperPageArtcomicsClose.setOrigin(0, 0);

		// newspaperPageArtcomicsCloseButton
		const newspaperPageArtcomicsCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageArtcomicsCloseButton.setOrigin(0, 0);

		// newspaperPageArtcomics
		const newspaperPageArtcomics = this.add.container(0, 0, [
			newspaperPageArtcomicsArt1,
			newspaperPageArtcomicsArt2,
			newspaperPageArtcomicsDotsButton,
			newspaperPageArtcomicsDotsLine,
			newspaperPageArtcomicsDotsPic,
			newspaperPageArtcomicsArt3,
			newspaperPageArtcomicsToPageMain,
			newspaperPageArtcomicsToPageMainButton,
			newspaperPageArtcomicsArt4,
			newspaperPageArtcomicsNext,
			newspaperPageArtcomicsNextButton,
			newspaperPageArtcomicsPrevious,
			newspaperPageArtcomicsPreviousButton,
			newspaperPageArtcomicsClose,
			newspaperPageArtcomicsCloseButton
		]);
		newspaperPageArtcomics.visible = false;

		// newspaperPageEventsArt1
		const newspaperPageEventsArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageEventsArt1");
		newspaperPageEventsArt1.setOrigin(0, 0);

		// newspaperPageEventsToPageMain
		const newspaperPageEventsToPageMain = this.add.image(27, 56, "newspaper", "newspaper/pageEventsToPageMain");
		newspaperPageEventsToPageMain.setOrigin(0, 0);

		// newspaperPageEventsToPageMainButton
		const newspaperPageEventsToPageMainButton = this.add.zone(1, 23, 198, 330);
		newspaperPageEventsToPageMainButton.setOrigin(0, 0);

		// newspaperPageEventsArt2
		const newspaperPageEventsArt2 = this.add.image(580, 43, "newspaper", "newspaper/pageEventsArt2");
		newspaperPageEventsArt2.setOrigin(0, 0);

		// newspaperPageEventsNext
		const newspaperPageEventsNext = this.add.image(1358, 639, "newspaper", "newspaper/pageEventsNext");
		newspaperPageEventsNext.setOrigin(0, 0);

		// newspaperPageEventsNextButton
		const newspaperPageEventsNextButton = this.add.zone(1320, 600, 170, 284);
		newspaperPageEventsNextButton.setOrigin(0, 0);

		// newspaperPageEventsPrevious
		const newspaperPageEventsPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageEventsPrevious");
		newspaperPageEventsPrevious.setOrigin(0, 0);

		// newspaperPageEventsPreviousButton
		const newspaperPageEventsPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageEventsPreviousButton.setOrigin(0, 0);

		// newspaperPageEventsClose
		const newspaperPageEventsClose = this.add.image(1345, 32, "newspaper", "newspaper/pageEventsClose");
		newspaperPageEventsClose.setOrigin(0, 0);

		// newspaperPageEventsCloseButton
		const newspaperPageEventsCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageEventsCloseButton.setOrigin(0, 0);

		// newspaperPageEvents
		const newspaperPageEvents = this.add.container(0, 0, [
			newspaperPageEventsArt1,
			newspaperPageEventsToPageMain,
			newspaperPageEventsToPageMainButton,
			newspaperPageEventsArt2,
			newspaperPageEventsNext,
			newspaperPageEventsNextButton,
			newspaperPageEventsPrevious,
			newspaperPageEventsPreviousButton,
			newspaperPageEventsClose,
			newspaperPageEventsCloseButton
		]);
		newspaperPageEvents.visible = false;

		// newspaperPageWeNeedYouArt1
		const newspaperPageWeNeedYouArt1 = this.add.image(28, 15, "newspaper", "newspaper/pageWeNeedYouArt1");
		newspaperPageWeNeedYouArt1.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame1Art
		const newspaperPageWeNeedYouAaMcClipFrame1Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame1Art");
		newspaperPageWeNeedYouAaMcClipFrame1Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame1
		const newspaperPageWeNeedYouAaMcClipFrame1 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame1Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame2Art
		const newspaperPageWeNeedYouAaMcClipFrame2Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame2Art");
		newspaperPageWeNeedYouAaMcClipFrame2Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame2
		const newspaperPageWeNeedYouAaMcClipFrame2 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame2Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame3Art
		const newspaperPageWeNeedYouAaMcClipFrame3Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame3Art");
		newspaperPageWeNeedYouAaMcClipFrame3Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame3
		const newspaperPageWeNeedYouAaMcClipFrame3 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame3Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame4Art
		const newspaperPageWeNeedYouAaMcClipFrame4Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame4Art");
		newspaperPageWeNeedYouAaMcClipFrame4Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame4
		const newspaperPageWeNeedYouAaMcClipFrame4 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame4Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame5Art
		const newspaperPageWeNeedYouAaMcClipFrame5Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame5Art");
		newspaperPageWeNeedYouAaMcClipFrame5Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame5
		const newspaperPageWeNeedYouAaMcClipFrame5 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame5Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame6Art
		const newspaperPageWeNeedYouAaMcClipFrame6Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame6Art");
		newspaperPageWeNeedYouAaMcClipFrame6Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame6
		const newspaperPageWeNeedYouAaMcClipFrame6 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame6Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame7Art
		const newspaperPageWeNeedYouAaMcClipFrame7Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame7Art");
		newspaperPageWeNeedYouAaMcClipFrame7Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame7
		const newspaperPageWeNeedYouAaMcClipFrame7 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame7Art
		]);

		// newspaperPageWeNeedYouAaMcClipFrame8Art
		const newspaperPageWeNeedYouAaMcClipFrame8Art = this.add.image(57, 42, "newspaper", "newspaper/pageWeNeedYouAaMcClipFrame8Art");
		newspaperPageWeNeedYouAaMcClipFrame8Art.setOrigin(0, 0);

		// newspaperPageWeNeedYouAaMcClipFrame8
		const newspaperPageWeNeedYouAaMcClipFrame8 = this.add.container(0, 0, [
			newspaperPageWeNeedYouAaMcClipFrame8Art
		]);

		// newspaperPageWeNeedYouArt2
		const newspaperPageWeNeedYouArt2 = this.add.image(782, 680, "newspaper", "newspaper/pageWeNeedYouArt2");
		newspaperPageWeNeedYouArt2.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm1
		const newspaperPageWeNeedYouForm1 = this.add.image(1207, 182, "newspaper", "newspaper/pageWeNeedYouForm1");
		newspaperPageWeNeedYouForm1.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm1Button
		const newspaperPageWeNeedYouForm1Button = this.add.zone(1207, 182, 175, 63);
		newspaperPageWeNeedYouForm1Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouArt3
		const newspaperPageWeNeedYouArt3 = this.add.image(1236, 200, "newspaper", "newspaper/pageWeNeedYouArt3");
		newspaperPageWeNeedYouArt3.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm2
		const newspaperPageWeNeedYouForm2 = this.add.image(1208, 254, "newspaper", "newspaper/pageWeNeedYouForm2");
		newspaperPageWeNeedYouForm2.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm2Button
		const newspaperPageWeNeedYouForm2Button = this.add.zone(1208, 254, 175, 51);
		newspaperPageWeNeedYouForm2Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouArt4
		const newspaperPageWeNeedYouArt4 = this.add.image(1254, 269, "newspaper", "newspaper/pageWeNeedYouArt4");
		newspaperPageWeNeedYouArt4.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm3
		const newspaperPageWeNeedYouForm3 = this.add.image(1209, 316, "newspaper", "newspaper/pageWeNeedYouForm3");
		newspaperPageWeNeedYouForm3.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm3Button
		const newspaperPageWeNeedYouForm3Button = this.add.zone(1209, 316, 175, 51);
		newspaperPageWeNeedYouForm3Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouArt5
		const newspaperPageWeNeedYouArt5 = this.add.image(1260, 332, "newspaper", "newspaper/pageWeNeedYouArt5");
		newspaperPageWeNeedYouArt5.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm4
		const newspaperPageWeNeedYouForm4 = this.add.image(1211, 378, "newspaper", "newspaper/pageWeNeedYouForm4");
		newspaperPageWeNeedYouForm4.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm4Button
		const newspaperPageWeNeedYouForm4Button = this.add.zone(1211, 378, 174, 51);
		newspaperPageWeNeedYouForm4Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouArt6
		const newspaperPageWeNeedYouArt6 = this.add.image(1266, 394, "newspaper", "newspaper/pageWeNeedYouArt6");
		newspaperPageWeNeedYouArt6.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm5
		const newspaperPageWeNeedYouForm5 = this.add.image(1212, 440, "newspaper", "newspaper/pageWeNeedYouForm5");
		newspaperPageWeNeedYouForm5.setOrigin(0, 0);

		// newspaperPageWeNeedYouForm5Button
		const newspaperPageWeNeedYouForm5Button = this.add.zone(1212, 440, 174, 51);
		newspaperPageWeNeedYouForm5Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouArt7
		const newspaperPageWeNeedYouArt7 = this.add.image(64, 50, "newspaper", "newspaper/pageWeNeedYouArt7");
		newspaperPageWeNeedYouArt7.setOrigin(0, 0);

		// newspaperPageWeNeedYouToPageMain1
		const newspaperPageWeNeedYouToPageMain1 = this.add.image(27, 56, "newspaper", "newspaper/pageWeNeedYouToPageMain1");
		newspaperPageWeNeedYouToPageMain1.setOrigin(0, 0);

		// newspaperPageWeNeedYouToPageMain1Button
		const newspaperPageWeNeedYouToPageMain1Button = this.add.zone(1, 23, 198, 330);
		newspaperPageWeNeedYouToPageMain1Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouToPageMain2
		const newspaperPageWeNeedYouToPageMain2 = this.add.image(1358, 639, "newspaper", "newspaper/pageWeNeedYouToPageMain2");
		newspaperPageWeNeedYouToPageMain2.setOrigin(0, 0);

		// newspaperPageWeNeedYouToPageMain2Button
		const newspaperPageWeNeedYouToPageMain2Button = this.add.zone(1320, 600, 170, 284);
		newspaperPageWeNeedYouToPageMain2Button.setOrigin(0, 0);

		// newspaperPageWeNeedYouPrevious
		const newspaperPageWeNeedYouPrevious = this.add.image(38, 664, "newspaper", "newspaper/pageWeNeedYouPrevious");
		newspaperPageWeNeedYouPrevious.setOrigin(0, 0);

		// newspaperPageWeNeedYouPreviousButton
		const newspaperPageWeNeedYouPreviousButton = this.add.zone(16, 626, 175, 282);
		newspaperPageWeNeedYouPreviousButton.setOrigin(0, 0);

		// newspaperPageWeNeedYouClose
		const newspaperPageWeNeedYouClose = this.add.image(1345, 32, "newspaper", "newspaper/pageWeNeedYouClose");
		newspaperPageWeNeedYouClose.setOrigin(0, 0);

		// newspaperPageWeNeedYouCloseButton
		const newspaperPageWeNeedYouCloseButton = this.add.zone(1304, 4, 177, 281);
		newspaperPageWeNeedYouCloseButton.setOrigin(0, 0);

		// newspaperPageWeNeedYou
		const newspaperPageWeNeedYou = this.add.container(0, 0, [
			newspaperPageWeNeedYouArt1,
			newspaperPageWeNeedYouAaMcClipFrame1,
			newspaperPageWeNeedYouAaMcClipFrame2,
			newspaperPageWeNeedYouAaMcClipFrame3,
			newspaperPageWeNeedYouAaMcClipFrame4,
			newspaperPageWeNeedYouAaMcClipFrame5,
			newspaperPageWeNeedYouAaMcClipFrame6,
			newspaperPageWeNeedYouAaMcClipFrame7,
			newspaperPageWeNeedYouAaMcClipFrame8,
			newspaperPageWeNeedYouArt2,
			newspaperPageWeNeedYouForm1,
			newspaperPageWeNeedYouForm1Button,
			newspaperPageWeNeedYouArt3,
			newspaperPageWeNeedYouForm2,
			newspaperPageWeNeedYouForm2Button,
			newspaperPageWeNeedYouArt4,
			newspaperPageWeNeedYouForm3,
			newspaperPageWeNeedYouForm3Button,
			newspaperPageWeNeedYouArt5,
			newspaperPageWeNeedYouForm4,
			newspaperPageWeNeedYouForm4Button,
			newspaperPageWeNeedYouArt6,
			newspaperPageWeNeedYouForm5,
			newspaperPageWeNeedYouForm5Button,
			newspaperPageWeNeedYouArt7,
			newspaperPageWeNeedYouToPageMain1,
			newspaperPageWeNeedYouToPageMain1Button,
			newspaperPageWeNeedYouToPageMain2,
			newspaperPageWeNeedYouToPageMain2Button,
			newspaperPageWeNeedYouPrevious,
			newspaperPageWeNeedYouPreviousButton,
			newspaperPageWeNeedYouClose,
			newspaperPageWeNeedYouCloseButton
		]);
		newspaperPageWeNeedYou.visible = false;

		// Setting global instances starts here
		this.catalogPage = 0;
		this.catalogVars = {};
		this.catalogPages = [
			newspaperPageMain,
			newspaperPage02,
			newspaperPage03,
			newspaperPageTour,
			newspaperPageTour2,
			newspaperPageAdvice,
			newspaperPageTopSecrets,
			newspaperPageJokes,
			newspaperPageArtcomics,
			newspaperPageEvents,
			newspaperPageWeNeedYou
		];
		this.catalogClips = {
			pageMainAuntMcClip: createCatalogClip(0, [newspaperPageMainAuntMcClipFrame1, newspaperPageMainAuntMcClipFrame2]),
			pageAdviceAuntMcClip: createCatalogClip(5, [newspaperPageAdviceAuntMcClipFrame1, newspaperPageAdviceAuntMcClipFrame2]),
			pageTopSecretsClip297ClipFrame1SecretcopyMcClip: createCatalogClip(6, [newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame1, newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2]),
			pageTopSecretsClip297Clip: createCatalogClip(6, [newspaperPageTopSecretsClip297ClipFrame1]),
			pageJokesAnswersClip: createCatalogClip(7, [newspaperPageJokesAnswersClipFrame1, newspaperPageJokesAnswersClipFrame2]),
			pageJokesSecretClip: createCatalogClip(7, [newspaperPageJokesSecretClipFrame1, newspaperPageJokesSecretClipFrame2]),
			pageWeNeedYouAaMcClip: createCatalogClip(10, [newspaperPageWeNeedYouAaMcClipFrame1, newspaperPageWeNeedYouAaMcClipFrame2, newspaperPageWeNeedYouAaMcClipFrame3, newspaperPageWeNeedYouAaMcClipFrame4, newspaperPageWeNeedYouAaMcClipFrame5, newspaperPageWeNeedYouAaMcClipFrame6, newspaperPageWeNeedYouAaMcClipFrame7, newspaperPageWeNeedYouAaMcClipFrame8])
		};
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		setCatalogHitArea(this, newspaperPageWeNeedYouCloseButton, "newspaper/pageWeNeedYouCloseHit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouPreviousButton, "newspaper/pageWeNeedYouPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouToPageMain2Button, "newspaper/pageWeNeedYouToPageMain2Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouToPageMain1Button, "newspaper/pageWeNeedYouToPageMain1Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouForm5Button, "newspaper/pageWeNeedYouForm5Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouForm4Button, "newspaper/pageWeNeedYouForm4Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouForm3Button, "newspaper/pageWeNeedYouForm3Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouForm2Button, "newspaper/pageWeNeedYouForm2Hit", 4);
		setCatalogHitArea(this, newspaperPageWeNeedYouForm1Button, "newspaper/pageWeNeedYouForm1Hit", 4);
		setCatalogHitArea(this, newspaperPageEventsCloseButton, "newspaper/pageEventsCloseHit", 4);
		setCatalogHitArea(this, newspaperPageEventsPreviousButton, "newspaper/pageEventsPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageEventsNextButton, "newspaper/pageEventsNextHit", 4);
		setCatalogHitArea(this, newspaperPageEventsToPageMainButton, "newspaper/pageEventsToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPageArtcomicsCloseButton, "newspaper/pageArtcomicsCloseHit", 4);
		setCatalogHitArea(this, newspaperPageArtcomicsPreviousButton, "newspaper/pageArtcomicsPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageArtcomicsNextButton, "newspaper/pageArtcomicsNextHit", 4);
		setCatalogHitArea(this, newspaperPageArtcomicsToPageMainButton, "newspaper/pageArtcomicsToPageMainHit", 4);
		newspaperPageArtcomicsDotsButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageJokesCloseButton, "newspaper/pageJokesCloseHit", 4);
		setCatalogHitArea(this, newspaperPageJokesPreviousButton, "newspaper/pageJokesPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageJokesNextButton, "newspaper/pageJokesNextHit", 4);
		setCatalogHitArea(this, newspaperPageJokesSecretClipFrame2Secret2Button, "newspaper/pageJokesSecretClipFrame2Secret2Hit", 4);
		newspaperPageJokesSecretClipFrame2Secret1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageJokesAnswersClipFrame2Answers2Button, "newspaper/pageJokesAnswersClipFrame2Answers2Hit", 4);
		newspaperPageJokesAnswersClipFrame2Answers1Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageJokesAnswersButton, "newspaper/pageJokesAnswersHit", 4);
		setCatalogHitArea(this, newspaperPageJokesToPageMainButton, "newspaper/pageJokesToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPageTopSecretsCloseButton, "newspaper/pageTopSecretsCloseHit", 4);
		setCatalogHitArea(this, newspaperPageTopSecretsPreviousButton, "newspaper/pageTopSecretsPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageTopSecretsNextButton, "newspaper/pageTopSecretsNextHit", 4);
		setCatalogHitArea(this, newspaperPageTopSecretsClip297ClipFrame1SecretButton, "newspaper/pageTopSecretsClip297ClipFrame1SecretHit", 4);
		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageTopSecretsToPageMainButton, "newspaper/pageTopSecretsToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPageTopSecretsFormButton, "newspaper/pageTopSecretsFormHit", 4);
		setCatalogHitArea(this, newspaperPageAdviceCloseButton, "newspaper/pageAdviceCloseHit", 4);
		setCatalogHitArea(this, newspaperPageAdvicePreviousButton, "newspaper/pageAdvicePreviousHit", 4);
		setCatalogHitArea(this, newspaperPageAdviceNextButton, "newspaper/pageAdviceNextHit", 4);
		setCatalogHitArea(this, newspaperPageAdviceToPageMainButton, "newspaper/pageAdviceToPageMainHit", 4);
		newspaperPageAdviceHoverButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageTour2CloseButton, "newspaper/pageTour2CloseHit", 4);
		setCatalogHitArea(this, newspaperPageTour2PreviousButton, "newspaper/pageTour2PreviousHit", 4);
		setCatalogHitArea(this, newspaperPageTour2NextButton, "newspaper/pageTour2NextHit", 4);
		setCatalogHitArea(this, newspaperPageTour2ToPageMainButton, "newspaper/pageTour2ToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPageTourCloseButton, "newspaper/pageTourCloseHit", 4);
		setCatalogHitArea(this, newspaperPageTourPreviousButton, "newspaper/pageTourPreviousHit", 4);
		setCatalogHitArea(this, newspaperPageTourNextButton, "newspaper/pageTourNextHit", 4);
		setCatalogHitArea(this, newspaperPageTourToPageMainButton, "newspaper/pageTourToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPage03CloseButton, "newspaper/page03CloseHit", 4);
		setCatalogHitArea(this, newspaperPage03PreviousButton, "newspaper/page03PreviousHit", 4);
		setCatalogHitArea(this, newspaperPage03NextButton, "newspaper/page03NextHit", 4);
		setCatalogHitArea(this, newspaperPage03ToPageMainButton, "newspaper/page03ToPageMainHit", 4);
		setCatalogHitArea(this, newspaperPage02CloseButton, "newspaper/page02CloseHit", 4);
		setCatalogHitArea(this, newspaperPage02Previous2Button, "newspaper/page02Previous2Hit", 4);
		setCatalogHitArea(this, newspaperPage02NextButton, "newspaper/page02NextHit", 4);
		setCatalogHitArea(this, newspaperPage02Previous1Button, "newspaper/page02Previous1Hit", 4);
		setCatalogHitArea(this, newspaperPageMainCloseButton, "newspaper/pageMainCloseHit", 4);
		newspaperPageMainToPageTour2Button.setInteractive({ useHandCursor: true });
		newspaperPageMainToPage03Button.setInteractive({ useHandCursor: true });
		newspaperPageMainToPageAdvice2Button.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageMainNext2Button, "newspaper/pageMainNext2Hit", 4);
		newspaperPageMainToPageWeNeedYouButton.setInteractive({ useHandCursor: true });
		setCatalogHitArea(this, newspaperPageMainNext1Button, "newspaper/pageMainNext1Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageTour1Button, "newspaper/pageMainToPageTour1Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageArtcomics2Button, "newspaper/pageMainToPageArtcomics2Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageAdvice1Button, "newspaper/pageMainToPageAdvice1Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageJokes2Button, "newspaper/pageMainToPageJokes2Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageEventsButton, "newspaper/pageMainToPageEventsHit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageTopSecretsButton, "newspaper/pageMainToPageTopSecretsHit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageArtcomics1Button, "newspaper/pageMainToPageArtcomics1Hit", 4);
		setCatalogHitArea(this, newspaperPageMainToPageJokes1Button, "newspaper/pageMainToPageJokes1Hit", 4);
		newspaperBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addCatalogButtonStates(newspaperPageMainToPageJokes1Button, newspaperPageMainToPageJokes1, "newspaper/pageMainToPageJokes1");

		newspaperPageMainToPageJokes1Button.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(newspaperPageMainToPageArtcomics1Button, newspaperPageMainToPageArtcomics1, "newspaper/pageMainToPageArtcomics1");

		newspaperPageMainToPageArtcomics1Button.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(newspaperPageMainToPageTopSecretsButton, newspaperPageMainToPageTopSecrets, "newspaper/pageMainToPageTopSecrets");

		newspaperPageMainToPageTopSecretsButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(newspaperPageMainToPageEventsButton, newspaperPageMainToPageEvents, "newspaper/pageMainToPageEvents");

		newspaperPageMainToPageEventsButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(newspaperPageMainToPageJokes2Button, newspaperPageMainToPageJokes2, "newspaper/pageMainToPageJokes2");

		newspaperPageMainToPageJokes2Button.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(newspaperPageMainToPageAdvice1Button, newspaperPageMainToPageAdvice1, "newspaper/pageMainToPageAdvice1");

		newspaperPageMainToPageAdvice1Button.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(newspaperPageMainToPageArtcomics2Button, newspaperPageMainToPageArtcomics2, "newspaper/pageMainToPageArtcomics2");

		newspaperPageMainToPageArtcomics2Button.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(newspaperPageMainToPageTour1Button, newspaperPageMainToPageTour1, "newspaper/pageMainToPageTour1");

		newspaperPageMainToPageTour1Button.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(newspaperPageMainNext1Button, newspaperPageMainNext1, "newspaper/pageMainNext1");

		newspaperPageMainNext1Button.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(newspaperPageMainToPageWeNeedYouButton, newspaperPageMainToPageWeNeedYou, "newspaper/pageMainToPageWeNeedYou");

		newspaperPageMainToPageWeNeedYouButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		newspaperPageMainNext2Button.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		newspaperPageMainToPageAdvice2Button.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		newspaperPageMainToPage03Button.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		newspaperPageMainToPageTour2Button.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(newspaperPageMainCloseButton, newspaperPageMainClose, "newspaper/pageMainClose");

		newspaperPageMainCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPage02Previous1Button, newspaperPage02Previous1, "newspaper/page02Previous1");

		newspaperPage02Previous1Button.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPage02NextButton, newspaperPage02Next, "newspaper/page02Next");

		newspaperPage02NextButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(newspaperPage02Previous2Button, newspaperPage02Previous2, "newspaper/page02Previous2");

		newspaperPage02Previous2Button.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPage02CloseButton, newspaperPage02Close, "newspaper/page02Close");

		newspaperPage02CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPage03ToPageMainButton, newspaperPage03ToPageMain, "newspaper/page03ToPageMain");

		newspaperPage03ToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPage03NextButton, newspaperPage03Next, "newspaper/page03Next");

		newspaperPage03NextButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(newspaperPage03PreviousButton, newspaperPage03Previous, "newspaper/page03Previous");

		newspaperPage03PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 1);
		});

		addCatalogButtonStates(newspaperPage03CloseButton, newspaperPage03Close, "newspaper/page03Close");

		newspaperPage03CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageTourToPageMainButton, newspaperPageTourToPageMain, "newspaper/pageTourToPageMain");

		newspaperPageTourToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageTourNextButton, newspaperPageTourNext, "newspaper/pageTourNext");

		newspaperPageTourNextButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(newspaperPageTourPreviousButton, newspaperPageTourPrevious, "newspaper/pageTourPrevious");

		newspaperPageTourPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 2);
		});

		addCatalogButtonStates(newspaperPageTourCloseButton, newspaperPageTourClose, "newspaper/pageTourClose");

		newspaperPageTourCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageTour2ToPageMainButton, newspaperPageTour2ToPageMain, "newspaper/pageTour2ToPageMain");

		newspaperPageTour2ToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageTour2NextButton, newspaperPageTour2Next, "newspaper/pageTour2Next");

		newspaperPageTour2NextButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(newspaperPageTour2PreviousButton, newspaperPageTour2Previous, "newspaper/pageTour2Previous");

		newspaperPageTour2PreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 3);
		});

		addCatalogButtonStates(newspaperPageTour2CloseButton, newspaperPageTour2Close, "newspaper/pageTour2Close");

		newspaperPageTour2CloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		newspaperPageAdviceHoverButton.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageAdviceAuntMcClip, 2);
		});

		newspaperPageAdviceHoverButton.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageAdviceAuntMcClip, 1);
		});

		addCatalogButtonStates(newspaperPageAdviceToPageMainButton, newspaperPageAdviceToPageMain, "newspaper/pageAdviceToPageMain");

		newspaperPageAdviceToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageAdviceNextButton, newspaperPageAdviceNext, "newspaper/pageAdviceNext");

		newspaperPageAdviceNextButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(newspaperPageAdvicePreviousButton, newspaperPageAdvicePrevious, "newspaper/pageAdvicePrevious");

		newspaperPageAdvicePreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 4);
		});

		addCatalogButtonStates(newspaperPageAdviceCloseButton, newspaperPageAdviceClose, "newspaper/pageAdviceClose");

		newspaperPageAdviceCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageTopSecretsFormButton, newspaperPageTopSecretsForm, "newspaper/pageTopSecretsForm");

		newspaperPageTopSecretsFormButton.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageTopSecretsToPageMainButton, newspaperPageTopSecretsToPageMain, "newspaper/pageTopSecretsToPageMain");

		newspaperPageTopSecretsToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		newspaperPageTopSecretsClip297ClipFrame1SecretcopyMcClipFrame2SecretcopyMcButton.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.pageTopSecretsClip297ClipFrame1SecretcopyMcClip, 1);
		});

		addCatalogButtonStates(newspaperPageTopSecretsClip297ClipFrame1SecretButton, newspaperPageTopSecretsClip297ClipFrame1Secret, "newspaper/pageTopSecretsClip297ClipFrame1Secret");

		newspaperPageTopSecretsClip297ClipFrame1SecretButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.pageTopSecretsClip297ClipFrame1SecretcopyMcClip, 1);
			setCatalogClipFrame(this, this.catalogClips.pageTopSecretsClip297Clip, 1);
		});

		addCatalogButtonStates(newspaperPageTopSecretsNextButton, newspaperPageTopSecretsNext, "newspaper/pageTopSecretsNext");

		newspaperPageTopSecretsNextButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(newspaperPageTopSecretsPreviousButton, newspaperPageTopSecretsPrevious, "newspaper/pageTopSecretsPrevious");

		newspaperPageTopSecretsPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 5);
		});

		addCatalogButtonStates(newspaperPageTopSecretsCloseButton, newspaperPageTopSecretsClose, "newspaper/pageTopSecretsClose");

		newspaperPageTopSecretsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageJokesToPageMainButton, newspaperPageJokesToPageMain, "newspaper/pageJokesToPageMain");

		newspaperPageJokesToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageJokesAnswersButton, newspaperPageJokesAnswers, "newspaper/pageJokesAnswers");

		newspaperPageJokesAnswersButton.on("pointerup", () => {
			stepCatalogClip(this, this.catalogClips.pageJokesAnswersClip, 1);
		});

		newspaperPageJokesAnswersClipFrame2Answers1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.pageJokesAnswersClip, 1);
		});

		addCatalogButtonStates(newspaperPageJokesAnswersClipFrame2Answers2Button, newspaperPageJokesAnswersClipFrame2Answers2, "newspaper/pageJokesAnswersClipFrame2Answers2");

		newspaperPageJokesAnswersClipFrame2Answers2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.pageJokesAnswersClip, 1);
		});

		newspaperPageJokesSecretClipFrame2Secret1Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.pageJokesSecretClip, 1);
		});

		addCatalogButtonStates(newspaperPageJokesSecretClipFrame2Secret2Button, newspaperPageJokesSecretClipFrame2Secret2, "newspaper/pageJokesSecretClipFrame2Secret2");

		newspaperPageJokesSecretClipFrame2Secret2Button.on("pointerup", () => {
			setCatalogClipFrame(this, this.catalogClips.pageJokesSecretClip, 1);
		});

		addCatalogButtonStates(newspaperPageJokesNextButton, newspaperPageJokesNext, "newspaper/pageJokesNext");

		newspaperPageJokesNextButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(newspaperPageJokesPreviousButton, newspaperPageJokesPrevious, "newspaper/pageJokesPrevious");

		newspaperPageJokesPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 6);
		});

		addCatalogButtonStates(newspaperPageJokesCloseButton, newspaperPageJokesClose, "newspaper/pageJokesClose");

		newspaperPageJokesCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addNewspaperDots(this, newspaperPageArtcomicsDotsButton, newspaperPageArtcomicsDotsLine, newspaperPageArtcomicsDotsPic, DOT_POSITIONS, DOT_PICS);

		addCatalogButtonStates(newspaperPageArtcomicsToPageMainButton, newspaperPageArtcomicsToPageMain, "newspaper/pageArtcomicsToPageMain");

		newspaperPageArtcomicsToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageArtcomicsNextButton, newspaperPageArtcomicsNext, "newspaper/pageArtcomicsNext");

		newspaperPageArtcomicsNextButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(newspaperPageArtcomicsPreviousButton, newspaperPageArtcomicsPrevious, "newspaper/pageArtcomicsPrevious");

		newspaperPageArtcomicsPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 7);
		});

		addCatalogButtonStates(newspaperPageArtcomicsCloseButton, newspaperPageArtcomicsClose, "newspaper/pageArtcomicsClose");

		newspaperPageArtcomicsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageEventsToPageMainButton, newspaperPageEventsToPageMain, "newspaper/pageEventsToPageMain");

		newspaperPageEventsToPageMainButton.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageEventsNextButton, newspaperPageEventsNext, "newspaper/pageEventsNext");

		newspaperPageEventsNextButton.on("pointerup", () => {
			goToCatalogPage(this, 10);
		});

		addCatalogButtonStates(newspaperPageEventsPreviousButton, newspaperPageEventsPrevious, "newspaper/pageEventsPrevious");

		newspaperPageEventsPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 8);
		});

		addCatalogButtonStates(newspaperPageEventsCloseButton, newspaperPageEventsClose, "newspaper/pageEventsClose");

		newspaperPageEventsCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});

		addCatalogButtonStates(newspaperPageWeNeedYouForm1Button, newspaperPageWeNeedYouForm1, "newspaper/pageWeNeedYouForm1");

		newspaperPageWeNeedYouForm1Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 2);
		});

		newspaperPageWeNeedYouForm1Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 1);
		});

		newspaperPageWeNeedYouForm1Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageWeNeedYouForm2Button, newspaperPageWeNeedYouForm2, "newspaper/pageWeNeedYouForm2");

		newspaperPageWeNeedYouForm2Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 5);
		});

		newspaperPageWeNeedYouForm2Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 1);
		});

		newspaperPageWeNeedYouForm2Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageWeNeedYouForm3Button, newspaperPageWeNeedYouForm3, "newspaper/pageWeNeedYouForm3");

		newspaperPageWeNeedYouForm3Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 6);
		});

		newspaperPageWeNeedYouForm3Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 1);
		});

		newspaperPageWeNeedYouForm3Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageWeNeedYouForm4Button, newspaperPageWeNeedYouForm4, "newspaper/pageWeNeedYouForm4");

		newspaperPageWeNeedYouForm4Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 7);
		});

		newspaperPageWeNeedYouForm4Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 1);
		});

		newspaperPageWeNeedYouForm4Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageWeNeedYouForm5Button, newspaperPageWeNeedYouForm5, "newspaper/pageWeNeedYouForm5");

		newspaperPageWeNeedYouForm5Button.on("pointerover", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 8);
		});

		newspaperPageWeNeedYouForm5Button.on("pointerout", () => {
			setCatalogClipFrame(this, this.catalogClips.pageWeNeedYouAaMcClip, 1);
		});

		newspaperPageWeNeedYouForm5Button.on("pointerup", () => {
			showFeatureNotAdded();
		});

		addCatalogButtonStates(newspaperPageWeNeedYouToPageMain1Button, newspaperPageWeNeedYouToPageMain1, "newspaper/pageWeNeedYouToPageMain1");

		newspaperPageWeNeedYouToPageMain1Button.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageWeNeedYouToPageMain2Button, newspaperPageWeNeedYouToPageMain2, "newspaper/pageWeNeedYouToPageMain2");

		newspaperPageWeNeedYouToPageMain2Button.on("pointerup", () => {
			goToCatalogPage(this, 0);
		});

		addCatalogButtonStates(newspaperPageWeNeedYouPreviousButton, newspaperPageWeNeedYouPrevious, "newspaper/pageWeNeedYouPrevious");

		newspaperPageWeNeedYouPreviousButton.on("pointerup", () => {
			goToCatalogPage(this, 9);
		});

		addCatalogButtonStates(newspaperPageWeNeedYouCloseButton, newspaperPageWeNeedYouClose, "newspaper/pageWeNeedYouClose");

		newspaperPageWeNeedYouCloseButton.on("pointerup", () => {
			this.sceneManager.stop(SCENE_INTERFACE_NEWSPAPER);
		});
		// All interactive events end here

		refreshCatalogInput(this);

		this.sceneManager.sendToTop(SCENE_INTERFACE_NEWSPAPER);
	}
}
