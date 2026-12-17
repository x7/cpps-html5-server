import { useState } from "react";
import { request } from "../api.js";
import Window from "../components/Window.jsx";

export default function Account({ notify }) {
    const [password, setPassword] = useState("");
    const [repeat, setRepeat] = useState("");

    const submit = async (event) => {
        event.preventDefault();
        if(password !== repeat) {
            notify("The passwords don't match", "bad");
            return;
        }

        try {
            await request("POST", "/password", { password: password });
            notify("Password changed", "good");
            setPassword("");
            setRepeat("");
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    return (
        <Window title="Change password" className="narrow">
            <form className="sheet form" onSubmit={submit}>
                <label>New password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={10} required /></label>
                <label>Type it again<input type="password" value={repeat} onChange={(event) => setRepeat(event.target.value)} autoComplete="new-password" minLength={10} required /></label>
                <button className="button gold">Save password</button>
            </form>
        </Window>
    );
}
