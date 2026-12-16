const SYSTEMS = { windows: "Windows", linux: "Linux", mac: "Mac" };

const links = [...document.querySelectorAll("#docs-menu a")];
const sections = [...document.querySelectorAll(".docs-text section")];
const systemBlocks = [...document.querySelectorAll("[data-os]")];

function getCurrentSection() {
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    if(atBottom) {
        return sections.at(-1);
    }

    return sections.findLast((section) => section.getBoundingClientRect().top < 120);
}

function markCurrentLink() {
    const current = getCurrentSection();
    for(const link of links) {
        link.classList.toggle("current", link.hash === `#${current?.id}`);
    }
}

function guessSystem() {
    const platform = navigator.userAgent;
    if(platform.includes("Windows")) {
        return "windows";
    }

    return platform.includes("Mac") ? "mac" : "linux";
}

function showSystem(system) {
    for(const block of systemBlocks) {
        block.hidden = !block.dataset.os.split(" ").includes(system);
    }

    for(const button of document.querySelectorAll(".os-buttons button")) {
        button.setAttribute("aria-pressed", button.dataset.system === system);
    }
}

function onSystemClick(button) {
    const oldTop = button.getBoundingClientRect().top;
    showSystem(button.dataset.system);
    localStorage.setItem("docs-system", button.dataset.system);

    // keep the button under the mouse, the blocks above it changed size too
    window.scrollBy({ top: button.getBoundingClientRect().top - oldTop, behavior: "instant" });
}

function addSystemButtons(group) {
    const row = document.createElement("div");
    row.className = "os-buttons";

    for(const [system, name] of Object.entries(SYSTEMS)) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = name;
        button.dataset.system = system;
        button.addEventListener("click", () => onSystemClick(button));
        row.append(button);
    }

    group.prepend(row);
}

document.querySelectorAll(".os").forEach(addSystemButtons);
showSystem(localStorage.getItem("docs-system") ?? guessSystem());
document.getElementById(location.hash.slice(1))?.scrollIntoView();

window.addEventListener("scroll", markCurrentLink, { passive: true });
markCurrentLink();
