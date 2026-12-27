import { preloadCardPower } from "../../../../../shared/game/scenes/games/cardjitsu/ninjaCards.js";
import { loadGroups, playSound, startMovie } from "../../../../../shared/game/scenes/games/movie/movieGameHelper.js";
import { MovieGameScene } from "../../../../../shared/game/scenes/games/movie/movieGameScene.js";
import { findStamp } from "../../../../../shared/game/scenes/stampbook/stampCounts.js";
import { queueStampEarned } from "../../../../../shared/game/scenes/stampbook/stampEarnedHelper.js";
import { sendJoinRoomPacket } from "../../../../network/packets/world/joinRoomPacket";
import { sendGetSnowInfoPacket, sendJoinSnowPacket, sendLeaveSnowPacket, sendSnowMovePacket, sendSnowReadyPacket, sendVisitSenseiPacket } from "../../../../network/packets/world/waddlePacket";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import stampsData from "../../../gamedata/interfaces/stamps.json";
import { SCENE_CATALOG_NINJA, SCENE_GAME_CARD_JITSU_SNOW, SCENE_INTERFACE_STAMP_EARNED, SCENE_ROOM_SNOW_DOJO } from "../../sceneNames";
import { playSnowFilm } from "../../interfaces/videoplayer/videoPlayerHelper";
import { hideRoom, showRoom } from "../gameHelper";
import { SnowGame } from "./snowGame.js";
import { SNOW_MOVIE } from "./snowHelper.js";

export class CardJitsuSnowScene extends MovieGameScene {
    constructor() {
        super(SCENE_GAME_CARD_JITSU_SNOW);
        this.setMovie(SNOW_MOVIE);
    }

    init(data) {
        super.init(data);
        this.isTusk = data.tusk === true;
        this.tipMode = true;
    }

    preloadContent() {
        super.preloadContent();
        preloadCardPower(this);
    }

    startGame(movieHolder) {
        movieHolder.setDepth(1000);
        const movie = startMovie(this, movieHolder, { frames: {}, playSound: (name) => playSound(this, name) });
        this.engine = new SnowGame(this, movie.root);
        loadGroups(this, this.isTusk ? ["loading", "tuskwindows"] : ["loading"]);
        sendVisitSenseiPacket();
        sendGetSnowInfoPacket();
    }

    hideWorld() {
        hideRoom(this);
    }

    showWorld() {
        showRoom(this);
    }

    getPlayerName() {
        return ClientPenguin.getClient().getUsername();
    }

    joinMatch(element) {
        sendJoinSnowPacket(element, this.isTusk);
    }

    sendReady() {
        sendSnowReadyPacket();
    }

    sendMove(choice, details) {
        sendSnowMovePacket(choice, details);
    }

    receive(packet) {
        if(!this.closed) {
            this.engine.receive(packet);
        }
    }

    moveMouse(pointer) {
        super.moveMouse(pointer);
        this.engine.moveMouse();
        if(this.movie.hover == null) {
            this.input.setDefaultCursor(this.engine.isOverAction(pointer) ? "pointer" : "default");
        }
    }

    pressMouse(pointer) {
        super.pressMouse(pointer);
        if(this.movie.hover == null) {
            this.engine.press(pointer);
        }
    }

    releaseMouse(pointer) {
        super.releaseMouse(pointer);
        this.engine.releaseMouse();
    }

    showStamp(stampId) {
        queueStampEarned(this.sceneManager, SCENE_INTERFACE_STAMP_EARNED, findStamp(stampsData.categories, stampId));
    }

    watchFilm(film) {
        playSnowFilm(this.sceneManager, film, () => this.closeGame());
    }

    openCardShop() {
        this.closeGame();
        this.sceneManager.launch(SCENE_CATALOG_NINJA);
    }

    closeGame() {
        if(this.closed) {
            return;
        }

        super.closeGame();
        sendLeaveSnowPacket();
        ClientPenguin.getClient().setCurrentRoom(null);
        sendJoinRoomPacket(SCENE_ROOM_SNOW_DOJO);
    }
}
