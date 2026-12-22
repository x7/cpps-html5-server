export function Panel({ title, tools, className = "", children, ...rest }) {
    return (
        <section className={"panel " + className} {...rest}>
            {title != null && <header><h2>{title}</h2>{tools}</header>}
            {children}
        </section>
    );
}

export function Page({ title, note, tools, toolbar, side, className = "", children, ...rest }) {
    return (
        <div className={"screen page " + className} {...rest}>
            <header>
                <h1>{title}</h1>
                <p>{note}</p>
                {tools}
            </header>
            {toolbar != null && <div className="toolbar">{toolbar}</div>}
            <div className="page-body">
                {side}
                <section className="panel sheet">{children}</section>
            </div>
        </div>
    );
}
