import { useState } from "react";
import badge from "../art/ui/reports.webp";
import { send } from "../api.js";
import { LOG_ACTIONS, countOf, formatDate, formatDay, timeAgo } from "../format.js";
import { useArrowKeys } from "../hooks/useArrowKeys.js";
import { usePages } from "../hooks/usePages.js";
import { usePolling } from "../hooks/usePolling.js";
import { useWeek } from "../hooks/useWeek.js";
import Dialog, { AskDialog, DialogButtons } from "../components/Dialog.jsx";
import Dropdown from "../components/Dropdown.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import LogList from "../components/LogList.jsx";
import PagedList from "../components/PagedList.jsx";
import { Empty, Pending } from "../components/States.jsx";

const ROLES = [
    { key: "moderator", label: "Moderator", text: "Checks chat, reports and names, and can warn, mute, kick and ban" },
    { key: "admin", label: "Admin", text: "Can also change coins, items, membership and staff" }
];

const COUNTED = [
    { word: "ban", actions: ["ban"] },
    { word: "kick", actions: ["kick"] },
    { word: "warning", actions: ["warn"] },
    { word: "mute", actions: ["mute"] },
    { word: "report", actions: ["handle report"] },
    { word: "name", actions: ["accept username", "deny username"] }
];

export default function Staff({ moderator }) {
    const [adding, setAdding] = useState(false);
    const [picked, setPicked] = useState(null);
    const { data: staff, failed } = usePolling("/moderators", 60);
    const shown = staff?.find((member) => member.id === picked) ?? staff?.[0];
    useArrowKeys((staff ?? []).map((member) => member.id), shown?.id, setPicked);
    if(staff == null) {
        return <Pending failed={failed} />;
    }

    return (
        <>
            <Member key={shown.id} member={shown} isMe={shown.username === moderator.username} side={<Members staff={staff} shown={shown} onPick={setPicked} />} onAdd={() => setAdding(true)} />
            {adding && <AddDialog onClose={() => setAdding(false)} />}
        </>
    );
}

function Members({ staff, shown, onPick }) {
    return (
        <nav className="panel side-list" aria-label="Staff">
            <h2>Staff<span className="count">{staff.length}</span></h2>
            {staff.map((member) => (
                <button key={member.id} className="row" aria-current={member === shown ? "true" : undefined} onClick={() => onPick(member.id)}>
                    <img src={badge} alt="" />
                    <span><b>{member.username}</b><span>{getRole(member)}</span></span>
                    <time>{member.last_login_at == null ? "Not yet" : timeAgo(member.last_login_at)}</time>
                </button>
            ))}
        </nav>
    );
}

function getRole(member) {
    return ROLES.find((role) => role.key === member.role)?.label;
}

function describeWeek(entries) {
    const counts = COUNTED.map(({ word, actions }) => ({ word: word, amount: entries.filter((entry) => actions.includes(entry.action)).length }));
    const parts = counts.filter(({ amount }) => amount > 0).map(({ word, amount }) => countOf(amount, word));

    return parts.length === 0 ? "No bans, kicks, reports or names" : parts.join(", ");
}

function Member({ member, isMe, side, onAdd }) {
    const [action, setAction] = useState("");
    const log = usePages("/log", { staff: member.username, action: action }, 60);
    const week = useWeek(member.username);
    const role = ROLES.find((entry) => entry.key === member.role);

    const changeAction = (value) => {
        setAction(value);
        log.goToNewest();
    };

    return (
        <Page
            className="member"
            title={member.username}
            note={`${role.label}. ${role.text}.`}
            tools={<button className="button primary" onClick={onAdd}><Icon name="user-plus" />Add someone</button>}
            side={side}
        >
            <dl className="box member-facts">
                <div><dt>Last 7 days</dt><dd>{week != null && describeWeek(week)}</dd></div>
                <div><dt>Last signed in</dt><dd>{member.last_login_at == null ? "Not yet" : formatDate(member.last_login_at)}</dd></div>
                <div><dt>Added</dt><dd>{formatDay(member.created_at)}</dd></div>
            </dl>
            {!isMe && <MemberActions member={member} />}
            <div className="toolbar member-activity">
                <h2>Activity</h2>
                <Dropdown label="Action" options={LOG_ACTIONS} value={action} onChange={changeAction} />
            </div>
            <PagedList list={log} word="Entries" empty={<Empty title={action === "" ? "Nothing yet" : "Nothing matches"}>{action === "" ? "Bans, kicks and reviews in this game are listed here." : "Try another action."}</Empty>}>
                {(entries) => <LogList entries={entries} fresh={log.fresh} />}
            </PagedList>
        </Page>
    );
}

function MemberActions({ member }) {
    const [open, setOpen] = useState(null);
    const close = () => setOpen(null);

    const save = async (path, body, message) => {
        if(await send(`/moderators/${member.id}/${path}`, body, message)) {
            close();
        }
    };

    return (
        <div className="toolbar member-actions">
            <button className="button" onClick={() => setOpen("role")}><Icon name="identification-card" />Change role</button>
            <button className="button" onClick={() => setOpen("password")}><Icon name="key" />Reset password</button>
            <button className="button danger" onClick={() => setOpen("remove")}><Icon name="user-minus" />Remove from staff</button>

            {open === "role" && <RoleDialog member={member} onClose={close} onSave={save} />}
            {open === "password" && <PasswordDialog member={member} onClose={close} onSave={save} />}
            {open === "remove" && (
                <AskDialog title={`Remove ${member.username} from staff?`} label="Remove from staff" tone="danger" onClose={close} onSave={() => save("remove", {}, `${member.username} was removed from staff`)}>
                    Their account is deleted and they're signed out straight away. What they did stays in the log.
                </AskDialog>
            )}
        </div>
    );
}

function RoleDialog({ member, onClose, onSave }) {
    const [role, setRole] = useState(member.role);
    const label = ROLES.find((entry) => entry.key === role).label.toLowerCase();

    return (
        <Dialog title={`Change ${member.username}'s role`} onClose={onClose} onSubmit={() => onSave("role", { role: role }, `${member.username} is now ${role === "admin" ? "an" : "a"} ${label}`)}>
            <p>They'll be signed out and have to sign in again.</p>
            <RolePicker value={role} onChange={(event) => setRole(event.target.value)} />
            <DialogButtons label="Save role" disabled={role === member.role} onClose={onClose} />
        </Dialog>
    );
}

function PasswordDialog({ member, onClose, onSave }) {
    const [password, setPassword] = useState("");

    return (
        <Dialog title={`Reset ${member.username}'s password`} onClose={onClose} onSubmit={() => onSave("password", { password: password }, `${member.username} has a new password`)}>
            <p>They'll be signed out and need the new password to sign in again.</p>
            <PasswordField label="New password" value={password} onChange={(event) => setPassword(event.target.value)} />
            <DialogButtons label="Reset password" onClose={onClose} />
        </Dialog>
    );
}

function PasswordField({ label, value, onChange }) {
    return <label className="field">{label}<input type="password" value={value} onChange={onChange} autoComplete="new-password" minLength={10} maxLength={128} required /><small>At least 10 characters</small></label>;
}

function RolePicker({ value, onChange }) {
    return (
        <fieldset className="field">
            <legend>Role</legend>
            {ROLES.map((role) => (
                <label key={role.key} className="role">
                    <input type="radio" name="role" value={role.key} checked={value === role.key} onChange={onChange} />
                    <span><b>{role.label}</b>{role.text}</span>
                </label>
            ))}
        </fieldset>
    );
}

function AddDialog({ onClose }) {
    const [form, setForm] = useState({ username: "", password: "", role: "moderator" });
    const change = (field) => (event) => setForm({ ...form, [field]: event.target.value });

    const save = async () => {
        if(await send("/moderators", form, `${form.username} can now sign in`)) {
            onClose();
        }
    };

    return (
        <Dialog title="Add someone to staff" onClose={onClose} onSubmit={save}>
            <label className="field">Username<input value={form.username} onChange={change("username")} autoComplete="off" required /></label>
            <PasswordField label="Password" value={form.password} onChange={change("password")} />
            <RolePicker value={form.role} onChange={change("role")} />
            <DialogButtons label="Add to staff" onClose={onClose} />
        </Dialog>
    );
}
