export default function Tabs({ options, value, onChange, className = "tabs" }) {
    return (
        <div className={className}>
            {options.map((option) => (
                <button key={option.key} className={value === option.key ? "on" : ""} onClick={() => onChange(option.key)}>{option.label}</button>
            ))}
        </div>
    );
}
