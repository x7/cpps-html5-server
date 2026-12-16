import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_DANCE, SCENE_ROOM_BOILER_ROOM, SCENE_ROOM_DANCE_CLUB, SCENE_ROOM_LOUNGE, SCENE_ROOM_TOWN } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class DanceClubScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_DANCE_CLUB, "Night Club");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "dance",
			paths: ["assets/world/rooms/dance/dance.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "dance_walking_trigger",
			paths: ["assets/world/rooms/dance/dance_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "dance_music",
			paths: ["assets/world/rooms/dance/dance_music.mp3"]
		});
	}

	createContent() {
		// danceBackgroundback
		const danceBackgroundback = this.add.image(-20, -20, "dance", "DefineSprite_19");
		danceBackgroundback.setOrigin(0, 0);

		// danceDisco01dotsstates
		const danceDisco01dotsstates = this.add.image(0, -38, "dance", "danceDisco01dotsstatesIdle0001");
		danceDisco01dotsstates.setOrigin(0, 0);

		// danceBackground159
		const danceBackground159 = this.add.image(473.4, 70, "dance", "DefineSprite_159");
		danceBackground159.setOrigin(0, 0);

		// danceDjstage02
		const danceDjstage02 = this.add.image(525.5, 410, "dance", "DefineSprite_161");
		danceDjstage02.setOrigin(0, 0);

		// danceBackgroundspotlights
		const danceBackgroundspotlights = this.add.image(382.8, 63.7, "dance", "DefineSprite_165");
		danceBackgroundspotlights.setOrigin(0, 0);

		// danceBackgroundstagerim
		const danceBackgroundstagerim = this.add.image(324.5, 49.4, "dance", "DefineSprite_167");
		danceBackgroundstagerim.setOrigin(0, 0);

		// danceDisco03
		const danceDisco03 = this.add.image(120, -38, "dance", "danceDisco03Idle0001");
		danceDisco03.setOrigin(0, 0);

		// danceBackgrounddancefloorbase
		const danceBackgrounddancefloorbase = this.add.image(248.9, 487.6, "dance", "DefineSprite_190");
		danceBackgrounddancefloorbase.setOrigin(0, 0);

		// danceBackground192
		const danceBackground192 = this.add.image(14.6, 221.5, "dance", "DefineSprite_192");
		danceBackground192.setOrigin(0, 0);

		// danceExit
		const danceExit = this.add.image(91.8, 247.2, "dance", "DefineSprite_198");
		danceExit.setOrigin(0, 0);

		// danceDancefloor
		const danceDancefloor = this.add.image(286.9, 1026.8, "dance", "danceDancefloorIdle0001");
		danceDancefloor.setOrigin(0, 0);

		// danceDancefloor3
		const danceDancefloor3 = this.add.image(286.9, 1006.8, "dance", "danceDancefloor3Idle0001");
		danceDancefloor3.setOrigin(0, 0);

		// danceDancefloor4
		const danceDancefloor4 = this.add.image(286.9, 506.8, "dance", "danceDancefloor4Idle0001");
		danceDancefloor4.setOrigin(0, 0);

		// danceDanceposter
		const danceDanceposter = this.add.sprite(1105.7, 219.6, "dance", "danceDanceposterIdle0001");
		danceDanceposter.setOrigin(0, 0);

		// danceDanceposterOutline
		const danceDanceposterOutline = this.add.sprite(1108, 223, "dance", "danceDanceposterOutline0001");
		danceDanceposterOutline.setOrigin(0, 0);
		danceDanceposterOutline.visible = false;

		// danceDisco02states
		const danceDisco02states = this.add.image(60, -38, "dance", "danceDisco02statesIdle0001");
		danceDisco02states.setOrigin(0, 0);

		// danceTownBtn
		const danceTownBtn = this.add.zone(152.35, 435.55, 158.9, 326.3);

		// danceTownBtnDownOverUp
		const danceTownBtnDownOverUp = this.add.image(80.2, 279.9, "dance", "Shape_823");
		danceTownBtnDownOverUp.setOrigin(0, 0);

		// danceTownBtnUp
		const danceTownBtnUp = this.add.image(81.3, 286.7, "dance", "Shape_824");
		danceTownBtnUp.setOrigin(0, 0);

		// danceTownBtnDownOver
		const danceTownBtnDownOver = this.add.sprite(20.7184, 68.3958, "dance", "DefineSprite_828/DefineSprite_828_0001");
		danceTownBtnDownOver.setOrigin(0, 0);
		danceTownBtnDownOver.visible = false;

		// danceTownBtnUp2
		const danceTownBtnUp2 = this.add.image(103.7, 333.5, "dance", "Shape_825");
		danceTownBtnUp2.setOrigin(0, 0);

		// danceTownBtnDownOverUp2
		const danceTownBtnDownOverUp2 = this.add.image(72.9, 272.4, "dance", "Shape_826");
		danceTownBtnDownOverUp2.setOrigin(0, 0);

		// danceLoungeBtn
		const danceLoungeBtn = this.add.image(1283.7001, 186.474, "dance", "Shape_831");
		danceLoungeBtn.setOrigin(0, 0);
		danceLoungeBtn.angle = 1.9999;
		danceLoungeBtn.alpha = 0.001;

		// danceLoungeBtnDownOver
		const danceLoungeBtnDownOver = this.add.image(1293.755, 205.1363, "dance", "Shape_830");
		danceLoungeBtnDownOver.setOrigin(0, 0);
		danceLoungeBtnDownOver.angle = 1.9999;
		danceLoungeBtnDownOver.visible = false;

		// danceForegroundspeakers
		const danceForegroundspeakers = this.add.image(98, -6.2, "dance", "danceForegroundspeakersIdle0001");
		danceForegroundspeakers.setOrigin(0, 0);
		danceForegroundspeakers.setDepth(162380);

		// danceForegroundspeakers2
		const danceForegroundspeakers2 = this.add.sprite(232.1928, 59.2698, "dance", "danceForegroundspeakers2Idle0001");
		danceForegroundspeakers2.setOrigin(0, 0);
		danceForegroundspeakers2.setDepth(162380);

		// danceForegroundspeakers2Cover
		const danceForegroundspeakers2Cover = this.add.image(98, 37.2, "dance", "danceForegroundspeakers2CoverIdle0001");
		danceForegroundspeakers2Cover.setOrigin(0, 0);
		danceForegroundspeakers2Cover.setDepth(162380);

		// danceForegroundspeakers3
		const danceForegroundspeakers3 = this.add.sprite(1008.8899, 59.2698, "dance", "danceForegroundspeakers3Idle0001");
		danceForegroundspeakers3.setOrigin(0, 0);
		danceForegroundspeakers3.setDepth(162380);

		// danceForegroundspeakers3Cover
		const danceForegroundspeakers3Cover = this.add.image(1104.8, 37.2, "dance", "danceForegroundspeakers3CoverIdle0001");
		danceForegroundspeakers3Cover.setOrigin(0, 0);
		danceForegroundspeakers3Cover.setDepth(162380);

		// danceForegroundspeakers4
		const danceForegroundspeakers4 = this.add.sprite(123.6967, 63.1048, "dance", "danceForegroundspeakers4Idle0001");
		danceForegroundspeakers4.setOrigin(0, 0);
		danceForegroundspeakers4.setDepth(162380);

		// danceForegroundspeakers5
		const danceForegroundspeakers5 = this.add.sprite(1142.1646, 63.1048, "dance", "danceForegroundspeakers5Idle0001");
		danceForegroundspeakers5.setOrigin(0, 0);
		danceForegroundspeakers5.setDepth(162380);

		// danceDisco01states
		const danceDisco01states = this.add.image(0, -60, "dance", "danceDisco01statesIdle0001");
		danceDisco01states.setOrigin(0, 0);
		danceDisco01states.setDepth(162380);

		// danceForegroundspotlights
		const danceForegroundspotlights = this.add.image(368.5, 67, "dance", "DefineSprite_877");
		danceForegroundspotlights.setOrigin(0, 0);
		danceForegroundspotlights.setDepth(162380);

		// danceStagelights
		const danceStagelights = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_897/DefineSprite_897_0001");
		danceStagelights.setOrigin(0, 0);
		danceStagelights.visible = false;
		danceStagelights.setDepth(162380);

		// danceStagelights882
		const danceStagelights882 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_882/DefineSprite_882_0001");
		danceStagelights882.setOrigin(0, 0);
		danceStagelights882.setDepth(162380);

		// danceStagelights883
		const danceStagelights883 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_883/DefineSprite_883_0001");
		danceStagelights883.setOrigin(0, 0);
		danceStagelights883.visible = false;
		danceStagelights883.setDepth(162380);

		// danceStagelights884
		const danceStagelights884 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_884/DefineSprite_884_0001");
		danceStagelights884.setOrigin(0, 0);
		danceStagelights884.visible = false;
		danceStagelights884.setDepth(162380);

		// danceStagelights885
		const danceStagelights885 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_885/DefineSprite_885_0001");
		danceStagelights885.setOrigin(0, 0);
		danceStagelights885.visible = false;
		danceStagelights885.setDepth(162380);

		// danceStagelights886
		const danceStagelights886 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_886/DefineSprite_886_0001");
		danceStagelights886.setOrigin(0, 0);
		danceStagelights886.visible = false;
		danceStagelights886.setDepth(162380);

		// danceStagelights887
		const danceStagelights887 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_887/DefineSprite_887_0001");
		danceStagelights887.setOrigin(0, 0);
		danceStagelights887.visible = false;
		danceStagelights887.setDepth(162380);

		// danceStagelights888
		const danceStagelights888 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_888/DefineSprite_888_0001");
		danceStagelights888.setOrigin(0, 0);
		danceStagelights888.visible = false;
		danceStagelights888.setDepth(162380);

		// danceStagelights889
		const danceStagelights889 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_889/DefineSprite_889_0001");
		danceStagelights889.setOrigin(0, 0);
		danceStagelights889.visible = false;
		danceStagelights889.setDepth(162380);

		// danceStagelights890
		const danceStagelights890 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_890/DefineSprite_890_0001");
		danceStagelights890.setOrigin(0, 0);
		danceStagelights890.visible = false;
		danceStagelights890.setDepth(162380);

		// danceStagelights891
		const danceStagelights891 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_891/DefineSprite_891_0001");
		danceStagelights891.setOrigin(0, 0);
		danceStagelights891.visible = false;
		danceStagelights891.setDepth(162380);

		// danceStagelights892
		const danceStagelights892 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_892/DefineSprite_892_0001");
		danceStagelights892.setOrigin(0, 0);
		danceStagelights892.visible = false;
		danceStagelights892.setDepth(162380);

		// danceStagelights893
		const danceStagelights893 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_893/DefineSprite_893_0001");
		danceStagelights893.setOrigin(0, 0);
		danceStagelights893.visible = false;
		danceStagelights893.setDepth(162380);

		// danceStagelights894
		const danceStagelights894 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_894/DefineSprite_894_0001");
		danceStagelights894.setOrigin(0, 0);
		danceStagelights894.visible = false;
		danceStagelights894.setDepth(162380);

		// danceStagelights895
		const danceStagelights895 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_895/DefineSprite_895_0001");
		danceStagelights895.setOrigin(0, 0);
		danceStagelights895.visible = false;
		danceStagelights895.setDepth(162380);

		// danceStagelights896
		const danceStagelights896 = this.add.sprite(355.9, -149.1, "dance", "DefineSprite_896/DefineSprite_896_0001");
		danceStagelights896.setOrigin(0, 0);
		danceStagelights896.visible = false;
		danceStagelights896.setDepth(162380);

		// danceSpeakerfront01900
		const danceSpeakerfront01900 = this.add.image(26.2, 586.3, "dance", "DefineSprite_900");
		danceSpeakerfront01900.setOrigin(0, 0);
		danceSpeakerfront01900.setDepth(414057);

		// danceSpeakerfront01902
		const danceSpeakerfront01902 = this.add.image(21.2, 741.5, "dance", "DefineSprite_902");
		danceSpeakerfront01902.setOrigin(0, 0);
		danceSpeakerfront01902.setDepth(414057);

		// danceDjstage01
		const danceDjstage01 = this.add.image(372, 297, "dance", "DefineSprite_905");
		danceDjstage01.setOrigin(0, 0);
		danceDjstage01.setDepth(170331);

		// danceDj
		const danceDj = this.add.sprite(451.5, 196.5, "dance", "DefineSprite_981/DefineSprite_981_0001");
		danceDj.setOrigin(0, 0);
		danceDj.visible = false;
		danceDj.setDepth(170331);

		// danceDjOutline
		const danceDjOutline = this.add.sprite(457, 203, "dance", "danceDjOutline0001");
		danceDjOutline.setOrigin(0, 0);
		danceDjOutline.visible = false;
		danceDjOutline.setDepth(170330);

		// danceDj907
		const danceDj907 = this.add.image(636, 343, "dance", "DefineSprite_907");
		danceDj907.setOrigin(0, 0);
		danceDj907.setDepth(170331);

		// danceDj909
		const danceDj909 = this.add.image(464.8, 249.7, "dance", "DefineSprite_909");
		danceDj909.setOrigin(0, 0);
		danceDj909.setDepth(170331);

		// danceDj955
		const danceDj955 = this.add.sprite(598.5, 348.5, "dance", "DefineSprite_955/DefineSprite_955_0001");
		danceDj955.setOrigin(0, 0);
		danceDj955.visible = false;
		danceDj955.setDepth(170331);

		// danceDj911
		const danceDj911 = this.add.image(457, 210.6, "dance", "DefineSprite_911");
		danceDj911.setOrigin(0, 0);
		danceDj911.setDepth(170331);

		// danceDj956
		const danceDj956 = this.add.sprite(451.4997, 205.7749, "dance", "DefineSprite_956/DefineSprite_956_0001");
		danceDj956.setOrigin(0, 0);
		danceDj956.visible = false;
		danceDj956.setDepth(170331);

		// danceDj929
		const danceDj929 = this.add.image(469.5, 203.4, "dance", "DefineSprite_929");
		danceDj929.setOrigin(0, 0);
		danceDj929.setDepth(170331);

		// danceDj931
		const danceDj931 = this.add.image(480.9, 210.5, "dance", "DefineSprite_931");
		danceDj931.setOrigin(0, 0);
		danceDj931.setDepth(170331);

		// danceDj957
		const danceDj957 = this.add.sprite(473.3868, 205.6893, "dance", "DefineSprite_957/DefineSprite_957_0001");
		danceDj957.setOrigin(0, 0);
		danceDj957.visible = false;
		danceDj957.setDepth(170331);

		// danceDj933
		const danceDj933 = this.add.image(783.6, 224.6, "dance", "DefineSprite_933");
		danceDj933.setOrigin(0, 0);
		danceDj933.setDepth(170331);

		// danceDj958
		const danceDj958 = this.add.image(783.6, 224.6, "dance", "DefineSprite_958");
		danceDj958.setOrigin(0, 0);
		danceDj958.visible = false;
		danceDj958.setDepth(170331);

		// danceDj959
		const danceDj959 = this.add.sprite(544, 294.9, "dance", "DefineSprite_959/DefineSprite_959_0001");
		danceDj959.setOrigin(0, 0);
		danceDj959.visible = false;
		danceDj959.setDepth(170331);

		// danceDj935
		const danceDj935 = this.add.image(560, 306.5, "dance", "DefineSprite_935");
		danceDj935.setOrigin(0, 0);
		danceDj935.setDepth(170331);

		// danceDj9352
		const danceDj9352 = this.add.image(556, 309.5, "dance", "DefineSprite_935");
		danceDj9352.setOrigin(0, 0);
		danceDj9352.setDepth(170331);

		// danceDj9353
		const danceDj9353 = this.add.image(552, 312.5, "dance", "DefineSprite_935");
		danceDj9353.setOrigin(0, 0);
		danceDj9353.setDepth(170331);

		// danceDj9354
		const danceDj9354 = this.add.image(548, 315.7, "dance", "DefineSprite_935");
		danceDj9354.setOrigin(0, 0);
		danceDj9354.setDepth(170331);

		// danceDj9355
		const danceDj9355 = this.add.image(544, 319.1, "dance", "DefineSprite_935");
		danceDj9355.setOrigin(0, 0);
		danceDj9355.setDepth(170331);

		// danceDj976
		const danceDj976 = this.add.sprite(567.7, 315.6, "dance", "DefineSprite_976/DefineSprite_976_0001");
		danceDj976.setOrigin(0, 0);
		danceDj976.visible = false;
		danceDj976.setDepth(170331);

		// danceDj937
		const danceDj937 = this.add.image(564.7, 289.7, "dance", "DefineSprite_937");
		danceDj937.setOrigin(0, 0);
		danceDj937.setDepth(170331);

		// danceDj9372
		const danceDj9372 = this.add.image(564.9, 230.4, "dance", "DefineSprite_937");
		danceDj9372.setOrigin(0, 0);
		danceDj9372.setDepth(170331);

		// danceDj979
		const danceDj979 = this.add.sprite(573.8, 317.4, "dance", "DefineSprite_979/DefineSprite_979_0001");
		danceDj979.setOrigin(0, 0);
		danceDj979.visible = false;
		danceDj979.setDepth(170331);

		// danceDj938
		const danceDj938 = this.add.image(569.2, 317.1, "dance", "Shape_938");
		danceDj938.setOrigin(0, 0);
		danceDj938.setDepth(170331);

		// danceDj939
		const danceDj939 = this.add.image(567.7, 315.6, "dance", "Shape_939");
		danceDj939.setOrigin(0, 0);
		danceDj939.setDepth(170331);

		// danceDj940
		const danceDj940 = this.add.image(573.8, 317.4, "dance", "Shape_940");
		danceDj940.setOrigin(0, 0);
		danceDj940.setDepth(170331);

		// danceDj941
		const danceDj941 = this.add.image(575.6, 319.2, "dance", "Shape_941");
		danceDj941.setOrigin(0, 0);
		danceDj941.setDepth(170331);

		// danceDj980
		const danceDj980 = this.add.sprite(646, 315.1, "dance", "DefineSprite_980/DefineSprite_980_0001");
		danceDj980.setOrigin(0, 0);
		danceDj980.visible = false;
		danceDj980.setDepth(170331);

		// danceDj942
		const danceDj942 = this.add.image(573.8, 317.5, "dance", "Shape_942");
		danceDj942.setOrigin(0, 0);
		danceDj942.setDepth(170331);

		// danceDj944
		const danceDj944 = this.add.image(671, 315, "dance", "DefineSprite_944");
		danceDj944.setOrigin(0, 0);
		danceDj944.setDepth(170331);

		// danceDj9442
		const danceDj9442 = this.add.image(641, 315, "dance", "DefineSprite_944");
		danceDj9442.setOrigin(0, 0);
		danceDj9442.setDepth(170331);

		// danceDj946
		const danceDj946 = this.add.image(656, 315.1, "dance", "DefineSprite_946");
		danceDj946.setOrigin(0, 0);
		danceDj946.setDepth(170331);

		// danceDj948
		const danceDj948 = this.add.image(554.4, 322, "dance", "DefineSprite_948");
		danceDj948.setOrigin(0, 0);
		danceDj948.setDepth(170331);

		// danceDjBtn
		const danceDjBtn = this.add.image(453.2, 196.5, "dance", "Shape_949");
		danceDjBtn.setOrigin(0, 0);
		danceDjBtn.alpha = 0.001;
		danceDjBtn.setDepth(170331);

		// danceMixerBtn
		const danceMixerBtn = this.add.image(545.8, 310.3, "dance", "Shape_951");
		danceMixerBtn.setOrigin(0, 0);
		danceMixerBtn.alpha = 0.001;
		danceMixerBtn.setDepth(170331);

		// danceDjled
		const danceDjled = this.add.sprite(564.7, 230.4, "dance", "DefineSprite_988/DefineSprite_988_0001");
		danceDjled.setOrigin(0, 0);
		danceDjled.visible = false;
		danceDjled.setDepth(170331);

		// danceDjled984
		const danceDjled984 = this.add.sprite(564.7, 230.4, "dance", "DefineSprite_984/DefineSprite_984_0001");
		danceDjled984.setOrigin(0, 0);
		danceDjled984.visible = false;
		danceDjled984.setDepth(170331);

		// danceDjled987
		const danceDjled987 = this.add.sprite(641, 315, "dance", "DefineSprite_987/DefineSprite_987_0001");
		danceDjled987.setOrigin(0, 0);
		danceDjled987.visible = false;
		danceDjled987.setDepth(170331);

		// danceSpeaker
		const danceSpeaker = this.add.image(281.4, 280.9, "dance", "danceSpeakerIdle0001");
		danceSpeaker.setOrigin(0, 0);
		danceSpeaker.setDepth(209175);

		// danceSpeaker2
		const danceSpeaker2 = this.add.sprite(312.4607, 328.1611, "dance", "danceSpeaker2Idle0001");
		danceSpeaker2.setOrigin(0, 0);
		danceSpeaker2.setDepth(209175);

		// danceSecretspeaker
		const danceSecretspeaker = this.add.sprite(1076.4, 280.9, "dance", "DefineSprite_1000/DefineSprite_1000_0001");
		danceSecretspeaker.setOrigin(0, 0);
		danceSecretspeaker.scaleX = -1;
		danceSecretspeaker.scaleY = 1.002;
		danceSecretspeaker.setDepth(194489);

		// danceBoilerBtn
		const danceBoilerBtn = this.add.image(1045.6, 282.9, "dance", "Shape_998");
		danceBoilerBtn.setOrigin(0, 0);
		danceBoilerBtn.scaleX = -1;
		danceBoilerBtn.alpha = 0.001;
		danceBoilerBtn.setDepth(194489);

		// danceBoilerBtnDownOver
		const danceBoilerBtnDownOver = this.add.image(1076.4, 314.7, "dance", "Shape_997");
		danceBoilerBtnDownOver.setOrigin(0, 0);
		danceBoilerBtnDownOver.scaleX = -1;
		danceBoilerBtnDownOver.visible = false;
		danceBoilerBtnDownOver.setDepth(194489);

		// danceDancetable
		const danceDancetable = this.add.sprite(1016.6, 232, "dance", "DefineSprite_1017/DefineSprite_1017_0001");
		danceDancetable.setOrigin(0, 0);
		danceDancetable.setDepth(238559);

		// danceTableBtn
		const danceTableBtn = this.add.image(1018.1, 232, "dance", "Shape_1007");
		danceTableBtn.setOrigin(0, 0);
		danceTableBtn.alpha = 0.001;
		danceTableBtn.setDepth(238559);

		// danceSpeakerfront02
		const danceSpeakerfront02 = this.add.image(1273.3, 496.3, "dance", "DefineSprite_1020");
		danceSpeakerfront02.setOrigin(0, 0);
		danceSpeakerfront02.scaleX = -1.001;
		danceSpeakerfront02.scaleY = 1.0018;
		danceSpeakerfront02.setDepth(369582);

		// danceSpeakerfront02all1051
		const danceSpeakerfront02all1051 = this.add.sprite(1130.1, 440, "dance", "DefineSprite_1051/DefineSprite_1051_0001");
		danceSpeakerfront02all1051.setOrigin(0, 0);
		danceSpeakerfront02all1051.setDepth(369582);

		// dancePufflejumpBtn
		const dancePufflejumpBtn = this.add.image(1139, 511.9, "dance", "Shape_1029");
		dancePufflejumpBtn.setOrigin(0, 0);
		dancePufflejumpBtn.alpha = 0.001;
		dancePufflejumpBtn.setDepth(369582);

		// danceDisco03states
		const danceDisco03states = this.add.image(120, -60, "dance", "danceDisco03statesIdle0001");
		danceDisco03states.setOrigin(0, 0);
		danceDisco03states.setDepth(230332);

		// danceDanceCatObjBtn
		const danceDanceCatObjBtn = this.add.image(227.4, 320.8, "dance", "Shape_1560");
		danceDanceCatObjBtn.setOrigin(0, 0);
		danceDanceCatObjBtn.alpha = 0.001;
		danceDanceCatObjBtn.setDepth(239142);

		// danceDanceCatObjBtnStates
		const danceDanceCatObjBtnStates = this.add.sprite(223, 319, "dance", "danceDanceCatObjBtnStates0001");
		danceDanceCatObjBtnStates.setOrigin(0, 0);
		danceDanceCatObjBtnStates.setDepth(239142);

		// danceDisco02states2
		const danceDisco02states2 = this.add.image(60.0055, -59.9927, "dance", "danceDisco02states2Idle0001");
		danceDisco02states2.setOrigin(0, 0);
		danceDisco02states2.scaleY = 0.9999;
		danceDisco02states2.setDepth(FOREGROUND_DEPTH);

		// danceDanceCatBtn
		const danceDanceCatBtn = this.add.zone(1438.25, 903.3, 125.3, 107.8);
		danceDanceCatBtn.setDepth(FOREGROUND_DEPTH);

		// danceDanceCatBtnUp
		const danceDanceCatBtnUp = this.add.image(1380.9, 855, "dance", "Shape_1639");
		danceDanceCatBtnUp.setOrigin(0, 0);
		danceDanceCatBtnUp.setDepth(FOREGROUND_DEPTH);

		// danceDanceCatBtnDownOver
		const danceDanceCatBtnDownOver = this.add.image(1375.6, 850.5, "dance", "Shape_1640");
		danceDanceCatBtnDownOver.setOrigin(0, 0);
		danceDanceCatBtnDownOver.visible = false;
		danceDanceCatBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// danceWalkingTrigger
		const danceWalkingTrigger = this.add.image(760, 422, "dance_walking_trigger");
		danceWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 422, "dance_walking_trigger");

		// danceTownExit
		const danceTownExit = this.add.image(154, 484, "dance", "trigger/town");
		danceTownExit.setOrigin(0, 0);
		danceTownExit.alpha = 0.001;
		this.triggers.push([danceTownExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_TOWN, 680, 520);
		}]);

		// danceLoungeExit
		const danceLoungeExit = this.add.image(1256, 654, "dance", "trigger/lounge");
		danceLoungeExit.setOrigin(0, 0);
		danceLoungeExit.alpha = 0.001;
		this.triggers.push([danceLoungeExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_LOUNGE, 860, 600);
		}]);

		// danceBoilerExit
		const danceBoilerExit = this.add.image(928, 283, "dance", "trigger/boiler");
		danceBoilerExit.setOrigin(0, 0);
		danceBoilerExit.alpha = 0.001;
		this.triggers.push([danceBoilerExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_BOILER_ROOM, 1120, 640);
		}]);

		// danceGamedj3kTrigger
		const danceGamedj3kTrigger = this.add.image(467, 248, "dance", "trigger/gamedj3k");
		danceGamedj3kTrigger.setOrigin(0, 0);
		danceGamedj3kTrigger.alpha = 0.001;
		this.triggers.push([danceGamedj3kTrigger, () => {
			onGameTrigger(this, "mixmaster");
		}]);

		// danceGamedanceTrigger
		const danceGamedanceTrigger = this.add.image(992, 451, "dance", "trigger/gamedance");
		danceGamedanceTrigger.setOrigin(0, 0);
		danceGamedanceTrigger.alpha = 0.001;
		this.triggers.push([danceGamedanceTrigger, () => {
			onGameTrigger(this, "dancing");
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceTownBtnDownOverAnimation",
			"phaserAnimationKey": "danceTownBtnDownOverAnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_828/DefineSprite_828_",
			"frames": Array.from({ length: 5 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceForegroundspeakers2Idle",
			"phaserAnimationKey": "danceForegroundspeakers2IdlePlay",
			"textureKey": "dance",
			"framePrefix": "danceForegroundspeakers2Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceForegroundspeakers3Idle",
			"phaserAnimationKey": "danceForegroundspeakers3IdlePlay",
			"textureKey": "dance",
			"framePrefix": "danceForegroundspeakers3Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceForegroundspeakers4Idle",
			"phaserAnimationKey": "danceForegroundspeakers4IdlePlay",
			"textureKey": "dance",
			"framePrefix": "danceForegroundspeakers4Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceForegroundspeakers5Idle",
			"phaserAnimationKey": "danceForegroundspeakers5IdlePlay",
			"textureKey": "dance",
			"framePrefix": "danceForegroundspeakers5Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceStagelights882Animation",
			"phaserAnimationKey": "danceStagelights882AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_882/DefineSprite_882_",
			"frames": Array.from({ length: 80 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceSpeaker2Idle",
			"phaserAnimationKey": "danceSpeaker2IdlePlay",
			"textureKey": "dance",
			"framePrefix": "danceSpeaker2Idle",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceSecretspeakerAnimation",
			"phaserAnimationKey": "danceSecretspeakerAnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_1000/DefineSprite_1000_",
			"frames": Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceSpeakerfront02all1051Animation",
			"phaserAnimationKey": "danceSpeakerfront02all1051AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_1051/DefineSprite_1051_",
			"frames": Array.from({ length: 187 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDanceCatObjBtnDownOver2Animation",
			"phaserAnimationKey": "danceDanceCatObjBtnDownOver2AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_1559/DefineSprite_1559_",
			"frames": Array.from({ length: 7 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj955Animation",
			"phaserAnimationKey": "danceDj955AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_955/DefineSprite_955_",
			"frames": Array.from({ length: 41 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj955Animation2",
			"phaserAnimationKey": "danceDj955Animation2Play",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_955/DefineSprite_955_",
			"frames": Array.from({ length: 21 }, (_, i) => String(i + 21).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj956Animation",
			"phaserAnimationKey": "danceDj956AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_956/DefineSprite_956_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj957Animation",
			"phaserAnimationKey": "danceDj957AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_957/DefineSprite_957_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj959Animation",
			"phaserAnimationKey": "danceDj959AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_959/DefineSprite_959_",
			"frames": Array.from({ length: 37 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj959Animation2",
			"phaserAnimationKey": "danceDj959Animation2Play",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_959/DefineSprite_959_",
			"frames": Array.from({ length: 21 }, (_, i) => String(i + 17).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj976Animation",
			"phaserAnimationKey": "danceDj976AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_976/DefineSprite_976_",
			"frames": Array.from({ length: 23 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj979Animation",
			"phaserAnimationKey": "danceDj979AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_979/DefineSprite_979_",
			"frames": Array.from({ length: 6 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDj980Animation",
			"phaserAnimationKey": "danceDj980AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_980/DefineSprite_980_",
			"frames": Array.from({ length: 23 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDjled984Animation",
			"phaserAnimationKey": "danceDjled984AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_984/DefineSprite_984_",
			"frames": Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDjled984Animation2",
			"phaserAnimationKey": "danceDjled984Animation2Play",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_984/DefineSprite_984_",
			"frames": Array.from({ length: 21 }, (_, i) => String(i + 10).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDjled987Animation",
			"phaserAnimationKey": "danceDjled987AnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_987/DefineSprite_987_",
			"frames": Array.from({ length: 23 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDancetableAnimation",
			"phaserAnimationKey": "danceDancetableAnimationPlay",
			"textureKey": "dance",
			"framePrefix": "DefineSprite_1017/DefineSprite_1017_",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 2).padStart(4, "0")),
			"frameRate": 24,
			"repeat": 0
		});

		this.tweens.add({ targets: danceDancefloor, y: [1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 1026.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 1026.8], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		this.tweens.add({ targets: danceDancefloor3, y: [1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8, 1006.8], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		this.tweens.add({ targets: danceDancefloor4, y: [506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 506.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 986.8, 506.8], duration: 2500, repeat: -1, interpolation: "linear", ease: "Stepped", easeParams: [60] });
		danceForegroundspeakers2.play("danceForegroundspeakers2IdlePlay");
		danceForegroundspeakers3.play("danceForegroundspeakers3IdlePlay");
		danceForegroundspeakers4.play("danceForegroundspeakers4IdlePlay");
		danceForegroundspeakers5.play("danceForegroundspeakers5IdlePlay");
		danceStagelights882.visible = true;
		danceStagelights882.play("danceStagelights882AnimationPlay");
		danceStagelights883.visible = false;
		danceStagelights884.visible = false;
		danceStagelights885.visible = false;
		danceStagelights886.visible = false;
		danceStagelights887.visible = false;
		danceStagelights888.visible = false;
		danceStagelights889.visible = false;
		danceStagelights890.visible = false;
		danceStagelights891.visible = false;
		danceStagelights892.visible = false;
		danceStagelights893.visible = false;
		danceStagelights894.visible = false;
		danceStagelights895.visible = false;
		danceStagelights896.visible = false;
		danceDj907.visible = true;
		danceDj909.visible = true;
		danceDj955.visible = false;
		danceDj911.visible = true;
		danceDj956.visible = false;
		danceDj929.visible = true;
		danceDj931.visible = true;
		danceDj957.visible = false;
		danceDj933.visible = true;
		danceDj958.visible = false;
		danceDj959.visible = false;
		danceDj935.visible = true;
		danceDj9352.visible = true;
		danceDj9353.visible = true;
		danceDj9354.visible = true;
		danceDj9355.visible = true;
		danceDj976.visible = false;
		danceDj937.visible = true;
		danceDj9372.visible = true;
		danceDj979.visible = false;
		danceDj938.visible = true;
		danceDj939.visible = true;
		danceDj940.visible = true;
		danceDj941.visible = true;
		danceDj980.visible = false;
		danceDj942.visible = true;
		danceDj944.visible = true;
		danceDj9442.visible = true;
		danceDj946.visible = true;
		danceDj948.visible = true;
		danceDjled984.visible = false;
		danceDjled987.visible = false;
		danceSpeaker2.play("danceSpeaker2IdlePlay");
		danceSecretspeaker.play("danceSecretspeakerAnimationPlay");
		danceSpeakerfront02all1051.play("danceSpeakerfront02all1051AnimationPlay");
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "danceDanceCatObjBtnStatesOver",
			"phaserAnimationKey": "danceDanceCatObjBtnStatesOverPlay",
			"textureKey": "dance",
			"framePrefix": "danceDanceCatObjBtnStates",
			"frames": ["0002", "0003", "0004", "0005", "0006", "0007", "0008"],
			"frameRate": 24,
			"repeat": 0
		});

		// Creating animations ends here

		// Setting all interactives sprites starts here
		danceTownBtn.setInteractive({ useHandCursor: true });
		danceLoungeBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceDjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceMixerBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		danceBoilerBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceTableBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		dancePufflejumpBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		danceDanceCatObjBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		danceDanceCatBtn.setInteractive({ useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(danceDjBtn, "mixmaster_hint", 525.9, 162);
		addHint(danceTableBtn, "dancing_hint", 1107.9, 356);

		danceTownBtn.on("pointerover", () => {
			danceTownBtnUp.visible = false;
			danceTownBtnUp2.visible = false;
			danceTownBtnDownOver.visible = true;
			danceTownBtnDownOver.play("danceTownBtnDownOverAnimationPlay");
		});

		danceTownBtn.on("pointerout", () => {
			danceTownBtnUp.visible = true;
			danceTownBtnUp2.visible = true;
			danceTownBtnDownOver.visible = false;
			danceTownBtnDownOver.stop();
		});

		danceLoungeBtn.on("pointerover", () => {
			danceLoungeBtnDownOver.visible = true;
		});

		danceLoungeBtn.on("pointerout", () => {
			danceLoungeBtnDownOver.visible = false;
		});

		danceBoilerBtn.on("pointerover", () => {
			danceBoilerBtnDownOver.visible = true;
		});

		danceBoilerBtn.on("pointerout", () => {
			danceBoilerBtnDownOver.visible = false;
		});



		danceDanceCatBtn.on("pointerover", () => {
			danceDanceCatBtnUp.visible = false;
			danceDanceCatBtnDownOver.visible = true;
		});

		danceDanceCatBtn.on("pointerout", () => {
			danceDanceCatBtnUp.visible = true;
			danceDanceCatBtnDownOver.visible = false;
		});

		danceDjBtn.on("pointerout", () => {
			danceDj.setFrame("DefineSprite_981/DefineSprite_981_0001");
			danceDj907.visible = true;
			danceDj909.visible = true;
			danceDj955.visible = false;
			danceDj955.chain();
			danceDj955.stop();
			danceDj911.visible = true;
			danceDj956.visible = false;
			danceDj956.stop();
			danceDj929.visible = true;
			danceDj931.visible = true;
			danceDj957.visible = false;
			danceDj957.stop();
			danceDj933.visible = true;
			danceDj958.visible = false;
			danceDj959.visible = false;
			danceDj959.chain();
			danceDj959.stop();
			danceDj935.visible = true;
			danceDj9352.visible = true;
			danceDj9353.visible = true;
			danceDj9354.visible = true;
			danceDj9355.visible = true;
			danceDj976.visible = false;
			danceDj976.stop();
			danceDj937.visible = true;
			danceDj9372.visible = true;
			danceDj979.visible = false;
			danceDj979.stop();
			danceDj938.visible = true;
			danceDj939.visible = true;
			danceDj940.visible = true;
			danceDj941.visible = true;
			danceDj980.visible = false;
			danceDj980.stop();
			danceDj942.visible = true;
			danceDj944.visible = true;
			danceDj9442.visible = true;
			danceDj946.visible = true;
			danceDj948.visible = true;
			danceDjled.setFrame("DefineSprite_988/DefineSprite_988_0001");
			danceDjled984.visible = false;
			danceDjled984.chain();
			danceDjled984.stop();
			danceDjled987.visible = false;
			danceDjled987.stop();
		});

		danceDjBtn.on("pointerover", () => {
			danceDj.setFrame("DefineSprite_981/DefineSprite_981_0002");
			danceDj907.visible = true;
			danceDj909.visible = false;
			danceDj955.visible = true;
			danceDj955.chain();
			danceDj955.play("danceDj955AnimationPlay");
			danceDj955.chain("danceDj955Animation2Play");
			danceDj911.visible = false;
			danceDj956.visible = true;
			danceDj956.play("danceDj956AnimationPlay");
			danceDj929.visible = true;
			danceDj931.visible = false;
			danceDj957.visible = true;
			danceDj957.play("danceDj957AnimationPlay");
			danceDj933.visible = false;
			danceDj958.visible = true;
			danceDj959.visible = true;
			danceDj959.chain();
			danceDj959.play("danceDj959AnimationPlay");
			danceDj959.chain("danceDj959Animation2Play");
			danceDj935.visible = false;
			danceDj9352.visible = false;
			danceDj9353.visible = false;
			danceDj9354.visible = false;
			danceDj9355.visible = false;
			danceDj976.visible = true;
			danceDj976.play("danceDj976AnimationPlay");
			danceDj937.visible = false;
			danceDj9372.visible = false;
			danceDj979.visible = true;
			danceDj979.play("danceDj979AnimationPlay");
			danceDj938.visible = false;
			danceDj939.visible = false;
			danceDj940.visible = false;
			danceDj941.visible = false;
			danceDj980.visible = true;
			danceDj980.play("danceDj980AnimationPlay");
			danceDj942.visible = false;
			danceDj944.visible = false;
			danceDj9442.visible = false;
			danceDj946.visible = false;
			danceDj948.visible = true;
			danceDjled.setFrame("DefineSprite_988/DefineSprite_988_0002");
			danceDjled984.visible = true;
			danceDjled984.chain();
			danceDjled984.play("danceDjled984AnimationPlay");
			danceDjled984.chain("danceDjled984Animation2Play");
			danceDjled987.visible = true;
			danceDjled987.play("danceDjled987AnimationPlay");
		});

		danceTableBtn.on("pointerout", () => {
			danceDancetable.stop();
			danceDancetable.setFrame("DefineSprite_1017/DefineSprite_1017_0001");
		});

		danceTableBtn.on("pointerover", () => {
			danceDancetable.play("danceDancetableAnimationPlay");
		});

		danceTownBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(220, 540);
		});

		danceLoungeBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1360, 710);
		});

		danceBoilerBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(960, 420);
		});

		danceDanceCatBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DANCE);
		});

		danceDanceCatObjBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_DANCE);
		});

		danceDjBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(520, 300);
		});

		danceMixerBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(660, 320);
		});

		danceTableBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1050, 540);
		});
		danceDanceCatObjBtn.on("pointerover", () => {
			danceDanceCatObjBtnStates.play("danceDanceCatObjBtnStatesOverPlay");
		});

		danceDanceCatObjBtn.on("pointerout", () => {
			danceDanceCatObjBtnStates.stop();
			danceDanceCatObjBtnStates.setFrame("danceDanceCatObjBtnStates0001");
		});

		danceDjBtn.on("pointerover", () => {
			danceDjOutline.visible = true;
		});

		danceDjBtn.on("pointerout", () => {
			danceDjOutline.visible = false;
		});

		danceTableBtn.on("pointerover", () => {
			danceDanceposterOutline.visible = true;
		});

		danceTableBtn.on("pointerout", () => {
			danceDanceposterOutline.visible = false;
		});
		// All interactive events end here

		playMusic(this, "dance_music");

		super.createContent(360, 560);
	}
}
