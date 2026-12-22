import { getRoomPhoto, getRoomTile } from "../roomArt.js";

export default function RoomArt({ room, isLarge }) {
    return <img className="room-art" src={isLarge ? getRoomPhoto(room) : getRoomTile(room)} alt="" loading="lazy" decoding="async" />;
}
