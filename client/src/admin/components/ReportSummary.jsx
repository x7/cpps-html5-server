import { describeReasons } from "../reports.js";

export default function ReportSummary({ report }) {
    return (
        <>
            {report.total > 1 && <span>Reported {report.total.toLocaleString()} times</span>}
            <span title={describeReasons(report)}>{describeReasons(report)}</span>
        </>
    );
}
