import { useState } from "react";
import { request } from "../api.js";
import { Badge } from "../components/Art.jsx";

export default function Login({ onSignedIn }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        setBusy(true);
        setError("");

        try {
            onSignedIn(await request("POST", "/login", { username: username, password: password }));
        } catch(failure) {
            setError(failure.message);
            setPassword("");
        }

        setBusy(false);
    };

    return (
        <div className="login">
            <form className="login-card" onSubmit={submit}>
                <div className="login-head">
                    <Badge size={88} />
                    <h1>Moderator HQ</h1>
                    <p>Staff only. Every action here is logged.</p>
                </div>

                {error !== "" && <div className="form-error">{error}</div>}

                <label>
                    Username
                    <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" autoFocus required />
                </label>

                <label>
                    Password
                    <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
                </label>

                <button className="primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
            </form>
        </div>
    );
}
