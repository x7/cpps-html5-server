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
import { InterfaceMapScene } from "./interfaces/map/map.js";
import { TownScene } from "./world/rooms/town/town.js";
import { SnowFortsScene } from "./world/rooms/forts/forts.js";
import { DocksScene } from "./world/rooms/dock/dock.js";
import { BeachScene } from "./world/rooms/beach/beach.js";
import { PlazaScene } from "./world/rooms/plaza/plaza.js";
import { ForestScene } from "./world/rooms/forest/forest.js";
import { CoveScene } from "./world/rooms/cove/cove.js";
import { LightHouseScene } from "./world/rooms/light/light.js";
import { BeaconScene } from "./world/rooms/beacon/beacon.js";
import { IceRinkScene } from "./world/rooms/rink/rink.js";
import { MineShackScene } from "./world/rooms/shack/shack.js";
import { IceBergScene } from "./world/rooms/berg/berg.js";
import { SkiVillageScene } from "./world/rooms/village/village.js";
import { SkiHillScene } from "./world/rooms/mtn/mtn.js";
import { DojoCourtyardScene } from "./world/rooms/dojoext/dojoext.js";
import { SkiLodgeScene } from "./world/rooms/lodge/lodge.js";
import { AtticScene } from "./world/rooms/attic/attic.js";
import { EverydayPhoningFacilityScene } from "./world/rooms/agentlobbymulti/agentlobbymulti.js";
import { DojoScene } from "./world/rooms/dojo/dojo.js";
import { DojoHideoutScene } from "./world/rooms/dojohide/dojohide.js";
import { RecyclingPlantScene } from "./world/rooms/eco/eco.js";
import { MineScene } from "./world/rooms/mine/mine.js";
import { CaveScene } from "./world/rooms/cave/cave.js";
import { CaveMineScene } from "./world/rooms/cavemine/cavemine.js";
import { BoilerRoomScene } from "./world/rooms/boiler/boiler.js";
import { CoffeeShopScene } from "./world/rooms/coffee/coffee.js";
import { BookRoomScene } from "./world/rooms/book/book.js";
import { DanceClubScene } from "./world/rooms/dance/dance.js";
import { LoungeScene } from "./world/rooms/lounge/lounge.js";
import { GiftShopScene } from "./world/rooms/shop/shop.js";
import { PetShopScene } from "./world/rooms/pet/pet.js";
import { StageScene } from "./world/rooms/stage/stage.js";
import { PizzaParlorScene } from "./world/rooms/pizza/pizza.js";
import { PirateShipScene } from "./world/rooms/ship/ship.js";
import { ShipHoldScene } from "./world/rooms/shiphold/shiphold.js";
import { ShipQuartersScene } from "./world/rooms/shipquarters/shipquarters.js";
import { ShipNestScene } from "./world/rooms/shipnest/shipnest.js";
import { HiddenLakeScene } from "./world/rooms/lake/lake.js";
import { UnderwaterScene } from "./world/rooms/underwater/underwater.js";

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
    "interfacemapscene": InterfaceMapScene,
    "townscene": TownScene,
    "snowfortsscene": SnowFortsScene,
    "docksscene": DocksScene,
    "beachscene": BeachScene,
    "plazascene": PlazaScene,
    "forestscene": ForestScene,
    "covescene": CoveScene,
    "lighthousescene": LightHouseScene,
    "beaconscene": BeaconScene,
    "icerinkscene": IceRinkScene,
    "mineshackscene": MineShackScene,
    "icebergscene": IceBergScene,
    "skivillagescene": SkiVillageScene,
    "skihillscene": SkiHillScene,
    "dojocourtyardscene": DojoCourtyardScene,
    "skilodgescene": SkiLodgeScene,
    "atticscene": AtticScene,
    "everydayphoningfacilityscene": EverydayPhoningFacilityScene,
    "dojoscene": DojoScene,
    "dojohideoutscene": DojoHideoutScene,
    "recyclingplantscene": RecyclingPlantScene,
    "minescene": MineScene,
    "cavescene": CaveScene,
    "caveminescene": CaveMineScene,
    "boilerroomscene": BoilerRoomScene,
    "coffeeshopscene": CoffeeShopScene,
    "bookroomscene": BookRoomScene,
    "danceclubscene": DanceClubScene,
    "loungescene": LoungeScene,
    "giftshopscene": GiftShopScene,
    "petshopscene": PetShopScene,
    "stagescene": StageScene,
    "pizzaparlorscene": PizzaParlorScene,
    "pirateshipscene": PirateShipScene,
    "shipholdscene": ShipHoldScene,
    "shipquartersscene": ShipQuartersScene,
    "shipnestscene": ShipNestScene,
    "hiddenlakescene": HiddenLakeScene,
    "underwaterscene": UnderwaterScene
};
