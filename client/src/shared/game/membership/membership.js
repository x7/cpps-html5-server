export const SCENE_MEMBERSHIP = "MembershipScene";

let memberCheck = () => true;

export function setMemberCheck(check) {
    memberCheck = check;
}

export function isMember() {
    return memberCheck();
}

export function showMembersOnly(scene, popup) {
    scene.game.registry.get("sceneManager").launch(SCENE_MEMBERSHIP, { popup: popup });
}

export function checkMember(scene, popup) {
    if(isMember()) {
        return true;
    }

    showMembersOnly(scene, popup);

    return false;
}
