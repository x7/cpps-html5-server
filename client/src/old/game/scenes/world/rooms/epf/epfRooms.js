import { EpfRoomScene } from './epfRoomScene.js';
import { SCENE_ROOM_EPF_COMMAND_ROOM, SCENE_ROOM_EPF_RECRUITMENT, SCENE_ROOM_EPF_VR_ROOM, SCENE_ROOM_EVERYDAY_PHONING_FACILITY } from '../../../sceneNames.js';

export class EverydayPhoningFacilityScene extends EpfRoomScene {
	constructor() {
		super(SCENE_ROOM_EVERYDAY_PHONING_FACILITY, "Everyday Phoning Facility");
		this.setRoom("agentlobbymulti", "epf_lobby_music");
	}

	createContent() {
		super.createContent(300, 610);
	}
}

export class EpfRecruitmentScene extends EpfRoomScene {
	constructor() {
		super(SCENE_ROOM_EPF_RECRUITMENT, "Everyday Phoning Facility");
		this.setRoom("agentlobbysolo", "epf_lobby_music");
	}

	createContent() {
		super.createContent(760, 680);
	}
}

export class EpfCommandRoomScene extends EpfRoomScene {
	constructor() {
		super(SCENE_ROOM_EPF_COMMAND_ROOM, "EPF Command Room");
		this.setRoom("agentcom", "epf_command_music");
	}

	createContent() {
		super.createContent(1130, 300);
	}
}

export class EpfVrRoomScene extends EpfRoomScene {
	constructor() {
		super(SCENE_ROOM_EPF_VR_ROOM, "EPF VR Room");
		this.setRoom("agentvr", "epf_command_music");
	}

	createContent() {
		super.createContent(770, 670);
	}
}
