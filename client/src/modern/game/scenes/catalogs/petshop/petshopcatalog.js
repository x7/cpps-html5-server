import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { SCENE_CATALOG_PET_SHOP } from "../../sceneNames";
import { addCatalogTagIcons, hideCatalogSecrets, selectCatalogColour, showCatalogSecret, turnCatalogPage, loadCatalogTagIcons } from "../catalogHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

const PUFFLE_HOUSE_ITEMS = {
	red: 223,
	orange: 618,
	yellow: 228,
	green: 208,
	blue: 207,
	purple: 209,
	pink: 206,
	brown: 665,
	white: 233
};

const PUFFLE_BED_ITEMS = {
	red: 222,
	orange: 619,
	yellow: 227,
	green: 203,
	blue: 200,
	purple: 221,
	pink: 201,
	brown: 682,
	white: 232
};

export class PetShopCatalogScene extends BaseScene {
	constructor() {
		super(SCENE_CATALOG_PET_SHOP);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "petcatalog",
			paths: ["assets/catalogs/petshop/petcatalog.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.FONT,
			name: "cpBurbankSmallBold",
			paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
		});

		loadCatalogTagIcons(this);
	}

	createContent() {
		this.catalogPage = 0;

		// petshopcatalogOverlay
		const petshopcatalogOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		petshopcatalogOverlay.setOrigin(0, 0);

		// petshopcatalogPage1
		const petshopcatalogPage1 = this.add.image(434, 12, "petcatalog", "petcatalog/page1");
		petshopcatalogPage1.setOrigin(0, 0);

		// petshopcatalogCloseButton1
		const petshopcatalogCloseButton1 = this.add.zone(1117.5, 40.5, 57, 57);

		// petshopcatalogNextButton1
		const petshopcatalogNextButton1 = this.add.zone(1077.5, 753, 89, 194);

		// petshopcatalogPage2
		const petshopcatalogPage2 = this.add.image(40, 11, "petcatalog", "petcatalog/page2");
		petshopcatalogPage2.setOrigin(0, 0);
		petshopcatalogPage2.visible = false;

		// petshopcatalogPage2Secret0Button
		const petshopcatalogPage2Secret0Button = this.add.zone(441, 438.5, 90, 65);
		petshopcatalogPage2Secret0Button.visible = false;

		// petshopcatalogCloseButton2
		const petshopcatalogCloseButton2 = this.add.zone(1433.5, 39.5, 57, 57);
		petshopcatalogCloseButton2.visible = false;

		// petshopcatalogNextButton2
		const petshopcatalogNextButton2 = this.add.zone(1397.5, 752, 89, 194);
		petshopcatalogNextButton2.visible = false;

		// petshopcatalogPage2Item026BuyButton
		const petshopcatalogPage2Item026BuyButton = this.add.zone(275, 295.5, 134, 45);
		petshopcatalogPage2Item026BuyButton.visible = false;

		// petshopcatalogPage2Item010BuyButton
		const petshopcatalogPage2Item010BuyButton = this.add.zone(568.5, 295.5, 133, 45);
		petshopcatalogPage2Item010BuyButton.visible = false;

		// petshopcatalogPage2Item076BuyButton
		const petshopcatalogPage2Item076BuyButton = this.add.zone(275.5, 528, 133, 44);
		petshopcatalogPage2Item076BuyButton.visible = false;

		// petshopcatalogPage2Item075BuyButton
		const petshopcatalogPage2Item075BuyButton = this.add.zone(568.5, 528, 133, 44);
		petshopcatalogPage2Item075BuyButton.visible = false;

		// petshopcatalogPage2Item0138BuyButton
		const petshopcatalogPage2Item0138BuyButton = this.add.zone(275.5, 773, 133, 44);
		petshopcatalogPage2Item0138BuyButton.visible = false;

		// petshopcatalogPage2Item0136BuyButton
		const petshopcatalogPage2Item0136BuyButton = this.add.zone(567.5, 773, 133, 44);
		petshopcatalogPage2Item0136BuyButton.visible = false;

		// petshopcatalogPage2Item0137BuyButton
		const petshopcatalogPage2Item0137BuyButton = this.add.zone(950, 258.5, 134, 45);
		petshopcatalogPage2Item0137BuyButton.visible = false;

		// petshopcatalogPage2Item0135BuyButton
		const petshopcatalogPage2Item0135BuyButton = this.add.zone(950, 490.5, 134, 45);
		petshopcatalogPage2Item0135BuyButton.visible = false;

		// petshopcatalogPage2Item0154BuyButton
		const petshopcatalogPage2Item0154BuyButton = this.add.zone(950, 735.5, 134, 45);
		petshopcatalogPage2Item0154BuyButton.visible = false;

		// petshopcatalogPage2Item012BuyButton
		const petshopcatalogPage2Item012BuyButton = this.add.zone(1248, 258.5, 134, 45);
		petshopcatalogPage2Item012BuyButton.visible = false;

		// petshopcatalogPage2Item074BuyButton
		const petshopcatalogPage2Item074BuyButton = this.add.zone(1248, 491.5, 134, 45);
		petshopcatalogPage2Item074BuyButton.visible = false;

		// petshopcatalogPage2Item0156BuyButton
		const petshopcatalogPage2Item0156BuyButton = this.add.zone(1248, 735.5, 134, 45);
		petshopcatalogPage2Item0156BuyButton.visible = false;

		// petshopcatalogPreviousButton1
		const petshopcatalogPreviousButton1 = this.add.zone(121, 751, 90, 194);
		petshopcatalogPreviousButton1.visible = false;

		// petshopcatalogPage3
		const petshopcatalogPage3 = this.add.image(40, 11, "petcatalog", "petcatalog/page3");
		petshopcatalogPage3.setOrigin(0, 0);
		petshopcatalogPage3.visible = false;

		// petshopcatalogPage3Item471BuyButton
		const petshopcatalogPage3Item471BuyButton = this.add.zone(955.5, 344, 159, 48);
		petshopcatalogPage3Item471BuyButton.visible = false;

		// petshopcatalogPage3Item473BuyButton
		const petshopcatalogPage3Item473BuyButton = this.add.zone(955.5, 691, 159, 48);
		petshopcatalogPage3Item473BuyButton.visible = false;

		// petshopcatalogPage3Item472BuyButton
		const petshopcatalogPage3Item472BuyButton = this.add.zone(1259.5, 344, 159, 48);
		petshopcatalogPage3Item472BuyButton.visible = false;

		// petshopcatalogPage3Item447BuyButton
		const petshopcatalogPage3Item447BuyButton = this.add.zone(1259.5, 691, 159, 48);
		petshopcatalogPage3Item447BuyButton.visible = false;

		// petshopcatalogPage4
		const petshopcatalogPage4 = this.add.image(40, 11, "petcatalog", "petcatalog/page4");
		petshopcatalogPage4.setOrigin(0, 0);
		petshopcatalogPage4.visible = false;

		// petshopcatalogPage4Item448BuyButton
		const petshopcatalogPage4Item448BuyButton = this.add.zone(251.5, 372, 159, 48);
		petshopcatalogPage4Item448BuyButton.visible = false;

		// petshopcatalogPage4Item468BuyButton
		const petshopcatalogPage4Item468BuyButton = this.add.zone(251.5, 719, 159, 48);
		petshopcatalogPage4Item468BuyButton.visible = false;

		// petshopcatalogPage4Item449BuyButton
		const petshopcatalogPage4Item449BuyButton = this.add.zone(555.5, 372, 159, 48);
		petshopcatalogPage4Item449BuyButton.visible = false;

		// petshopcatalogPage4Item451BuyButton
		const petshopcatalogPage4Item451BuyButton = this.add.zone(555.5, 719, 159, 48);
		petshopcatalogPage4Item451BuyButton.visible = false;

		// petshopcatalogPage4Item452BuyButton
		const petshopcatalogPage4Item452BuyButton = this.add.zone(949.5, 372, 159, 48);
		petshopcatalogPage4Item452BuyButton.visible = false;

		// petshopcatalogPage4Item454BuyButton
		const petshopcatalogPage4Item454BuyButton = this.add.zone(949.5, 719, 159, 48);
		petshopcatalogPage4Item454BuyButton.visible = false;

		// petshopcatalogPage4Item453BuyButton
		const petshopcatalogPage4Item453BuyButton = this.add.zone(1253.5, 372, 159, 48);
		petshopcatalogPage4Item453BuyButton.visible = false;

		// petshopcatalogPage4Item455BuyButton
		const petshopcatalogPage4Item455BuyButton = this.add.zone(1253.5, 719, 159, 48);
		petshopcatalogPage4Item455BuyButton.visible = false;

		// petshopcatalogPage5
		const petshopcatalogPage5 = this.add.image(40, 11, "petcatalog", "petcatalog/page5");
		petshopcatalogPage5.setOrigin(0, 0);
		petshopcatalogPage5.visible = false;

		// petshopcatalogPage5Secret0Button
		const petshopcatalogPage5Secret0Button = this.add.zone(1326, 684, 124, 110);
		petshopcatalogPage5Secret0Button.visible = false;

		// petshopcatalogPage5Item456BuyButton
		const petshopcatalogPage5Item456BuyButton = this.add.zone(266.5, 388, 159, 48);
		petshopcatalogPage5Item456BuyButton.visible = false;

		// petshopcatalogPage5Item4141BuyButton
		const petshopcatalogPage5Item4141BuyButton = this.add.zone(266.5, 735, 159, 48);
		petshopcatalogPage5Item4141BuyButton.visible = false;

		// petshopcatalogPage5Item4140BuyButton
		const petshopcatalogPage5Item4140BuyButton = this.add.zone(570.5, 388, 159, 48);
		petshopcatalogPage5Item4140BuyButton.visible = false;

		// petshopcatalogPage5Item4139BuyButton
		const petshopcatalogPage5Item4139BuyButton = this.add.zone(570.5, 735, 159, 48);
		petshopcatalogPage5Item4139BuyButton.visible = false;

		// petshopcatalogPage5Item4102BuyButton
		const petshopcatalogPage5Item4102BuyButton = this.add.zone(951.5, 419, 159, 48);
		petshopcatalogPage5Item4102BuyButton.visible = false;

		// petshopcatalogPage5Item4101BuyButton
		const petshopcatalogPage5Item4101BuyButton = this.add.zone(1255.5, 419, 159, 48);
		petshopcatalogPage5Item4101BuyButton.visible = false;

		// petshopcatalogPage6
		const petshopcatalogPage6 = this.add.image(40, 11, "petcatalog", "petcatalog/page6");
		petshopcatalogPage6.setOrigin(0, 0);
		petshopcatalogPage6.visible = false;

		// petshopcatalogPage6Item4149BuyButton
		const petshopcatalogPage6Item4149BuyButton = this.add.zone(950.5, 388, 159, 48);
		petshopcatalogPage6Item4149BuyButton.visible = false;

		// petshopcatalogPage6Item4152BuyButton
		const petshopcatalogPage6Item4152BuyButton = this.add.zone(950.5, 735, 159, 48);
		petshopcatalogPage6Item4152BuyButton.visible = false;

		// petshopcatalogPage6Item4151BuyButton
		const petshopcatalogPage6Item4151BuyButton = this.add.zone(1254.5, 388, 159, 48);
		petshopcatalogPage6Item4151BuyButton.visible = false;

		// petshopcatalogPage6Item4150BuyButton
		const petshopcatalogPage6Item4150BuyButton = this.add.zone(1254.5, 735, 159, 48);
		petshopcatalogPage6Item4150BuyButton.visible = false;

		// petshopcatalogPage7
		const petshopcatalogPage7 = this.add.image(40, 11, "petcatalog", "petcatalog/page7");
		petshopcatalogPage7.setOrigin(0, 0);
		petshopcatalogPage7.visible = false;

		// petshopcatalogPage7Item014BuyButton
		const petshopcatalogPage7Item014BuyButton = this.add.zone(284.5, 709, 159, 48);
		petshopcatalogPage7Item014BuyButton.visible = false;

		// petshopcatalogPage7Item015BuyButton
		const petshopcatalogPage7Item015BuyButton = this.add.zone(578, 709, 158, 48);
		petshopcatalogPage7Item015BuyButton.visible = false;

		// petshopcatalogPage7Item016BuyButton
		const petshopcatalogPage7Item016BuyButton = this.add.zone(952, 372, 158, 48);
		petshopcatalogPage7Item016BuyButton.visible = false;

		// petshopcatalogPage7Item018BuyButton
		const petshopcatalogPage7Item018BuyButton = this.add.zone(952, 728, 158, 48);
		petshopcatalogPage7Item018BuyButton.visible = false;

		// petshopcatalogPage7Item020BuyButton
		const petshopcatalogPage7Item020BuyButton = this.add.zone(1245.5, 728, 159, 48);
		petshopcatalogPage7Item020BuyButton.visible = false;

		// petshopcatalogPage7Item017BuyButton
		const petshopcatalogPage7Item017BuyButton = this.add.zone(1245.5, 372, 159, 48);
		petshopcatalogPage7Item017BuyButton.visible = false;

		// petshopcatalogPage8
		const petshopcatalogPage8 = this.add.image(40, 11, "petcatalog", "petcatalog/page8");
		petshopcatalogPage8.setOrigin(0, 0);
		petshopcatalogPage8.visible = false;

		// petshopcatalogPage8Secret1Button
		const petshopcatalogPage8Secret1Button = this.add.zone(1161.5, 594.5, 93, 133);
		petshopcatalogPage8Secret1Button.visible = false;

		// petshopcatalogPage8Item019BuyButton
		const petshopcatalogPage8Item019BuyButton = this.add.zone(268, 397.5, 158, 47);
		petshopcatalogPage8Item019BuyButton.visible = false;

		// petshopcatalogPage8Item022BuyButton
		const petshopcatalogPage8Item022BuyButton = this.add.zone(268, 729.5, 158, 47);
		petshopcatalogPage8Item022BuyButton.visible = false;

		// petshopcatalogPage8Item023BuyButton
		const petshopcatalogPage8Item023BuyButton = this.add.zone(561.5, 729.5, 159, 47);
		petshopcatalogPage8Item023BuyButton.visible = false;

		// petshopcatalogPage8Item021BuyButton
		const petshopcatalogPage8Item021BuyButton = this.add.zone(561.5, 397, 159, 48);
		petshopcatalogPage8Item021BuyButton.visible = false;

		// petshopcatalogPage8Item0134BuyButton
		const petshopcatalogPage8Item0134BuyButton = this.add.zone(958, 362, 158, 48);
		petshopcatalogPage8Item0134BuyButton.visible = false;

		// petshopcatalogPage8Item0133BuyButton
		const petshopcatalogPage8Item0133BuyButton = this.add.zone(1251.5, 362, 159, 48);
		petshopcatalogPage8Item0133BuyButton.visible = false;

		// petshopcatalogPage9
		const petshopcatalogPage9 = this.add.image(40, 11, "petcatalog", "petcatalog/page9");
		petshopcatalogPage9.setOrigin(0, 0);
		petshopcatalogPage9.visible = false;

		// petshopcatalogHouseColours
		const petshopcatalogHouseColours = this.add.container(0, 0);
		petshopcatalogHouseColours.visible = false;
		petshopcatalogHouseColours.colour = "red";

		// petshopcatalogHouseBigRed
		const petshopcatalogHouseBigRed = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_red");
		petshopcatalogHouseBigRed.setOrigin(0, 0);
		petshopcatalogHouseBigRed.name = "red";
		petshopcatalogHouseColours.add(petshopcatalogHouseBigRed);

		// petshopcatalogHouseSmallRed
		const petshopcatalogHouseSmallRed = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_red");
		petshopcatalogHouseSmallRed.setOrigin(0, 0);
		petshopcatalogHouseSmallRed.name = "red";
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallRed);

		// petshopcatalogHouseBigOrange
		const petshopcatalogHouseBigOrange = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_orange");
		petshopcatalogHouseBigOrange.setOrigin(0, 0);
		petshopcatalogHouseBigOrange.name = "orange";
		petshopcatalogHouseBigOrange.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigOrange);

		// petshopcatalogHouseSmallOrange
		const petshopcatalogHouseSmallOrange = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_orange");
		petshopcatalogHouseSmallOrange.setOrigin(0, 0);
		petshopcatalogHouseSmallOrange.name = "orange";
		petshopcatalogHouseSmallOrange.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallOrange);

		// petshopcatalogHouseBigYellow
		const petshopcatalogHouseBigYellow = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_yellow");
		petshopcatalogHouseBigYellow.setOrigin(0, 0);
		petshopcatalogHouseBigYellow.name = "yellow";
		petshopcatalogHouseBigYellow.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigYellow);

		// petshopcatalogHouseSmallYellow
		const petshopcatalogHouseSmallYellow = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_yellow");
		petshopcatalogHouseSmallYellow.setOrigin(0, 0);
		petshopcatalogHouseSmallYellow.name = "yellow";
		petshopcatalogHouseSmallYellow.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallYellow);

		// petshopcatalogHouseBigGreen
		const petshopcatalogHouseBigGreen = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_green");
		petshopcatalogHouseBigGreen.setOrigin(0, 0);
		petshopcatalogHouseBigGreen.name = "green";
		petshopcatalogHouseBigGreen.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigGreen);

		// petshopcatalogHouseSmallGreen
		const petshopcatalogHouseSmallGreen = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_green");
		petshopcatalogHouseSmallGreen.setOrigin(0, 0);
		petshopcatalogHouseSmallGreen.name = "green";
		petshopcatalogHouseSmallGreen.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallGreen);

		// petshopcatalogHouseBigBlue
		const petshopcatalogHouseBigBlue = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_blue");
		petshopcatalogHouseBigBlue.setOrigin(0, 0);
		petshopcatalogHouseBigBlue.name = "blue";
		petshopcatalogHouseBigBlue.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigBlue);

		// petshopcatalogHouseSmallBlue
		const petshopcatalogHouseSmallBlue = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_blue");
		petshopcatalogHouseSmallBlue.setOrigin(0, 0);
		petshopcatalogHouseSmallBlue.name = "blue";
		petshopcatalogHouseSmallBlue.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallBlue);

		// petshopcatalogHouseBigPurple
		const petshopcatalogHouseBigPurple = this.add.image(1078, 207, "petcatalog", "petcatalog/puffleHouse_Big_purple");
		petshopcatalogHouseBigPurple.setOrigin(0, 0);
		petshopcatalogHouseBigPurple.name = "purple";
		petshopcatalogHouseBigPurple.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigPurple);

		// petshopcatalogHouseSmallPurple
		const petshopcatalogHouseSmallPurple = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_purple");
		petshopcatalogHouseSmallPurple.setOrigin(0, 0);
		petshopcatalogHouseSmallPurple.name = "purple";
		petshopcatalogHouseSmallPurple.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallPurple);

		// petshopcatalogHouseBigPink
		const petshopcatalogHouseBigPink = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_pink");
		petshopcatalogHouseBigPink.setOrigin(0, 0);
		petshopcatalogHouseBigPink.name = "pink";
		petshopcatalogHouseBigPink.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigPink);

		// petshopcatalogHouseSmallPink
		const petshopcatalogHouseSmallPink = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_pink");
		petshopcatalogHouseSmallPink.setOrigin(0, 0);
		petshopcatalogHouseSmallPink.name = "pink";
		petshopcatalogHouseSmallPink.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallPink);

		// petshopcatalogHouseBigBrown
		const petshopcatalogHouseBigBrown = this.add.image(1077, 84, "petcatalog", "petcatalog/puffleHouse_Big_brown");
		petshopcatalogHouseBigBrown.setOrigin(0, 0);
		petshopcatalogHouseBigBrown.name = "brown";
		petshopcatalogHouseBigBrown.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigBrown);

		// petshopcatalogHouseSmallBrown
		const petshopcatalogHouseSmallBrown = this.add.image(869, 479, "petcatalog", "petcatalog/puffleHouse_brown");
		petshopcatalogHouseSmallBrown.setOrigin(0, 0);
		petshopcatalogHouseSmallBrown.name = "brown";
		petshopcatalogHouseSmallBrown.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallBrown);

		// petshopcatalogHouseBigWhite
		const petshopcatalogHouseBigWhite = this.add.image(1077, 207, "petcatalog", "petcatalog/puffleHouse_Big_white");
		petshopcatalogHouseBigWhite.setOrigin(0, 0);
		petshopcatalogHouseBigWhite.name = "white";
		petshopcatalogHouseBigWhite.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseBigWhite);

		// petshopcatalogHouseSmallWhite
		const petshopcatalogHouseSmallWhite = this.add.image(869, 509, "petcatalog", "petcatalog/puffleHouse_white");
		petshopcatalogHouseSmallWhite.setOrigin(0, 0);
		petshopcatalogHouseSmallWhite.name = "white";
		petshopcatalogHouseSmallWhite.visible = false;
		petshopcatalogHouseColours.add(petshopcatalogHouseSmallWhite);

		// petshopcatalogPage9RedColourButton
		const petshopcatalogPage9RedColourButton = this.add.zone(871, 247, 76, 76);
		petshopcatalogPage9RedColourButton.visible = false;

		// petshopcatalogPage9OrangeColourButton
		const petshopcatalogPage9OrangeColourButton = this.add.zone(949, 247, 76, 76);
		petshopcatalogPage9OrangeColourButton.visible = false;

		// petshopcatalogPage9YellowColourButton
		const petshopcatalogPage9YellowColourButton = this.add.zone(1027, 247, 76, 76);
		petshopcatalogPage9YellowColourButton.visible = false;

		// petshopcatalogPage9GreenColourButton
		const petshopcatalogPage9GreenColourButton = this.add.zone(871, 323, 76, 76);
		petshopcatalogPage9GreenColourButton.visible = false;

		// petshopcatalogPage9BlueColourButton
		const petshopcatalogPage9BlueColourButton = this.add.zone(949, 323, 76, 76);
		petshopcatalogPage9BlueColourButton.visible = false;

		// petshopcatalogPage9PurpleColourButton
		const petshopcatalogPage9PurpleColourButton = this.add.zone(1027, 323, 76, 76);
		petshopcatalogPage9PurpleColourButton.visible = false;

		// petshopcatalogPage9PinkColourButton
		const petshopcatalogPage9PinkColourButton = this.add.zone(871, 405, 76, 76);
		petshopcatalogPage9PinkColourButton.visible = false;

		// petshopcatalogPage9BrownColourButton
		const petshopcatalogPage9BrownColourButton = this.add.zone(949, 405, 76, 76);
		petshopcatalogPage9BrownColourButton.visible = false;

		// petshopcatalogPage9WhiteColourButton
		const petshopcatalogPage9WhiteColourButton = this.add.zone(1027, 405, 76, 76);
		petshopcatalogPage9WhiteColourButton.visible = false;

		// petshopcatalogPage9Secret0Button
		const petshopcatalogPage9Secret0Button = this.add.zone(1262, 539.5, 160, 149);
		petshopcatalogPage9Secret0Button.visible = false;

		// petshopcatalogPage9HouseBuyButton
		const petshopcatalogPage9HouseBuyButton = this.add.zone(948.5, 710, 159, 48);
		petshopcatalogPage9HouseBuyButton.visible = false;

		// petshopcatalogPage9Item1225BuyButton
		const petshopcatalogPage9Item1225BuyButton = this.add.zone(540.5, 755.5, 159, 47);
		petshopcatalogPage9Item1225BuyButton.visible = false;

		// petshopcatalogPage9Item1214BuyButton
		const petshopcatalogPage9Item1214BuyButton = this.add.zone(279.5, 754.5, 159, 47);
		petshopcatalogPage9Item1214BuyButton.visible = false;

		// petshopcatalogPage10
		const petshopcatalogPage10 = this.add.image(40, 11, "petcatalog", "petcatalog/page10");
		petshopcatalogPage10.setOrigin(0, 0);
		petshopcatalogPage10.visible = false;

		// petshopcatalogBedColours
		const petshopcatalogBedColours = this.add.container(0, 0);
		petshopcatalogBedColours.visible = false;
		petshopcatalogBedColours.colour = "red";

		// petshopcatalogBedBigRed
		const petshopcatalogBedBigRed = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_red");
		petshopcatalogBedBigRed.setOrigin(0, 0);
		petshopcatalogBedBigRed.name = "red";
		petshopcatalogBedColours.add(petshopcatalogBedBigRed);

		// petshopcatalogBedSmallRed
		const petshopcatalogBedSmallRed = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_red");
		petshopcatalogBedSmallRed.setOrigin(0, 0);
		petshopcatalogBedSmallRed.name = "red";
		petshopcatalogBedColours.add(petshopcatalogBedSmallRed);

		// petshopcatalogBedBigOrange
		const petshopcatalogBedBigOrange = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_orange");
		petshopcatalogBedBigOrange.setOrigin(0, 0);
		petshopcatalogBedBigOrange.name = "orange";
		petshopcatalogBedBigOrange.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigOrange);

		// petshopcatalogBedSmallOrange
		const petshopcatalogBedSmallOrange = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_orange");
		petshopcatalogBedSmallOrange.setOrigin(0, 0);
		petshopcatalogBedSmallOrange.name = "orange";
		petshopcatalogBedSmallOrange.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallOrange);

		// petshopcatalogBedBigYellow
		const petshopcatalogBedBigYellow = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_yellow");
		petshopcatalogBedBigYellow.setOrigin(0, 0);
		petshopcatalogBedBigYellow.name = "yellow";
		petshopcatalogBedBigYellow.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigYellow);

		// petshopcatalogBedSmallYellow
		const petshopcatalogBedSmallYellow = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_yellow");
		petshopcatalogBedSmallYellow.setOrigin(0, 0);
		petshopcatalogBedSmallYellow.name = "yellow";
		petshopcatalogBedSmallYellow.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallYellow);

		// petshopcatalogBedBigGreen
		const petshopcatalogBedBigGreen = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_green");
		petshopcatalogBedBigGreen.setOrigin(0, 0);
		petshopcatalogBedBigGreen.name = "green";
		petshopcatalogBedBigGreen.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigGreen);

		// petshopcatalogBedSmallGreen
		const petshopcatalogBedSmallGreen = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_green");
		petshopcatalogBedSmallGreen.setOrigin(0, 0);
		petshopcatalogBedSmallGreen.name = "green";
		petshopcatalogBedSmallGreen.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallGreen);

		// petshopcatalogBedBigBlue
		const petshopcatalogBedBigBlue = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_blue");
		petshopcatalogBedBigBlue.setOrigin(0, 0);
		petshopcatalogBedBigBlue.name = "blue";
		petshopcatalogBedBigBlue.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigBlue);

		// petshopcatalogBedSmallBlue
		const petshopcatalogBedSmallBlue = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_blue");
		petshopcatalogBedSmallBlue.setOrigin(0, 0);
		petshopcatalogBedSmallBlue.name = "blue";
		petshopcatalogBedSmallBlue.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallBlue);

		// petshopcatalogBedBigPurple
		const petshopcatalogBedBigPurple = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_purple");
		petshopcatalogBedBigPurple.setOrigin(0, 0);
		petshopcatalogBedBigPurple.name = "purple";
		petshopcatalogBedBigPurple.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigPurple);

		// petshopcatalogBedSmallPurple
		const petshopcatalogBedSmallPurple = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_purple");
		petshopcatalogBedSmallPurple.setOrigin(0, 0);
		petshopcatalogBedSmallPurple.name = "purple";
		petshopcatalogBedSmallPurple.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallPurple);

		// petshopcatalogBedBigPink
		const petshopcatalogBedBigPink = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_pink");
		petshopcatalogBedBigPink.setOrigin(0, 0);
		petshopcatalogBedBigPink.name = "pink";
		petshopcatalogBedBigPink.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigPink);

		// petshopcatalogBedSmallPink
		const petshopcatalogBedSmallPink = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_pink");
		petshopcatalogBedSmallPink.setOrigin(0, 0);
		petshopcatalogBedSmallPink.name = "pink";
		petshopcatalogBedSmallPink.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallPink);

		// petshopcatalogBedBigBrown
		const petshopcatalogBedBigBrown = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_brown");
		petshopcatalogBedBigBrown.setOrigin(0, 0);
		petshopcatalogBedBigBrown.name = "brown";
		petshopcatalogBedBigBrown.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigBrown);

		// petshopcatalogBedSmallBrown
		const petshopcatalogBedSmallBrown = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_brown");
		petshopcatalogBedSmallBrown.setOrigin(0, 0);
		petshopcatalogBedSmallBrown.name = "brown";
		petshopcatalogBedSmallBrown.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallBrown);

		// petshopcatalogBedBigWhite
		const petshopcatalogBedBigWhite = this.add.image(77, 256, "petcatalog", "petcatalog/puffleBed_Big_white");
		petshopcatalogBedBigWhite.setOrigin(0, 0);
		petshopcatalogBedBigWhite.name = "white";
		petshopcatalogBedBigWhite.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedBigWhite);

		// petshopcatalogBedSmallWhite
		const petshopcatalogBedSmallWhite = this.add.image(497, 590, "petcatalog", "petcatalog/puffleBed_white");
		petshopcatalogBedSmallWhite.setOrigin(0, 0);
		petshopcatalogBedSmallWhite.name = "white";
		petshopcatalogBedSmallWhite.visible = false;
		petshopcatalogBedColours.add(petshopcatalogBedSmallWhite);

		// petshopcatalogPage10RedColourButton
		const petshopcatalogPage10RedColourButton = this.add.zone(545, 197, 76, 76);
		petshopcatalogPage10RedColourButton.visible = false;

		// petshopcatalogPage10OrangeColourButton
		const petshopcatalogPage10OrangeColourButton = this.add.zone(623, 197, 76, 76);
		petshopcatalogPage10OrangeColourButton.visible = false;

		// petshopcatalogPage10YellowColourButton
		const petshopcatalogPage10YellowColourButton = this.add.zone(545, 275, 76, 76);
		petshopcatalogPage10YellowColourButton.visible = false;

		// petshopcatalogPage10GreenColourButton
		const petshopcatalogPage10GreenColourButton = this.add.zone(623, 275, 76, 76);
		petshopcatalogPage10GreenColourButton.visible = false;

		// petshopcatalogPage10BlueColourButton
		const petshopcatalogPage10BlueColourButton = this.add.zone(545, 353, 76, 76);
		petshopcatalogPage10BlueColourButton.visible = false;

		// petshopcatalogPage10PurpleColourButton
		const petshopcatalogPage10PurpleColourButton = this.add.zone(623, 353, 76, 76);
		petshopcatalogPage10PurpleColourButton.visible = false;

		// petshopcatalogPage10PinkColourButton
		const petshopcatalogPage10PinkColourButton = this.add.zone(545, 431, 76, 76);
		petshopcatalogPage10PinkColourButton.visible = false;

		// petshopcatalogPage10BrownColourButton
		const petshopcatalogPage10BrownColourButton = this.add.zone(623, 431, 76, 76);
		petshopcatalogPage10BrownColourButton.visible = false;

		// petshopcatalogPage10WhiteColourButton
		const petshopcatalogPage10WhiteColourButton = this.add.zone(583, 507, 76, 76);
		petshopcatalogPage10WhiteColourButton.visible = false;

		// petshopcatalogPage10Secret0Button
		const petshopcatalogPage10Secret0Button = this.add.zone(424.5, 250, 85, 150);
		petshopcatalogPage10Secret0Button.visible = false;

		// petshopcatalogPage10BedBuyButton
		const petshopcatalogPage10BedBuyButton = this.add.zone(576.5, 742, 159, 48);
		petshopcatalogPage10BedBuyButton.visible = false;

		// petshopcatalogPage10Item1617BuyButton
		const petshopcatalogPage10Item1617BuyButton = this.add.zone(1239.5, 324, 159, 48);
		petshopcatalogPage10Item1617BuyButton.visible = false;

		// petshopcatalogPage10Item1211BuyButton
		const petshopcatalogPage10Item1211BuyButton = this.add.zone(954.5, 323, 159, 48);
		petshopcatalogPage10Item1211BuyButton.visible = false;

		// petshopcatalogPage10Item1226BuyButton
		const petshopcatalogPage10Item1226BuyButton = this.add.zone(953.5, 633, 159, 48);
		petshopcatalogPage10Item1226BuyButton.visible = false;

		// petshopcatalogPage11
		const petshopcatalogPage11 = this.add.image(423, 28, "petcatalog", "petcatalog/page11");
		petshopcatalogPage11.setOrigin(0, 0);
		petshopcatalogPage11.visible = false;

		// petshopcatalogCloseButton3
		const petshopcatalogCloseButton3 = this.add.zone(1143.5, 63.5, 57, 57);
		petshopcatalogCloseButton3.visible = false;

		// petshopcatalogPreviousButton2
		const petshopcatalogPreviousButton2 = this.add.zone(506.5, 756, 89, 194);
		petshopcatalogPreviousButton2.visible = false;

		// petshopcatalogCoins
		const petshopcatalogCoins = this.add.image(777, 832, "petcatalog", "petcatalog/coins");
		petshopcatalogCoins.setOrigin(0, 0);
		petshopcatalogCoins.visible = false;

		// petshopcatalogCoinsText
		const petshopcatalogCoinsText = this.add.text(895, 885, "Your Coins:\n" + ClientPenguin.getClient().getCoins().toLocaleString("en-US"), {
			fontFamily: "cpBurbankSmallBold",
			fontSize: "26px",
			color: "#312412",
			align: "center"
		});
		petshopcatalogCoinsText.setOrigin(0.5, 0.5);
		petshopcatalogCoinsText.angle = -5.95;
		petshopcatalogCoinsText.visible = false;

		// petshopcatalogSecretOverlay
		const petshopcatalogSecretOverlay = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.4);
		petshopcatalogSecretOverlay.setOrigin(0, 0);
		petshopcatalogSecretOverlay.visible = false;

		// petshopcatalogSecret2Secret0
		const petshopcatalogSecret2Secret0 = this.add.image(466, 153, "petcatalog", "petcatalog/secret_2_secret_0");
		petshopcatalogSecret2Secret0.setOrigin(0, 0);
		petshopcatalogSecret2Secret0.visible = false;

		// petshopcatalogSecret2Secret0Item024BuyButton
		const petshopcatalogSecret2Secret0Item024BuyButton = this.add.zone(872.5, 525, 133, 44);
		petshopcatalogSecret2Secret0Item024BuyButton.visible = false;

		// petshopcatalogSecret2Secret0Item025BuyButton
		const petshopcatalogSecret2Secret0Item025BuyButton = this.add.zone(638.5, 525, 133, 44);
		petshopcatalogSecret2Secret0Item025BuyButton.visible = false;

		// petshopcatalogSecret2Secret0CloseButton
		const petshopcatalogSecret2Secret0CloseButton = this.add.zone(1043.5, 181.5, 57, 57);
		petshopcatalogSecret2Secret0CloseButton.visible = false;

		// petshopcatalogSecret5Secret0
		const petshopcatalogSecret5Secret0 = this.add.image(466, 153, "petcatalog", "petcatalog/secret_5_secret_0");
		petshopcatalogSecret5Secret0.setOrigin(0, 0);
		petshopcatalogSecret5Secret0.visible = false;

		// petshopcatalogSecret5Secret0Item1220BuyButton
		const petshopcatalogSecret5Secret0Item1220BuyButton = this.add.zone(751.5, 616, 159, 48);
		petshopcatalogSecret5Secret0Item1220BuyButton.visible = false;

		// petshopcatalogSecret5Secret0CloseButton
		const petshopcatalogSecret5Secret0CloseButton = this.add.zone(1043.5, 181.5, 57, 57);
		petshopcatalogSecret5Secret0CloseButton.visible = false;

		// petshopcatalogSecret8Secret1
		const petshopcatalogSecret8Secret1 = this.add.image(503, 140, "petcatalog", "petcatalog/secret_8_secret_1");
		petshopcatalogSecret8Secret1.setOrigin(0, 0);
		petshopcatalogSecret8Secret1.visible = false;

		// petshopcatalogSecret8Secret1Item1212BuyButton
		const petshopcatalogSecret8Secret1Item1212BuyButton = this.add.zone(788.5, 541, 159, 48);
		petshopcatalogSecret8Secret1Item1212BuyButton.visible = false;

		// petshopcatalogSecret8Secret1CloseButton
		const petshopcatalogSecret8Secret1CloseButton = this.add.zone(1080.5, 168.5, 57, 57);
		petshopcatalogSecret8Secret1CloseButton.visible = false;

		// petshopcatalogSecret9Secret0
		const petshopcatalogSecret9Secret0 = this.add.image(502, 115, "petcatalog", "petcatalog/secret_9_secret_0");
		petshopcatalogSecret9Secret0.setOrigin(0, 0);
		petshopcatalogSecret9Secret0.visible = false;

		// petshopcatalogSecret9Secret0Item1204BuyButton
		const petshopcatalogSecret9Secret0Item1204BuyButton = this.add.zone(787.5, 515, 159, 48);
		petshopcatalogSecret9Secret0Item1204BuyButton.visible = false;

		// petshopcatalogSecret9Secret0CloseButton
		const petshopcatalogSecret9Secret0CloseButton = this.add.zone(1079.5, 143, 57, 56);
		petshopcatalogSecret9Secret0CloseButton.visible = false;

		// petshopcatalogSecret10Secret0
		const petshopcatalogSecret10Secret0 = this.add.image(468, 129, "petcatalog", "petcatalog/secret_10_secret_0");
		petshopcatalogSecret10Secret0.setOrigin(0, 0);
		petshopcatalogSecret10Secret0.visible = false;

		// petshopcatalogSecret10Secret0Item1202BuyButton
		const petshopcatalogSecret10Secret0Item1202BuyButton = this.add.zone(753.5, 530, 159, 48);
		petshopcatalogSecret10Secret0Item1202BuyButton.visible = false;

		// petshopcatalogSecret10Secret0CloseButton
		const petshopcatalogSecret10Secret0CloseButton = this.add.zone(1045.5, 157.5, 57, 57);
		petshopcatalogSecret10Secret0CloseButton.visible = false;

		// petshopcatalogPage9NextCorner
		const petshopcatalogPage9NextCorner = this.add.image(1352, 655, "petcatalog", "petcatalog/next_corner");
		petshopcatalogPage9NextCorner.setOrigin(0, 0);
		petshopcatalogPage9NextCorner.setDepth(10);
		petshopcatalogPage9NextCorner.visible = false;

		// petshopcatalogPage10PrevCorner
		const petshopcatalogPage10PrevCorner = this.add.image(76, 654, "petcatalog", "petcatalog/prev_corner");
		petshopcatalogPage10PrevCorner.setOrigin(0, 0);
		petshopcatalogPage10PrevCorner.setDepth(10);
		petshopcatalogPage10PrevCorner.visible = false;

		petshopcatalogNextButton2.setDepth(20);
		petshopcatalogPreviousButton1.setDepth(20);

		const pages = [
			[petshopcatalogPage1, petshopcatalogCloseButton1, petshopcatalogNextButton1],
			[petshopcatalogPage2, petshopcatalogPage2Secret0Button, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPage2Item026BuyButton, petshopcatalogPage2Item010BuyButton, petshopcatalogPage2Item076BuyButton, petshopcatalogPage2Item075BuyButton, petshopcatalogPage2Item0138BuyButton, petshopcatalogPage2Item0136BuyButton, petshopcatalogPage2Item0137BuyButton, petshopcatalogPage2Item0135BuyButton, petshopcatalogPage2Item0154BuyButton, petshopcatalogPage2Item012BuyButton, petshopcatalogPage2Item074BuyButton, petshopcatalogPage2Item0156BuyButton, petshopcatalogPreviousButton1, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage3, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage3Item471BuyButton, petshopcatalogPage3Item473BuyButton, petshopcatalogPage3Item472BuyButton, petshopcatalogPage3Item447BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage4, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage4Item448BuyButton, petshopcatalogPage4Item468BuyButton, petshopcatalogPage4Item449BuyButton, petshopcatalogPage4Item451BuyButton, petshopcatalogPage4Item452BuyButton, petshopcatalogPage4Item454BuyButton, petshopcatalogPage4Item453BuyButton, petshopcatalogPage4Item455BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage5, petshopcatalogPage5Secret0Button, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage5Item456BuyButton, petshopcatalogPage5Item4141BuyButton, petshopcatalogPage5Item4140BuyButton, petshopcatalogPage5Item4139BuyButton, petshopcatalogPage5Item4102BuyButton, petshopcatalogPage5Item4101BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage6, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage6Item4149BuyButton, petshopcatalogPage6Item4152BuyButton, petshopcatalogPage6Item4151BuyButton, petshopcatalogPage6Item4150BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage7, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage7Item014BuyButton, petshopcatalogPage7Item015BuyButton, petshopcatalogPage7Item016BuyButton, petshopcatalogPage7Item018BuyButton, petshopcatalogPage7Item020BuyButton, petshopcatalogPage7Item017BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage8, petshopcatalogPage8Secret1Button, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage8Item019BuyButton, petshopcatalogPage8Item022BuyButton, petshopcatalogPage8Item023BuyButton, petshopcatalogPage8Item021BuyButton, petshopcatalogPage8Item0134BuyButton, petshopcatalogPage8Item0133BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage9, petshopcatalogHouseColours, petshopcatalogPage9NextCorner, petshopcatalogPage9RedColourButton, petshopcatalogPage9OrangeColourButton, petshopcatalogPage9YellowColourButton, petshopcatalogPage9GreenColourButton, petshopcatalogPage9BlueColourButton, petshopcatalogPage9PurpleColourButton, petshopcatalogPage9PinkColourButton, petshopcatalogPage9BrownColourButton, petshopcatalogPage9WhiteColourButton, petshopcatalogPage9Secret0Button, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage9HouseBuyButton, petshopcatalogPage9Item1225BuyButton, petshopcatalogPage9Item1214BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage10, petshopcatalogBedColours, petshopcatalogPage10PrevCorner, petshopcatalogPage10RedColourButton, petshopcatalogPage10OrangeColourButton, petshopcatalogPage10YellowColourButton, petshopcatalogPage10GreenColourButton, petshopcatalogPage10BlueColourButton, petshopcatalogPage10PurpleColourButton, petshopcatalogPage10PinkColourButton, petshopcatalogPage10BrownColourButton, petshopcatalogPage10WhiteColourButton, petshopcatalogPage10Secret0Button, petshopcatalogCloseButton2, petshopcatalogNextButton2, petshopcatalogPreviousButton1, petshopcatalogPage10BedBuyButton, petshopcatalogPage10Item1617BuyButton, petshopcatalogPage10Item1211BuyButton, petshopcatalogPage10Item1226BuyButton, petshopcatalogCoins, petshopcatalogCoinsText],
			[petshopcatalogPage11, petshopcatalogCloseButton3, petshopcatalogPreviousButton2]
		];

		const secrets = {
			"2_secret_0": [petshopcatalogSecretOverlay, petshopcatalogSecret2Secret0, petshopcatalogSecret2Secret0Item024BuyButton, petshopcatalogSecret2Secret0Item025BuyButton, petshopcatalogSecret2Secret0CloseButton],
			"5_secret_0": [petshopcatalogSecretOverlay, petshopcatalogSecret5Secret0, petshopcatalogSecret5Secret0Item1220BuyButton, petshopcatalogSecret5Secret0CloseButton],
			"8_secret_1": [petshopcatalogSecretOverlay, petshopcatalogSecret8Secret1, petshopcatalogSecret8Secret1Item1212BuyButton, petshopcatalogSecret8Secret1CloseButton],
			"9_secret_0": [petshopcatalogSecretOverlay, petshopcatalogSecret9Secret0, petshopcatalogSecret9Secret0Item1204BuyButton, petshopcatalogSecret9Secret0CloseButton],
			"10_secret_0": [petshopcatalogSecretOverlay, petshopcatalogSecret10Secret0, petshopcatalogSecret10Secret0Item1202BuyButton, petshopcatalogSecret10Secret0CloseButton]
		};

		addCatalogTagIcons(this, [...pages, ...Object.values(secrets)], [
			petshopcatalogPage3Item471BuyButton,
			petshopcatalogPage3Item473BuyButton,
			petshopcatalogPage3Item472BuyButton,
			petshopcatalogPage3Item447BuyButton,
			petshopcatalogPage4Item448BuyButton,
			petshopcatalogPage4Item468BuyButton,
			petshopcatalogPage4Item449BuyButton,
			petshopcatalogPage4Item451BuyButton,
			petshopcatalogPage4Item452BuyButton,
			petshopcatalogPage4Item454BuyButton,
			petshopcatalogPage4Item453BuyButton,
			petshopcatalogPage4Item455BuyButton,
			petshopcatalogPage5Item456BuyButton,
			petshopcatalogPage5Item4141BuyButton,
			petshopcatalogPage5Item4140BuyButton,
			petshopcatalogPage5Item4139BuyButton,
			petshopcatalogPage5Item4102BuyButton,
			petshopcatalogPage5Item4101BuyButton,
			petshopcatalogPage6Item4149BuyButton,
			petshopcatalogPage6Item4152BuyButton,
			petshopcatalogPage6Item4151BuyButton,
			petshopcatalogPage6Item4150BuyButton,
			petshopcatalogPage9HouseBuyButton,
			petshopcatalogPage9Item1225BuyButton,
			petshopcatalogPage9Item1214BuyButton,
			petshopcatalogPage10BedBuyButton,
			petshopcatalogPage10Item1617BuyButton,
			petshopcatalogPage10Item1211BuyButton,
			petshopcatalogPage10Item1226BuyButton,
			petshopcatalogSecret5Secret0Item1220BuyButton,
			petshopcatalogSecret8Secret1Item1212BuyButton,
			petshopcatalogSecret9Secret0Item1204BuyButton,
			petshopcatalogSecret10Secret0Item1202BuyButton,
			petshopcatalogPage7Item014BuyButton,
			petshopcatalogPage7Item015BuyButton,
			petshopcatalogPage7Item016BuyButton,
			petshopcatalogPage7Item018BuyButton,
			petshopcatalogPage7Item020BuyButton,
			petshopcatalogPage7Item017BuyButton,
			petshopcatalogPage8Item019BuyButton,
			petshopcatalogPage8Item022BuyButton,
			petshopcatalogPage8Item023BuyButton,
			petshopcatalogPage8Item021BuyButton,
			petshopcatalogPage8Item0134BuyButton,
			petshopcatalogPage8Item0133BuyButton
		], [
			petshopcatalogPage2Item026BuyButton,
			petshopcatalogPage2Item010BuyButton,
			petshopcatalogPage2Item076BuyButton,
			petshopcatalogPage2Item075BuyButton,
			petshopcatalogPage2Item0138BuyButton,
			petshopcatalogPage2Item0136BuyButton,
			petshopcatalogPage2Item0137BuyButton,
			petshopcatalogPage2Item0135BuyButton,
			petshopcatalogPage2Item0154BuyButton,
			petshopcatalogPage2Item012BuyButton,
			petshopcatalogPage2Item074BuyButton,
			petshopcatalogPage2Item0156BuyButton,
			petshopcatalogSecret2Secret0Item024BuyButton,
			petshopcatalogSecret2Secret0Item025BuyButton
		]);

		// Setting all interactives sprites starts here
		petshopcatalogOverlay.setInteractive();
		petshopcatalogSecretOverlay.setInteractive();
		petshopcatalogCloseButton1.setInteractive({ useHandCursor: true });
		petshopcatalogNextButton1.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Secret0Button.setInteractive({ useHandCursor: true });
		petshopcatalogCloseButton2.setInteractive({ useHandCursor: true });
		petshopcatalogNextButton2.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item026BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item010BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item076BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item075BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0138BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0136BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0137BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0135BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0154BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item012BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item074BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage2Item0156BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPreviousButton1.setInteractive({ useHandCursor: true });
		petshopcatalogPage3Item471BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage3Item473BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage3Item472BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage3Item447BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item448BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item468BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item449BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item451BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item452BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item454BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item453BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage4Item455BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Secret0Button.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item456BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item4141BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item4140BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item4139BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item4102BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage5Item4101BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage6Item4149BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage6Item4152BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage6Item4151BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage6Item4150BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item014BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item015BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item016BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item018BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item020BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage7Item017BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Secret1Button.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item019BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item022BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item023BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item021BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item0134BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage8Item0133BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9Secret0Button.setInteractive({ useHandCursor: true });
		petshopcatalogPage9HouseBuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9Item1225BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9Item1214BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10Secret0Button.setInteractive({ useHandCursor: true });
		petshopcatalogPage10BedBuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10Item1617BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10Item1211BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10Item1226BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogCloseButton3.setInteractive({ useHandCursor: true });
		petshopcatalogPreviousButton2.setInteractive({ useHandCursor: true });
		petshopcatalogSecret2Secret0Item024BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret2Secret0Item025BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret2Secret0CloseButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret5Secret0Item1220BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret5Secret0CloseButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret8Secret1Item1212BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret8Secret1CloseButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret9Secret0Item1204BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret9Secret0CloseButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret10Secret0Item1202BuyButton.setInteractive({ useHandCursor: true });
		petshopcatalogSecret10Secret0CloseButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9RedColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9OrangeColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9YellowColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9GreenColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9BlueColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9PurpleColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9PinkColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9BrownColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage9WhiteColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10RedColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10OrangeColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10YellowColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10GreenColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10BlueColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10PurpleColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10PinkColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10BrownColourButton.setInteractive({ useHandCursor: true });
		petshopcatalogPage10WhiteColourButton.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		petshopcatalogPage2Secret0Button.on("pointerup", () => {
			showCatalogSecret(secrets, "2_secret_0");
		});

		petshopcatalogPage2Item026BuyButton.on("pointerup", () => {
			// TODO: buy item 26 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item010BuyButton.on("pointerup", () => {
			// TODO: buy item 10 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item076BuyButton.on("pointerup", () => {
			// TODO: buy item 76 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item075BuyButton.on("pointerup", () => {
			// TODO: buy item 75 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0138BuyButton.on("pointerup", () => {
			// TODO: buy item 138 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0136BuyButton.on("pointerup", () => {
			// TODO: buy item 136 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0137BuyButton.on("pointerup", () => {
			// TODO: buy item 137 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0135BuyButton.on("pointerup", () => {
			// TODO: buy item 135 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0154BuyButton.on("pointerup", () => {
			// TODO: buy item 154 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item012BuyButton.on("pointerup", () => {
			// TODO: buy item 12 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item074BuyButton.on("pointerup", () => {
			// TODO: buy item 74 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage2Item0156BuyButton.on("pointerup", () => {
			// TODO: buy item 156 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage3Item471BuyButton.on("pointerup", () => {
			// TODO: buy item 71 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage3Item473BuyButton.on("pointerup", () => {
			// TODO: buy item 73 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage3Item472BuyButton.on("pointerup", () => {
			// TODO: buy item 72 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage3Item447BuyButton.on("pointerup", () => {
			// TODO: buy item 47 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item448BuyButton.on("pointerup", () => {
			// TODO: buy item 48 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item468BuyButton.on("pointerup", () => {
			// TODO: buy item 68 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item449BuyButton.on("pointerup", () => {
			// TODO: buy item 49 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item451BuyButton.on("pointerup", () => {
			// TODO: buy item 51 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item452BuyButton.on("pointerup", () => {
			// TODO: buy item 52 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item454BuyButton.on("pointerup", () => {
			// TODO: buy item 54 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item453BuyButton.on("pointerup", () => {
			// TODO: buy item 53 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage4Item455BuyButton.on("pointerup", () => {
			// TODO: buy item 55 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Secret0Button.on("pointerup", () => {
			showCatalogSecret(secrets, "5_secret_0");
		});

		petshopcatalogPage5Item456BuyButton.on("pointerup", () => {
			// TODO: buy item 56 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Item4141BuyButton.on("pointerup", () => {
			// TODO: buy item 141 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Item4140BuyButton.on("pointerup", () => {
			// TODO: buy item 140 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Item4139BuyButton.on("pointerup", () => {
			// TODO: buy item 139 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Item4102BuyButton.on("pointerup", () => {
			// TODO: buy item 102 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage5Item4101BuyButton.on("pointerup", () => {
			// TODO: buy item 101 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage6Item4149BuyButton.on("pointerup", () => {
			// TODO: buy item 149 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage6Item4152BuyButton.on("pointerup", () => {
			// TODO: buy item 152 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage6Item4151BuyButton.on("pointerup", () => {
			// TODO: buy item 151 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage6Item4150BuyButton.on("pointerup", () => {
			// TODO: buy item 150 (catalog type 4)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item014BuyButton.on("pointerup", () => {
			// TODO: buy item 14 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item015BuyButton.on("pointerup", () => {
			// TODO: buy item 15 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item016BuyButton.on("pointerup", () => {
			// TODO: buy item 16 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item018BuyButton.on("pointerup", () => {
			// TODO: buy item 18 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item020BuyButton.on("pointerup", () => {
			// TODO: buy item 20 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage7Item017BuyButton.on("pointerup", () => {
			// TODO: buy item 17 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Secret1Button.on("pointerup", () => {
			showCatalogSecret(secrets, "8_secret_1");
		});

		petshopcatalogPage8Item019BuyButton.on("pointerup", () => {
			// TODO: buy item 19 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Item022BuyButton.on("pointerup", () => {
			// TODO: buy item 22 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Item023BuyButton.on("pointerup", () => {
			// TODO: buy item 23 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Item021BuyButton.on("pointerup", () => {
			// TODO: buy item 21 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Item0134BuyButton.on("pointerup", () => {
			// TODO: buy item 134 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage8Item0133BuyButton.on("pointerup", () => {
			// TODO: buy item 133 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogPage9Secret0Button.on("pointerup", () => {
			showCatalogSecret(secrets, "9_secret_0");
		});

		petshopcatalogPage9HouseBuyButton.on("pointerup", () => {
			// TODO: buy PUFFLE_HOUSE_ITEMS[petshopcatalog_house_colours.colour] (catalog type 1)
		});

		petshopcatalogPage9Item1225BuyButton.on("pointerup", () => {
			// TODO: buy item 225 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogPage9Item1214BuyButton.on("pointerup", () => {
			// TODO: buy item 214 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogPage10Secret0Button.on("pointerup", () => {
			showCatalogSecret(secrets, "10_secret_0");
		});

		petshopcatalogPage10BedBuyButton.on("pointerup", () => {
			// TODO: buy PUFFLE_BED_ITEMS[petshopcatalog_bed_colours.colour] (catalog type 1)
		});

		petshopcatalogPage10Item1617BuyButton.on("pointerup", () => {
			// TODO: buy item 617 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogPage10Item1211BuyButton.on("pointerup", () => {
			// TODO: buy item 211 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogPage10Item1226BuyButton.on("pointerup", () => {
			// TODO: buy item 226 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogSecret2Secret0Item024BuyButton.on("pointerup", () => {
			// TODO: buy item 24 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogSecret2Secret0Item025BuyButton.on("pointerup", () => {
			// TODO: buy item 25 (catalog type 0)
			showFeatureNotAdded();
		});

		petshopcatalogSecret2Secret0CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalogSecret5Secret0Item1220BuyButton.on("pointerup", () => {
			// TODO: buy item 220 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogSecret5Secret0CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalogSecret8Secret1Item1212BuyButton.on("pointerup", () => {
			// TODO: buy item 212 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogSecret8Secret1CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalogSecret9Secret0Item1204BuyButton.on("pointerup", () => {
			// TODO: buy item 204 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogSecret9Secret0CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalogSecret10Secret0Item1202BuyButton.on("pointerup", () => {
			// TODO: buy item 202 (catalog type 1)
			showFeatureNotAdded();
		});

		petshopcatalogSecret10Secret0CloseButton.on("pointerup", () => {
			hideCatalogSecrets(secrets);
		});

		petshopcatalogCloseButton1.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalogNextButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		petshopcatalogCloseButton2.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalogNextButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, 1);
		});

		petshopcatalogPreviousButton1.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});

		petshopcatalogCloseButton3.on("pointerup", () => {
			this.sceneManager.stop(SCENE_CATALOG_PET_SHOP);
		});

		petshopcatalogPreviousButton2.on("pointerup", () => {
			turnCatalogPage(this, pages, -1);
		});
		petshopcatalogPage9RedColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "red");
		});

		petshopcatalogPage9OrangeColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "orange");
		});

		petshopcatalogPage9YellowColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "yellow");
		});

		petshopcatalogPage9GreenColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "green");
		});

		petshopcatalogPage9BlueColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "blue");
		});

		petshopcatalogPage9PurpleColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "purple");
		});

		petshopcatalogPage9PinkColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "pink");
		});

		petshopcatalogPage9BrownColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "brown");
		});

		petshopcatalogPage9WhiteColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogHouseColours, "white");
		});

		petshopcatalogPage10RedColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "red");
		});

		petshopcatalogPage10OrangeColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "orange");
		});

		petshopcatalogPage10YellowColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "yellow");
		});

		petshopcatalogPage10GreenColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "green");
		});

		petshopcatalogPage10BlueColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "blue");
		});

		petshopcatalogPage10PurpleColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "purple");
		});

		petshopcatalogPage10PinkColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "pink");
		});

		petshopcatalogPage10BrownColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "brown");
		});

		petshopcatalogPage10WhiteColourButton.on("pointerup", () => {
			selectCatalogColour(petshopcatalogBedColours, "white");
		});

		// All interactive events end here

		this.sceneManager.sendToTop(SCENE_CATALOG_PET_SHOP);
	}
}
