import { BaseScene } from '../../../../../shared/game/scenes/baseScene.js';
import { ASSET_TYPES } from '../../../../../shared/game/assets/assetTypes.js';
import { addButtonStates } from '../../../../../shared/game/scenes/buttonHelper.js';
import { selectIglooMusic } from './iglooMusicHelper.js';
import { closeMenu } from '../interfaceHelper.js';
import { SCENE_INTERFACE_IGLOO_MUSIC } from '../../sceneNames.js';

export class InterfaceIglooMusicScene extends BaseScene {
	constructor() {
		super(SCENE_INTERFACE_IGLOO_MUSIC);
	}

	preloadContent() {
		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.MULTIATLAS,
			name: "igloomusic",
			paths: ["assets/interfaces/igloo/igloomusic.json"]
		});
	}

	createContent() {
		// igloomusicMusicBlocker
		const igloomusicMusicBlocker = this.add.zone(0, 0, 1520, 960);
		igloomusicMusicBlocker.setOrigin(0, 0);

		// igloomusicMusicArt1
		const igloomusicMusicArt1 = this.add.image(376, 156, "igloomusic", "igloomusic/musicArt1");
		igloomusicMusicArt1.setOrigin(0, 0);

		// igloomusicMusicClose
		const igloomusicMusicClose = this.add.image(1070, 178, "igloomusic", "igloomusic/musicClose");
		igloomusicMusicClose.setOrigin(0, 0);

		// igloomusicMusicSong38
		const igloomusicMusicSong38 = this.add.image(414, 357, "igloomusic", "igloomusic/musicSong38");
		igloomusicMusicSong38.setOrigin(0, 0);

		// igloomusicMusicSong35
		const igloomusicMusicSong35 = this.add.image(414, 413, "igloomusic", "igloomusic/musicSong35");
		igloomusicMusicSong35.setOrigin(0, 0);

		// igloomusicMusicSong233
		const igloomusicMusicSong233 = this.add.image(414, 469, "igloomusic", "igloomusic/musicSong233");
		igloomusicMusicSong233.setOrigin(0, 0);

		// igloomusicMusicSong259
		const igloomusicMusicSong259 = this.add.image(414, 525, "igloomusic", "igloomusic/musicSong259");
		igloomusicMusicSong259.setOrigin(0, 0);

		// igloomusicMusicSong24
		const igloomusicMusicSong24 = this.add.image(770, 469, "igloomusic", "igloomusic/musicSong24");
		igloomusicMusicSong24.setOrigin(0, 0);

		// igloomusicMusicSong42
		const igloomusicMusicSong42 = this.add.image(770, 245, "igloomusic", "igloomusic/musicSong42");
		igloomusicMusicSong42.setOrigin(0, 0);

		// igloomusicMusicSong236
		const igloomusicMusicSong236 = this.add.image(770, 301, "igloomusic", "igloomusic/musicSong236");
		igloomusicMusicSong236.setOrigin(0, 0);

		// igloomusicMusicSong263
		const igloomusicMusicSong263 = this.add.image(770, 357, "igloomusic", "igloomusic/musicSong263");
		igloomusicMusicSong263.setOrigin(0, 0);

		// igloomusicMusicSong256
		const igloomusicMusicSong256 = this.add.image(770, 413, "igloomusic", "igloomusic/musicSong256");
		igloomusicMusicSong256.setOrigin(0, 0);

		// igloomusicMusicSong120
		const igloomusicMusicSong120 = this.add.image(770, 525, "igloomusic", "igloomusic/musicSong120");
		igloomusicMusicSong120.setOrigin(0, 0);

		// igloomusicMusicSong32
		const igloomusicMusicSong32 = this.add.image(769, 581, "igloomusic", "igloomusic/musicSong32");
		igloomusicMusicSong32.setOrigin(0, 0);

		// igloomusicMusicSong235
		const igloomusicMusicSong235 = this.add.image(414, 581, "igloomusic", "igloomusic/musicSong235");
		igloomusicMusicSong235.setOrigin(0, 0);

		// igloomusicMusicSong305
		const igloomusicMusicSong305 = this.add.image(414, 245, "igloomusic", "igloomusic/musicSong305");
		igloomusicMusicSong305.setOrigin(0, 0);

		// igloomusicMusicSong286
		const igloomusicMusicSong286 = this.add.image(414, 301, "igloomusic", "igloomusic/musicSong286");
		igloomusicMusicSong286.setOrigin(0, 0);

		// igloomusicMusicSong0
		const igloomusicMusicSong0 = this.add.image(414, 675, "igloomusic", "igloomusic/musicSong0");
		igloomusicMusicSong0.setOrigin(0, 0);

		// igloomusicMusicSongNames
		const igloomusicMusicSongNames = this.add.image(438, 188, "igloomusic", "igloomusic/musicSongNamesFrame1");
		igloomusicMusicSongNames.setOrigin(0, 0);

		// igloomusicMusic
		const igloomusicMusic = this.add.container(0, 0, [
			igloomusicMusicBlocker,
			igloomusicMusicArt1,
			igloomusicMusicClose,
			igloomusicMusicSong38,
			igloomusicMusicSong35,
			igloomusicMusicSong233,
			igloomusicMusicSong259,
			igloomusicMusicSong24,
			igloomusicMusicSong42,
			igloomusicMusicSong236,
			igloomusicMusicSong263,
			igloomusicMusicSong256,
			igloomusicMusicSong120,
			igloomusicMusicSong32,
			igloomusicMusicSong235,
			igloomusicMusicSong305,
			igloomusicMusicSong286,
			igloomusicMusicSong0,
			igloomusicMusicSongNames
		]);

		// Setting global instances starts here
		// Setting global instances ends here

		// Setting all interactives sprites starts here
		igloomusicMusicSong0.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong286.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong305.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong235.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong32.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong120.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong256.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong263.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong236.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong42.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong24.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong259.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong233.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong35.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicSong38.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicClose.setInteractive({ pixelPerfect: true, useHandCursor: true });
		igloomusicMusicBlocker.setInteractive();
		// Setting all interactives sprites ends here

		// All interactive events start here
		addButtonStates(igloomusicMusicClose, "igloomusic/musicClose");

		igloomusicMusicClose.on("pointerup", () => {
			closeMenu(this, SCENE_INTERFACE_IGLOO_MUSIC);
		});

		addButtonStates(igloomusicMusicSong38, "igloomusic/musicSong38");

		igloomusicMusicSong38.on("pointerup", () => {
			selectIglooMusic(this, 38);
		});

		addButtonStates(igloomusicMusicSong35, "igloomusic/musicSong35");

		igloomusicMusicSong35.on("pointerup", () => {
			selectIglooMusic(this, 35);
		});

		addButtonStates(igloomusicMusicSong233, "igloomusic/musicSong233");

		igloomusicMusicSong233.on("pointerup", () => {
			selectIglooMusic(this, 233);
		});

		addButtonStates(igloomusicMusicSong259, "igloomusic/musicSong259");

		igloomusicMusicSong259.on("pointerup", () => {
			selectIglooMusic(this, 259);
		});

		addButtonStates(igloomusicMusicSong24, "igloomusic/musicSong24");

		igloomusicMusicSong24.on("pointerup", () => {
			selectIglooMusic(this, 24);
		});

		addButtonStates(igloomusicMusicSong42, "igloomusic/musicSong42");

		igloomusicMusicSong42.on("pointerup", () => {
			selectIglooMusic(this, 42);
		});

		addButtonStates(igloomusicMusicSong236, "igloomusic/musicSong236");

		igloomusicMusicSong236.on("pointerup", () => {
			selectIglooMusic(this, 236);
		});

		addButtonStates(igloomusicMusicSong263, "igloomusic/musicSong263");

		igloomusicMusicSong263.on("pointerup", () => {
			selectIglooMusic(this, 263);
		});

		addButtonStates(igloomusicMusicSong256, "igloomusic/musicSong256");

		igloomusicMusicSong256.on("pointerup", () => {
			selectIglooMusic(this, 256);
		});

		addButtonStates(igloomusicMusicSong120, "igloomusic/musicSong120");

		igloomusicMusicSong120.on("pointerup", () => {
			selectIglooMusic(this, 120);
		});

		addButtonStates(igloomusicMusicSong32, "igloomusic/musicSong32");

		igloomusicMusicSong32.on("pointerup", () => {
			selectIglooMusic(this, 32);
		});

		addButtonStates(igloomusicMusicSong235, "igloomusic/musicSong235");

		igloomusicMusicSong235.on("pointerup", () => {
			selectIglooMusic(this, 235);
		});

		addButtonStates(igloomusicMusicSong305, "igloomusic/musicSong305");

		igloomusicMusicSong305.on("pointerup", () => {
			selectIglooMusic(this, 305);
		});

		addButtonStates(igloomusicMusicSong286, "igloomusic/musicSong286");

		igloomusicMusicSong286.on("pointerup", () => {
			selectIglooMusic(this, 286);
		});

		addButtonStates(igloomusicMusicSong0, "igloomusic/musicSong0");

		igloomusicMusicSong0.on("pointerup", () => {
			selectIglooMusic(this, 0);
		});
		// All interactive events end here


		this.sceneManager.sendToTop(SCENE_INTERFACE_IGLOO_MUSIC);
	}
}
