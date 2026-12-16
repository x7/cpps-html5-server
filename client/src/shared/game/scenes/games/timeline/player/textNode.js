import { TimelineNode } from "./timelineNode.js";

const ORIGINS = { left: 0, center: 0.5, right: 1, justify: 0 };

function getLineHeight(definition) {
    return (definition.ascent + definition.descent) * definition.size;
}

function createStyle(definition, width, wrapText) {
    const style = {
        fontFamily: definition.font,
        fontSize: `${definition.size}px`,
        color: definition.color ?? "#000000",
        align: definition.align,
        lineSpacing: definition.leading,
        resolution: 2
    };
    if(definition.ascent != null) {
        style.metrics = { ascent: definition.ascent * definition.size, descent: definition.descent * definition.size, fontSize: getLineHeight(definition) };
    }

    if(definition.wordWrap) {
        style.wordWrap = wrapText == null ? { width: width, useAdvancedWrap: true } : { callback: (text) => wrapText(text, definition, width) };
    }

    return style;
}

function createLabel(scene, definition) {
    const { wrapText, textGlow = true } = scene.timeline;
    const [left, top, right] = definition.bounds;
    const width = right - left - 4 - definition.leftMargin - definition.rightMargin;
    const origin = ORIGINS[definition.align];
    const label = scene.make.text({
        x: left + 2 + definition.leftMargin + width * origin,
        y: top + 2,
        text: "",
        style: createStyle(definition, width, wrapText),
        add: false
    });
    label.setOrigin(origin, 0);
    if(definition.glow != null && textGlow) {
        label.setStroke(definition.glow.color, Math.min(6, definition.glow.blur));
        label.setShadow(0, 0, definition.glow.color, definition.glow.blur, true, true);
    }

    return label;
}

export class TextNode extends TimelineNode {
    constructor(scene, parent, reference) {
        super(scene, parent);
        this.definition = this.data.texts.dynamic[reference];
        this.label = createLabel(scene, this.definition);
        this.inner.add(this.label);
        this.text = this.definition.text;
    }

    get text() {
        return this.value;
    }

    set text(value) {
        this.value = String(value ?? "").replace(/\r\n?/g, "\n");
        this.label.setColor(this.definition.color ?? "#000000");
        this.label.setText(this.value);
    }

    setTextColor(color) {
        this.label.setColor("#" + color.toString(16).padStart(6, "0"));
    }

    get textHeight() {
        if(this.value === "") {
            return 0;
        }

        const lineCount = this.label.getWrappedText(this.value).length;

        return lineCount * getLineHeight(this.definition) + (lineCount - 1) * this.definition.leading;
    }

    getLocalBounds() {
        const [left, top, right, bottom] = this.definition.bounds;

        return { left: left, top: top, right: right, bottom: bottom };
    }

    refreshVariable() {
        if(!this.definition.variable) {
            return;
        }

        const path = this.definition.variable.split(".");
        const name = path.pop();
        const clip = path.length === 0 ? this.parent : this.parent.find(path.join("."));
        const value = clip?.vars[name];
        if(value !== undefined && String(value) !== this.value) {
            this.text = value;
        }
    }
}
