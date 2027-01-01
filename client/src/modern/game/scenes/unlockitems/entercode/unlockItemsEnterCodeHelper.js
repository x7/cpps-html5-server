import { showUnlockItemsError, showWait } from "../unlockItemsHelper.js";
import { REDEMPTION_CODE_TOO_SHORT } from "../../error/errorTypes.js";
import { sendPickBookItemsPacket, sendRedeemCodePacket } from "../../../../network/packets/penguin/redemptionPacket.js";

const CODE_MIN_LENGTH = 8;

export function submitCode(scene, code) {
	if(code.length === 0) {
		return;
	}

	if(code.length < CODE_MIN_LENGTH) {
		showUnlockItemsError(scene, REDEMPTION_CODE_TOO_SHORT);
		return;
	}

	scene.code = code.toUpperCase();
	showWait(scene);
	sendRedeemCodePacket(scene.code);
}

export function submitPicks(scene, { code, cart }) {
	showWait(scene);
	sendPickBookItemsPacket(code, cart);
}
