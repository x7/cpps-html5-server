import { getRoomPhoto } from "../roomArt.js";
import { RoomPin } from "./Art.jsx";

const ROOM_WIDTH = 1520;
const ROOM_HEIGHT = 960;

export default function PinSpot({ room, pin, onPick }) {
    const pick = (event) => {
        const box = event.currentTarget.getBoundingClientRect();
        onPick({
            x: Math.round((event.clientX - box.left) / box.width * ROOM_WIDTH),
            y: Math.round((event.clientY - box.top) / box.height * ROOM_HEIGHT)
        });
    };

    return (
        <div className={onPick == null ? "pin-spot" : "pin-spot open"} onClick={onPick && pick}>
            <img src={getRoomPhoto(room)} alt="" />
            {pin.x != null && <span style={{ left: `${pin.x / ROOM_WIDTH * 100}%`, top: `${pin.y / ROOM_HEIGHT * 100}%` }}>{pin.item_id != null && <RoomPin id={pin.item_id} />}</span>}
        </div>
    );
}
