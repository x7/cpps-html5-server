import { useEffect, useRef } from "react";
import { formatDate, getServerName } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { Panel } from "./Frames.jsx";
import Icon from "./Icon.jsx";
import Lines from "./Lines.jsx";
import PlayerCard from "./PlayerCard.jsx";
import { Pending } from "./States.jsx";

export default function Said({ message, backLabel, onBack }) {
    const root = useRef(null);
    const { data: lines, failed } = usePolling(`/chat/${message.id}/around`, 15);

    useEffect(() => root.current.focus(), []);

    return (
        <div className="screen columns said-around" tabIndex={-1} ref={root}>
            <Panel className="conversation" aria-label="Conversation">
                <button className="button back" onClick={onBack}><Icon name="arrow-left" size={15} />{backLabel}</button>
                <header>
                    <div>
                        <h1>{message.room || "Not in a room"}</h1>
                        <p>{formatDate(message.created_at)}, {getServerName(message.server)}</p>
                    </div>
                </header>
                {lines == null && <Pending failed={failed} />}
                {lines != null && <Lines lines={lines} subject={message} picked={message.id} />}
            </Panel>
            <PlayerCard penguin={{ ...message, id: message.penguin_id }} />
        </div>
    );
}
