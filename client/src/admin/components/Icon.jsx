const FILES = import.meta.glob("../art/*.webp", { eager: true, import: "default" });

export default function Icon({ name, size, className = "" }) {
    return <img className={"icon " + className} src={FILES[`../art/${name}.webp`]} style={{ width: size, height: size }} alt="" />;
}
