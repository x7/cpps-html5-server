import { useEffect, useState } from "react";
import { request } from "../api.js";
import Select from "./Select.jsx";

export default function ServerSelect({ value, onChange }) {
    const [servers, setServers] = useState([]);

    useEffect(() => {
        request("GET", "/servers").then((result) => setServers(result.servers)).catch(() => null);
    }, []);

    const options = servers.map((server) => ({ key: server.name, label: server.name }));

    return <Select label="Server" options={[{ key: "", label: "All servers" }, ...options]} value={value} onChange={onChange} />;
}
