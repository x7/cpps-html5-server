const town = document.getElementById("town");
const slider = document.getElementById("slider");

function moveDivider() {
    town.style.setProperty("--divider", `${slider.value}%`);
}

slider.addEventListener("input", moveDivider);
moveDivider();
