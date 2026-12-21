import { callClipMethod, callMethod, deleteMember, isClip, listMembers, readMember, writeMember } from "./scriptClips.js";

const BREAK = { type: "break" };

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
    "!=": (left, right) => left != right
};

const UNARY = {
    "!": (value) => !value,
    "-": (value) => -value,
    "+": (value) => Number(value),
    typeof: (value) => isClip(value) ? "movieclip" : typeof value
};

const EXPRESSIONS = {
    val: (scope, value) => value,
    none: () => undefined,
    this: (scope) => scope.self,
    id: readVariable,
    get: (scope, object, key) => readMember(evaluate(scope, object), evaluate(scope, key)),
    set: assign,
    delete: (scope, [, object, key]) => deleteMember(evaluate(scope, object), evaluate(scope, key)),
    call: callFunction,
    new: (scope, name, args) => new scope.clip.movie.scripts.globals[name](...evaluateAll(scope, args)),
    op: calculate,
    un: (scope, operator, value) => UNARY[operator](evaluate(scope, value)),
    post: (scope, target, operator) => assign(scope, target, operator, ["val", 1]) + (operator === "+" ? -1 : 1),
    "?": (scope, test, yes, no) => evaluate(scope, evaluate(scope, test) ? yes : no),
    list: evaluateAll,
    obj: (scope, pairs) => Object.fromEntries(pairs.map(([key, value]) => [key, evaluate(scope, value)])),
    fn: createFunction
};

const STATEMENTS = {
    do: (scope, expression) => {
        evaluate(scope, expression);
    },
    var: declareVariable,
    "var!": declareVariable,
    if: (scope, test, yes, no) => runBlock(scope, (evaluate(scope, test) ? yes : no) ?? []),
    while: (scope, test, body) => runLoop(scope, () => evaluate(scope, test), body),
    forin: runForIn,
    with: (scope, target, body) => runBlock({ ...scope, clip: evaluate(scope, target) }, body),
    switch: runSwitch,
    break: () => BREAK,
    return: (scope, value) => ({ type: "return", value: value == null ? undefined : evaluate(scope, value) })
};

function evaluate(scope, [type, ...parts]) {
    return EXPRESSIONS[type](scope, ...parts);
}

function evaluateAll(scope, expressions) {
    return expressions.map((expression) => evaluate(scope, expression));
}

function runBlock(scope, statements) {
    for(const [type, ...parts] of statements) {
        const result = STATEMENTS[type](scope, ...parts);
        if(result !== undefined) {
            return result;
        }
    }

    return undefined;
}

function calculate(scope, operator, left, right) {
    const value = evaluate(scope, left);
    if(operator === "&&") {
        return value && evaluate(scope, right);
    }

    if(operator === "||") {
        return value || evaluate(scope, right);
    }

    return OPERATORS[operator](value, evaluate(scope, right));
}

function readVariable(scope, name) {
    if(scope.locals != null && name in scope.locals) {
        return scope.locals[name];
    }

    const value = readMember(scope.clip, name);

    return value === undefined ? scope.clip.movie.scripts.globals[name] : value;
}

function writeVariable(scope, name, value) {
    const owner = findOwner(scope.locals, name);
    if(owner != null) {
        owner[name] = value;
        return;
    }

    writeMember(scope.clip, name, value);
}

function findOwner(locals, name) {
    let owner = locals;
    while(owner != null && !Object.hasOwn(owner, name)) {
        owner = Object.getPrototypeOf(owner);
    }

    return owner;
}

function declareVariable(scope, name, source) {
    if(source == null && scope.locals == null) {
        return;
    }

    const value = source == null ? undefined : evaluate(scope, source);
    setLocal(scope, name, value);
}

function setLocal(scope, name, value) {
    if(scope.locals == null) {
        writeMember(scope.clip, name, value);
        return;
    }

    scope.locals[name] = value;
}

function assign(scope, [type, first, second], operator, source) {
    const isVariable = type === "id";
    const owner = isVariable ? null : evaluate(scope, first);
    const name = isVariable ? first : evaluate(scope, second);
    const read = () => isVariable ? readVariable(scope, name) : readMember(owner, name);
    const change = OPERATORS[operator];
    const value = change == null ? evaluate(scope, source) : change(read(), evaluate(scope, source));
    if(isVariable) {
        writeVariable(scope, name, value);
        return value;
    }

    writeMember(owner, name, value);

    return value;
}

function callFunction(scope, [type, first, second], args) {
    if(type !== "id") {
        const owner = evaluate(scope, first);
        const name = evaluate(scope, second);

        return callMethod(owner, name, evaluateAll(scope, args));
    }

    const values = evaluateAll(scope, args);
    const method = readVariable(scope, first);

    return typeof method === "function" ? method.apply(scope.clip, values) : callClipMethod(scope.clip, first, values);
}

function createFunction({ clip, locals: outerLocals }, params, body) {
    return function(...values) {
        const locals = Object.create(outerLocals);
        params.forEach((name, index) => {
            locals[name] = values[index];
        });

        return runBlock({ clip: clip, self: this ?? clip, locals: locals }, body)?.value;
    };
}

function runLoop(scope, shouldRun, body) {
    while(shouldRun()) {
        const result = runBlock(scope, body);
        if(result !== undefined) {
            return result === BREAK ? undefined : result;
        }
    }

    return undefined;
}

function runForIn(scope, name, source, body) {
    const target = evaluate(scope, source);
    const keys = isClip(target) ? listMembers(target) : Object.keys(target ?? {});
    const takeNextKey = () => {
        const hasNext = keys.length > 0;
        if(hasNext) {
            setLocal(scope, name, keys.shift());
        }

        return hasNext;
    };

    return runLoop(scope, takeNextKey, body);
}

function runSwitch(scope, source, cases) {
    const wanted = evaluate(scope, source);
    const match = cases.findIndex(([test]) => test != null && evaluate(scope, test) === wanted);
    const start = match === -1 ? cases.findIndex(([test]) => test == null) : match;
    if(start === -1) {
        return undefined;
    }

    const result = runBlock(scope, cases.slice(start).flatMap(([, body]) => body));

    return result === BREAK ? undefined : result;
}

export function createScripts({ frames, events, buttons, bodies }, { playSound, shell, globals }) {
    const runOn = (clip, index) => runBlock({ clip: clip, self: clip, locals: null }, bodies[index]);

    return {
        frames: mapValues(frames, (indexes) => (clip) => indexes.forEach((index) => runOn(clip, index))),
        clipEvents: mapValues(events, (clipEvents) => mapValues(clipEvents, (index) => (clip) => runOn(clip, index))),
        buttons: mapValues(buttons, (buttonEvents) => mapValues(buttonEvents, (index) => (button) => runOn(button.parent, index))),
        playSound: (name) => playSound(name, 1),
        shell: shell,
        globals: globals
    };
}

function mapValues(table, change) {
    return Object.fromEntries(Object.entries(table).map(([key, value]) => [key, change(value)]));
}
