export default function Tabs({ label, options, value, onChange, className = "tabs" }) {
    return (
        <div className={className} role="group" aria-label={label}>
            {options.map((option) => (
                <button key={option.key} type="button" aria-pressed={value === option.key} onClick={() => onChange(option.key)}>
                    {option.label}
                    {option.count != null && <span className="count">{option.count.toLocaleString()}</span>}
                </button>
            ))}
        </div>
    );
}
