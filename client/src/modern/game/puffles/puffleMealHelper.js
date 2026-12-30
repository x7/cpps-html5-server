import { FIRE_FRAME } from "../scenes/world/rooms/pizzaparlor/pizzaOven.js";
import { setDigEnabled } from "./puffleDigHelper.js";
import { updateWalkingPuffle } from "./puffleHelper";

// the owner's puffle waits until the oven is done, the others only see it eat

export function handlePuffleMeal({ owner, puffle }) {
    const update = updateWalkingPuffle(owner, puffle);
    if(update == null) {
        return;
    }

    const { penguin, before } = update;
    const { walkingPuffle } = penguin;
    if(!walkingPuffle.isShown()) {
        return;
    }

    if(!penguin.isLocalPlayer()) {
        walkingPuffle.playMeal(0, () => {});
        return;
    }

    const oven = walkingPuffle.holder.scene.pizzaOven;
    setDigEnabled(false);
    oven?.bake();
    walkingPuffle.playMeal(FIRE_FRAME, () => {
        setDigEnabled(true);
        if(oven?.scene.pizzaOven === oven && oven.scene.sys.isActive()) {
            oven.showStats("food", penguin, before, puffle);
        }
    });
}
