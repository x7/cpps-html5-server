import { useState } from "react";
import { REPORT_REASONS, countOf, formatDate, getOutcome, isNameReport, timeAgo } from "../format.js";
import { useArrowKeys } from "../hooks/useArrowKeys.js";
import { useFeed } from "../hooks/useFeed.js";
import { usePolling } from "../hooks/usePolling.js";
import { useSending } from "../hooks/useSending.js";
import { useShortcut } from "../hooks/useShortcut.js";
import { sendLater } from "../later.js";
import { describeReasons, getHandlePath, isBeingHandled } from "../reports.js";
import { scrollPage } from "../route.js";
import ActionHistory from "../components/ActionHistory.jsx";
import { PenguinHead } from "../components/Art.jsx";
import { Panel } from "../components/Frames.jsx";
import Icon from "../components/Icon.jsx";
import Lines from "../components/Lines.jsx";
import PersonRow from "../components/PersonRow.jsx";
import PlayerActions from "../components/PlayerActions.jsx";
import { Place, PlayerFlag, PlayerLink } from "../components/PlayerBits.jsx";
import Record from "../components/Record.jsx";
import ReportSummary from "../components/ReportSummary.jsx";
import { Empty, Pending } from "../components/States.jsx";

const SHOWN_ACTIONS = 25;

export default function Reports() {
    const linked = Number(new URLSearchParams(window.location.search).get("report")) || null;
    const [picked, setPicked] = useState(linked);
    const [isOpen, setOpen] = useState(linked != null);
    const open = useFeed("/reports", { handled: "false" }, 10);
    const handled = useFeed("/reports", { handled: "true" }, 30);
    useSending();

    const waiting = (open.entries ?? []).filter((report) => !isBeingHandled(report));
    const reports = [...waiting, ...(handled.entries ?? [])];
    const shown = reports.find((report) => report.ids.includes(picked)) ?? reports[0];
    useArrowKeys(reports.map((report) => report.id), shown?.id, setPicked);

    if(open.entries == null || handled.entries == null) {
        return <Pending failed={open.failed || handled.failed} />;
    }

    if(shown == null) {
        return <Empty title="No reports yet">When a player reports someone, it shows up here with the chat from before it.</Empty>;
    }

    const pick = (id) => {
        setPicked(id);
        setOpen(true);
        scrollPage(0);
    };

    const handle = () => {
        const place = waiting.indexOf(shown);
        setPicked((waiting[place + 1] ?? waiting[place - 1])?.id ?? null);
        sendLater(getHandlePath(shown.id), `${shown.total > 1 ? `${shown.total} reports` : "Report"} on ${shown.username} marked as handled`);
    };

    return (
        <div className="screen columns reports" data-open={isOpen}>
            <Panel className="list-card" title={<>Reports<span className="count">{waiting.length}{open.hasMore && "+"}</span></>}>
                <nav aria-label="Reports">
                    {waiting.length === 0 && <p className="nothing">All reports are handled.</p>}
                    <ReportRows reports={waiting} feed={open} shown={shown} onPick={pick} />
                    {handled.entries.length > 0 && <h3>Handled</h3>}
                    <ReportRows reports={handled.entries} feed={handled} shown={shown} onPick={pick} />
                </nav>
            </Panel>
            <Report key={`${shown.penguin_id} ${shown.handled_at}`} report={shown} onHandle={handle} onBack={() => setOpen(false)} />
        </div>
    );
}

function ReportRows({ reports, feed, shown, onPick }) {
    return (
        <>
            {reports.map((report) => (
                <PersonRow key={report.id} penguin={report} time={report.created_at} isPicked={report === shown} isFresh={feed.fresh.has(report.id)} onClick={() => onPick(report.id)}>
                    <ReportSummary report={report} />
                    {report.handled_by != null && <span className="outcome">{getOutcome(report)}</span>}
                </PersonRow>
            ))}
            {feed.hasMore && <button className="more" onClick={feed.loadMore}>Load older reports</button>}
        </>
    );
}

function Report({ report, onHandle, onBack }) {
    const [picked, setPicked] = useState(null);
    const { data: player, failed } = usePolling(`/players/${report.penguin_id}`, 10);
    const entries = player?.reports ?? [];
    const lastChatReport = entries.find((other) => report.ids.includes(other.id) && !isNameReport(other));
    const entry = entries.find((other) => other.id === picked) ?? lastChatReport ?? report;
    const { data: lines } = usePolling(isNameReport(entry) ? null : `/reports/${entry.id}/chat`, 60);
    const isOpen = report.handled_by == null;
    useShortcut("h", onHandle, isOpen);

    return (
        <>
            <div className="report-main">
                <Panel className="conversation" aria-label="Report">
                    <button className="button back phone-only" onClick={onBack}><Icon name="arrow-left" size={15} />All reports</button>
                    <header>
                        <PenguinHead penguin={report} size={72} />
                        <div>
                            <h1>{report.username}</h1>
                            {report.total > 1 && <p>Reported {report.total.toLocaleString()} times by {countOf(report.reporters, "player")}</p>}
                            <p><b>{describeReasons(report)}</b></p>
                            <p>{report.total > 1 ? "Last reported" : "Reported"} by <PlayerLink id={report.reporter_id} name={report.reporter} />{getPlace(report) && ` in ${getPlace(report)}`}, <time title={formatDate(report.created_at)}>{timeAgo(report.created_at)}</time></p>
                        </div>
                        <a className="button" href={"/admin/players/" + report.penguin_id}>Open player<Icon name="caret-right" size={14} /></a>
                    </header>
                    {lines?.length > 0 && <Lines lines={lines} subject={report} />}
                </Panel>
                <Panel className="past" title="All reports">{player != null && <AllReports reports={entries} shown={entry} onPick={setPicked} />}</Panel>
                <Panel className="past" title="Staff actions">
                    {player?.actions.length === 0 && <p className="nothing">Staff have never acted on them.</p>}
                    {player != null && <ActionHistory actions={player.actions.slice(0, SHOWN_ACTIONS)} />}
                </Panel>
            </div>
            <Panel className="player-card" aria-label="Moderation">
                <div className="player-body">
                    {player == null && <Pending failed={failed} />}
                    {player != null && <p className="lead"><Place player={player} /> <PlayerFlag player={player} /></p>}
                    <div className="actions">
                        {isOpen && <button className="button good" onClick={onHandle}><Icon name="check" />Mark as handled<kbd>H</kbd></button>}
                        {!isOpen && <p className="handled"><b>{getOutcome(report)}</b>Handled by {report.handled_by} on {formatDate(report.handled_at)}</p>}
                        {player != null && <PlayerActions player={player} report={isOpen ? report : null} />}
                    </div>
                    {player != null && <Record player={player} />}
                </div>
            </Panel>
        </>
    );
}

function AllReports({ reports, shown, onPick }) {
    return (
        <ul>
            {reports.map((report) => (
                <li key={report.id}>
                    <button aria-pressed={report.id === shown.id} onClick={() => onPick(report.id)}>
                        <b>{REPORT_REASONS[report.reason]}</b>
                        <time title={formatDate(report.created_at)}>{timeAgo(report.created_at)}</time>
                        <span>By {[report.reporter, getPlace(report)].filter(Boolean).join(" in ")}</span>
                        {report.handled_by != null && <span>{getOutcome(report)}, handled by {report.handled_by}</span>}
                    </button>
                </li>
            ))}
        </ul>
    );
}

function getPlace(report) {
    return [report.room, report.server].filter(Boolean).join(", ");
}
