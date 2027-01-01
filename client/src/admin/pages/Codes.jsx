import { useState } from "react";
import { getWorld, send } from "../api.js";
import { formatDay } from "../format.js";
import { usePolling } from "../hooks/usePolling.js";
import { useSearch } from "../hooks/useSearch.js";
import { scrollPage } from "../route.js";
import { RewardIcon } from "../components/Art.jsx";
import { AskDialog } from "../components/Dialog.jsx";
import { Page } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import SearchBox from "../components/SearchBox.jsx";
import { Empty, Pending } from "../components/States.jsx";
import Tabs from "../components/Tabs.jsx";

const MAX_LENGTH = 16;
const RANDOM_LENGTH = 12;
// no 0, O, 1 or I, they get mixed up
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const KINDS = ["items", "cards", "puffles"];

const TYPES = [
    { key: "normal", label: "Normal" },
    { key: "golden", label: "Golden" }
];

function makeCode() {
    const numbers = crypto.getRandomValues(new Uint8Array(RANDOM_LENGTH));

    return [...numbers].map((number) => LETTERS[number % LETTERS.length]).join("");
}

function describeEnd(code) {
    if(code.last_day == null) {
        return "Never ends";
    }

    const day = formatDay(code.last_day + "T12:00");

    return code.expired ? `Ended ${day}` : `Until ${day}`;
}

function describeUses(code) {
    return code.max_uses == null ? `${code.uses} used` : `${code.uses} of ${code.max_uses} used`;
}

function isOver(code) {
    return code.expired || code.max_uses != null && code.uses >= code.max_uses;
}

export default function Codes() {
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const { data, failed } = usePolling("/codes", 60);

    const edit = (code) => {
        setEditing(code);
        scrollPage(0);
    };

    const remove = async () => {
        if(await send(`/codes/${deleting.id}/delete`, {}, "Code deleted")) {
            setDeleting(null);
        }
    };

    if(data == null) {
        return <Pending failed={failed} />;
    }

    if(editing != null) {
        return <CodeForm code={editing} today={data.today} onClose={() => edit(null)} />;
    }

    return (
        <Page
            title="Codes"
            note="Players type these in Unlock Items Online."
            tools={<button className="button primary" onClick={() => edit({ rewards: [] })}><Icon name="key" />Make a code</button>}
        >
            {data.codes.length === 0 && <Empty title="No codes yet" />}
            <ul className="codes">
                {data.codes.map((code) => <CodeRow key={code.id} code={code} onEdit={() => edit(code)} onDelete={() => setDeleting(code)} />)}
            </ul>
            {deleting != null && (
                <AskDialog title={`Delete ${deleting.code}?`} label="Delete code" tone="danger" onClose={() => setDeleting(null)} onSave={remove}>
                    Nobody can use it anymore. Players keep what they already got.
                </AskDialog>
            )}
        </Page>
    );
}

function CodeRow({ code, onEdit, onDelete }) {
    return (
        <li className={isOver(code) ? "over" : undefined}>
            <b className={code.golden ? "golden" : undefined}>{code.code}<small>{code.golden ? "Golden" : "Normal"}</small></b>
            <CodeGives code={code} />
            <span>{describeUses(code)}</span>
            <span>{describeEnd(code)}</span>
            <div className="toolbar">
                <button className="button" onClick={onEdit}><Icon name="pencil-simple" />Edit</button>
                <button className="button danger" onClick={onDelete}>Delete</button>
            </div>
        </li>
    );
}

function CodeGives({ code }) {
    if(code.golden) {
        return <div className="code-gives">Next ninja level or 6 cards</div>;
    }

    return (
        <div className="code-gives">
            {code.rewards.map((reward) => <span key={reward.kind + reward.id} title={reward.name}><RewardIcon reward={reward} size={36} /></span>)}
            {code.coins > 0 && <span>{code.coins.toLocaleString()} coins</span>}
            {code.picks > 0 && <span>{code.picks} from the Treasure Book</span>}
        </div>
    );
}

function CodeForm({ code, today, onClose }) {
    const [type, setType] = useState(code.golden ? "golden" : "normal");
    const [text, setText] = useState(code.code ?? "");
    const [rewards, setRewards] = useState(code.rewards);
    const [coins, setCoins] = useState(code.coins || "");
    const [picks, setPicks] = useState(code.picks || "");
    const [maxUses, setMaxUses] = useState(code.max_uses ?? "");
    const [lastDay, setLastDay] = useState(code.last_day ?? "");
    const [sending, setSending] = useState(false);
    const isNew = code.id == null;
    const isGolden = type === "golden";
    const givesNothing = !isGolden && rewards.length === 0 && Number(coins) === 0 && Number(picks) === 0;

    const save = async (event) => {
        event.preventDefault();
        setSending(true);
        const ids = KINDS.map((kind) => [kind, rewards.filter((reward) => reward.kind === kind).map((reward) => reward.id)]);
        const body = {
            ...Object.fromEntries(ids),
            code: text,
            golden: isGolden,
            coins: Number(coins),
            picks: Number(picks),
            max_uses: Number(maxUses),
            last_day: lastDay
        };
        if(await send(isNew ? "/codes" : `/codes/${code.id}`, body, isNew ? `${text.toUpperCase()} is ready to use` : "Code saved")) {
            onClose();
            return;
        }

        setSending(false);
    };

    return (
        <Page title={isNew ? "Make a code" : "Edit code"} note="It works right away, and each player can use it once.">
            <form className="post-form" onSubmit={save}>
                <div className="field">
                    Type
                    <div className="toolbar"><Tabs label="Type" options={TYPES} value={type} onChange={setType} /></div>
                    {isGolden && <small>The player picks their reward: the next ninja belt, the next {getWorld() === "old" ? "Fire or Water" : "Fire, Water or Snow"} item, or 6 Card-Jitsu cards.</small>}
                </div>
                <label className="field">
                    Code
                    <span className="code-field">
                        <input value={text} onChange={(event) => setText(event.target.value.replace(/[^A-Za-z0-9]/g, ""))} minLength={8} maxLength={MAX_LENGTH} required autoFocus spellCheck={false} autoComplete="off" />
                        <button type="button" className="button" onClick={() => setText(makeCode())}>Random</button>
                    </span>
                    <small>8 to 16 letters and numbers.</small>
                </label>
                {!isGolden && <RewardPicker picked={rewards} onChange={setRewards} />}
                {!isGolden && (
                    <div className="toolbar">
                        <NumberField label="Coins" value={coins} max={1000000} placeholder="0" onChange={setCoins} />
                        <NumberField label="Treasure Book picks" value={picks} max={20} placeholder="0" onChange={setPicks} />
                    </div>
                )}
                <div className="toolbar">
                    <NumberField label="How many players" value={maxUses} placeholder="No limit" onChange={setMaxUses} />
                    <label className="field">Last day (optional)<input type="date" value={lastDay} min={isNew ? today : undefined} onChange={(event) => setLastDay(event.target.value)} /></label>
                </div>
                <footer>
                    <button type="button" className="button" onClick={onClose}>Cancel</button>
                    <button className="button primary" disabled={sending || givesNothing}>{isNew ? "Make code" : "Save"}</button>
                </footer>
            </form>
        </Page>
    );
}

function NumberField({ label, value, onChange, ...rest }) {
    return <label className="field">{label}<input type="number" min={0} value={value} onChange={(event) => onChange(event.target.value)} {...rest} /></label>;
}

function RewardPicker({ picked, onChange }) {
    const [search, setSearch] = useState("");
    const found = useSearch("/codes/rewards", search.trim());
    const isSame = (one, other) => one.kind === other.kind && one.id === other.id;
    const results = found.filter((reward) => !picked.some((entry) => isSame(entry, reward)));

    return (
        <div className="field">
            Rewards
            {picked.length > 0 && (
                <ul className="items">
                    {picked.map((reward) => (
                        <li key={reward.kind + reward.id}>
                            <RewardIcon reward={reward} size={56} />
                            <b>{reward.name}</b>
                            <button type="button" className="icon-button" aria-label={`Remove ${reward.name}`} onClick={() => onChange(picked.filter((entry) => !isSame(entry, reward)))}><Icon name="x" size={13} /></button>
                        </li>
                    ))}
                </ul>
            )}
            <SearchBox label="Search items, puffles and cards" value={search} onChange={setSearch} />
            <div className="pin-list">
                {results.map((reward) => (
                    <button type="button" key={reward.kind + reward.id} onClick={() => onChange([...picked, reward])}><RewardIcon reward={reward} size={48} />{reward.name}</button>
                ))}
            </div>
        </div>
    );
}
