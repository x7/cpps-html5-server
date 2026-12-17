import Phaser from "phaser";

const File = Phaser.Loader.File;
const textureWrapper = Phaser.Renderer.WebGL.Wrappers.WebGLTextureWrapper.prototype;
const uploadTexture = textureWrapper._processTexture;
const decodedImages = new WeakMap();

Phaser.Loader.FileTypes.ImageFile.prototype.onProcess = function() {
    this.state = Phaser.Loader.FILE_PROCESSING;
    this.data = new Image();
    this.data.crossOrigin = this.crossOrigin;

    this.data.onload = async () => {
        File.revokeObjectURL(this.data);
        await decodeImage(this.data, this.xhrLoader.response);
        this.onProcessComplete();
    };

    this.data.onerror = () => {
        File.revokeObjectURL(this.data);
        this.onProcessError();
    };

    File.createObjectURL(this.data, this.xhrLoader.response, "image/png");
};

async function decodeImage(image, blob) {
    const decoded = await createImageBitmap(blob, { imageOrientation: "flipY", premultiplyAlpha: "premultiply" }).catch(() => null);
    if(decoded != null) {
        decodedImages.set(image, decoded);
    }
}

// sending the decoded copy to the graphics card doesn't freeze the game, the image itself would be decoded again
textureWrapper._processTexture = function() {
    const image = this.pixels;
    const decoded = decodedImages.get(image);
    if(decoded == null || !this.flipY || !this.pma) {
        uploadTexture.call(this);
        return;
    }

    this.pixels = decoded;
    uploadTexture.call(this);
    this.pixels = image;
    decodedImages.delete(image);
    decoded.close();
};
