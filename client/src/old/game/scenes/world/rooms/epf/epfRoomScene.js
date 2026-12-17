import { ASSET_TYPES } from '../../../../../../shared/game/assets/assetTypes.js';
import { queueMovie } from '../../../../../../shared/game/scenes/games/movie/movieGameHelper.js';
import { hitTestPoint } from '../../../../../../shared/game/scenes/games/movie/moviePlayer.js';
import { RoomScene } from '../roomScene.js';
import { playMusic } from '../roomSceneHelper.js';
import { hitSnowballTarget, startRoomMovie, startRoomScripts, updateRoomMovie } from './epfRoomHelper.js';
import { createRoomShell } from './epfRoomShell.js';

export class EpfRoomScene extends RoomScene {
    setRoom(assetKey, musicName) {
        this.assetKey = assetKey;
        this.assetPath = `assets/world/rooms/${assetKey}`;
        this.fontPath = "assets/world/rooms/fonts";
        this.musicName = musicName;
        this.movieOptions = { masks: "groups", keepFieldText: true };
        this.firstGroups = [];
    }

    init(data) {
        super.init(data);
        this.movie = null;
        this.tickAccumulator = 0;
    }

    getGroupFolder() {
        return { path: this.assetPath, prefix: "" };
    }

    createShell() {
        return {};
    }

    createExtras() {
        return createRoomShell(this);
    }

    preloadContent() {
        super.preloadContent();
        queueMovie(this);

        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.AUDIO,
            name: this.musicName,
            paths: [`assets/world/rooms/music/${this.musicName}.mp3`]
        });
    }

    createContent(spawnX, spawnY) {
        startRoomMovie(this);

        playMusic(this, this.musicName);

        super.createContent(spawnX, spawnY);
        startRoomScripts(this);
    }

    landSnowball(snowballManager, snowball, x, y) {
        if(hitSnowballTarget(this, x, y)) {
            snowballManager.removeSnowball(snowball);
        }
    }

    isOverButton() {
        return this.movie.hover != null;
    }

    isOnTrigger(trigger, x, y) {
        return hitTestPoint(trigger, x / 2, y / 2);
    }

    update() {
        super.update();
        if(this.startUpdate) {
            updateRoomMovie(this);
        }
    }
}
