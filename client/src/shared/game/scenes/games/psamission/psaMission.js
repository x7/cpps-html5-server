import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { playSound, stopAllSounds } from "../movie/movieGameHelper.js";
import { MissionGame } from "./missionGame.js";
import { MissionShell } from "./missionShell.js";

const ASSET_PATH = "/shared/assets/games/psamissions";
const FRAME_TIME = 1000 / 24;
const BIG_ROOM_PAGES = 4;
const SHELL_LAYERS = ["briefing", "shell", "items", "map", "spyphone", "spycode"];
const COMMON_LAYERS = ["spyphone", "spycode", "conclusion"];
const COMMON_SOUNDS = ["endmusic", "gadgetclick", "logo", "medals"];

export class PsaMissionScene extends BaseScene {
    constructor(key, mission) {
        super(key);
        this.mission = mission;
        this.assetKey = `psamission_${mission.name}_`;
        this.assetPath = `${ASSET_PATH}/${mission.name}`;
    }

    init(data) {
        super.init(data);
        this.closed = false;
        this.missionGame = null;
        this.shell = null;
        this.room = null;
        this.nextRoom = null;
        this.elapsed = 0;
    }

    ownsItem() {
        return false;
    }

    buyItem() {}

    finish() {}

    openCatalog() {}

    getPlayerColor() {
        return 0x0033cc;
    }

    hideWorld() {}

    showWorld() {}

    leave() {
        this.closeGame();
    }

    preloadContent() {
        for(const layer of [...SHELL_LAYERS, ...(this.mission.shellLayers ?? [])]) {
            this.loadLayer(layer);
        }

        for(const sound of this.mission.sounds) {
            this.load.audio(this.assetKey + sound, `${this.assetPath}/sound/${sound}.mp3`);
        }

        for(const sound of COMMON_SOUNDS) {
            this.load.audio(this.assetKey + sound, `${ASSET_PATH}/common/sound/${sound}.mp3`);
        }

        for(const font of this.mission.fonts) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: this.assetKey + font,
                paths: [`${this.assetPath}/fonts/${font}.ttf`]
            });
        }
    }

    loadLayer(name) {
        const key = this.assetKey + name;
        if(this.textures.exists(key)) {
            return false;
        }

        const folder = COMMON_LAYERS.includes(name) ? `${ASSET_PATH}/common/layers` : `${this.assetPath}/layers`;
        this.load.multiatlas(key, `${folder}/${name}.json`, `${folder}/`);

        return true;
    }

    createContent() {
        this.hideWorld();
        this.sceneManager.sendToTop(this.sys.settings.key);
        this.missionGame = new MissionGame(this, this.mission);
        this.shell = new MissionShell(this);
        this.missionGame.shell = this.shell;
        this.shell.create();
        this.shell.showBriefing(() => this.missionGame.start());

        this.input.keyboard.on("keydown", (event) => this.shell.pressKey(event));
        document.activeElement?.blur();
    }

    enterRoom(name) {
        this.nextRoom = name;
    }

    changeRoom() {
        if(this.nextRoom == null) {
            return;
        }

        const name = this.nextRoom;
        this.nextRoom = null;
        this.leaveRoom();
        if(!this.loadLayer(name)) {
            this.buildRoom(name);
            return;
        }

        this.shell.showMissionLayer(false);
        this.load.once("complete", () => this.buildRoom(name));
        this.load.start();
    }

    leaveRoom() {
        if(this.room == null) {
            return;
        }

        const { textureKey } = this.room;
        this.room.destroy();
        this.room = null;
        if(this.textures.get(textureKey).source.length > BIG_ROOM_PAGES) {
            this.assetManager.memory.unload([textureKey]);
        }
    }

    buildRoom(name) {
        if(this.closed) {
            return;
        }

        this.shell.showMissionLayer(true);
        const RoomClass = this.mission.rooms[name];
        this.room = new RoomClass(this, name, this.shell.createRoomContainer());
        this.room.create();
        this.missionGame.room = this.room;
        this.room.enter();
        this.shell.lights?.enterRoom();
    }

    font(name) {
        return this.assetKey + name;
    }

    playSound(name, loops = 1, volume = 100) {
        return playSound(this, name, { loops: loops, volume: volume / 100 });
    }

    stopAllSounds() {
        stopAllSounds(this);
    }

    update(time, delta) {
        if(this.missionGame == null || this.closed) {
            return;
        }

        this.changeRoom();
        this.shell.cursor.follow(this.input.activePointer);
        this.shell.lights?.follow(this.input.activePointer);
        this.elapsed += delta;
        let ticks = 0;
        while(this.elapsed >= FRAME_TIME && ticks < 5) {
            this.elapsed -= FRAME_TIME;
            ticks++;
            this.shell.tick();
            this.missionGame.tick();
            this.room?.tick();
            this.changeRoom();
        }

        if(ticks === 5) {
            this.elapsed = 0;
        }

        this.room?.wrapAround();
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        this.closed = true;
        this.stopAllSounds();
        this.input.setDefaultCursor("default");
        this.showWorld();
        this.sceneManager.stop(this.sys.settings.key);
    }
}
