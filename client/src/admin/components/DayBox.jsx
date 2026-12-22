import { groupByDay } from "../format.js";

export default function DayBox({ entries, className, children }) {
    return (
        <div className={"box " + className}>
            {groupByDay(entries).map((group) => (
                <section key={group.label} className="day-group">
                    <h3>{group.label}</h3>
                    <ol>{group.entries.map(children)}</ol>
                </section>
            ))}
        </div>
    );
}
