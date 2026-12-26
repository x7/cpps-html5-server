import { ClientPenguin } from '../../../../penguin/clientPenguin.js';

const NINJA_MASK = 104;
const SLAB_FULLY_OPEN = 12;
const SLAB_STAYS_OPEN = 90;

export function hasNinjaMask() {
    return ClientPenguin.getClient().ownsItem(NINJA_MASK);
}

export function openSlab(slab) {
    const closing = slab.anims.isPlaying && slab.anims.getName() === "dojoextSlabClosePlay";
    if(closing && slab.anims.currentFrame.index <= SLAB_STAYS_OPEN) {
        showSlabDoor(slab);
        return;
    }

    slab.play("dojoextSlabOpenPlay");
    if(hasNinjaMask()) {
        slab.chain("dojoextSlabDoorPlay");
    }
}

function showSlabDoor(slab) {
    if(hasNinjaMask()) {
        slab.play("dojoextSlabDoorPlay");
        return;
    }

    slab.play({ key: "dojoextSlabOpenPlay", startFrame: slab.scene.anims.get("dojoextSlabOpenPlay").frames.length - 1 });
}

export function closeSlab(slab) {
    slab.chain();
    slab.play("dojoextSlabClosePlay");
}

export function setupSlabNote(slab, note, noteBtn) {
    const updateNote = (animation, frame) => {
        const slabFrame = frame.textureFrame.slice(-4);
        const noteFrame = `dojoext/note${slabFrame}`;
        note.visible = !hasNinjaMask() && note.texture.has(noteFrame);
        noteBtn.input.enabled = note.visible && Number(slabFrame) >= SLAB_FULLY_OPEN && Number(slabFrame) <= SLAB_FULLY_OPEN + SLAB_STAYS_OPEN;
        if(note.visible) {
            note.setFrame(noteFrame);
        }
    };

    noteBtn.input.enabled = false;
    slab.on("animationstart", updateNote);
    slab.on("animationupdate", updateNote);

    noteBtn.on("pointerover", () => {
        openSlab(slab);
        note.setFrame("dojoext/noteOver");
    });

    noteBtn.on("pointerout", () => {
        closeSlab(slab);
    });
}
