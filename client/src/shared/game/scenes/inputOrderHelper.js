export function useDisplayInputOrder(scene) {
    scene.input.sortGameObjects = (gameObjects) => {
        if(gameObjects.length < 2) {
            return gameObjects;
        }

        const paths = new Map(gameObjects.map((gameObject) => [gameObject, getDisplayPath(gameObject)]));

        return gameObjects.sort((first, second) => comparePaths(paths.get(second), paths.get(first)));
    };
}

function getDisplayPath(gameObject) {
    const path = [];
    let child = gameObject;
    while(child.parentContainer != null) {
        path.unshift(child.parentContainer.getIndex(child));
        child = child.parentContainer;
    }

    path.unshift(child.scene.children.getIndex(child));

    return path;
}

function comparePaths(first, second) {
    const len = Math.min(first.length, second.length);
    for(let idx = 0; idx < len; idx++) {
        if(first[idx] !== second[idx]) {
            return first[idx] - second[idx];
        }
    }

    return first.length - second.length;
}
