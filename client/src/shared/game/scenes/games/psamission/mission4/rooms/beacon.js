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
        const telescope = this.add.sprite(608, 66, "telescope/0001");

        const telescopeButton = this.addHitArea(585, 54, "telescopeButtonHit");
        const railingButton = this.addHitArea(728, 252, "railingButtonHit");
        const bracketButton = this.addHitArea(732, 197, "bracketButtonHit");
        const lightButton = this.addHitArea(1453, 29, "lightButtonHit");

        // Creating animations starts here
        this.createSequence("telescope", 2, 41);
        this.createSequence("telescope", 44, 76, { rewind: true });
        // Creating animations ends here

        this.telescope = telescope;
        this.showOnFrames(telescope, telescopeButton, 1);
        this.showOnFrames(telescope, railingButton, 1);
        this.showOnFrames(telescope, bracketButton, 42);

        // All interactive events start here
        telescopeButton.on("pointerup", () => this.useTelescope());
        bracketButton.on("pointerup", () => this.putTelescopeBack());
        railingButton.on("pointerup", () => this.showMessage("beacon", "message6"));
        lightButton.on("pointerup", () => this.showMessage("beacon", "message2"));
        this.exitButton(launchPadButton, "up", () => this.showMessage("beacon", "message1"));
        this.exitButton(stairsButton, "up", () => this.game.goToRoom("lighthouse", -1360));
        // All interactive events end here

        this.goto(telescope, this.state.haveTelescope ? 42 : 1);
    }

    useTelescope() {
        const { game } = this;
        if(!this.holding(ITEMS.wrench)) {
            game.goToRoom("telescope");
            this.showMessage("beacon", "message5");
            return;
        }

        game.heldItem = ITEMS.nothing;
        game.lockControls(true);
        this.play(this.telescope, 2, () => {
            this.playSound("pop", 1, 80);
            this.takeItem(ITEMS.telescope, "haveTelescope");
            game.lockControls(false);
            this.showMessage("beacon", "message3");
        });
    }

    putTelescopeBack() {
        const { game } = this;
        if(!this.holding(ITEMS.telescope)) {
            this.showMessage("beacon", "message7");
            return;
        }

        game.heldItem = ITEMS.nothing;
        this.playSound("pop", 1, 80);
        game.lockControls(true);
        this.play(this.telescope, 44, () => {
            game.lockControls(false);
            this.state.haveTelescope = false;
        });
    }
}

export class TelescopeRoom extends MissionRoom {
    create() {
        this.still = true;
        const { telescopeInGRoom, mazeNum, penguinsRescued } = this.state;
        if(telescopeInGRoom) {
            this.height = 889;
            this.lookAtMountain(mazeNum, penguinsRescued);
        }

        if(!telescopeInGRoom) {
            this.lookAtSea();
        }

        // viewfinder
        this.viewfinder = this.add.image(0, 0, "viewfinder");
        const leftExit = this.addZone(-45, 90, 389, 1635, false);
        const rightExit = this.addZone(1183, 90, 389, 1635, false);
        this.closeUpExits([leftExit, rightExit], () => this.leaveTelescope());
    }

    lookAtSea() {
        // sea
        this.add.image(355, 49, "sea");

        // seaGlints
        this.addLoop(532, 341, "seaGlints", 75);
    }

    lookAtMountain(mazeNum, penguinsRescued) {
        const mountainX = [321, 315, 321];

        // mountain
        this.add.image(mountainX[mazeNum - 1], 12, `mountain${mazeNum}`);
        if(penguinsRescued) {
            return;
        }

        // penguins
        this.addLoop(685, 1596, "penguin1", 8);
        this.addLoop(736, 1411, "penguin2", 8);
        this.addLoop(830, 1445, "penguin3", 8);
        this.addLoop(750, 1494, "penguin4", 8);
    }

    enter() {
        super.enter();
        this.game.invOn = false;
        this.game.codeOn = false;
        this.game.vertscrollable = this.state.telescopeInGRoom;
        this.game.shell.map.setVisible(false);
    }

    leaveTelescope() {
        const { game } = this;
        game.shell.map.setVisible(true);
        if(this.state.telescopeInGRoom) {
            game.goToRoom("groom", -2450);
            return;
        }

        game.goToRoom("beacon");
    }

    tick() {
        this.viewfinder.y = -this.screen.y;
    }
}
