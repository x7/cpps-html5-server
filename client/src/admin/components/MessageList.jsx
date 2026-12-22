import { CHAT_STATUS, clock, formatDate } from "../format.js";
import { PenguinHead } from "./Art.jsx";
import DayBox from "./DayBox.jsx";
import Icon from "./Icon.jsx";
import { PlayerLink } from "./PlayerBits.jsx";

export default function MessageList({ messages, fresh, onPick }) {
    return (
        <DayBox entries={messages} className="messages">
            {(message) => <Message key={message.id} message={message} isFresh={fresh.has(message.id)} onPick={onPick} />}
        </DayBox>
    );
}

function Message({ message, isFresh, onPick }) {
    const className = ["message", message.status === "sent" ? "" : "flagged", isFresh ? "fresh" : ""].join(" ");

    return (
        <li className={className}>
            <PenguinHead penguin={message} size={40} />
            <div>
                <p className="speaker"><PlayerLink id={message.penguin_id} name={message.username} /><span className="where">{[message.room, message.server].filter(Boolean).join(", ")}</span></p>
                <button className="said" title="See what was said around it" onClick={() => onPick(message)}>{message.message}</button>
            </div>
            {message.status !== "sent" && <span className="status">{CHAT_STATUS[message.status]}</span>}
            <time title={formatDate(message.created_at)}>{clock(message.created_at)}</time>
            <Icon name="caret-right" size={14} />
        </li>
    );
}
