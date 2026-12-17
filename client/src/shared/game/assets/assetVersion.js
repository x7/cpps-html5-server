import Phaser from "phaser";

const loader = Phaser.Loader.LoaderPlugin.prototype;
const addFile = loader.addFile;

// the version in the address lets browsers keep a file until it changes
loader.addFile = function(files) {
    for(const file of [files].flat()) {
        if(ASSET_VERSION !== "" && /^\/?(shared\/)?assets\/[^?]*$/.test(file.url)) {
            file.url += `?v=${ASSET_VERSION}`;
        }
    }

    addFile.call(this, files);
};
