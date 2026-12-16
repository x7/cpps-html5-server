import { SCENE_SERVER_SELECTION, SCENE_UNLOCK_ITEMS } from "../../sceneNames.js";
import { displayLoading, removeLoading } from "../../loading/loadingHelper.js";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper.js";
import { createServerRow } from "./serverRow.js";

const SUGGESTED_COUNT = 5;
const SUGGESTED_LIST = { x: 371, y: 226, rowSpacing: 102 };

const SERVERS_PER_PAGE = 22;
const MORE_LIST = { x: 212, y: 189, rowSpacing: 66, columnSpacing: 534 };
const MORE_ROW_SCALE = 0.66;

export function createSuggestedServers(scene) {
	const server_selection_static = scene.add.image(237, 64, "serverselection", "server-selection/static");
	server_selection_static.setOrigin(0, 0);

	const server_selection_unlock_items_button = scene.add.image(1319, 41, "serverselection", "server-selection/badge");
	server_selection_unlock_items_button.setOrigin(0, 0);

	const server_selection_more_servers_button = scene.add.image(1185, 539, "serverselection", "server-selection/more");
	server_selection_more_servers_button.setOrigin(0, 0);

	scene.suggestedServers.add([server_selection_static, server_selection_unlock_items_button, server_selection_more_servers_button]);

	server_selection_unlock_items_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
	server_selection_more_servers_button.setInteractive({ pixelPerfect: true, useHandCursor: true });

	server_selection_unlock_items_button.on("pointerup", () => {
		displayLoading(SCENE_SERVER_SELECTION, "Loading Unlock Items");
		removeLoading({
			currentScene: SCENE_SERVER_SELECTION,
			goToScene: SCENE_UNLOCK_ITEMS,
			goToSceneText: null,
			callback: null
		});
	});

	server_selection_more_servers_button.on("pointerup", () => {
		showMoreServers(scene, true);
	});

	scene.servers.slice(0, SUGGESTED_COUNT).forEach((server, index) => {
		const row = createServerRow(scene, server, SUGGESTED_LIST.x, SUGGESTED_LIST.y + index * SUGGESTED_LIST.rowSpacing);
		scene.suggestedServers.add(row);
	});
}

export function createMoreServers(scene) {
	const more_servers_panel = scene.add.image(107, 36, "serverselection", "more-servers/panel");
	more_servers_panel.setOrigin(0, 0);

	const more_servers_close_button = scene.add.image(1349, 68, "serverselection", "more-servers/close");
	more_servers_close_button.setOrigin(0, 0);

	const more_servers_up_button = scene.add.image(1283, 160, "serverselection", "more-servers/up");
	more_servers_up_button.setOrigin(0, 0);

	const more_servers_down_button = scene.add.image(1283, 828, "serverselection", "more-servers/down");
	more_servers_down_button.setOrigin(0, 0);

	scene.moreServersList = scene.add.container(0, 0);
	scene.moreServers.add([more_servers_panel, more_servers_close_button, more_servers_up_button, more_servers_down_button, scene.moreServersList]);

	setupButton(more_servers_close_button, "close", () => {
		showMoreServers(scene, false);
	});

	setupButton(more_servers_up_button, "up", () => {
		changeMorePage(scene, -1);
	});

	setupButton(more_servers_down_button, "down", () => {
		changeMorePage(scene, 1);
	});

	renderMorePage(scene);
}

function showMoreServers(scene, show) {
	scene.suggestedServers.visible = !show;
	scene.moreServers.visible = show;
}

function changeMorePage(scene, direction) {
	const maxPage = Math.max(0, Math.ceil(scene.servers.length / SERVERS_PER_PAGE) - 1);
	const page = Math.min(Math.max(scene.morePage + direction, 0), maxPage);
	if(page === scene.morePage) {
		return;
	}

	scene.morePage = page;
	renderMorePage(scene);
}

function renderMorePage(scene) {
	scene.moreServersList.removeAll(true);

	const sortedServers = [...scene.servers].sort((first, second) => first.name.toLowerCase().localeCompare(second.name.toLowerCase()));
	const start = scene.morePage * SERVERS_PER_PAGE;
	sortedServers.slice(start, start + SERVERS_PER_PAGE).forEach((server, index) => {
		const x = MORE_LIST.x + (index % 2) * MORE_LIST.columnSpacing;
		const y = MORE_LIST.y + Math.floor(index / 2) * MORE_LIST.rowSpacing;
		const row = createServerRow(scene, server, x, y);
		row.setScale(MORE_ROW_SCALE);
		scene.moreServersList.add(row);
	});
}

function setupButton(button, frame, onClick) {
	button.setInteractive({ pixelPerfect: true, useHandCursor: true });
	addButtonStates(button, `more-servers/${frame}`);
	button.on("pointerup", onClick);
}
