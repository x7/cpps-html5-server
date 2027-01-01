import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { BaseScene } from "../../baseScene.js";
import { playSound, stopAllSounds } from "../movie/movieGameHelper.js";
import { MissionGame } from "./missionGame.js";
import { prepareHitAreas } from "./missionLayer.js";
import { MissionShell } from "./missionShell.js";

const ASSET_PATH = "/shared/assets/games/psamissions";
const FRAME_TIME = 1000 / 24;
const ROOM_MEMORY_LIMIT = 500 * 1024 * 1024;
const SHELL_LAYERS = ["loading", "briefing", "shell", "items", "map", "spyphone", "spycode"];
const COMMON_FONTS = ["CCComicrazy"];
const COMMON_LAYERS = ["loading", "spyphone", "spycode", "conclusion"];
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
        this.enteringRoom = null;
        this.recentRooms = [];
        this.elapsed = 0;
    }

    ownsItem() {
        return false;
    }

    buyItem() {}

    sendRoom() {}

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

        this.loadFonts(this.mission.fonts, this.assetPath);
        this.loadFonts(COMMON_FONTS, `${ASSET_PATH}/common`);
    }

    loadFonts(fonts, folder) {
        for(const font of fonts) {
            this.assetManager.load({
                scene: this,
                type: ASSET_TYPES.FONT,
                name: this.assetKey + font,
                paths: [`${folder}/fonts/${font}.ttf`]
            });
        }
    }

    loadLayer(name) {
        const key = this.assetKey + name;
        if(this.textures.exists(key)) {
            return;
        }

        const folder = COMMON_LAYERS.includes(name) ? `${ASSET_PATH}/common/layers` : `${this.assetPath}/layers`;
        this.load.multiatlas(key, `${folder}/${name}.json`, `${folder}/`);
    }

    loadLayers(names, onReady) {
        const missing = names.filter((name) => !this.textures.exists(this.assetKey + name));
        if(missing.length === 0) {
            onReady();
            return;
        }

        if(this.load.isLoading()) {
            this.load.once("complete", () => this.loadLayers(names, onReady));
            return;
        }

        missing.forEach((name) => this.loadLayer(name));
        this.load.once("complete", onReady);
        this.load.start();
    }

    unloadTextures(keys) {
        const loaded = keys.filter((key) => this.textures.exists(key));
        if(loaded.length > 0) {
            this.assetManager.memory.unload(loaded);
        }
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
        this.sendRoom(name);
    }

    changeRoom() {
        if(this.nextRoom == null) {
            return;
        }

        const name = this.nextRoom;
        this.nextRoom = null;
        this.enteringRoom = name;
        this.leaveRoom();
        this.recentRooms = this.recentRooms.filter((key) => key !== this.assetKey + name);
        this.shell.showMissionLayer(false);
        this.shell.loading.show();
        const extraLayers = this.mission.rooms[name].extraLayers?.(this.missionGame.state) ?? [];
        this.loadLayers([name, ...extraLayers], () => this.buildRoom(name));
    }

    leaveRoom() {
        if(this.room == null) {
            return;
        }

        const { textureKey, extraTextures } = this.room;
        this.room.destroy();
        this.room = null;
        this.missionGame.room = null;
        this.unloadTextures(extraTextures);
        this.recentRooms.push(textureKey);
        this.unloadOldRooms();
    }

    unloadOldRooms() {
        const unused = [];
        let memory = 0;
        for(const key of [...this.recentRooms].reverse()) {
            memory += this.assetManager.memory.getTextureMemory(key);
            if(memory > ROOM_MEMORY_LIMIT) {
                unused.push(key);
            }
        }

        this.recentRooms = this.recentRooms.filter((key) => !unused.includes(key));
        this.unloadTextures(unused);
    }

    buildRoom(name) {
        if(this.closed || name !== this.enteringRoom) {
            return;
        }

        this.shell.showMissionLayer(true);
        const RoomClass = this.mission.rooms[name];
        const room = new RoomClass(this, name, this.shell.createRoomContainer());
        this.room = room;
        room.create();
        this.missionGame.arrive(room);
        this.shell.lights?.enterRoom();
        this.shell.loading.fadeOut();
        prepareHitAreas(this.textures.get(room.textureKey), () => this.room === room);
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
            this.room?.tick(this.input.activePointer);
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
