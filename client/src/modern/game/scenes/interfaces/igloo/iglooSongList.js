import { changeIgloo, saveIglooLayout } from "./iglooEditorHelper";
import { checkMember } from "../../../../../shared/game/membership/membership.js";

const SONGS = [
    { id: 3, name: "I've Been Delayed" },
    { id: 101, name: "Organic Journey" },
    { id: 351, name: "Herbert Style" },
    { id: 242, name: "Mix Maestro" },
    { id: 596, name: "Bulls Eye" },
    { id: 342, name: "Operation Blackout" },
    { id: 222, name: "Carnival Fun" },
    { id: 8, name: "I'm A Mod" },
    { id: 506, name: "Party In My Iggy" },
    { id: 28, name: "Epic Island" },
    { id: 58, name: "CP Music Mashup 2016" },
    { id: 57, name: "CP Music Mashup 2015" },
    { id: 56, name: "CP Music Mashup 2014" },
    { id: 55, name: "CP Music Mashup 2013" }
];

const SONGS_PER_COLUMN = 5;
const COLUMN_WIDTH = 357;
const ROW_HEIGHT = 60;

const SONG_STYLE = { fontFamily: "cpBurbankSmall", fontSize: "16px", color: "#3d82c4" };

export function createSongList(scene) {
    const songs = scene.add.container(297, 183);
    songs.setScale(0.956);
    SONGS.forEach((song, index) => {
        const column = Math.floor(index / SONGS_PER_COLUMN);
        const row = index % SONGS_PER_COLUMN;
        songs.add(createSong(scene, song, column * COLUMN_WIDTH, row * ROW_HEIGHT));
    });

    return songs;
}

export function showSelectedSong(scene) {
    for(const song of scene.musicMenu.songs.list) {
        const selected = song.songId === scene.editIgloo.music;
        song.background.setFrame(selected ? "iglooeditor16/musicSong2" : "iglooeditor16/musicSong1");
        song.label.setColor(selected ? "#ffffff" : "#3d82c4");
    }
}

function createSong(scene, song, x, y) {
    const background = scene.add.image(0, 0, "iglooeditor16", "iglooeditor16/musicSong1");
    background.setOrigin(0, 0);
    background.setInteractive({ useHandCursor: true });
    background.on("pointerup", () => {
        selectSong(scene, song.id);
    });

    const label = scene.add.text(51, 14, song.name, SONG_STYLE);
    const container = scene.add.container(x, y, [background, label]);
    Object.assign(container, { songId: song.id, background, label });

    return container;
}

function selectSong(scene, songId) {
    const music = scene.editIgloo.music === songId ? 0 : songId;
    if(music !== 0 && !checkMember(scene, "igloo_play_music")) {
        return;
    }

    changeIgloo(scene, { music });
    showSelectedSong(scene);
    saveIglooLayout(scene);
}
