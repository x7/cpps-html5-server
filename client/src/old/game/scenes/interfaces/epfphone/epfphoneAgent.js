import { isMember, showMembersOnly } from '../../../../../shared/game/membership/membership.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { displayError } from '../../error/errorHelper.js';
import { sendBuyEpfItemPacket } from '../../../../network/packets/world/epfPacket.js';
import { showMenu } from './epfphoneHelper.js';
import { showBuyItemPrompt } from '../../prompt/buyItemHelper.js';
import { addScrollList, resetScroll, setScrollHeight } from './epfphoneScroll.js';

const GEAR_PAGES = [
    [{ id: 1150, cost: 10 }, { id: 2022, cost: 5 }, { id: 4224, cost: 20 }, { id: 6043, cost: 10 }, { id: 1149, cost: 10 }, { id: 2021, cost: 5 }, { id: 4223, cost: 20 }, { id: 6042, cost: 15 }, { id: 1148, cost: 2 }],
    [{ id: 3055, cost: 15 }, { id: 5075, cost: 10 }, { id: 4258, cost: 20 }, { id: 6049, cost: 10 }, { id: 1170, cost: 2 }, { id: 1171, cost: 2 }],
    [{ id: 1201, cost: 15 }, { id: 3061, cost: 15 }, { id: 4282, cost: 20 }, { id: 6057, cost: 10 }],
    [{ id: 1217, cost: 15 }, { id: 4300, cost: 20 }, { id: 3063, cost: 10 }, { id: 5089, cost: 15 }],
    [{ id: 102, cost: 10 }, { id: 3073, cost: 20 }, { id: 4367, cost: 20 }, { id: 6072, cost: 10 }]
];

const EPF_EARPIECE = 1148;
const GEAR_DIALOGS = { item_in_house: "exists", not_enough_medals: "insufficient" };
const gearArea = { x: 394, y: 279, width: 862, height: 490 };

export function createAgentStatus(scene) {
    const agent = scene.agent;
    agent.pages = GEAR_PAGES.map((items, idx) => createPage(scene, items, idx));

    agent.scroll = addScrollList(scene, {
        content: agent.pages[0],
        area: gearArea,
        bar: agent.bar,
        up: agent.up,
        down: agent.down,
        track: agent.track,
        step: 19.8
    });
    const pageArt = scene.textures.getFrame("epfphone", "phone/agent/page/1/1").data.spriteSourceSize;
    setScrollHeight(agent.scroll, pageArt.y + pageArt.h - gearArea.y);

    agent.tabHits.forEach((hit, idx) => {
        hit.on("pointerdown", () => {
            showPage(scene, idx);
        });
    });

    agent.close.on("pointerup", () => {
        showMenu(scene);
    });

    agent.help.on("pointerdown", () => {
        toggleDialog(scene, "instructions");
    });

    agent.instructionsClose.on("pointerdown", () => {
        toggleDialog(scene, "instructions");
    });

    agent.dialogs.exists.ok.on("pointerdown", () => {
        setDialog(scene, "exists", false);
    });

    agent.dialogs.insufficient.ok.on("pointerdown", () => {
        setDialog(scene, "insufficient", false);
    });

    agent.dialogs.confirm.ok.on("pointerdown", () => {
        setDialog(scene, "confirm", false);
        sendBuyEpfItemPacket(agent.pendingItem);
    });

    agent.dialogs.confirm.cancel.on("pointerdown", () => {
        setDialog(scene, "confirm", false);
    });
}

function createPage(scene, items, idx) {
    const page = scene.add.container(0, 0);
    const art = scene.add.image(0, 0, "epfphone", `phone/agent/page/${idx + 1}/1`);
    art.setOrigin(0, 0);
    page.add(art);

    for(const item of items) {
        page.add(createGearRow(scene, item));
    }

    scene.agent.layer.addAt(page, scene.agent.layer.getIndex(scene.agent.listBg) + 1);

    return page;
}

function createGearRow(scene, item) {
    const frame = `phone/agent/item/${item.id}/1`;
    const over = `phone/agent/itemOver/${item.id}/1`;
    const row = scene.add.image(0, 0, "epfphone", frame);
    row.setOrigin(0, 0);
    row.setInteractive({ pixelPerfect: true, useHandCursor: true });

    row.on("pointerover", () => {
        row.setFrame(over);
    });

    row.on("pointerout", () => {
        row.setFrame(frame);
    });

    row.on("pointerdown", (pointer) => {
        if(pointer.y < gearArea.y || pointer.y > gearArea.y + gearArea.height) {
            return;
        }

        pressGear(scene, item);
    });

    return row;
}

function pressGear(scene, item) {
    const client = ClientPenguin.getClient();
    if(client.getInventory().some((owned) => Number(owned.id) === item.id)) {
        setDialog(scene, "exists", true);
        return;
    }

    if(item.id !== EPF_EARPIECE && !isMember()) {
        showMembersOnly(scene, "inventory");
        return;
    }

    if(item.cost > client.getEpfMedals()) {
        setDialog(scene, "insufficient", true);
        return;
    }

    scene.agent.pendingItem = item.id;
    setDialog(scene, "confirm", true);
}

export function receiveGearBought(scene, packet) {
    const client = ClientPenguin.getClient();
    client.setEpfMedals(packet.medals, client.getEpfCareerMedals());
    if(packet.success) {
        showBuyItemPrompt(packet.item, true);
    }

    if(scene == null || !scene.sys.isActive()) {
        return;
    }

    scene.agent.unused.setText(String(packet.medals));
    if(!packet.success) {
        showGearError(scene, packet.errorKey);
    }
}

function showGearError(scene, errorKey) {
    if(errorKey === "not_member") {
        showMembersOnly(scene, "inventory");
        return;
    }

    if(GEAR_DIALOGS[errorKey]) {
        setDialog(scene, GEAR_DIALOGS[errorKey], true);
        return;
    }

    displayError({ key: errorKey });
}

function setDialog(scene, name, visible) {
    for(const part of scene.agent.dialogs[name].parts) {
        part.visible = visible;
    }
}

function toggleDialog(scene, name) {
    const parts = scene.agent.dialogs[name].parts;
    setDialog(scene, name, !parts[0].visible);
}

function showPage(scene, idx) {
    const agent = scene.agent;
    agent.pages.forEach((page, pageIdx) => {
        page.visible = pageIdx === idx;
    });

    agent.tabs.forEach((tab, tabIdx) => {
        tab.visible = tabIdx === idx;
    });

    resetScroll(agent.scroll);
    agent.bar.visible = idx === 0 && agent.scroll.scrollHeight > 0;
}

export function openAgentStatus(scene) {
    const agent = scene.agent;
    const client = ClientPenguin.getClient();
    agent.layer.visible = true;
    agent.unused.setText(String(client.getEpfMedals()));
    agent.total.setText(String(client.getEpfCareerMedals()));
    for(const name of Object.keys(agent.dialogs)) {
        setDialog(scene, name, false);
    }

    showPage(scene, 0);
    agent.scan.play("epfphone_scan_play");
    agent.radarTween.resume();
}

export function closeAgentStatus(scene) {
    const agent = scene.agent;
    agent.layer.visible = false;
    agent.scan.stop();
    agent.radarTween.pause();
}
