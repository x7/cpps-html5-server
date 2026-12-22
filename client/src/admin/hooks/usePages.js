import { useState } from "react";
import { scrollPage } from "../route.js";
import { useFeed } from "./useFeed.js";

const PAGE_SIZE = 25;
const FIRST_PAGE = [""];
const SERVER_LIMITS = { "/chat": 100, "/log": 60 };

export function usePages(path, filters, seconds, paused = false) {
    const [starts, setStarts] = useState(FIRST_PAGE);
    const page = starts.length;
    const feed = useFeed(path, { ...filters, before: starts[page - 1] }, seconds, paused || page > 1);
    const loaded = feed.entries ?? [];

    const changePage = (next) => {
        if(!feed.isCurrent || next === page) {
            return;
        }

        const added = Array.from({ length: Math.max(0, next - page) }, (unused, idx) => loaded[(idx + 1) * PAGE_SIZE - 1].id);
        setStarts([...starts.slice(0, next), ...added]);
        scrollPage(0);
    };

    return {
        rows: feed.entries?.slice(0, PAGE_SIZE),
        fresh: feed.fresh,
        failed: feed.failed,
        isCurrent: feed.isCurrent,
        first: (page - 1) * PAGE_SIZE + 1,
        page: page,
        pages: page - 1 + Math.max(1, Math.ceil(loaded.length / PAGE_SIZE)),
        hasMore: loaded.length >= SERVER_LIMITS[path],
        changePage: changePage,
        goToNewest: () => setStarts(FIRST_PAGE)
    };
}
