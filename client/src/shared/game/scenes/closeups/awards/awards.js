import { MovieScene } from "../../games/movie/movieScene.js";
import { getPenguinTime } from "../../games/psamission/missionClock.js";
import { Maze } from "./maze.js";

const ASSET_PATH = "/shared/assets/closeups/awards";
const EASTERN_OFFSET = 10800000;

const SPY_PHONE = 800;
const DECK_ITEMS = [821, 8006, 8010, 8011];

export function openAward(scene, itemId, { awardScene, cardScene, progressScene }) {
    if(DECK_ITEMS.includes(itemId)) {
        scene.sceneManager.launch(progressScene);
        scene.sceneManager.stop(cardScene);
        return;
    }

    const award = itemId === SPY_PHONE ? "epfmessage" : itemId;
    scene.sceneManager.launch(awardScene, { award: award });
}

export class AwardScene extends MovieScene {
    init(data) {
        super.init(data);
        this.setMovie({
            assetKey: `award_${data.award}_`,
            assetPath: `${ASSET_PATH}/${data.award}`,
            fontPath: `${ASSET_PATH}/fonts`
        });
    }

    // hooks the versions fill in

    getNickname() {
        return "";
    }

    ownsItem() {
        return false;
    }

    takeItem() {}

    joinLobby() {}

    showHint() {}

    closeHint() {}

    createContent() {
        // awardBlocker
        const awardBlocker = this.add.zone(0, 0, 1520, 960);
        awardBlocker.setOrigin(0, 0);
        awardBlocker.setInteractive();

        super.createContent();
    }

    goToLobby() {
        this.closeGame();
        this.joinLobby();
    }

    createShell() {
        const player = { Nickname: this.getNickname() };

        return {
            ob: player,
            myPlayer: player,
            myGame: { myLangCode: "en" },
            mySetup: { TimeDifference: getPenguinTime() - Date.now() + EASTERN_OFFSET },
            close: () => this.closeGame(),
            showHint: (x, y, text) => this.showHint(x * 2, y * 2, text),
            closeHint: () => this.closeHint()
        };
    }

    createExtras(shell) {
        return {
            Date: Date,
            MovieClip: Object,
            Maze: Maze,
            eval: (path) => findClip(shell, path),
            getCurrentShell: () => ({
                getMyPlayerNickname: () => this.getNickname(),
                getLanguageAbbreviation: () => "EN",
                isItemInMyInventory: (itemId) => this.ownsItem(itemId),
                sendJoinRoom: () => this.goToLobby()
            }),
            getCurrentInterface: () => ({
                buyInventory: (itemId) => this.takeItem(itemId),
                closeContent: () => this.closeGame()
            })
        };
    }
}

function findClip(shell, path) {
    const [, holder, ...names] = path.split(".");

    return shell[holder].child(names.join("."));
}
