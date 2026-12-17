export default function Select({ label, options, value, onChange }) {
    return (
        <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
            {options.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
        </select>
    );
}
