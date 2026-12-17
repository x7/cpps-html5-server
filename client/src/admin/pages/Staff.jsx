import { useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDate, formatDay, timeAgo } from "../format.js";
import Icon from "../components/Icon.jsx";
import Window from "../components/Window.jsx";

export default function Staff({ notify }) {
    const [staff, setStaff] = useState([]);
    const [form, setForm] = useState({ username: "", password: "", role: "moderator" });
    const [reload, setReload] = useState(0);

    useEffect(() => {
        request("GET", "/moderators").then(setStaff).catch((error) => notify(error.message, "bad"));
    }, [reload, notify]);

    const change = (field) => (event) => setForm({ ...form, [field]: event.target.value });

    const submit = async (event) => {
        event.preventDefault();
        try {
            await request("POST", "/moderators", form);
            notify(`${form.username} can now sign in`, "good");
            setForm({ username: "", password: "", role: "moderator" });
            setReload(reload + 1);
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    return (
        <Window title="Staff">
            <div className="staff-split">
                <ul className="staff-list">
                    {staff.map((member) => (
                        <li key={member.id}>
                            <Icon name={member.role === "admin" ? "badge" : "star"} size={56} />
                            <div>
                                <h2>{member.username}</h2>
                                <p className="capital">{member.role}</p>
                                <p title={member.last_login_at == null ? "" : formatDate(member.last_login_at)}>{member.last_login_at == null ? "Never signed in" : `Signed in ${timeAgo(member.last_login_at)}`}</p>
                                <p>Added {formatDay(member.created_at)}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <form className="sheet form" onSubmit={submit}>
                    <h2>Add someone</h2>
                    <label>Username<input value={form.username} onChange={change("username")} autoComplete="off" required /></label>
                    <label>Password<input placeholder="At least 10 characters" type="password" value={form.password} onChange={change("password")} autoComplete="new-password" required /></label>
                    <label>
                        Role
                        <select value={form.role} onChange={change("role")}>
                            <option value="moderator">Moderator</option>
                            <option value="admin">Admin</option>
                        </select>
                    </label>
                    <p>Moderators can check chat, kick, ban and review names. Admins can also change coins, items, stripes and staff.</p>
                    <button className="button gold">Add to staff</button>
                </form>
            </div>
        </Window>
    );
}
