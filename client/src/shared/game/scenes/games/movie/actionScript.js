import { findNamedChild, hasFrame, hitTest, hitTestPoint, random } from "./moviePlayer.js";

const BREAK = { type: "break" };
const CONTINUE = { type: "continue" };
const CLIP_EVENTS = ["onEnterFrame", "onRelease", "onPress", "onRollOver", "onRollOut"];

const OPERATORS = {
    "+": (left, right) => left + right,
    "-": (left, right) => left - right,
    "*": (left, right) => left * right,
    "/": (left, right) => left / right,
    "%": (left, right) => left % right,
    "<": (left, right) => left < right,
    ">": (left, right) => left > right,
    "<=": (left, right) => left <= right,
    ">=": (left, right) => left >= right,
    "==": (left, right) => left == right,
    "!=": (left, right) => left != right,
    "===": (left, right) => left === right,
    "!==": (left, right) => left !== right,
    "|": (left, right) => left | right,
    "&": (left, right) => left & right,
    "^": (left, right) => left ^ right,
    "<<": (left, right) => left << right,
    ">>": (left, right) => left >> right,
    ">>>": (left, right) => left >>> right
};

const UNARY = {
    "!": (value) => !value,
    "-": (value) => -value,
    "+": (value) => Number(value),
    "~": (value) => ~value
};

const GETTERS = {
    _x: (clip) => clip.x,
    _y: (clip) => clip.y,
    _xscale: (clip) => clip.scaleX * 100,
    _yscale: (clip) => clip.scaleY * 100,
    _rotation: (clip) => clip.angle,
    _alpha: (clip) => clip.alpha * 100,
    _visible: (clip) => clip.visible,
    _width: (clip) => clip.width,
    _height: (clip) => clip.height,
    _xmouse: (clip) => clip.mouse.x,
    _ymouse: (clip) => clip.mouse.y,
    _currentframe: (clip) => clip.frame,
    _name: (clip) => clip.name,
    _parent: (clip) => clip.parent ?? clip.movie.scripts.shell
};

const SETTERS = {
    _x: (clip, value) => clip.setX(value),
    _y: (clip, value) => clip.setY(value),
    _xscale: (clip, value) => clip.setScale(value / 100, clip.scaleY),
    _yscale: (clip, value) => clip.setScale(clip.scaleX, value / 100),
    _rotation: (clip, value) => clip.setAngle(value),
    _alpha: (clip, value) => clip.setAlpha(value / 100),
    _visible: (clip, value) => clip.setVisible(Boolean(value)),
    _width: (clip, value) => clip.setScale(clip.scaleX * value / clip.width, clip.scaleY),
    _height: (clip, value) => clip.setScale(clip.scaleX, clip.scaleY * value / clip.height)
};

function jump(clip, frame, method) {
    const target = typeof frame === "string" && !hasFrame(clip, frame) ? Number(frame) : frame;
    if(clip.kind === "sprite" && hasFrame(clip, target)) {
        clip[method](target);
    }
}

const CLIP_METHODS = {
    play: (clip) => clip.play(),
    stop: (clip) => clip.stop(),
    gotoAndStop: (clip, frame) => jump(clip, frame, "gotoAndStop"),
    gotoAndPlay: (clip, frame) => jump(clip, frame, "gotoAndPlay"),
    nextFrame: (clip) => clip.nextFrame(),
    prevFrame: (clip) => jump(clip, clip.frame - 1, "gotoAndStop"),
    hitTest: hitTestClip,
    attachMovie: (clip, exportName, name, depth) => clip.attach(exportName, name, depth),
    duplicateMovieClip: (clip, name, depth) => clip.duplicate(name, depth),
    swapDepths: (clip, target) => isClip(target) ? clip.swapWith(target) : clip.setLayer(target),
    createEmptyMovieClip: (clip, name, depth) => clip.createEmpty(name, depth),
    getNextHighestDepth: (clip) => clip.nextLayer,
    removeMovieClip: (clip, target) => findRemoved(clip, target)?.remove()
};

function hitTestClip(clip, x, y) {
    if(isClip(x)) {
        return hitTest(clip, x);
    }

    return hitTestPoint(clip, x, y);
}

function findRemoved(clip, target) {
    if(typeof target === "string") {
        return findNamedChild(clip, target);
    }

    return target ?? clip;
}

function isClip(value) {
    return value != null && value.movie != null && value.kind != null;
}

function getMember(target, name) {
    if(target == null) {
        return undefined;
    }

    if(!isClip(target)) {
        return target[name];
    }

    if(GETTERS[name] != null) {
        return GETTERS[name](target);
    }

    if(name in target.vars) {
        return target.vars[name];
    }

    if(name === "text" && target.kind === "text") {
        return target.text;
    }

    return findNamedChild(target, String(name)) ?? undefined;
}

function setMember(target, name, value) {
    if(target == null) {
        return;
    }

    if(!isClip(target)) {
        target[name] = value;
        return;
    }

    if(SETTERS[name] != null) {
        SETTERS[name](target, value);
        return;
    }

    if(name === "text" && target.kind === "text") {
        target.setText(value);
        return;
    }

    target.vars[name] = value;
    if(CLIP_EVENTS.includes(name)) {
        target[name] = value == null ? null : () => value.call(target);
    }
}

function deleteMember(target, name) {
    if(!isClip(target)) {
        return delete target?.[name];
    }

    if(CLIP_EVENTS.includes(name)) {
        target[name] = null;
    }

    return delete target.vars[name];
}

function callMember(target, name, values) {
    const method = getMember(target, name);
    if(typeof method === "function") {
        return method.apply(target, values);
    }

    if(isClip(target)) {
        return CLIP_METHODS[name]?.(target, ...values);
    }

    return undefined;
}

function readName(scope, name) {
    if(scope.locals != null && name in scope.locals) {
        return scope.locals[name];
    }

    const value = getMember(scope.clip, name);

    return value === undefined ? scope.clip.movie.scripts.globals[name] : value;
}

function findScope(locals, name) {
    let scope = locals;
    while(scope != null && !Object.hasOwn(scope, name)) {
        scope = Object.getPrototypeOf(scope);
    }

    return scope;
}

function writeName(context, name, value) {
    const scope = findScope(context.locals, name);
    if(scope != null) {
        scope[name] = value;
        return;
    }

    setMember(context.clip, name, value);
}

function callName(scope, name, values) {
    const method = readName(scope, name);
    if(typeof method === "function") {
        return method.apply(scope.clip, values);
    }

    return CLIP_METHODS[name]?.(scope.clip, ...values);
}

const EXPRESSIONS = {
    val: (value) => () => value,
    none: () => () => undefined,
    this: () => (scope) => scope.self,
    id: (name) => (scope) => readName(scope, name),
    get: (object, key) => {
        const target = compile(object);
        const name = compile(key);

        return (scope) => getMember(target(scope), name(scope));
    },
    set: compileSet,
    delete: ([, object, key]) => {
        const target = compile(object);
        const name = compile(key);

        return (scope) => deleteMember(target(scope), name(scope));
    },
    call: compileCall,
    new: (name, args) => {
        const values = args.map(compile);

        return (scope) => new scope.clip.movie.scripts.globals[name](...values.map((value) => value(scope)));
    },
    op: (operator, first, second) => {
        const left = compile(first);
        const right = compile(second);
        if(operator === "&&") {
            return (scope) => left(scope) && right(scope);
        }

        if(operator === "||") {
            return (scope) => left(scope) || right(scope);
        }

        const apply = OPERATORS[operator];

        return (scope) => apply(left(scope), right(scope));
    },
    post: (target, operator) => {
        const change = compileSet(target, operator, ["val", 1]);
        const undo = operator === "+" ? -1 : 1;

        return (scope) => change(scope) + undo;
    },
    un: (operator, value) => {
        const inner = compile(value);

        return (scope) => UNARY[operator](inner(scope));
    },
    "?": (test, first, second) => {
        const check = compile(test);
        const yes = compile(first);
        const no = compile(second);

        return (scope) => check(scope) ? yes(scope) : no(scope);
    },
    list: (items) => {
        const values = items.map(compile);

        return (scope) => values.map((value) => value(scope));
    },
    obj: (pairs) => {
        const values = pairs.map(([key, value]) => [key, compile(value)]);

        return (scope) => Object.fromEntries(values.map(([key, value]) => [key, value(scope)]));
    },
    fn: (params, body) => {
        const run = compileBlock(body);

        return (scope) => createFunction(scope, params, run);
    }
};

function compile([type, ...parts]) {
    return EXPRESSIONS[type](...parts);
}

function compileSet(target, operator, source) {
    const value = compile(source);
    const apply = OPERATORS[operator];
    if(target[0] === "id") {
        const name = target[1];

        return (scope) => {
            const next = apply == null ? value(scope) : apply(readName(scope, name), value(scope));
            writeName(scope, name, next);

            return next;
        };
    }

    const object = compile(target[1]);
    const key = compile(target[2]);

    return (scope) => {
        const owner = object(scope);
        const name = key(scope);
        const next = apply == null ? value(scope) : apply(getMember(owner, name), value(scope));
        setMember(owner, name, next);

        return next;
    };
}

function compileCall(callee, args) {
    const values = args.map(compile);
    const read = (scope) => values.map((value) => value(scope));
    if(callee[0] === "id") {
        return (scope) => callName(scope, callee[1], read(scope));
    }

    const object = compile(callee[1]);
    const key = compile(callee[2]);

    return (scope) => callMember(object(scope), key(scope), read(scope));
}

function createFunction({ clip, locals: outer }, params, run) {
    return function(...values) {
        const locals = Object.create(outer);
        for(let index = 0; index < params.length; index++) {
            locals[params[index]] = values[index];
        }

        return run({ clip: clip, self: this ?? clip, locals: locals })?.value;
    };
}

const STATEMENTS = {
    do: (expression) => {
        const run = compile(expression);

        return (scope) => {
            run(scope);
        };
    },
    var: (name, source) => {
        const value = source == null ? () => undefined : compile(source);

        return (scope) => {
            declare(scope, name, value(scope));
        };
    },
    "var!": (name, source) => STATEMENTS.var(name, source),
    if: (test, first, second) => {
        const check = compile(test);
        const yes = compileBlock(first);
        const no = compileBlock(second ?? []);

        return (scope) => check(scope) ? yes(scope) : no(scope);
    },
    while: (test, source) => {
        const check = compile(test);
        const body = compileBlock(source);

        return (scope) => runLoop(scope, check, body);
    },
    forin: (name, source, inner) => {
        const list = compile(source);
        const body = compileBlock(inner);

        return (scope) => {
            const keys = Object.keys(list(scope) ?? {});

            return runLoop(scope, () => nextKey(scope, name, keys), body);
        };
    },
    with: (target, source) => {
        const object = compile(target);
        const body = compileBlock(source);

        return (scope) => body({ ...scope, clip: object(scope) });
    },
    switch: compileSwitch,
    break: () => () => BREAK,
    continue: () => () => CONTINUE,
    return: (source) => {
        const value = source == null ? () => undefined : compile(source);

        return (scope) => ({ type: "return", value: value(scope) });
    }
};

function nextKey(scope, name, keys) {
    if(keys.length === 0) {
        return false;
    }

    declare(scope, name, keys.shift());

    return true;
}

function compileSwitch(source, cases) {
    const value = compile(source);
    const tests = cases.map(([test]) => test == null ? null : compile(test));
    const bodies = cases.map(([, body]) => compileBlock(body));

    return (scope) => {
        const wanted = value(scope);
        const found = tests.findIndex((test) => test != null && test(scope) === wanted);
        const start = found === -1 ? tests.indexOf(null) : found;
        if(start === -1) {
            return undefined;
        }

        const done = runCases(scope, bodies.slice(start));

        return done === BREAK ? undefined : done;
    };
}

function runCases(scope, bodies) {
    for(const body of bodies) {
        const done = body(scope);
        if(done !== undefined) {
            return done;
        }
    }

    return undefined;
}

function declare(scope, name, value) {
    if(scope.locals == null) {
        setMember(scope.clip, name, value);
        return;
    }

    scope.locals[name] = value;
}

function runLoop(scope, check, body) {
    while(check(scope)) {
        const done = body(scope);
        if(done === BREAK) {
            return undefined;
        }

        if(done?.type === "return") {
            return done;
        }
    }

    return undefined;
}

function compileBlock(source) {
    const steps = source.map(([type, ...parts]) => STATEMENTS[type](...parts));

    return (scope) => {
        for(const step of steps) {
            const done = step(scope);
            if(done !== undefined) {
                return done;
            }
        }

        return undefined;
    };
}

class ClipColor {
    constructor(clip) {
        this.clip = clip;
    }

    setTransform({ ra = 100, ga = 100, ba = 100, rb = 0, gb = 0, bb = 0 }) {
        if(!isClip(this.clip)) {
            return;
        }

        const plain = [ra, ga, ba].every((value) => value === 100) && [rb, gb, bb].every((value) => value === 0);
        this.clip.tint = plain ? null : { mult: [ra / 100, ga / 100, ba / 100], add: [rb, gb, bb] };
    }
}

function createListeners() {
    const listeners = new Set();

    return {
        addListener: (listener) => listeners.add(listener),
        removeListener: (listener) => listeners.delete(listener),
        send: (name) => [...listeners].forEach((listener) => listener[name]?.())
    };
}

export function createGlobals(hooks) {
    class MovieSound {
        attachSound(name) {
            this.name = name;
        }

        start(offset, loops = 1) {
            this.playing = hooks.playSound(this.name, loops);
        }

        stop() {
            this.playing?.stop();
        }
    }

    const key = createListeners();
    key.code = 0;
    key.getCode = () => key.code;

    const globals = {
        Key: key,
        Mouse: createListeners(),
        Math: Math,
        String: String,
        Object: Object,
        Array: Array,
        Color: ClipColor,
        Sound: MovieSound,
        random: random,
        stopAllSounds: hooks.stopAllSounds,
        getTimer: () => hooks.scene.time.now,
        setInterval: (callback, delay) => hooks.scene.time.addEvent({ delay: delay, loop: true, callback: () => callback() }),
        clearInterval: (timer) => timer?.remove(),
        updateAfterEvent: () => {}
    };
    globals._global = globals;

    return globals;
}

export function createScripts(code, hooks) {
    const compiled = new Map();

    const getBody = (index) => {
        if(!compiled.has(index)) {
            compiled.set(index, compileBlock(code.bodies[index]));
        }

        return compiled.get(index);
    };

    const wrapAll = (table, wrap) => Object.fromEntries(Object.entries(table).map(([name, value]) => [name, wrap(value)]));
    const onClip = (index) => (clip) => getBody(index)({ clip: clip, self: clip, locals: null });
    const onParent = (index) => (button) => onClip(index)(button.parent);

    return {
        frames: wrapAll(code.frames, (list) => (clip) => list.forEach((index) => onClip(index)(clip))),
        clipEvents: wrapAll(code.events, (events) => wrapAll(events, onClip)),
        buttons: wrapAll(code.buttons, (events) => wrapAll(events, onParent)),
        ops: {},
        playSound: (name) => hooks.playSound(name, 1),
        shell: hooks.shell,
        globals: hooks.globals
    };
}
