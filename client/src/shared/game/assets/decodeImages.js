import Phaser from "phaser";

const File = Phaser.Loader.File;

Phaser.Loader.FileTypes.ImageFile.prototype.onProcess = function() {
    this.state = Phaser.Loader.FILE_PROCESSING;
    this.data = new Image();
    this.data.crossOrigin = this.crossOrigin;

    File.createObjectURL(this.data, this.xhrLoader.response, "image/png");

    this.data.decode().then(() => {
        File.revokeObjectURL(this.data);
        this.onProcessComplete();
    }).catch(() => {
        File.revokeObjectURL(this.data);
        if(this.data.naturalWidth > 0) {
            this.onProcessComplete();
            return;
        }

        this.onProcessError();
    });
};
