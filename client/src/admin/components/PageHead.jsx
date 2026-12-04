export default function PageHead({ title, detail, children }) {
    return (
        <header className="page-head">
            <div>
                <h1>{title}</h1>
                {detail != null && <p>{detail}</p>}
            </div>
            <div className="page-tools">{children}</div>
        </header>
    );
}
