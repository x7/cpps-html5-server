const FILES = import.meta.glob("../icons/*.svg", { eager: true, query: "?raw", import: "default" });

export default function Icon({ name, size = 16 }) {
    return <span className="icon" style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: FILES[`../icons/${name}.svg`] }} />;
}
