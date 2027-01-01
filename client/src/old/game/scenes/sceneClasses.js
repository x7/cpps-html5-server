import { PreloadScene } from "./preload/preload.js";
import { LoadingScene } from "./loading/loading.js";
import { LoadingPopupScene } from "./loading/loadingpopup/loadingPopup.js";
import { StartScene } from "./start/start.js";
import { LoginScene } from "./login/login.js";
import { CreateScene } from "./create/create.js";
import { ActivateScene } from "./activate/activate.js";
import { ForgotPasswordScene } from "./activate/forgotPassword.js";
import { ErrorScene } from "./error/error.js";
import { PromptScene } from "./prompt/prompt.js";
import { EndGameScene } from "./interfaces/endgame/endGame.js";
import { BeanCountersScene } from "./games/beancounters/beancounters.js";
import { ThinIceScene } from "./games/thinice/thinice.js";
import { AstroBarrierScene } from "./games/astrobarrier/astrobarrier.js";
import { CartSurferScene } from "./games/cartsurfer/cartsurfer.js";
import { IceFishingScene } from "./games/icefishing/icefishing.js";
import { HydroHopperScene } from "./games/hydrohopper/hydrohopper.js";
import { DanceContestScene } from "./games/dancecontest/dancecontest.js";
import { CatchinWavesScene } from "./games/catchinwaves/catchinwaves.js";
import { PuffleRescueScene } from "./games/pufflerescue/pufflerescue.js";
import { JetPackAdventureScene } from "./games/jetpack/jetpack.js";
import { PizzatronScene } from "./games/pizzatron/pizzatron.js";
import { BurntOutBulbsScene, LimeGreenDojoCleanScene, MyPuffleScene } from "./games/paintbyletters/paintbyletters.js";
import { SledRacingScene } from "./games/sledracing/sledracing.js";
import { CardJitsuScene } from "./games/cardjitsu/cardjitsu.js";
import { SenseiScene } from "./games/cardjitsu/sensei.js";
import { CardJitsuFireScene } from "./games/cardjitsufire/cardjitsufire.js";
import { FireSenseiScene } from "./games/cardjitsufire/fireSensei.js";
import { CardJitsuWaterScene } from "./games/cardjitsuwater/cardjitsuwater.js";
import { WaterSenseiScene } from "./games/cardjitsuwater/waterSensei.js";
import { FindFourScene } from "./games/findfour/findfour.js";
import { MancalaScene } from "./games/mancala/mancala.js";
import { TreasureHuntScene } from "./games/treasurehunt/treasurehunt.js";
import { AquaGrabberScene } from "./games/aquagrabber/aquagrabber.js";
import { SystemDefenderScene } from "./games/systemdefender/systemdefender.js";
import { SpyDrillsScene } from "./games/spydrills/spydrills.js";
import { MixMasterScene } from "./games/mixmaster/mixmaster.js";
import { FieldOpGameScene } from "./games/fieldop/fieldOpGame.js";
import { FieldOpCompleteScene } from "./games/fieldop/fieldOpComplete.js";
import { PsaMission1Scene, PsaMission2Scene, PsaMission3Scene, PsaMission4Scene, PsaMission5Scene, PsaMission6Scene, PsaMission7Scene, PsaMission8Scene, PsaMission9Scene, PsaMission10Scene, PsaMission11Scene } from "./games/psamission/psamission.js";
import { PuffleRoundupScene } from "./games/roundup/roundup.js";
import { ServerSelectionScene } from "./servers/servers.js";
import { RedemptionScene } from "./redemption/redemption.js";
import { GoldenCodeScene } from "./redemption/goldenCode.js";
import { InterfaceScene } from "./interfaces/interface.js";
import { InterfaceEmojiScene } from "./interfaces/emoji/emoji.js";
import { InterfaceDanceScene } from "./interfaces/dance/dance.js";
import { InterfaceMapScene } from "./interfaces/map/map.js";
import { InterfaceEpfPhoneScene } from "./interfaces/epfphone/epfphone.js";
import { InterfacePsaMissionsScene } from "./interfaces/psamissions/psamissions.js";
import { InterfaceSafeScene } from "./interfaces/safe/safe.js";
import { InterfacePlayerCardScene } from "./interfaces/playercard/playerCard.js";
import { InterfacePuffleScene } from "./interfaces/puffle/puffleWidget.js";
import { InterfaceScriptScene } from "./interfaces/script/scriptWidget.js";
import { InterfaceSettingsScene } from "./interfaces/settings/settings.js";
import { InterfaceStampBookScene } from "./interfaces/stampbook/stampbook.js";
import { InterfaceStampEarnedScene } from "./interfaces/stampearned/stampEarned.js";
import { InterfaceMailScene } from "./interfaces/mail/mail.js";
import { InterfacePostcardsScene } from "./interfaces/mail/postcards.js";
import { InterfaceNewspaperScene } from "./interfaces/newspaper/newspaper.js";
import { BookScene, LibraryScene } from "./interfaces/library/library.js";
import { ArchivePaperScene, NewsArchiveScene } from "./interfaces/newsarchive/newsArchive.js";
import { InterfaceModeratorScene } from "./interfaces/moderator/moderator.js";
import { InterfaceBuddyScene } from "./interfaces/buddy/buddy.js";
import { InterfaceWaddleScene } from "./interfaces/waddle/waddle.js";
import { IglooEditorScene } from "./interfaces/igloo/iglooEditor.js";
import { InterfaceIglooMapScene } from "./interfaces/igloo/iglooMap.js";
import { InterfaceIglooMusicScene } from "./interfaces/igloo/iglooMusic.js";
import { InterfaceIglooMixesScene } from "./interfaces/igloo/iglooMixes.js";
import { InterfaceGridviewScene } from "./interfaces/gridview/gridview.js";
import { AdoptCatalogScene } from "./catalogs/adopt/adoptcatalog.js";
import { ClothingCatalogScene } from "./catalogs/clothing/clothingcatalog.js";
import { CostumeCatalogScene } from "./catalogs/costume/costumecatalog.js";
import { CoveCatalogScene } from "./catalogs/cove/covecatalog.js";
import { FurnitureCatalogScene } from "./catalogs/furniture/furniturecatalog.js";
import { IglooCatalogScene } from "./catalogs/igloo/igloocatalog.js";
import { DanceCatalogScene } from "./catalogs/dance/dancecatalog.js";
import { DockCatalogScene } from "./catalogs/dock/dockcatalog.js";
import { LightCatalogScene } from "./catalogs/light/lightcatalog.js";
import { LodgeCatalogScene } from "./catalogs/lodge/lodgecatalog.js";
import { MtnCatalogScene } from "./catalogs/mtn/mtncatalog.js";
import { NinjaCatalogScene } from "./catalogs/ninja/ninjacatalog.js";
import { PetsCatalogScene } from "./catalogs/pets/petscatalog.js";
import { PirateCatalogScene } from "./catalogs/pirate/piratecatalog.js";
import { SportCatalogScene } from "./catalogs/sport/sportcatalog.js";
import { TreasureBookScene } from "./catalogs/treasurebook/treasurebook.js";
import { BinocularsScene } from "./closeups/binoculars/binoculars.js";
import { TelescopeScene } from "./closeups/telescope/telescope.js";
import { FairyFablesScene } from "./closeups/fairyfables/fairyfables.js";
import { RockhopperNoteScene } from "./closeups/rockhoppernote/rockhoppernote.js";
import { TreasureHuntHelpScene } from "./closeups/treasurehunthelp/treasurehunthelp.js";
import { CorkboardScene } from "./closeups/corkboard/corkboard.js";
import { ClockTowerScene } from "./closeups/clocktower/clocktower.js";
import { NinjaBeltsScene } from "./closeups/ninjabelts/ninjabelts.js";
import { NinjaProgressScene } from "./closeups/ninjaprogress/ninjaProgress.js";
import { DojoInstructionsScene } from "./closeups/dojoinstructions/dojoinstructions.js";
import { FireInstructionsScene } from "./closeups/fireinstructions/fireinstructions.js";
import { WaterInstructionsScene } from "./closeups/waterinstructions/waterinstructions.js";
import { FireLegendScene } from "./closeups/firelegend/firelegend.js";
import { WaterLegendScene } from "./closeups/waterlegend/waterlegend.js";
import { FirePathNoteScene } from "./closeups/firepathnote/firepathnote.js";
import { WaterPathNoteScene } from "./closeups/waterpathnote/waterpathnote.js";
import { NinjaHideoutPosterScene } from "./closeups/ninjahideout/ninjahideout.js";
import { CaveMineDigPosterScene } from "./closeups/caveminedigposter/caveminedigposter.js";
import { GiveTourScene } from "../../../shared/game/scenes/closeups/givetour/givetour.js";
import { AwardScene } from "./closeups/awards/awards.js";
import { TourGuideScene } from "./closeups/tourguide/tourguide.js";
import { PenguinArtScene } from "./closeups/penguinart/penguinArt.js";
import { TourGuideFormScene } from "./closeups/tourguide/tourForm.js";
import { MancalaHelpScene } from "./closeups/mancalahelp/mancalahelp.js";
import { EpfWelcomeScene } from "./closeups/epfwelcome/epfwelcome.js";
import { FieldOpsScene } from "./closeups/fieldops/fieldops.js";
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
import { StadiumScene } from "./world/rooms/stadium/stadium.js";
import { MineShackScene } from "./world/rooms/shack/shack.js";
import { IceBergScene } from "./world/rooms/berg/berg.js";
import { SkiVillageScene } from "./world/rooms/village/village.js";
import { SkiHillScene } from "./world/rooms/mtn/mtn.js";
import { DojoCourtyardScene } from "./world/rooms/dojoext/dojoext.js";
import { SkiLodgeScene } from "./world/rooms/lodge/lodge.js";
import { AtticScene } from "./world/rooms/attic/attic.js";
import { EpfCommandRoomScene, EpfRecruitmentScene, EpfVrRoomScene, EverydayPhoningFacilityScene } from "./world/rooms/epf/epfRooms.js";
import { DojoScene } from "./world/rooms/dojo/dojo.js";
import { DojoHideoutScene } from "./world/rooms/dojohide/dojohide.js";
import { FireDojoScene } from "./world/rooms/dojofire/dojofire.js";
import { WaterDojoScene } from "./world/rooms/dojowater/dojowater.js";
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
import { IglooScene } from "./world/rooms/igloo/igloo.js";
import { MembershipScene } from "../../../shared/game/membership/membershipScene.js";
import { ReportScene } from "../../../shared/game/scenes/interfaces/report/report.js";
import { ManageAccountScene } from "../../../shared/game/scenes/interfaces/account/manageAccount.js";
import { NewsFormScene } from "../../../shared/game/scenes/interfaces/newspaper/newsForm.js";

export const classScenes = {
    "preloadscene": PreloadScene,
    "loadingscene": LoadingScene,
    "loadingpopupscene": LoadingPopupScene,
    "startscene": StartScene,
    "loginscene": LoginScene,
    "createscene": CreateScene,
    "activatescene": ActivateScene,
    "forgotpasswordscene": ForgotPasswordScene,
    "errorscene": ErrorScene,
    "promptscene": PromptScene,
    "endgamescene": EndGameScene,
    "serverselectionscene": ServerSelectionScene,
    "redemptionscene": RedemptionScene,
    "goldencodescene": GoldenCodeScene,
    "interfacescene": InterfaceScene,
    "interfaceemojiscene": InterfaceEmojiScene,
    "interfacedancescene": InterfaceDanceScene,
    "interfacemapscene": InterfaceMapScene,
    "interfaceepfphonescene": InterfaceEpfPhoneScene,
    "interfacepsamissionsscene": InterfacePsaMissionsScene,
    "interfaceigloomapscene": InterfaceIglooMapScene,
    "interfaceigloomusicscene": InterfaceIglooMusicScene,
    "interfaceigloomixesscene": InterfaceIglooMixesScene,
    "interfacegridviewscene": InterfaceGridviewScene,
    "interfacesafescene": InterfaceSafeScene,
    "interfaceplayercardscene": InterfacePlayerCardScene,
    "interfacepufflescene": InterfacePuffleScene,
    "interfacescriptscene": InterfaceScriptScene,
    "interfacesettingsscene": InterfaceSettingsScene,
    "interfacestampbookscene": InterfaceStampBookScene,
    "interfacestampearnedscene": InterfaceStampEarnedScene,
    "interfacemailscene": InterfaceMailScene,
    "interfacepostcardsscene": InterfacePostcardsScene,
    "interfacenewspaperscene": InterfaceNewspaperScene,
    "libraryscene": LibraryScene,
    "bookscene": BookScene,
    "newsarchivescene": NewsArchiveScene,
    "archivepaperscene": ArchivePaperScene,
    "interfacemoderatorscene": InterfaceModeratorScene,
    "interfacebuddyscene": InterfaceBuddyScene,
    "interfacewaddlescene": InterfaceWaddleScene,
    "iglooeditorscene": IglooEditorScene,
    "adoptcatalogscene": AdoptCatalogScene,
    "clothingcatalogscene": ClothingCatalogScene,
    "costumecatalogscene": CostumeCatalogScene,
    "covecatalogscene": CoveCatalogScene,
    "furniturecatalogscene": FurnitureCatalogScene,
    "igloocatalogscene": IglooCatalogScene,
    "dancecatalogscene": DanceCatalogScene,
    "dockcatalogscene": DockCatalogScene,
    "lightcatalogscene": LightCatalogScene,
    "lodgecatalogscene": LodgeCatalogScene,
    "mtncatalogscene": MtnCatalogScene,
    "ninjacatalogscene": NinjaCatalogScene,
    "petscatalogscene": PetsCatalogScene,
    "piratecatalogscene": PirateCatalogScene,
    "sportcatalogscene": SportCatalogScene,
    "treasurebookscene": TreasureBookScene,
    "binocularsscene": BinocularsScene,
    "telescopescene": TelescopeScene,
    "fairyfablesscene": FairyFablesScene,
    "rockhoppernotescene": RockhopperNoteScene,
    "treasurehunthelpscene": TreasureHuntHelpScene,
    "corkboardscene": CorkboardScene,
    "clocktowerscene": ClockTowerScene,
    "ninjabeltsscene": NinjaBeltsScene,
    "interfaceninjaprogressscene": NinjaProgressScene,
    "dojoinstructionsscene": DojoInstructionsScene,
    "fireinstructionsscene": FireInstructionsScene,
    "waterinstructionsscene": WaterInstructionsScene,
    "firelegendscene": FireLegendScene,
    "waterlegendscene": WaterLegendScene,
    "firepathnotescene": FirePathNoteScene,
    "waterpathnotescene": WaterPathNoteScene,
    "ninjahideoutposterscene": NinjaHideoutPosterScene,
    "caveminedigposterscene": CaveMineDigPosterScene,
    "tourguidescene": TourGuideScene,
    "givetourscene": GiveTourScene,
    "awardscene": AwardScene,
    "penguinartscene": PenguinArtScene,
    "tourguideformscene": TourGuideFormScene,
    "mancalahelpscene": MancalaHelpScene,
    "epfwelcomescene": EpfWelcomeScene,
    "fieldopsscene": FieldOpsScene,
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
    "stadiumscene": StadiumScene,
    "mineshackscene": MineShackScene,
    "icebergscene": IceBergScene,
    "skivillagescene": SkiVillageScene,
    "skihillscene": SkiHillScene,
    "dojocourtyardscene": DojoCourtyardScene,
    "skilodgescene": SkiLodgeScene,
    "atticscene": AtticScene,
    "everydayphoningfacilityscene": EverydayPhoningFacilityScene,
    "epfrecruitmentscene": EpfRecruitmentScene,
    "epfcommandroomscene": EpfCommandRoomScene,
    "epfvrroomscene": EpfVrRoomScene,
    "dojoscene": DojoScene,
    "dojohideoutscene": DojoHideoutScene,
    "firedojoscene": FireDojoScene,
    "waterdojoscene": WaterDojoScene,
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
    "underwaterscene": UnderwaterScene,
    "iglooscene": IglooScene,
    "beancountersscene": BeanCountersScene,
    "thinicescene": ThinIceScene,
    "astrobarrierscene": AstroBarrierScene,
    "cartsurferscene": CartSurferScene,
    "icefishingscene": IceFishingScene,
    "hydrohopperscene": HydroHopperScene,
    "dancecontestscene": DanceContestScene,
    "catchinwavesscene": CatchinWavesScene,
    "pufflerescuescene": PuffleRescueScene,
    "jetpackadventurescene": JetPackAdventureScene,
    "pizzatronscene": PizzatronScene,
    "mypufflescene": MyPuffleScene,
    "burntoutbulbsscene": BurntOutBulbsScene,
    "limegreendojocleanscene": LimeGreenDojoCleanScene,
    "puffleroundupscene": PuffleRoundupScene,
    "sledracingscene": SledRacingScene,
    "cardjitsuscene": CardJitsuScene,
    "senseiscene": SenseiScene,
    "cardjitsufirescene": CardJitsuFireScene,
    "firesenseiscene": FireSenseiScene,
    "cardjitsuwaterscene": CardJitsuWaterScene,
    "watersenseiscene": WaterSenseiScene,
    "findfourscene": FindFourScene,
    "mancalascene": MancalaScene,
    "treasurehuntscene": TreasureHuntScene,
    "aquagrabberscene": AquaGrabberScene,
    "systemdefenderscene": SystemDefenderScene,
    "spydrillsscene": SpyDrillsScene,
    "mixmasterscene": MixMasterScene,
    "fieldopgamescene": FieldOpGameScene,
    "fieldopcompletescene": FieldOpCompleteScene,
    "psamission1scene": PsaMission1Scene,
    "psamission2scene": PsaMission2Scene,
    "psamission3scene": PsaMission3Scene,
    "psamission4scene": PsaMission4Scene,
    "psamission5scene": PsaMission5Scene,
    "psamission6scene": PsaMission6Scene,
    "psamission7scene": PsaMission7Scene,
    "psamission8scene": PsaMission8Scene,
    "psamission9scene": PsaMission9Scene,
    "psamission10scene": PsaMission10Scene,
    "psamission11scene": PsaMission11Scene,
    "membershipscene": MembershipScene,
    "reportscene": ReportScene,
    "manageaccountscene": ManageAccountScene,
    "newsformscene": NewsFormScene
};
