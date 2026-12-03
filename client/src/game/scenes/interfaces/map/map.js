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
        // map_main_background_png
        const map_main_background_png = this.add.image(760, 480.5, "map", "background");

        // map_soccer_stadium_location_png
        const map_soccer_stadium_location_png = this.add.image(656, 429.5, "map", this.stadium ? "room8" : "room8_rink");

        // map_own_igloo_location_png
        const map_own_igloo_location_png = this.add.image(732.5, 660, "map", "room15");

        // map_ice_berg_location_png
        const map_ice_berg_location_png = this.add.image(1434, 417, "map", "room13");

        // map_all_igloos_location_png
        const map_all_igloos_location_png = this.add.image(590.5, 718.5, "map", "room14");

        // map_docks_locationo_png
        const map_docks_locationo_png = this.add.image(293.5, 791, "map", "room3");

        // map_cove_location_png
        const map_cove_location_png = this.add.image(1418, 648.5, "map", "room12");

        // map_forest_location_png
        const map_forest_location_png = this.add.image(1182.5, 631, "map", "room11");

        // map_skate_park_location_png
        const map_skate_park_location_png = this.add.image(1378, 487.5, "map", "room17");

        // map_plaza_location_png
        const map_plaza_location_png = this.add.image(988, 577, "map", "room2");

        // map_puffle_park_location_png
        const map_puffle_park_location_png = this.add.image(921.5, 473.5, "map", "room16");

        // map_snow_forts_location_png
        const map_snow_forts_location_png = this.add.image(778.5, 520, "map", "room4");

        // map_soccer_stadium_location_normal_hovered
        const map_soccer_stadium_location_normal_hovered = this.add.image(656.5, 429, "map", this.stadium ? "room8Hover" : "room8_rinkHover");
        map_soccer_stadium_location_normal_hovered.visible = false;

        // map_mine_location_png
        const map_mine_location_png = this.add.image(1169, 462.5, "map", "room10");

        // map_mine_location_normal_hovered
        const map_mine_location_normal_hovered = this.add.image(1165.5, 462, "map", "room10Hover");
        map_mine_location_normal_hovered.visible = false;


        // map_ski_hill_location_png
        const map_ski_hill_location_png = this.add.image(326, 364, "map", "room7");

        // map_ski_hill_location_highlighted0001_png
        const map_ski_hill_location_highlighted0001_png = this.add.image(326, 364.5, "map", "cat4_7");
        map_ski_hill_location_highlighted0001_png.visible = false;

        // map_puffle_wild_location_png_1
        const map_puffle_wild_location_png_1 = this.add.image(521, 382, "map", "room18");

        // map_town_location_png
        const map_town_location_png = this.add.image(569.5, 573, "map", "room1");

        // map_ski_hill_location_normal_hovered
        const map_ski_hill_location_normal_hovered = this.add.image(326.5, 364.5, "map", "room7Hover");
        map_ski_hill_location_normal_hovered.visible = false;

        // map_ski_hill_trees
        const map_ski_hill_trees = this.add.image(56, 447, "map", "skihillTrees");
        map_ski_hill_trees.setOrigin(0, 0);

        // map_light_house_location_png
        const map_light_house_location_png = this.add.image(68, 600, "map", "room5");

        // map_ski_lodge_location_png
        const map_ski_lodge_location_png = this.add.image(445.5, 466.5, "map", "room6");

        // map_dojo_location_png
        const map_dojo_location_png = this.add.image(925, 273, "map", "room9");

        // map_small_light_overlay_png
        const map_small_light_overlay_png = this.add.rectangle(760, 480, 1520, 960, 0xffffff, 0.4);
        map_small_light_overlay_png.visible = false;

        // map_own_igloo_location_highlighted0001_png
        const map_own_igloo_location_highlighted0001_png = this.add.image(733.5, 659.5, "map", "cat4_15");
        map_own_igloo_location_highlighted0001_png.visible = false;

        // map_all_igloos_location_highlighted0001_png
        const map_all_igloos_location_highlighted0001_png = this.add.image(590, 718, "map", "cat4_14");
        map_all_igloos_location_highlighted0001_png.visible = false;

        // map_docks_locationo_highlighted0001_png
        const map_docks_locationo_highlighted0001_png = this.add.image(294.5, 790, "map", "cat4_3");
        map_docks_locationo_highlighted0001_png.visible = false;

        // map_cove_location_highlighted_png
        const map_cove_location_highlighted_png = this.add.image(1418, 648.5, "map", "cat4_12");
        map_cove_location_highlighted_png.visible = false;

        // map_forest_location_highlighted0001_png
        const map_forest_location_highlighted0001_png = this.add.image(1182.5, 631, "map", "cat4_11");
        map_forest_location_highlighted0001_png.visible = false;

        // map_pet_extra_background_png
        const map_pet_extra_background_png = this.add.image(787, 93, "map", "puffleNote");
        map_pet_extra_background_png.visible = false;

        // map_icons_background_png
        const map_icons_background_png = this.add.image(760, 480, "map", "legend");

        // map_icon_places0001_png
        const map_icon_places0001_png = this.add.image(85.5, 87, "map", "butt4");

        // map_icon_games
        const map_icon_games = this.add.image(219, 87, "map", "butt1");

        // map_icon_shops
        const map_icon_shops = this.add.image(350, 87, "map", "butt2");

        // map_icon_pets
        const map_icon_pets = this.add.image(482, 87, "map", "butt3");

        // map_icon_places0002_png
        const map_icon_places0002_png = this.add.image(85.5, 87, "map", "butt4Over");
        map_icon_places0002_png.visible = false;

        // map_icon_games0002_png
        const map_icon_games0002_png = this.add.image(219, 87, "map", "butt1Over");
        map_icon_games0002_png.visible = false;

        // map_shops_icon0002_png
        const map_shops_icon0002_png = this.add.image(350, 87, "map", "butt2Over");
        map_shops_icon0002_png.visible = false;

        // map_pets_icon0002_png
        const map_pets_icon0002_png = this.add.image(482, 87, "map", "butt3Over");
        map_pets_icon0002_png.visible = false;

        // map_skate_park_location_highlighted0001_png
        const map_skate_park_location_highlighted0001_png = this.add.image(1378, 487.5, "map", "cat4_17");
        map_skate_park_location_highlighted0001_png.visible = false;

        // map_plaza_location_highlighted0001_png
        const map_plaza_location_highlighted0001_png = this.add.image(988, 577.5, "map", "cat4_2");
        map_plaza_location_highlighted0001_png.visible = false;

        // map_puffle_park_location_highlighted0001_png
        const map_puffle_park_location_highlighted0001_png = this.add.image(922, 473, "map", "cat4_16");
        map_puffle_park_location_highlighted0001_png.visible = false;

        // map_snow_forts_location_highlighted0001_png
        const map_snow_forts_location_highlighted0001_png = this.add.image(779, 520, "map", "cat4_4");
        map_snow_forts_location_highlighted0001_png.visible = false;

        // map_mine_location_highlighted0001_png
        const map_mine_location_highlighted0001_png = this.add.image(1166.5, 466.5, "map", "cat4_10");
        map_mine_location_highlighted0001_png.visible = false;

        // map_soccer_stadium_location_highlighted0001_png
        const map_soccer_stadium_location_highlighted0001_png = this.add.image(656, 429.5, "map", this.stadium ? "cat4_8" : "cat4_8_rink");
        map_soccer_stadium_location_highlighted0001_png.visible = false;

        // map_exit_button0001_png
        const map_exit_button0001_png = this.add.image(1472, 42, "map", "close");

        // map_exit_button0002_png
        const map_exit_button0002_png = this.add.image(1472, 42, "map", "closeOver");
        map_exit_button0002_png.visible = false;

        // map_town_location_highlighted0001_png
        const map_town_location_highlighted0001_png = this.add.image(570, 573, "map", "cat4_1");
        map_town_location_highlighted0001_png.visible = false;

        // map_ski_lodge_location_highlighted0001_png
        const map_ski_lodge_location_highlighted0001_png = this.add.image(445, 466, "map", "cat4_6");
        map_ski_lodge_location_highlighted0001_png.visible = false;

        // map_puffle_wild_location_highlighted0001_png
        const map_puffle_wild_location_highlighted0001_png = this.add.image(520.5, 383, "map", "cat4_18");
        map_puffle_wild_location_highlighted0001_png.visible = false;

        // map_light_house_location_highlighted0001_png
        const map_light_house_location_highlighted0001_png = this.add.image(68, 599.5, "map", "cat4_5");
        map_light_house_location_highlighted0001_png.visible = false;

        // map_ice_berg_location_highlighted0001_png
        const map_ice_berg_location_highlighted0001_png = this.add.image(1434, 417, "map", "cat4_13");
        map_ice_berg_location_highlighted0001_png.visible = false;

        // map_icon_places0004_png
        const map_icon_places0004_png = this.add.image(85.5, 87, "map", "butt4Selected");
        map_icon_places0004_png.visible = false;

        // map_icon_games0004_png
        const map_icon_games0004_png = this.add.image(220.5, 89, "map", "butt1Selected");
        map_icon_games0004_png.visible = false;

        // map_pets_icon0004_png
        const map_pets_icon0004_png = this.add.image(482, 87, "map", "butt3Selected");
        map_pets_icon0004_png.visible = false;

        // map_shops_icon0004_png
        const map_shops_icon0004_png = this.add.image(350, 87, "map", "butt2Selected");
        map_shops_icon0004_png.visible = false;

        // map_games_sled_racing_icon0001_png
        const map_games_sled_racing_icon0001_png = this.add.image(296, 278, "map", "cat1_1");
        map_games_sled_racing_icon0001_png.visible = false;

        // map_games_ice_fishing_icon_png
        const map_games_ice_fishing_icon_png = this.add.image(359, 437, "map", "cat1_2");
        map_games_ice_fishing_icon_png.visible = false;

        // map_games_jet_pack_icon
        const map_games_jet_pack_icon = this.add.image(151, 535, "map", "cat1_3");
        map_games_jet_pack_icon.visible = false;

        // map_games_hydro_hopper_icon_png
        const map_games_hydro_hopper_icon_png = this.add.image(272.5, 769, "map", "cat1_4");
        map_games_hydro_hopper_icon_png.visible = false;

        // map_games_smoothie_smash_icon_png
        const map_games_smoothie_smash_icon_png = this.add.image(460, 694, "map", "cat1_18");
        map_games_smoothie_smash_icon_png.visible = false;

        // map_games_bean_counter_icon0001_png
        const map_games_bean_counter_icon0001_png = this.add.image(432, 564, "map", "cat1_5");
        map_games_bean_counter_icon0001_png.visible = false;

        // map_games_astro_barrier_icon0001_png
        const map_games_astro_barrier_icon0001_png = this.add.image(572, 470, "map", "cat1_6");
        map_games_astro_barrier_icon0001_png.visible = false;

        // map_games_sound_studio_icon_png
        const map_games_sound_studio_icon_png = this.add.image(580, 610, "map", "cat1_8");
        map_games_sound_studio_icon_png.visible = false;

        // map_games_dance_contest_icon0001_png
        const map_games_dance_contest_icon0001_png = this.add.image(704, 534, "map", "cat1_7");
        map_games_dance_contest_icon0001_png.visible = false;

        // map_games_puffle_launch_icon_png
        const map_games_puffle_launch_icon_png = this.add.image(915, 576, "map", "cat1_11");
        map_games_puffle_launch_icon_png.visible = false;

        // map_games_pufflescape_icon_png
        const map_games_pufflescape_icon_png = this.add.image(1008, 660, "map", "cat1_17");
        map_games_pufflescape_icon_png.visible = false;

        // map_games_pizzatron_3000_icon_png
        const map_games_pizzatron_3000_icon_png = this.add.image(1071.5, 556, "map", "cat1_10");
        map_games_pizzatron_3000_icon_png.visible = false;

        // map_games_cart_surfer_icon_png
        const map_games_cart_surfer_icon_png = this.add.image(1207, 407, "map", "cat1_12");
        map_games_cart_surfer_icon_png.visible = false;

        // map_games_puffle_rescue_icon_png
        const map_games_puffle_rescue_icon_png = this.add.image(1043, 425, "map", "cat1_13");
        map_games_puffle_rescue_icon_png.visible = false;

        // map_games_puffle_roundup_icon_png
        const map_games_puffle_roundup_icon_png = this.add.image(883.5, 446, "map", "cat1_9");
        map_games_puffle_roundup_icon_png.visible = false;

        // map_games_aqua_grabber_icon_png
        const map_games_aqua_grabber_icon_png = this.add.image(1370.5, 387, "map", "cat1_15");
        map_games_aqua_grabber_icon_png.visible = false;

        // map_games_wave_game_icon_png
        const map_games_wave_game_icon_png = this.add.image(1350.5, 626.5, "map", "cat1_14");
        map_games_wave_game_icon_png.visible = false;

        // map_shops_sled_icon_png
        const map_shops_sled_icon_png = this.add.image(330, 324, "map", "cat2_8");
        map_shops_sled_icon_png.visible = false;

        // map_shops_fishing_rods_icons_png
        const map_shops_fishing_rods_icons_png = this.add.image(385, 459.5, "map", "cat2_7");
        map_shops_fishing_rods_icons_png.visible = false;

        // map_shops_hydro_hopper_icon_png
        const map_shops_hydro_hopper_icon_png = this.add.image(333, 751, "map", "cat2_4");
        map_shops_hydro_hopper_icon_png.visible = false;

        // map_shops_clothes_icon_png
        const map_shops_clothes_icon_png = this.add.image(668, 580, "map", "cat2_1");
        map_shops_clothes_icon_png.visible = false;

        // map_shops_music_icon_png
        const map_shops_music_icon_png = this.add.image(169, 623, "map", "cat2_5");
        map_shops_music_icon_png.visible = false;

        // map_shops_snow_and_sports_icon_png
        const map_shops_snow_and_sports_icon_png = this.add.image(695, 417, "map", "cat2_9");
        map_shops_snow_and_sports_icon_png.visible = false;

        // map_shops_costume_trunk_icon_png
        const map_shops_costume_trunk_icon_png = this.add.image(1070, 572, "map", "cat2_2");
        map_shops_costume_trunk_icon_png.visible = false;

        // map_shops_pet_icon_png
        const map_shops_pet_icon_png = this.add.image(924, 568, "map", "cat2_3");
        map_shops_pet_icon_png.visible = false;

        // map_shops_wave_boards_icon_png
        const map_shops_wave_boards_icon_png = this.add.image(1356, 653, "map", "cat2_10");
        map_shops_wave_boards_icon_png.visible = false;

        // map_pets_puffle_wild_icon_png
        const map_pets_puffle_wild_icon_png = this.add.image(522.5, 354, "map", "cat3_16");
        map_pets_puffle_wild_icon_png.visible = false;

        // map_pets_jet_pack_game_icon_png
        const map_pets_jet_pack_game_icon_png = this.add.image(154, 534.5, "map", "cat3_1");
        map_pets_jet_pack_game_icon_png.visible = false;

        // map_pets_arcade_icon_png
        const map_pets_arcade_icon_png = this.add.image(576, 491, "map", "cat3_3");
        map_pets_arcade_icon_png.visible = false;

        // map_pets_cart_surfer_icon_png
        const map_pets_cart_surfer_icon_png = this.add.image(1216.5, 381.5, "map", "cat3_12");
        map_pets_cart_surfer_icon_png.visible = false;

        // map_pets_catching_waves_icon_png
        const map_pets_catching_waves_icon_png = this.add.image(1346.5, 624, "map", "cat3_13");
        map_pets_catching_waves_icon_png.visible = false;

        // map_pets_dance_icon_png
        const map_pets_dance_icon_png = this.add.image(653, 608, "map", "cat3_4");
        map_pets_dance_icon_png.visible = false;

        // map_pets_puffle_care_icon_png
        const map_pets_puffle_care_icon_png = this.add.image(644, 742, "map", "cat3_5");
        map_pets_puffle_care_icon_png.visible = false;

        // map_pets_puffle_launch_icon_png
        const map_pets_puffle_launch_icon_png = this.add.image(801, 576, "map", "cat3_6");
        map_pets_puffle_launch_icon_png.visible = false;

        // map_pets_puffle_roundup_icon_png
        const map_pets_puffle_roundup_icon_png = this.add.image(842.5, 443, "map", "cat3_7");
        map_pets_puffle_roundup_icon_png.visible = false;

        // map_pets_puffle_rescue_icon_png
        const map_pets_puffle_rescue_icon_png = this.add.image(1061.5, 419, "map", "cat3_11");
        map_pets_puffle_rescue_icon_png.visible = false;

        // map_pets_rainbow_quest_icon_png
        const map_pets_rainbow_quest_icon_png = this.add.image(1065, 551, "map", "cat3_15");
        map_pets_rainbow_quest_icon_png.visible = false;

        // map_pets_pet_furniture_icon_png
        const map_pets_pet_furniture_icon_png = this.add.image(1023, 669, "map", "cat3_10");
        map_pets_pet_furniture_icon_png.visible = false;

        // map_pets_pufflescape_icon_png
        const map_pets_pufflescape_icon_png = this.add.image(888, 677, "map", "cat3_8");
        map_pets_pufflescape_icon_png.visible = false;

        // map_pets_aqua_grabber_icon_png
        const map_pets_aqua_grabber_icon_png = this.add.image(1360, 389, "map", "cat3_14");
        map_pets_aqua_grabber_icon_png.visible = false;

        // map_pets_puffle_adopt_icon0001_png
        const map_pets_puffle_adopt_icon0001_png = this.add.image(932, 552, "map", "cat3_9");
        map_pets_puffle_adopt_icon0001_png.visible = false;


        // map_pets_show_games_button_png
        const map_pets_show_games_button_png = this.add.image(866.5, 134.5, "map", "gamesBtn");
        map_pets_show_games_button_png.visible = false;

        // map_pets_show_games_button_clicked_png
        const map_pets_show_games_button_clicked_png = this.add.image(866.5, 134.5, "map", "gamesBtnDown");
        map_pets_show_games_button_clicked_png.visible = false;

        // map_pets_show_games_button_hover_png
        const map_pets_show_games_button_hover_png = this.add.image(866.5, 134.5, "map", "gamesBtnOver");
        map_pets_show_games_button_hover_png.visible = false;

        // map_dojo_location_highlighted0001_png
        const map_dojo_location_highlighted0001_png = this.add.image(924.5, 273, "map", "cat4_9");
        map_dojo_location_highlighted0001_png.visible = false;

        // map_shops_card_jistu_icon_png
        const map_shops_card_jistu_icon_png = this.add.image(910, 286, "map", "cat2_11");
        map_shops_card_jistu_icon_png.visible = false;

        // map_games_card_jistu_icon_png
        const map_games_card_jistu_icon_png = this.add.image(912.5, 236, "map", "cat1_16");
        map_games_card_jistu_icon_png.visible = false;

        // map_town_location_normal_hovered
        const map_town_location_normal_hovered = this.add.image(569.5, 572.5, "map", "room1Hover");
        map_town_location_normal_hovered.visible = false;

        // map_snow_forts_location_normal_hovered
        const map_snow_forts_location_normal_hovered = this.add.image(779.5, 519, "map", "room4Hover");
        map_snow_forts_location_normal_hovered.visible = false;

        // map_docks_locationo_normal_hovered
        const map_docks_locationo_normal_hovered = this.add.image(292.5, 791, "map", "room3Hover");
        map_docks_locationo_normal_hovered.visible = false;

        // map_light_house_location_normal_hovered
        const map_light_house_location_normal_hovered = this.add.image(68.5, 599.5, "map", "room5Hover");
        map_light_house_location_normal_hovered.visible = false;

        // map_ski_lodge_location_normal_hover
        const map_ski_lodge_location_normal_hover = this.add.image(444, 466.5, "map", "room6Hover");
        map_ski_lodge_location_normal_hover.visible = false;

        // map_puffle_wild_location_normal_hovered
        const map_puffle_wild_location_normal_hovered = this.add.image(520, 382, "map", "room18Hover");
        map_puffle_wild_location_normal_hovered.visible = false;

        // map_puffle_park_location_normal_hovered
        const map_puffle_park_location_normal_hovered = this.add.image(921.5, 473, "map", "room16Hover");
        map_puffle_park_location_normal_hovered.visible = false;

        // map_plaza_location_normal_hovered
        const map_plaza_location_normal_hovered = this.add.image(988, 577, "map", "room2Hover");
        map_plaza_location_normal_hovered.visible = false;

        // map_forest_location_normal_hovered
        const map_forest_location_normal_hovered = this.add.image(1184, 631.5, "map", "room11Hover");
        map_forest_location_normal_hovered.visible = false;

        // map_cove_location_normal_hovered
        const map_cove_location_normal_hovered = this.add.image(1417.5, 649.5, "map", "room12Hover");
        map_cove_location_normal_hovered.visible = false;

        // map_skate_park_location_normal_hovered
        const map_skate_park_location_normal_hovered = this.add.image(1378, 487.5, "map", "room17Hover");
        map_skate_park_location_normal_hovered.visible = false;

        // map_ice_berg_location_normal_hovered
        const map_ice_berg_location_normal_hovered = this.add.image(1434, 417, "map", "room13Hover");
        map_ice_berg_location_normal_hovered.visible = false;

        // map_all_igloos_location_normal_hovered
        const map_all_igloos_location_normal_hovered = this.add.image(590, 718.5, "map", "room14Hover");
        map_all_igloos_location_normal_hovered.visible = false;

        // map_own_igloo_location_normal_hovered
        const map_own_igloo_location_normal_hovered = this.add.image(733.5, 659, "map", "room15Hover");
        map_own_igloo_location_normal_hovered.visible = false;

        // map_dojo_location_normal_hovered
        const map_dojo_location_normal_hovered = this.add.image(925.5, 273, "map", "room9Hover");
        map_dojo_location_normal_hovered.visible = false;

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
        this.map_own_igloo_location_highlighted0001_png = map_own_igloo_location_highlighted0001_png;
        this.map_all_igloos_location_highlighted0001_png = map_all_igloos_location_highlighted0001_png;
        this.map_docks_locationo_highlighted0001_png = map_docks_locationo_highlighted0001_png;
        this.map_dojo_location_highlighted0001_png = map_dojo_location_highlighted0001_png;
        this.map_cove_location_highlighted_png = map_cove_location_highlighted_png;
        this.map_forest_location_highlighted0001_png = map_forest_location_highlighted0001_png;
        this.map_skate_park_location_highlighted0001_png = map_skate_park_location_highlighted0001_png;
        this.map_plaza_location_highlighted0001_png = map_plaza_location_highlighted0001_png;
        this.map_puffle_park_location_highlighted0001_png = map_puffle_park_location_highlighted0001_png;
        this.map_snow_forts_location_highlighted0001_png = map_snow_forts_location_highlighted0001_png;
        this.map_mine_location_highlighted0001_png = map_mine_location_highlighted0001_png;
        this.map_ski_hill_location_highlighted0001_png = map_ski_hill_location_highlighted0001_png;
        this.map_soccer_stadium_location_highlighted0001_png = map_soccer_stadium_location_highlighted0001_png;
        this.map_town_location_highlighted0001_png = map_town_location_highlighted0001_png;
        this.map_ski_lodge_location_highlighted0001_png = map_ski_lodge_location_highlighted0001_png;
        this.map_puffle_wild_location_highlighted0001_png = map_puffle_wild_location_highlighted0001_png;
        this.map_light_house_location_highlighted0001_png = map_light_house_location_highlighted0001_png;
        this.map_ice_berg_location_highlighted0001_png = map_ice_berg_location_highlighted0001_png;
        this.map_games_sled_racing_icon0001_png = map_games_sled_racing_icon0001_png;
        this.map_games_ice_fishing_icon_png = map_games_ice_fishing_icon_png;
        this.map_games_jet_pack_icon = map_games_jet_pack_icon;
        this.map_games_hydro_hopper_icon_png = map_games_hydro_hopper_icon_png;
        this.map_games_smoothie_smash_icon_png = map_games_smoothie_smash_icon_png;
        this.map_games_bean_counter_icon0001_png = map_games_bean_counter_icon0001_png;
        this.map_games_astro_barrier_icon0001_png = map_games_astro_barrier_icon0001_png;
        this.map_games_sound_studio_icon_png = map_games_sound_studio_icon_png;
        this.map_games_dance_contest_icon0001_png = map_games_dance_contest_icon0001_png;
        this.map_games_puffle_launch_icon_png = map_games_puffle_launch_icon_png;
        this.map_games_pufflescape_icon_png = map_games_pufflescape_icon_png;
        this.map_games_pizzatron_3000_icon_png = map_games_pizzatron_3000_icon_png;
        this.map_games_cart_surfer_icon_png = map_games_cart_surfer_icon_png;
        this.map_games_puffle_rescue_icon_png = map_games_puffle_rescue_icon_png;
        this.map_games_card_jistu_icon_png = map_games_card_jistu_icon_png;
        this.map_games_puffle_roundup_icon_png = map_games_puffle_roundup_icon_png;
        this.map_games_aqua_grabber_icon_png = map_games_aqua_grabber_icon_png;
        this.map_games_wave_game_icon_png = map_games_wave_game_icon_png;
        this.map_shops_sled_icon_png = map_shops_sled_icon_png;
        this.map_shops_fishing_rods_icons_png = map_shops_fishing_rods_icons_png;
        this.map_shops_hydro_hopper_icon_png = map_shops_hydro_hopper_icon_png;
        this.map_shops_card_jistu_icon_png = map_shops_card_jistu_icon_png;
        this.map_shops_clothes_icon_png = map_shops_clothes_icon_png;
        this.map_shops_music_icon_png = map_shops_music_icon_png;
        this.map_shops_snow_and_sports_icon_png = map_shops_snow_and_sports_icon_png;
        this.map_shops_costume_trunk_icon_png = map_shops_costume_trunk_icon_png;
        this.map_shops_pet_icon_png = map_shops_pet_icon_png;
        this.map_shops_wave_boards_icon_png = map_shops_wave_boards_icon_png;
        this.map_pets_puffle_wild_icon_png = map_pets_puffle_wild_icon_png;
        this.map_pets_jet_pack_game_icon_png = map_pets_jet_pack_game_icon_png;
        this.map_pets_arcade_icon_png = map_pets_arcade_icon_png;
        this.map_pets_cart_surfer_icon_png = map_pets_cart_surfer_icon_png;
        this.map_pets_catching_waves_icon_png = map_pets_catching_waves_icon_png;
        this.map_pets_dance_icon_png = map_pets_dance_icon_png;
        this.map_pets_puffle_care_icon_png = map_pets_puffle_care_icon_png;
        this.map_pets_puffle_launch_icon_png = map_pets_puffle_launch_icon_png;
        this.map_pets_puffle_roundup_icon_png = map_pets_puffle_roundup_icon_png;
        this.map_pets_puffle_rescue_icon_png = map_pets_puffle_rescue_icon_png;
        this.map_pets_rainbow_quest_icon_png = map_pets_rainbow_quest_icon_png;
        this.map_pets_pet_furniture_icon_png = map_pets_pet_furniture_icon_png;
        this.map_pets_pufflescape_icon_png = map_pets_pufflescape_icon_png;
        this.map_pets_aqua_grabber_icon_png = map_pets_aqua_grabber_icon_png;
        this.map_pets_puffle_adopt_icon0001_png = map_pets_puffle_adopt_icon0001_png;
        // Setting instances ends here

        // Other stuff starts here
        this.rooms.push(map_soccer_stadium_location_png);
        this.rooms.push(map_own_igloo_location_png);
        this.rooms.push(map_ice_berg_location_png);
        this.rooms.push(map_all_igloos_location_png);
        this.rooms.push(map_docks_locationo_png);
        this.rooms.push(map_cove_location_png);
        this.rooms.push(map_forest_location_png);
        this.rooms.push(map_skate_park_location_png);
        this.rooms.push(map_plaza_location_png);
        this.rooms.push(map_puffle_park_location_png);
        this.rooms.push(map_snow_forts_location_png);
        this.rooms.push(map_soccer_stadium_location_normal_hovered);
        this.rooms.push(map_mine_location_png);
        this.rooms.push(map_mine_location_normal_hovered);
        this.rooms.push(map_ski_hill_location_png);
        this.rooms.push(map_light_house_location_png);
        this.rooms.push(map_puffle_wild_location_png_1);
        this.rooms.push(map_town_location_png);
        this.rooms.push(map_ski_hill_location_normal_hovered);
        this.rooms.push(map_ski_lodge_location_png);
        this.rooms.push(map_dojo_location_png);
        this.rooms.push(map_town_location_normal_hovered);
        this.rooms.push(map_snow_forts_location_normal_hovered);
        this.rooms.push(map_docks_locationo_normal_hovered);
        this.rooms.push(map_light_house_location_normal_hovered);
        this.rooms.push(map_ski_lodge_location_normal_hover);
        this.rooms.push(map_puffle_wild_location_normal_hovered);
        this.rooms.push(map_puffle_park_location_normal_hovered);
        this.rooms.push(map_plaza_location_normal_hovered);
        this.rooms.push(map_forest_location_normal_hovered);
        this.rooms.push(map_cove_location_normal_hovered);
        this.rooms.push(map_skate_park_location_normal_hovered);
        this.rooms.push(map_ice_berg_location_normal_hovered);
        this.rooms.push(map_all_igloos_location_normal_hovered);
        this.rooms.push(map_own_igloo_location_normal_hovered);
        this.rooms.push(map_dojo_location_normal_hovered);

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
        this.places.push(map_icon_places0004_png);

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
        this.games.push(map_icon_games0004_png);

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
        this.shops.push(map_shops_icon0004_png);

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
        this.pets.push(map_pets_icon0004_png);
        this.pets.push(map_pets_show_games_button_png);
        this.pets.push(map_pet_extra_background_png);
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
        map_town_location_png.setInteractive({ useHandCursor: true });
        map_snow_forts_location_png.setInteractive({ useHandCursor: true });
        map_all_igloos_location_png.setInteractive({ useHandCursor: true });
        map_own_igloo_location_png.setInteractive({ useHandCursor: true });
        map_docks_locationo_png.setInteractive({ useHandCursor: true });
        map_light_house_location_png.setInteractive({ useHandCursor: true });
        map_ski_hill_location_png.setInteractive({ useHandCursor: true });
        map_ski_lodge_location_png.setInteractive({ useHandCursor: true });
        map_puffle_wild_location_png_1.setInteractive({ useHandCursor: true });
        map_soccer_stadium_location_png.setInteractive({ useHandCursor: true });
        map_puffle_park_location_png.setInteractive({ useHandCursor: true });
        map_plaza_location_png.setInteractive({ useHandCursor: true });
        map_dojo_location_png.setInteractive({ useHandCursor: true });
        map_forest_location_png.setInteractive({ useHandCursor: true });
        map_cove_location_png.setInteractive({ useHandCursor: true });
        map_mine_location_png.setInteractive({ useHandCursor: true });
        map_skate_park_location_png.setInteractive({ useHandCursor: true });
        map_ice_berg_location_png.setInteractive({ useHandCursor: true });
        map_dojo_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_own_igloo_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_all_igloos_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_ice_berg_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_skate_park_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_cove_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_forest_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_plaza_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_puffle_park_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_puffle_wild_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_ski_lodge_location_normal_hover.setInteractive({ useHandCursor: true });
        map_light_house_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_docks_locationo_normal_hovered.setInteractive({ useHandCursor: true });
        map_snow_forts_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_town_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_ski_hill_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_soccer_stadium_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_mine_location_normal_hovered.setInteractive({ useHandCursor: true });
        map_icon_places0001_png.setInteractive({ useHandCursor: true });
        map_icon_places0002_png.setInteractive({ useHandCursor: true });
        map_icon_places0004_png.setInteractive({ useHandCursor: true });
        map_icon_games.setInteractive({ useHandCursor: true });
        map_icon_games0002_png.setInteractive({ useHandCursor: true });
        map_icon_shops.setInteractive({ useHandCursor: true });
        map_shops_icon0002_png.setInteractive({ useHandCursor: true });
        map_icon_pets.setInteractive({ useHandCursor: true });
        map_pets_icon0002_png.setInteractive({ useHandCursor: true });
        map_own_igloo_location_png.setInteractive({ useHandCursor: true });
        this.map_own_igloo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        map_all_igloos_location_png.setInteractive({ useHandCursor: true });
        map_docks_locationo_png.setInteractive({ useHandCursor: true });
        this.map_all_igloos_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        this.map_docks_locationo_highlighted0001_png.setInteractive({ useHandCursor: true });
        map_cove_location_png.setInteractive({ useHandCursor: true });
        this.map_cove_location_highlighted_png.setInteractive({ useHandCursor: true });
        map_ice_berg_location_png.setInteractive({ useHandCursor: true });
        map_dojo_location_png.setInteractive({ useHandCursor: true });
        this.map_dojo_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        map_forest_location_png.setInteractive({ useHandCursor: true });
        this.map_forest_location_highlighted0001_png.setInteractive({ useHandCursor: true });
        map_exit_button0001_png.setInteractive({ useHandCursor: true });
        map_exit_button0002_png.setInteractive({ useHandCursor: true });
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
        map_shops_icon0004_png.setInteractive({ useHandCursor: true });
        map_icon_games0004_png.setInteractive({ useHandCursor: true });
        map_pets_icon0004_png.setInteractive({ useHandCursor: true });
        map_pets_show_games_button_png.setInteractive({ useHandCursor: true });
        map_pets_show_games_button_hover_png.setInteractive({ useHandCursor: true });
        this.map_pets_puffle_adopt_icon0001_png.setInteractive({ useHandCursor: true });
        map_pets_show_games_button_clicked_png.setInteractive({ useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        // Town
        map_town_location_png.on("pointerover", () => {
            map_town_location_png.visible = false;
            map_town_location_normal_hovered.visible = true;
        });

        map_town_location_normal_hovered.on("pointerout", () => {
            map_town_location_png.visible = true;
            map_town_location_normal_hovered.visible = false;
        });

        map_town_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Snow Forts
        map_snow_forts_location_png.on("pointerover", () => {
            map_snow_forts_location_png.visible = false;
            map_snow_forts_location_normal_hovered.visible = true;
        });

        map_snow_forts_location_normal_hovered.on("pointerout", () => {
            map_snow_forts_location_png.visible = true;
            map_snow_forts_location_normal_hovered.visible = false;
        });

        map_snow_forts_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SNOW_FORTS);
        });

        // All Igloos
        map_all_igloos_location_png.on("pointerover", () => {
            map_all_igloos_location_png.visible = false;
            map_all_igloos_location_normal_hovered.visible = true;
        });

        map_all_igloos_location_normal_hovered.on("pointerout", () => {
            map_all_igloos_location_png.visible = true;
            map_all_igloos_location_normal_hovered.visible = false;
        });

        map_all_igloos_location_normal_hovered.on("pointerdown", () => {
            // sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Own Igloo
        map_own_igloo_location_png.on("pointerover", () => {
            map_own_igloo_location_png.visible = false;
            map_own_igloo_location_normal_hovered.visible = true;
        });

        map_own_igloo_location_normal_hovered.on("pointerout", () => {
            map_own_igloo_location_png.visible = true;
            map_own_igloo_location_normal_hovered.visible = false;
        });

        map_own_igloo_location_normal_hovered.on("pointerdown", () => {
            // sendJoinRoomPacket(SCENE_ROOM_TOWN);
        });

        // Docks
        map_docks_locationo_png.on("pointerover", () => {
            map_docks_locationo_png.visible = false;
            map_docks_locationo_normal_hovered.visible = true;
        });

        map_docks_locationo_normal_hovered.on("pointerout", () => {
            map_docks_locationo_png.visible = true;
            map_docks_locationo_normal_hovered.visible = false;
        });

        map_docks_locationo_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_DOCKS);
        });

        // Light House
        map_light_house_location_png.on("pointerover", () => {
            map_light_house_location_png.visible = false;
            map_light_house_location_normal_hovered.visible = true;
        });

        map_light_house_location_normal_hovered.on("pointerout", () => {
            map_light_house_location_png.visible = true;
            map_light_house_location_normal_hovered.visible = false;
        });

        map_light_house_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_BEACH);
        });

        // Ski Hill
        map_ski_hill_location_png.on("pointerover", () => {
            map_ski_hill_location_png.visible = false;
            map_ski_hill_location_normal_hovered.visible = true;
        });

        map_ski_hill_location_normal_hovered.on("pointerout", () => {
            map_ski_hill_location_png.visible = true;
            map_ski_hill_location_normal_hovered.visible = false;
        });

        map_ski_hill_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKI_HILL);
        });

        // Ski Lodge
        map_ski_lodge_location_png.on("pointerover", () => {
            map_ski_lodge_location_png.visible = false;
            map_ski_lodge_location_normal_hover.visible = true;
        });

        map_ski_lodge_location_normal_hover.on("pointerout", () => {
            map_ski_lodge_location_png.visible = true;
            map_ski_lodge_location_normal_hover.visible = false;
        });

        map_ski_lodge_location_normal_hover.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKI_VILLAGE);
        });

        // Puffle Wild
        map_puffle_wild_location_png_1.on("pointerover", () => {
            map_puffle_wild_location_png_1.visible = false;
            map_puffle_wild_location_normal_hovered.visible = true;
        });

        map_puffle_wild_location_normal_hovered.on("pointerout", () => {
            map_puffle_wild_location_png_1.visible = true;
            map_puffle_wild_location_normal_hovered.visible = false;
        });

        map_puffle_wild_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PUFFLE_WILD);
        });

        // Soccer Stadium
        map_soccer_stadium_location_png.on("pointerover", () => {
            map_soccer_stadium_location_png.visible = false;
            map_soccer_stadium_location_normal_hovered.visible = true;
        });

        map_soccer_stadium_location_normal_hovered.on("pointerout", () => {
            map_soccer_stadium_location_png.visible = true;
            map_soccer_stadium_location_normal_hovered.visible = false;
        });

        map_soccer_stadium_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_ICE_RINK);
        });

        // Puffle Park
        map_puffle_park_location_png.on("pointerover", () => {
            map_puffle_park_location_png.visible = false;
            map_puffle_park_location_normal_hovered.visible = true;
        });

        map_puffle_park_location_normal_hovered.on("pointerout", () => {
            map_puffle_park_location_png.visible = true;
            map_puffle_park_location_normal_hovered.visible = false;
        });

        map_puffle_park_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PUFFLE_PARK);
        });

        // Plaza
        map_plaza_location_png.on("pointerover", () => {
            map_plaza_location_png.visible = false;
            map_plaza_location_normal_hovered.visible = true;
        });

        map_plaza_location_normal_hovered.on("pointerout", () => {
            map_plaza_location_png.visible = true;
            map_plaza_location_normal_hovered.visible = false;
        });

        map_plaza_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_PLAZA);
        });

        // Dojo
        map_dojo_location_png.on("pointerover", () => {
            map_dojo_location_png.visible = false;
            map_dojo_location_normal_hovered.visible = true;
        });

        map_dojo_location_normal_hovered.on("pointerout", () => {
            map_dojo_location_png.visible = true;
            map_dojo_location_normal_hovered.visible = false;
        });

        map_dojo_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_DOJO_COURTYARD);
        });

        // Forest
        map_forest_location_png.on("pointerover", () => {
            map_forest_location_png.visible = false;
            map_forest_location_normal_hovered.visible = true;
        });

        map_forest_location_normal_hovered.on("pointerout", () => {
            map_forest_location_png.visible = true;
            map_forest_location_normal_hovered.visible = false;
        });

        map_forest_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_FOREST);
        });

        // Cove
        map_cove_location_png.on("pointerover", () => {
            map_cove_location_png.visible = false;
            map_cove_location_normal_hovered.visible = true;
        });

        map_cove_location_normal_hovered.on("pointerout", () => {
            map_cove_location_png.visible = true;
            map_cove_location_normal_hovered.visible = false;
        });

        map_cove_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_COVE);
        });

        // Mine
        map_mine_location_png.on("pointerover", () => {
            map_mine_location_png.visible = false;
            map_mine_location_normal_hovered.visible = true;
        });

        map_mine_location_normal_hovered.on("pointerout", () => {
            map_mine_location_png.visible = true;
            map_mine_location_normal_hovered.visible = false;
        });

        map_mine_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_MINE_SHACK);
        });

        // Skate Park
        map_skate_park_location_png.on("pointerover", () => {
            map_skate_park_location_png.visible = false;
            map_skate_park_location_normal_hovered.visible = true;
        });

        map_skate_park_location_normal_hovered.on("pointerout", () => {
            map_skate_park_location_png.visible = true;
            map_skate_park_location_normal_hovered.visible = false;
        });

        map_skate_park_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_SKATE_PARK);
        });

        // Ice Berg
        map_ice_berg_location_png.on("pointerover", () => {
            map_ice_berg_location_png.visible = false;
            map_ice_berg_location_normal_hovered.visible = true;
        });

        map_ice_berg_location_normal_hovered.on("pointerout", () => {
            map_ice_berg_location_png.visible = true;
            map_ice_berg_location_normal_hovered.visible = false;
        });

        map_ice_berg_location_normal_hovered.on("pointerdown", () => {
            sendJoinRoomPacket(SCENE_ROOM_ICE_BERG);
        });

        map_icon_places0001_png.on("pointerover", () => {
            map_icon_places0001_png.visible = false;
            map_icon_places0002_png.visible = true;
        });

        map_icon_places0002_png.on("pointerout", () => {
            map_icon_places0001_png.visible = true;
            map_icon_places0002_png.visible = false;
        });

        map_icon_places0002_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = true;
            map_icon_places0001_png.visible = false;
            map_icon_places0004_png.visible = true;

            switchMenu(this, this.places);
        });

        map_icon_places0004_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = false;
            map_icon_places0001_png.visible = true;
            map_icon_places0004_png.visible = false;
            
            exitMenu(this, this.places);
        });

        map_icon_games.on("pointerover", () => {
            map_icon_games.visible = false;
            map_icon_games0002_png.visible = true;
        });

        map_icon_games0002_png.on("pointerout", () => {
            map_icon_games.visible = true;
            map_icon_games0002_png.visible = false;
        });

        map_icon_games0002_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = true;
            map_icon_games.visible = false;
            map_icon_games0004_png.visible = true;

            switchMenu(this, this.games);
        });

        map_icon_games0004_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = false;
            map_icon_games.visible = true;
            map_icon_games0004_png.visible = false;

            exitMenu(this, this.games);
        }); 

        map_icon_shops.on("pointerover", () => {
            map_icon_shops.visible = false;
            map_shops_icon0002_png.visible = true;
        });

        map_shops_icon0002_png.on("pointerout", () => {
            map_icon_shops.visible = true;
            map_shops_icon0002_png.visible = false;
        });

        map_shops_icon0002_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = true;
            map_shops_icon0002_png.visible = false;
            map_shops_icon0004_png.visible = true;

           switchMenu(this, this.shops);
        });

        map_shops_icon0004_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = false;
            map_shops_icon0002_png.visible = true;
            map_shops_icon0004_png.visible = false;

            exitMenu(this, this.shops);
        });

        map_icon_pets.on("pointerover", () => {
            map_icon_pets.visible = false;
            map_pets_icon0002_png.visible = true;
        });

        map_pets_icon0002_png.on("pointerout", () => {
            map_icon_pets.visible = true;
            map_pets_icon0002_png.visible = false;
        });

        map_pets_icon0002_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = true;
            map_pets_icon0002_png.visible = false;
            map_pets_icon0004_png.visible = true;

            switchMenu(this, this.pets);
        });

        map_pets_icon0004_png.on("pointerdown", () => {
            map_small_light_overlay_png.visible = false;
            map_pets_icon0002_png.visible = true;
            map_pets_icon0004_png.visible = false;
            map_pets_show_games_button_png.visible = false;
            map_pet_extra_background_png.visible = false;

            exitMenu(this, this.pets);
        });

        map_exit_button0001_png.on("pointerover", () => {
            map_exit_button0001_png.visible = false;
            map_exit_button0002_png.visible = true;
        });

        map_exit_button0002_png.on("pointerout", () => {
            map_exit_button0001_png.visible = true;
            map_exit_button0002_png.visible = false;
        });

        map_exit_button0002_png.on("pointerdown", () => {
            this.sceneManager.stop(SCENE_MAP);
        });

        map_pets_show_games_button_png.on("pointerover", () => {
            map_pets_show_games_button_png.visible = false;
            map_pets_show_games_button_hover_png.visible = true;
        });

        map_pets_show_games_button_hover_png.on("pointerout", () => {
            map_pets_show_games_button_png.visible = true;
            map_pets_show_games_button_hover_png.visible = false;
        });

        map_pets_show_games_button_hover_png.on("pointerdown", () => {
            map_pets_show_games_button_hover_png.visible = false;
            map_pets_show_games_button_clicked_png.visible = true;

            togglePetGames(this);
        });

        map_pets_show_games_button_clicked_png.on("pointerup", () => {
            map_pets_show_games_button_hover_png.visible = true;
            map_pets_show_games_button_clicked_png.visible = false;
        });
        // All interactive events end here

        addMapNavigation(this);
        addMapHints(this);
    }   
}