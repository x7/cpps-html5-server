import { CHAT_STATUS } from "../format.js";

export function ChatTag({ status }) {
    return <span className={"tag chat-" + status}>{CHAT_STATUS[status] ?? status}</span>;
}

export function ActionTag({ action }) {
    return <span className={"tag tag-" + action.replace(/ /g, "-")}>{action}</span>;
}

export function Who({ name }) {
    if(name === "server") {
        return <span className="who who-server">Auto filter</span>;
    }

    return <span className="who">{name}</span>;
}
