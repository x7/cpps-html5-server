import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { SCENE_ROOM_DANCE_CLUB } from "../../sceneNames";
import { getTracks } from "../../../../../shared/game/music/musicTracks.js";
import { createSongList, createTrackList, showSelectedSong, showTracks } from "./iglooSongList.js";

const MENU_OPEN_Y = 64;
const STUDIO_SCALE = 0.956;

const BLUE_TEXT = { fontFamily: "cpBurbankSmallBold", color: "#3d82c4", align: "center" };
const BUTTON_STYLE = { ...BLUE_TEXT, fontSize: "18px" };
const DESCRIPTION_STYLE = { ...BLUE_TEXT, fontSize: "24px", wordWrap: { width: 565 } };
const GO_THERE_STYLE = { ...BLUE_TEXT, fontSize: "29px" };
const TAB_STYLE = { ...BLUE_TEXT, fontSize: "32px" };

export function createIglooMusicMenu(scene, parts) {
    const menu = scene.iglooMusic;
    parts.overlay.setTexture("iglooeditor16", "iglooeditor16/musicOverlay");
    parts.penguinPanel.setTexture("iglooeditor16", "iglooeditor16/musicPenguinPanel");
    parts.tabLabels.visible = false;

    const frame = addImage(scene, 264, 2, "musicFrame");
    const studio = createStudioTab(scene);
    const tracks = createTrackList(scene);
    addInFrontOf(menu, parts.overlay, [frame, ...Object.values(studio), tracks]);

    parts.goToButton.setPosition(1000, 105);
    const goToLabel = addLabel(scene, 1114, 127, "Go to SoundStudio", BUTTON_STYLE);
    addInFrontOf(menu, parts.goToButton, goToLabel);

    const penguinTabLabel = addLabel(scene, 434, 42, "Club Penguin Music", TAB_STYLE);
    const studioTabLabel = addLabel(scene, 785, 42, "SoundStudio", TAB_STYLE);
    addInFrontOf(menu, parts.tabLabels, [penguinTabLabel, studioTabLabel]);

    const songs = createSongList(scene);
    addInFrontOf(menu, parts.penguinPanel, songs);

    scene.musicMenu = { songs, tracks, studio, penguinPanel: parts.penguinPanel };
    showPenguinTab(scene, true);
}

export function joinSoundStudio() {
    onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB, 660, 270);
}

export function openIglooMusicMenu(scene) {
    showIglooPanel(scene.iglooMusic, true);
    scene.iglooMusic.y = MENU_OPEN_Y;
    showPenguinTab(scene, true);
    showSelectedSong(scene);
}

export function closeIglooMusicMenu(scene) {
    showIglooPanel(scene.iglooMusic, false);
    scene.iglooMusic.y = 0;
}

export function showPenguinTab(scene, shown) {
    const menu = scene.musicMenu;
    menu.penguinPanel.visible = shown;
    showIglooPanel(menu.songs, shown);
    showIglooPanel(menu.tracks, !shown);
    for(const part of Object.values(menu.studio)) {
        part.visible = !shown;
        if(part.input) {
            part.input.enabled = !shown;
        }
    }

    if(!shown) {
        showSavedTracks(scene);
    }
}

async function showSavedTracks(scene) {
    const { studio } = scene.musicMenu;
    studio.description.visible = false;
    const tracks = await getTracks();
    if(!studio.panel.active || !studio.panel.visible) {
        return;
    }

    showTracks(scene, tracks);
    studio.description.visible = tracks.length === 0;
}

function createStudioTab(scene) {
    const panel = addImage(scene, 284, 92, "musicStudioPanel");
    panel.setScale(STUDIO_SCALE);
    const description = scene.add.text(611, 291, "Members can record and share tracks in SoundStudio!", DESCRIPTION_STYLE);
    description.setOrigin(0.5, 0);

    const goThereButton = addImage(scene, 1000, 201, "musicGoThere");
    goThereButton.setScale(STUDIO_SCALE);
    goThereButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(goThereButton, "iglooeditor16/musicGoThere");
    goThereButton.on("pointerup", () => {
        joinSoundStudio();
    });

    const goThereLabel = addLabel(scene, 1128, 235, "Go There!", GO_THERE_STYLE);

    return { panel, description, goThereButton, goThereLabel };
}

function addInFrontOf(menu, part, children) {
    menu.addAt(children, menu.getIndex(part) + 1);
}

function addImage(scene, x, y, frame) {
    const image = scene.add.image(x, y, "iglooeditor16", `iglooeditor16/${frame}`);
    image.setOrigin(0, 0);

    return image;
}

function addLabel(scene, x, y, text, style) {
    const label = scene.add.text(x, y, text, style);
    label.setOrigin(0.5, 0.5);

    return label;
}
