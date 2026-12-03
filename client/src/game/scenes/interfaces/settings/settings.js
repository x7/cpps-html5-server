import { ASSET_TYPES } from "../../../assets/assetTypes";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { BaseScene } from "../../baseScene";
import { addButtonStates } from "../../buttonHelper";
import { SCENE_INTERFACE_SETTINGS } from "../../sceneNames";
import { getPenguinAgeText, toggleMuteMusic, toggleMuteSound, updateSettingsCheckboxes } from "./settingsHelper";
import { showFeatureNotAdded } from "../../error/errorHelper";

export class InterfaceSettingsScene extends BaseScene {
    constructor() {
        super(SCENE_INTERFACE_SETTINGS);
    }

    preloadContent() {
        this.assetManager.load({
            scene: this,
            type: ASSET_TYPES.PACK,
            name: "settings",
            paths: ["assets/interfaces/settings/settings-pack.json"]
        });
    }

    createContent() {
        const client = ClientPenguin.getClient();
        const textStyle = { fontFamily: "cpBurbankSmall", fontSize: "32px", color: "#000000" };

        // settings_blocker
        const settings_blocker = this.add.rectangle(0, 0, 1520, 960, 0x000000, 0.001);
        settings_blocker.setOrigin(0, 0);

        // settings_background
        const settings_background = this.add.image(406, 149, "settings", "settings/background");
        settings_background.setOrigin(0, 0);

        // settings_server_text
        const settings_server_text = this.add.text(763, 301, `You're on ${client.getServerName()}`, textStyle);
        settings_server_text.setOrigin(0.5, 0);

        // settings_age_text
        const settings_age_text = this.add.text(763, 353, getPenguinAgeText(client.getAge()), textStyle);
        settings_age_text.setOrigin(0.5, 0);

        // settings_buddies_text
        const settings_buddies_text = this.add.text(590, 666, `${client.getBuddyCount()}/${client.getMaxBuddies()} Buddies`, textStyle);

        // settings_mute_music_check
        const settings_mute_music_check = this.add.image(661, 460, "settings", "settings/checkbox");
        settings_mute_music_check.setOrigin(0, 1);

        // settings_mute_sound_check
        const settings_mute_sound_check = this.add.image(661, 514, "settings", "settings/checkbox");
        settings_mute_sound_check.setOrigin(0, 1);

        // settings_mute_music_button
        const settings_mute_music_button = this.add.zone(685.5, 435.5, 49, 49);

        // settings_mute_sound_button
        const settings_mute_sound_button = this.add.zone(685.5, 489.5, 49, 49);

        // settings_manage_button
        const settings_manage_button = this.add.image(478, 526, "settings", "settings/manage");
        settings_manage_button.setOrigin(0, 0);

        // settings_manage_text
        const settings_manage_text = this.add.image(605, 564, "settings", "settings/manageText");
        settings_manage_text.setOrigin(0, 0);

        // settings_ignore_button
        const settings_ignore_button = this.add.image(883, 657, "settings", "settings/ignore");
        settings_ignore_button.setOrigin(0, 0);

        // settings_skull
        const settings_skull = this.add.image(896, 668, "settings", "settings/skull");
        settings_skull.setOrigin(0, 0);

        // settings_close_button
        const settings_close_button = this.add.image(1025, 175, "settings", "settings/close");
        settings_close_button.setOrigin(0, 0);

        this.muteChecks = [settings_mute_music_check, settings_mute_sound_check];
        updateSettingsCheckboxes(this);

        // Setting all interactives sprites starts here
        settings_blocker.setInteractive();
        settings_mute_music_button.setInteractive({ useHandCursor: true });
        settings_mute_sound_button.setInteractive({ useHandCursor: true });
        settings_manage_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        settings_ignore_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        settings_close_button.setInteractive({ pixelPerfect: true, useHandCursor: true });
        // Setting all interactives sprites ends here

        // All interactive events start here
        addButtonStates(settings_manage_button, "settings/manage");
        addButtonStates(settings_ignore_button, "settings/ignore");
        addButtonStates(settings_close_button, "settings/close");

        settings_mute_music_button.on("pointerup", () => {
            toggleMuteMusic(this);
        });

        settings_mute_sound_button.on("pointerup", () => {
            toggleMuteSound(this);
        });

        settings_manage_button.on("pointerup", () => {
            // TODO: open manage account
            showFeatureNotAdded();
        });

        settings_ignore_button.on("pointerup", () => {
            // TODO: open ignore list
            showFeatureNotAdded();
        });

        settings_close_button.on("pointerup", () => {
            this.sceneManager.stop(SCENE_INTERFACE_SETTINGS);
        });
        // All interactive events end here

        this.sceneManager.sendToTop(SCENE_INTERFACE_SETTINGS);
    }
}
