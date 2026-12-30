import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { checkMember } from "../../../../../shared/game/membership/membership.js";
import { sendGoldPuffleQuestPacket } from "../../../../network/packets/quests/goldPuffleQuestPacket.js";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { hasMaxPuffles } from "../../../quests/goldPuffleQuest.js";
import { getMyPenguin } from "../../../puffles/puffleTrickHelper";
import { displayError } from "../../error/errorHelper";
import { NOT_ENOUGH_COINS } from "../../error/errorTypes.js";
import { SCENE_INTERFACE_GOLD_BERRY_MACHINE } from "../../sceneNames";
import { scaleFromCenter, setMovieButton } from "./questMovie.js";

const BERRY_COST = 10;
const INSTRUCTION_TIME = 5000;
const PAUSE_TIME = 1000;
const GROW_TIME = 500;

const FEED_TEXT = "Insert coins below to feed\nyour puffle a gold O'berry";
const DIG_TEXT = "Walk your puffle anywhere to dig up gold nuggets.";
const MINE_TEXT = "Bring the gold nuggets to the Gold Mine\nto activate the jackhammer!";
const FULL_TEXT = "You already have the\nmax number of puffles.";
const WALK_TEXT = "Walk your puffle here\nto feed it a gold O'berry!";

const NORMAL_STEPS = { firstFrame: 1, texts: [FEED_TEXT, DIG_TEXT, MINE_TEXT] };
const FULL_STEPS = { firstFrame: 4, texts: [FULL_TEXT, FEED_TEXT, DIG_TEXT, MINE_TEXT] };
const NO_PUFFLE_STEPS = { firstFrame: 8, texts: [WALK_TEXT] };

export class GoldBerryMachineScene extends MovieScene {
	constructor() {
		super(SCENE_INTERFACE_GOLD_BERRY_MACHINE);
	}

	init(data) {
		super.init(data);
		this.isPlaying = false;
		this.onAnimationEnd = null;
		this.setMovie({ assetKey: "goldberrymachine", assetPath: "assets/interfaces/goldberrymachine", fontPath: "assets/fonts", firstGroups: ["machine", "walk"] });
	}

	createContent() {
		// goldberrymachineBlocker
		const goldberrymachineBlocker = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.6);
		goldberrymachineBlocker.setOrigin(0, 0);
		goldberrymachineBlocker.setInteractive();

		super.createContent();
	}

	startGame(movieHolder) {
		super.startGame(movieHolder);

		const hasPuffle = getMyPenguin()?.walkingPuffle.puffle != null;
		const machine = this.movie.root.child("machineView");
		this.instructions = machine.child("instructionsMC");
		this.coinSlot = machine.child("coinSlotMC");
		this.coinSlot.child("insertingCoinsMC").visible = false;
		this.coinButton = this.coinSlot.child("insertCoinMC");
		this.lever = this.coinSlot.child("leverAnim");
		machine.child("filter.yourCoins").setText(`Your Coins: ${ClientPenguin.getClient().getCoins()}`);
		this.showCoinButton("_out");

		if(!hasPuffle) {
			this.showSteps(NO_PUFFLE_STEPS);
			this.showWalkPrompt();
			return;
		}

		this.showSteps(hasMaxPuffles() ? FULL_STEPS : NORMAL_STEPS);
		machine.child("closeButton").onRelease = () => this.closeMachine();
		setMovieButton(this.instructions.child("nextButton"), () => this.changeStep(1));
		setMovieButton(this.instructions.child("previousButton"), () => this.changeStep(-1));

		this.coinButton.onRollOver = () => this.showCoinButton("_over");
		this.coinButton.onRollOut = () => this.showCoinButton("_out");
		this.coinButton.onRelease = () => this.buyBerry([() => this.insertCoins(), () => this.pullLever(), () => this.wait()]);
		this.lever.onRelease = () => this.buyBerry([() => this.pullLever(), () => this.wait(), () => this.insertCoins(), () => this.wait()]);
	}

	// instructions
	showSteps(steps) {
		this.steps = steps;
		this.step = 0;
		this.showStep();
	}

	changeStep(amount) {
		const { length } = this.steps.texts;
		this.step = (this.step + amount + length) % length;
		this.showStep();
	}

	showStep() {
		this.instructions.gotoAndStop(this.steps.firstFrame + this.step);
		this.instructions.child("instructionsText").setText(this.steps.texts[this.step]);
		this.stepTimer?.remove();
		this.stepTimer = this.time.delayedCall(INSTRUCTION_TIME, () => this.changeStep(1));
	}

	showWalkPrompt() {
		const walkView = this.movie.root.attach("walkView", "walkView", 2);
		walkView.child("instructionsText").setText(WALK_TEXT);
		walkView.child("modal_mc").visible = false;
		walkView.child("closeButton").onRelease = () => this.closeMachine();
		setMovieButton(walkView.child("okButton"), () => this.closeMachine(), { name: "buttonText", text: "OK" });

		scaleFromCenter(walkView, 0);
		this.tweens.addCounter({
			from: 0,
			to: 1,
			duration: GROW_TIME,
			ease: "Quad.easeInOut",
			onUpdate: (tween) => scaleFromCenter(walkView, tween.getValue()),
			onComplete: () => {
				walkView.child("modal_mc").visible = true;
			}
		});
	}

	// buying
	showCoinButton(frame) {
		this.coinButton.gotoAndStop(frame);
		this.coinButton.child("insertAnimation.insertTween.filter2.insertText")?.setText("INSERT");
	}

	buyBerry(steps) {
		if(this.isPlaying || !checkMember(this, "gold_quest")) {
			return;
		}

		if(ClientPenguin.getClient().getCoins() < BERRY_COST) {
			displayError({ key: NOT_ENOUGH_COINS });
			this.closeMachine();
			return;
		}

		this.isPlaying = true;
		this.showCoinButton("_out");
		this.coinButton.onRollOver = null;
		this.buySteps = steps;
		this.nextBuyStep();
	}

	nextBuyStep() {
		const step = this.buySteps.shift();
		if(step != null) {
			step();
			return;
		}

		sendGoldPuffleQuestPacket("feed");
		this.closeMachine();
	}

	insertCoins() {
		const coins = this.coinSlot.child("insertingCoinsMC");
		coins.visible = true;
		this.playOnce(coins, () => {
			coins.visible = false;
		});
	}

	pullLever() {
		this.playOnce(this.lever, () => {});
	}

	wait() {
		this.time.delayedCall(PAUSE_TIME, () => {
			this.lever.gotoAndStop(1);
			this.nextBuyStep();
		});
	}

	playOnce(clip, onEnd) {
		clip.gotoAndPlay(2);
		this.onAnimationEnd = () => {
			if(clip.frame < clip.totalFrames) {
				return;
			}

			this.onAnimationEnd = null;
			onEnd();
			this.nextBuyStep();
		};
	}

	tick() {
		super.tick();
		this.onAnimationEnd?.();
	}

	closeMachine() {
		this.sceneManager.stop(SCENE_INTERFACE_GOLD_BERRY_MACHINE);
	}

	pressKey() {}
}
