import { useEffect, useState } from "react";
import { request } from "../api.js";
import { formatDate, timeAgo } from "../format.js";
import PageHead from "../components/PageHead.jsx";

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
        <>
            <PageHead title="Staff" detail="Who can sign in to this panel" />

            <table className="grid static">
                <thead>
                    <tr><th>Name</th><th>Role</th><th>Last login</th><th>Added</th></tr>
                </thead>
                <tbody>
                    {staff.map((member) => (
                        <tr key={member.id}>
                            <td>{member.username}</td>
                            <td><span className={"role role-" + member.role}>{member.role}</span></td>
                            <td title={member.last_login_at == null ? "" : formatDate(member.last_login_at)}>{member.last_login_at == null ? "Never" : timeAgo(member.last_login_at)}</td>
                            <td className="mono">{formatDate(member.created_at)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <form className="panel form-row" onSubmit={submit}>
                <h2>Add someone</h2>
                <input placeholder="Username" value={form.username} onChange={change("username")} autoComplete="off" required />
                <input placeholder="Password (10+ characters)" type="password" value={form.password} onChange={change("password")} autoComplete="new-password" required />
                <select value={form.role} onChange={change("role")}>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                </select>
                <button className="primary">Add</button>
            </form>
        </>
    );
}
