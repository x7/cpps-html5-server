import { Fragment } from "react";
import Icon from "./Icon.jsx";
import RoomArt from "./RoomArt.jsx";

export default function SideFilter({ title, options, hasArt, value, onChange }) {
    return (
        <nav className="panel side-list side-filter" aria-label={title}>
            <h2>{title}</h2>
            {options.map((option) => (
                <Fragment key={option.key}>
                    {option.heading != null && <h3>{option.heading}</h3>}
                    <button className={option.isQuiet ? "row quiet" : "row"} aria-current={option.key === value ? "true" : undefined} onClick={() => onChange(option.key)}>
                        {option.icon != null && <Icon name={option.icon} size={18} />}
                        {hasArt && option.key !== "" && <RoomArt room={option.key} />}
                        <b>{option.label}</b>
                        {option.people > 0 && <span className="count" title={`${option.people} online`}>{option.people}</span>}
                    </button>
                </Fragment>
            ))}
        </nav>
    );
}
