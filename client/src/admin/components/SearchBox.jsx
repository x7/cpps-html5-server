import Icon from "./Icon.jsx";

export default function SearchBox({ label, value, onChange, ...rest }) {
    return (
        <label className="search">
            <Icon name="magnifying-glass" size={15} />
            <input type="search" aria-label={label} placeholder={label} value={value} onChange={(event) => onChange(event.target.value)} spellCheck={false} autoComplete="off" {...rest} />
        </label>
    );
}
