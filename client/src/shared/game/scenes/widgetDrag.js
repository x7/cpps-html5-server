const widgetPositions = {};

export function addWidgetDrag(scene, widget, handle) {
    const key = scene.scene.key;
    const saved = widgetPositions[key];
    if(saved != null) {
        widget.setPosition(saved.x, saved.y);
    }

    let drag = null;

    handle.on("pointerdown", (pointer) => {
        drag = { x: pointer.x - widget.x, y: pointer.y - widget.y };
    });

    scene.input.on("pointermove", (pointer) => {
        if(drag == null) {
            return;
        }

        widget.setPosition(pointer.x - drag.x, pointer.y - drag.y);
        widgetPositions[key] = { x: widget.x, y: widget.y };
    });

    scene.input.on("pointerup", () => {
        drag = null;
    });
}
