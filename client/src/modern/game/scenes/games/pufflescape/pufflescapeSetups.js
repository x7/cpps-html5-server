import { setupFinalPanel } from "./pufflescapeFinalScreen.js";
import { setupLevelSelectButton, setupReloadButton } from "./pufflescapePauseScreen.js";
import { setupProgressBar, setupWinPanel } from "./pufflescapeWinScreen.js";

export const CLIP_SETUPS = {
    "ui.ReloadButton": setupReloadButton,
    "ui.LevelSelectButton": setupLevelSelectButton,
    "ui.ResumeButton": (clip) => clip.stop(),
    "art.StaticOBunch": (clip) => clip.stop(),
    "ui.ProgressBar": setupProgressBar,
    "ui.WinUI": setupWinPanel,
    "ui.WinUIFinal": setupFinalPanel
};
