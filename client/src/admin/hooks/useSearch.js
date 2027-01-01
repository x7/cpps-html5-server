import { useEffect, useState } from "react";
import { request } from "../api.js";

const TYPING_TIME = 220;

export function useSearch(path, search) {
    const [results, setResults] = useState([]);

    useEffect(() => {
        let stopped = false;
        const timer = setTimeout(async () => {
            const found = await request("GET", `${path}?search=${encodeURIComponent(search)}`).catch(() => []);
            if(!stopped) {
                setResults(found);
            }
        }, TYPING_TIME);

        return () => {
            stopped = true;
            clearTimeout(timer);
        };
    }, [path, search]);

    return results;
}
