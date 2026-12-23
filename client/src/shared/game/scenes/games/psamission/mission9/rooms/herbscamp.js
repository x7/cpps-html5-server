import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

const FILM_LENGTH = 27;

export class HerbsCampRoom extends Mission9Room {
    create() {
        this.width = 3000;
        this.loops = true;

        // herbscampBackground
        this.add.image(-18, -286, "herbscampBackground");
        this.add.image(3982, -286, "herbscampBackgroundPart2");

        // farHills
        this.add.image(0, -142, "farHills");
        this.add.image(3007, -142, "farHillsPart2");

        // skiLift
        this.addLoop(4570, -82, "skiLift", 119);

        // camp
        this.add.image(-230, -302, "camp");
        this.add.image(3770, -302, "campPart2");

        // paper
        this.add.image(1933, 562, "paper");

        const fireButton = this.addHitArea(1653, 487, "fireButtonHit");

        // phone
        const phone = this.add.sprite(1591, 443, "phone/0001");

        const exitButton = this.addHitArea(4444, 113, "exitButtonHit");

        // fuel
        this.add.image(2157, 401, "fuel");

        // hotSauce
        this.add.image(1359, 560, "hotSauce");

        const plansButton = this.addHitArea(2349, 200, "plansButtonHit");

        // camera
        const camera = this.add.sprite(5328, 68, "camera/0001");

        // mug
        this.add.image(2608, 280, "mug");
        const treeButton = this.addZone(337, -187, 403, 602);
        const treeButton2 = this.addZone(687, -125, 403, 602);
        const treeButton3 = this.addZone(3601, -157, 557, 602);
        const cameraTreeButton = this.addZone(5223, -155, 403, 602);

        // Creating animations starts here
        this.createFilm("camera", 2, FILM_LENGTH);
        // Creating animations ends here

        // Setting all interactives sprites starts here
        this.makeClickable(phone);
        // Setting all interactives sprites ends here

        this.trees = [treeButton, treeButton2, treeButton3];
        this.camera = camera;
        this.cameraTree = cameraTreeButton;
        this.onLoopFrame(camera, 2, FILM_LENGTH, () => {
            this.goto(camera, 1);
            this.game.ringPhone("GPhone", 5);
        });

        // All interactive events start here
        this.exitButton(exitButton, "up", () => this.game.goToRoom("behindlodge", -740));
        phone.on("pointerup", () => {
            this.takeItem(ITEMS.lostPhone, "havePhone", phone);
            this.showTrees();
        });

        this.trees.forEach((tree) => tree.on("pointerup", () => this.showMessage("herbCamp", "message1")));
        cameraTreeButton.on("pointerup", () => this.useCameraTree());
        fireButton.on("pointerup", () => this.showMessage("herbCamp", "message5"));
        plansButton.on("pointerup", () => this.showMessage("herbCamp", "message7"));
        // All interactive events end here

        phone.visible = !this.state.havePhone;
        camera.visible = this.state.setCam;
        this.showTrees();
    }

    showTrees() {
        const { havePhone, setCam } = this.state;
        this.showObjects([...this.trees, this.cameraTree], havePhone && !setCam);
    }

    useCameraTree() {
        if(this.holding(ITEMS.camera)) {
            this.placeCamera();
            return;
        }

        this.showMessage("herbCamp", this.state.setCam ? "message3" : "message2");
    }

    placeCamera() {
        this.game.heldItem = ITEMS.nothing;
        this.state.setCam = true;
        this.playSound("pop", 1, 60);
        this.showObjects(this.trees, false);
        this.camera.visible = true;
        this.goto(this.camera, 2);
    }
}
