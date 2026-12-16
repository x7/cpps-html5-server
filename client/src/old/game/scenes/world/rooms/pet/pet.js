import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { RoomScene, FOREGROUND_DEPTH } from '../roomScene.js';
import { createCollisionMap, playMusic } from '../roomSceneHelper.js';
import { SCENE_CATALOG_ADOPT, SCENE_CATALOG_PETS, SCENE_ROOM_PET_SHOP, SCENE_ROOM_PLAZA } from '../../../sceneNames.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { onGameTrigger } from '../../triggers/gameTrigger.js';
import { addHint } from '../../../hintHelper.js';

export class PetShopScene extends RoomScene {
	constructor() {
		super(SCENE_ROOM_PET_SHOP, "Pet Shop");
	}

	init(data) {
		super.init(data);
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "pet",
			paths: ["assets/world/rooms/pet/pet.json"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.IMAGE,
			name: "pet_walking_trigger",
			paths: ["assets/world/rooms/pet/pet_walking_trigger.png"]
		});

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: "pet_music",
			paths: ["assets/world/rooms/pet/pet_music.mp3"]
		});
	}

	createContent() {
		// petMorebg
		const petMorebg = this.add.image(-5, -6, "pet", "petMorebgIdle0001");
		petMorebg.setOrigin(0, 0);

		// petBackground37
		const petBackground37 = this.add.image(3.9, 72.6, "pet", "Shape_37");
		petBackground37.setOrigin(0, 0);

		// petBackground38
		const petBackground38 = this.add.image(13.6, 351.7, "pet", "Shape_38");
		petBackground38.setOrigin(0, 0);

		// petBackground39
		const petBackground39 = this.add.image(22.5, 259.9, "pet", "Shape_39");
		petBackground39.setOrigin(0, 0);

		// petBackground40
		const petBackground40 = this.add.image(-0.1, 574.3, "pet", "Shape_40");
		petBackground40.setOrigin(0, 0);

		// petBackground53
		const petBackground53 = this.add.sprite(16.107, 292.0834, "pet", "DefineSprite_53/DefineSprite_53_0001");
		petBackground53.setOrigin(0, 0);

		// petCageblackBtn
		const petCageblackBtn = this.add.image(16.107, 292.0834, "pet", "Shape_44");
		petCageblackBtn.setOrigin(0, 0);
		petCageblackBtn.scaleX = 1.4399;
		petCageblackBtn.scaleY = 0.6706;
		petCageblackBtn.alpha = 0.001;

		// petBackground207
		const petBackground207 = this.add.sprite(368, 281.8731, "pet", "DefineSprite_207/DefineSprite_207_0001");
		petBackground207.setOrigin(0, 0);
		petBackground207.visible = false;

		// petBackground207206
		const petBackground207206 = this.add.sprite(368, 281.8731, "pet", "DefineSprite_206/DefineSprite_206_0001");
		petBackground207206.setOrigin(0, 0);
		petBackground207206.visible = false;

		// petBackground20791
		const petBackground20791 = this.add.image(368, 318.6, "pet", "DefineSprite_91");
		petBackground20791.setOrigin(0, 0);
		petBackground20791.visible = false;

		// petBackground2079154
		const petBackground2079154 = this.add.image(388.4297, 361.7984, "pet", "Shape_54");
		petBackground2079154.setOrigin(0, 0);

		// petBackground2079159
		const petBackground2079159 = this.add.sprite(389.6202, 376.5034, "pet", "DefineSprite_59/DefineSprite_59_0001");
		petBackground2079159.setOrigin(0, 0);

		// petBackground2079160
		const petBackground2079160 = this.add.image(395.076, 394.1887, "pet", "Shape_60");
		petBackground2079160.setOrigin(0, 0);
		petBackground2079160.scaleX = 0.085;
		petBackground2079160.scaleY = 0.085;

		// petBackground2079161
		const petBackground2079161 = this.add.image(470.3222, 347.1924, "pet", "Shape_61");
		petBackground2079161.setOrigin(0, 0);

		// petBackground2079162
		const petBackground2079162 = this.add.image(466.3226, 333.6924, "pet", "Shape_62");
		petBackground2079162.setOrigin(0, 0);
		petBackground2079162.setTint(0xad5fc7);

		// petBackground2079167
		const petBackground2079167 = this.add.sprite(479.3214, 348.316, "pet", "DefineSprite_67/DefineSprite_67_0001");
		petBackground2079167.setOrigin(0, 0);

		// petBackground2079168
		const petBackground2079168 = this.add.image(482.7911, 370.9473, "pet", "Shape_68");
		petBackground2079168.setOrigin(0, 0);

		// petBackground2079169
		const petBackground2079169 = this.add.image(434.5524, 366.4626, "pet", "Shape_69");
		petBackground2079169.setOrigin(0, 0);

		// petBackground2079173
		const petBackground2079173 = this.add.sprite(436.0413, 383.7509, "pet", "DefineSprite_73/DefineSprite_73_0001");
		petBackground2079173.setOrigin(0, 0);

		// petBackground20791602
		const petBackground20791602 = this.add.image(442.3717, 404.5691, "pet", "Shape_60");
		petBackground20791602.setOrigin(0, 0);
		petBackground20791602.scaleX = 0.1;
		petBackground20791602.scaleY = 0.1;

		// petBackground2079174
		const petBackground2079174 = this.add.image(516.3222, 355.1924, "pet", "Shape_74");
		petBackground2079174.setOrigin(0, 0);

		// petBackground20791622
		const petBackground20791622 = this.add.image(512.3226, 341.6924, "pet", "Shape_62");
		petBackground20791622.setOrigin(0, 0);
		petBackground20791622.setTint(0x33cc00);

		// petBackground2079176
		const petBackground2079176 = this.add.sprite(526.1613, 359.2831, "pet", "DefineSprite_76/DefineSprite_76_0001");
		petBackground2079176.setOrigin(0, 0);

		// petBackground2079177
		const petBackground2079177 = this.add.image(522.2917, 378.5465, "pet", "Shape_77");
		petBackground2079177.setOrigin(0, 0);

		// petBackground2079178
		const petBackground2079178 = this.add.image(529.5476, 384.4626, "pet", "Shape_78");
		petBackground2079178.setOrigin(0, 0);
		petBackground2079178.scaleX = -0.1;
		petBackground2079178.scaleY = 0.1;

		// petBackground2079182
		const petBackground2079182 = this.add.sprite(528.0587, 401.7509, "pet", "DefineSprite_82/DefineSprite_82_0001");
		petBackground2079182.setOrigin(0, 0);
		petBackground2079182.scaleX = -0.1;
		petBackground2079182.scaleY = 0.1;

		// petBackground20791603
		const petBackground20791603 = this.add.image(521.7283, 422.5691, "pet", "Shape_60");
		petBackground20791603.setOrigin(0, 0);
		petBackground20791603.scaleX = -0.1;
		petBackground20791603.scaleY = 0.1;

		// petBackground2079183
		const petBackground2079183 = this.add.image(612.5115, 360.3734, "pet", "Shape_83");
		petBackground2079183.setOrigin(0, 0);
		petBackground2079183.scaleX = -0.0995;
		petBackground2079183.scaleY = 0.0996;

		// petBackground2079187
		const petBackground2079187 = this.add.sprite(614.009, 378.0739, "pet", "DefineSprite_87/DefineSprite_87_0001");
		petBackground2079187.setOrigin(0, 0);
		petBackground2079187.scaleX = -0.0995;
		petBackground2079187.scaleY = 0.0996;

		// petBackground2079188
		const petBackground2079188 = this.add.image(610.0239, 399.5438, "pet", "Shape_88");
		petBackground2079188.setOrigin(0, 0);
		petBackground2079188.scaleX = -0.0995;
		petBackground2079188.scaleY = 0.0996;

		// petBackground2079190
		const petBackground2079190 = this.add.image(368, 318.6, "pet", "DefineSprite_90");
		petBackground2079190.setOrigin(0, 0);

		// petPenBtn
		const petPenBtn = this.add.image(370.6, 292.3, "pet", "Shape_92");
		petPenBtn.setOrigin(0, 0);
		petPenBtn.alpha = 0.001;

		// petBackground237
		const petBackground237 = this.add.sprite(105.2828, -8.3, "pet", "DefineSprite_237/DefineSprite_237_0001");
		petBackground237.setOrigin(0, 0);
		petBackground237.visible = false;

		// petBackground237211
		const petBackground237211 = this.add.image(275.5997, 83.3005, "pet", "DefineSprite_211");
		petBackground237211.setOrigin(0, 0);
		petBackground237211.visible = false;

		// petBackground237217
		const petBackground237217 = this.add.sprite(243.8586, 84.6401, "pet", "DefineSprite_217/DefineSprite_217_0001");
		petBackground237217.setOrigin(0, 0);
		petBackground237217.visible = false;

		// petBackground237225
		const petBackground237225 = this.add.sprite(105.2828, -8.3, "pet", "DefineSprite_225/DefineSprite_225_0001");
		petBackground237225.setOrigin(0, 0);
		petBackground237225.visible = false;

		// petBackground237227
		const petBackground237227 = this.add.image(124.8226, 33.3005, "pet", "DefineSprite_227");
		petBackground237227.setOrigin(0, 0);
		petBackground237227.visible = false;

		// petBackground237235
		const petBackground237235 = this.add.sprite(119.1999, -6.9, "pet", "DefineSprite_235/DefineSprite_235_0001");
		petBackground237235.setOrigin(0, 0);
		petBackground237235.visible = false;

		// petBackground237236
		const petBackground237236 = this.add.sprite(118.7, -6.9, "pet", "DefineSprite_236/DefineSprite_236_0001");
		petBackground237236.setOrigin(0, 0);
		petBackground237236.visible = false;

		// petBackground237211208
		const petBackground237211208 = this.add.image(278.9, 126.2, "pet", "Shape_208");
		petBackground237211208.setOrigin(0, 0);

		// petBackground237211209
		const petBackground237211209 = this.add.image(281.3222, 101.1924, "pet", "Shape_209");
		petBackground237211209.setOrigin(0, 0);

		// petBackground23721162
		const petBackground23721162 = this.add.image(277.3226, 87.6924, "pet", "Shape_62");
		petBackground23721162.setOrigin(0, 0);
		petBackground23721162.setTint(0xed4545);

		// petBackground23721176
		const petBackground23721176 = this.add.sprite(291.1613, 105.2831, "pet", "DefineSprite_76/DefineSprite_76_0001");
		petBackground23721176.setOrigin(0, 0);

		// petBackground23721177
		const petBackground23721177 = this.add.image(287.2917, 124.5465, "pet", "Shape_77");
		petBackground23721177.setOrigin(0, 0);

		// petBackground210
		const petBackground210 = this.add.image(275.5997, 83.3005, "pet", "Shape_44");
		petBackground210.setOrigin(0, 0);
		petBackground210.scaleX = 0.6;
		petBackground210.scaleY = 0.3529;
		petBackground210.alpha = 0.001;

		// petBackground250
		const petBackground250 = this.add.image(553.1, 217.5, "pet", "Shape_249");
		petBackground250.setOrigin(0, 0);
		petBackground250.alpha = 0.001;

		// petBackground250Up
		const petBackground250Up = this.add.image(558.3222, 230.3924, "pet", "Shape_238");
		petBackground250Up.setOrigin(0, 0);

		// petBackground250DownOver
		const petBackground250DownOver = this.add.sprite(552.3029, 164.6172, "pet", "DefineSprite_248/DefineSprite_248_0001");
		petBackground250DownOver.setOrigin(0, 0);
		petBackground250DownOver.visible = false;

		// petBackground250Up2
		const petBackground250Up2 = this.add.image(554.3226, 216.8924, "pet", "Shape_62");
		petBackground250Up2.setOrigin(0, 0);
		petBackground250Up2.setTint(0xffff00);

		// petBackground250Up3
		const petBackground250Up3 = this.add.sprite(568.1613, 234.4831, "pet", "DefineSprite_76/DefineSprite_76_0001");
		petBackground250Up3.setOrigin(0, 0);

		// petBackground250Up4
		const petBackground250Up4 = this.add.image(564.2917, 253.7465, "pet", "Shape_77");
		petBackground250Up4.setOrigin(0, 0);

		// petBackground255
		const petBackground255 = this.add.image(1382.3, 304.4, "pet", "DefineSprite_255");
		petBackground255.setOrigin(0, 0);

		// petPlazaBtn
		const petPlazaBtn = this.add.image(637, 51, "pet", "Shape_258");
		petPlazaBtn.setOrigin(0, 0);
		petPlazaBtn.alpha = 0.001;
		petPlazaBtn.setDepth(109451);

		// petPlazaBtnDownOver
		const petPlazaBtnDownOver = this.add.image(806.4, 57.1, "pet", "Shape_257");
		petPlazaBtnDownOver.setOrigin(0, 0);
		petPlazaBtnDownOver.visible = false;
		petPlazaBtnDownOver.setDepth(109451);

		// petRoundupBtn
		const petRoundupBtn = this.add.image(1311, 163, "pet", "Shape_261");
		petRoundupBtn.setOrigin(0, 0);
		petRoundupBtn.alpha = 0.001;
		petRoundupBtn.setDepth(81655);

		// petRoundupBtnDownOver
		const petRoundupBtnDownOver = this.add.image(1346.7, 183.9, "pet", "Shape_260");
		petRoundupBtnDownOver.setOrigin(0, 0);
		petRoundupBtnDownOver.visible = false;
		petRoundupBtnDownOver.setDepth(81655);

		// petRoundupBtnDownOver2
		const petRoundupBtnDownOver2 = this.add.image(1387.1135, 297.1507, "pet", "Shape_251");
		petRoundupBtnDownOver2.setOrigin(0, 0);
		petRoundupBtnDownOver2.scaleX = 0.9991;
		petRoundupBtnDownOver2.scaleY = 0.9991;
		petRoundupBtnDownOver2.angle = -16.2705;
		petRoundupBtnDownOver2.visible = false;
		petRoundupBtnDownOver2.setDepth(81655);

		// petRoundupBtnDownOver3
		const petRoundupBtnDownOver3 = this.add.image(1389.5524, 437.5626, "pet", "Shape_69");
		petRoundupBtnDownOver3.setOrigin(0, 0);
		petRoundupBtnDownOver3.visible = false;
		petRoundupBtnDownOver3.setDepth(81655);

		// petRoundupBtnDownOver4
		const petRoundupBtnDownOver4 = this.add.sprite(1391.0413, 454.8509, "pet", "DefineSprite_73/DefineSprite_73_0001");
		petRoundupBtnDownOver4.setOrigin(0, 0);
		petRoundupBtnDownOver4.visible = false;
		petRoundupBtnDownOver4.setDepth(81655);

		// petRoundupBtnDownOver5
		const petRoundupBtnDownOver5 = this.add.image(1397.3717, 475.6691, "pet", "Shape_60");
		petRoundupBtnDownOver5.setOrigin(0, 0);
		petRoundupBtnDownOver5.scaleX = 0.1;
		petRoundupBtnDownOver5.scaleY = 0.1;
		petRoundupBtnDownOver5.visible = false;
		petRoundupBtnDownOver5.setDepth(81655);

		// pet300
		const pet300 = this.add.sprite(245.2, 233.7, "pet", "DefineSprite_300/DefineSprite_300_0001");
		pet300.setOrigin(0, 0);
		pet300.visible = false;
		pet300.setDepth(210157);

		// petFishbowl
		const petFishbowl = this.add.sprite(246, 237, "pet", "petFishbowl0001");
		petFishbowl.setOrigin(0, 0);
		petFishbowl.setDepth(210157);

		// petFishbowlBtn
		const petFishbowlBtn = this.add.image(245.1001, 324.0995, "pet", "Shape_44");
		petFishbowlBtn.setOrigin(0, 0);
		petFishbowlBtn.scaleX = 1.42;
		petFishbowlBtn.scaleY = 0.6353;
		petFishbowlBtn.alpha = 0.001;
		petFishbowlBtn.setDepth(210157);

		// pet303
		const pet303 = this.add.image(58, 404.7, "pet", "DefineSprite_303");
		pet303.setOrigin(0, 0);
		pet303.setDepth(289090);

		// petDoghouse305
		const petDoghouse305 = this.add.image(140.3, 488.1, "pet", "DefineSprite_305");
		petDoghouse305.setOrigin(0, 0);
		petDoghouse305.setDepth(321139);

		// pet325
		const pet325 = this.add.sprite(14, 465.9, "pet", "DefineSprite_325/DefineSprite_325_0001");
		pet325.setOrigin(0, 0);
		pet325.visible = false;
		pet325.setDepth(350090);

		// pet325308
		const pet325308 = this.add.image(14, 563, "pet", "DefineSprite_308");
		pet325308.setOrigin(0, 0);
		pet325308.setDepth(350090);

		// pet325315
		const pet325315 = this.add.sprite(153.118, 527.4534, "pet", "DefineSprite_315/DefineSprite_315_0001");
		pet325315.setOrigin(0, 0);
		pet325315.setDepth(350090);

		// pet325324
		const pet325324 = this.add.sprite(237.7347, 465.8819, "pet", "DefineSprite_324/DefineSprite_324_0001");
		pet325324.setOrigin(0, 0);
		pet325324.scaleX = -0.8644;
		pet325324.scaleY = 0.7604;
		pet325324.angle = -0.3125;
		pet325324.visible = false;
		pet325324.setDepth(350090);

		// petOrangejumpBtn
		const petOrangejumpBtn = this.add.image(153.3, 524.5, "pet", "Shape_316");
		petOrangejumpBtn.setOrigin(0, 0);
		petOrangejumpBtn.alpha = 0.001;
		petOrangejumpBtn.setDepth(350090);

		// pet327
		const pet327 = this.add.image(54.2, 724.7, "pet", "DefineSprite_327");
		pet327.setOrigin(0, 0);
		pet327.setDepth(390090);

		// pet330
		const pet330 = this.add.image(1354.2, 490.2, "pet", "DefineSprite_330");
		pet330.setOrigin(0, 0);
		pet330.setDepth(300713);

		// pet350
		const pet350 = this.add.sprite(1339.7, 483.7, "pet", "DefineSprite_350/DefineSprite_350_0001");
		pet350.setOrigin(0, 0);
		pet350.setDepth(340710);

		// petFeedgreenBtn
		const petFeedgreenBtn = this.add.image(1416.4, 542.1, "pet", "Shape_44");
		petFeedgreenBtn.setOrigin(0, 0);
		petFeedgreenBtn.alpha = 0.001;
		petFeedgreenBtn.setDepth(340710);

		// pet354
		const pet354 = this.add.image(54.8, 777.2, "pet", "DefineSprite_354");
		pet354.setOrigin(0, 0);
		pet354.setDepth(427089);

		// pet356
		const pet356 = this.add.image(1001.2, 262.2, "pet", "DefineSprite_356");
		pet356.setOrigin(0, 0);
		pet356.setDepth(219540);

		// pet3562
		const pet3562 = this.add.image(1001.2, 262.2, "pet", "DefineSprite_356");
		pet3562.setOrigin(0, 0);
		pet3562.setDepth(219540);

		// pet358
		const pet358 = this.add.image(992, 409.2, "pet", "DefineSprite_358");
		pet358.setOrigin(0, 0);
		pet358.setDepth(246549);

		// petAdoptBtn
		const petAdoptBtn = this.add.image(1329.1, 808, "pet", "Shape_367");
		petAdoptBtn.setOrigin(0, 0);
		petAdoptBtn.alpha = 0.001;
		petAdoptBtn.setDepth(FOREGROUND_DEPTH);

		// petAdoptBtnDownOver
		const petAdoptBtnDownOver = this.add.image(1329.1, 808, "pet", "Shape_367");
		petAdoptBtnDownOver.setOrigin(0, 0);
		petAdoptBtnDownOver.visible = false;
		petAdoptBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// petAdoptBtnUp
		const petAdoptBtnUp = this.add.image(1370, 808, "pet", "Shape_366");
		petAdoptBtnUp.setOrigin(0, 0);
		petAdoptBtnUp.setDepth(FOREGROUND_DEPTH);

		// petPetsBtn
		const petPetsBtn = this.add.image(1329.1, 688, "pet", "Shape_370");
		petPetsBtn.setOrigin(0, 0);
		petPetsBtn.alpha = 0.001;
		petPetsBtn.setDepth(FOREGROUND_DEPTH);

		// petPetsBtnDownOver
		const petPetsBtnDownOver = this.add.image(1329.1, 688, "pet", "Shape_370");
		petPetsBtnDownOver.setOrigin(0, 0);
		petPetsBtnDownOver.visible = false;
		petPetsBtnDownOver.setDepth(FOREGROUND_DEPTH);

		// petPetsBtnUp
		const petPetsBtnUp = this.add.image(1370, 688, "pet", "Shape_369");
		petPetsBtnUp.setOrigin(0, 0);
		petPetsBtnUp.setDepth(FOREGROUND_DEPTH);

		// petWalkingTrigger
		const petWalkingTrigger = this.add.image(760, 480, "pet_walking_trigger");
		petWalkingTrigger.alpha = 0.001;
		this.collisionMap = createCollisionMap(this, 760, 480, "pet_walking_trigger");

		// petRoundupTrigger
		const petRoundupTrigger = this.add.image(1217.1123, 436.6385, "pet", "DefineSprite_360");
		petRoundupTrigger.setOrigin(0, 0);
		petRoundupTrigger.alpha = 0.001;
		this.triggers.push([petRoundupTrigger, () => {
			onGameTrigger(this, "roundup");
		}]);

		// petPlazaExit
		const petPlazaExit = this.add.image(605.1187, 336.6514, "pet", "DefineSprite_362");
		petPlazaExit.setOrigin(0, 0);
		petPlazaExit.alpha = 0.001;
		this.triggers.push([petPlazaExit, () => {
			onJoinRoomTrigger(this, SCENE_ROOM_PLAZA, 384, 620);
		}]);

		// petAdoptTrigger
		const petAdoptTrigger = this.add.image(342.0161, 343.9058, "pet", "DefineSprite_364");
		petAdoptTrigger.setOrigin(0, 0);
		petAdoptTrigger.alpha = 0.001;
		this.triggers.push([petAdoptTrigger, () => {
			this.sceneManager.launch(SCENE_CATALOG_ADOPT);
		}]);

		// Creating animations starts here
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground53Animation",
			"phaserAnimationKey": "petBackground53AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_53/DefineSprite_53_",
			"frames": Array.from({ length: 236 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079159Animation",
			"phaserAnimationKey": "petBackground2079159AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_59/DefineSprite_59_",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079167Animation",
			"phaserAnimationKey": "petBackground2079167AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_67/DefineSprite_67_",
			"frames": Array.from({ length: 62 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079173Animation",
			"phaserAnimationKey": "petBackground2079173AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_73/DefineSprite_73_",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079176Animation",
			"phaserAnimationKey": "petBackground2079176AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_76/DefineSprite_76_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079182Animation",
			"phaserAnimationKey": "petBackground2079182AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_82/DefineSprite_82_",
			"frames": Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground2079187Animation",
			"phaserAnimationKey": "petBackground2079187AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_87/DefineSprite_87_",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground23721176Animation",
			"phaserAnimationKey": "petBackground23721176AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_76/DefineSprite_76_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground250DownOverAnimation",
			"phaserAnimationKey": "petBackground250DownOverAnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_248/DefineSprite_248_",
			"frames": Array.from({ length: 11 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground250Up3Animation",
			"phaserAnimationKey": "petBackground250Up3AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_76/DefineSprite_76_",
			"frames": Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petRoundupBtnDownOver4Animation",
			"phaserAnimationKey": "petRoundupBtnDownOver4AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_73/DefineSprite_73_",
			"frames": Array.from({ length: 54 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "pet325315Animation",
			"phaserAnimationKey": "pet325315AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_315/DefineSprite_315_",
			"frames": Array.from({ length: 96 }, (_, i) => String(i + 1).padStart(4, "0")),
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petBackground207206Animation",
			"phaserAnimationKey": "petBackground207206AnimationPlay",
			"textureKey": "pet",
			"framePrefix": "DefineSprite_206/DefineSprite_206_",
			"frames": [...Array.from({ length: 89 }, (_, i) => String(i + 1).padStart(4, "0")), ...Array.from({ length: 1 }, (_, i) => String(i + 78).padStart(4, "0"))],
			"frameRate": 24,
			"repeat": 0
		});

		petBackground53.play("petBackground53AnimationPlay");
		petBackground207206.visible = false;
		petBackground2079154.visible = true;
		petBackground2079159.visible = true;
		petBackground2079159.play("petBackground2079159AnimationPlay");
		petBackground2079160.visible = true;
		petBackground2079161.visible = true;
		petBackground2079162.visible = true;
		petBackground2079167.visible = true;
		petBackground2079167.play("petBackground2079167AnimationPlay");
		petBackground2079168.visible = true;
		petBackground2079169.visible = true;
		petBackground2079173.visible = true;
		petBackground2079173.play("petBackground2079173AnimationPlay");
		petBackground20791602.visible = true;
		petBackground2079174.visible = true;
		petBackground20791622.visible = true;
		petBackground2079176.visible = true;
		petBackground2079176.play("petBackground2079176AnimationPlay");
		petBackground2079177.visible = true;
		petBackground2079178.visible = true;
		petBackground2079182.visible = true;
		petBackground2079182.play("petBackground2079182AnimationPlay");
		petBackground20791603.visible = true;
		petBackground2079183.visible = true;
		petBackground2079187.visible = true;
		petBackground2079187.play("petBackground2079187AnimationPlay");
		petBackground2079188.visible = true;
		petBackground2079190.visible = true;
		petBackground2079154.visible = true;
		petBackground2079159.visible = true;
		petBackground2079159.play("petBackground2079159AnimationPlay");
		petBackground2079160.visible = true;
		petBackground2079161.visible = true;
		petBackground2079162.visible = true;
		petBackground2079167.visible = true;
		petBackground2079167.play("petBackground2079167AnimationPlay");
		petBackground2079168.visible = true;
		petBackground2079169.visible = true;
		petBackground2079173.visible = true;
		petBackground2079173.play("petBackground2079173AnimationPlay");
		petBackground20791602.visible = true;
		petBackground2079174.visible = true;
		petBackground20791622.visible = true;
		petBackground2079176.visible = true;
		petBackground2079176.play("petBackground2079176AnimationPlay");
		petBackground2079177.visible = true;
		petBackground2079178.visible = true;
		petBackground2079182.visible = true;
		petBackground2079182.play("petBackground2079182AnimationPlay");
		petBackground20791603.visible = true;
		petBackground2079183.visible = true;
		petBackground2079187.visible = true;
		petBackground2079187.play("petBackground2079187AnimationPlay");
		petBackground2079188.visible = true;
		petBackground2079190.visible = true;
		petBackground237211208.visible = true;
		petBackground237211209.visible = true;
		petBackground23721162.visible = true;
		petBackground23721176.visible = true;
		petBackground23721176.play("petBackground23721176AnimationPlay");
		petBackground23721177.visible = true;
		petBackground237217.visible = false;
		petBackground237225.visible = false;
		petBackground237227.visible = false;
		petBackground237235.visible = false;
		petBackground237236.visible = false;
		petBackground237211208.visible = true;
		petBackground237211209.visible = true;
		petBackground23721162.visible = true;
		petBackground23721176.visible = true;
		petBackground23721176.play("petBackground23721176AnimationPlay");
		petBackground23721177.visible = true;
		petBackground250Up3.play("petBackground250Up3AnimationPlay");
		pet325308.visible = true;
		pet325315.visible = true;
		pet325315.play("pet325315AnimationPlay");
		pet325324.visible = false;
		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petFishbowlSwim",
			"phaserAnimationKey": "petFishbowlSwimPlay",
			"textureKey": "pet",
			"framePrefix": "petFishbowl",
			"frames": ["0001", "0002", "0003", "0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011", "0012", "0013", "0014", "0015", "0016", "0017", "0018", "0019", "0020", "0021", "0022", "0023", "0024", "0025", "0026", "0027", "0028", "0029", "0030", "0031", "0032", "0033", "0034", "0035", "0036", "0037", "0038", "0039", "0040", "0041", "0042", "0043", "0044", "0045", "0046", "0047", "0048", "0049", "0050", "0051", "0052", "0053", "0054", "0055", "0056", "0057", "0058", "0059", "0060", "0061", "0062", "0063", "0064", "0065", "0066", "0067", "0068", "0069", "0070", "0071", "0072", "0073", "0074", "0075", "0076", "0077", "0078", "0079", "0080", "0081", "0082", "0083", "0084", "0085", "0086", "0087", "0088", "0089", "0090", "0091", "0092", "0093", "0094", "0095"],
			"frameRate": 24,
			"repeat": -1
		});

		createAnimation({
			"scene": this,
			"logicalAnimationKey": "petFishbowlJump",
			"phaserAnimationKey": "petFishbowlJumpPlay",
			"textureKey": "pet",
			"framePrefix": "petFishbowl",
			"frames": ["0096", "0097", "0098", "0099", "0100", "0101", "0102", "0103", "0104", "0105", "0106", "0107", "0108", "0109", "0110", "0111", "0112", "0113", "0114", "0115", "0116", "0117", "0118", "0119", "0120", "0121", "0122", "0123", "0124", "0125", "0126"],
			"frameRate": 24,
			"repeat": 0
		});

		petFishbowl.play("petFishbowlSwimPlay");

		// Creating animations ends here

		// Setting all interactives sprites starts here
		petCageblackBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		petPenBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		petBackground210.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petBackground250.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petPlazaBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petRoundupBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petFishbowlBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		petOrangejumpBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petFeedgreenBtn.setInteractive({ pixelPerfect: true, useHandCursor: false });
		petAdoptBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		petPetsBtn.setInteractive({ pixelPerfect: true, useHandCursor: true });
		// Setting all interactives sprites ends here

		// All interactive events start here
		addHint(petRoundupBtn, "roundup_hint", 1422, 288.1);

		petBackground250.on("pointerover", () => {
			petBackground250Up.visible = false;
			petBackground250Up2.visible = false;
			petBackground250Up3.visible = false;
			petBackground250Up4.visible = false;
			petBackground250DownOver.visible = true;
			petBackground250DownOver.play("petBackground250DownOverAnimationPlay");
		});

		petBackground250.on("pointerout", () => {
			petBackground250Up.visible = true;
			petBackground250Up2.visible = true;
			petBackground250Up3.visible = true;
			petBackground250Up4.visible = true;
			petBackground250DownOver.visible = false;
			petBackground250DownOver.stop();
		});

		petPlazaBtn.on("pointerover", () => {
			petPlazaBtnDownOver.visible = true;
		});

		petPlazaBtn.on("pointerout", () => {
			petPlazaBtnDownOver.visible = false;
		});

		petRoundupBtn.on("pointerover", () => {
			petRoundupBtnDownOver.visible = true;
			petRoundupBtnDownOver2.visible = true;
			petRoundupBtnDownOver3.visible = true;
			petRoundupBtnDownOver4.visible = true;
			petRoundupBtnDownOver4.play("petRoundupBtnDownOver4AnimationPlay");
			petRoundupBtnDownOver5.visible = true;
		});

		petRoundupBtn.on("pointerout", () => {
			petRoundupBtnDownOver.visible = false;
			petRoundupBtnDownOver2.visible = false;
			petRoundupBtnDownOver3.visible = false;
			petRoundupBtnDownOver4.visible = false;
			petRoundupBtnDownOver4.stop();
			petRoundupBtnDownOver5.visible = false;
		});

		petAdoptBtn.on("pointerover", () => {
			petAdoptBtnUp.visible = false;
			petAdoptBtnDownOver.visible = true;
		});

		petAdoptBtn.on("pointerout", () => {
			petAdoptBtnUp.visible = true;
			petAdoptBtnDownOver.visible = false;
		});

		petPetsBtn.on("pointerover", () => {
			petPetsBtnUp.visible = false;
			petPetsBtnDownOver.visible = true;
		});

		petPetsBtn.on("pointerout", () => {
			petPetsBtnUp.visible = true;
			petPetsBtnDownOver.visible = false;
		});

		petPenBtn.on("pointerover", () => {
			petBackground207.setFrame("DefineSprite_207/DefineSprite_207_0002");
			petBackground207206.visible = true;
			petBackground207206.play("petBackground207206AnimationPlay");
			petBackground2079154.visible = false;
			petBackground2079159.visible = false;
			petBackground2079159.stop();
			petBackground2079160.visible = false;
			petBackground2079161.visible = false;
			petBackground2079162.visible = false;
			petBackground2079167.visible = false;
			petBackground2079167.stop();
			petBackground2079168.visible = false;
			petBackground2079169.visible = false;
			petBackground2079173.visible = false;
			petBackground2079173.stop();
			petBackground20791602.visible = false;
			petBackground2079174.visible = false;
			petBackground20791622.visible = false;
			petBackground2079176.visible = false;
			petBackground2079176.stop();
			petBackground2079177.visible = false;
			petBackground2079178.visible = false;
			petBackground2079182.visible = false;
			petBackground2079182.stop();
			petBackground20791603.visible = false;
			petBackground2079183.visible = false;
			petBackground2079187.visible = false;
			petBackground2079187.stop();
			petBackground2079188.visible = false;
			petBackground2079190.visible = false;
		});

		petPenBtn.on("pointerout", () => {
			petBackground207.setFrame("DefineSprite_207/DefineSprite_207_0001");
			petBackground207206.visible = false;
			petBackground207206.stop();
			petBackground2079154.visible = true;
			petBackground2079159.visible = true;
			petBackground2079159.play("petBackground2079159AnimationPlay");
			petBackground2079160.visible = true;
			petBackground2079161.visible = true;
			petBackground2079162.visible = true;
			petBackground2079167.visible = true;
			petBackground2079167.play("petBackground2079167AnimationPlay");
			petBackground2079168.visible = true;
			petBackground2079169.visible = true;
			petBackground2079173.visible = true;
			petBackground2079173.play("petBackground2079173AnimationPlay");
			petBackground20791602.visible = true;
			petBackground2079174.visible = true;
			petBackground20791622.visible = true;
			petBackground2079176.visible = true;
			petBackground2079176.play("petBackground2079176AnimationPlay");
			petBackground2079177.visible = true;
			petBackground2079178.visible = true;
			petBackground2079182.visible = true;
			petBackground2079182.play("petBackground2079182AnimationPlay");
			petBackground20791603.visible = true;
			petBackground2079183.visible = true;
			petBackground2079187.visible = true;
			petBackground2079187.play("petBackground2079187AnimationPlay");
			petBackground2079188.visible = true;
			petBackground2079190.visible = true;
		});

		petPlazaBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(808, 380);
		});

		petPenBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(590, 490);
		});

		petRoundupBtn.on("pointerup", () => {
			this.roomMouseMovement.movePlayer(1380, 490);
		});

		petAdoptBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_ADOPT);
		});

		petPetsBtn.on("pointerup", () => {
			this.sceneManager.launch(SCENE_CATALOG_PETS);
		});
		petFishbowlBtn.on("pointerover", () => {
			petFishbowl.play("petFishbowlJumpPlay");
			petFishbowl.chain("petFishbowlSwimPlay");
		});
		// All interactive events end here

		playMusic(this, "pet_music");

		super.createContent(828, 520);
	}
}
