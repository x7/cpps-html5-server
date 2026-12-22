import { getWorld } from "./api.js";

const PHOTOS = import.meta.glob("./art/rooms/*/*.webp", { eager: true, query: "?url", import: "default" });
const TILES = import.meta.glob("./art/tiles/*/*.webp", { eager: true, query: "?url", import: "default" });

function findArt(files, folder, room) {
    const name = (room ?? "").toLowerCase().replace(/[^a-z]/g, "");
    const path = `./art/${folder}/${getWorld()}/`;

    return files[`${path}${name}.webp`] ?? files[`${path}igloo.webp`];
}

export function getRoomPhoto(room) {
    return findArt(PHOTOS, "rooms", room);
}

export function getRoomTile(room) {
    return findArt(TILES, "tiles", room);
}
