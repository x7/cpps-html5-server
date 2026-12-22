import Icon from "./Icon.jsx";

function getNumbers(page, pages, hasMore) {
    const wanted = [1, page - 1, page, page + 1, hasMore ? page : pages];
    if(page === 1) {
        wanted.push(3);
    }

    return [...new Set(wanted)].filter((number) => number >= 1 && number <= pages).sort((first, second) => first - second);
}

export default function Pager({ page, pages, hasMore = false, onChange }) {
    if(pages <= 1) {
        return null;
    }

    const numbers = getNumbers(page, pages, hasMore);

    return (
        <nav className="pager" aria-label="Pages">
            <button className="icon-button" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}><Icon name="caret-left" /></button>
            {numbers.map((number, idx) => (
                <span key={number}>
                    {idx > 0 && number - numbers[idx - 1] > 1 && <i>…</i>}
                    <button className="page-number" aria-label={`Page ${number}`} aria-current={number === page ? "page" : undefined} onClick={() => onChange(number)}>{number.toLocaleString()}</button>
                </span>
            ))}
            {hasMore && <i>…</i>}
            <button className="icon-button" aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)}><Icon name="caret-right" /></button>
        </nav>
    );
}
