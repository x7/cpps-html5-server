import { SCENE_INTERFACE_VIDEO_PLAYER } from "../../sceneNames";

export function playSnowFilm(sceneManager, film, onClose = null) {
    sceneManager.launch(SCENE_INTERFACE_VIDEO_PLAYER, { video: `cjsnowcinematic0${film}`, onClose: onClose });
}

export function createFilm(scene, name) {
    const { width, height } = scene.scale;
    const film = scene.add.video(width / 2, height / 2, name);
    film.setMute(scene.sound.mute);
    film.on("created", (video, videoWidth, videoHeight) => {
        film.setScale(Math.min(width / videoWidth, height / videoHeight));
    });

    for(const event of ["complete", "error", "unsupported"]) {
        film.once(event, () => scene.close());
    }

    film.play();
}
