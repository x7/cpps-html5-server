const CARET_TICKS = 12;

// types into a text field of a movie

export class NameInput {
    constructor(field, maxLength, onChange = () => {}) {
        this.field = field;
        this.maxLength = maxLength;
        this.onChange = onChange;
        this.name = "";
        this.ticks = 0;
        this.show();
    }

    typeKey(event) {
        if(event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }

        const typed = this.getTypedName(event.key);
        if(typed === this.name) {
            return;
        }

        event.preventDefault();
        this.name = typed;
        this.show();
        this.onChange(typed);
    }

    getTypedName(key) {
        if(key === "Backspace") {
            return this.name.slice(0, -1);
        }

        return key.length === 1 && this.name.length < this.maxLength ? this.name + key : this.name;
    }

    show() {
        const caret = Math.floor(this.ticks / CARET_TICKS) % 2 === 0 ? "|" : "";
        this.field.setText(this.name + caret);
    }

    update() {
        this.ticks++;
        if(this.ticks % CARET_TICKS === 0) {
            this.show();
        }
    }
}
