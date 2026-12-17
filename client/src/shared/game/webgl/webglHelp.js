import helpPage from "./webglHelp.html?raw";
import "./webglHelp.css";

export function showHelpWithoutWebgl() {
    const testCanvas = document.createElement("canvas");
    if(testCanvas.getContext("webgl") != null) {
        return;
    }

    const gameBox = document.getElementById("game");
    gameBox.innerHTML = helpPage;
    gameBox.querySelector("button").addEventListener("click", () => location.reload());
}
