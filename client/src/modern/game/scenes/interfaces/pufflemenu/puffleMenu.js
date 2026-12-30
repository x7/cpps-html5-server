import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { sendPufflePacket } from "../../../../network/packets/puffle/pufflePacket";
import { getMyPenguin } from "../../../puffles/puffleTrickHelper";
import { SCENE_INTERFACE_PUFFLE_MENU } from "../../sceneNames";

const SECRET_SOUND = "pufflemenu_secret";
const PIZZA = { id: 7, name: "Pizza", cost: 5, icon: "pizza", member: false };
const DELUXE = { id: 117, name: "Deluxe", cost: 10, icon: "pizzadeluxe", member: true };
const CANDY_DELUXE = { id: 119, name: "Candy Deluxe", cost: 10, icon: "pizzacandydeluxe", member: true };

const ITEM_X = 383;
const ITEM_Y = 190;
const SECRET_ITEM_Y = 275;
const ITEM_SPACING = 80;

export class PuffleMenuScene extends MovieScene {
	constructor() {
		super(SCENE_INTERFACE_PUFFLE_MENU);
	}

	init(data) {
		super.init(data);
		this.setMovie({ assetKey: "pufflemenu", assetPath: "assets/interfaces/pufflemenu", fontPath: "assets/fonts" });
	}

	preloadContent() {
		super.preloadContent();

		this.assetManager.load({
			scene: this,
			type: ASSET_TYPES.AUDIO,
			name: SECRET_SOUND,
			paths: [`assets/interfaces/pufflemenu/${SECRET_SOUND}.mp3`]
		});
	}

	createContent() {
		// pufflemenuBlocker
		const pufflemenuBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
		pufflemenuBlocker.setOrigin(0, 0);
		pufflemenuBlocker.setInteractive();

		super.createContent();
	}

	startGame(movieHolder) {
		super.startGame(movieHolder);

		const { root } = this.movie;
		const skin = root.child("skin");
		skin.child("spinningArrow").visible = false;
		skin.child("closeButton").onRelease = () => this.closeMenu();
		if(getMyPenguin()?.walkingPuffle.puffle == null) {
			skin.child("titlemc").visible = false;
			root.attach("walkPuffleMessage", "walkMessage", 1);
			return;
		}

		this.addItem(root, PIZZA, ITEM_Y, 1);
		this.addItem(root, DELUXE, ITEM_Y + ITEM_SPACING, 2);

		const secretButton = skin.child("secretMenuItemButton");
		secretButton.onRollOver = () => secretButton.gotoAndStop("_over");
		secretButton.onRollOut = () => secretButton.gotoAndStop("_up");
		secretButton.onRelease = () => this.openSecretMenu();
	}

	addItem(parent, item, y, depth) {
		const view = parent.attach(item.member ? "memberItem" : "nonMemberItem", `item${item.id}`, depth);
		view.setPosition(ITEM_X, y);
		view.child("itemName").setText(item.name);
		view.child("cost").setText(String(item.cost));

		const iconHolder = view.child("itemIconHolder");
		iconHolder.setScale(1);
		iconHolder.attach(item.icon, "icon", 1);

		const buyButton = view.child("buyButton");
		buyButton.onRollOver = () => buyButton.gotoAndStop("_over");
		buyButton.onRollOut = () => buyButton.gotoAndStop("_out");
		buyButton.onPress = () => buyButton.gotoAndStop("_down");
		buyButton.onRelease = () => this.orderItem(item);
	}

	openSecretMenu() {
		const secretMenu = this.movie.root.attach("secretView", "secretMenu", 3);
		secretMenu.child("closeButton").onRelease = () => {
			secretMenu.visible = false;
		};

		this.addItem(secretMenu, CANDY_DELUXE, SECRET_ITEM_Y, 1);
		this.audioManager.play(SECRET_SOUND);
	}

	orderItem(item) {
		if(item.member && !checkMember(this, "puffle_food")) {
			return;
		}

		sendPufflePacket("order", { item_id: item.id });
		this.closeMenu();
	}

	closeMenu() {
		this.sceneManager.stop(SCENE_INTERFACE_PUFFLE_MENU);
	}

	pressKey() {}
}
