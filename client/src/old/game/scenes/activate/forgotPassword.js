import { ActivateScene } from "./activate.js";
import { addActivateInput, sendForgotPassword } from "./activateHelper.js";
import { SCENE_FORGOT_PASSWORD } from "../sceneNames.js";

export class ForgotPasswordScene extends ActivateScene {
	constructor() {
		super(SCENE_FORGOT_PASSWORD);
		this.title = "Forgot Your Password?";
		this.heading = "FORGOT YOUR PASSWORD?";
	}

	createContent() {
		super.createContent();

		this.nameText.visible = false;
		this.nameInput = addActivateInput(this, 445, 16, this.username);
	}

	submit() {
		sendForgotPassword(this);
	}
}
