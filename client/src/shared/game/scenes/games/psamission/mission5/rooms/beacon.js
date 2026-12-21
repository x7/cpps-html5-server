import { MissionRoom } from "../../missionRoom.js";
import { ITEMS } from "../items.js";

export class BeaconRoom extends MissionRoom {
    create() {
        this.width = 1880;

        // beaconBackground
        this.add.image(-1, 0, "beaconBackground");

        const stairsButton = this.addHitArea(36, 545, "stairsButtonHit");
        const launchPadButton = this.addHitArea(2872, 473, "launchPadButtonHit");

        // telescope
        this.add.image(608, 66, "telescope");

        const telescopeButton = this.addHitArea(585, 54, "telescopeButtonHit");
        const railingButton = this.addHitArea(728, 252, "railingButtonHit");
        const lightButton = this.addHitArea(1453, 29, "lightButtonHit");

        // fuel
        const fuel = this.add.sprite(2602, -242, "fuel/0001");

        // fuelCut
        const fuelCut = this.add.sprite(2605, 106, "fuelCut/0001");

        const floatingFuelButton = this.addHitArea(3527, 16, "floatingFuelButtonHit");
        const tiedFuelButton = this.addHitArea(2609, 119, "tiedFuelButtonHit");
        const fuelButton = this.addHitArea(2609, 589, "fuelButtonHit");

        // tracks
        const tracks = this.add.image(18, 526, "tracks");
        // Creating animations starts here
        this.createAnimation("fuel/0001", 73);
        this.createAnimation("fuel/0003", 73);
        this.createAnimation("fuel/0002", 151, 0);
        this.createAnimation("fuel/0004", 13, 0);
        this.createSequence("fuelCut", 2, 17);
        // Creating animations ends here

        this.fuel = fuel;
        this.fuelCut = fuelCut;
        this.tracks = [tracks];
        this.showOnFrames(fuel, floatingFuelButton, 1);
        this.showOnFrames(fuel, tiedFuelButton, 3);
        this.showOnFrames(fuel, fuelButton, 5);

        // All interactive events start here
        floatingFuelButton.on("pointerup", () => {
            this.heldAction("beacon", {
                [ITEMS.fan]: () => this.blowFuel(),
                [ITEMS.nothing]: "message5"
            }, "message6");
        });

        tiedFuelButton.on("pointerup", () => {
            this.heldAction("beacon", {
                [ITEMS.scissors]: () => this.cutRope(),
                [ITEMS.nothing]: "message7"
            }, "message8");
        });

        fuelButton.on("pointerup", () => this.takeItem(ITEMS.fuel, "haveFuel", fuel, fuelButton));

        telescopeButton.on("pointerup", () => {
            if(this.holding(ITEMS.wrench)) {
                this.showMessage("beacon", "message2");
                return;
            }

            this.game.goToRoom("telescope");
            this.showMessage("beacon", "message1");
        });

        this.exitButton(stairsButton, "up", () => this.game.goToRoom("lighthouse", -1360));
        this.exitButton(launchPadButton, "up", () => this.showMessage("beacon", "message4"));
        lightButton.on("pointerup", () => this.showMessage("beacon", "message3"));
        railingButton.on("pointerup", () => this.showMessage("beacon", "message9"));
        // All interactive events end here

        const { gasFloating, gasCut, haveFuel } = this.state;
        fuelCut.visible = false;
        fuel.visible = !haveFuel;
        this.goto(fuel, gasFloating ? 3 : 1);
        if(gasCut) {
            this.goto(fuel, 5);
        }
    }

    blowFuel() {
        const { game } = this;
        game.lockControls(true);
        this.state.gasFloating = true;
        game.shell.inventory.spinFan();
        this.playSound("fanWind");
        this.goto(this.fuel, 2);
        this.fuel.once("animationcomplete", () => {
            game.lockControls(false);
            this.goto(this.fuel, 3);
        });
    }

    cutRope() {
        const { game, fuel, fuelCut } = this;
        game.lockControls(true);
        game.heldItem = ITEMS.nothing;
        this.state.gasCut = true;
        fuel.visible = false;
        fuelCut.visible = true;
        this.play(fuelCut, 2, () => {
            game.heldItem = ITEMS.scissors;
            fuelCut.visible = false;
            fuel.visible = true;
            this.dropFuel();
        });
    }

    dropFuel() {
        this.playSound("fuelDrop");
        this.goto(this.fuel, 4);
        this.fuel.once("animationcomplete", () => {
            this.game.lockControls(false);
            this.goto(this.fuel, 5);
        });
    }
}

export class TelescopeRoom extends MissionRoom {
    create() {
        this.still = true;

        // sea
        this.add.image(355, 49, "sea");

        // seaGlints
        this.addLoop(532, 341, "seaGlints", 75);

        // viewfinder
        this.add.image(0, 0, "viewfinder");
        const leftExit = this.addZone(-45, 90, 389, 1635, false);
        const rightExit = this.addZone(1183, 90, 389, 1635, false);
        this.closeUpExits([leftExit, rightExit], () => this.leaveTelescope());
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.codeOn = false;
        this.game.shell.map.setVisible(false);
    }

    leaveTelescope() {
        this.game.shell.map.setVisible(true);
        this.game.goToRoom("beacon");
    }
}
