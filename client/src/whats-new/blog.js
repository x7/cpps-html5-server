const PAGE_SIZE = 10;

const world = new URLSearchParams(window.location.search).get("world") === "old" ? "old" : "modern";
const posts = document.getElementById("posts");
const note = document.getElementById("note");
const olderButton = document.getElementById("older");
let oldestId = null;

function addElement(parent, tag, text = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);

    return element;
}

function addPicture(article, post) {
    const picture = addElement(article, "img");
    const version = Date.parse(post.edited_at ?? post.created_at);
    picture.src = `/api/blog/${post.id}/picture?world=${world}&v=${version}`;
    picture.alt = "";
}

function addPost(post) {
    const article = addElement(posts, "article");
    const date = new Date(post.created_at);
    addElement(article, "h2", post.title);

    const time = addElement(article, "time", date.toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric" }));
    time.dateTime = post.created_at;
    if(post.has_picture) {
        addPicture(article, post);
    }

    addElement(article, "p", post.message);
}

async function loadPosts() {
    olderButton.disabled = true;
    const before = oldestId == null ? "" : `&before=${oldestId}`;
    const response = await fetch(`/api/blog?world=${world}${before}`).catch(() => null);
    olderButton.disabled = false;
    if(!response?.ok) {
        note.textContent = "The news didn't load. Try again in a bit.";
        return;
    }

    const loaded = await response.json();
    loaded.forEach(addPost);
    oldestId = loaded.at(-1)?.id ?? oldestId;
    olderButton.hidden = loaded.length < PAGE_SIZE;
    note.textContent = oldestId == null ? "No news yet. Check back soon!" : "";
}

document.querySelector(`.islands-nav a[href$="${world}"]`).setAttribute("aria-current", "page");
olderButton.addEventListener("click", loadPosts);
loadPosts();
