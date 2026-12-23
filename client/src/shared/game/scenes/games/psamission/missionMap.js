import { MissionLayer } from "./missionLayer.js";

export class MissionMap extends MissionLayer {
    create() {
        // map
        this.map = this.add.sprite(0, 0, "map/0001");
        const mapButton = this.addHoverButton("mapButton", [11, 9], [33, 22]);
        const mapBlocked = this.addHoverButton("mapBlocked", [11, 9], [33, 21]);
        const blocker = this.addBlocker(0, 0, "mapBlocker");

        this.showOnFrames(this.map, mapButton, 1);
        this.showOnFrames(this.map, mapBlocked, 2);
        this.showOnFrames(this.map, blocker, 2);

        // All interactive events start here
        mapButton.on("pointerup", () => this.clickMap());
        mapBlocked.on("pointerup", () => {
            this.playSound("switch");
            this.close();
        });

        this.createPlaces();
        // All interactive events end here
    }

    addPlace(name, over, hit, travel) {
        const button = this.addHoverButton(name, over, hit);
        button.on("pointerup", () => {
            this.playSound("switch");
            travel();
        });

        this.showOnFrames(this.map, button, 2);

        return button;
    }

    clickMap() {
        const game = this.game;
        if(!game.emptyHanded) {
            game.showMessage("misc", "message6");
            return;
        }

        if(this.mapLocked()) {
            return;
        }

        if(game.mapOn && !game.talk.havingConv) {
            this.openMap();
        }
    }

    openMap() {
        if(this.game.mission.mapSound) {
            this.playSound("map", 1, 75);
        }

        this.open();
    }

    mapLocked() {
        return false;
    }

    open() {
        this.goto(this.map, 2);
    }

    close() {
        this.goto(this.map, 1);
    }

    setVisible(visible) {
        this.container.visible = visible;
    }
}
