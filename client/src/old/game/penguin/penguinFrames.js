const POSES = ["down", "bottom_left", "left", "top_left", "up", "top_right", "right", "bottom_right"];
const DEGREES_PER_POSE = 360 / POSES.length;

const FIRST_STANDING_FRAME = 1;
const FIRST_SITTING_FRAME = 17;
const FIRST_THROW_FRAME = 27;
const THROW_DIRECTIONS = 4;

export function isPose(name) {
    return POSES.includes(name);
}

export function getPoseAtAngle(angle) {
    return POSES[Math.round(angle / DEGREES_PER_POSE) % POSES.length];
}

export function getStandingFrame(pose) {
    return FIRST_STANDING_FRAME + POSES.indexOf(pose);
}

export function getSittingFrame(pose) {
    return FIRST_SITTING_FRAME + POSES.indexOf(pose);
}

export function getThrowFrame(angle) {
    const direction = Math.floor(angle / 90) % THROW_DIRECTIONS;

    return FIRST_THROW_FRAME + direction;
}

export function isThrowFrame(frame) {
    return frame >= FIRST_THROW_FRAME && frame < FIRST_THROW_FRAME + THROW_DIRECTIONS;
}
