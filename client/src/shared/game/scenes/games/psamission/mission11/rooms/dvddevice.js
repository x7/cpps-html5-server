import Phaser from "phaser";
import { currentFrame } from "../../missionLayer.js";
import { ITEMS } from "../items.js";
import { Mission11Room, SLED_LOOP } from "../mission11Room.js";

const SKI_VILLAGE_X = -1060;
const SLED_FILM = "video/0136";
const AMP_DISPLAYS = 15;
const DVD_INPUT = 2;

export class DVDDeviceRoom extends Mission11Room {
    create() {
        this.still = true;

        // dvddeviceBackground
        this.add.image(-223, -219, "dvddeviceBackground");

        // monitorsBack
        this.add.image(189, 654, "monitorsBack");

        // monitorTint
        this.add.image(661, 703, "monitorTint");

        // monitorWaves
        this.addLoop(661, 737, "monitorWaves", 10);

        // monitorGlass
        this.add.image(665, 704, "monitorGlass");

        // video
        const video = this.add.sprite(358, 693, "video/0001");

        // monitorFrames
        this.add.image(354, 685, "monitorFrames");

        // ampBody
        this.add.image(189, 518, "ampBody");

        // inputButton
        const inputButton = this.add.image(386, 556, "inputButton");

        // ampKnob1
        this.add.image(276, 546, "ampKnob1");

        // ampKnob2
        this.add.image(317, 546, "ampKnob2");

        // ampKnob3
        this.add.image(234, 546, "ampKnob3");

        // ampDisplay
        const ampDisplay = this.add.sprite(454, 551, "ampDisplay/0001");

        // volume
        const volume = this.add.sprite(849, 543, "volume/0001");

        // radioBody
        this.add.image(189, 376, "radioBody");

        // radioScreen
        this.add.image(418, 427, "radioScreen");

        // radioLight
        this.addLoop(740, 434, "radioLight", 4);

        // radioFront
        this.add.image(414, 423, "radioFront");

        // equalizerBack
        this.add.image(205, 389, "equalizerBack");

        // equalizer
        this.addLoop(477, 400, "equalizer", 235);

        // dvdBody
        this.add.image(189, 159, "dvdBody");

        const ejectButton = this.addButton("ejectButton", [216, 203], [216, 203], [209, 195]);

        const playButton = this.addButton("playButton", [817, 262], [817, 262], [815, 256]);

        // forwardButton
        const forwardButton = this.add.image(916, 270, "forwardButton");

        // stopButton
        const stopButton = this.add.image(818, 299, "stopButton");

        // backButton
        const backButton = this.add.image(764, 268, "backButton");

        // dvdDisplay
        const dvdDisplay = this.add.sprite(763, 186, "dvdDisplay/0001");

        // panelInside
        this.add.image(1112, 333, "panelInside");

        // deviceFrame
        this.add.image(130, 52, "deviceFrame");

        // dvdDoor
        const dvdDoor = this.add.sprite(256, -21, "dvdDoor/0001");

        const emptyDiscButton = this.addHitArea(295, 206, "emptyDiscButtonHit");
        const monitorButton1 = this.addHitArea(354, 689, "monitorButton1Hit");
        const monitorButton2 = this.addHitArea(652, 689, "monitorButton2Hit");

        // trackingPanel
        const trackingPanel = this.add.sprite(869, 115, "trackingPanel/0001");

        const leftExit = this.addHitArea(0, 30, "leftExitHit", false);
        const rightExit = this.addHitArea(1386, 30, "rightExitHit", false);
        const panelButton = this.addHitArea(1101, 318, "panelButtonHit");
        const discButton = this.addZone(334, 227, 361, 63);

        // Creating animations starts here
        this.createFilm("dvdDoor", 2, 26);
        this.createFilm("dvdDoor", 25, 40);
        this.createFilm("dvdDoor", 61, 26);
        this.createFilm("dvdDoor", 109, 36);
        this.createFilm("dvdDoor", 145, 26);
        this.createSequence("volume", 2, 65);
        this.createSequence("trackingPanel", 2, 192);
        this.createSequence("video", 1, 130, { repeat: -1 });
        this.createAnimation("video/0131", 60);
        this.createLoopWithIntro("video/0136", SLED_LOOP - 1, 949);
        // Creating animations ends here

        dvdDoor.labels = { closed: 1, open: 2, openNoDisc: 13, discIn: 25, discClose: 61, openDisc: 97, discOut: 109, close: 145 };
        dvdDisplay.labels = { noDisk: 1, open: 5, close: 10, reading: 15, play: 19 };
        this.dvdDoor = dvdDoor;
        this.dvdDisplay = dvdDisplay;
        this.ampDisplay = ampDisplay;
        this.video = video;
        this.trackingPanel = trackingPanel;
        this.showOnFrames(dvdDoor, emptyDiscButton, 13);
        this.showOnFrames(dvdDoor, discButton, 97);
        this.onLoopFrame(dvdDoor, 2, 26, () => this.goto(dvdDoor, "openNoDisc"));
        this.onLoopFrame(dvdDoor, 25, 5, () => this.playSound("pop"));
        this.onLoopFrame(dvdDoor, 25, 35, () => this.playSound("discDrop"));
        this.onLoopFrame(dvdDoor, 25, 40, () => this.goto(dvdDoor, "openDisc"));
        this.onLoopFrame(dvdDoor, 109, 36, () => {
            this.game.heldItem = ITEMS.cleanDisc;
            this.goto(dvdDoor, "openNoDisc");
        });

        this.soundOnFrames(volume, "volumeCrack", 13);
        this.soundOnFrames(trackingPanel, "wrench", 53, 86, 121, 155);
        this.soundOnFrames(trackingPanel, "lid", 189);
        this.onFrame(trackingPanel, 192, () => this.game.lockControls(false));

        // All interactive events start here
        this.closeUpExits([leftExit, rightExit], () => this.game.goToRoom("skivillage", SKI_VILLAGE_X));
        this.makeClickable(volume);
        ejectButton.on("pointerup", () => this.eject());
        playButton.on("pointerup", () => this.pressPlay());
        this.addDeckButton(stopButton, "message2", "message3");
        this.addDeckButton(backButton, "message6", "message7");
        this.addDeckButton(forwardButton, "message4", "message5");
        inputButton.on("pointerup", () => this.changeInput());
        volume.on("pointerup", () => this.turnVolume(volume));
        emptyDiscButton.on("pointerup", () => this.putDiscIn());
        discButton.on("pointerup", () => this.takeDisc());
        panelButton.on("pointerup", () => this.usePanel());
        monitorButton1.on("pointerup", () => this.showMessage("dvdDevice", this.state.discPlay ? "message17" : "message18"));
        monitorButton2.on("pointerup", () => this.showMessage("dvdDevice", "message19"));
        // All interactive events end here

        this.showDevice(volume);
    }

    showDevice(volume) {
        const { discIn, discPlay, doorState, stopHerb, trackingPanelOpen, volumeBroken } = this.state;
        this.goto(this.dvdDoor, "closed");
        this.goto(this.dvdDisplay, "noDisk");
        if(doorState === "open") {
            this.goto(this.dvdDoor, discIn ? "openDisc" : "openNoDisc");
            this.goto(this.dvdDisplay, "open");
        }

        this.goto(volume, volumeBroken ? 65 : 1);
        this.goto(this.trackingPanel, trackingPanelOpen ? 192 : 1);
        if(discPlay) {
            this.goto(this.ampDisplay, DVD_INPUT);
            this.goto(this.dvdDisplay, "play");
            this.playSledFilm(this.video, SLED_FILM, Phaser.Math.Between(200, 899));

            return;
        }

        if(stopHerb) {
            this.play(this.video, 1);
            return;
        }

        this.goto(this.video, 131);
    }

    wait(delay, callback) {
        this.scene.time.delayedCall(delay, () => {
            if(this.scene.room === this) {
                callback();
            }
        });
    }

    eject() {
        const { dvdDoor, dvdDisplay, state } = this;
        const closed = state.doorState === "close";
        this.playSound("switch", 1, 50);
        if(state.discIn && closed) {
            this.showMessage("dvdDevice", "message11");
            return;
        }

        if(closed) {
            this.goto(dvdDoor, "open");
            this.goto(dvdDisplay, "open");
            state.doorState = "open";

            return;
        }

        state.doorState = "close";
        this.goto(dvdDisplay, "close");
        if(!state.discIn) {
            this.goto(dvdDoor, "close");
            this.wait(1500, () => this.goto(dvdDisplay, "noDisk"));

            return;
        }

        this.game.lockControls(true);
        this.goto(dvdDoor, "discClose");
        state.discPlay = true;
        this.wait(1500, () => this.readDisc());
    }

    readDisc() {
        this.goto(this.dvdDisplay, "reading");
        this.goto(this.ampDisplay, DVD_INPUT);
        this.wait(2000, () => this.playDisc());
    }

    playDisc() {
        this.goto(this.dvdDisplay, "play");
        this.playSledFilm(this.video, SLED_FILM, 1);
        this.showMessage("dvdDevice", "message20");
        this.wait(4000, () => {
            this.game.lockControls(false);
            this.game.goToRoom("skivillage", SKI_VILLAGE_X);
        });
    }

    pressPlay() {
        const { discIn, discPlay, doorState } = this.state;
        const loaded = discIn && doorState === "close";
        this.playSound("switch", 1, 50);
        if(!loaded) {
            this.showMessage("dvdDevice", "message16");
            return;
        }

        if(discPlay) {
            this.showMessage("dvdDevice", "message23");
        }
    }

    addDeckButton(button, discMessage, emptyMessage) {
        button.on("pointerup", () => {
            this.showMessage("dvdDevice", this.state.discIn ? discMessage : emptyMessage);
            this.playSound("switch", 1, 50);
        });
    }

    changeInput() {
        this.playSound("switch", 1, 50);
        if(this.state.discIn) {
            this.showMessage("dvdDevice", "message12");
            return;
        }

        const frame = currentFrame(this.ampDisplay) + 1;
        this.goto(this.ampDisplay, frame >= AMP_DISPLAYS - 1 ? 1 : frame);
    }

    turnVolume(volume) {
        if(this.state.volumeBroken) {
            this.showMessage("dvdDevice", "message9");
            return;
        }

        this.state.volumeBroken = true;
        this.play(volume, 2);
    }

    putDiscIn() {
        if(this.game.heldItem === ITEMS.cleanDisc) {
            this.game.heldItem = ITEMS.nothing;
            this.state.discIn = true;
            this.goto(this.dvdDoor, "discIn");

            return;
        }

        if(this.game.heldItem === ITEMS.dirtyDisc) {
            this.showMessage("dvdDevice", "message13");
            return;
        }

        if(this.emptyHanded) {
            this.showMessage("dvdDevice", "message15");
        }
    }

    takeDisc() {
        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        this.state.discIn = false;
        this.goto(this.dvdDoor, "discOut");
    }

    usePanel() {
        const { trackHerb, tracedLocation, trackingPanelOpen } = this.state;
        if(!trackingPanelOpen && this.holding(ITEMS.wrench)) {
            if(!trackHerb) {
                this.showMessage("dvdDevice", "message22");
                return;
            }

            this.openPanel();
            return;
        }

        if(!this.emptyHanded) {
            this.showMessage("misc", "message8");
            return;
        }

        if(!trackingPanelOpen) {
            this.showMessage("dvdDevice", "message1");
            return;
        }

        if(tracedLocation) {
            this.showMessage("dvdDevice", "message14");
            return;
        }

        this.game.goToRoom("tracking");
    }

    openPanel() {
        this.state.trackingPanelOpen = true;
        this.game.heldItem = ITEMS.nothing;
        this.game.lockControls(true);
        this.play(this.trackingPanel, 2);
    }
}
