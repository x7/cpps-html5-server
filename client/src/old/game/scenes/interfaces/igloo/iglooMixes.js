import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { getTracks } from '../../../../../shared/game/music/musicTracks.js';
import { sendUpdateIglooMusicPacket } from '../../../../network/packets/world/iglooPacket.js';
import { MIX_MOVIE, listenTo, prepareMixScripts } from '../../games/mixmaster/mixClips.js';
import { MixList } from '../../games/mixmaster/mixList.js';
import { SCENE_INTERFACE_IGLOO_MIXES, SCENE_ROOM_IGLOO } from '../../sceneNames.js';

export class InterfaceIglooMixesScene extends MovieScene {
	constructor() {
		super(SCENE_INTERFACE_IGLOO_MIXES);
	}

	init(data) {
		super.init(data);
		this.setMovie(MIX_MOVIE);
	}

	createContent() {
		// iglooMixesBlocker
		const iglooMixesBlocker = this.add.zone(0, 0, 1520, 960);
		iglooMixesBlocker.setOrigin(0, 0);
		iglooMixesBlocker.setInteractive();

		super.createContent();
	}

	prepareScripts(scripts) {
		prepareMixScripts(this, scripts, (clip) => this.showWindow(clip));
	}

	// the same window DJ3K has for its list of mixes

	showWindow(clip) {
		clip.children.forEach((child) => child.setVisible(false));

		const mixWindow = clip.attach("deleteMix", "mixWindow", 1);
		mixWindow.setPosition(265, 235);
		mixWindow.gotoAndStop("show");
		mixWindow.child("choose_mix_to_delete").setText(this.ui.strings.my_saved_mixes);

		const slider = mixWindow.child("songList.holder");
		const list = new MixList(this, slider, slider.child("savedMusicHolder"), {
			start: slider.x,
			step: -80,
			player: {
				playTrack: (trackId) => this.playInIgloo(trackId),
				stop: () => this.playInIgloo(null)
			}
		});
		listenTo(mixWindow, "btnLeft", () => list.move(-1));
		listenTo(mixWindow, "btnRight", () => list.move(1));
		listenTo(mixWindow, "btnClose", () => this.closeGame());
		this.list = list;
		this.showTracks();
	}

	async showTracks() {
		const { music } = this.sceneManager.get(SCENE_ROOM_IGLOO).igloo;
		this.tracks = await getTracks();
		this.list.show(this.tracks, -music);
	}

	playInIgloo(trackId) {
		sendUpdateIglooMusicPacket(trackId == null ? 0 : -trackId);
		this.list.show(this.tracks, trackId);
	}
}
