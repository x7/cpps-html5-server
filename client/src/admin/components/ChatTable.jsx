import { Fragment } from "react";
import { CHAT_STATUS, clock, groupByDay } from "../format.js";
import { PenguinHead } from "./Art.jsx";

export default function ChatTable({ messages, hidePenguin, picked, fresh, onPick, children }) {
    const getClass = (message) => ["line", message.status, message.id === picked ? "open" : "", fresh?.has(message.id) ? "fresh" : ""].join(" ");
    const columns = hidePenguin ? 5 : 6;

    return (
        <table className="chat">
            <thead>
                <tr><th className="when">Time</th>{!hidePenguin && <th className="who">Penguin</th>}<th>Message</th><th className="status" /><th className="place">Room</th><th className="place">Server</th></tr>
            </thead>
            {groupByDay(messages).map((group) => (
                <tbody key={group.label}>
                    <tr className="day"><th colSpan={columns}>{group.label}</th></tr>
                    {group.entries.map((message) => (
                        <Fragment key={message.id}>
                            <tr className={getClass(message)} onClick={() => onPick?.(message.id)}>
                                <td className="when"><time>{clock(message.created_at)}</time></td>
                                {!hidePenguin && <td className="who"><Speaker message={message} /></td>}
                                <td className="said">{message.message}</td>
                                <td className="status">{message.status !== "sent" && CHAT_STATUS[message.status]}</td>
                                <td className="place">{message.room}</td>
                                <td className="place">{message.server || "Not saved"}</td>
                            </tr>
                            {message.id === picked && <tr className="around"><td colSpan={columns}>{children(message)}</td></tr>}
                        </Fragment>
                    ))}
                </tbody>
            ))}
        </table>
    );
}

function Speaker({ message }) {
    if(message.penguin_id == null) {
        return message.username;
    }

    return <a href={"/admin/players/" + message.penguin_id}><PenguinHead penguin={message} size={30} />{message.username}</a>;
}
