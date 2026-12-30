const CENTER_X = 380;
const CENTER_Y = 240;

export function setMovieButton(button, onRelease, { frames = ["_up", "_over", "_down"], name = null, text = "" } = {}) {
    const [up, over, down] = frames;
    const show = (frame) => {
        button.gotoAndStop(frame);
        if(name != null) {
            button.child(name).setText(text);
        }
    };

    show(up);
    button.onRollOver = () => show(over);
    button.onRollOut = () => show(up);
    button.onPress = () => show(down);
    button.onRelease = () => {
        show(over);
        onRelease();
    };
}

export function scaleFromCenter(view, scale, x = CENTER_X, y = CENTER_Y) {
    view.setScale(scale);
    view.setPosition(x - CENTER_X * scale, y - CENTER_Y * scale);
}
