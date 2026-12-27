import { ASSET_TYPES } from "../../../../../shared/game/assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../../../../shared/game/scenes/baseScene";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { SCENE_INTERFACE_IGNORE_LIST, SCENE_INTERFACE_SETTINGS, SCENE_MANAGE_ACCOUNT } from "../../sceneNames";
import { getPenguinAgeText, toggleMuteMusic, toggleMuteSound, updateSettingsCheckboxes } from "./settingsHelper";
import { displayError } from "../../error/errorHelper";

export class InterfaceSettingsScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_SETTINGS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.MULTIATLAS,
            name: "settings",
            paths: ["assets/interfaces/settings/settings.json"]
        });
    }

    createContent() {
        const client = ClientPenguin.getClient();
        const textStyle = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" };

        // settingsBlocker
        const settingsBlocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        settingsBlocker.setOrigin(0, 0);

        // settingsBackground
        const settingsBackground = this.add.image(406, 149, "settings", "settings/background");
        settingsBackground.setOrigin(0, 0);

        // settingsServerText
        const settingsServerText = this.add.text(763, 301, `You're on ${client.getServerName()}`, textStyle);
        settingsServerText.setOrigin(0.5, 0);

        // settingsAgeText
        const settingsAgeText = this.add.text(763, 353, getPenguinAgeText(client.getAge()), textStyle);
        settingsAgeText.setOrigin(0.5, 0);

        // settingsBuddiesText
        const settingsBuddiesText = this.add.text(590, 666, `${client.getBuddyCount()}/${client.getMaxBuddies()} Buddies`, textStyle);

        // settingsMuteMusicCheck
        const settingsMuteMusicCheck = this.add.image(661, 460, "settings", "settings/checkbox");
        settingsMuteMusicCheck.setOrigin(0, 1);

        // settingsMuteSoundCheck
        const settingsMuteSoundCheck = this.add.image(661, 514, "settings", "settings/checkbox");
        settingsMuteSoundCheck.setOrigin(0, 1);

        // settingsMuteMusicButton
        const settingsMuteMusicButton = this.add.zone(685.5, 435.5, 49, 49);

        // settingsMuteSoundButton
        const settingsMuteSoundButton = this.add.zone(685.5, 489.5, 49, 49);

        // settingsManageButton
        const settingsManageButton = this.add.image(478, 526, "settings", "settings/manage");
        settingsManageButton.setOrigin(0, 0);

        // settingsManageText
        const settingsManageText = this.add.image(605, 564, "settings", "settings/manageText");
        settingsManageText.setOrigin(0, 0);

        // settingsIgnoreButton
        const settingsIgnoreButton = this.add.image(883, 657, "settings", "settings/ignore");
        settingsIgnoreButton.setOrigin(0, 0);

        // settingsSkull
        const settingsSkull = this.add.image(896, 668, "settings", "settings/skull");
        settingsSkull.setOrigin(0, 0);

        // settingsCloseButton
        const settingsCloseButton = this.add.image(1025, 175, "settings", "settings/close");
        settingsCloseButton.setOrigin(0, 0);

        this.muteChecks = [settingsMuteMusicCheck, settingsMuteSoundCheck];
        updateSettingsCheckboxes(this);

        // Setting all interactives sprites starts here
        settingsBlocker.setInteractive();
        settingsMuteMusicButton.setInteractive({ useHandCursor: true });
        settingsMuteSoundButton.setInteractive({ useHandCursor: true });
        settingsManageButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        settingsIgnoreButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        settingsCloseButton.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(settingsManageButton, "settings/manage");
        addButtonStates(settingsIgnoreButton, "settings/ignore");
        addButtonStates(settingsCloseButton, "settings/close");

        settingsMuteMusicButton.on("pointerup", () => {
            toggleMuteMusic(this);
        });

        settingsMuteSoundButton.on("pointerup", () => {
            toggleMuteSound(this);
        });

        settingsManageButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
            this.sceneManager.launch(SCENE_MANAGE_ACCOUNT, { gameName: "modern", username: client.getUsername(), session: client.getSession(), displayError });
        });

        settingsIgnoreButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
            this.sceneManager.launch(SCENE_INTERFACE_IGNORE_LIST);
        });

        settingsCloseButton.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_SETTINGS);
    }
}
