import { useState } from "react";
import { request } from "../api.js";
import { getBanTimeLeft } from "../format.js";
import BanDialog from "./BanDialog.jsx";
import Dialog from "./Dialog.jsx";
import Icon from "./Icon.jsx";
import { CoinsDialog, ItemDialog, StripesDialog } from "./AccountDialogs.jsx";

export default function PlayerActions({ player, isAdmin, onlyModerate, notify, onChanged }) {
    const [open, setOpen] = useState(null);
    const close = () => setOpen(null);
    const { username, activeBan } = player;

    const send = async (path, body, message) => {
        try {
            await request("POST", `/players/${player.id}/${path}`, body);
            notify(message, "good");
            onChanged();
        } catch(error) {
            notify(error.message, "bad");
            return false;
        }

        return true;
    };

    const save = async (path, body, message) => {
        if(await send(path, body, message)) {
            close();
        }
    };

    const giveItem = (item) => send("inventory/add", { itemId: item.id }, `Gave ${username} ${item.name}`);
    const dialog = { player: player, onClose: close, onSave: save };

    return (
        <>
            <div className="actions">
                <RoundButton icon="whistle" label="Kick" onClick={() => setOpen("kick")} disabled={player.online === false} />
                {activeBan == null && <RoundButton icon="padlock" label="Ban" onClick={() => setOpen("ban")} />}
                {activeBan != null && <RoundButton icon="key" label="Lift ban" onClick={() => setOpen("unban")} />}
                {!onlyModerate && <RoundButton icon="megaphone" label="Reset warnings" onClick={() => setOpen("warnings")} disabled={player.warnings === 0} />}
                {!onlyModerate && isAdmin && (
                    <>
                        <RoundButton icon="coin" label="Set coins" onClick={() => setOpen("coins")} />
                        <RoundButton icon="shirt" label="Give item" onClick={() => setOpen("item")} />
                        <RoundButton icon="stripes" label="Stripes" onClick={() => setOpen("stripes")} />
                    </>
                )}
            </div>

            {open === "kick" && (
                <AskDialog title={`Kick ${username}?`} label="Kick" onClose={close} onSave={() => save("kick", {}, `${username} was kicked`)}>
                    They'll see the kick message and can log back in straight away.
                </AskDialog>
            )}
            {open === "unban" && (
                <AskDialog title={`Lift the ban on ${username}?`} label="Lift ban" onClose={close} onSave={() => save("unban", {}, `${username} was unbanned`)}>
                    {getBanTimeLeft(activeBan)}. They'll be able to log in again straight away.
                </AskDialog>
            )}
            {open === "warnings" && (
                <AskDialog title="Reset chat warnings?" label="Reset" onClose={close} onSave={() => save("warnings/reset", {}, "Warnings reset")}>
                    {username} has {player.warnings} of {player.maxWarnings}. This puts it back to 0.
                </AskDialog>
            )}
            {open === "ban" && <BanDialog {...dialog} />}
            {open === "coins" && <CoinsDialog {...dialog} />}
            {open === "stripes" && <StripesDialog {...dialog} />}
            {open === "item" && <ItemDialog player={player} onClose={close} onGive={giveItem} />}
        </>
    );
}

function RoundButton({ icon, label, onClick, disabled }) {
    return (
        <button className="round" onClick={onClick} disabled={disabled}>
            <span><Icon name={icon} size={32} /></span>
            {label}
        </button>
    );
}

export function AskDialog({ title, label, onClose, onSave, children }) {
    return (
        <Dialog title={title} onClose={onClose}>
            <p>{children}</p>
            <div className="buttons">
                <button className="button" onClick={onClose}>Cancel</button>
                <button className="button gold" autoFocus onClick={onSave}>{label}</button>
            </div>
        </Dialog>
    );
}
