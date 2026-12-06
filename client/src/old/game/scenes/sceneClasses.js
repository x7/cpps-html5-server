import { PreloadScene } from "./preload/preload.js";
import { LoadingScene } from "./loading/loading.js";
import { StartScene } from "./start/start.js";
import { LoginScene } from "./login/login.js";
import { CreateScene } from "./create/create.js";
import { ErrorScene } from "./error/error.js";
import { ServerSelectionScene } from "./servers/servers.js";
import { TownScene } from "./world/rooms/town/town.js";

export const classScenes = {
    "preloadscene": PreloadScene,
    "loadingscene": LoadingScene,
    "startscene": StartScene,
    "loginscene": LoginScene,
    "createscene": CreateScene,
    "errorscene": ErrorScene,
    "serverselectionscene": ServerSelectionScene,
    "townscene": TownScene
};
