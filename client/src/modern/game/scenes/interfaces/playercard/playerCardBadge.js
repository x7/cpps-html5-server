import { createAnimation } from "../../../../../shared/animations/animations";
import { getCardPenguin } from "./playerCardHelper.js";

function playBadge(scene, sprite, name, framePrefix) {
    const animation = `playercard_member_${name}_play`;
    if(!scene.anims.exists(animation)) {
        createAnimation({
            "scene": scene,
            "logicalAnimationKey": `playercard_member_${name}`,
            "phaserAnimationKey": animation,
            "textureKey": "playercard-extra",
            "framePrefix": `memberBadge/${framePrefix}_`,
            "frames": Array.from({ length: 110 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });
    }

    sprite.play(animation);
}

function addBadgeSprite(scene, container, frame) {
    const sprite = scene.add.sprite(243.5, 179.5, "playercard-extra", frame);
    sprite.setOrigin(0, 0);
    container.add(sprite);

    return sprite;
}

export function createBadge(scene, container) {
    const penguin = getCardPenguin(scene.username, scene.isMine);
    if(penguin != null && !penguin.isMember()) {
        const playercardStar = scene.add.image(238.6, 181.7, "playercard-extra", "memberStar");
        playercardStar.setOrigin(0, 0);
        container.add(playercardStar);
        return;
    }

    const level = penguin?.getMembershipBadge() ?? 1;
    const hasChevron = level >= 2 && level <= 5;
    const playercardBadge = addBadgeSprite(scene, container, "memberBadge/memberBadge_0001");
    const playercardBadgeChevron = addBadgeSprite(scene, container, "memberBadge/memberBadge_0001");
    const playercardBadgeRibbon = addBadgeSprite(scene, container, "memberBadge/ribbon_0001");
    playercardBadgeChevron.visible = hasChevron;

    playBadge(scene, playercardBadge, "badge", "memberBadge");
    playBadge(scene, playercardBadgeRibbon, "ribbon", "ribbon");
    if(hasChevron) {
        playBadge(scene, playercardBadgeChevron, `chevron${level}`, `chevron${level}`);
    }
}
