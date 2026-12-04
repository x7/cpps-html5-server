import { useState } from "react";
import { request } from "../api.js";
import PageHead from "../components/PageHead.jsx";

export default function Account({ moderator, notify }) {
    const [password, setPassword] = useState("");
    const [repeat, setRepeat] = useState("");

    const submit = async (event) => {
        event.preventDefault();
        if(password !== repeat) {
            notify("The passwords dont match", "bad");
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
        <>
            <PageHead title="My account" detail={`Signed in as ${moderator.username}`} />

            <form className="panel narrow" onSubmit={submit}>
                <h2>Change password</h2>
                <label>
                    New password
                    <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={10} required />
                </label>
                <label>
                    Type it again
                    <input type="password" value={repeat} onChange={(event) => setRepeat(event.target.value)} autoComplete="new-password" minLength={10} required />
                </label>
                <button className="primary">Save password</button>
            </form>
        </>
    );
}
