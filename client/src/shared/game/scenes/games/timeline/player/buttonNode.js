import { newContainer, TimelineNode } from "./timelineNode.js";

const STATES = ["up", "over", "down", "hit"];

export class ButtonNode extends TimelineNode {
    constructor(scene, parent, key, createNode) {
        super(scene, parent);
        this.key = key;
        this.state = "up";
        this.useHandCursor = true;
        this.named = {};
        this.vars = {};
        this.states = {};
        for(const state of STATES) {
            const container = newContainer(scene);
            const nodes = this.data.buttons[key][state].map((entry) => createNode(scene, this, entry));
            container.add(nodes.map((node) => node.holder));
            container.setVisible(state === "up" || state === "hit");
            this.inner.add(container);
            this.states[state] = { container: container, nodes: nodes };
        }

        this.states.hit.container.setAlpha(0);
    }

    get childNodes() {
        return STATES.flatMap((state) => this.states[state]?.nodes ?? []);
    }

    get hitNodes() {
        return this.states.hit.nodes;
    }

    setState(state) {
        this.state = state;
        for(const name of ["up", "over", "down"]) {
            this.states[name].container.setVisible(name === state);
        }
    }
}
