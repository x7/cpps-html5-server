import { useState } from "react";
import { send } from "../api.js";
import { countOf, formatDay } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { scrollPage } from "../route.js";
import { ItemIcon } from "../components/Art.jsx";
import { AskDialog } from "../components/Dialog.jsx";
import Dropdown from "../components/Dropdown.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import PinSpot from "../components/PinSpot.jsx";
import SearchBox from "../components/SearchBox.jsx";
import { Empty, Pending } from "../components/States.jsx";

const PINS_SHOWN = 24;
const DAYS_HIDDEN = 14;
const NO_ROOM = { key: "", label: "Pick a room" };

function readDay(day) {
    return new Date(day + "T12:00");
}

function addDays(day, amount) {
    const date = readDay(day);
    date.setDate(date.getDate() + amount);

    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, "0")).join("-");
}

function describeDates(pin) {
    if(pin.status === "planned") {
        return `Appears on ${formatDay(readDay(pin.starts_on))}, stays until ${formatDay(readDay(pin.ends_on))}`;
    }

    if(pin.status === "over") {
        return `Was there from ${formatDay(readDay(pin.starts_on))} to ${formatDay(readDay(pin.ends_on))}`;
    }

    return `In the room now, stays until ${formatDay(readDay(pin.ends_on))}`;
}

export default function Pins() {
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const { data, failed } = usePolling("/pins", 60);

    const edit = (pin) => {
        setEditing(pin);
        scrollPage(0);
    };

    const remove = async () => {
        if(await send(`/pins/${deleting.id}/delete`, {}, "Pin removed")) {
            setDeleting(null);
        }
    };

    if(data == null) {
        return <Pending failed={failed} />;
    }

    if(editing != null) {
        return <PinForm pin={editing} data={data} onClose={() => edit(null)} />;
    }

    const addNew = () => edit({ starts_on: data.today, ends_on: addDays(data.today, DAYS_HIDDEN) });
    const getRoomName = (id) => data.rooms.find((room) => room.id === id)?.name ?? id;

    return (
        <Page
            title="Pins"
            note="Players find these in a room and pick them up for free."
            tools={<button className="button primary" onClick={addNew}><Icon name="gift" />Hide a pin</button>}
        >
            {data.hidden.length === 0 && <Empty title="No pins hidden yet">Pick a pin, a room and a spot, and players can go looking for it.</Empty>}
            {data.hidden.map((pin) => <HiddenPin key={pin.id} pin={pin} room={getRoomName(pin.room)} onEdit={() => edit(pin)} onDelete={() => setDeleting(pin)} />)}
            {deleting != null && (
                <AskDialog title={`Remove the ${deleting.name}?`} label="Remove pin" tone="danger" onClose={() => setDeleting(null)} onSave={remove}>
                    It won't be in the room anymore. Players who already picked it up keep it.
                </AskDialog>
            )}
        </Page>
    );
}

function HiddenPin({ pin, room, onEdit, onDelete }) {
    return (
        <article className={"post " + pin.status}>
            <PinSpot room={room} pin={pin} />
            <div>
                <h2>{pin.name}</h2>
                <p className="lead">{room}</p>
                <p>{describeDates(pin)}</p>
                <div className="toolbar">
                    <button className="button" onClick={onEdit}><Icon name="pencil-simple" />Edit</button>
                    <button className="button danger" onClick={onDelete}>Remove</button>
                </div>
            </div>
        </article>
    );
}

function PinForm({ pin, data, onClose }) {
    const [itemId, setItemId] = useState(pin.item_id ?? null);
    const [room, setRoom] = useState(pin.room ?? "");
    const [spot, setSpot] = useState(pin.id == null ? null : { x: pin.x, y: pin.y });
    const [startsOn, setStartsOn] = useState(pin.starts_on);
    const [endsOn, setEndsOn] = useState(pin.ends_on);
    const [sending, setSending] = useState(false);
    const isNew = pin.id == null;
    const picked = data.pins.find((entry) => entry.id === itemId);
    const roomName = data.rooms.find((entry) => entry.id === room)?.name;

    const changeRoom = (key) => {
        setRoom(key);
        setSpot(null);
    };

    const save = async (event) => {
        event.preventDefault();
        setSending(true);
        const body = { item_id: itemId, room: room, x: spot.x, y: spot.y, starts_on: startsOn, ends_on: endsOn };
        if(await send(isNew ? "/pins" : `/pins/${pin.id}`, body, isNew ? "Pin hidden" : "Pin saved")) {
            onClose();
            return;
        }

        setSending(false);
    };

    return (
        <Page title={isNew ? "Hide a pin" : "Edit pin"} note="It appears in the room by itself on the first day and goes away after the last.">
            <form className="post-form" onSubmit={save}>
                <PinPicker pins={data.pins} picked={picked} onPick={setItemId} />
                <div className="field">
                    Room
                    <Dropdown label="Room" options={[NO_ROOM, ...data.rooms.map((entry) => ({ key: entry.id, label: entry.name }))]} value={room} onChange={changeRoom} />
                </div>
                {roomName != null && (
                    <div className="field">
                        Spot
                        <small>{spot == null ? "Click where the pin should be." : "Click somewhere else to move it."}</small>
                        <PinSpot room={roomName} pin={{ ...spot, item_id: itemId }} onPick={setSpot} />
                    </div>
                )}
                <div className="toolbar">
                    <label className="field">First day<input type="date" value={startsOn} onChange={(event) => setStartsOn(event.target.value)} required /></label>
                    <label className="field">Last day<input type="date" value={endsOn} min={startsOn} onChange={(event) => setEndsOn(event.target.value)} required /></label>
                </div>
                <footer>
                    <button type="button" className="button" onClick={onClose}>Cancel</button>
                    <button className="button primary" disabled={sending || picked == null || spot == null}>{isNew ? "Hide pin" : "Save"}</button>
                </footer>
            </form>
        </Page>
    );
}

function PinPicker({ pins, picked, onPick }) {
    const [search, setSearch] = useState("");
    const text = search.trim().toLowerCase();
    const found = pins.filter((pin) => pin.name.toLowerCase().includes(text) || String(pin.id) === text);
    const hidden = found.length - PINS_SHOWN;

    if(picked != null) {
        return (
            <div className="field">
                Pin
                <div className="toolbar">
                    <ItemIcon id={picked.id} size={48} />{picked.name}
                    <button type="button" className="button" onClick={() => onPick(null)}>Change</button>
                </div>
            </div>
        );
    }

    return (
        <div className="field">
            Pin
            <SearchBox label="Search pins" value={search} onChange={setSearch} autoFocus />
            <div className="pin-list">
                {found.slice(0, PINS_SHOWN).map((pin) => (
                    <button type="button" key={pin.id} onClick={() => onPick(pin.id)}><ItemIcon id={pin.id} size={48} />{pin.name}</button>
                ))}
            </div>
            {found.length === 0 && <small>No pin has that name.</small>}
            {hidden > 0 && <small>{countOf(hidden, "more pin")}, search to find them.</small>}
        </div>
    );
}
