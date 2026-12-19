import { StampBookScene } from "../../../../../shared/game/scenes/stampbook/stampbook.js";
import { loadStampBook, sendSetStampbookCoverPacket } from "../../../../network/packets/penguin/stampPacket.js";
import { displayError } from "../../error/errorHelper.js";
import { MAX_STAMPBOOK_COVER_ITEMS } from "../../error/errorTypes.js";
import { SCENE_INTERFACE_STAMP_BOOK } from "../../sceneNames.js";
import stampsData from "../../../gamedata/interfaces/stamps.json";

const LOOK = {
    stamps: stampsData,
    fonts: ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold"],
    styles: {
        name: { fontFamily: "cpBurbankSmallBold", fontSize: "108px" },
        stamps: { fontFamily: "cpBurbankSmallBold", fontSize: "28px" },
        list: { fontFamily: "cpBurbankSmallBold", fontSize: "24px" }
    },
    title: { fontFamily: "cpBurbankSmallBold", fontSize: "60px" },
    stampsTitle: { y: 102.9, fontSize: "50px" },
    pinsTitleSize: "56px",
    descTitleSize: "24px",
    descTextSize: "20px",
    curlFont: "cpBurbankSmall",
    listLabelY: 15.3,
    pageNumberX: 1197.4,
    legendX: 1000
};

export class InterfaceStampBookScene extends StampBookScene {
    constructor() {
        super(SCENE_INTERFACE_STAMP_BOOK, LOOK);
    }

    loadStamps() {
        loadStampBook(this);
    }

    saveCover(cover) {
        sendSetStampbookCoverPacket(cover);
    }

    showCoverLimit(max) {
        displayError({ key: MAX_STAMPBOOK_COVER_ITEMS, replacements: { "%number%": `${max}` } });
    }
}
