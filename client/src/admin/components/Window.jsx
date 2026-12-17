export default function Window({ title, side, className = "", children }) {
    return (
        <section className={"window " + className}>
            <header className="window-head">
                <h1>{title}</h1>
                {side}
            </header>
            {children}
        </section>
    );
}
