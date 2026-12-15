import {
    DYNAMIC,
    attachMovie,
    createEmptyMovieClip,
    duplicateMovieClip,
    findNamedChild,
    getAlpha,
    getMouse,
    getRotation,
    getSize,
    getX,
    getXScale,
    getY,
    getYScale,
    gotoAndPlay,
    gotoAndStop,
    hasFrame,
    hitTest,
    hitTestPoint,
    play,
    random,
    removeMovieClip,
    setAlpha,
    setRotation,
    setText,
    setX,
    setXScale,
    setY,
    setYScale,
    stop,
    swapDepths,
    swapToDepth
} from "./moviePlayer.js";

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

// clips

const GETTERS = {
    _x: getX,
    _y: getY,
    _xscale: getXScale,
    _yscale: getYScale,
    _rotation: getRotation,
    _alpha: getAlpha,
    _visible: (clip) => clip.visible,
    _width: (clip) => getSize(clip)[0],
    _height: (clip) => getSize(clip)[1],
    _xmouse: (clip) => getMouse(clip)[0],
    _ymouse: (clip) => getMouse(clip)[1],
    _currentframe: (clip) => clip.frame,
    _name: (clip) => clip.name,
    _parent: (clip) => clip.parent ?? clip.movie.scripts.shell
};

const SETTERS = {
    _x: setX,
    _y: setY,
    _xscale: setXScale,
    _yscale: setYScale,
    _rotation: setRotation,
    _alpha: setAlpha,
    _visible: (clip, value) => {
        clip.visible = Boolean(value);
    },
    _width: (clip, value) => setXScale(clip, getXScale(clip) * value / getSize(clip)[0]),
    _height: (clip, value) => setYScale(clip, getYScale(clip) * value / getSize(clip)[1])
};

function jump(clip, frame, go) {
    const target = typeof frame === "string" && !hasFrame(clip, frame) ? Number(frame) : frame;
    if(clip.kind === "sprite" && hasFrame(clip, target)) {
        go(clip, target);
    }
}

const CLIP_METHODS = {
    play: (clip) => play(clip),
    stop: (clip) => stop(clip),
    gotoAndStop: (clip, frame) => jump(clip, frame, gotoAndStop),
    gotoAndPlay: (clip, frame) => jump(clip, frame, gotoAndPlay),
    nextFrame: (clip) => gotoAndStop(clip, clip.frame + 1),
    prevFrame: (clip) => jump(clip, clip.frame - 1, gotoAndStop),
    hitTest: hitTestClip,
    attachMovie: (clip, exportName, name, depth) => attachMovie(clip, exportName, name, depth),
    duplicateMovieClip: (clip, name, depth) => duplicateMovieClip(clip, name, depth),
    swapDepths: (clip, target) => isClip(target) ? swapDepths(clip, target) : swapToDepth(clip, target),
    createEmptyMovieClip: (clip, name, depth) => createEmptyMovieClip(clip, name, depth),
    getNextHighestDepth: (clip) => getNextDepth(clip),
    removeMovieClip: (clip, target) => removeMovieClip(findRemoved(clip, target))
};

function hitTestClip(clip, x, y) {
    if(isClip(x)) {
        return hitTest(clip, x);
    }

    return hitTestPoint(clip, x, y);
}

function getNextDepth(clip) {
    const depths = clip.children.filter((child) => child.dynamic).map((child) => child.depth - DYNAMIC);

    return Math.max(-1, ...depths) + 1;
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

// members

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
        setText(target, value);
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

function callMember(target, name, args) {
    const method = getMember(target, name);
    if(typeof method === "function") {
        return method.apply(target, args);
    }

    if(isClip(target)) {
        return CLIP_METHODS[name]?.(target, ...args);
    }

    return undefined;
}

// names

function readName(env, name) {
    if(env.locals != null && name in env.locals) {
        return env.locals[name];
    }

    const value = getMember(env.clip, name);

    return value === undefined ? env.clip.movie.scripts.globals[name] : value;
}

function findScope(locals, name) {
    let scope = locals;
    while(scope != null && !Object.hasOwn(scope, name)) {
        scope = Object.getPrototypeOf(scope);
    }

    return scope;
}

function writeName(env, name, value) {
    const scope = findScope(env.locals, name);
    if(scope != null) {
        scope[name] = value;
        return;
    }

    setMember(env.clip, name, value);
}

function callName(env, name, args) {
    const method = readName(env, name);
    if(typeof method === "function") {
        return method.apply(env.clip, args);
    }

    return CLIP_METHODS[name]?.(env.clip, ...args);
}

// expressions

const EXPRESSIONS = {
    val: (value) => () => value,
    none: () => () => undefined,
    this: () => (env) => env.self,
    id: (name) => (env) => readName(env, name),
    get: (object, key) => {
        const target = compile(object);
        const name = compile(key);

        return (env) => getMember(target(env), name(env));
    },
    set: compileSet,
    delete: ([, object, key]) => {
        const target = compile(object);
        const name = compile(key);

        return (env) => deleteMember(target(env), name(env));
    },
    call: compileCall,
    new: (name, args) => {
        const values = args.map(compile);

        return (env) => new env.clip.movie.scripts.globals[name](...values.map((value) => value(env)));
    },
    op: (op, first, second) => {
        const left = compile(first);
        const right = compile(second);
        if(op === "&&") {
            return (env) => left(env) && right(env);
        }

        if(op === "||") {
            return (env) => left(env) || right(env);
        }

        const apply = OPERATORS[op];

        return (env) => apply(left(env), right(env));
    },
    post: (target, op) => {
        const change = compileSet(target, op, ["val", 1]);
        const undo = op === "+" ? -1 : 1;

        return (env) => change(env) + undo;
    },
    un: (op, value) => {
        const inner = compile(value);

        return (env) => UNARY[op](inner(env));
    },
    "?": (test, first, second) => {
        const check = compile(test);
        const yes = compile(first);
        const no = compile(second);

        return (env) => check(env) ? yes(env) : no(env);
    },
    list: (items) => {
        const values = items.map(compile);

        return (env) => values.map((value) => value(env));
    },
    obj: (pairs) => {
        const values = pairs.map(([key, value]) => [key, compile(value)]);

        return (env) => Object.fromEntries(values.map(([key, value]) => [key, value(env)]));
    },
    fn: (params, body) => {
        const run = compileBlock(body);

        return (env) => createFunction(env, params, run);
    }
};

function compile([type, ...parts]) {
    return EXPRESSIONS[type](...parts);
}

function compileSet(target, op, source) {
    const value = compile(source);
    const apply = OPERATORS[op];
    if(target[0] === "id") {
        const name = target[1];

        return (env) => {
            const next = apply == null ? value(env) : apply(readName(env, name), value(env));
            writeName(env, name, next);

            return next;
        };
    }

    const object = compile(target[1]);
    const key = compile(target[2]);

    return (env) => {
        const owner = object(env);
        const name = key(env);
        const next = apply == null ? value(env) : apply(getMember(owner, name), value(env));
        setMember(owner, name, next);

        return next;
    };
}

function compileCall(callee, args) {
    const values = args.map(compile);
    const read = (env) => values.map((value) => value(env));
    if(callee[0] === "id") {
        return (env) => callName(env, callee[1], read(env));
    }

    const object = compile(callee[1]);
    const key = compile(callee[2]);

    return (env) => callMember(object(env), key(env), read(env));
}

function createFunction({ clip, locals: outer }, params, run) {
    return function(...args) {
        const locals = Object.create(outer);
        for(let idx = 0; idx < params.length; idx++) {
            locals[params[idx]] = args[idx];
        }

        return run({ clip: clip, self: this ?? clip, locals: locals })?.value;
    };
}

// statements

const STATEMENTS = {
    do: (expression) => {
        const run = compile(expression);

        return (env) => {
            run(env);
        };
    },
    var: (name, source) => {
        const value = source == null ? () => undefined : compile(source);

        return (env) => {
            declare(env, name, value(env));
        };
    },
    "var!": (name, source) => STATEMENTS.var(name, source),
    if: (test, first, second) => {
        const check = compile(test);
        const yes = compileBlock(first);
        const no = compileBlock(second ?? []);

        return (env) => check(env) ? yes(env) : no(env);
    },
    while: (test, source) => {
        const check = compile(test);
        const body = compileBlock(source);

        return (env) => runLoop(env, check, body);
    },
    forin: (name, source, inner) => {
        const list = compile(source);
        const body = compileBlock(inner);

        return (env) => {
            const keys = Object.keys(list(env) ?? {});

            return runLoop(env, () => nextKey(env, name, keys), body);
        };
    },
    with: (target, source) => {
        const object = compile(target);
        const body = compileBlock(source);

        return (env) => body({ ...env, clip: object(env) });
    },
    switch: compileSwitch,
    break: () => () => BREAK,
    continue: () => () => CONTINUE,
    return: (source) => {
        const value = source == null ? () => undefined : compile(source);

        return (env) => ({ type: "return", value: value(env) });
    }
};

function nextKey(env, name, keys) {
    if(keys.length === 0) {
        return false;
    }

    declare(env, name, keys.shift());

    return true;
}

function compileSwitch(source, cases) {
    const value = compile(source);
    const tests = cases.map(([test]) => test == null ? null : compile(test));
    const bodies = cases.map(([, body]) => compileBlock(body));

    return (env) => {
        const wanted = value(env);
        const found = tests.findIndex((test) => test != null && test(env) === wanted);
        const start = found === -1 ? tests.indexOf(null) : found;
        if(start === -1) {
            return undefined;
        }

        const done = runCases(env, bodies.slice(start));

        return done === BREAK ? undefined : done;
    };
}

function runCases(env, bodies) {
    for(const body of bodies) {
        const done = body(env);
        if(done !== undefined) {
            return done;
        }
    }

    return undefined;
}

function declare(env, name, value) {
    if(env.locals == null) {
        setMember(env.clip, name, value);
        return;
    }

    env.locals[name] = value;
}

function runLoop(env, check, body) {
    while(check(env)) {
        const done = body(env);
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

    return (env) => {
        for(const step of steps) {
            const done = step(env);
            if(done !== undefined) {
                return done;
            }
        }

        return undefined;
    };
}

// the scripts of one movie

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

    const getBody = (idx) => {
        if(!compiled.has(idx)) {
            compiled.set(idx, compileBlock(code.bodies[idx]));
        }

        return compiled.get(idx);
    };

    const wrapAll = (table, wrap) => Object.fromEntries(Object.entries(table).map(([name, value]) => [name, wrap(value)]));
    const onClip = (idx) => (clip) => getBody(idx)({ clip: clip, self: clip, locals: null });
    const onParent = (idx) => (button) => onClip(idx)(button.parent);

    return {
        frames: wrapAll(code.frames, (list) => (clip) => list.forEach((idx) => onClip(idx)(clip))),
        clipEvents: wrapAll(code.events, (events) => wrapAll(events, onClip)),
        buttons: wrapAll(code.buttons, (events) => wrapAll(events, onParent)),
        ops: {},
        playSound: (name) => hooks.playSound(name, 1),
        shell: hooks.shell,
        globals: hooks.globals
    };
}
