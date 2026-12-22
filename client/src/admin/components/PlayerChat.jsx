import { CHAT_STATUS, clock, formatDate, getServerName, groupByDay } from "../format.js";
import RoomArt from "./RoomArt.jsx";

export default function PlayerChat({ messages, fresh }) {
    return groupByDay(messages).map((day) => (
        <section key={day.label} className="said-day">
            <h3>{day.label}</h3>
            <ol>
                {day.entries.map((message) => <Spoken key={message.id} message={message} isFresh={fresh.has(message.id)} />)}
            </ol>
        </section>
    ));
}

function Spoken({ message, isFresh }) {
    const { room, server, status } = message;
    const className = ["spoken", status === "sent" ? "" : "flagged", isFresh ? "fresh" : ""].join(" ");

    return (
        <li className={className}>
            <time title={formatDate(message.created_at)}>{clock(message.created_at)}</time>
            <span className="spoken-place">{room && <RoomArt room={room} />}<span><b>{room || "No room"}</b>{getServerName(server)}</span></span>
            <p>{message.message}</p>
            {status !== "sent" && <em>{CHAT_STATUS[status]}</em>}
        </li>
    );
}
