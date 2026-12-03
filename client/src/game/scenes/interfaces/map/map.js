import { BaseScene } from "../../baseScene";
import { ASSET_TYPES } from "../../../assets/assetTypes";
import { addMapHints, addMapNavigation, exitMenu, switchMenu, togglePetGames } from "./mapHelper";
import { SCENE_MAP, SCENE_ROOM_BEACH, SCENE_ROOM_COVE, SCENE_ROOM_DOCKS, SCENE_ROOM_DOJO_COURTYARD, SCENE_ROOM_FOREST, SCENE_ROOM_ICE_BERG, SCENE_ROOM_ICE_RINK, SCENE_ROOM_LIGHT_HOUSE, SCENE_ROOM_MINE_SHACK, SCENE_ROOM_PLAZA, SCENE_ROOM_PUFFLE_PARK, SCENE_ROOM_PUFFLE_WILD, SCENE_ROOM_SKATE_PARK, SCENE_ROOM_SKI_HILL, SCENE_ROOM_SKI_VILLAGE, SCENE_ROOM_SNOW_FORTS, SCENE_ROOM_TOWN } from "../../sceneNames";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";

export class MapScene extends BaseScene {
    constructor() {
        super(SCENE_MAP);
    }

    init(data = {}) {
        super.init(data);
        this.stadium = false;
        this.places = [];
        this.rooms = [];
        this.games = [];
        this.shops = [];
        this.pets = [];
        this.petGames = [];
        this.currentMenu = []; // Current idk just one of the 4 above
        this.extraMenus = []; // Any additonal menus (like pet games)
        this.petGamesVisible = false;
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "map",
            paths: ["assets/interfaces/map/map-pack.json"]
        });

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.FONT,
            name: "cpBurbankSmallBold",
            paths: ["assets/fonts/cpBurbankSmallBold.ttf"]
        });
    }

    createContent() {
        // mapMainBackgroundPng
        const mapMainBackgroundPng = this.add.image(760, 480.5, "map", "background");

        // mapSoccerStadiumLocationPng
        const mapSoccerStadiumLocationPng = this.add.image(656, 429.5, "map", this.stadium ? "room8" : "room8_rink");

        // mapOwnIglooLocationPng
        const mapOwnIglooLocationPng = this.add.image(732.5, 660, "map", "room15");

        // mapIceBergLocationPng
        const mapIceBergLocationPng = this.add.image(1434, 417, "map", "room13");

        // mapAllIgloosLocationPng
        const mapAllIgloosLocationPng = this.add.image(590.5, 718.5, "map", "room14");

        // mapDocksLocationoPng
        const mapDocksLocationoPng = this.add.image(293.5, 791, "map", "room3");

        // mapCoveLocationPng
        const mapCoveLocationPng = this.add.image(1418, 648.5, "map", "room12");

        // mapForestLocationPng
        const mapForestLocationPng = this.add.image(1182.5, 631, "map", "room11");

        // mapSkateParkLocationPng
        const mapSkateParkLocationPng = this.add.image(1378, 487.5, "map", "room17");

        // mapPlazaLocationPng
        const mapPlazaLocationPng = this.add.image(988, 577, "map", "room2");

        // mapPuffleParkLocationPng
        const mapPuffleParkLocationPng = this.add.image(921.5, 473.5, "map", "room16");

        // mapSnowFortsLocationPng
        const mapSnowFortsLocationPng = this.add.image(778.5, 520, "map", "room4");

        // mapSoccerStadiumLocationNormalHovered
        const mapSoccerStadiumLocationNormalHovered = this.add.image(656.5, 429, "map", this.stadium ? "room8Hover" : "room8_rinkHover");
        mapSoccerStadiumLocationNormalHovered.visible = false;

        // mapMineLocationPng
        const mapMineLocationPng = this.add.image(1169, 462.5, "map", "room10");

        // mapMineLocationNormalHovered
        const mapMineLocationNormalHovered = this.add.image(1165.5, 462, "map", "room10Hover");
        mapMineLocationNormalHovered.visible = false;


        // mapSkiHillLocationPng
        const mapSkiHillLocationPng = this.add.image(326, 364, "map", "room7");

        // mapSkiHillLocationHighlighted0001Png
        const mapSkiHillLocationHighlighted0001Png = this.add.image(326, 364.5, "map", "cat4_7");
        mapSkiHillLocationHighlighted0001Png.visible = false;

        // mapPuffleWildLocationPng1
        const mapPuffleWildLocationPng1 = this.add.image(521, 382, "map", "room18");

        // mapTownLocationPng
        const mapTownLocationPng = this.add.image(569.5, 573, "map", "room1");

        // mapSkiHillLocationNormalHovered
        const mapSkiHillLocationNormalHovered = this.add.image(326.5, 364.5, "map", "room7Hover");
        mapSkiHillLocationNormalHovered.visible = false;

        // mapSkiHillTrees
        const mapSkiHillTrees = this.add.image(56, 447, "map", "skihillTrees");
        mapSkiHillTrees.setOrigin(0, 0);

        // mapLightHouseLocationPng
        const mapLightHouseLocationPng = this.add.image(68, 600, "map", "room5");

        // mapSkiLodgeLocationPng
        const mapSkiLodgeLocationPng = this.add.image(445.5, 466.5, "map", "room6");

        // mapDojoLocationPng
        const mapDojoLocationPng = this.add.image(925, 273, "map", "room9");

        // mapSmallLightOverlayPng
        const mapSmallLightOverlayPng = this.add.rectangle(760, 480, 1520, 960, 0xffffff, 0.4);
        mapSmallLightOverlayPng.visible = false;

        // mapOwnIglooLocationHighlighted0001Png
        const mapOwnIglooLocationHighlighted0001Png = this.add.image(733.5, 659.5, "map", "cat4_15");
        mapOwnIglooLocationHighlighted0001Png.visible = false;

        // mapAllIgloosLocationHighlighted0001Png
        const mapAllIgloosLocationHighlighted0001Png = this.add.image(590, 718, "map", "cat4_14");
        mapAllIgloosLocationHighlighted0001Png.visible = false;

        // mapDocksLocationoHighlighted0001Png
        const mapDocksLocationoHighlighted0001Png = this.add.image(294.5, 790, "map", "cat4_3");
        mapDocksLocationoHighlighted0001Png.visible = false;

        // mapCoveLocationHighlightedPng
        const mapCoveLocationHighlightedPng = this.add.image(1418, 648.5, "map", "cat4_12");
        mapCoveLocationHighlightedPng.visible = false;

        // mapForestLocationHighlighted0001Png
        const mapForestLocationHighlighted0001Png = this.add.image(1182.5, 631, "map", "cat4_11");
        mapForestLocationHighlighted0001Png.visible = false;

        // mapPetExtraBackgroundPng
        const mapPetExtraBackgroundPng = this.add.image(787, 93, "map", "puffleNote");
        mapPetExtraBackgroundPng.visible = false;

        // mapIconsBackgroundPng
        const mapIconsBackgroundPng = this.add.image(760, 480, "map", "legend");

        // mapIconPlaces0001Png
        const mapIconPlaces0001Png = this.add.image(85.5, 87, "map", "butt4");

        // mapIconGames
        const mapIconGames = this.add.image(219, 87, "map", "butt1");

        // mapIconShops
        const mapIconShops = this.add.image(350, 87, "map", "butt2");

        // mapIconPets
        const mapIconPets = this.add.image(482, 87, "map", "butt3");

        // mapIconPlaces0002Png
        const mapIconPlaces0002Png = this.add.image(85.5, 87, "map", "butt4Over");
        mapIconPlaces0002Png.visible = false;

        // mapIconGames0002Png
        const mapIconGames0002Png = this.add.image(219, 87, "map", "butt1Over");
        mapIconGames0002Png.visible = false;

        // mapShopsIcon0002Png
        const mapShopsIcon0002Png = this.add.image(350, 87, "map", "butt2Over");
        mapShopsIcon0002Png.visible = false;

        // mapPetsIcon0002Png
        const mapPetsIcon0002Png = this.add.image(482, 87, "map", "butt3Over");
        mapPetsIcon0002Png.visible = false;

        // mapSkateParkLocationHighlighted0001Png
        const mapSkateParkLocationHighlighted0001Png = this.add.image(1378, 487.5, "map", "cat4_17");
        mapSkateParkLocationHighlighted0001Png.visible = false;

        // mapPlazaLocationHighlighted0001Png
        const mapPlazaLocationHighlighted0001Png = this.add.image(988, 577.5, "map", "cat4_2");
        mapPlazaLocationHighlighted0001Png.visible = false;

        // mapPuffleParkLocationHighlighted0001Png
        const mapPuffleParkLocationHighlighted0001Png = this.add.image(922, 473, "map", "cat4_16");
        mapPuffleParkLocationHighlighted0001Png.visible = false;

        // mapSnowFortsLocationHighlighted0001Png
        const mapSnowFortsLocationHighlighted0001Png = this.add.image(779, 520, "map", "cat4_4");
        mapSnowFortsLocationHighlighted0001Png.visible = false;

        // mapMineLocationHighlighted0001Png
        const mapMineLocationHighlighted0001Png = this.add.image(1166.5, 466.5, "map", "cat4_10");
        mapMineLocationHighlighted0001Png.visible = false;

        // mapSoccerStadiumLocationHighlighted0001Png
        const mapSoccerStadiumLocationHighlighted0001Png = this.add.image(656, 429.5, "map", this.stadium ? "cat4_8" : "cat4_8_rink");
        mapSoccerStadiumLocationHighlighted0001Png.visible = false;

        // mapExitButton0001Png
        const mapExitButton0001Png = this.add.image(1472, 42, "map", "close");

        // mapExitButton0002Png
        const mapExitButton0002Png = this.add.image(1472, 42, "map", "closeOver");
        mapExitButton0002Png.visible = false;

        // mapTownLocationHighlighted0001Png
        const mapTownLocationHighlighted0001Png = this.add.image(570, 573, "map", "cat4_1");
        mapTownLocationHighlighted0001Png.visible = false;

        // mapSkiLodgeLocationHighlighted0001Png
        const mapSkiLodgeLocationHighlighted0001Png = this.add.image(445, 466, "map", "cat4_6");
        mapSkiLodgeLocationHighlighted0001Png.visible = false;

        // mapPuffleWildLocationHighlighted0001Png
        const mapPuffleWildLocationHighlighted0001Png = this.add.image(520.5, 383, "map", "cat4_18");
        mapPuffleWildLocationHighlighted0001Png.visible = false;

        // mapLightHouseLocationHighlighted0001Png
        const mapLightHouseLocationHighlighted0001Png = this.add.image(68, 599.5, "map", "cat4_5");
        mapLightHouseLocationHighlighted0001Png.visible = false;

        // mapIceBergLocationHighlighted0001Png
        const mapIceBergLocationHighlighted0001Png = this.add.image(1434, 417, "map", "cat4_13");
        mapIceBergLocationHighlighted0001Png.visible = false;

        // mapIconPlaces0004Png
        const mapIconPlaces0004Png = this.add.image(85.5, 87, "map", "butt4Selected");
        mapIconPlaces0004Png.visible = false;

        // mapIconGames0004Png
        const mapIconGames0004Png = this.add.image(220.5, 89, "map", "butt1Selected");
        mapIconGames0004Png.visible = false;

        // mapPetsIcon0004Png
        const mapPetsIcon0004Png = this.add.image(482, 87, "map", "butt3Selected");
        mapPetsIcon0004Png.visible = false;

        // mapShopsIcon0004Png
        const mapShopsIcon0004Png = this.add.image(350, 87, "map", "butt2Selected");
        mapShopsIcon0004Png.visible = false;

        // mapGamesSledRacingIcon0001Png
        const mapGamesSledRacingIcon0001Png = this.add.image(296, 278, "map", "cat1_1");
        mapGamesSledRacingIcon0001Png.visible = false;

        // mapGamesIceFishingIconPng
        const mapGamesIceFishingIconPng = this.add.image(359, 437, "map", "cat1_2");
        mapGamesIceFishingIconPng.visible = false;

        // mapGamesJetPackIcon
        const mapGamesJetPackIcon = this.add.image(151, 535, "map", "cat1_3");
        mapGamesJetPackIcon.visible = false;

        // mapGamesHydroHopperIconPng
        const mapGamesHydroHopperIconPng = this.add.image(272.5, 769, "map", "cat1_4");
        mapGamesHydroHopperIconPng.visible = false;

        // mapGamesSmoothieSmashIconPng
        const mapGamesSmoothieSmashIconPng = this.add.image(460, 694, "map", "cat1_18");
        mapGamesSmoothieSmashIconPng.visible = false;

        // mapGamesBeanCounterIcon0001Png
        const mapGamesBeanCounterIcon0001Png = this.add.image(432, 564, "map", "cat1_5");
        mapGamesBeanCounterIcon0001Png.visible = false;

        // mapGamesAstroBarrierIcon0001Png
        const mapGamesAstroBarrierIcon0001Png = this.add.image(572, 470, "map", "cat1_6");
        mapGamesAstroBarrierIcon0001Png.visible = false;

        // mapGamesSoundStudioIconPng
        const mapGamesSoundStudioIconPng = this.add.image(580, 610, "map", "cat1_8");
        mapGamesSoundStudioIconPng.visible = false;

        // mapGamesDanceContestIcon0001Png
        const mapGamesDanceContestIcon0001Png = this.add.image(704, 534, "map", "cat1_7");
        mapGamesDanceContestIcon0001Png.visible = false;

        // mapGamesPuffleLaunchIconPng
        const mapGamesPuffleLaunchIconPng = this.add.image(915, 576, "map", "cat1_11");
        mapGamesPuffleLaunchIconPng.visible = false;

        // mapGamesPufflescapeIconPng
        const mapGamesPufflescapeIconPng = this.add.image(1008, 660, "map", "cat1_17");
        mapGamesPufflescapeIconPng.visible = false;

        // mapGamesPizzatron3000IconPng
        const mapGamesPizzatron3000IconPng = this.add.image(1071.5, 556, "map", "cat1_10");
        mapGamesPizzatron3000IconPng.visible = false;

        // mapGamesCartSurferIconPng
        const mapGamesCartSurferIconPng = this.add.image(1207, 407, "map", "cat1_12");
        mapGamesCartSurferIconPng.visible = false;

        // mapGamesPuffleRescueIconPng
        const mapGamesPuffleRescueIconPng = this.add.image(1043, 425, "map", "cat1_13");
        mapGamesPuffleRescueIconPng.visible = false;

        // mapGamesPuffleRoundupIconPng
        const mapGamesPuffleRoundupIconPng = this.add.image(883.5, 446, "map", "cat1_9");
        mapGamesPuffleRoundupIconPng.visible = false;

        // mapGamesAquaGrabberIconPng
        const mapGamesAquaGrabberIconPng = this.add.image(1370.5, 387, "map", "cat1_15");
        mapGamesAquaGrabberIconPng.visible = false;

        // mapGamesWaveGameIconPng
        const mapGamesWaveGameIconPng = this.add.image(1350.5, 626.5, "map", "cat1_14");
        mapGamesWaveGameIconPng.visible = false;

        // mapShopsSledIconPng
        const mapShopsSledIconPng = this.add.image(330, 324, "map", "cat2_8");
        mapShopsSledIconPng.visible = false;

        // mapShopsFishingRodsIconsPng
        const mapShopsFishingRodsIconsPng = this.add.image(385, 459.5, "map", "cat2_7");
        mapShopsFishingRodsIconsPng.visible = false;

        // mapShopsHydroHopperIconPng
        const mapShopsHydroHopperIconPng = this.add.image(333, 751, "map", "cat2_4");
        mapShopsHydroHopperIconPng.visible = false;

        // mapShopsClothesIconPng
        const mapShopsClothesIconPng = this.add.image(668, 580, "map", "cat2_1");
        mapShopsClothesIconPng.visible = false;

        // mapShopsMusicIconPng
        const mapShopsMusicIconPng = this.add.image(169, 623, "map", "cat2_5");
        mapShopsMusicIconPng.visible = false;

        // mapShopsSnowAndSportsIconPng
        const mapShopsSnowAndSportsIconPng = this.add.image(695, 417, "map", "cat2_9");
        mapShopsSnowAndSportsIconPng.visible = false;

        // mapShopsCostumeTrunkIconPng
        const mapShopsCostumeTrunkIconPng = this.add.image(1070, 572, "map", "cat2_2");
        mapShopsCostumeTrunkIconPng.visible = false;

        // mapShopsPetIconPng
        const mapShopsPetIconPng = this.add.image(924, 568, "map", "cat2_3");
        mapShopsPetIconPng.visible = false;

        // mapShopsWaveBoardsIconPng
        const mapShopsWaveBoardsIconPng = this.add.image(1356, 653, "map", "cat2_10");
        mapShopsWaveBoardsIconPng.visible = false;

        // mapPetsPuffleWildIconPng
        const mapPetsPuffleWildIconPng = this.add.image(522.5, 354, "map", "cat3_16");
        mapPetsPuffleWildIconPng.visible = false;

        // mapPetsJetPackGameIconPng
        const mapPetsJetPackGameIconPng = this.add.image(154, 534.5, "map", "cat3_1");
        mapPetsJetPackGameIconPng.visible = false;

        // mapPetsArcadeIconPng
        const mapPetsArcadeIconPng = this.add.image(576, 491, "map", "cat3_3");
        mapPetsArcadeIconPng.visible = false;

        // mapPetsCartSurferIconPng
        const mapPetsCartSurferIconPng = this.add.image(1216.5, 381.5, "map", "cat3_12");
        mapPetsCartSurferIconPng.visible = false;

        // mapPetsCatchingWavesIconPng
        const mapPetsCatchingWavesIconPng = this.add.image(1346.5, 624, "map", "cat3_13");
        mapPetsCatchingWavesIconPng.visible = false;

        // mapPetsDanceIconPng
        const mapPetsDanceIconPng = this.add.image(653, 608, "map", "cat3_4");
        mapPetsDanceIconPng.visible = false;

        // mapPetsPuffleCareIconPng
        const mapPetsPuffleCareIconPng = this.add.image(644, 742, "map", "cat3_5");
        mapPetsPuffleCareIconPng.visible = false;

        // mapPetsPuffleLaunchIconPng
        const mapPetsPuffleLaunchIconPng = this.add.image(801, 576, "map", "cat3_6");
        mapPetsPuffleLaunchIconPng.visible = false;

        // mapPetsPuffleRoundupIconPng
        const mapPetsPuffleRoundupIconPng = this.add.image(842.5, 443, "map", "cat3_7");
        mapPetsPuffleRoundupIconPng.visible = false;

        // mapPetsPuffleRescueIconPng
        const mapPetsPuffleRescueIconPng = this.add.image(1061.5, 419, "map", "cat3_11");
        mapPetsPuffleRescueIconPng.visible = false;

        // mapPetsRainbowQuestIconPng
        const mapPetsRainbowQuestIconPng = this.add.image(1065, 551, "map", "cat3_15");
        mapPetsRainbowQuestIconPng.visible = false;

        // mapPetsPetFurnitureIconPng
        const mapPetsPetFurnitureIconPng = this.add.image(1023, 669, "map", "cat3_10");
        mapPetsPetFurnitureIconPng.visible = false;

        // mapPetsPufflescapeIconPng
        const mapPetsPufflescapeIconPng = this.add.image(888, 677, "map", "cat3_8");
        mapPetsPufflescapeIconPng.visible = false;

        // mapPetsAquaGrabberIconPng
        const mapPetsAquaGrabberIconPng = this.add.image(1360, 389, "map", "cat3_14");
        mapPetsAquaGrabberIconPng.visible = false;

        // mapPetsPuffleAdoptIcon0001Png
        const mapPetsPuffleAdoptIcon0001Png = this.add.image(932, 552, "map", "cat3_9");
        mapPetsPuffleAdoptIcon0001Png.visible = false;


        // mapPetsShowGamesButtonPng
        const mapPetsShowGamesButtonPng = this.add.image(866.5, 134.5, "map", "gamesBtn");
        mapPetsShowGamesButtonPng.visible = false;

        // mapPetsShowGamesButtonClickedPng
        const mapPetsShowGamesButtonClickedPng = this.add.image(866.5, 134.5, "map", "gamesBtnDown");
        mapPetsShowGamesButtonClickedPng.visible = false;

        // mapPetsShowGamesButtonHoverPng
        const mapPetsShowGamesButtonHoverPng = this.add.image(866.5, 134.5, "map", "gamesBtnOver");
        mapPetsShowGamesButtonHoverPng.visible = false;

        // mapDojoLocationHighlighted0001Png
        const mapDojoLocationHighlighted0001Png = this.add.image(924.5, 273, "map", "cat4_9");
        mapDojoLocationHighlighted0001Png.visible = false;

        // mapShopsCardJistuIconPng
        const mapShopsCardJistuIconPng = this.add.image(910, 286, "map", "cat2_11");
        mapShopsCardJistuIconPng.visible = false;

        // mapGamesCardJistuIconPng
        const mapGamesCardJistuIconPng = this.add.image(912.5, 236, "map", "cat1_16");
        mapGamesCardJistuIconPng.visible = false;

        // mapTownLocationNormalHovered
        const mapTownLocationNormalHovered = this.add.image(569.5, 572.5, "map", "room1Hover");
        mapTownLocationNormalHovered.visible = false;

        // mapSnowFortsLocationNormalHovered
        const mapSnowFortsLocationNormalHovered = this.add.image(779.5, 519, "map", "room4Hover");
        mapSnowFortsLocationNormalHovered.visible = false;

        // mapDocksLocationoNormalHovered
        const mapDocksLocationoNormalHovered = this.add.image(292.5, 791, "map", "room3Hover");
        mapDocksLocationoNormalHovered.visible = false;

        // mapLightHouseLocationNormalHovered
        const mapLightHouseLocationNormalHovered = this.add.image(68.5, 599.5, "map", "room5Hover");
        mapLightHouseLocationNormalHovered.visible = false;

        // mapSkiLodgeLocationNormalHover
        const mapSkiLodgeLocationNormalHover = this.add.image(444, 466.5, "map", "room6Hover");
        mapSkiLodgeLocationNormalHover.visible = false;

        // mapPuffleWildLocationNormalHovered
        const mapPuffleWildLocationNormalHovered = this.add.image(520, 382, "map", "room18Hover");
        mapPuffleWildLocationNormalHovered.visible = false;

        // mapPuffleParkLocationNormalHovered
        const mapPuffleParkLocationNormalHovered = this.add.image(921.5, 473, "map", "room16Hover");
        mapPuffleParkLocationNormalHovered.visible = false;

        // mapPlazaLocationNormalHovered
        const mapPlazaLocationNormalHovered = this.add.image(988, 577, "map", "room2Hover");
        mapPlazaLocationNormalHovered.visible = false;

        // mapForestLocationNormalHovered
        const mapForestLocationNormalHovered = this.add.image(1184, 631.5, "map", "room11Hover");
        mapForestLocationNormalHovered.visible = false;

        // mapCoveLocationNormalHovered
        const mapCoveLocationNormalHovered = this.add.image(1417.5, 649.5, "map", "room12Hover");
        mapCoveLocationNormalHovered.visible = false;

        // mapSkateParkLocationNormalHovered
        const mapSkateParkLocationNormalHovered = this.add.image(1378, 487.5, "map", "room17Hover");
        mapSkateParkLocationNormalHovered.visible = false;

        // mapIceBergLocationNormalHovered
        const mapIceBergLocationNormalHovered = this.add.image(1434, 417, "map", "room13Hover");
        mapIceBergLocationNormalHovered.visible = false;

        // mapAllIgloosLocationNormalHovered
        const mapAllIgloosLocationNormalHovered = this.add.image(590, 718.5, "map", "room14Hover");
        mapAllIgloosLocationNormalHovered.visible = false;

        // mapOwnIglooLocationNormalHovered
        const mapOwnIglooLocationNormalHovered = this.add.image(733.5, 659, "map", "room15Hover");
        mapOwnIglooLocationNormalHovered.visible = false;

        // mapDojoLocationNormalHovered
        const mapDojoLocationNormalHovered = this.add.image(925.5, 273, "map", "room9Hover");
        mapDojoLocationNormalHovered.visible = false;

        this.map_places_button_text = this.add.text(81.6, 162.5, "Places", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#666666"
        });

        this.map_games_button_text = this.add.text(217.4, 162.5, "Games", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#666666"
        });

        this.map_shops_button_text = this.add.text(348.7, 162.5, "Shops", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#666666"
        });

        this.map_pets_button_text = this.add.text(480.8, 162.5, "Pets", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#666666"
        });

        this.map_pets_favorite_game_play_text = this.add.text(866.9, 29.6, "Walk your puffle to its\nfavorite game to play it.", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#333333",
            align: "center",
            lineSpacing: -2, 
            padding: { top: 1 }  
        });

        this.map_pets_show_games_text = this.add.text(866.5, 134.5, "Show Games", {
            fontFamily: "cpBurbankSmallBold",
            fontSize: "20px",
            fontStyle: "normal",
            color: "#00475b",
            align: "center",
            lineSpacing: -2, 
            padding: { top: 1 },
        });

        this.map_places_button_text.setOrigin(0.5, 0.5);
        this.map_games_button_text.setOrigin(0.5, 0.5);
        this.map_shops_button_text.setOrigin(0.5, 0.5);
        this.map_pets_button_text.setOrigin(0.5, 0.5);
        this.map_pets_favorite_game_play_text.setOrigin(0.5, 0);
        this.map_pets_show_games_text.setOrigin(0.5, 0.5);

        this.map_pets_favorite_game_play_text.visible = false;
        this.map_pets_show_games_text.visible = false

        // Setting instances starts here
        this.map_own_igloo_location_highlighted0001_png = mapOwnIglooLocationHighlighted0001Png;
        this.map_all_igloos_location_highlighted0001_png = mapAllIgloosLocationHighlighted0001Png;
        this.map_docks_locationo_highlighted0001_png = mapDocksLocationoHighlighted0001Png;
        this.map_dojo_location_highlighted0001_png = mapDojoLocationHighlighted0001Png;
        this.map_cove_location_highlighted_png = mapCoveLocationHighlightedPng;
        this.map_forest_location_highlighted0001_png = mapForestLocationHighlighted0001Png;
        this.map_skate_park_location_highlighted0001_png = mapSkateParkLocationHighlighted0001Png;
        this.map_plaza_location_highlighted0001_png = mapPlazaLocationHighlighted0001Png;
        this.map_puffle_park_location_highlighted0001_png = mapPuffleParkLocationHighlighted0001Png;
        this.map_snow_forts_location_highlighted0001_png = mapSnowFortsLocationHighlighted0001Png;
        this.map_mine_location_highlighted0001_png = mapMineLocationHighlighted0001Png;
        this.map_ski_hill_location_highlighted0001_png = mapSkiHillLocationHighlighted0001Png;
        this.map_soccer_stadium_location_highlighted0001_png = mapSoccerStadiumLocationHighlighted0001Png;
        this.map_town_location_highlighted0001_png = mapTownLocationHighlighted0001Png;
        this.map_ski_lodge_location_highlighted0001_png = mapSkiLodgeLocationHighlighted0001Png;
        this.map_puffle_wild_location_highlighted0001_png = mapPuffleWildLocationHighlighted0001Png;
        this.map_light_house_location_highlighted0001_png = mapLightHouseLocationHighlighted0001Png;
        this.map_ice_berg_location_highlighted0001_png = mapIceBergLocationHighlighted0001Png;
        this.map_games_sled_racing_icon0001_png = mapGamesSledRacingIcon0001Png;
        this.map_games_ice_fishing_icon_png = mapGamesIceFishingIconPng;
        this.map_games_jet_pack_icon = mapGamesJetPackIcon;
        this.map_games_hydro_hopper_icon_png = mapGamesHydroHopperIconPng;
        this.map_games_smoothie_smash_icon_png = mapGamesSmoothieSmashIconPng;
        this.map_games_bean_counter_icon0001_png = mapGamesBeanCounterIcon0001Png;
        this.map_games_astro_barrier_icon0001_png = mapGamesAstroBarrierIcon0001Png;
        this.map_games_sound_studio_icon_png = mapGamesSoundStudioIconPng;
        this.map_games_dance_contest_icon0001_png = mapGamesDanceContestIcon0001Png;
        this.map_games_puffle_launch_icon_png = mapGamesPuffleLaunchIconPng;
        this.map_games_pufflescape_icon_png = mapGamesPufflescapeIconPng;
        this.map_games_pizzatron_3000_icon_png = mapGamesPizzatron3000IconPng;
        this.map_games_cart_surfer_icon_png = mapGamesCartSurferIconPng;
        this.map_games_puffle_rescue_icon_png = mapGamesPuffleRescueIconPng;
        this.map_games_card_jistu_icon_png = mapGamesCardJistuIconPng;
        this.map_games_puffle_roundup_icon_png = mapGamesPuffleRoundupIconPng;
        this.map_games_aqua_grabber_icon_png = mapGamesAquaGrabberIconPng;
        this.map_games_wave_game_icon_png = mapGamesWaveGameIconPng;
        this.map_shops_sled_icon_png = mapShopsSledIconPng;
        this.map_shops_fishing_rods_icons_png = mapShopsFishingRodsIconsPng;
        this.map_shops_hydro_hopper_icon_png = mapShopsHydroHopperIconPng;
        this.map_shops_card_jistu_icon_png = mapShopsCardJistuIconPng;
        this.map_shops_clothes_icon_png = mapShopsClothesIconPng;
        this.map_shops_music_icon_png = mapShopsMusicIconPng;
        this.map_shops_snow_and_sports_icon_png = mapShopsSnowAndSportsIconPng;
        this.map_shops_costume_trunk_icon_png = mapShopsCostumeTrunkIconPng;
        this.map_shops_pet_icon_png = mapShopsPetIconPng;
        this.map_shops_wave_boards_icon_png = mapShopsWaveBoardsIconPng;
        this.map_pets_puffle_wild_icon_png = mapPetsPuffleWildIconPng;
        this.map_pets_jet_pack_game_icon_png = mapPetsJetPackGameIconPng;
        this.map_pets_arcade_icon_png = mapPetsArcadeIconPng;
        this.map_pets_cart_surfer_icon_png = mapPetsCartSurferIconPng;
        this.map_pets_catching_waves_icon_png = mapPetsCatchingWavesIconPng;
        this.map_pets_dance_icon_png = mapPetsDanceIconPng;
        this.map_pets_puffle_care_icon_png = mapPetsPuffleCareIconPng;
        this.map_pets_puffle_launch_icon_png = mapPetsPuffleLaunchIconPng;
        this.map_pets_puffle_roundup_icon_png = mapPetsPuffleRoundupIconPng;
        this.map_pets_puffle_rescue_icon_png = mapPetsPuffleRescueIconPng;
        this.map_pets_rainbow_quest_icon_png = mapPetsRainbowQuestIconPng;
        this.map_pets_pet_furniture_icon_png = mapPetsPetFurnitureIconPng;
        this.map_pets_pufflescape_icon_png = mapPetsPufflescapeIconPng;
        this.map_pets_aqua_grabber_icon_png = mapPetsAquaGrabberIconPng;
        this.map_pets_puffle_adopt_icon0001_png = mapPetsPuffleAdoptIcon0001Png;
        // Setting instances ends here

        // Other stuff starts here
        this.rooms.push(mapSoccerStadiumLocationPng);
        this.rooms.push(mapOwnIglooLocationPng);
        this.rooms.push(mapIceBergLocationPng);
        this.rooms.push(mapAllIgloosLocationPng);
        this.rooms.push(mapDocksLocationoPng);
        this.rooms.push(mapCoveLocationPng);
        this.rooms.push(mapForestLocationPng);
        this.rooms.push(mapSkateParkLocationPng);
        this.rooms.push(mapPlazaLocationPng);
        this.rooms.push(mapPuffleParkLocationPng);
        this.rooms.push(mapSnowFortsLocationPng);
        this.rooms.push(mapSoccerStadiumLocationNormalHovered);
        this.rooms.push(mapMineLocationPng);
        this.rooms.push(mapMineLocationNormalHovered);
        this.rooms.push(mapSkiHillLocationPng);
        this.rooms.push(mapLightHouseLocationPng);
        this.rooms.push(mapPuffleWildLocationPng1);
        this.rooms.push(mapTownLocationPng);
        this.rooms.push(mapSkiHillLocationNormalHovered);
        this.rooms.push(mapSkiLodgeLocationPng);
        this.rooms.push(mapDojoLocationPng);
        this.rooms.push(mapTownLocationNormalHovered);
        this.rooms.push(mapSnowFortsLocationNormalHovered);
        this.rooms.push(mapDocksLocationoNormalHovered);
        this.rooms.push(mapLightHouseLocationNormalHovered);
        this.rooms.push(mapSkiLodgeLocationNormalHover);
        this.rooms.push(mapPuffleWildLocationNormalHovered);
        this.rooms.push(mapPuffleParkLocationNormalHovered);
        this.rooms.push(mapPlazaLocationNormalHovered);
        this.rooms.push(mapForestLocationNormalHovered);
        this.rooms.push(mapCoveLocationNormalHovered);
        this.rooms.push(mapSkateParkLocationNormalHovered);
        this.rooms.push(mapIceBergLocationNormalHovered);
        this.rooms.push(mapAllIgloosLocationNormalHovered);
        this.rooms.push(mapOwnIglooLocationNormalHovered);
        this.rooms.push(mapDojoLocationNormalHovered);

        this.places.push(this.map_own_igloo_location_highlighted0001_png);
        this.places.push(this.map_all_igloos_location_highlighted0001_png);
        this.places.push(this.map_docks_locationo_highlighted0001_png);
        this.places.push(this.map_dojo_location_highlighted0001_png);
        this.places.push(this.map_cove_location_highlighted_png);
        this.places.push(this.map_forest_location_highlighted0001_png);
        this.places.push(this.map_skate_park_location_highlighted0001_png);
        this.places.push(this.map_plaza_location_highlighted0001_png);
        this.places.push(this.map_puffle_park_location_highlighted0001_png);
        this.places.push(this.map_snow_forts_location_highlighted0001_png);
        this.places.push(this.map_mine_location_highlighted0001_png);
        this.places.push(this.map_ski_hill_location_highlighted0001_png);
        this.places.push(this.map_soccer_stadium_location_highlighted0001_png);
        this.places.push(this.map_town_location_highlighted0001_png);
        this.places.push(this.map_ski_lodge_location_highlighted0001_png);
        this.places.push(this.map_puffle_wild_location_highlighted0001_png);
        this.places.push(this.map_light_house_location_highlighted0001_png);
        this.places.push(this.map_ice_berg_location_highlighted0001_png);
        this.places.push(mapIconPlaces0004Png);

        this.games.push(this.map_games_sled_racing_icon0001_png);
        this.games.push(this.map_games_ice_fishing_icon_png);
        this.games.push(this.map_games_jet_pack_icon);
        this.games.push(this.map_games_hydro_hopper_icon_png);
        this.games.push(this.map_games_smoothie_smash_icon_png);
        this.games.push(this.map_games_bean_counter_icon0001_png);
        this.games.push(this.map_games_astro_barrier_icon0001_png);
        this.games.push(this.map_games_sound_studio_icon_png);
        this.games.push(this.map_games_dance_contest_icon0001_png);
        this.games.push(this.map_games_puffle_launch_icon_png);
        this.games.push(this.map_games_pufflescape_icon_png);
        this.games.push(this.map_games_pizzatron_3000_icon_png);
        this.games.push(this.map_games_cart_surfer_icon_png);
        this.games.push(this.map_games_puffle_rescue_icon_png);
        this.games.push(this.map_games_card_jistu_icon_png);
        this.games.push(this.map_games_puffle_roundup_icon_png);
        this.games.push(this.map_games_aqua_grabber_icon_png);
        this.games.push(this.map_games_wave_game_icon_png);
        this.games.push(mapIconGames0004Png);

        this.shops.push(this.map_shops_sled_icon_png);
        this.shops.push(this.map_shops_fishing_rods_icons_png);
        this.shops.push(this.map_shops_hydro_hopper_icon_png);
        this.shops.push(this.map_shops_card_jistu_icon_png);
        this.shops.push(this.map_shops_clothes_icon_png);
        this.shops.push(this.map_shops_music_icon_png);
        this.shops.push(this.map_shops_snow_and_sports_icon_png);
        this.shops.push(this.map_shops_costume_trunk_icon_png);
        this.shops.push(this.map_shops_pet_icon_png);
        this.shops.push(this.map_shops_wave_boards_icon_png);
        this.shops.push(mapShopsIcon0004Png);

        this.pets.push(this.map_pets_puffle_wild_icon_png);
        this.pets.push(this.map_pets_arcade_icon_png);
        this.pets.push(this.map_pets_puffle_care_icon_png);
        this.pets.push(this.map_pets_puffle_launch_icon_png);
        this.pets.push(this.map_pets_puffle_roundup_icon_png);
        this.pets.push(this.map_pets_puffle_rescue_icon_png);
        this.pets.push(this.map_pets_pet_furniture_icon_png);
        this.pets.push(this.map_pets_rainbow_quest_icon_png);
        this.pets.push(this.map_pets_pufflescape_icon_png);
        this.pets.push(this.map_pets_puffle_adopt_icon0001_png);
        this.pets.push(mapPetsIcon0004Png);
        this.pets.push(mapPetsShowGamesButtonPng);
        this.pets.push(mapPetExtraBackgroundPng);
        this.pets.push(this.map_pets_favorite_game_play_text);
        this.pets.push(this.map_pets_show_games_text);

        this.petGames.push(this.map_pets_jet_pack_game_icon_png);
        this.petGames.push(this.map_pets_dance_icon_png);
        this.petGames.push(this.map_pets_cart_surfer_icon_png);
        this.petGames.push(this.map_pets_catching_waves_icon_png);
        this.petGames.push(this.map_games_aqua_grabber_icon_png);
        this.petGames.push(this.map_pets_aqua_grabber_icon_png);
        // Other stuff ends here

        // Setting all interactives sprites starts here
        mapTownLocationPng.setInteractive({ useHandCursor: true });
        mapSnowFortsLocationPng.setInteractive({ useHandCursor: true });
        mapAllIgloosLocationPng.setInteractive({ useHandCursor: true });
        mapOwnIglooLocationPng.setInteractive({ useHandCursor: true });
        mapDocksLocationoPng.setInteractive({ useHandCursor: true });
        mapLightHouseLocationPng.setInteractive({ useHandCursor: true });
        mapSkiHillLocationPng.setInteractive({ useHandCursor: true });
        mapSkiLodgeLocationPng.setInteractive({ useHandCursor: true });
        mapPuffleWildLocationPng1.setInteractive({ useHandCursor: true });
        mapSoccerStadiumLocationPng.setInteractive({ useHandCursor: true });
        mapPuffleParkLocationPng.setInteractive({ useHandCursor: true });
        mapPlazaLocationPng.setInteractive({ useHandCursor: true });
        mapDojoLocationPng.setInteractive({ useHandCursor: true });
        mapForestLocationPng.setInteractive({ useHandCursor: true });
        mapCoveLocationPng.setInteractive({ useHandCursor: true });
        mapMineLocationPng.setInteractive({ useHandCursor: true });
        mapSkateParkLocationPng.setInteractive({ useHandCursor: true });
        mapIceBergLocationPng.setInteractive({ useHandCursor: true });
        mapDojoLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapOwnIglooLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapAllIgloosLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapIceBergLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapSkateParkLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapCoveLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapForestLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapPlazaLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapPuffleParkLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapPuffleWildLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapSkiLodgeLocationNormalHover.setInteractive({ useHandCursor: true });
        mapLightHouseLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapDocksLocationoNormalHovered.setInteractive({ useHandCursor: true });
        mapSnowFortsLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapTownLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapSkiHillLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapSoccerStadiumLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapMineLocationNormalHovered.setInteractive({ useHandCursor: true });
        mapIconPlaces0001Png.setInteractive({ useHandCursor: true });
        mapIconPlaces0002Png.setInteractive({ useHandCursor: true });
        mapIconPlaces0004Png.setInteractive({ useHandCursor: true });
        mapIconGames.setInteractive({ useHandCursor: true });
        mapIconGames0002Png.setInteractive({ useHandCursor: true });
        mapIconShops.setInteractive({ useHandCursor: true });
        mapShopsIcon0002Png.setInteractive({ useHandCursor: true });
        mapIconPets.setInteractive({ useHandCursor: true });
        mapPetsIcon0002Png.setInteractive({ useHandCursor: true });
        mapOwnIglooLocationPng.setInteractive({ useHandCursor: true });
        this.map_own_igloo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        mapAllIgloosLocationPng.setInteractive({ useHandCursor: true });
        mapDocksLocationoPng.setInteractive({ useHandCursor: true });
        this.map_all_igloos_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_docks_locationo_highlighted0001_png.setInteractive({ useHandCursor: true });
        mapCoveLocationPng.setInteractive({ useHandCursor: true });
        this.map_cove_location_highlighted_png.setInteractive({ useHandCursor: true });
        mapIceBergLocationPng.setInteractive({ useHandCursor: true });
        mapDojoLocationPng.setInteractive({ useHandCursor: true });
        this.map_dojo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        mapForestLocationPng.setInteractive({ useHandCursor: true });
        this.map_forest_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        mapExitButton0001Png.setInteractive({ useHandCursor: true });
        mapExitButton0002Png.setInteractive({ useHandCursor: true });
        this.map_light_house_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_ice_berg_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_puffle_wild_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_ski_lodge_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_town_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_soccer_stadium_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_ski_hill_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_mine_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_snow_forts_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_puffle_park_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_plaza_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_skate_park_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_forest_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_cove_location_highlighted_png.setInteractive({ useHandCursor: true });
        this.map_dojo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_docks_locationo_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_all_igloos_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_own_igloo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_games_sled_racing_icon0001_png.setInteractive({ useHandCursor: true });
        this.map_games_ice_fishing_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_jet_pack_icon.setInteractive({ useHandCursor: true });
        this.map_games_hydro_hopper_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_smoothie_smash_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_bean_counter_icon0001_png.setInteractive({ useHandCursor: true });
        this.map_games_astro_barrier_icon0001_png.setInteractive({ useHandCursor: true });
        this.map_games_dance_contest_icon0001_png.setInteractive({ useHandCursor: true });
        this.map_games_sound_studio_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_puffle_launch_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_pufflescape_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_pizzatron_3000_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_cart_surfer_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_puffle_rescue_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_card_jistu_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_puffle_roundup_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_aqua_grabber_icon_png.setInteractive({ useHandCursor: true });
        this.map_games_wave_game_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_sled_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_fishing_rods_icons_png.setInteractive({ useHandCursor: true });
        this.map_shops_hydro_hopper_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_card_jistu_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_clothes_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_music_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_snow_and_sports_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_costume_trunk_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_pet_icon_png.setInteractive({ useHandCursor: true });
        this.map_shops_wave_boards_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_wild_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_jet_pack_game_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_arcade_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_cart_surfer_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_catching_waves_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_dance_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_care_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_launch_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_roundup_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_rescue_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_rainbow_quest_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_pet_furniture_icon_png.setInteractive({ useHandCursor: true });
        this.map_pets_pufflescape_icon_png.setInteractive({ useHandCursor: true });
        mapShopsIcon0004Png.setInteractive({ useHandCursor: true });
        mapIconGames0004Png.setInteractive({ useHandCursor: true });
        mapPetsIcon0004Png.setInteractive({ useHandCursor: true });
        mapPetsShowGamesButtonPng.setInteractive({ useHandCursor: true });
        mapPetsShowGamesButtonHoverPng.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_adopt_icon0001_png.setInteractive({ useHandCursor: true });
        mapPetsShowGamesButtonClickedPng.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        // Town
        mapTownLocationPng.on("pointerover", () => {
            mapTownLocationPng.visible = false;
            mapTownLocationNormalHovered.visible = true;
        });

        mapTownLocationNormalHovered.on("pointerout", () => {
            mapTownLocationPng.visible = true;
            mapTownLocationNormalHovered.visible = false;
        });

        mapTownLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Snow Forts
        mapSnowFortsLocationPng.on("pointerover", () => {
            mapSnowFortsLocationPng.visible = false;
            mapSnowFortsLocationNormalHovered.visible = true;
        });

        mapSnowFortsLocationNormalHovered.on("pointerout", () => {
            mapSnowFortsLocationPng.visible = true;
            mapSnowFortsLocationNormalHovered.visible = false;
        });

        mapSnowFortsLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SNOW_FORTS);
        });

        // All Igloos
        mapAllIgloosLocationPng.on("pointerover", () => {
            mapAllIgloosLocationPng.visible = false;
            mapAllIgloosLocationNormalHovered.visible = true;
        });

        mapAllIgloosLocationNormalHovered.on("pointerout", () => {
            mapAllIgloosLocationPng.visible = true;
            mapAllIgloosLocationNormalHovered.visible = false;
        });

        mapAllIgloosLocationNormalHovered.on("pointerdown", () => {
            // sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Own Igloo
        mapOwnIglooLocationPng.on("pointerover", () => {
            mapOwnIglooLocationPng.visible = false;
            mapOwnIglooLocationNormalHovered.visible = true;
        });

        mapOwnIglooLocationNormalHovered.on("pointerout", () => {
            mapOwnIglooLocationPng.visible = true;
            mapOwnIglooLocationNormalHovered.visible = false;
        });

        mapOwnIglooLocationNormalHovered.on("pointerdown", () => {
            // sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Docks
        mapDocksLocationoPng.on("pointerover", () => {
            mapDocksLocationoPng.visible = false;
            mapDocksLocationoNormalHovered.visible = true;
        });

        mapDocksLocationoNormalHovered.on("pointerout", () => {
            mapDocksLocationoPng.visible = true;
            mapDocksLocationoNormalHovered.visible = false;
        });

        mapDocksLocationoNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_DOCKS);
        });

        // Light House
        mapLightHouseLocationPng.on("pointerover", () => {
            mapLightHouseLocationPng.visible = false;
            mapLightHouseLocationNormalHovered.visible = true;
        });

        mapLightHouseLocationNormalHovered.on("pointerout", () => {
            mapLightHouseLocationPng.visible = true;
            mapLightHouseLocationNormalHovered.visible = false;
        });

        mapLightHouseLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_BEACH);
        });

        // Ski Hill
        mapSkiHillLocationPng.on("pointerover", () => {
            mapSkiHillLocationPng.visible = false;
            mapSkiHillLocationNormalHovered.visible = true;
        });

        mapSkiHillLocationNormalHovered.on("pointerout", () => {
            mapSkiHillLocationPng.visible = true;
            mapSkiHillLocationNormalHovered.visible = false;
        });

        mapSkiHillLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKI_HILL);
        });

        // Ski Lodge
        mapSkiLodgeLocationPng.on("pointerover", () => {
            mapSkiLodgeLocationPng.visible = false;
            mapSkiLodgeLocationNormalHover.visible = true;
        });

        mapSkiLodgeLocationNormalHover.on("pointerout", () => {
            mapSkiLodgeLocationPng.visible = true;
            mapSkiLodgeLocationNormalHover.visible = false;
        });

        mapSkiLodgeLocationNormalHover.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKI_VILLAGE);
        });

        // Puffle Wild
        mapPuffleWildLocationPng1.on("pointerover", () => {
            mapPuffleWildLocationPng1.visible = false;
            mapPuffleWildLocationNormalHovered.visible = true;
        });

        mapPuffleWildLocationNormalHovered.on("pointerout", () => {
            mapPuffleWildLocationPng1.visible = true;
            mapPuffleWildLocationNormalHovered.visible = false;
        });

        mapPuffleWildLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PUFFLE_WILD);
        });

        // Soccer Stadium
        mapSoccerStadiumLocationPng.on("pointerover", () => {
            mapSoccerStadiumLocationPng.visible = false;
            mapSoccerStadiumLocationNormalHovered.visible = true;
        });

        mapSoccerStadiumLocationNormalHovered.on("pointerout", () => {
            mapSoccerStadiumLocationPng.visible = true;
            mapSoccerStadiumLocationNormalHovered.visible = false;
        });

        mapSoccerStadiumLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_ICE_RINK);
        });

        // Puffle Park
        mapPuffleParkLocationPng.on("pointerover", () => {
            mapPuffleParkLocationPng.visible = false;
            mapPuffleParkLocationNormalHovered.visible = true;
        });

        mapPuffleParkLocationNormalHovered.on("pointerout", () => {
            mapPuffleParkLocationPng.visible = true;
            mapPuffleParkLocationNormalHovered.visible = false;
        });

        mapPuffleParkLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PUFFLE_PARK);
        });

        // Plaza
        mapPlazaLocationPng.on("pointerover", () => {
            mapPlazaLocationPng.visible = false;
            mapPlazaLocationNormalHovered.visible = true;
        });

        mapPlazaLocationNormalHovered.on("pointerout", () => {
            mapPlazaLocationPng.visible = true;
            mapPlazaLocationNormalHovered.visible = false;
        });

        mapPlazaLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PLAZA);
        });

        // Dojo
        mapDojoLocationPng.on("pointerover", () => {
            mapDojoLocationPng.visible = false;
            mapDojoLocationNormalHovered.visible = true;
        });

        mapDojoLocationNormalHovered.on("pointerout", () => {
            mapDojoLocationPng.visible = true;
            mapDojoLocationNormalHovered.visible = false;
        });

        mapDojoLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_DOJO_COURTYARD);
        });

        // Forest
        mapForestLocationPng.on("pointerover", () => {
            mapForestLocationPng.visible = false;
            mapForestLocationNormalHovered.visible = true;
        });

        mapForestLocationNormalHovered.on("pointerout", () => {
            mapForestLocationPng.visible = true;
            mapForestLocationNormalHovered.visible = false;
        });

        mapForestLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_FOREST);
        });

        // Cove
        mapCoveLocationPng.on("pointerover", () => {
            mapCoveLocationPng.visible = false;
            mapCoveLocationNormalHovered.visible = true;
        });

        mapCoveLocationNormalHovered.on("pointerout", () => {
            mapCoveLocationPng.visible = true;
            mapCoveLocationNormalHovered.visible = false;
        });

        mapCoveLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_COVE);
        });

        // Mine
        mapMineLocationPng.on("pointerover", () => {
            mapMineLocationPng.visible = false;
            mapMineLocationNormalHovered.visible = true;
        });

        mapMineLocationNormalHovered.on("pointerout", () => {
            mapMineLocationPng.visible = true;
            mapMineLocationNormalHovered.visible = false;
        });

        mapMineLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_MINE_SHACK);
        });

        // Skate Park
        mapSkateParkLocationPng.on("pointerover", () => {
            mapSkateParkLocationPng.visible = false;
            mapSkateParkLocationNormalHovered.visible = true;
        });

        mapSkateParkLocationNormalHovered.on("pointerout", () => {
            mapSkateParkLocationPng.visible = true;
            mapSkateParkLocationNormalHovered.visible = false;
        });

        mapSkateParkLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKATE_PARK);
        });

        // Ice Berg
        mapIceBergLocationPng.on("pointerover", () => {
            mapIceBergLocationPng.visible = false;
            mapIceBergLocationNormalHovered.visible = true;
        });

        mapIceBergLocationNormalHovered.on("pointerout", () => {
            mapIceBergLocationPng.visible = true;
            mapIceBergLocationNormalHovered.visible = false;
        });

        mapIceBergLocationNormalHovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_ICE_BERG);
        });

        mapIconPlaces0001Png.on("pointerover", () => {
            mapIconPlaces0001Png.visible = false;
            mapIconPlaces0002Png.visible = true;
        });

        mapIconPlaces0002Png.on("pointerout", () => {
            mapIconPlaces0001Png.visible = true;
            mapIconPlaces0002Png.visible = false;
        });

        mapIconPlaces0002Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = true;
            mapIconPlaces0001Png.visible = false;
            mapIconPlaces0004Png.visible = true;

            switchMenu(this, this.places);
        });

        mapIconPlaces0004Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = false;
            mapIconPlaces0001Png.visible = true;
            mapIconPlaces0004Png.visible = false;
            
            exitMenu(this, this.places);
        });

        mapIconGames.on("pointerover", () => {
            mapIconGames.visible = false;
            mapIconGames0002Png.visible = true;
        });

        mapIconGames0002Png.on("pointerout", () => {
            mapIconGames.visible = true;
            mapIconGames0002Png.visible = false;
        });

        mapIconGames0002Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = true;
            mapIconGames.visible = false;
            mapIconGames0004Png.visible = true;

            switchMenu(this, this.games);
        });

        mapIconGames0004Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = false;
            mapIconGames.visible = true;
            mapIconGames0004Png.visible = false;

            exitMenu(this, this.games);
        }); 

        mapIconShops.on("pointerover", () => {
            mapIconShops.visible = false;
            mapShopsIcon0002Png.visible = true;
        });

        mapShopsIcon0002Png.on("pointerout", () => {
            mapIconShops.visible = true;
            mapShopsIcon0002Png.visible = false;
        });

        mapShopsIcon0002Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = true;
            mapShopsIcon0002Png.visible = false;
            mapShopsIcon0004Png.visible = true;

           switchMenu(this, this.shops);
        });

        mapShopsIcon0004Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = false;
            mapShopsIcon0002Png.visible = true;
            mapShopsIcon0004Png.visible = false;

            exitMenu(this, this.shops);
        });

        mapIconPets.on("pointerover", () => {
            mapIconPets.visible = false;
            mapPetsIcon0002Png.visible = true;
        });

        mapPetsIcon0002Png.on("pointerout", () => {
            mapIconPets.visible = true;
            mapPetsIcon0002Png.visible = false;
        });

        mapPetsIcon0002Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = true;
            mapPetsIcon0002Png.visible = false;
            mapPetsIcon0004Png.visible = true;

            switchMenu(this, this.pets);
        });

        mapPetsIcon0004Png.on("pointerdown", () => {
            mapSmallLightOverlayPng.visible = false;
            mapPetsIcon0002Png.visible = true;
            mapPetsIcon0004Png.visible = false;
            mapPetsShowGamesButtonPng.visible = false;
            mapPetExtraBackgroundPng.visible = false;

            exitMenu(this, this.pets);
        });

        mapExitButton0001Png.on("pointerover", () => {
            mapExitButton0001Png.visible = false;
            mapExitButton0002Png.visible = true;
        });

        mapExitButton0002Png.on("pointerout", () => {
            mapExitButton0001Png.visible = true;
            mapExitButton0002Png.visible = false;
        });

        mapExitButton0002Png.on("pointerdown", () => {
            this.sceneManager.stop(SCENE_MAP);
        });

        mapPetsShowGamesButtonPng.on("pointerover", () => {
            mapPetsShowGamesButtonPng.visible = false;
            mapPetsShowGamesButtonHoverPng.visible = true;
        });

        mapPetsShowGamesButtonHoverPng.on("pointerout", () => {
            mapPetsShowGamesButtonPng.visible = true;
            mapPetsShowGamesButtonHoverPng.visible = false;
        });

        mapPetsShowGamesButtonHoverPng.on("pointerdown", () => {
            mapPetsShowGamesButtonHoverPng.visible = false;
            mapPetsShowGamesButtonClickedPng.visible = true;

            togglePetGames(this);
        });

        mapPetsShowGamesButtonClickedPng.on("pointerup", () => {
            mapPetsShowGamesButtonHoverPng.visible = true;
            mapPetsShowGamesButtonClickedPng.visible = false;
        });
        // All interactive events end here

        addMapNavigation(this);
        addMapHints(this);
    }   
}