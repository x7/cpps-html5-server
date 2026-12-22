import { timeAgo } from "../format.js";
import { PenguinHead } from "./Art.jsx";

export default function PersonRow({ penguin, name = penguin.username, time, href, isPicked, isFresh, onClick, children }) {
    const Row = href == null ? "button" : "a";

    return (
        <Row className={isFresh ? "row fresh" : "row"} href={href} aria-current={isPicked ? "true" : undefined} onClick={onClick}>
            <PenguinHead penguin={penguin} size={40} />
            <span><b>{name}</b>{children}</span>
            {time != null && <time>{timeAgo(time)}</time>}
        </Row>
    );
}
