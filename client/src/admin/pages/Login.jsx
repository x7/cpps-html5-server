import { useEffect, useRef, useState } from "react";
import { request } from "../api.js";
import { StandingPenguin } from "../components/Art.jsx";
import Icon from "../components/Icon.jsx";

const LOGO = "/modern/assets/loading/logo.webp";
const GUARD = { color: 1, head: 1910, body: 24192 };

export default function Login({ onSignedIn }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isVisible, setVisible] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const passwordRef = useRef(null);

    useEffect(() => {
        document.title = "Sign in · Moderation";
    }, []);

    const submit = async (event) => {
        event.preventDefault();
        setBusy(true);
        setError("");

        try {
            onSignedIn(await request("POST", "/login", { username: username, password: password }));
        } catch(failure) {
            setError(failure.message);
            setPassword("");
            passwordRef.current.focus();
            setBusy(false);
        }
    };

    return (
        <main className="login">
            <div className="login-scene">
                <img className="login-logo" src={LOGO} alt="Club Penguin" />
                <div className="guard"><StandingPenguin penguin={GUARD} size={480} fill /></div>
                <form className="panel" onSubmit={submit}>
                    <h1>Moderator sign in</h1>
                    {error !== "" && <p className="login-error" role="alert">{error}</p>}
                    <label className="field">Username<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" autoCapitalize="none" spellCheck="false" autoFocus required /></label>
                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <div className="password">
                            <input ref={passwordRef} id="password" type={isVisible ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
                            <button type="button" className="icon-button" aria-label="Show password" aria-pressed={isVisible} title={isVisible ? "Hide password" : "Show password"} onClick={() => setVisible(!isVisible)}><Icon name={isVisible ? "eye-slash" : "eye"} size={20} /></button>
                        </div>
                    </div>
                    <button className="button primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
                </form>
            </div>
        </main>
    );
}
