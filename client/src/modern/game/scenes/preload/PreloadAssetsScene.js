import { createAnimation } from "../../../../shared/animations/animations.js";
import { BaseScene } from "../../../../shared/game/scenes/baseScene.js";
import { ASSET_TYPES } from "../../../../shared/game/assets/assetTypes.js";
import { displayLoading, removeLoading } from "../loading/loadingHelper.js";
import * as SceneNames from "../sceneNames.js";
import penguinAnimations from "../../../animations/penguin.json";
import errorsJson from "../../gamedata/interfaces/errors.json";
import audioJson from "../../gamedata/audio/audio.json";
import emojisJson from "../../gamedata/chat/emojis.json";
import safeChatJson from "../../gamedata/chat/safeChatMessages.json";

/*
    Responsible for preloading some assets like penguin body animations and data (jsons etc)
*/

export class PreloadAssetsScene extends BaseScene {
    constructor() {
        super(SceneNames.SCENE_PRELOAD_ASSETS);
    }

    preloadContent() {
        this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.MULTIATLAS,
			"name": "penguin",
			"paths": ["assets/penguin/penguin.json"]
		});

        this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.IMAGE,
			"name": "penguin-newspaper",
			"paths": ["assets/penguin/newspaper.webp"]
		});

        this.assetManager.load({
			"scene": this,
			"type": ASSET_TYPES.MULTIATLAS,
			"name": "snowball",
			"paths": ["assets/world/snowball/snowball.json"]
		});

        this.assetManager.load({
            "scene": this,
            "type": ASSET_TYPES.FONT,
            "name": "cpBurbankSmall",
            "paths": ["assets/fonts/cpBurbankSmall.ttf"]
        });

        const inlineJsons = [
            ["error-json", errorsJson],
            ["audio-json", audioJson],
            ["emoji-json", emojisJson],
            ["safe-chat-json", safeChatJson]
        ];
        for(const [name, data] of inlineJsons) {
            this.cache.json.add(name, data);
            this.assetManager.loadedAssets.add(name);
        }
    }

    createContent() {
        for(const [mainKey, animations] of Object.entries(penguinAnimations)) {
            for(const animation of animations) {
                createAnimation({
                    "scene": this,
                    "logicalAnimationKey": mainKey,
                    "phaserAnimationKey": animation.animation_key,
                    "textureKey": animation.parent_key,
                    "framePrefix": animation.frame_parent,
                    "frames": animation.frames,
                    "frame_ranges": animation.frame_ranges,
                    "frame_ranges_start": animation.frame_ranges_start,
                    "frame_ranges_end": animation.frame_ranges_end,
                    "frameRate": animation.frame_rate,
                    "repeat": animation.repeat
                });
            }
        }

        displayLoading(SceneNames.SCENE_PRELOAD_ASSETS, "Loading Assets");

        // Preload every single scene so its ready to be used for future use (saves loading time)
        for(const [key, value] of Object.entries(SceneNames)) {
            if(!key.toLowerCase().startsWith("scene") || !value.toLowerCase().endsWith("scene")) {
                continue;
            }

            this.sceneManager.add({
                "sceneKey": value,
                "scene": null,
                "autoStart": false
            });
        }

        // Then call a timed event to load the start screen scene
        this.time.delayedCall(1000, () => {
            removeLoading({
                "currentScene": SceneNames.SCENE_PRELOAD_ASSETS,
                "goToScene": SceneNames.SCENE_START_SCREEN,
                "goToSceneText": "Loading Start",
                "callback": null
            });
        });
    }
}
