import { Mission9Room } from "../mission9Room.js";

const FILM_LENGTH = 733;

export class BinocsRoom extends Mission9Room {
    create() {
        this.width = 760;
        this.still = true;

        // binocsBackground
        this.add.image(-818, -154, "binocsBackground");

        // campFilm
        const campFilm = this.add.sprite(-209, -155, "campFilm/0001");
        const campFilmPart2 = this.add.sprite(-209, -155, "campFilmPart2/0001");

        // campFilmPart3
        const campFilmPart3 = this.add.sprite(-209, -155, "campFilmPart3/0001");

        // campFilmPart4
        const campFilmPart4 = this.add.sprite(-209, -155, "campFilmPart4/0001");

        // lensFrame
        this.add.image(-5, -4, "lensFrame");

        // digitFrame
        this.add.image(1105, 99, "digitFrame");

        // digit1
        this.addLoop(1144, 115, "digit1", 38);

        // digit2
        this.addLoop(1197, 115, "digit2", 38);

        // digit3
        this.addLoop(1117, 115, "digit3", 38);

        // digit4
        this.addLoop(1171, 115, "digit4", 38);

        // zoomBar
        this.add.image(134, 233, "zoomBar");

        // zoomLevel
        this.addLoop(144, 301, "zoomLevel", 101);

        // focusBar
        this.add.image(160, 715, "focusBar");

        // focusMarker
        this.addLoop(219, 716, "focusMarker", 120);

        // lightRing1
        this.add.image(322, 103, "lightRing1");

        // light1
        this.addLoop(328, 109, "light1", 60);

        // lightRing2
        this.add.image(382, 103, "lightRing2");

        // light2
        this.addLoop(388, 109, "light2", 60);

        // lightRing3
        this.add.image(262, 103, "lightRing3");

        // light3
        this.addLoop(268, 109, "light3", 60);

        // targetMarks
        this.add.image(327, 170, "targetMarks");

        // Creating animations starts here
        this.createSequence("campFilm", 1, FILM_LENGTH);
        // Creating animations ends here

        this.followFrames(campFilm, campFilmPart2, campFilmPart3, campFilmPart4);
        this.onFrame(campFilm, FILM_LENGTH, () => {
            this.game.ringPhone("GPhone", 2);
            this.game.goToRoom("behindlodge", -740);
        });

        this.play(campFilm, 1);
    }
}
