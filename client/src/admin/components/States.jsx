export function Pending({ failed }) {
    if(!failed) {
        return <p className="state loading">Loading…</p>;
    }

    return <Empty title="This didn't load" action={<button className="button" onClick={() => window.dispatchEvent(new Event("moderation-changed"))}>Try again</button>}>The server isn't answering. It keeps trying by itself.</Empty>;
}

export function Empty({ title, action, children }) {
    return <div className="state"><h2>{title}</h2>{children != null && <p>{children}</p>}{action}</div>;
}
