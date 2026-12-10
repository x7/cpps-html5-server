import { showIglooPanel } from "../../../../../shared/game/igloo/iglooEditorHelper";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { changeIgloo, saveIglooLayout } from "./iglooEditorHelper";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { SCENE_ROOM_DANCE_CLUB } from "../../sceneNames";

const SONGS = [
    [3, "I've Been Delayed"],
    [101, "Organic Journey"],
    [351, "Herbert Style"],
    [242, "Mix Maestro"],
    [596, "Bulls Eye"],
    [342, "Operation Blackout"],
    [222, "Carnival Fun"],
    [8, "I'm A Mod"],
    [506, "Party In My Iggy"],
    [28, "Epic Island"],
    [58, "CP Music Mashup 2016"],
    [57, "CP Music Mashup 2015"],
    [56, "CP Music Mashup 2014"],
    [55, "CP Music Mashup 2013"]
];

const SONG_SLOTS = [
    [-177.3, -102.05], [-177.3, -72.2], [-177.3, -42.35], [-177.3, -12.5], [-177.3, 17.35],
    [1.0, -102.8], [1.0, -72.7], [0.7, -42.6], [0.7, -12.5], [0.7, 17.6],
    [179.7, -103.05], [179.7, -73.2], [179.7, -43.35], [179.7, -13.5]
];

const LIST = { x: 635.9, y: 378.2, scale: 0.956 };
const TAB_LABELS = [[434, "Club Penguin Music"], [785, "SoundStudio"]];
const TAB_LABEL_Y = 42;
const SOUND_STUDIO_SPAWN = [660, 270];
const MENU_SHIFT = 64;
const SONG_TEXT = { x: 51, y: 14 };
const SONG_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "16px", color: "#3d82c4" };
const LABEL_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "18px", color: "#3d82c4", align: "center" };
const TAB_STYLE = { ...LABEL_STYLE, fontSize: "32px" };
const GO_THERE_STYLE = { ...LABEL_STYLE, fontSize: "29px" };
const DESCRIPTION_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "24px", color: "#3d82c4", align: "center", wordWrap: { width: 565 } };

export function createIglooMusicMenu(scene, parts) {
    const menu = scene.iglooMusic;
    parts.overlay.setTexture("iglooeditor16", "iglooeditor16/musicOverlay");
    parts.penguinPanel.setTexture("iglooeditor16", "iglooeditor16/musicPenguinPanel");

    const frame = scene.add.image(264, 2, "iglooeditor16", "iglooeditor16/musicFrame");
    frame.setOrigin(0, 0);

    const studio = scene.add.image(284, 92, "iglooeditor16", "iglooeditor16/musicStudioPanel");
    studio.setOrigin(0, 0);

    const description = scene.add.text(625.6, 300, "Members can record and share tracks in SoundStudio!", DESCRIPTION_STYLE);
    description.setOrigin(0.5, 0);

    const goThere = scene.add.image(1033.4, 206.3, "iglooeditor16", "iglooeditor16/musicGoThere");
    goThere.setOrigin(0, 0);
    goThere.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(goThere, "iglooeditor16/musicGoThere");
    goThere.on("pointerup", () => {
        joinSoundStudio();
    });

    const goThereLabel = scene.add.text(1167.4, 241.7, "Go There!", GO_THERE_STYLE);
    goThereLabel.setOrigin(0.5, 0.5);

    parts.goToButton.setPosition(1113.6 - parts.goToButton.width / 2, 105);
    const goToLabel = scene.add.text(1113.6, 126.5, "Go to SoundStudio", LABEL_STYLE);
    goToLabel.setOrigin(0.5, 0.5);

    menu.addAt([frame, studio, description, goThere, goThereLabel], menu.getIndex(parts.overlay) + 1);
    menu.addAt(goToLabel, menu.getIndex(parts.goToButton) + 1);

    parts.tabLabels.visible = false;
    for(const [x, label] of TAB_LABELS) {
        const tabLabel = scene.add.text(x, TAB_LABEL_Y, label, TAB_STYLE);
        tabLabel.setOrigin(0.5, 0.5);
        menu.addAt(tabLabel, menu.getIndex(parts.tabLabels) + 1);
    }

    const songs = scene.add.container(LIST.x, LIST.y, SONG_SLOTS.map(([x, y], idx) => createSong(scene, x, y, SONGS[idx])));
    songs.setScale(LIST.scale);
    menu.addAt(songs, menu.getIndex(parts.penguinPanel) + 1);

    scene.musicMenu = { songs, studio: [studio, description, goThere, goThereLabel], penguinPanel: parts.penguinPanel };
    showPenguinTab(scene, true);
}

export function joinSoundStudio() {
    onJoinRoomTrigger(SCENE_ROOM_DANCE_CLUB, ...SOUND_STUDIO_SPAWN);
}

export function openIglooMusicMenu(scene) {
    showIglooPanel(scene.iglooMusic, true);
    scene.iglooMusic.y = MENU_SHIFT;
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
    for(const part of menu.studio) {
        part.visible = !shown;
        if(part.input) {
            part.input.enabled = !shown;
        }
    }
}

function createSong(scene, x, y, song) {
    const row = scene.add.image(x * 2, y * 2, "iglooeditor16", "iglooeditor16/musicSong3");
    row.setOrigin(0, 0);
    if(song == null) {
        return row;
    }

    const [id, name] = song;
    const text = scene.add.text(row.x + SONG_TEXT.x, row.y + SONG_TEXT.y, name, SONG_STYLE);
    const container = scene.add.container(0, 0, [row, text]);
    Object.assign(container, { songId: id, row, text });

    row.setInteractive({ useHandCursor: true });
    row.on("pointerup", () => {
        selectSong(scene, id);
    });

    return container;
}

function selectSong(scene, id) {
    const music = scene.editIgloo.music === id ? 0 : id;
    changeIgloo(scene, { music });
    showSelectedSong(scene);
    saveIglooLayout(scene);
}

function showSelectedSong(scene) {
    const music = scene.editIgloo.music;
    for(const song of scene.musicMenu.songs.list) {
        if(song.songId == null) {
            continue;
        }

        const selected = song.songId === music;
        song.row.setFrame(selected ? "iglooeditor16/musicSong2" : "iglooeditor16/musicSong1");
        song.text.setColor(selected ? "#ffffff" : "#3d82c4");
    }
}
