import { PreloadScene } from "./preload/preload.js";
import { LoadingScene } from "./loading/loading.js";
import { StartScene } from "./start/start.js";
import { LoginScene } from "./login/login.js";
import { CreateScene } from "./create/create.js";
import { ErrorScene } from "./error/error.js";
import { ServerSelectionScene } from "./servers/servers.js";
import { InterfaceScene } from "./interfaces/interface.js";
import { InterfaceEmojiScene } from "./interfaces/emoji/emoji.js";
import { InterfaceDanceScene } from "./interfaces/dance/dance.js";
import { TownScene } from "./world/rooms/town/town.js";
import { SnowFortsScene } from "./world/rooms/forts/forts.js";
import { DocksScene } from "./world/rooms/dock/dock.js";
import { BeachScene } from "./world/rooms/beach/beach.js";
import { PlazaScene } from "./world/rooms/plaza/plaza.js";
import { ForestScene } from "./world/rooms/forest/forest.js";
import { CoveScene } from "./world/rooms/cove/cove.js";

export const classScenes = {
    "preloadscene": PreloadScene,
    "loadingscene": LoadingScene,
    "startscene": StartScene,
    "loginscene": LoginScene,
    "createscene": CreateScene,
    "errorscene": ErrorScene,
    "serverselectionscene": ServerSelectionScene,
    "interfacescene": InterfaceScene,
    "interfaceemojiscene": InterfaceEmojiScene,
    "interfacedancescene": InterfaceDanceScene,
    "townscene": TownScene,
    "snowfortsscene": SnowFortsScene,
    "docksscene": DocksScene,
    "beachscene": BeachScene,
    "plazascene": PlazaScene,
    "forestscene": ForestScene,
    "covescene": CoveScene
};
