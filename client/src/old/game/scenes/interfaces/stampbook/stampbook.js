import { StampBookScene } from "../../../../../shared/game/scenes/stampbook/stampbook.js";
import { loadStampBook, sendSetStampbookCoverPacket } from "../../../../network/packets/penguin/stampPacket.js";
import { displayError } from "../../error/errorHelper.js";
import { MAX_STAMPBOOK_COVER_ITEMS } from "../../error/errorTypes.js";
import { SCENE_INTERFACE_STAMP_BOOK } from "../../sceneNames.js";
import stampsData from "../../../gamedata/interfaces/stamps.json";

const LOOK = {
    stamps: stampsData,
    fonts: ["cpBurbankSmall", "cpBurbankSmallBold", "cpBurbankBgWdBold", "cpPumpkinJF", "cpBurbankBigRegBlack"],
    styles: {
        name: { fontFamily: "cpBurbankBigRegBlack", fontSize: "112px" },
        stamps: { fontFamily: "cpBurbankSmallBold", fontSize: "30px" },
        list: { fontFamily: "cpBurbankSmallBold", fontSize: "26px" }
    },
    title: { fontFamily: "cpPumpkinJF", fontSize: "60px" },
    stampsTitle: { y: 86.9, fontSize: "60px" },
    pinsTitleSize: "60px",
    descTitleSize: "26px",
    descTextSize: "22px",
    curlFont: "Arial",
    listLabelY: 14.3,
    pageNumberX: 1199.8,
    legendX: 1019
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
