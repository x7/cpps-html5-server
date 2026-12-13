const HINTS = {
    send_hint: "Send",
    safe_hint: "Messages",
    emote_hint: "Emotes",
    action_hint: "Actions",
    throw_hint: "Snowball",
    player_hint: "Edit Player",
    buddy_hint: "Show Buddies",
    home_hint: "Your Home",
    help_hint: "Edit Account",
    online_hint: "Show Online",
    ignore_hint: "Show Ignored",
    add_buddy_hint: "Add Buddy",
    remove_buddy_hint: "Remove Buddy",
    free_item_hint: "Free Gift",
    profile_hint: "Find Player",
    visit_home_hint: "Visit Igloo",
    send_mail_hint: "Send Mail",
    stamp_book_hint: "Stamp Book",
    add_ignore_hint: "Ignore Player",
    remove_ignore_hint: "Remove Ignore",
    report_player_hint: "Report Player",
    play_puffle_hint: "Play with Pet",
    feed_puffle_hint: "Feed your Pet",
    rest_puffle_hint: "Sleep",
    walk_puffle_hint: "Walk your Pet",
    archives_hint: "Old news",
    aqua_hint: "Aqua Grabber",
    astro_hint: "Astro Barrier",
    beans_hint: "Play Beans",
    cart_hint: "Cart Surfer",
    fish_hint: "Go Fishing",
    jetpack_hint: "Play Jet Pack",
    thinice_hint: "Thin Ice",
    waves_hint: "Go Surfing",
    hydro_hint: "Hydro Hopper",
    pizzatron_hint: "Play Pizzatron",
    roundup_hint: "Puffle Roundup",
    mancala_hint: "Play Mancala",
    four_hint: "Play Find Four",
    sled_hint: "Join Sled Race",
    mixmaster_hint: "Mix Music",
    treasurehunt_hint: "Treasure Hunt",
    card_hint: "Practice Card-Jitsu",
    fire_hint: "Practice Card-Jitsu Fire",
    water_hint: "Practice Card-Jitsu Water",
    dancing_hint: "Dance Contest",
    rescue_hint: "Puffle Rescue",
    systemdefend_hint: "System Defender"
};

// box size per enterFrame tick, the last one is sized to the text
const GROW_SIZES = [[132, 32], [162, 40], [192, 48]];
const FIRST_GROW_TICK = 4;
const LAST_TICK = 7;

export function addHint(button, key, x, y) {
    button.on("pointerover", () => {
        const pos = getAnchor(button, x, y);
        showHint(button.scene, key, pos.x, pos.y);
    });

    button.on("pointerout", () => {
        closeHint(button.scene);
    });
}

export function showHint(scene, key, x, y) {
    closeHint(scene);

    const hint = getHint(scene);
    hint.label.text = HINTS[key] ?? key;
    hint.label.setPosition(x, y - 12.4);
    hint.x = x;
    hint.y = y;
    hint.tick = 0;
    hint.sizes = [...GROW_SIZES, [Math.max(hint.label.width + 32, 176), 44]];

    hint.timer = scene.time.addEvent({
        delay: 1000 / 24,
        repeat: LAST_TICK - 1,
        callback: () => growHint(hint)
    });
}

export function closeHint(scene) {
    const hint = scene.hint;
    if(hint == null || !hint.box.active) {
        return;
    }

    hint.timer?.remove();
    hint.box.visible = false;
    hint.label.visible = false;
}

function growHint(hint) {
    hint.tick++;
    const size = hint.sizes[hint.tick - FIRST_GROW_TICK];
    if(size == null) {
        return;
    }

    const [width, height] = size;
    hint.box.setSize(width + 2, height + 2);
    hint.box.setPosition(hint.x, hint.y + height / 22);
    hint.box.visible = true;
    hint.label.visible = hint.tick === LAST_TICK;
}

function getAnchor(button, x, y) {
    const pos = { x, y };
    let container = button.parentContainer;
    while(container != null) {
        pos.x += container.x;
        pos.y += container.y;
        container = container.parentContainer;
    }

    return pos;
}

function getHint(scene) {
    if(scene.hint != null && scene.hint.box.active) {
        return scene.hint;
    }

    const box = scene.add.nineslice(0, 0, "hint", null, 178, 46, 12, 12, 12, 12);
    box.visible = false;
    box.setDepth(2000000);

    const label = scene.add.text(0, 0, "", { fontFamily: "Arial", fontSize: "24px", color: "#000000" });
    label.setOrigin(0.5, 0);
    label.visible = false;
    label.setDepth(2000001);

    scene.hint = { box, label, timer: null };

    return scene.hint;
}
