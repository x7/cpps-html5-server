import shop from "../../../gamedata/games/systemdefender/shop.json";
import { random } from "../movie/moviePlayer.js";
import { addEnergy, finishBuying, refreshMenu } from "./defenderHud.js";
import { canUpgrade, getMouseCell, hideUpgradeGlow, showUpgradeGlow, upgradeTower } from "./defenderTowers.js";

export function buyUpgrade(game) {
    const { x, y } = getMouseCell(game);

    game.owesUpgrade = true;
    holdUpgrade(game, addUpgrade(game, x, y));
}

export function dropUpgrade(game, x, y) {
    const upgrade = addUpgrade(game, x, y);
    upgrade.clip.child("noDrop").visible = false;
}

function addUpgrade(game, x, y) {
    const holder = game.engine.child("upgrades");
    const clip = holder.attach("SingleUpgradeView", null, holder.nextLayer);
    const upgrade = { clip: clip, held: false };
    clip.setPosition(x, y);
    clip.onRelease = () => {
        if(!upgrade.held) {
            holdUpgrade(game, upgrade);
            return;
        }

        useUpgrade(game, upgrade);
    };
    game.upgrades.push(upgrade);

    return upgrade;
}

function holdUpgrade(game, upgrade) {
    upgrade.held = true;
    upgrade.clip.gotoAndStop("clicked");
    showUpgradeGlow(game);
}

export function moveHeldUpgrades(game) {
    const { x, y } = getMouseCell(game);
    for(const { clip } of game.upgrades.filter(({ held }) => held)) {
        if(clip.x !== x || clip.y !== y) {
            const tower = findTower(game, x, y);
            clip.setPosition(x, y);
            clip.child("noDrop").visible = tower == null || !canUpgrade(tower);
        }
    }
}

function findTower(game, x, y) {
    return game.towers.find(({ clip }) => clip.x === x && clip.y === y);
}

function useUpgrade(game, upgrade) {
    const tower = findTower(game, upgrade.clip.x, upgrade.clip.y);
    if(tower != null && !canUpgrade(tower)) {
        return;
    }

    game.upgrades = game.upgrades.filter((other) => other !== upgrade);
    upgrade.clip.remove();
    hideUpgradeGlow(game);
    if(tower != null) {
        upgradeTower(game, tower);
        payUpgrade(game);
    }

    refreshMenu(game);
}

function payUpgrade(game) {
    if(game.owesUpgrade) {
        game.owesUpgrade = false;
        finishBuying(game, shop.upgrade.cost);
    }
}

export function removeUpgrades(game) {
    for(const { clip } of game.upgrades) {
        clip.remove();
    }
}

export function dropEnergy(game, x, y) {
    const luck = game.energyLuck ?? 0;
    const roll = random(100) + 1;
    if(roll <= luck) {
        game.energyLuck = 0;
        addEnergyDrop(game, x, y);
        return;
    }

    if(roll >= 50 && roll < 55) {
        game.energyLuck = luck + 5;
        addEnergyDrop(game, x, y);
    }
}

function addEnergyDrop(game, x, y) {
    const holder = game.engine.child("upgrades");
    const clip = holder.attach("EnergyUpgradeView", null, holder.nextLayer);
    clip.setPosition(x, y);
    clip.child("amountText").visible = false;
    clip.onRelease = () => collectEnergy(game, clip);
}

function collectEnergy(game, clip) {
    const amount = Math.max(5, Math.round(random(50) / 5) * 5);
    const label = clip.child("amountText");
    label.visible = true;
    label.child("energyAmount").setText(`+${amount}`);
    label.child("energyAmountShadow").setText(`+${amount}`);
    clip.onRelease = null;
    clip.gotoAndPlay("animation");
    addEnergy(game, amount);
}
