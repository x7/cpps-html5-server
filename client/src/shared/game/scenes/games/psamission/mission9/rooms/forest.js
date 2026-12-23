import { ITEMS } from "../items.js";
import { Mission9Room } from "../mission9Room.js";

export class ForestRoom extends Mission9Room {
    create() {
        this.width = 3000;
        this.loops = true;

        // forestBackground
        this.add.image(-2, -32, "forestBackground");
        this.add.image(3998, -32, "forestBackgroundPart2");

        // sticks
        const sticks = this.add.sprite(3160, 462, "sticks/0001");

        // plazaPengs
        const plazaPengs = this.add.sprite(2062, 348, "plazaPengs/0001");

        const plazaButton = this.addHitArea(1989, 172, "plazaButtonHit");
        const coveButton = this.addHitArea(5048, 177, "coveButtonHit");

        // Creating animations starts here
        // Creating animations ends here

        plazaPengs.labels = { start: 1, stuck: 2, gone: 4 };

        // Setting all interactives sprites starts here
        this.makeClickable(sticks);
        // Setting all interactives sprites ends here

        // All interactive events start here
        this.exitButton(plazaButton, "up", () => this.game.goToRoom("plaza", -480));
        this.exitButton(coveButton, "up", () => this.showMessage("forest", "message1"));
        sticks.on("pointerup", () => this.takeItem(ITEMS.sticks, "haveSticks", sticks));
        // All interactive events end here

        this.placePlazaPengs(plazaPengs);
        sticks.visible = !this.state.haveSticks;
    }
}
