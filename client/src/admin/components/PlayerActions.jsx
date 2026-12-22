import { useState } from "react";
import { getWorld } from "../api.js";
import { BAN_LENGTHS, isNameReport } from "../format.js";
import { useShortcut } from "../hooks/useShortcut.js";
import ActionDialog from "./ActionDialog.jsx";
import BanDialog from "./BanDialog.jsx";
import Icon from "./Icon.jsx";
import { MuteDialog, WarnDialog } from "./WarnDialogs.jsx";

function getAsk(open, { id, username }) {
    const asks = {
        kick: {
            title: `Kick ${username}?`,
            text: "They'll be removed from the game, but can log back in straight away.",
            label: "Kick",
            path: `/players/${id}/kick`,
            message: `${username} was kicked`,
            canHandle: true
        },
        deny: {
            title: `Deny the name ${username}?`,
            text: `Other players will see P${id} from the next room they go to.${getWorld() === "modern" ? " They have to pick a new name when they log in again." : ""}`,
            label: "Deny name",
            tone: "danger",
            path: `/usernames/${id}/deny`,
            message: `${username} denied`,
            canHandle: true
        },
        accept: {
            title: `Accept the name ${username}?`,
            text: "They can keep this name, and other players will see it again.",
            label: "Accept name",
            tone: "good",
            path: `/usernames/${id}/accept`,
            message: `${username} accepted`
        },
        unmute: {
            title: `Unmute ${username}?`,
            text: "They'll be able to chat again straight away.",
            label: "Unmute",
            path: `/players/${id}/unmute`,
            message: `${username} can chat again`
        },
        unban: {
            title: `Lift the ban on ${username}?`,
            text: "They'll be able to log in again straight away.",
            label: "Lift ban",
            path: `/players/${id}/unban`,
            message: `${username} was unbanned`
        }
    };

    return asks[open];
}

function getLimit({ online, warnings, maxWarnings }) {
    if(!online) {
        return "They're offline, so you can't kick or warn them.";
    }

    return warnings >= maxWarnings ? `They already have ${warnings} of ${maxWarnings} warnings.` : null;
}

export default function PlayerActions({ player, report }) {
    const [open, setOpen] = useState(null);
    const [length, setLength] = useState(null);
    const { username, online, activeBan, activeMute } = player;
    const limit = getLimit(player);
    const isDenied = player.username_denied === 1;
    const ask = getAsk(open, player);
    const close = () => setOpen(null);

    const startBan = (picked) => {
        setLength(picked);
        setOpen("ban");
    };
    useShortcut("b", () => startBan(null), activeBan == null);

    return (
        <div className="player-actions">
            <div className="quick-actions">
                <button className="button" disabled={!online} onClick={() => setOpen("kick")}><Icon name="boot" />Kick</button>
                <button className="button" disabled={limit != null} onClick={() => setOpen("warn")}><Icon name="warning" />Warn</button>
                <button className="button" onClick={() => setOpen(activeMute == null ? "mute" : "unmute")}><Icon name="chat-slash" />{activeMute == null ? "Mute" : "Unmute"}</button>
                <button className={report != null && isNameReport(report) ? "button primary" : "button"} onClick={() => setOpen(isDenied ? "accept" : "deny")}><Icon name="identification-card" />{isDenied ? "Accept name" : "Deny name"}</button>
            </div>
            {limit != null && <p className="note">{limit}</p>}
            {activeBan != null && <button className="button primary" onClick={() => setOpen("unban")}><Icon name="lock-key-open" />Lift ban</button>}
            {activeBan == null && (
                <div className="ban-lengths" role="group" aria-label={`Ban ${username} for`}>
                    <h3>Ban for<kbd>B</kbd></h3>
                    {BAN_LENGTHS.map((entry) => <button key={entry.label} className="button danger" onClick={() => startBan(entry)}>{entry.label}</button>)}
                </div>
            )}

            {ask != null && <ActionDialog key={open} player={player} report={ask.canHandle ? report : null} {...ask} onClose={close} />}
            {open === "warn" && <WarnDialog player={player} report={report} onClose={close} />}
            {open === "mute" && <MuteDialog player={player} report={report} onClose={close} />}
            {open === "ban" && <BanDialog player={player} report={report} picked={length} onClose={close} />}
        </div>
    );
}
