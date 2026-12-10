import { closeMenu } from '../interfaceHelper.js';
import { sendUpdateIglooMusicPacket } from '../../../../network/packets/world/iglooPacket.js';
import { SCENE_INTERFACE_IGLOO_MUSIC } from '../../sceneNames.js';

export function selectIglooMusic(scene, musicId) {
    sendUpdateIglooMusicPacket(musicId);
    closeMenu(scene, SCENE_INTERFACE_IGLOO_MUSIC);
}
