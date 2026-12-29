import { BallGame } from './ballGame.js';
import { IceSkating } from './iceSkating.js';

export class HockeyGame extends BallGame {
    constructor(scene, rink, sendPuckMove) {
        super(scene, rink, sendPuckMove);
        scene.movementManager.skating = new IceSkating(rink.corners);
    }
}
