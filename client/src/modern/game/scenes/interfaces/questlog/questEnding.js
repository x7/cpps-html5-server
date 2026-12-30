import { SCENE_INTERFACE_QUEST_LOG } from "../../sceneNames";

const LEGEND_LABELS = { Places: -236, Games: -78, Shops: 75, Pets: 229 };
const LEGEND_CORNER = { x: 283, y: 97.5, scale: 0.86 };
const LEGEND_PAUSE = 1400;
const LEGEND_MOVE = 920;

// shows where the map buttons are, then hands over to the real map
export function playLegendAnimation(scene, onDone) {
    // questEndingBlocker
    const questEndingBlocker = scene.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
    questEndingBlocker.setOrigin(0, 0);
    questEndingBlocker.setInteractive();

    // questLegend
    const questLegend = scene.add.container(804, 468);
    questLegend.add(scene.add.image(5, -5, "questlog", "questlog/map/legend"));
    for(const [text, x] of Object.entries(LEGEND_LABELS)) {
        const label = scene.add.text(x + 5, 75, text, { fontFamily: "cpBurbankSmallBold", fontSize: "25px", color: "#666666" });
        label.setOrigin(0.5, 0.5);
        questLegend.add(label);
    }

    scene.questPanel.visible = false;
    scene.questMapTint.visible = true;
    scene.tweens.add({
        targets: questLegend,
        ...LEGEND_CORNER,
        delay: LEGEND_PAUSE,
        duration: LEGEND_MOVE,
        ease: "Sine.easeInOut",
        onComplete: () => {
            scene.sceneManager.stop(SCENE_INTERFACE_QUEST_LOG);
            onDone();
        }
    });
}
