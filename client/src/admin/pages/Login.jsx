import { useState } from "react";
import { request } from "../api.js";
import Icon from "../components/Icon.jsx";
import Window from "../components/Window.jsx";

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
        <main className="login">
            <Icon name="badge" size={130} />
            <Window title="Moderator HQ">
                <form className="sheet form" onSubmit={submit}>
                    {error !== "" && <p className="form-error">{error}</p>}
                    <label>Username<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" autoFocus required /></label>
                    <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>
                    <button className="button gold" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
                </form>
            </Window>
        </main>
    );
}
