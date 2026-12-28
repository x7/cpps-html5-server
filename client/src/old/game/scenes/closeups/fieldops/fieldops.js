import { MovieScene } from '../../../../../shared/game/scenes/games/movie/movieScene.js';
import { sendFieldOpAcceptPacket } from '../../../../network/packets/world/epfPacket.js';
import { ClientPenguin } from '../../../penguin/clientPenguin.js';
import { SCENE_CLOSEUP_FIELD_OPS } from '../../sceneNames.js';

export class FieldOpsScene extends MovieScene {
    constructor() {
        super(SCENE_CLOSEUP_FIELD_OPS);
    }

    init(data) {
        super.init(data);
        this.setMovie({
            assetKey: "fieldops_",
            assetPath: "assets/interfaces/fieldops"
        });
    }

    createContent() {
        // fieldOpsBlocker
        const fieldOpsBlocker = this.add.zone(0, 0, 1520, 960);
        fieldOpsBlocker.setOrigin(0, 0);
        fieldOpsBlocker.setInteractive();

        super.createContent();
    }

    createExtras() {
        const fieldOp = ClientPenguin.getClient().getFieldOp();
        const shell = {
            getMyPlayerObject: () => ({ fieldOpStatus: fieldOp.status }),
            getFieldOp: () => ({ description: fieldOp.orders }),
            getEPFService: () => ({
                fieldOpStatusReceived: { add: () => {} },
                setFieldOpStatus: () => sendFieldOpAcceptPacket()
            })
        };

        return {
            getCurrentInterface: () => ({ closeContent: () => this.closeGame() }),
            getCurrentShell: () => shell
        };
    }
}
