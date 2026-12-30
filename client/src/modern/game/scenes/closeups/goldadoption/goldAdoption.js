import { MovieScene } from "../../../../../shared/game/scenes/games/movie/movieScene.js";
import { walkAdoptedPuffle } from "../../catalogs/adopt/adoptCongratsHelper";
import { adoptQuestPuffle, setupQuestAdoption } from "../../catalogs/adopt/questAdoption.js";
import { setMovieButton } from "../../interfaces/goldquest/questMovie.js";
import { hideNuggetHud } from "../../../quests/goldPuffleQuest.js";
import { SCENE_CLOSEUP_GOLD_ADOPTION } from "../../sceneNames";

const GOLD_TYPE = 11;
const BUTTON_FRAMES = ["up", "over", "down"];

const NAME_BOX = {
    x: 1101,
    y: 478,
    width: 584,
    height: 80,
    fontSize: 48,
    align: "center",
    color: "#fff8cf"
};

export class GoldAdoptionScene extends MovieScene {
	constructor() {
		super(SCENE_CLOSEUP_GOLD_ADOPTION);
	}

	init(data) {
		super.init(data);
		this.setMovie({ assetKey: "goldadoption", assetPath: "assets/closeups/goldadoption", fontPath: "assets/fonts", firstGroups: ["gadopt", "gcong"] });
	}

	createContent() {
		// goldadoptionBlocker
		const goldadoptionBlocker = this.add.rectangle(0, 0, 1520, 960, 0xffffff, 0.6);
		goldadoptionBlocker.setOrigin(0, 0);
		goldadoptionBlocker.setInteractive();

		super.createContent();

		setupQuestAdoption(this, {
			type: GOLD_TYPE,
			popup: "gold_quest",
			nameBox: NAME_BOX,
			onAdopted: ({ puffle }) => this.showCongrats(puffle)
		});
	}

	startGame(movieHolder) {
		super.startGame(movieHolder);

		this.view = this.movie.root.child("goldAdoption");
		this.view.child("titlemc.adoptionTagline_txt").setText("You found\na gold puffle!");
		this.view.child("choosemc.chooseName_txt").setText("Choose a name");
		this.view.child("adoptButton_txt").setText("Adopt");
		this.view.child("closeButton").onRelease = () => this.closeAdoption();
		setMovieButton(this.view.child("adoptButton_btn"), () => adoptQuestPuffle(this), { frames: BUTTON_FRAMES });
	}

	showCongrats(puffle) {
		hideNuggetHud();
		this.nameInput.setVisible(false);
		this.view.visible = false;

		const congrats = this.movie.root.attach("congratsView", "congratsView", 2);
		const walkPuffle = () => {
			walkAdoptedPuffle(puffle);
			this.closeAdoption();
		};

		congrats.child("congratsTitle_txt").setText("Congratulations!");
		congrats.child("congratsDescription_txt").setText("Your new puffle comes with its very own\nadoption certificate and exclusive toy.");
		congrats.child("adoptionCertificate_txt").setText("Adoption\nCertificate");
		congrats.child("toy_txt").setText("Toy");
		congrats.child("okButton_txt").setText("OK");
		congrats.child("puffleName_txt").setText(puffle.name);
		congrats.child("closeButton").onRelease = walkPuffle;
		setMovieButton(congrats.child("okButton"), walkPuffle, { frames: BUTTON_FRAMES });
	}

	closeAdoption() {
		this.sceneManager.stop(SCENE_CLOSEUP_GOLD_ADOPTION);
	}

	pressKey() {}
}
