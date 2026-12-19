import { Fragment, useEffect, useState } from "react";
import { request } from "../api.js";
import { REPORT_REASONS, clock, formatDate, groupByDay } from "../format.js";
import { PenguinHead } from "../components/Art.jsx";
import PlayerActions from "../components/PlayerActions.jsx";
import Tabs from "../components/Tabs.jsx";
import Window from "../components/Window.jsx";
import { useFeed } from "../components/useFeed.js";

const VIEWS = [
    { key: "false", label: "Open" },
    { key: "true", label: "Handled" }
];

export default function Reports({ notify }) {
    const [filters, setFilters] = useState({ handled: "false" });
    const [picked, setPicked] = useState(null);
    const [handled, setHandled] = useState([]);
    const feed = useFeed("/reports", filters, notify, 10);

    const reports = (feed.entries ?? []).filter((report) => !handled.includes(report.id));
    const showingOpen = filters.handled === "false";

    const changeView = (value) => {
        setPicked(null);
        setFilters({ handled: value });
    };

    const markHandled = async (report) => {
        try {
            await request("POST", `/reports/${report.id}/handle`);
            notify(`Report on ${report.username} handled`, "good");
            setHandled([...handled, report.id]);
            setPicked(null);
        } catch(error) {
            notify(error.message, "bad");
        }
    };

    return (
        <Window title="Reports" side={<p className="counts">Sent from the report button on player cards</p>}>
            <div className="tools">
                <Tabs options={VIEWS} value={filters.handled} onChange={changeView} />
            </div>

            <div className="sheet">
                {feed.entries != null && reports.length === 0 && <p className="empty">{showingOpen ? "No open reports." : "No handled reports yet."}</p>}
                {reports.length > 0 && (
                    <table className="chat reports">
                        <thead>
                            <tr><th className="when">Time</th><th className="who">Reported</th><th>Reason</th><th className="who">Sent by</th><th className="place">Room</th><th className="place">Server</th></tr>
                        </thead>
                        {groupByDay(reports).map((group) => (
                            <tbody key={group.label}>
                                <tr className="day"><th colSpan={6}>{group.label}</th></tr>
                                {group.entries.map((report) => (
                                    <Fragment key={report.id}>
                                        <tr className={"line" + (report.id === picked ? " open" : "") + (feed.fresh.has(report.id) ? " fresh" : "")} onClick={() => setPicked(report.id === picked ? null : report.id)}>
                                            <td className="when"><time>{clock(report.created_at)}</time></td>
                                            <td className="who"><a href={"/admin/players/" + report.penguin_id}><PenguinHead penguin={report} size={30} />{report.username}</a></td>
                                            <td className="reason">{REPORT_REASONS[report.reason]}</td>
                                            <td className="who"><Reporter report={report} /></td>
                                            <td className="place">{report.room}</td>
                                            <td className="place">{report.server}</td>
                                        </tr>
                                        {report.id === picked && (
                                            <tr className="around"><td colSpan={6}><ReportDetails report={report} notify={notify} onHandle={() => markHandled(report)} /></td></tr>
                                        )}
                                    </Fragment>
                                ))}
                            </tbody>
                        ))}
                    </table>
                )}
                {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older reports</button>}
            </div>
        </Window>
    );
}

function Reporter({ report }) {
    if(report.reporter_id == null) {
        return report.reporter;
    }

    return <a href={"/admin/players/" + report.reporter_id}>{report.reporter}</a>;
}

function ReportDetails({ report, notify, onHandle }) {
    const [lines, setLines] = useState(null);

    useEffect(() => {
        request("GET", `/reports/${report.id}/chat`).then(setLines).catch((error) => notify(error.message, "bad"));
    }, [report.id, notify]);

    if(lines == null) {
        return null;
    }

    const isTarget = (line) => line.username.toLowerCase() === report.username.toLowerCase();

    return (
        <>
            <h3>{lines.length > 0 ? `Chat in the 15 minutes before the report` : "Nothing was said in the 15 minutes before the report"}</h3>
            {lines.length > 0 && (
                <ol>
                    {lines.map((line) => <li key={line.id} className={isTarget(line) ? "this" : ""}><time>{clock(line.created_at)}</time><b>{line.username}</b><span>{line.message}</span></li>)}
                </ol>
            )}
            {report.handled_by != null && <p className="handled">Handled by {report.handled_by} on {formatDate(report.handled_at)}</p>}
            <div className="report-actions">
                <PlayerActions player={{ ...report, id: report.penguin_id }} onlyModerate notify={notify} onChanged={() => null} />
                {report.handled_by == null && <button className="button gold" onClick={onHandle}>Mark as handled</button>}
            </div>
        </>
    );
}
