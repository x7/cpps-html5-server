import { turnCatalogPage } from "../catalogHelper";

export function turnGiftShopPage(scene, pages, amount) {
    scene.page11SecretCount = 0;
    turnCatalogPage(scene, pages, amount);
}
