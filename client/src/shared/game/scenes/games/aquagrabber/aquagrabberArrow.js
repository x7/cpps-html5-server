import { getDistance } from "./aquagrabberWorld.js";

function bubbleDistance(bubble, sub) {
    if(bubble == null || bubble.removed) {
        return NaN;
    }

    return getDistance(bubble.x, bubble.y, sub.x, sub.y);
}

function nearestBubble(game, sub) {
    let best = bubbleDistance(game.foundBubble1, sub);
    game.foundBubble = game.foundBubble1;
    for(const name of ["foundBubble2", "foundBubble3"]) {
        const distance = bubbleDistance(game[name], sub);
        if(best > distance) {
            best = distance;
            game.foundBubble = game[name];
        }
    }

    return best;
}

export function updateHelperArrow(game, world, sub) {
    if(game.flood > 10 && game.helperOver == false && game.helperOn == false) {
        const best = nearestBubble(game, sub);
        if(best < 2000 || best >= 50) {
            game.helperOn = true;
            world.attach("helperArrow", "helperArrow", 999);
        }
    }

    if(game.helperOn) {
        pointArrow(game, world, sub);
    }
}

function pointArrow(game, world, sub) {
    nearestBubble(game, sub);
    const bubble = game.foundBubble;
    const gone = bubble == null || bubble.removed;
    const distanceX = gone ? NaN : bubble.x - sub.x;
    const distanceY = gone ? NaN : bubble.y - sub.y;
    const roundX = Math.round(distanceX);
    const roundY = Math.round(distanceY);
    let distance = Math.round(Math.sqrt(roundX * roundX + roundY * roundY));
    const angle = Math.round(Math.atan2(distanceY, distanceX) / Math.PI * 180);
    const unitX = roundX / distance;
    const unitY = roundY / distance;
    const arrow = world.child("helperArrow");
    if(!Number.isFinite(distance) || distance > 2000) {
        arrow?.remove();
        game.helperOn = false;
    }

    if(distance > 250 && distance <= 2000) {
        distance = 250;
    }

    if(distance < 50) {
        arrow.remove();
        game.helperOn = false;
        game.helperOver = true;
    }

    if(arrow == null || arrow.removed) {
        return;
    }

    arrow.angle = angle;
    const hint = arrow.child("hintText");
    if(hint != null) {
        hint.angle = angle * -1;
    }

    arrow.x = sub.x + unitX * distance / 2;
    arrow.y = sub.y + 35 + unitY * distance / 2;
}

export function bubbleFound(game, bubble) {
    game.foundBubble3 = game.foundBubble2;
    game.foundBubble2 = game.foundBubble1;
    game.foundBubble1 = bubble;
}
