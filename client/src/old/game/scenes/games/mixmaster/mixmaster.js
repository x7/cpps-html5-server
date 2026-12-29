import { launchLoadingScene } from '../../../../../shared/game/scenes/loadingHelper.js';
import { getIglooRoom } from '../../../../../shared/game/igloo/iglooHelper.js';
import { loadGroups, releaseGroups, render } from '../../../../../shared/game/scenes/games/movie/movieGameHelper.js';
import { TrackPlayer, loadSounds } from '../../../../../shared/game/music/trackPlayer.js';
import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { getColorTint } from '../../../penguin/penguin.js';
import { SCENE_GAME_MIX_MASTER } from '../../sceneNames.js';
import { endMinigame, showRoom, startMinigame } from '../gameHelper.js';
import { MixBoard } from './mixBoard.js';
import { MIX_MOVIE, getMixLibraries, prepareMixScripts } from './mixClips.js';
import { MixMenu } from './mixMenu.js';
import { MIX_PACKS, getPackSounds, readMix } from './mixPacks.js';

const YELLOW_PUFFLE = 756;
const BOARD_LAYER = 1;

export class MixMasterScene extends MovieScene {
    constructor() {
        super(SCENE_GAME_MIX_MASTER);
    }

    init(data) {
        super.init(data);
        this.menu = null;
        this.board = null;
        this.boardClip = null;
        this.mixPlayer = new TrackPlayer(this, readMix);
        this.setMovie(MIX_MOVIE);
    }

    createShell() {
        const color = getColorTint(ClientPenguin.getClient().getColor());

        return { myPlayer: { Colour: 0 }, myCrumbs: { colors: [color] } };
    }

    createExtras() {
        const scene = this;
        const engine = {
            DRUM_LOOPS: 0,
            BASSLINE_LOOPS: 1,
            get instance() {
                return scene.board ?? undefined;
            },
            get beatbox() {
                return scene.board ?? undefined;
            },
            playSound: (id) => scene.board?.recordSound(id),
            debugTrace: () => {}
        };

        return {
            com: { clubpenguin: { games: { beatbox: { GameEngine: engine } }, util: { LocaleText: { getText: (id) => this.ui.strings[id] } } } },
            dlsMixMaster: { playedSong: () => {} },
            getCurrentShell: () => ({ isItemOnMyPlayer: (item) => item === YELLOW_PUFFLE && hasYellowPuffle() })
        };
    }

    prepareScripts(scripts) {
        prepareMixScripts(this, scripts, (clip) => {
            this.menu = new MixMenu(this, clip);
        });
    }

    getPackName(pack) {
        return this.ui.strings[`track_id_${MIX_PACKS.indexOf(pack)}`];
    }

    openBoard(pack) {
        this.mixPlayer.stop();
        this.waiting = true;
        launchLoadingScene(this.sceneManager, this.getPackName(pack));
        loadSounds(this, getPackSounds(pack), () => {
            loadGroups(this, [pack.name], () => this.showBoard(pack));
        });
    }

    showBoard(pack) {
        const library = getMixLibraries(this).find(({ name }) => name === pack.name);
        this.boardClip = this.menu.clip.createEmpty("board", BOARD_LAYER);
        this.boardClip.load(library.root);
        this.board = new MixBoard(this, this.boardClip, pack, {
            onClose: () => this.leave(),
            onRecorded: (song) => this.menu.dialogs.openSave(song)
        });

        this.menu.hide();
        this.waiting = false;
        this.sceneManager.stop(this.sceneManager.loadingScene);
    }

    closeBoard() {
        if(this.board == null) {
            return;
        }

        this.board.destroy();
        this.board = null;
        this.boardClip.remove();
        render(this);
        releaseGroups(this, this.ui.commonGroups);
    }

    tick() {
        this.board?.update();
        this.menu.update();
        super.tick();
    }

    pressKey(event) {
        this.menu.dialogs.typeKey(event);
    }

    leave(exitRoom = null) {
        this.stopMusic();
        endMinigame(this, 0, exitRoom);
    }

    goToIgloo() {
        this.leave(getIglooRoom(ClientPenguin.getClient().getUsername()));
    }

    hideWorld() {
        startMinigame(this);
    }

    stopMusic() {
        this.board?.destroy();
        this.mixPlayer.stop();
    }

    showWorld() {
        this.stopMusic();
        showRoom(this);
    }
}

function hasYellowPuffle() {
    return ClientPenguin.getClient().getItems().hand === YELLOW_PUFFLE;
}
