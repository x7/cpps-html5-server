import { BeanCountersScene } from "./games/beancounters/beancounters.js";
import { ThinIceScene } from "./games/thinice/thinice.js";
import { AstroBarrierScene } from "./games/astrobarrier/astrobarrier.js";
import { CartSurferScene } from "./games/cartsurfer/cartsurfer.js";
import { PuffleScapeScene } from "./games/pufflescape/pufflescape.js";
import { PuffleLaunchScene } from "./games/pufflelaunch/pufflelaunch.js";
import { IceFishingScene } from "./games/icefishing/icefishing.js";
import { HydroHopperScene } from "./games/hydrohopper/hydrohopper.js";
import { PuffleRoundupScene } from "./games/roundup/roundup.js";
import { DanceContestScene } from "./games/dancecontest/dancecontest.js";
import { SoundStudioScene, TrackListScene } from "./games/soundstudio/soundstudio.js";
import { InterfaceDanceMusicScene } from "./interfaces/dancemusic/danceMusic.js";
import { CatchinWavesScene } from "./games/catchinwaves/catchinwaves.js";
import { PuffleRescueScene } from "./games/pufflerescue/pufflerescue.js";
import { JetPackAdventureScene } from "./games/jetpack/jetpack.js";
import { PizzatronScene } from "./games/pizzatron/pizzatron.js";
import { SmoothieSmashScene } from "./games/smoothiesmash/smoothiesmash.js";
import { BitsAndBoltsScene } from "./games/bitsandbolts/bitsandbolts.js";
import { SystemDefenderScene } from "./games/systemdefender/systemdefender.js";
import { SpyDrillsScene } from "./games/spydrills/spydrills.js";
import { PsaMission1Scene, PsaMission2Scene, PsaMission3Scene, PsaMission4Scene, PsaMission5Scene, PsaMission6Scene, PsaMission7Scene, PsaMission8Scene, PsaMission9Scene, PsaMission10Scene, PsaMission11Scene } from "./games/psamission/psamission.js";
import { BurntOutBulbsScene, LimeGreenDojoCleanScene, MyPuffleScene } from "./games/paintbyletters/paintbyletters.js";
import { AquaGrabberScene } from "./games/aquagrabber/aquagrabber.js";
import { GamePromptScene } from "./prompt/gamePrompt.js";
import { BuyItemPromptScene } from "./prompt/buyItemPrompt.js";
import { PuffleWalkPromptScene } from "./prompt/puffleWalkPrompt.js";
import { PowerCardsPromptScene } from "./prompt/powerCardsPrompt.js";
import { PreloadAssetsScene } from "./preload/PreloadAssetsScene.js";
import { LoadingScene } from "./loading/loading.js";
import { LoadingPopupScene } from "./loading/loadingpopup/loadingPopup.js";
import { StartScene } from "./start/start.js";
import { RegisterScene } from './register/register.js';
import { RegisterConfirmationScene } from './register/registerConfirmation.js';
import { LoginScene } from "./login/login.js";
import { SharedDevicePromptScene } from "./login/components/sharedevice/sharedDevicePrompt.js";
import { LoginSavePasswordPromptScene } from "./login/components/savepassword/savePasswordPrompt.js";
import { ErrorScene } from "./error/error.js";
import { ActivationScene } from "./activation/activation.js";
import { RenameScene } from "./rename/rename.js";
import { BanPromptScene } from "./banning/banPrompt.js";
import { BanRulesScene } from "./banning/banRules.js";
import { TownScene } from "./world/rooms/town/town.js";
import { ServerSelectionScene } from "./login/components/serverSelection.js";
import { UnlockItemsScene } from "./unlockitems/start/unlockItemsStart.js";
import { UnlockItemsEnterCodeScene } from "./unlockitems/entercode/unlockItemsEnterCode.js";
import { UnlockItemsChooseBookScene } from "./unlockitems/choosebook/unlockItemsChooseBook.js";
import { UnlockItemsBookQuestionScene } from "./unlockitems/bookquestion/unlockItemsBookQuestion.js";
import { UnlockItemsTreasureBookScene } from "./unlockitems/treasurebook/unlockItemsTreasureBook.js";
import { GoldenCodeScene } from "./unlockitems/goldencode/goldenCode.js";
import { UnlockItemsEarnedScene } from "./unlockitems/earned/unlockItemsEarned.js";
import { MapScene } from "./interfaces/map/map.js";
import { InterfaceScene } from "./interfaces/interface";
import { DanceclubScene } from "./world/rooms/danceclub/danceclub.js";
import { CoffeeShopScene } from "./world/rooms/coffeeshop/coffeeshop.js";
import { GiftshopScene } from "./world/rooms/giftshop/giftshop.js";
import { SnowFortsScene } from "./world/rooms/snowforts/snowforts.js";
import { PlazaScene } from "./world/rooms/plaza/plaza.js";
import { DocksScene } from "./world/rooms/docks/docks.js";
import { BeachScene } from "./world/rooms/beach/beach.js";
import { LighthouseScene } from "./world/rooms/lighthouse/lighthouse.js";
import { BeaconScene } from "./world/rooms/beacon/beacon.js";
import { SkiVillageScene } from "./world/rooms/skivillage/skivillage.js";
import { SkihillScene } from "./world/rooms/skihill/skihill.js";
import { MineShackScene } from "./world/rooms/mineshack/mineshack.js";
import { IcebergScene } from "./world/rooms/iceberg/iceberg.js";
import { ForestScene } from "./world/rooms/forest/forest.js";
import { CoveScene } from "./world/rooms/cove/cove.js";
import { BoilerRoomScene } from "./world/rooms/boilerroom/boilerroom.js";
import { PuffleWildScene } from "./world/rooms/pufflewild/pufflewild.js";
import { DojoScene } from "./world/rooms/dojo/dojo.js";
import { FireDojoScene } from "./world/rooms/dojo/fire/firedojo.js";
import { WaterDojoScene } from "./world/rooms/dojo/water/waterdojo.js";
import { SnowDojoScene } from "./world/rooms/dojo/snow/snowdojo.js";
import { InterfaceDanceScene } from "./interfaces/dance/dances.js";
import { InterfaceEmojiScene } from "./interfaces/emojis/emojis.js";
import { InterfaceQuickChatScene } from "./interfaces/quickChat/quickChat.js";
import { InterfaceModeratorScene } from "./interfaces/moderator/moderator.js";
import { InterfaceSettingsScene } from "./interfaces/settings/settings.js";
import { InterfaceIgnoreListScene } from "./interfaces/ignorelist/ignoreList.js";
import { InterfaceNinjaProgressScene } from "./interfaces/ninjaprogress/ninjaProgress.js";
import { InterfaceVideoPlayerScene } from "./interfaces/videoplayer/videoPlayer.js";
import { InterfacePlayerCardScene } from "./interfaces/playercard/playerCard.js";
import { InterfaceFriendsScene } from "./interfaces/friends/friends.js";
import { InterfaceStampBookScene } from "./interfaces/stampbook/stampbook.js";
import { InterfaceStampEarnedScene } from "./interfaces/stampearned/stampEarned.js";
import { InterfaceMailScene } from "./interfaces/mail/mail.js";
import { InterfacePostcardsScene } from "./interfaces/mail/postcards.js";
import { InterfaceChatLogScene } from "./interfaces/chatlog/chatLog.js";
import { InterfaceNewspaperScene } from "./interfaces/newspaper/newspaper.js";
import { BookScene, LibraryScene } from "./interfaces/library/library.js";
import { PuffleMenuScene } from "./interfaces/pufflemenu/puffleMenu.js";
import { GoldBerryMachineScene } from "./interfaces/goldquest/goldBerryMachine.js";
import { GoldQuestScene } from "./interfaces/goldquest/goldQuest.js";
import { InterfaceIntroGuideScene } from "./interfaces/introguide/introGuide.js";
import { InterfaceQuestLogScene } from "./interfaces/questlog/questLog.js";
import { InterfaceNuggetHudScene } from "./interfaces/goldquest/nuggetHud.js";
import { TreasureTipsScene } from "./interfaces/puffle/treasuretips/treasureTips.js";
import { PuffleHandbookScene } from "./interfaces/puffle/handbook/puffleHandbook.js";
import { NewsArchiveScene } from "./interfaces/newsarchive/newsArchive.js";
import { IglooEditorScene } from "./interfaces/igloo/iglooEditor.js";
import { InterfaceIglooMapScene } from "./interfaces/igloo/iglooMap.js";
import { InterfaceBackyardInfoScene } from "./interfaces/backyard/backyardInfo.js";
import { InterfacePuffleRadialScene } from "./interfaces/puffle/radialMenu.js";
import { AdoptDialogScene } from "./catalogs/adopt/adoptDialog.js";
import { AdoptCongratsScene } from "./catalogs/adopt/adoptCongrats.js";
import { InterfaceFirstDigScene } from "./interfaces/puffle/firstDig.js";
import { InterfaceTreasureNoticeScene } from "./interfaces/puffle/treasureNotice.js";
import { InterfacePuffleCareScene } from "./interfaces/puffle/care/puffleCare.js";
import { InterfaceSafetyQuizScene } from "./interfaces/safetyquiz/safetyquiz.js";
import { InterfaceEpfRecruitScene } from "./interfaces/epfrecruit/epfrecruit.js";
import { InterfaceEpfPhoneScene } from "./interfaces/epfphone/epfphone.js";
import { InterfacePsaMissionsScene } from "./interfaces/psamissions/psamissions.js";
import { BinocularsScene } from "./closeups/binoculars/binoculars.js";
import { TelescopeScene } from "./closeups/telescope/telescope.js";
import { RockhopperNoteScene } from "./closeups/rockhoppernote/rockhoppernote.js";
import { UnderwaterNoteScene } from "./closeups/underwaternote/underwaternote.js";
import { TreasureHuntHelpScene } from "./closeups/treasurehunthelp/treasurehunthelp.js";
import { CorkboardScene } from "./closeups/corkboard/corkboard.js";
import { WaterLegendScene } from "./closeups/waterlegend/waterlegend.js";
import { WaterInstructionsScene } from "./closeups/waterinstructions/waterinstructions.js";
import { FireLegendScene } from "./closeups/firelegend/firelegend.js";
import { FireInstructionsScene } from "./closeups/fireinstructions/fireinstructions.js";
import { NinjaBeltsScene } from "./closeups/ninjabelts/ninjabelts.js";
import { DojoInstructionsScene } from "./closeups/dojoinstructions/dojoinstructions.js";
import { HotelElevatorScene } from "./closeups/hotelelevator/hotelelevator.js";
import { RainbowCannonPromptScene } from "./closeups/rainbowcannonprompt/rainbowcannonprompt.js";
import { RainbowPuffleQuestScene } from "./closeups/rainbowpufflequest/rainbowpufflequest.js";
import { RainbowAdoptionScene } from "./closeups/rainbowadoption/rainbowadoption.js";
import { GoldAdoptionScene } from "./closeups/goldadoption/goldAdoption.js";
import { WildPuffleChooserScene } from "./closeups/wildpuffles/wildPuffleChooser.js";
import { WildAdoptionScene } from "./closeups/wildpuffles/wildAdoption.js";
import { WildCarePromptScene } from "./closeups/wildcareprompt/wildcareprompt.js";
import { TrickPromptScene } from "./closeups/trickprompt/trickprompt.js";
import { GiveTourScene } from "../../../shared/game/scenes/closeups/givetour/givetour.js";
import { AwardScene } from "./closeups/awards/awards.js";
import { TourGuideScene } from "./closeups/tourguide/tourguide.js";
import { PenguinArtScene } from "./closeups/penguinart/penguinArt.js";
import { MancalaHelpScene } from "./closeups/mancalahelp/mancalahelp.js";
import { CaveMineDigPosterScene } from "./closeups/caveminedigposter/caveminedigposter.js";
import { GoldJackhammerPromptScene } from "./closeups/goldjackhammerprompt/goldjackhammerprompt.js";
import { EpfHandbookScene } from "./closeups/epfhandbook/epfhandbook.js";
import { CoveCatalogScene } from "./catalogs/cove/covecatalog.js";
import { PirateCatalogScene } from "./catalogs/pirate/piratecatalog.js";
import { FurnitureCatalogScene } from "./catalogs/furniture/furniturecatalog.js";
import { IglooCatalogScene } from "./catalogs/igloo/igloocatalog.js";
import { SkiHillCatalogScene } from "./catalogs/skihill/skihillcatalog.js";
import { SkiLodgeCatalogScene } from "./catalogs/skilodge/skilodgecatalog.js";
import { DocksCatalogScene } from "./catalogs/docks/dockscatalog.js";
import { LighthouseCatalogScene } from "./catalogs/lighthouse/lighthousecatalog.js";
import { SkateParkCatalogScene } from "./catalogs/skatepark/skateparkcatalog.js";
import { GiftShopCatalogScene } from "./catalogs/giftshop/giftshopcatalog.js";
import { NinjaCatalogScene } from "./catalogs/ninja/ninjacatalog.js";
import { CostumeCatalogScene } from "./catalogs/costume/costumecatalog.js";
import { PetShopCatalogScene } from "./catalogs/petshop/petshopcatalog.js";
import { AdoptCatalogScene } from "./catalogs/adopt/adoptcatalog.js";
import { EpfCatalogScene } from "./catalogs/epf/epfcatalog.js";
import { TreasureBookScene } from "./catalogs/treasurebook/treasurebook.js";
import { BookRoomScene } from "./world/rooms/bookroom/bookroom.js";
import { LoungeScene } from "./world/rooms/lounge/lounge.js";
import { IceRinkScene } from "./world/rooms/icerink/icerink.js";
import { CaveMineScene } from "./world/rooms/cavemine/cavemine.js";
import { PetShopScene } from "./world/rooms/petshop/petshop.js";
import { PizzaParlorScene } from "./world/rooms/pizzaparlor/pizzaparlor.js";
import { BoxDimensionScene } from "./world/rooms/boxdimension/boxdimension.js";
import { SkiLodgeScene } from "./world/rooms/skilodge/skilodge.js";
import { AtticScene } from "./world/rooms/attic/attic.js";
import { DojoCourtYardScene } from "./world/rooms/dojocourtyard/dojocourtyard.js";
import { PirateShipScene } from "./world/rooms/pirateship/pirateship.js";
import { ShipHoldScene } from "./world/rooms/shiphold/shiphold.js";
import { ShipNestScene } from "./world/rooms/shipnest/shipnest.js";
import { HiddenLakeScene } from "./world/rooms/hiddenlake/hiddenlake.js";
import { MineScene } from "./world/rooms/mine/mine.js";
import { PuffleParkScene } from "./world/rooms/pufflepark/pufflepark.js";
import { PuffleHotelLobby } from "./world/rooms/pufflehotellobby/pufflehotellobby.js";
import { PuffleHotelSpa } from "./world/rooms/pufflehotelspa/pufflehotelspa.js";
import { PuffleHotelRoof } from "./world/rooms/pufflehotelroof/pufflehotelroof.js";
import { BerryMallScene } from "./world/rooms/berrymall/berrymall.js";
import { SkateParkScene } from "./world/rooms/skatepark/skatepark.js";
import { SchoolScene } from "./world/rooms/school/school.js";
import { AgentLobbyScene } from "./world/rooms/agentlobby/agentlobby.js";
import { CaveScene } from "./world/rooms/cave/cave.js";
import { EverydayPhoningFacilityScene } from "./world/rooms/everydayphoningfacility/everydayphoningfacility.js";
import { CloudForestScene } from "./world/rooms/cloudforest/cloudforest.js";
import { ShipQuartersScene } from "./world/rooms/shipquarters/shipquarters.js";
import { StadiumScene } from "./world/rooms/stadium/stadium.js";
import { UnderwaterScene } from "./world/rooms/underwater/underwater.js";
import { IglooScene } from "./world/rooms/igloo/igloo.js";
import { BackyardScene } from "./world/rooms/backyard/backyard.js";
import { SledRacingScene } from "./games/sledracing/sledracing.js";
import { CardJitsuScene } from "./games/cardjitsu/cardjitsu.js";
import { SenseiScene } from "./games/cardjitsu/sensei.js";
import { CardJitsuFireScene } from "./games/cardjitsufire/cardjitsufire.js";
import { FireSenseiScene } from "./games/cardjitsufire/fireSensei.js";
import { CardJitsuWaterScene } from "./games/cardjitsuwater/cardjitsuwater.js";
import { WaterSenseiScene } from "./games/cardjitsuwater/waterSensei.js";
import { CardJitsuSnowScene } from "./games/cardjitsusnow/cardjitsusnow.js";
import { FindFourScene } from "./games/findfour/findfour.js";
import { MancalaScene } from "./games/mancala/mancala.js";
import { TreasureHuntScene } from "./games/treasurehunt/treasurehunt.js";
import { InterfaceWaddleScene } from "./interfaces/waddle/waddle.js";
import { InterfaceCardWaddleScene } from "./interfaces/cardwaddle/cardWaddle.js";
import { EndGameScene } from "./interfaces/endgame/endGame.js";

import { MembershipScene } from "../../../shared/game/membership/membershipScene.js";
import { ReportScene } from "../../../shared/game/scenes/interfaces/report/report.js";
import { ManageAccountScene } from "../../../shared/game/scenes/interfaces/account/manageAccount.js";
import { NewsFormScene } from "../../../shared/game/scenes/interfaces/newspaper/newsForm.js";

export const classScenes = {
    "endgamescene": EndGameScene,
    "gamepromptscene": GamePromptScene,
    "buyitempromptscene": BuyItemPromptScene,
    "pufflewalkpromptscene": PuffleWalkPromptScene,
    "powercardspromptscene": PowerCardsPromptScene,
    "beancountersscene": BeanCountersScene,
    "thinicescene": ThinIceScene,
    "astrobarrierscene": AstroBarrierScene,
    "cartsurferscene": CartSurferScene,
    "pufflescapescene": PuffleScapeScene,
    "pufflelaunchscene": PuffleLaunchScene,
    "icefishingscene": IceFishingScene,
    "hydrohopperscene": HydroHopperScene,
    "puffleroundupscene": PuffleRoundupScene,
    "sledracingscene": SledRacingScene,
    "cardjitsuscene": CardJitsuScene,
    "senseiscene": SenseiScene,
    "cardjitsufirescene": CardJitsuFireScene,
    "firesenseiscene": FireSenseiScene,
    "cardjitsuwaterscene": CardJitsuWaterScene,
    "watersenseiscene": WaterSenseiScene,
    "cardjitsusnowscene": CardJitsuSnowScene,
    "findfourscene": FindFourScene,
    "mancalascene": MancalaScene,
    "treasurehuntscene": TreasureHuntScene,
    "interfacewaddlescene": InterfaceWaddleScene,
    "interfacecardwaddlescene": InterfaceCardWaddleScene,
    "dancecontestscene": DanceContestScene,
    "soundstudioscene": SoundStudioScene,
    "tracklistscene": TrackListScene,
    "interfacedancemusicscene": InterfaceDanceMusicScene,
    "catchinwavesscene": CatchinWavesScene,
    "pufflerescuescene": PuffleRescueScene,
    "jetpackadventurescene": JetPackAdventureScene,
    "pizzatronscene": PizzatronScene,
    "smoothiesmashscene": SmoothieSmashScene,
    "bitsandboltsscene": BitsAndBoltsScene,
    "systemdefenderscene": SystemDefenderScene,
    "spydrillsscene": SpyDrillsScene,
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
    "mypufflescene": MyPuffleScene,
    "burntoutbulbsscene": BurntOutBulbsScene,
    "limegreendojocleanscene": LimeGreenDojoCleanScene,
    "aquagrabberscene": AquaGrabberScene,
    "preloadassetsscene": PreloadAssetsScene,
    "loadingscene": LoadingScene,
    "loadingpopupscene": LoadingPopupScene,
    "startscene": StartScene,
    "registerscene": RegisterScene,
    "registerconfirmationscene": RegisterConfirmationScene,
    "loginscene": LoginScene,
    "loginshareddevicepromptscene": SharedDevicePromptScene,
    "loginsavepasswordpromptscene": LoginSavePasswordPromptScene,
    "errorscene": ErrorScene,
    "activationscene": ActivationScene,
    "renamescene": RenameScene,
    "banpromptscene": BanPromptScene,
    "banrulesscene": BanRulesScene,
    "serverselectionscene": ServerSelectionScene,
    "unlockitemsscene": UnlockItemsScene,
    "unlockitemsentercodescene": UnlockItemsEnterCodeScene,
    "unlockitemschoosebookscene": UnlockItemsChooseBookScene,
    "unlockitemsbookquestionscene": UnlockItemsBookQuestionScene,
    "unlockitemstreasurebookscene": UnlockItemsTreasureBookScene,
    "goldencodescene": GoldenCodeScene,
    "unlockitemsearnedscene": UnlockItemsEarnedScene,
    "townscene": TownScene,
    "interfacescene": InterfaceScene,
    "mapscene": MapScene,
    "danceclubscene": DanceclubScene,
    "coffeeshopscene": CoffeeShopScene,
    "clothesshopscene": GiftshopScene,
    "snowfortsscene": SnowFortsScene,
    "plazascene": PlazaScene,
    "docksscene": DocksScene,
    "beachscene": BeachScene,
    "lighthousescene": LighthouseScene,
    "beaconscene": BeaconScene,
    "skivillagescene": SkiVillageScene,
    "skihillscene": SkihillScene,
    "mineshackscene": MineShackScene,
    "icebergscene": IcebergScene,
    "forestscene": ForestScene,
    "covescene": CoveScene,
    "boilerroomscene": BoilerRoomScene,
    "pufflewildscene": PuffleWildScene,
    "dojoscene": DojoScene,
    "firedojoscene": FireDojoScene,
    "waterdojoscene": WaterDojoScene,
    "underwaterscene": UnderwaterScene,
    "iglooscene": IglooScene,
    "backyardscene": BackyardScene,
    "interfacedancescene": InterfaceDanceScene,
    "interfaceemojiscene": InterfaceEmojiScene,
    "interfacequickchatscene": InterfaceQuickChatScene,
    "interfacemoderatorscene": InterfaceModeratorScene,
    "interfacesettingsscene": InterfaceSettingsScene,
    "interfaceignorelistscene": InterfaceIgnoreListScene,
    "interfaceninjaprogressscene": InterfaceNinjaProgressScene,
    "interfacevideoplayerscene": InterfaceVideoPlayerScene,
    "interfaceplayercardscene": InterfacePlayerCardScene,
    "interfacefriendsscene": InterfaceFriendsScene,
    "interfacestampbookscene": InterfaceStampBookScene,
    "interfacestampearnedscene": InterfaceStampEarnedScene,
    "interfacemailscene": InterfaceMailScene,
    "interfacepostcardsscene": InterfacePostcardsScene,
    "interfacechatlogscene": InterfaceChatLogScene,
    "interfacenewspaperscene": InterfaceNewspaperScene,
    "libraryscene": LibraryScene,
    "bookscene": BookScene,
    "pufflehandbookscene": PuffleHandbookScene,
    "treasuretipsscene": TreasureTipsScene,
    "pufflemenuscene": PuffleMenuScene,
    "goldberrymachinescene": GoldBerryMachineScene,
    "goldquestscene": GoldQuestScene,
    "interfaceintroguidescene": InterfaceIntroGuideScene,
    "interfacequestlogscene": InterfaceQuestLogScene,
    "interfacenuggethudscene": InterfaceNuggetHudScene,
    "newsarchivescene": NewsArchiveScene,
    "iglooeditorscene": IglooEditorScene,
    "interfaceigloomapscene": InterfaceIglooMapScene,
    "interfacebackyardinfoscene": InterfaceBackyardInfoScene,
    "interfacepuffleradialscene": InterfacePuffleRadialScene,
    "adoptdialogscene": AdoptDialogScene,
    "adoptcongratsscene": AdoptCongratsScene,
    "interfacefirstdigscene": InterfaceFirstDigScene,
    "interfacetreasurenoticescene": InterfaceTreasureNoticeScene,
    "interfacepufflecarescene": InterfacePuffleCareScene,
    "interfacesafetyquizscene": InterfaceSafetyQuizScene,
    "interfaceepfrecruitscene": InterfaceEpfRecruitScene,
    "interfaceepfphonescene": InterfaceEpfPhoneScene,
    "interfacepsamissionsscene": InterfacePsaMissionsScene,
    "binocularsscene": BinocularsScene,
    "telescopescene": TelescopeScene,
    "rockhoppernotescene": RockhopperNoteScene,
    "underwaternotescene": UnderwaterNoteScene,
    "treasurehunthelpscene": TreasureHuntHelpScene,
    "corkboardscene": CorkboardScene,
    "waterlegendscene": WaterLegendScene,
    "waterinstructionsscene": WaterInstructionsScene,
    "firelegendscene": FireLegendScene,
    "fireinstructionsscene": FireInstructionsScene,
    "ninjabeltsscene": NinjaBeltsScene,
    "dojoinstructionsscene": DojoInstructionsScene,
    "hotelelevatorscene": HotelElevatorScene,
    "rainbowcannonpromptscene": RainbowCannonPromptScene,
    "rainbowpufflequestscene": RainbowPuffleQuestScene,
    "rainbowadoptionscene": RainbowAdoptionScene,
    "goldadoptionscene": GoldAdoptionScene,
    "wildpufflechooserscene": WildPuffleChooserScene,
    "wildadoptionscene": WildAdoptionScene,
    "wildcarepromptscene": WildCarePromptScene,
    "trickpromptscene": TrickPromptScene,
    "tourguidescene": TourGuideScene,
    "givetourscene": GiveTourScene,
    "awardscene": AwardScene,
    "penguinartscene": PenguinArtScene,
    "mancalahelpscene": MancalaHelpScene,
    "caveminedigposterscene": CaveMineDigPosterScene,
    "goldjackhammerpromptscene": GoldJackhammerPromptScene,
    "epfhandbookscene": EpfHandbookScene,
    "covecatalogscene": CoveCatalogScene,
    "piratecatalogscene": PirateCatalogScene,
    "furniturecatalogscene": FurnitureCatalogScene,
    "igloocatalogscene": IglooCatalogScene,
    "skihillcatalogscene": SkiHillCatalogScene,
    "skilodgecatalogscene": SkiLodgeCatalogScene,
    "dockscatalogscene": DocksCatalogScene,
    "lighthousecatalogscene": LighthouseCatalogScene,
    "skateparkcatalogscene": SkateParkCatalogScene,
    "giftshopcatalogscene": GiftShopCatalogScene,
    "ninjacatalogscene": NinjaCatalogScene,
    "costumecatalogscene": CostumeCatalogScene,
    "petshopcatalogscene": PetShopCatalogScene,
    "adoptcatalogscene": AdoptCatalogScene,
    "epfcatalogscene": EpfCatalogScene,
    "treasurebookscene": TreasureBookScene,
    "bookroomscene": BookRoomScene,
    "loungescene": LoungeScene,
    "icerinkscene": IceRinkScene,
    "caveminescene": CaveMineScene,
    "petshopscene": PetShopScene,
    "pizzaparlorscene": PizzaParlorScene,
    "boxdimensionscene": BoxDimensionScene,
    "skilodgescene": SkiLodgeScene,
    "atticscene": AtticScene,
    "dojocourtyardscene": DojoCourtYardScene,
    "snowdojoscene": SnowDojoScene,
    "pirateshipscene": PirateShipScene,
    "shipholdscene": ShipHoldScene,
    "shipnestscene": ShipNestScene,
    "hiddenlakescene": HiddenLakeScene,
    "minescene": MineScene,
    "puffleparkscene": PuffleParkScene,
    "pufflehotellobbyscene": PuffleHotelLobby,
    "pufflehotelspascene": PuffleHotelSpa,
    "pufflehotelroofscene": PuffleHotelRoof,
    "berrymallscene": BerryMallScene,
    "skateparkscene": SkateParkScene,
    "schoolscene": SchoolScene,
    "agentlobbyscene": AgentLobbyScene,
    "cavescene": CaveScene,
    "everydayphoningfacilityscene": EverydayPhoningFacilityScene,
    "cloudforestscene": CloudForestScene,
    "shipquartersscene": ShipQuartersScene,
    "stadiumscene": StadiumScene,
    "membershipscene": MembershipScene,
    "reportscene": ReportScene,
    "manageaccountscene": ManageAccountScene,
    "newsformscene": NewsFormScene,
};