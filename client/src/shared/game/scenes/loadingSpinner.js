const SPINNER_SIZE = 52;
const SPINNER_COLOR = 0xa6a6a6;

export function addLoadingSpinner(scene, parent, x, y, { texture, frame, animation }) {
    const spinner = scene.add.sprite(x, y, texture, frame);
    spinner.setDisplaySize(SPINNER_SIZE, SPINNER_SIZE);
    spinner.setTint(SPINNER_COLOR);
    spinner.play(animation);
    parent.add(spinner);
    removeAfterLoading(scene, spinner);

    return spinner;
}

function removeAfterLoading(scene, spinner) {
    scene.load.once("complete", () => {
        spinner.destroy();
    });
}
