export default function Pager({ page, pages, onChange }) {
    if(pages <= 1) {
        return null;
    }

    return (
        <nav className="pager">
            <button className="arrow back" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)} />
            <span>Page {page} of {pages}</span>
            <button className="arrow" aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)} />
        </nav>
    );
}
