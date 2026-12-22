import { useState } from "react";
import { request } from "../api.js";
import { useReload } from "./useReload.js";

export function usePolling(path, seconds) {
    const [result, setResult] = useState({ path: null, data: null });

    const load = async () => {
        const data = await request("GET", path);

        return () => setResult({ path: path, data: data });
    };
    const failed = useReload(load, path, seconds, path != null);

    return { data: result.data, isCurrent: result.path === path, failed: failed };
}
