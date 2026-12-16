import { buyIglooItem, setCatalogClipFrame } from "../catalogHelper.js";

export function changeBuiltItem(scene, choice, value) {
	scene.catalogVars[choice] = value;

	const { item = 0, colour = 0, symbol = 0 } = scene.catalogVars;
	setCatalogClipFrame(scene, scene.catalogClips.page2ItembuiltClip, item * 15 + colour * 5 + symbol + 1);
}

export function buyBuiltItem(scene) {
	const { item = 0, colour = 0, symbol = 0 } = scene.catalogVars;
	buyIglooItem("Furniture", 1100 + (item * 3 + colour) * 5 + symbol);
}
