import { ClientPenguin } from "../../../penguin/clientPenguin.js";
import { Penguin } from "../../../penguin/penguin.js";

export function addPlayer(scene, data) {
    if(scene.waitingPlayers != null) {
        scene.waitingPlayers.push(data);
        return;
    }

    removePlayer(scene, data.username);

    const player = new Penguin(data.username);
    player.setColor(data.color);
    player.setMember(data.member);
    player.setMembershipBadge(data.membershipBadge);
    player.setItems(data.items);
    player.createPenguin(scene, data.x, data.y);
    player.restoreState(data.pose, data.animation);
    player.setVisible(!scene.editing);
    scene.players.set(data.username, player);
}

export function removePlayer(scene, username) {
    if(scene.waitingPlayers != null) {
        scene.waitingPlayers = scene.waitingPlayers.filter((player) => player.username !== username);
        return;
    }

    const player = scene.players.get(username);
    if(player == null) {
        return;
    }

    player.deletePenguin();
    scene.players.delete(username);
    scene.events.emit("player-removed");
}

export function setEditing(scene, editing) {
    scene.editing = editing;
    scene.client.setVisible(!editing);
    for(const player of scene.players.values()) {
        player.setVisible(!editing);
    }
}

export function getUsernames(scene) {
    return [scene.client.getUsername(), ...scene.players.keys()];
}

export function checkTriggers(scene) {
    if(scene.leftForGame) {
        return;
    }

    const x = scene.client.getX();
    const y = scene.client.getY();
    for(const [trigger, callback] of scene.triggers) {
        if(scene.isOnTrigger(trigger, x, y)) {
            callback();
            return;
        }
    }
}

export function hitTest(scene, trigger, x, y) {
    const point = trigger.getWorldTransformMatrix().applyInverse(x, y);
    const localX = Math.floor(point.x + trigger.displayOriginX);
    const localY = Math.floor(point.y + trigger.displayOriginY);
    if(localX < 0 || localY < 0 || localX >= trigger.width || localY >= trigger.height) {
        return false;
    }

    return scene.textures.getPixelAlpha(localX, localY, trigger.texture.key, trigger.frame.name) > 0;
}

export function playMusic(scene, key) {
    if(!scene.assetManager.isAudioReady(key)) {
        scene.assetManager.runWhenAudioReady(scene, key, () => playMusic(scene, key));
        return;
    }

    scene.music = playSound(scene, key, true);
    updateMusic(scene);
}

export function updateMusic(scene) {
    if(scene.music == null) {
        return;
    }

    if(ClientPenguin.getClient().musicMuted) {
        scene.music.stop();
        return;
    }

    if(!scene.music.isPlaying) {
        scene.music.play();
    }
}

export function playSound(scene, key, loop = false) {
    const sound = scene.sound.add(key, { loop: loop });
    sound.play();

    scene.events.once("shutdown", () => {
        sound.destroy();
    });

    return sound;
}

export function createCollisionMap(scene, x, y, key) {
    const texture = scene.textures.get(key).getSourceImage();
    const left = x - texture.width / 2;
    const top = y - texture.height / 2;

    return {
        isWalkable: (worldX, worldY) => {
            const alpha = scene.textures.getPixelAlpha(Math.floor(worldX - left), Math.floor(worldY - top), key);

            return !(alpha > 0);
        }
    };
}
