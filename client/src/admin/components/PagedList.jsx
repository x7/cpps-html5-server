import { LEFT_RIGHT, useArrowKeys } from "../hooks/useArrowKeys.js";
import Pager from "./Pager.jsx";
import { Pending } from "./States.jsx";

export default function PagedList({ list, word, empty, hasKeys = true, children }) {
    const { rows, first, page, pages } = list;
    const numbers = Array.from({ length: pages }, (unused, idx) => idx + 1);
    useArrowKeys(hasKeys ? numbers : [], page, list.changePage, LEFT_RIGHT);

    if(rows == null) {
        return <Pending failed={list.failed} />;
    }

    if(rows.length === 0) {
        return empty;
    }

    return (
        <div aria-busy={!list.isCurrent}>
            {children(rows)}
            <footer className="list-end">
                <span>{word} {first.toLocaleString()} to {(first + rows.length - 1).toLocaleString()}</span>
                <Pager page={page} pages={pages} hasMore={list.hasMore} onChange={list.changePage} />
            </footer>
        </div>
    );
}
