import { useEffect, useState } from "react";
import { request } from "../api.js";
import Dropdown from "./Dropdown.jsx";

export default function ServerDropdown({ value, onChange }) {
    const [servers, setServers] = useState([]);

    useEffect(() => {
        request("GET", "/servers").then((result) => setServers(result.servers)).catch(() => null);
    }, []);

    const options = servers.map((server) => ({ key: server.name, label: server.name }));

    return <Dropdown label="Server" options={[{ key: "", label: "All servers" }, ...options]} value={value} onChange={onChange} />;
}
