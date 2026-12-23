import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class BehindLodgeRoom extends Mission9Room {
    create() {
        this.width = 1489;

        // lodge
        this.add.image(5, 9, "lodge");

        const lodgeDoor = this.addButton("lodgeDoor", [42, 257], [42, 257], [51, 252]);

        // bushes
        this.add.image(-12, 374, "bushes");

        const farShoreButton = this.addHitArea(1963, 267, "farShoreButtonHit");

        // snowBank
        this.add.image(-1, 678, "snowBank");

        // Creating animations starts here
        // Creating animations ends here

        // All interactive events start here
        this.exitButton(lodgeDoor, "up", () => this.game.goToRoom("lodge", -640));
        this.exitButton(farShoreButton, "up", () => this.lookAcross());
        // All interactive events end here
    }

    lookAcross() {
        const { viewedBinocs, setCam } = this.state;
        if(viewedBinocs) {
            this.visitCamp(setCam);
            return;
        }

        if(!this.holding(ITEMS.binoculars)) {
            this.showMessage("lodge", "message20");
            return;
        }

        this.state.viewedBinocs = true;
        this.game.heldItem = ITEMS.nothing;
        this.game.putItemInInventory(ITEMS.binoculars);
        this.game.goToRoom("binocs");
    }

    visitCamp(setCam) {
        if(setCam) {
            this.showMessage("lodge", "message21");
            return;
        }

        this.game.goToRoom("herbscamp", -640);
    }
}
