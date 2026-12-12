import questData from "../../../gamedata/closeups/rainbowPuffleQuest.json";

const noteLayouts = questData.noteLayouts;
const noteOrder = questData.noteOrder;

export function addNotePiece(scene, note, frame) {
    const piece = scene.add.image(-40, -40, "rainbowpufflequest", `rainbowpufflequest/${frame}`);
    piece.setOrigin(0, 0);
    piece.setData("frame", frame);
    note.add(piece);

    return piece;
}

export function switchTask(scene, selected) {
    for(let i = 0; i < scene.taskNotes.length; i++) {
        const task = i + 1;
        const note = scene.taskNotes[i];
        const layout = noteLayouts[task][selected];
        const active = task === selected;

        note.setPosition(layout.x, layout.y);
        note.setScale(layout.scale);
        note.setAngle(layout.angle);
        setNoteTint(note, active);
        note.first.input.enabled = !active;
    }

    scene.taskGoThere.input.enabled = selected === 1;

    const order = noteOrder[selected];
    for(let i = 0; i < order.length; i++) {
        scene.taskNotesGroup.bringToTop(scene.taskNotes[order[i] - 1]);
    }
}

function setNoteTint(note, active) {
    for(const piece of note.list) {
        piece.setFrame(getNotePieceFrame(piece.getData("frame"), active));
    }
}

function getNotePieceFrame(frame, active) {
    if(active) {
        return `rainbowpufflequest/${frame}`;
    }

    return `rainbowpufflequest/${frame}Tinted`;
}
