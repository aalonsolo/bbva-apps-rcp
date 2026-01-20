(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity)
      fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy)
      fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous")
      fetchOpts.credentials = "omit";
    else
      fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const flickity_min = "";
function makeMap(str, expectsLowerCase) {
  const map = /* @__PURE__ */ Object.create(null);
  const list = str.split(",");
  for (let i = 0; i < list.length; i++) {
    map[list[i]] = true;
  }
  return expectsLowerCase ? (val) => !!map[val.toLowerCase()] : (val) => !!map[val];
}
function normalizeStyle(value) {
  if (isArray$1(value)) {
    const res = {};
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value)) {
    return value;
  } else if (isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /\/\*.*?\*\//gs;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray$1(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
const specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a, b) {
  if (a.length !== b.length)
    return false;
  let equal = true;
  for (let i = 0; equal && i < a.length; i++) {
    equal = looseEqual(a[i], b[i]);
  }
  return equal;
}
function looseEqual(a, b) {
  if (a === b)
    return true;
  let aValidType = isDate(a);
  let bValidType = isDate(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a.getTime() === b.getTime() : false;
  }
  aValidType = isSymbol(a);
  bValidType = isSymbol(b);
  if (aValidType || bValidType) {
    return a === b;
  }
  aValidType = isArray$1(a);
  bValidType = isArray$1(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareArrays(a, b) : false;
  }
  aValidType = isObject(a);
  bValidType = isObject(b);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    const aKeysCount = Object.keys(a).length;
    const bKeysCount = Object.keys(b).length;
    if (aKeysCount !== bKeysCount) {
      return false;
    }
    for (const key in a) {
      const aHasKey = a.hasOwnProperty(key);
      const bHasKey = b.hasOwnProperty(key);
      if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) {
        return false;
      }
    }
  }
  return String(a) === String(b);
}
function looseIndexOf(arr, val) {
  return arr.findIndex((item) => looseEqual(item, val));
}
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray$1(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (val && val.__v_isRef) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val2]) => {
        entries[`${key} =>`] = val2;
        return entries;
      }, {})
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()]
    };
  } else if (isObject(val) && !isArray$1(val) && !isPlainObject$1(val)) {
    return String(val);
  }
  return val;
};
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const onRE = /^on[^a-z]/;
const isOn = (key) => onRE.test(key);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray$1 = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return isObject(val) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject$1 = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const cacheStringFunction = (fn) => {
  const cache = /* @__PURE__ */ Object.create(null);
  return (str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn(str));
  };
};
const camelizeRE = /-(\w)/g;
const camelize = cacheStringFunction((str) => {
  return str.replace(camelizeRE, (_, c) => c ? c.toUpperCase() : "");
});
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
const capitalize = cacheStringFunction((str) => str.charAt(0).toUpperCase() + str.slice(1));
const toHandlerKey = cacheStringFunction((str) => str ? `on${capitalize(str)}` : ``);
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, arg) => {
  for (let i = 0; i < fns.length; i++) {
    fns[i](arg);
  }
};
const def = (obj, key, value) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    value
  });
};
const looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
const toNumber = (val) => {
  const n = isString(val) ? Number(val) : NaN;
  return isNaN(n) ? val : n;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
let activeEffectScope;
class EffectScope {
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this.effects = [];
    this.cleanups = [];
    this.parent = activeEffectScope;
    if (!detached && activeEffectScope) {
      this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(this) - 1;
    }
  }
  get active() {
    return this._active;
  }
  run(fn) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    activeEffectScope = this;
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    activeEffectScope = this.parent;
  }
  stop(fromParent) {
    if (this._active) {
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      if (this.scopes) {
        for (i = 0, l = this.scopes.length; i < l; i++) {
          this.scopes[i].stop(true);
        }
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
      this._active = false;
    }
  }
}
function effectScope(detached) {
  return new EffectScope(detached);
}
function recordEffectScope(effect, scope = activeEffectScope) {
  if (scope && scope.active) {
    scope.effects.push(effect);
  }
}
function getCurrentScope() {
  return activeEffectScope;
}
function onScopeDispose(fn) {
  if (activeEffectScope) {
    activeEffectScope.cleanups.push(fn);
  }
}
const createDep = (effects) => {
  const dep = new Set(effects);
  dep.w = 0;
  dep.n = 0;
  return dep;
};
const wasTracked = (dep) => (dep.w & trackOpBit) > 0;
const newTracked = (dep) => (dep.n & trackOpBit) > 0;
const initDepMarkers = ({ deps }) => {
  if (deps.length) {
    for (let i = 0; i < deps.length; i++) {
      deps[i].w |= trackOpBit;
    }
  }
};
const finalizeDepMarkers = (effect) => {
  const { deps } = effect;
  if (deps.length) {
    let ptr = 0;
    for (let i = 0; i < deps.length; i++) {
      const dep = deps[i];
      if (wasTracked(dep) && !newTracked(dep)) {
        dep.delete(effect);
      } else {
        deps[ptr++] = dep;
      }
      dep.w &= ~trackOpBit;
      dep.n &= ~trackOpBit;
    }
    deps.length = ptr;
  }
};
const targetMap = /* @__PURE__ */ new WeakMap();
let effectTrackDepth = 0;
let trackOpBit = 1;
const maxMarkerBits = 30;
let activeEffect;
const ITERATE_KEY = Symbol("");
const MAP_KEY_ITERATE_KEY = Symbol("");
class ReactiveEffect {
  constructor(fn, scheduler = null, scope) {
    this.fn = fn;
    this.scheduler = scheduler;
    this.active = true;
    this.deps = [];
    this.parent = void 0;
    recordEffectScope(this, scope);
  }
  run() {
    if (!this.active) {
      return this.fn();
    }
    let parent = activeEffect;
    let lastShouldTrack = shouldTrack;
    while (parent) {
      if (parent === this) {
        return;
      }
      parent = parent.parent;
    }
    try {
      this.parent = activeEffect;
      activeEffect = this;
      shouldTrack = true;
      trackOpBit = 1 << ++effectTrackDepth;
      if (effectTrackDepth <= maxMarkerBits) {
        initDepMarkers(this);
      } else {
        cleanupEffect(this);
      }
      return this.fn();
    } finally {
      if (effectTrackDepth <= maxMarkerBits) {
        finalizeDepMarkers(this);
      }
      trackOpBit = 1 << --effectTrackDepth;
      activeEffect = this.parent;
      shouldTrack = lastShouldTrack;
      this.parent = void 0;
      if (this.deferStop) {
        this.stop();
      }
    }
  }
  stop() {
    if (activeEffect === this) {
      this.deferStop = true;
    } else if (this.active) {
      cleanupEffect(this);
      if (this.onStop) {
        this.onStop();
      }
      this.active = false;
    }
  }
}
function cleanupEffect(effect) {
  const { deps } = effect;
  if (deps.length) {
    for (let i = 0; i < deps.length; i++) {
      deps[i].delete(effect);
    }
    deps.length = 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function track(target, type, key) {
  if (shouldTrack && activeEffect) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = createDep());
    }
    trackEffects(dep);
  }
}
function trackEffects(dep, debuggerEventExtraInfo) {
  let shouldTrack2 = false;
  if (effectTrackDepth <= maxMarkerBits) {
    if (!newTracked(dep)) {
      dep.n |= trackOpBit;
      shouldTrack2 = !wasTracked(dep);
    }
  } else {
    shouldTrack2 = !dep.has(activeEffect);
  }
  if (shouldTrack2) {
    dep.add(activeEffect);
    activeEffect.deps.push(dep);
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    return;
  }
  let deps = [];
  if (type === "clear") {
    deps = [...depsMap.values()];
  } else if (key === "length" && isArray$1(target)) {
    const newLength = Number(newValue);
    depsMap.forEach((dep, key2) => {
      if (key2 === "length" || key2 >= newLength) {
        deps.push(dep);
      }
    });
  } else {
    if (key !== void 0) {
      deps.push(depsMap.get(key));
    }
    switch (type) {
      case "add":
        if (!isArray$1(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
          if (isMap(target)) {
            deps.push(depsMap.get(MAP_KEY_ITERATE_KEY));
          }
        } else if (isIntegerKey(key)) {
          deps.push(depsMap.get("length"));
        }
        break;
      case "delete":
        if (!isArray$1(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
          if (isMap(target)) {
            deps.push(depsMap.get(MAP_KEY_ITERATE_KEY));
          }
        }
        break;
      case "set":
        if (isMap(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
        }
        break;
    }
  }
  if (deps.length === 1) {
    if (deps[0]) {
      {
        triggerEffects(deps[0]);
      }
    }
  } else {
    const effects = [];
    for (const dep of deps) {
      if (dep) {
        effects.push(...dep);
      }
    }
    {
      triggerEffects(createDep(effects));
    }
  }
}
function triggerEffects(dep, debuggerEventExtraInfo) {
  const effects = isArray$1(dep) ? dep : [...dep];
  for (const effect of effects) {
    if (effect.computed) {
      triggerEffect(effect);
    }
  }
  for (const effect of effects) {
    if (!effect.computed) {
      triggerEffect(effect);
    }
  }
}
function triggerEffect(effect, debuggerEventExtraInfo) {
  if (effect !== activeEffect || effect.allowRecurse) {
    if (effect.scheduler) {
      effect.scheduler();
    } else {
      effect.run();
    }
  }
}
function getDepFromReactive(object, key) {
  var _a;
  return (_a = targetMap.get(object)) === null || _a === void 0 ? void 0 : _a.get(key);
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
const get$1 = /* @__PURE__ */ createGetter();
const shallowGet = /* @__PURE__ */ createGetter(false, true);
const readonlyGet = /* @__PURE__ */ createGetter(true);
const arrayInstrumentations = /* @__PURE__ */ createArrayInstrumentations();
function createArrayInstrumentations() {
  const instrumentations = {};
  ["includes", "indexOf", "lastIndexOf"].forEach((key) => {
    instrumentations[key] = function(...args) {
      const arr = toRaw(this);
      for (let i = 0, l = this.length; i < l; i++) {
        track(arr, "get", i + "");
      }
      const res = arr[key](...args);
      if (res === -1 || res === false) {
        return arr[key](...args.map(toRaw));
      } else {
        return res;
      }
    };
  });
  ["push", "pop", "shift", "unshift", "splice"].forEach((key) => {
    instrumentations[key] = function(...args) {
      pauseTracking();
      const res = toRaw(this)[key].apply(this, args);
      resetTracking();
      return res;
    };
  });
  return instrumentations;
}
function hasOwnProperty(key) {
  const obj = toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
function createGetter(isReadonly2 = false, shallow = false) {
  return function get2(target, key, receiver) {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return shallow;
    } else if (key === "__v_raw" && receiver === (isReadonly2 ? shallow ? shallowReadonlyMap : readonlyMap : shallow ? shallowReactiveMap : reactiveMap).get(target)) {
      return target;
    }
    const targetIsArray = isArray$1(target);
    if (!isReadonly2) {
      if (targetIsArray && hasOwn(arrayInstrumentations, key)) {
        return Reflect.get(arrayInstrumentations, key, receiver);
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(target, key, receiver);
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (shallow) {
      return res;
    }
    if (isRef(res)) {
      return targetIsArray && isIntegerKey(key) ? res : res.value;
    }
    if (isObject(res)) {
      return isReadonly2 ? readonly(res) : reactive(res);
    }
    return res;
  };
}
const set$1 = /* @__PURE__ */ createSetter();
const shallowSet = /* @__PURE__ */ createSetter(true);
function createSetter(shallow = false) {
  return function set2(target, key, value, receiver) {
    let oldValue = target[key];
    if (isReadonly(oldValue) && isRef(oldValue) && !isRef(value)) {
      return false;
    }
    if (!shallow) {
      if (!isShallow(value) && !isReadonly(value)) {
        oldValue = toRaw(oldValue);
        value = toRaw(value);
      }
      if (!isArray$1(target) && isRef(oldValue) && !isRef(value)) {
        oldValue.value = value;
        return true;
      }
    }
    const hadKey = isArray$1(target) && isIntegerKey(key) ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(target, key, value, receiver);
    if (target === toRaw(receiver)) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  };
}
function deleteProperty(target, key) {
  const hadKey = hasOwn(target, key);
  target[key];
  const result = Reflect.deleteProperty(target, key);
  if (result && hadKey) {
    trigger(target, "delete", key, void 0);
  }
  return result;
}
function has$1(target, key) {
  const result = Reflect.has(target, key);
  if (!isSymbol(key) || !builtInSymbols.has(key)) {
    track(target, "has", key);
  }
  return result;
}
function ownKeys(target) {
  track(target, "iterate", isArray$1(target) ? "length" : ITERATE_KEY);
  return Reflect.ownKeys(target);
}
const mutableHandlers = {
  get: get$1,
  set: set$1,
  deleteProperty,
  has: has$1,
  ownKeys
};
const readonlyHandlers = {
  get: readonlyGet,
  set(target, key) {
    return true;
  },
  deleteProperty(target, key) {
    return true;
  }
};
const shallowReactiveHandlers = /* @__PURE__ */ extend({}, mutableHandlers, {
  get: shallowGet,
  set: shallowSet
});
const toShallow = (value) => value;
const getProto = (v) => Reflect.getPrototypeOf(v);
function get(target, key, isReadonly2 = false, isShallow2 = false) {
  target = target[
    "__v_raw"
    /* ReactiveFlags.RAW */
  ];
  const rawTarget = toRaw(target);
  const rawKey = toRaw(key);
  if (!isReadonly2) {
    if (key !== rawKey) {
      track(rawTarget, "get", key);
    }
    track(rawTarget, "get", rawKey);
  }
  const { has: has2 } = getProto(rawTarget);
  const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
  if (has2.call(rawTarget, key)) {
    return wrap(target.get(key));
  } else if (has2.call(rawTarget, rawKey)) {
    return wrap(target.get(rawKey));
  } else if (target !== rawTarget) {
    target.get(key);
  }
}
function has(key, isReadonly2 = false) {
  const target = this[
    "__v_raw"
    /* ReactiveFlags.RAW */
  ];
  const rawTarget = toRaw(target);
  const rawKey = toRaw(key);
  if (!isReadonly2) {
    if (key !== rawKey) {
      track(rawTarget, "has", key);
    }
    track(rawTarget, "has", rawKey);
  }
  return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
}
function size(target, isReadonly2 = false) {
  target = target[
    "__v_raw"
    /* ReactiveFlags.RAW */
  ];
  !isReadonly2 && track(toRaw(target), "iterate", ITERATE_KEY);
  return Reflect.get(target, "size", target);
}
function add(value) {
  value = toRaw(value);
  const target = toRaw(this);
  const proto = getProto(target);
  const hadKey = proto.has.call(target, value);
  if (!hadKey) {
    target.add(value);
    trigger(target, "add", value, value);
  }
  return this;
}
function set(key, value) {
  value = toRaw(value);
  const target = toRaw(this);
  const { has: has2, get: get2 } = getProto(target);
  let hadKey = has2.call(target, key);
  if (!hadKey) {
    key = toRaw(key);
    hadKey = has2.call(target, key);
  }
  const oldValue = get2.call(target, key);
  target.set(key, value);
  if (!hadKey) {
    trigger(target, "add", key, value);
  } else if (hasChanged(value, oldValue)) {
    trigger(target, "set", key, value);
  }
  return this;
}
function deleteEntry(key) {
  const target = toRaw(this);
  const { has: has2, get: get2 } = getProto(target);
  let hadKey = has2.call(target, key);
  if (!hadKey) {
    key = toRaw(key);
    hadKey = has2.call(target, key);
  }
  get2 ? get2.call(target, key) : void 0;
  const result = target.delete(key);
  if (hadKey) {
    trigger(target, "delete", key, void 0);
  }
  return result;
}
function clear() {
  const target = toRaw(this);
  const hadItems = target.size !== 0;
  const result = target.clear();
  if (hadItems) {
    trigger(target, "clear", void 0, void 0);
  }
  return result;
}
function createForEach(isReadonly2, isShallow2) {
  return function forEach(callback, thisArg) {
    const observed = this;
    const target = observed[
      "__v_raw"
      /* ReactiveFlags.RAW */
    ];
    const rawTarget = toRaw(target);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(rawTarget, "iterate", ITERATE_KEY);
    return target.forEach((value, key) => {
      return callback.call(thisArg, wrap(value), wrap(key), observed);
    });
  };
}
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this[
      "__v_raw"
      /* ReactiveFlags.RAW */
    ];
    const rawTarget = toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
    return {
      // iterator protocol
      next() {
        const { value, done } = innerIterator.next();
        return done ? { value, done } : {
          value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
          done
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : this;
  };
}
function createInstrumentations() {
  const mutableInstrumentations2 = {
    get(key) {
      return get(this, key);
    },
    get size() {
      return size(this);
    },
    has,
    add,
    set,
    delete: deleteEntry,
    clear,
    forEach: createForEach(false, false)
  };
  const shallowInstrumentations2 = {
    get(key) {
      return get(this, key, false, true);
    },
    get size() {
      return size(this);
    },
    has,
    add,
    set,
    delete: deleteEntry,
    clear,
    forEach: createForEach(false, true)
  };
  const readonlyInstrumentations2 = {
    get(key) {
      return get(this, key, true);
    },
    get size() {
      return size(this, true);
    },
    has(key) {
      return has.call(this, key, true);
    },
    add: createReadonlyMethod(
      "add"
      /* TriggerOpTypes.ADD */
    ),
    set: createReadonlyMethod(
      "set"
      /* TriggerOpTypes.SET */
    ),
    delete: createReadonlyMethod(
      "delete"
      /* TriggerOpTypes.DELETE */
    ),
    clear: createReadonlyMethod(
      "clear"
      /* TriggerOpTypes.CLEAR */
    ),
    forEach: createForEach(true, false)
  };
  const shallowReadonlyInstrumentations2 = {
    get(key) {
      return get(this, key, true, true);
    },
    get size() {
      return size(this, true);
    },
    has(key) {
      return has.call(this, key, true);
    },
    add: createReadonlyMethod(
      "add"
      /* TriggerOpTypes.ADD */
    ),
    set: createReadonlyMethod(
      "set"
      /* TriggerOpTypes.SET */
    ),
    delete: createReadonlyMethod(
      "delete"
      /* TriggerOpTypes.DELETE */
    ),
    clear: createReadonlyMethod(
      "clear"
      /* TriggerOpTypes.CLEAR */
    ),
    forEach: createForEach(true, true)
  };
  const iteratorMethods = ["keys", "values", "entries", Symbol.iterator];
  iteratorMethods.forEach((method) => {
    mutableInstrumentations2[method] = createIterableMethod(method, false, false);
    readonlyInstrumentations2[method] = createIterableMethod(method, true, false);
    shallowInstrumentations2[method] = createIterableMethod(method, false, true);
    shallowReadonlyInstrumentations2[method] = createIterableMethod(method, true, true);
  });
  return [
    mutableInstrumentations2,
    readonlyInstrumentations2,
    shallowInstrumentations2,
    shallowReadonlyInstrumentations2
  ];
}
const [mutableInstrumentations, readonlyInstrumentations, shallowInstrumentations, shallowReadonlyInstrumentations] = /* @__PURE__ */ createInstrumentations();
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = shallow ? isReadonly2 ? shallowReadonlyInstrumentations : shallowInstrumentations : isReadonly2 ? readonlyInstrumentations : mutableInstrumentations;
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function getTargetType(value) {
  return value[
    "__v_skip"
    /* ReactiveFlags.SKIP */
  ] || !Object.isExtensible(value) ? 0 : targetTypeMap(toRawType(value));
}
function reactive(target) {
  if (isReadonly(target)) {
    return target;
  }
  return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
}
function shallowReactive(target) {
  return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
}
function readonly(target) {
  return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target[
    "__v_raw"
    /* ReactiveFlags.RAW */
  ] && !(isReadonly2 && target[
    "__v_isReactive"
    /* ReactiveFlags.IS_REACTIVE */
  ])) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = getTargetType(target);
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
  proxyMap.set(target, proxy);
  return proxy;
}
function isReactive(value) {
  if (isReadonly(value)) {
    return isReactive(value[
      "__v_raw"
      /* ReactiveFlags.RAW */
    ]);
  }
  return !!(value && value[
    "__v_isReactive"
    /* ReactiveFlags.IS_REACTIVE */
  ]);
}
function isReadonly(value) {
  return !!(value && value[
    "__v_isReadonly"
    /* ReactiveFlags.IS_READONLY */
  ]);
}
function isShallow(value) {
  return !!(value && value[
    "__v_isShallow"
    /* ReactiveFlags.IS_SHALLOW */
  ]);
}
function isProxy(value) {
  return isReactive(value) || isReadonly(value);
}
function toRaw(observed) {
  const raw = observed && observed[
    "__v_raw"
    /* ReactiveFlags.RAW */
  ];
  return raw ? toRaw(raw) : observed;
}
function markRaw(value) {
  def(value, "__v_skip", true);
  return value;
}
const toReactive = (value) => isObject(value) ? reactive(value) : value;
const toReadonly = (value) => isObject(value) ? readonly(value) : value;
function trackRefValue(ref2) {
  if (shouldTrack && activeEffect) {
    ref2 = toRaw(ref2);
    {
      trackEffects(ref2.dep || (ref2.dep = createDep()));
    }
  }
}
function triggerRefValue(ref2, newVal) {
  ref2 = toRaw(ref2);
  const dep = ref2.dep;
  if (dep) {
    {
      triggerEffects(dep);
    }
  }
}
function isRef(r) {
  return !!(r && r.__v_isRef === true);
}
function ref(value) {
  return createRef(value, false);
}
function shallowRef(value) {
  return createRef(value, true);
}
function createRef(rawValue, shallow) {
  if (isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, __v_isShallow) {
    this.__v_isShallow = __v_isShallow;
    this.dep = void 0;
    this.__v_isRef = true;
    this._rawValue = __v_isShallow ? value : toRaw(value);
    this._value = __v_isShallow ? value : toReactive(value);
  }
  get value() {
    trackRefValue(this);
    return this._value;
  }
  set value(newVal) {
    const useDirectValue = this.__v_isShallow || isShallow(newVal) || isReadonly(newVal);
    newVal = useDirectValue ? newVal : toRaw(newVal);
    if (hasChanged(newVal, this._rawValue)) {
      this._rawValue = newVal;
      this._value = useDirectValue ? newVal : toReactive(newVal);
      triggerRefValue(this);
    }
  }
}
function unref(ref2) {
  return isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (isRef(oldValue) && !isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
function toRefs(object) {
  const ret = isArray$1(object) ? new Array(object.length) : {};
  for (const key in object) {
    ret[key] = toRef(object, key);
  }
  return ret;
}
class ObjectRefImpl {
  constructor(_object, _key, _defaultValue) {
    this._object = _object;
    this._key = _key;
    this._defaultValue = _defaultValue;
    this.__v_isRef = true;
  }
  get value() {
    const val = this._object[this._key];
    return val === void 0 ? this._defaultValue : val;
  }
  set value(newVal) {
    this._object[this._key] = newVal;
  }
  get dep() {
    return getDepFromReactive(toRaw(this._object), this._key);
  }
}
function toRef(object, key, defaultValue) {
  const val = object[key];
  return isRef(val) ? val : new ObjectRefImpl(object, key, defaultValue);
}
var _a$1;
class ComputedRefImpl {
  constructor(getter, _setter, isReadonly2, isSSR) {
    this._setter = _setter;
    this.dep = void 0;
    this.__v_isRef = true;
    this[_a$1] = false;
    this._dirty = true;
    this.effect = new ReactiveEffect(getter, () => {
      if (!this._dirty) {
        this._dirty = true;
        triggerRefValue(this);
      }
    });
    this.effect.computed = this;
    this.effect.active = this._cacheable = !isSSR;
    this[
      "__v_isReadonly"
      /* ReactiveFlags.IS_READONLY */
    ] = isReadonly2;
  }
  get value() {
    const self2 = toRaw(this);
    trackRefValue(self2);
    if (self2._dirty || !self2._cacheable) {
      self2._dirty = false;
      self2._value = self2.effect.run();
    }
    return self2._value;
  }
  set value(newValue) {
    this._setter(newValue);
  }
}
_a$1 = "__v_isReadonly";
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  const onlyGetter = isFunction(getterOrOptions);
  if (onlyGetter) {
    getter = getterOrOptions;
    setter = NOOP;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, onlyGetter || !setter, isSSR);
  return cRef;
}
function warn(msg, ...args) {
  return;
}
function callWithErrorHandling(fn, instance, type, args) {
  let res;
  try {
    res = args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
  return res;
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type);
      });
    }
    return res;
  }
  const values = [];
  for (let i = 0; i < fn.length; i++) {
    values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
  }
  return values;
}
function handleError(err, instance, type, throwInDev = true) {
  const contextVNode = instance ? instance.vnode : null;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = type;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    const appErrorHandler = instance.appContext.config.errorHandler;
    if (appErrorHandler) {
      callWithErrorHandling(appErrorHandler, null, 10, [err, exposedInstance, errorInfo]);
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev);
}
function logError(err, type, contextVNode, throwInDev = true) {
  {
    console.error(err);
  }
}
let isFlushing = false;
let isFlushPending = false;
const queue = [];
let flushIndex = 0;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
}
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJobId = getId(queue[middle]);
    middleJobId < id ? start = middle + 1 : end = middle;
  }
  return start;
}
function queueJob(job) {
  if (!queue.length || !queue.includes(job, isFlushing && job.allowRecurse ? flushIndex + 1 : flushIndex)) {
    if (job.id == null) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(job.id), 0, job);
    }
    queueFlush();
  }
}
function queueFlush() {
  if (!isFlushing && !isFlushPending) {
    isFlushPending = true;
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function invalidateJob(job) {
  const i = queue.indexOf(job);
  if (i > flushIndex) {
    queue.splice(i, 1);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray$1(cb)) {
    if (!activePostFlushCbs || !activePostFlushCbs.includes(cb, cb.allowRecurse ? postFlushIndex + 1 : postFlushIndex)) {
      pendingPostFlushCbs.push(cb);
    }
  } else {
    pendingPostFlushCbs.push(...cb);
  }
  queueFlush();
}
function flushPreFlushCbs(seen, i = isFlushing ? flushIndex + 1 : 0) {
  for (; i < queue.length; i++) {
    const cb = queue[i];
    if (cb && cb.pre) {
      queue.splice(i, 1);
      i--;
      cb();
    }
  }
}
function flushPostFlushCbs(seen) {
  if (pendingPostFlushCbs.length) {
    const deduped = [...new Set(pendingPostFlushCbs)];
    pendingPostFlushCbs.length = 0;
    if (activePostFlushCbs) {
      activePostFlushCbs.push(...deduped);
      return;
    }
    activePostFlushCbs = deduped;
    activePostFlushCbs.sort((a, b) => getId(a) - getId(b));
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      activePostFlushCbs[postFlushIndex]();
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
const getId = (job) => job.id == null ? Infinity : job.id;
const comparator = (a, b) => {
  const diff = getId(a) - getId(b);
  if (diff === 0) {
    if (a.pre && !b.pre)
      return -1;
    if (b.pre && !a.pre)
      return 1;
  }
  return diff;
};
function flushJobs(seen) {
  isFlushPending = false;
  isFlushing = true;
  queue.sort(comparator);
  const check = NOOP;
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && job.active !== false) {
        if (false)
          ;
        callWithErrorHandling(
          job,
          null,
          14
          /* ErrorCodes.SCHEDULER */
        );
      }
    }
  } finally {
    flushIndex = 0;
    queue.length = 0;
    flushPostFlushCbs();
    isFlushing = false;
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted)
    return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modelArg = isModelListener2 && event.slice(7);
  if (modelArg && modelArg in props) {
    const modifiersKey = `${modelArg === "modelValue" ? "model" : modelArg}Modifiers`;
    const { number, trim } = props[modifiersKey] || EMPTY_OBJ;
    if (trim) {
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    }
    if (number) {
      args = rawArgs.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(handler, instance, 6, args);
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(onceHandler, instance, 6, args);
  }
}
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray$1(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2).replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function pushScopeId(id) {
  currentScopeId = id;
}
function popScopeId() {
  currentScopeId = null;
}
function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx)
    return fn;
  if (fn._n) {
    return fn;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    let res;
    try {
      res = fn(...args);
    } finally {
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const { type: Component, vnode, proxy, withProxy, props, propsOptions: [propsOptions], slots, attrs, emit: emit2, render, renderCache, data, setupState, ctx, inheritAttrs } = instance;
  let result;
  let fallthroughAttrs;
  const prev = setCurrentRenderingInstance(instance);
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      result = normalizeVNode(render.call(proxyToUse, proxyToUse, renderCache, props, setupState, data, ctx));
      fallthroughAttrs = attrs;
    } else {
      const render2 = Component;
      if (false)
        ;
      result = normalizeVNode(render2.length > 1 ? render2(props, false ? {
        get attrs() {
          markAttrsAccessed();
          return attrs;
        },
        slots,
        emit: emit2
      } : { attrs, slots, emit: emit2 }) : render2(
        props,
        null
        /* we know it doesn't need it */
      ));
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(
      err,
      instance,
      1
      /* ErrorCodes.RENDER_FUNCTION */
    );
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(fallthroughAttrs, propsOptions);
        }
        root = cloneVNode(root, fallthroughAttrs);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    root.transition = vnode.transition;
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i = 0; i < dynamicProps.length; i++) {
        const key = dynamicProps[i];
        if (nextProps[key] !== prevProps[key] && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i = 0; i < nextKeys.length; i++) {
    const key = nextKeys[i];
    if (nextProps[key] !== prevProps[key] && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function updateHOCHostEl({ vnode, parent }, el) {
  while (parent && parent.subTree === vnode) {
    (vnode = parent.vnode).el = el;
    parent = parent.parent;
  }
}
const isSuspense = (type) => type.__isSuspense;
function queueEffectWithSuspense(fn, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray$1(fn)) {
      suspense.effects.push(...fn);
    } else {
      suspense.effects.push(fn);
    }
  } else {
    queuePostFlushCb(fn);
  }
}
function provide(key, value) {
  if (!currentInstance)
    ;
  else {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = currentInstance || currentRenderingInstance;
  if (instance) {
    const provides = instance.parent == null ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance.proxy) : defaultValue;
    } else
      ;
  }
}
function watchEffect(effect, options) {
  return doWatch(effect, null, options);
}
const INITIAL_WATCHER_VALUE = {};
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, { immediate, deep, flush, onTrack, onTrigger } = EMPTY_OBJ) {
  const instance = getCurrentScope() === (currentInstance === null || currentInstance === void 0 ? void 0 : currentInstance.scope) ? currentInstance : null;
  let getter;
  let forceTrigger = false;
  let isMultiSource = false;
  if (isRef(source)) {
    getter = () => source.value;
    forceTrigger = isShallow(source);
  } else if (isReactive(source)) {
    getter = () => source;
    deep = true;
  } else if (isArray$1(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => isReactive(s) || isShallow(s));
    getter = () => source.map((s) => {
      if (isRef(s)) {
        return s.value;
      } else if (isReactive(s)) {
        return traverse(s);
      } else if (isFunction(s)) {
        return callWithErrorHandling(
          s,
          instance,
          2
          /* ErrorCodes.WATCH_GETTER */
        );
      } else
        ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = () => callWithErrorHandling(
        source,
        instance,
        2
        /* ErrorCodes.WATCH_GETTER */
      );
    } else {
      getter = () => {
        if (instance && instance.isUnmounted) {
          return;
        }
        if (cleanup) {
          cleanup();
        }
        return callWithAsyncErrorHandling(source, instance, 3, [onCleanup]);
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    getter = () => traverse(baseGetter());
  }
  let cleanup;
  let onCleanup = (fn) => {
    cleanup = effect.onStop = () => {
      callWithErrorHandling(
        fn,
        instance,
        4
        /* ErrorCodes.WATCH_CLEANUP */
      );
    };
  };
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    onCleanup = NOOP;
    if (!cb) {
      getter();
    } else if (immediate) {
      callWithAsyncErrorHandling(cb, instance, 3, [
        getter(),
        isMultiSource ? [] : void 0,
        onCleanup
      ]);
    }
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else {
      return NOOP;
    }
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = () => {
    if (!effect.active) {
      return;
    }
    if (cb) {
      const newValue = effect.run();
      if (deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue)) || false) {
        if (cleanup) {
          cleanup();
        }
        callWithAsyncErrorHandling(cb, instance, 3, [
          newValue,
          // pass undefined as the old value when it's changed for the first time
          oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
          onCleanup
        ]);
        oldValue = newValue;
      }
    } else {
      effect.run();
    }
  };
  job.allowRecurse = !!cb;
  let scheduler;
  if (flush === "sync") {
    scheduler = job;
  } else if (flush === "post") {
    scheduler = () => queuePostRenderEffect(job, instance && instance.suspense);
  } else {
    job.pre = true;
    if (instance)
      job.id = instance.uid;
    scheduler = () => queueJob(job);
  }
  const effect = new ReactiveEffect(getter, scheduler);
  if (cb) {
    if (immediate) {
      job();
    } else {
      oldValue = effect.run();
    }
  } else if (flush === "post") {
    queuePostRenderEffect(effect.run.bind(effect), instance && instance.suspense);
  } else {
    effect.run();
  }
  const unwatch = () => {
    effect.stop();
    if (instance && instance.scope) {
      remove(instance.scope.effects, effect);
    }
  };
  if (ssrCleanup)
    ssrCleanup.push(unwatch);
  return unwatch;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const cur = currentInstance;
  setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  if (cur) {
    setCurrentInstance(cur);
  } else {
    unsetCurrentInstance();
  }
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i = 0; i < segments.length && cur; i++) {
      cur = cur[segments[i]];
    }
    return cur;
  };
}
function traverse(value, seen) {
  if (!isObject(value) || value[
    "__v_skip"
    /* ReactiveFlags.SKIP */
  ]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Set();
  if (seen.has(value)) {
    return value;
  }
  seen.add(value);
  if (isRef(value)) {
    traverse(value.value, seen);
  } else if (isArray$1(value)) {
    for (let i = 0; i < value.length; i++) {
      traverse(value[i], seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, seen);
    });
  } else if (isPlainObject$1(value)) {
    for (const key in value) {
      traverse(value[key], seen);
    }
  }
  return value;
}
function useTransitionState() {
  const state = {
    isMounted: false,
    isLeaving: false,
    isUnmounting: false,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  onMounted(() => {
    state.isMounted = true;
  });
  onBeforeUnmount(() => {
    state.isUnmounting = true;
  });
  return state;
}
const TransitionHookValidator = [Function, Array];
const BaseTransitionImpl = {
  name: `BaseTransition`,
  props: {
    mode: String,
    appear: Boolean,
    persisted: Boolean,
    // enter
    onBeforeEnter: TransitionHookValidator,
    onEnter: TransitionHookValidator,
    onAfterEnter: TransitionHookValidator,
    onEnterCancelled: TransitionHookValidator,
    // leave
    onBeforeLeave: TransitionHookValidator,
    onLeave: TransitionHookValidator,
    onAfterLeave: TransitionHookValidator,
    onLeaveCancelled: TransitionHookValidator,
    // appear
    onBeforeAppear: TransitionHookValidator,
    onAppear: TransitionHookValidator,
    onAfterAppear: TransitionHookValidator,
    onAppearCancelled: TransitionHookValidator
  },
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state = useTransitionState();
    let prevTransitionKey;
    return () => {
      const children = slots.default && getTransitionRawChildren(slots.default(), true);
      if (!children || !children.length) {
        return;
      }
      let child = children[0];
      if (children.length > 1) {
        for (const c of children) {
          if (c.type !== Comment) {
            child = c;
            break;
          }
        }
      }
      const rawProps = toRaw(props);
      const { mode } = rawProps;
      if (state.isLeaving) {
        return emptyPlaceholder(child);
      }
      const innerChild = getKeepAliveChild(child);
      if (!innerChild) {
        return emptyPlaceholder(child);
      }
      const enterHooks = resolveTransitionHooks(innerChild, rawProps, state, instance);
      setTransitionHooks(innerChild, enterHooks);
      const oldChild = instance.subTree;
      const oldInnerChild = oldChild && getKeepAliveChild(oldChild);
      let transitionKeyChanged = false;
      const { getTransitionKey } = innerChild.type;
      if (getTransitionKey) {
        const key = getTransitionKey();
        if (prevTransitionKey === void 0) {
          prevTransitionKey = key;
        } else if (key !== prevTransitionKey) {
          prevTransitionKey = key;
          transitionKeyChanged = true;
        }
      }
      if (oldInnerChild && oldInnerChild.type !== Comment && (!isSameVNodeType(innerChild, oldInnerChild) || transitionKeyChanged)) {
        const leavingHooks = resolveTransitionHooks(oldInnerChild, rawProps, state, instance);
        setTransitionHooks(oldInnerChild, leavingHooks);
        if (mode === "out-in") {
          state.isLeaving = true;
          leavingHooks.afterLeave = () => {
            state.isLeaving = false;
            if (instance.update.active !== false) {
              instance.update();
            }
          };
          return emptyPlaceholder(child);
        } else if (mode === "in-out" && innerChild.type !== Comment) {
          leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
            const leavingVNodesCache = getLeavingNodesForType(state, oldInnerChild);
            leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
            el._leaveCb = () => {
              earlyRemove();
              el._leaveCb = void 0;
              delete enterHooks.delayedLeave;
            };
            enterHooks.delayedLeave = delayedLeave;
          };
        }
      }
      return child;
    };
  }
};
const BaseTransition = BaseTransitionImpl;
function getLeavingNodesForType(state, vnode) {
  const { leavingVNodes } = state;
  let leavingVNodesCache = leavingVNodes.get(vnode.type);
  if (!leavingVNodesCache) {
    leavingVNodesCache = /* @__PURE__ */ Object.create(null);
    leavingVNodes.set(vnode.type, leavingVNodesCache);
  }
  return leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state, instance) {
  const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
  const key = String(vnode.key);
  const leavingVNodesCache = getLeavingNodesForType(state, vnode);
  const callHook2 = (hook, args) => {
    hook && callWithAsyncErrorHandling(hook, instance, 9, args);
  };
  const callAsyncHook = (hook, args) => {
    const done = args[1];
    callHook2(hook, args);
    if (isArray$1(hook)) {
      if (hook.every((hook2) => hook2.length <= 1))
        done();
    } else if (hook.length <= 1) {
      done();
    }
  };
  const hooks = {
    mode,
    persisted,
    beforeEnter(el) {
      let hook = onBeforeEnter;
      if (!state.isMounted) {
        if (appear) {
          hook = onBeforeAppear || onBeforeEnter;
        } else {
          return;
        }
      }
      if (el._leaveCb) {
        el._leaveCb(
          true
          /* cancelled */
        );
      }
      const leavingVNode = leavingVNodesCache[key];
      if (leavingVNode && isSameVNodeType(vnode, leavingVNode) && leavingVNode.el._leaveCb) {
        leavingVNode.el._leaveCb();
      }
      callHook2(hook, [el]);
    },
    enter(el) {
      let hook = onEnter;
      let afterHook = onAfterEnter;
      let cancelHook = onEnterCancelled;
      if (!state.isMounted) {
        if (appear) {
          hook = onAppear || onEnter;
          afterHook = onAfterAppear || onAfterEnter;
          cancelHook = onAppearCancelled || onEnterCancelled;
        } else {
          return;
        }
      }
      let called = false;
      const done = el._enterCb = (cancelled) => {
        if (called)
          return;
        called = true;
        if (cancelled) {
          callHook2(cancelHook, [el]);
        } else {
          callHook2(afterHook, [el]);
        }
        if (hooks.delayedLeave) {
          hooks.delayedLeave();
        }
        el._enterCb = void 0;
      };
      if (hook) {
        callAsyncHook(hook, [el, done]);
      } else {
        done();
      }
    },
    leave(el, remove2) {
      const key2 = String(vnode.key);
      if (el._enterCb) {
        el._enterCb(
          true
          /* cancelled */
        );
      }
      if (state.isUnmounting) {
        return remove2();
      }
      callHook2(onBeforeLeave, [el]);
      let called = false;
      const done = el._leaveCb = (cancelled) => {
        if (called)
          return;
        called = true;
        remove2();
        if (cancelled) {
          callHook2(onLeaveCancelled, [el]);
        } else {
          callHook2(onAfterLeave, [el]);
        }
        el._leaveCb = void 0;
        if (leavingVNodesCache[key2] === vnode) {
          delete leavingVNodesCache[key2];
        }
      };
      leavingVNodesCache[key2] = vnode;
      if (onLeave) {
        callAsyncHook(onLeave, [el, done]);
      } else {
        done();
      }
    },
    clone(vnode2) {
      return resolveTransitionHooks(vnode2, props, state, instance);
    }
  };
  return hooks;
}
function emptyPlaceholder(vnode) {
  if (isKeepAlive(vnode)) {
    vnode = cloneVNode(vnode);
    vnode.children = null;
    return vnode;
  }
}
function getKeepAliveChild(vnode) {
  return isKeepAlive(vnode) ? vnode.children ? vnode.children[0] : void 0 : vnode;
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    setTransitionHooks(vnode.component.subTree, hooks);
  } else if (vnode.shapeFlag & 128) {
    vnode.ssContent.transition = hooks.clone(vnode.ssContent);
    vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
  } else {
    vnode.transition = hooks;
  }
}
function getTransitionRawChildren(children, keepComment = false, parentKey) {
  let ret = [];
  let keyedFragmentCount = 0;
  for (let i = 0; i < children.length; i++) {
    let child = children[i];
    const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
    if (child.type === Fragment) {
      if (child.patchFlag & 128)
        keyedFragmentCount++;
      ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
    } else if (keepComment || child.type !== Comment) {
      ret.push(key != null ? cloneVNode(child, { key }) : child);
    }
  }
  if (keyedFragmentCount > 1) {
    for (let i = 0; i < ret.length; i++) {
      ret[i].patchFlag = -2;
    }
  }
  return ret;
}
function defineComponent(options) {
  return isFunction(options) ? { setup: options, name: options.name } : options;
}
const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  onUnmounted(() => {
    remove(keepAliveRoot[type], injected);
  }, target);
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      if (target.isUnmounted) {
        return;
      }
      pauseTracking();
      setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      unsetCurrentInstance();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => (
  // post-create lifecycle registrations are noops during SSR (except for serverPrefetch)
  (!isInSSRComponentSetup || lifecycle === "sp") && injectHook(lifecycle, (...args) => hook(...args), target)
);
const onBeforeMount = createHook(
  "bm"
  /* LifecycleHooks.BEFORE_MOUNT */
);
const onMounted = createHook(
  "m"
  /* LifecycleHooks.MOUNTED */
);
const onBeforeUpdate = createHook(
  "bu"
  /* LifecycleHooks.BEFORE_UPDATE */
);
const onUpdated = createHook(
  "u"
  /* LifecycleHooks.UPDATED */
);
const onBeforeUnmount = createHook(
  "bum"
  /* LifecycleHooks.BEFORE_UNMOUNT */
);
const onUnmounted = createHook(
  "um"
  /* LifecycleHooks.UNMOUNTED */
);
const onServerPrefetch = createHook(
  "sp"
  /* LifecycleHooks.SERVER_PREFETCH */
);
const onRenderTriggered = createHook(
  "rtg"
  /* LifecycleHooks.RENDER_TRIGGERED */
);
const onRenderTracked = createHook(
  "rtc"
  /* LifecycleHooks.RENDER_TRACKED */
);
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
function withDirectives(vnode, directives) {
  const internalInstance = currentRenderingInstance;
  if (internalInstance === null) {
    return vnode;
  }
  const instance = getExposeProxy(internalInstance) || internalInstance.proxy;
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i = 0; i < directives.length; i++) {
    let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  const bindings = vnode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0; i < bindings.length; i++) {
    const binding = bindings[i];
    if (oldBindings) {
      binding.oldValue = oldBindings[i].value;
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        vnode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
const COMPONENTS = "components";
function resolveComponent(name, maybeSelfReference) {
  return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
}
const NULL_DYNAMIC_COMPONENT = Symbol();
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
  const instance = currentRenderingInstance || currentInstance;
  if (instance) {
    const Component = instance.type;
    if (type === COMPONENTS) {
      const selfName = getComponentName(
        Component,
        false
        /* do not include inferred name to avoid breaking existing code */
      );
      if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
        return Component;
      }
    }
    const res = (
      // local registration
      // check instance[type] first which is resolved for options API
      resolve(instance[type] || Component[type], name) || // global registration
      resolve(instance.appContext[type], name)
    );
    if (!res && maybeSelfReference) {
      return Component;
    }
    return res;
  }
}
function resolve(registry, name) {
  return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache && cache[index];
  if (isArray$1(source) || isString(source)) {
    ret = new Array(source.length);
    for (let i = 0, l = source.length; i < l; i++) {
      ret[i] = renderItem(source[i], i, void 0, cached && cached[i]);
    }
  } else if (typeof source === "number") {
    ret = new Array(source);
    for (let i = 0; i < source; i++) {
      ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(source, (item, i) => renderItem(item, i, void 0, cached && cached[i]));
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i];
        ret[i] = renderItem(source[key], key, i, cached && cached[i]);
      }
    }
  } else {
    ret = [];
  }
  if (cache) {
    cache[index] = ret;
  }
  return ret;
}
function renderSlot(slots, name, props = {}, fallback, noSlotted) {
  if (currentRenderingInstance.isCE || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.isCE) {
    if (name !== "default")
      props.name = name;
    return createVNode("slot", props, fallback && fallback());
  }
  let slot = slots[name];
  if (slot && slot._c) {
    slot._d = false;
  }
  openBlock();
  const validSlotContent = slot && ensureValidVNode(slot(props));
  const rendered = createBlock(
    Fragment,
    {
      key: props.key || // slot content array of a dynamic conditional slot may have a branch
      // key attached in the `createSlots` helper, respect that
      validSlotContent && validSlotContent.key || `_${name}`
    },
    validSlotContent || (fallback ? fallback() : []),
    validSlotContent && slots._ === 1 ? 64 : -2
    /* PatchFlags.BAIL */
  );
  if (!noSlotted && rendered.scopeId) {
    rendered.slotScopeIds = [rendered.scopeId + "-s"];
  }
  if (slot && slot._c) {
    slot._d = true;
  }
  return rendered;
}
function ensureValidVNode(vnodes) {
  return vnodes.some((child) => {
    if (!isVNode(child))
      return true;
    if (child.type === Comment)
      return false;
    if (child.type === Fragment && !ensureValidVNode(child.children))
      return false;
    return true;
  }) ? vnodes : null;
}
const getPublicInstance = (i) => {
  if (!i)
    return null;
  if (isStatefulComponent(i))
    return getExposeProxy(i) || i.proxy;
  return getPublicInstance(i.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => i.props,
    $attrs: (i) => i.attrs,
    $slots: (i) => i.slots,
    $refs: (i) => i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $emit: (i) => i.emit,
    $options: (i) => resolveMergedOptions(i),
    $forceUpdate: (i) => i.f || (i.f = () => queueJob(i.update)),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => instanceWatch.bind(i)
  })
);
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    let normalizedProps;
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (
        // only cache other properties when instance has declared (thus stable)
        // props
        (normalizedProps = instance.propsOptions[0]) && hasOwn(normalizedProps, key)
      ) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance, "get", key);
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else
      ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({ _: { data, setupState, accessCache, ctx, appContext, propsOptions } }, key) {
    let normalizedProps;
    return !!accessCache[key] || data !== EMPTY_OBJ && hasOwn(data, key) || hasSetupBinding(setupState, key) || (normalizedProps = propsOptions[0]) && hasOwn(normalizedProps, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
let shouldCacheAccess = true;
function applyOptions(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook$1(
      options.beforeCreate,
      instance,
      "bc"
      /* LifecycleHooks.BEFORE_CREATE */
    );
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = null;
  if (injectOptions) {
    resolveInjections(injectOptions, ctx, checkDuplicateProperties, instance.appContext.config.unwrapInjectedRef);
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction(methodHandler)) {
        {
          ctx[key] = methodHandler.bind(publicThis);
        }
      }
    }
  }
  if (dataOptions) {
    const data = dataOptions.call(publicThis, publicThis);
    if (!isObject(data))
      ;
    else {
      instance.data = reactive(data);
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get2 = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      const set2 = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
      const c = computed({
        get: get2,
        set: set2
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c.value,
        set: (v) => c.value = v
      });
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  if (provideOptions) {
    const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
    Reflect.ownKeys(provides).forEach((key) => {
      provide(key, provides[key]);
    });
  }
  if (created) {
    callHook$1(
      created,
      instance,
      "c"
      /* LifecycleHooks.CREATED */
    );
  }
  function registerLifecycleHook(register, hook) {
    if (isArray$1(hook)) {
      hook.forEach((_hook) => register(_hook.bind(publicThis)));
    } else if (hook) {
      register(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray$1(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render && instance.render === NOOP) {
    instance.render = render;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components)
    instance.components = components;
  if (directives)
    instance.directives = directives;
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP, unwrapRef = false) {
  if (isArray$1(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
          /* treat default function as factory */
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (isRef(injected)) {
      if (unwrapRef) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => injected.value,
          set: (v) => injected.value = v
        });
      } else {
        ctx[key] = injected;
      }
    } else {
      ctx[key] = injected;
    }
  }
}
function callHook$1(hook, instance, type) {
  callWithAsyncErrorHandling(isArray$1(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy), instance, type);
}
function createWatcher(raw, ctx, publicThis, key) {
  const getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString(raw)) {
    const handler = ctx[raw];
    if (isFunction(handler)) {
      watch(getter, handler);
    }
  } else if (isFunction(raw)) {
    watch(getter, raw.bind(publicThis));
  } else if (isObject(raw)) {
    if (isArray$1(raw)) {
      raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
    } else {
      const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction(handler)) {
        watch(getter, handler, raw);
      }
    }
  } else
    ;
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const { mixins: globalMixins, optionsCache: cache, config: { optionMergeStrategies } } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    {
      resolved = base;
    }
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach((m) => mergeOptions$1(resolved, m, optionMergeStrategies, true));
    }
    mergeOptions$1(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions$1(to, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions$1(to, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach((m) => mergeOptions$1(to, m, strats, true));
  }
  for (const key in from) {
    if (asMixin && key === "expose")
      ;
    else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to[key] = strat ? strat(to[key], from[key]) : from[key];
    }
  }
  return to;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeObjectOptions,
  emits: mergeObjectOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to, from) {
  if (!from) {
    return to;
  }
  if (!to) {
    return from;
  }
  return function mergedDataFn() {
    return extend(isFunction(to) ? to.call(this, this) : to, isFunction(from) ? from.call(this, this) : from);
  };
}
function mergeInject(to, from) {
  return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray$1(raw)) {
    const res = {};
    for (let i = 0; i < raw.length; i++) {
      res[raw[i]] = raw[i];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to, from) {
  return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
  return to ? extend(extend(/* @__PURE__ */ Object.create(null), to), from) : from;
}
function mergeWatchOptions(to, from) {
  if (!to)
    return from;
  if (!from)
    return to;
  const merged = extend(/* @__PURE__ */ Object.create(null), to);
  for (const key in from) {
    merged[key] = mergeAsArray(to[key], from[key]);
  }
  return merged;
}
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = {};
  def(attrs, InternalObjectKey, 1);
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const { props, attrs, vnode: { patchFlag } } = instance;
  const rawCurrentProps = toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16)
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i = 0; i < propsToUpdate.length; i++) {
        let key = propsToUpdate[i];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
              /* isAbsent */
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
              /* isAbsent */
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance, "set", "$attrs");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i = 0; i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      props[key] = resolvePropValue(options, rawCurrentProps, key, castValues[key], instance, !hasOwn(castValues, key));
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(null, props);
          unsetCurrentInstance();
        }
      } else {
        value = defaultValue;
      }
    }
    if (opt[
      0
      /* BooleanFlags.shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* BooleanFlags.shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys] = normalizePropsOptions(raw2, appContext, true);
      extend(normalized, props);
      if (keys)
        needCastKeys.push(...keys);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray$1(raw)) {
    for (let i = 0; i < raw.length; i++) {
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray$1(opt) || isFunction(opt) ? { type: opt } : Object.assign({}, opt);
        if (prop) {
          const booleanIndex = getTypeIndex(Boolean, prop.type);
          const stringIndex = getTypeIndex(String, prop.type);
          prop[
            0
            /* BooleanFlags.shouldCast */
          ] = booleanIndex > -1;
          prop[
            1
            /* BooleanFlags.shouldCastTrue */
          ] = stringIndex < 0 || booleanIndex < stringIndex;
          if (booleanIndex > -1 || hasOwn(prop, "default")) {
            needCastKeys.push(normalizedKey);
          }
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$") {
    return true;
  }
  return false;
}
function getType(ctor) {
  const match = ctor && ctor.toString().match(/^\s*(function|class) (\w+)/);
  return match ? match[2] : ctor === null ? "null" : "";
}
function isSameType(a, b) {
  return getType(a) === getType(b);
}
function getTypeIndex(type, expectedTypes) {
  if (isArray$1(expectedTypes)) {
    return expectedTypes.findIndex((t) => isSameType(t, type));
  } else if (isFunction(expectedTypes)) {
    return isSameType(expectedTypes, type) ? 0 : -1;
  }
  return -1;
}
const isInternalKey = (key) => key[0] === "_" || key === "$stable";
const normalizeSlotValue = (value) => isArray$1(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot$1 = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false)
      ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key))
      continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot$1(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const initSlots = (instance, children) => {
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      instance.slots = toRaw(children);
      def(children, "_", type);
    } else {
      normalizeObjectSlots(children, instance.slots = {});
    }
  } else {
    instance.slots = {};
    if (children) {
      normalizeVNodeSlots(instance, children);
    }
  }
  def(instance.slots, InternalObjectKey, 1);
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        extend(slots, children);
        if (!optimized && type === 1) {
          delete slots._;
        }
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && !(key in deletionComparisonTarget)) {
        delete slots[key];
      }
    }
  }
};
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = Object.assign({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new Set();
    let isMounted = false;
    const app2 = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin))
          ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app2, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app2, ...options);
        } else
          ;
        return app2;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          }
        }
        return app2;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app2;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app2;
      },
      mount(rootContainer, isHydrate, isSVG) {
        if (!isMounted) {
          const vnode = createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (isHydrate && hydrate) {
            hydrate(vnode, rootContainer);
          } else {
            render(vnode, rootContainer, isSVG);
          }
          isMounted = true;
          app2._container = rootContainer;
          rootContainer.__vue_app__ = app2;
          return getExposeProxy(vnode.component) || vnode.component.proxy;
        }
      },
      unmount() {
        if (isMounted) {
          render(null, app2._container);
          delete app2._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app2;
      }
    };
    return app2;
  };
}
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray$1(rawRef)) {
    rawRef.forEach((r, i) => setRef(r, oldRawRef && (isArray$1(oldRawRef) ? oldRawRef[i] : oldRawRef), parentSuspense, vnode, isUnmount));
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getExposeProxy(vnode.component) || vnode.component.proxy : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref2 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  if (oldRef != null && oldRef !== ref2) {
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (hasOwn(setupState, oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (isRef(oldRef)) {
      oldRef.value = null;
    }
  }
  if (isFunction(ref2)) {
    callWithErrorHandling(ref2, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref2);
    const _isRef = isRef(ref2);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? hasOwn(setupState, ref2) ? setupState[ref2] : refs[ref2] : ref2.value;
          if (isUnmount) {
            isArray$1(existing) && remove(existing, refValue);
          } else {
            if (!isArray$1(existing)) {
              if (_isString) {
                refs[ref2] = [refValue];
                if (hasOwn(setupState, ref2)) {
                  setupState[ref2] = refs[ref2];
                }
              } else {
                ref2.value = [refValue];
                if (rawRef.k)
                  refs[rawRef.k] = ref2.value;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref2] = value;
          if (hasOwn(setupState, ref2)) {
            setupState[ref2] = value;
          }
        } else if (_isRef) {
          ref2.value = value;
          if (rawRef.k)
            refs[rawRef.k] = value;
        } else
          ;
      };
      if (value) {
        doSet.id = -1;
        queuePostRenderEffect(doSet, parentSuspense);
      } else {
        doSet();
      }
    }
  }
}
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const { insert: hostInsert, remove: hostRemove, patchProp: hostPatchProp, createElement: hostCreateElement, createText: hostCreateText, createComment: hostCreateComment, setText: hostSetText, setElementText: hostSetElementText, parentNode: hostParentNode, nextSibling: hostNextSibling, setScopeId: hostSetScopeId = NOOP, insertStaticContent: hostInsertStaticContent } = options;
  const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, isSVG = false, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
    if (n1 === n2) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n2)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n2.patchFlag === -2) {
      optimized = false;
      n2.dynamicChildren = null;
    }
    const { type, ref: ref2, shapeFlag } = n2;
    switch (type) {
      case Text:
        processText(n1, n2, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n2, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n2, container, anchor, isSVG);
        }
        break;
      case Fragment:
        processFragment(n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        break;
      default:
        if (shapeFlag & 1) {
          processElement(n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        } else if (shapeFlag & 6) {
          processComponent(n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        } else if (shapeFlag & 64) {
          type.process(n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized, internals);
        } else if (shapeFlag & 128) {
          type.process(n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized, internals);
        } else
          ;
    }
    if (ref2 != null && parentComponent) {
      setRef(ref2, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
    }
  };
  const processText = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(n2.el = hostCreateText(n2.children), container, anchor);
    } else {
      const el = n2.el = n1.el;
      if (n2.children !== n1.children) {
        hostSetText(el, n2.children);
      }
    }
  };
  const processCommentNode = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(n2.el = hostCreateComment(n2.children || ""), container, anchor);
    } else {
      n2.el = n1.el;
    }
  };
  const mountStaticNode = (n2, container, anchor, isSVG) => {
    [n2.el, n2.anchor] = hostInsertStaticContent(n2.children, container, anchor, isSVG, n2.el, n2.anchor);
  };
  const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostInsert(el, container, nextSibling);
      el = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el, anchor }) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostRemove(el);
      el = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    isSVG = isSVG || n2.type === "svg";
    if (n1 == null) {
      mountElement(n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
    } else {
      patchElement(n1, n2, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    let el;
    let vnodeHook;
    const { type, props, shapeFlag, transition, dirs } = vnode;
    el = vnode.el = hostCreateElement(vnode.type, isSVG, props && props.is, props);
    if (shapeFlag & 8) {
      hostSetElementText(el, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(vnode.children, el, null, parentComponent, parentSuspense, isSVG && type !== "foreignObject", slotScopeIds, optimized);
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el, key, null, props[key], isSVG, vnode.children, parentComponent, parentSuspense, unmountChildren);
        }
      }
      if ("value" in props) {
        hostPatchProp(el, "value", null, props.value);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
    if (needCallTransitionHooks) {
      transition.beforeEnter(el);
    }
    hostInsert(el, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        needCallTransitionHooks && transition.enter(el);
        dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
      }, parentSuspense);
    }
  };
  const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el, scopeId);
    }
    if (slotScopeIds) {
      for (let i = 0; i < slotScopeIds.length; i++) {
        hostSetScopeId(el, slotScopeIds[i]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree) {
        const parentVNode = parentComponent.vnode;
        setScopeId(el, parentVNode, parentVNode.scopeId, parentVNode.slotScopeIds, parentComponent.parent);
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized, start = 0) => {
    for (let i = start; i < children.length; i++) {
      const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
      patch(null, child, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
    }
  };
  const patchElement = (n1, n2, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    const el = n2.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n2;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n2.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    const areChildrenSVG = isSVG && n2.type !== "foreignObject";
    if (dynamicChildren) {
      patchBlockChildren(n1.dynamicChildren, dynamicChildren, el, parentComponent, parentSuspense, areChildrenSVG, slotScopeIds);
    } else if (!optimized) {
      patchChildren(n1, n2, el, null, parentComponent, parentSuspense, areChildrenSVG, slotScopeIds, false);
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el, n2, oldProps, newProps, parentComponent, parentSuspense, isSVG);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el, "class", null, newProps.class, isSVG);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el, "style", oldProps.style, newProps.style, isSVG);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n2.dynamicProps;
          for (let i = 0; i < propsToUpdate.length; i++) {
            const key = propsToUpdate[i];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el, key, prev, next, isSVG, n1.children, parentComponent, parentSuspense, unmountChildren);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n2.children) {
          hostSetElementText(el, n2.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el, n2, oldProps, newProps, parentComponent, parentSuspense, isSVG);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
        dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, isSVG, slotScopeIds) => {
    for (let i = 0; i < newChildren.length; i++) {
      const oldVNode = oldChildren[i];
      const newVNode = newChildren[i];
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldVNode.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64)) ? hostParentNode(oldVNode.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(oldVNode, newVNode, container, null, parentComponent, parentSuspense, isSVG, slotScopeIds, true);
    }
  };
  const patchProps = (el, vnode, oldProps, newProps, parentComponent, parentSuspense, isSVG) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(el, key, oldProps[key], null, isSVG, vnode.children, parentComponent, parentSuspense, unmountChildren);
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key))
          continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el, key, prev, next, isSVG, vnode.children, parentComponent, parentSuspense, unmountChildren);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el, "value", oldProps.value, newProps.value);
      }
    }
  };
  const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(n2.children, container, fragmentEndAnchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren) {
        patchBlockChildren(n1.dynamicChildren, dynamicChildren, container, parentComponent, parentSuspense, isSVG, slotScopeIds);
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n2.key != null || parentComponent && n2 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n2,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(n1, n2, container, fragmentEndAnchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
      }
    }
  };
  const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    n2.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n2.shapeFlag & 512) {
        parentComponent.ctx.activate(n2, container, anchor, isSVG, optimized);
      } else {
        mountComponent(n2, container, anchor, parentComponent, parentSuspense, isSVG, optimized);
      }
    } else {
      updateComponent(n1, n2, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, isSVG, optimized) => {
    const instance = initialVNode.component = createComponentInstance(initialVNode, parentComponent, parentSuspense);
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect);
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
      }
      return;
    }
    setupRenderEffect(instance, initialVNode, container, anchor, parentSuspense, isSVG, optimized);
  };
  const updateComponent = (n1, n2, optimized) => {
    const instance = n2.component = n1.component;
    if (shouldUpdateComponent(n1, n2, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        updateComponentPreRender(instance, n2, optimized);
        return;
      } else {
        instance.next = n2;
        invalidateJob(instance.update);
        instance.update();
      }
    } else {
      n2.el = n1.el;
      instance.vnode = n2;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, isSVG, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el, props } = initialVNode;
        const { bm, m, parent } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
        }
        toggleRecurse(instance, true);
        if (el && hydrateNode) {
          const hydrateSubTree = () => {
            instance.subTree = renderComponentRoot(instance);
            hydrateNode(el, instance.subTree, instance, parentSuspense, null);
          };
          if (isAsyncWrapperVNode) {
            initialVNode.type.__asyncLoader().then(
              // note: we are moving the render call into an async callback,
              // which means it won't track dependencies - but it's ok because
              // a server-rendered async wrapper is already in resolved state
              // and it will never need to change.
              () => !instance.isUnmounted && hydrateSubTree()
            );
          } else {
            hydrateSubTree();
          }
        } else {
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(null, subTree, container, anchor, instance, parentSuspense, isSVG);
          initialVNode.el = subTree.el;
        }
        if (m) {
          queuePostRenderEffect(m, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode), parentSuspense);
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u, parent, vnode } = instance;
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport
          hostParentNode(prevTree.el),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          isSVG
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u) {
          queuePostRenderEffect(u, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(() => invokeVNodeHook(vnodeHook, parent, next, vnode), parentSuspense);
        }
      }
    };
    const effect = instance.effect = new ReactiveEffect(
      componentUpdateFn,
      () => queueJob(update),
      instance.scope
      // track it in component's effect scope
    );
    const update = instance.update = () => effect.run();
    update.id = instance.uid;
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs();
    resetTracking();
  };
  const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c2 = n2.children;
    const { patchFlag, shapeFlag } = n2;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c2 !== c1) {
        hostSetElementText(container, c2);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(c1, c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c2 = c2 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c2.length;
    const commonLength = Math.min(oldLength, newLength);
    let i;
    for (i = 0; i < commonLength; i++) {
      const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      patch(c1[i], nextChild, container, null, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
    }
    if (oldLength > newLength) {
      unmountChildren(c1, parentComponent, parentSuspense, true, false, commonLength);
    } else {
      mountChildren(c2, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized, commonLength);
    }
  };
  const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized) => {
    let i = 0;
    const l2 = c2.length;
    let e1 = c1.length - 1;
    let e2 = l2 - 1;
    while (i <= e1 && i <= e2) {
      const n1 = c1[i];
      const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      if (isSameVNodeType(n1, n2)) {
        patch(n1, n2, container, null, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
      } else {
        break;
      }
      i++;
    }
    while (i <= e1 && i <= e2) {
      const n1 = c1[e1];
      const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
      if (isSameVNodeType(n1, n2)) {
        patch(n1, n2, container, null, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
      } else {
        break;
      }
      e1--;
      e2--;
    }
    if (i > e1) {
      if (i <= e2) {
        const nextPos = e2 + 1;
        const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
        while (i <= e2) {
          patch(null, c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]), container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
          i++;
        }
      }
    } else if (i > e2) {
      while (i <= e1) {
        unmount(c1[i], parentComponent, parentSuspense, true);
        i++;
      }
    } else {
      const s1 = i;
      const s2 = i;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i = s2; i <= e2; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i);
        }
      }
      let j;
      let patched = 0;
      const toBePatched = e2 - s2 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i = 0; i < toBePatched; i++)
        newIndexToOldIndexMap[i] = 0;
      for (i = s1; i <= e1; i++) {
        const prevChild = c1[i];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j = s2; j <= e2; j++) {
            if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
              newIndex = j;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s2] = i + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(prevChild, c2[newIndex], container, null, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j = increasingNewIndexSequence.length - 1;
      for (i = toBePatched - 1; i >= 0; i--) {
        const nextIndex = s2 + i;
        const nextChild = c2[nextIndex];
        const anchor = nextIndex + 1 < l2 ? c2[nextIndex + 1].el : parentAnchor;
        if (newIndexToOldIndexMap[i] === 0) {
          patch(null, nextChild, container, anchor, parentComponent, parentSuspense, isSVG, slotScopeIds, optimized);
        } else if (moved) {
          if (j < 0 || i !== increasingNewIndexSequence[j]) {
            move(
              nextChild,
              container,
              anchor,
              2
              /* MoveType.REORDER */
            );
          } else {
            j--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el, container, anchor);
      for (let i = 0; i < children.length; i++) {
        move(children[i], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition) {
      if (moveType === 0) {
        transition.beforeEnter(el);
        hostInsert(el, container, anchor);
        queuePostRenderEffect(() => transition.enter(el), parentSuspense);
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove3 = () => hostInsert(el, container, anchor);
        const performLeave = () => {
          leave(el, () => {
            remove3();
            afterLeave && afterLeave();
          });
        };
        if (delayLeave) {
          delayLeave(el, remove3, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const { type, props, ref: ref2, children, dynamicChildren, shapeFlag, patchFlag, dirs } = vnode;
    if (ref2 != null) {
      setRef(ref2, null, parentSuspense, vnode, true);
    }
    if (shapeFlag & 256) {
      parentComponent.ctx.deactivate(vnode);
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(vnode, parentComponent, parentSuspense, optimized, internals, doRemove);
      } else if (dynamicChildren && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(dynamicChildren, parentComponent, parentSuspense, false, true);
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el, anchor, transition } = vnode;
    if (type === Fragment) {
      {
        removeFragment(el, anchor);
      }
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      return;
    }
    const performRemove = () => {
      hostRemove(el);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const performLeave = () => leave(el, performRemove);
      if (delayLeave) {
        delayLeave(vnode.el, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, update, subTree, um } = instance;
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (update) {
      update.active = false;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    queuePostRenderEffect(() => {
      instance.isUnmounted = true;
    }, parentSuspense);
    if (parentSuspense && parentSuspense.pendingBranch && !parentSuspense.isUnmounted && instance.asyncDep && !instance.asyncResolved && instance.suspenseId === parentSuspense.pendingId) {
      parentSuspense.deps--;
      if (parentSuspense.deps === 0) {
        parentSuspense.resolve();
      }
    }
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
    for (let i = start; i < children.length; i++) {
      unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    return hostNextSibling(vnode.anchor || vnode.el);
  };
  const render = (vnode, container, isSVG) => {
    if (vnode == null) {
      if (container._vnode) {
        unmount(container._vnode, null, null, true);
      }
    } else {
      patch(container._vnode || null, vnode, container, null, null, null, isSVG);
    }
    flushPreFlushCbs();
    flushPostFlushCbs();
    container._vnode = vnode;
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  let hydrateNode;
  if (createHydrationFns) {
    [hydrate, hydrateNode] = createHydrationFns(internals);
  }
  return {
    render,
    hydrate,
    createApp: createAppAPI(render, hydrate)
  };
}
function toggleRecurse({ effect, update }, allowed) {
  effect.allowRecurse = update.allowRecurse = allowed;
}
function traverseStaticChildren(n1, n2, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n2.children;
  if (isArray$1(ch1) && isArray$1(ch2)) {
    for (let i = 0; i < ch1.length; i++) {
      const c1 = ch1[i];
      let c2 = ch2[i];
      if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
        if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
          c2 = ch2[i] = cloneIfMounted(ch2[i]);
          c2.el = c1.el;
        }
        if (!shallow)
          traverseStaticChildren(c1, c2);
      }
      if (c2.type === Text) {
        c2.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p2 = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0; i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p2[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI) {
          u = c + 1;
        } else {
          v = c;
        }
      }
      if (arrI < arr[result[u]]) {
        if (u > 0) {
          p2[i] = result[u - 1];
        }
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p2[v];
  }
  return result;
}
const isTeleport = (type) => type.__isTeleport;
const Fragment = Symbol(void 0);
const Text = Symbol(void 0);
const Comment = Symbol(void 0);
const Static = Symbol(void 0);
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value) {
  isBlockTreeEnabled += value;
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    true
    /* isBlock */
  ));
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(createVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    true
    /* isBlock: prevent a block from tracking itself */
  ));
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  return n1.type === n2.type && n1.key === n2.key;
}
const InternalObjectKey = `__vInternal`;
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({ ref: ref2, ref_key, ref_for }) => {
  return ref2 != null ? isString(ref2) || isRef(ref2) || isFunction(ref2) ? { i: currentRenderingInstance, r: ref2, k: ref_key, f: !!ref_for } : ref2 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      if (cloned.shapeFlag & 6) {
        currentBlock[currentBlock.indexOf(type)] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag |= -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (isProxy(style) && !isArray$1(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
}
function guardReactiveProps(props) {
  if (!props)
    return null;
  return isProxy(props) || InternalObjectKey in props ? extend({}, props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false) {
  const { props, ref: ref2, patchFlag, children } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref2 ? isArray$1(ref2) ? ref2.concat(normalizeRef(extraProps)) : [ref2, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref2,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition: vnode.transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce
  };
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
  const vnode = createVNode(Static, null, content);
  vnode.staticCount = numberOfNodes;
  return vnode;
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray$1(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (typeof child === "object") {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray$1(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !(InternalObjectKey in children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0; i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray$1(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = createAppContext();
let uid = 0;
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    next: null,
    subTree: null,
    effect: null,
    update: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
const setCurrentInstance = (instance) => {
  currentInstance = instance;
  instance.scope.on();
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  currentInstance = null;
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false) {
  isInSSRComponentSetup = isSSR;
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isInSSRComponentSetup = false;
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = markRaw(new Proxy(instance.ctx, PublicInstanceProxyHandlers));
  const { setup } = Component;
  if (setup) {
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    setCurrentInstance(instance);
    pauseTracking();
    const setupResult = callWithErrorHandling(setup, instance, 0, [instance.props, setupContext]);
    resetTracking();
    unsetCurrentInstance();
    if (isPromise(setupResult)) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          handleSetupResult(instance, resolvedResult, isSSR);
        }).catch((e) => {
          handleError(
            e,
            instance,
            0
            /* ErrorCodes.SETUP_FUNCTION */
          );
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult, isSSR);
    }
  } else {
    finishComponentSetup(instance, isSSR);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else
    ;
  finishComponentSetup(instance, isSSR);
}
let compile;
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    if (!isSSR && compile && !Component.render) {
      const template = Component.template || resolveMergedOptions(instance).template;
      if (template) {
        const { isCustomElement, compilerOptions } = instance.appContext.config;
        const { delimiters, compilerOptions: componentCompilerOptions } = Component;
        const finalCompilerOptions = extend(extend({
          isCustomElement,
          delimiters
        }, compilerOptions), componentCompilerOptions);
        Component.render = compile(template, finalCompilerOptions);
      }
    }
    instance.render = Component.render || NOOP;
  }
  {
    setCurrentInstance(instance);
    pauseTracking();
    applyOptions(instance);
    resetTracking();
    unsetCurrentInstance();
  }
}
function createAttrsProxy(instance) {
  return new Proxy(instance.attrs, {
    get(target, key) {
      track(instance, "get", "$attrs");
      return target[key];
    }
  });
}
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  let attrs;
  {
    return {
      get attrs() {
        return attrs || (attrs = createAttrsProxy(instance));
      },
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getExposeProxy(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  }
}
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  return computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
};
function h(type, propsOrChildren, children) {
  const l = arguments.length;
  if (l === 2) {
    if (isObject(propsOrChildren) && !isArray$1(propsOrChildren)) {
      if (isVNode(propsOrChildren)) {
        return createVNode(type, null, [propsOrChildren]);
      }
      return createVNode(type, propsOrChildren);
    } else {
      return createVNode(type, null, propsOrChildren);
    }
  } else {
    if (l > 3) {
      children = Array.prototype.slice.call(arguments, 2);
    } else if (l === 3 && isVNode(children)) {
      children = [children];
    }
    return createVNode(type, propsOrChildren, children);
  }
}
const ssrContextKey = Symbol(``);
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
const version = "3.2.47";
const svgNS = "http://www.w3.org/2000/svg";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
    }
  },
  createElement: (tag, isSVG, is, props) => {
    const el = isSVG ? doc.createElementNS(svgNS, tag) : doc.createElement(tag, is ? { is } : void 0);
    if (tag === "select" && props && props.multiple != null) {
      el.setAttribute("multiple", props.multiple);
    }
    return el;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el, text) => {
    el.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el, id) {
    el.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent, anchor, isSVG, start, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent.insertBefore(start.cloneNode(true), anchor);
        if (start === end || !(start = start.nextSibling))
          break;
      }
    } else {
      templateContainer.innerHTML = isSVG ? `<svg>${content}</svg>` : content;
      const template = templateContainer.content;
      if (isSVG) {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
    ];
  }
};
function patchClass(el, value, isSVG) {
  const transitionClasses = el._vtc;
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el.removeAttribute("class");
  } else if (isSVG) {
    el.setAttribute("class", value);
  } else {
    el.className = value;
  }
}
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  if (next && !isCssString) {
    if (prev && !isString(prev)) {
      for (const key in prev) {
        if (next[key] == null) {
          setStyle(style, key, "");
        }
      }
    }
    for (const key in next) {
      setStyle(style, key, next[key]);
    }
  } else {
    const currentDisplay = style.display;
    if (isCssString) {
      if (prev !== next) {
        style.cssText = next;
      }
    } else if (prev) {
      el.removeAttribute("style");
    }
    if ("_vod" in el) {
      style.display = currentDisplay;
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray$1(val)) {
    val.forEach((v) => setStyle(style, name, v));
  } else {
    if (val == null)
      val = "";
    if (name.startsWith("--")) {
      style.setProperty(name, val);
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i = 0; i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    const isBoolean = isSpecialBooleanAttr(key);
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(key, isBoolean ? "" : value);
    }
  }
}
function patchDOMProp(el, key, value, prevChildren, parentComponent, parentSuspense, unmountChildren) {
  if (key === "innerHTML" || key === "textContent") {
    if (prevChildren) {
      unmountChildren(prevChildren, parentComponent, parentSuspense);
    }
    el[key] = value == null ? "" : value;
    return;
  }
  if (key === "value" && el.tagName !== "PROGRESS" && // custom elements may use _value internally
  !el.tagName.includes("-")) {
    el._value = value;
    const newValue = value == null ? "" : value;
    if (el.value !== newValue || // #4956: always set for OPTION elements because its value falls back to
    // textContent if no value attribute is present. And setting .value for
    // OPTION has no side effect
    el.tagName === "OPTION") {
      el.value = newValue;
    }
    if (value == null) {
      el.removeAttribute(key);
    }
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e) {
  }
  needRemove && el.removeAttribute(key);
}
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
  el.removeEventListener(event, handler, options);
}
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
  const invokers = el._vei || (el._vei = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(nextValue, instance);
      addEventListener(el, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  if (optionsModifierRE.test(name)) {
    options = {};
    let m;
    while (m = name.match(optionsModifierRE)) {
      name = name.slice(0, name.length - m[0].length);
      options[m[0].toLowerCase()] = true;
    }
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e) => {
    if (!e._vts) {
      e._vts = Date.now();
    } else if (e._vts <= invoker.attached) {
      return;
    }
    callWithAsyncErrorHandling(patchStopImmediatePropagation(e, invoker.value), instance, 5, [e]);
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
function patchStopImmediatePropagation(e, value) {
  if (isArray$1(value)) {
    const originalStop = e.stopImmediatePropagation;
    e.stopImmediatePropagation = () => {
      originalStop.call(e);
      e._stopped = true;
    };
    return value.map((fn) => (e2) => !e2._stopped && fn && fn(e2));
  } else {
    return value;
  }
}
const nativeOnRE = /^on[a-z]/;
const patchProp = (el, key, prevValue, nextValue, isSVG = false, prevChildren, parentComponent, parentSuspense, unmountChildren) => {
  if (key === "class") {
    patchClass(el, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
    patchDOMProp(el, key, nextValue, prevChildren, parentComponent, parentSuspense, unmountChildren);
  } else {
    if (key === "true-value") {
      el._trueValue = nextValue;
    } else if (key === "false-value") {
      el._falseValue = nextValue;
    }
    patchAttr(el, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el && nativeOnRE.test(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el.tagName === "TEXTAREA") {
    return false;
  }
  if (nativeOnRE.test(key) && isString(value)) {
    return false;
  }
  return key in el;
}
const TRANSITION = "transition";
const ANIMATION = "animation";
const Transition = (props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots);
Transition.displayName = "Transition";
const DOMTransitionPropsValidators = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: true
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
};
Transition.props = /* @__PURE__ */ extend({}, BaseTransition.props, DOMTransitionPropsValidators);
const callHook = (hook, args = []) => {
  if (isArray$1(hook)) {
    hook.forEach((h2) => h2(...args));
  } else if (hook) {
    hook(...args);
  }
};
const hasExplicitCallback = (hook) => {
  return hook ? isArray$1(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
};
function resolveTransitionProps(rawProps) {
  const baseProps = {};
  for (const key in rawProps) {
    if (!(key in DOMTransitionPropsValidators)) {
      baseProps[key] = rawProps[key];
    }
  }
  if (rawProps.css === false) {
    return baseProps;
  }
  const { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps;
  const durations = normalizeDuration(duration);
  const enterDuration = durations && durations[0];
  const leaveDuration = durations && durations[1];
  const { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps;
  const finishEnter = (el, isAppear, done) => {
    removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
    removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
    done && done();
  };
  const finishLeave = (el, done) => {
    el._isLeaving = false;
    removeTransitionClass(el, leaveFromClass);
    removeTransitionClass(el, leaveToClass);
    removeTransitionClass(el, leaveActiveClass);
    done && done();
  };
  const makeEnterHook = (isAppear) => {
    return (el, done) => {
      const hook = isAppear ? onAppear : onEnter;
      const resolve2 = () => finishEnter(el, isAppear, done);
      callHook(hook, [el, resolve2]);
      nextFrame(() => {
        removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
        addTransitionClass(el, isAppear ? appearToClass : enterToClass);
        if (!hasExplicitCallback(hook)) {
          whenTransitionEnds(el, type, enterDuration, resolve2);
        }
      });
    };
  };
  return extend(baseProps, {
    onBeforeEnter(el) {
      callHook(onBeforeEnter, [el]);
      addTransitionClass(el, enterFromClass);
      addTransitionClass(el, enterActiveClass);
    },
    onBeforeAppear(el) {
      callHook(onBeforeAppear, [el]);
      addTransitionClass(el, appearFromClass);
      addTransitionClass(el, appearActiveClass);
    },
    onEnter: makeEnterHook(false),
    onAppear: makeEnterHook(true),
    onLeave(el, done) {
      el._isLeaving = true;
      const resolve2 = () => finishLeave(el, done);
      addTransitionClass(el, leaveFromClass);
      forceReflow();
      addTransitionClass(el, leaveActiveClass);
      nextFrame(() => {
        if (!el._isLeaving) {
          return;
        }
        removeTransitionClass(el, leaveFromClass);
        addTransitionClass(el, leaveToClass);
        if (!hasExplicitCallback(onLeave)) {
          whenTransitionEnds(el, type, leaveDuration, resolve2);
        }
      });
      callHook(onLeave, [el, resolve2]);
    },
    onEnterCancelled(el) {
      finishEnter(el, false);
      callHook(onEnterCancelled, [el]);
    },
    onAppearCancelled(el) {
      finishEnter(el, true);
      callHook(onAppearCancelled, [el]);
    },
    onLeaveCancelled(el) {
      finishLeave(el);
      callHook(onLeaveCancelled, [el]);
    }
  });
}
function normalizeDuration(duration) {
  if (duration == null) {
    return null;
  } else if (isObject(duration)) {
    return [NumberOf(duration.enter), NumberOf(duration.leave)];
  } else {
    const n = NumberOf(duration);
    return [n, n];
  }
}
function NumberOf(val) {
  const res = toNumber(val);
  return res;
}
function addTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
  (el._vtc || (el._vtc = /* @__PURE__ */ new Set())).add(cls);
}
function removeTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
  const { _vtc } = el;
  if (_vtc) {
    _vtc.delete(cls);
    if (!_vtc.size) {
      el._vtc = void 0;
    }
  }
}
function nextFrame(cb) {
  requestAnimationFrame(() => {
    requestAnimationFrame(cb);
  });
}
let endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve2) {
  const id = el._endId = ++endId;
  const resolveIfNotStale = () => {
    if (id === el._endId) {
      resolve2();
    }
  };
  if (explicitTimeout) {
    return setTimeout(resolveIfNotStale, explicitTimeout);
  }
  const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
  if (!type) {
    return resolve2();
  }
  const endEvent = type + "end";
  let ended = 0;
  const end = () => {
    el.removeEventListener(endEvent, onEnd);
    resolveIfNotStale();
  };
  const onEnd = (e) => {
    if (e.target === el && ++ended >= propCount) {
      end();
    }
  };
  setTimeout(() => {
    if (ended < propCount) {
      end();
    }
  }, timeout + 1);
  el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
  const styles = window.getComputedStyle(el);
  const getStyleProperties = (key) => (styles[key] || "").split(", ");
  const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
  const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
  const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
  const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
  const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
  const animationTimeout = getTimeout(animationDelays, animationDurations);
  let type = null;
  let timeout = 0;
  let propCount = 0;
  if (expectedType === TRANSITION) {
    if (transitionTimeout > 0) {
      type = TRANSITION;
      timeout = transitionTimeout;
      propCount = transitionDurations.length;
    }
  } else if (expectedType === ANIMATION) {
    if (animationTimeout > 0) {
      type = ANIMATION;
      timeout = animationTimeout;
      propCount = animationDurations.length;
    }
  } else {
    timeout = Math.max(transitionTimeout, animationTimeout);
    type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
    propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
  }
  const hasTransform = type === TRANSITION && /\b(transform|all)(,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
  return {
    type,
    timeout,
    propCount,
    hasTransform
  };
}
function getTimeout(delays, durations) {
  while (delays.length < durations.length) {
    delays = delays.concat(delays);
  }
  return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
  return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
}
function forceReflow() {
  return document.body.offsetHeight;
}
const getModelAssigner = (vnode) => {
  const fn = vnode.props["onUpdate:modelValue"] || false;
  return isArray$1(fn) ? (value) => invokeArrayFns(fn, value) : fn;
};
function onCompositionStart(e) {
  e.target.composing = true;
}
function onCompositionEnd(e) {
  const target = e.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } }, vnode) {
    el._assign = getModelAssigner(vnode);
    const castToNumber = number || vnode.props && vnode.props.type === "number";
    addEventListener(el, lazy ? "change" : "input", (e) => {
      if (e.target.composing)
        return;
      let domValue = el.value;
      if (trim) {
        domValue = domValue.trim();
      }
      if (castToNumber) {
        domValue = looseToNumber(domValue);
      }
      el._assign(domValue);
    });
    if (trim) {
      addEventListener(el, "change", () => {
        el.value = el.value.trim();
      });
    }
    if (!lazy) {
      addEventListener(el, "compositionstart", onCompositionStart);
      addEventListener(el, "compositionend", onCompositionEnd);
      addEventListener(el, "change", onCompositionEnd);
    }
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(el, { value }) {
    el.value = value == null ? "" : value;
  },
  beforeUpdate(el, { value, modifiers: { lazy, trim, number } }, vnode) {
    el._assign = getModelAssigner(vnode);
    if (el.composing)
      return;
    if (document.activeElement === el && el.type !== "range") {
      if (lazy) {
        return;
      }
      if (trim && el.value.trim() === value) {
        return;
      }
      if ((number || el.type === "number") && looseToNumber(el.value) === value) {
        return;
      }
    }
    const newValue = value == null ? "" : value;
    if (el.value !== newValue) {
      el.value = newValue;
    }
  }
};
const vModelCheckbox = {
  // #4096 array checkboxes need to be deep traversed
  deep: true,
  created(el, _, vnode) {
    el._assign = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      const modelValue = el._modelValue;
      const elementValue = getValue(el);
      const checked = el.checked;
      const assign2 = el._assign;
      if (isArray$1(modelValue)) {
        const index = looseIndexOf(modelValue, elementValue);
        const found = index !== -1;
        if (checked && !found) {
          assign2(modelValue.concat(elementValue));
        } else if (!checked && found) {
          const filtered = [...modelValue];
          filtered.splice(index, 1);
          assign2(filtered);
        }
      } else if (isSet(modelValue)) {
        const cloned = new Set(modelValue);
        if (checked) {
          cloned.add(elementValue);
        } else {
          cloned.delete(elementValue);
        }
        assign2(cloned);
      } else {
        assign2(getCheckboxValue(el, checked));
      }
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: setChecked,
  beforeUpdate(el, binding, vnode) {
    el._assign = getModelAssigner(vnode);
    setChecked(el, binding, vnode);
  }
};
function setChecked(el, { value, oldValue }, vnode) {
  el._modelValue = value;
  if (isArray$1(value)) {
    el.checked = looseIndexOf(value, vnode.props.value) > -1;
  } else if (isSet(value)) {
    el.checked = value.has(vnode.props.value);
  } else if (value !== oldValue) {
    el.checked = looseEqual(value, getCheckboxValue(el, true));
  }
}
const vModelRadio = {
  created(el, { value }, vnode) {
    el.checked = looseEqual(value, vnode.props.value);
    el._assign = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      el._assign(getValue(el));
    });
  },
  beforeUpdate(el, { value, oldValue }, vnode) {
    el._assign = getModelAssigner(vnode);
    if (value !== oldValue) {
      el.checked = looseEqual(value, vnode.props.value);
    }
  }
};
const vModelSelect = {
  // <select multiple> value need to be deep traversed
  deep: true,
  created(el, { value, modifiers: { number } }, vnode) {
    const isSetModel = isSet(value);
    addEventListener(el, "change", () => {
      const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map((o) => number ? looseToNumber(getValue(o)) : getValue(o));
      el._assign(el.multiple ? isSetModel ? new Set(selectedVal) : selectedVal : selectedVal[0]);
    });
    el._assign = getModelAssigner(vnode);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(el, { value }) {
    setSelected(el, value);
  },
  beforeUpdate(el, _binding, vnode) {
    el._assign = getModelAssigner(vnode);
  },
  updated(el, { value }) {
    setSelected(el, value);
  }
};
function setSelected(el, value) {
  const isMultiple = el.multiple;
  if (isMultiple && !isArray$1(value) && !isSet(value)) {
    return;
  }
  for (let i = 0, l = el.options.length; i < l; i++) {
    const option = el.options[i];
    const optionValue = getValue(option);
    if (isMultiple) {
      if (isArray$1(value)) {
        option.selected = looseIndexOf(value, optionValue) > -1;
      } else {
        option.selected = value.has(optionValue);
      }
    } else {
      if (looseEqual(getValue(option), value)) {
        if (el.selectedIndex !== i)
          el.selectedIndex = i;
        return;
      }
    }
  }
  if (!isMultiple && el.selectedIndex !== -1) {
    el.selectedIndex = -1;
  }
}
function getValue(el) {
  return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
  const key = checked ? "_trueValue" : "_falseValue";
  return key in el ? el[key] : checked;
}
const vModelDynamic = {
  created(el, binding, vnode) {
    callModelHook(el, binding, vnode, null, "created");
  },
  mounted(el, binding, vnode) {
    callModelHook(el, binding, vnode, null, "mounted");
  },
  beforeUpdate(el, binding, vnode, prevVNode) {
    callModelHook(el, binding, vnode, prevVNode, "beforeUpdate");
  },
  updated(el, binding, vnode, prevVNode) {
    callModelHook(el, binding, vnode, prevVNode, "updated");
  }
};
function resolveDynamicModel(tagName, type) {
  switch (tagName) {
    case "SELECT":
      return vModelSelect;
    case "TEXTAREA":
      return vModelText;
    default:
      switch (type) {
        case "checkbox":
          return vModelCheckbox;
        case "radio":
          return vModelRadio;
        default:
          return vModelText;
      }
  }
}
function callModelHook(el, binding, vnode, prevVNode, hook) {
  const modelToUse = resolveDynamicModel(el.tagName, vnode.props && vnode.props.type);
  const fn = modelToUse[hook];
  fn && fn(el, binding, vnode, prevVNode);
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
};
const withModifiers = (fn, modifiers) => {
  return (event, ...args) => {
    for (let i = 0; i < modifiers.length; i++) {
      const guard = modifierGuards[modifiers[i]];
      if (guard && guard(event, modifiers))
        return;
    }
    return fn(event, ...args);
  };
};
const vShow = {
  beforeMount(el, { value }, { transition }) {
    el._vod = el.style.display === "none" ? "" : el.style.display;
    if (transition && value) {
      transition.beforeEnter(el);
    } else {
      setDisplay(el, value);
    }
  },
  mounted(el, { value }, { transition }) {
    if (transition && value) {
      transition.enter(el);
    }
  },
  updated(el, { value, oldValue }, { transition }) {
    if (!value === !oldValue)
      return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el);
        setDisplay(el, true);
        transition.enter(el);
      } else {
        transition.leave(el, () => {
          setDisplay(el, false);
        });
      }
    } else {
      setDisplay(el, value);
    }
  },
  beforeUnmount(el, { value }) {
    setDisplay(el, value);
  }
};
function setDisplay(el, value) {
  el.style.display = value ? el._vod : "none";
}
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const createApp = (...args) => {
  const app2 = ensureRenderer().createApp(...args);
  const { mount } = app2;
  app2.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container)
      return;
    const component = app2._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    container.innerHTML = "";
    const proxy = mount(container, false, container instanceof SVGElement);
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app2;
};
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
var isVue2 = false;
/*!
  * pinia v2.0.33
  * (c) 2023 Eduardo San Martin Morote
  * @license MIT
  */
let activePinia;
const setActivePinia = (pinia) => activePinia = pinia;
const piniaSymbol = (
  /* istanbul ignore next */
  Symbol()
);
function isPlainObject(o) {
  return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
}
var MutationType;
(function(MutationType2) {
  MutationType2["direct"] = "direct";
  MutationType2["patchObject"] = "patch object";
  MutationType2["patchFunction"] = "patch function";
})(MutationType || (MutationType = {}));
function createPinia() {
  const scope = effectScope(true);
  const state = scope.run(() => ref({}));
  let _p = [];
  let toBeInstalled = [];
  const pinia = markRaw({
    install(app2) {
      setActivePinia(pinia);
      {
        pinia._a = app2;
        app2.provide(piniaSymbol, pinia);
        app2.config.globalProperties.$pinia = pinia;
        toBeInstalled.forEach((plugin) => _p.push(plugin));
        toBeInstalled = [];
      }
    },
    use(plugin) {
      if (!this._a && !isVue2) {
        toBeInstalled.push(plugin);
      } else {
        _p.push(plugin);
      }
      return this;
    },
    _p,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: scope,
    _s: /* @__PURE__ */ new Map(),
    state
  });
  return pinia;
}
const noop$1 = () => {
};
function addSubscription(subscriptions, callback, detached, onCleanup = noop$1) {
  subscriptions.push(callback);
  const removeSubscription = () => {
    const idx = subscriptions.indexOf(callback);
    if (idx > -1) {
      subscriptions.splice(idx, 1);
      onCleanup();
    }
  };
  if (!detached && getCurrentScope()) {
    onScopeDispose(removeSubscription);
  }
  return removeSubscription;
}
function triggerSubscriptions(subscriptions, ...args) {
  subscriptions.slice().forEach((callback) => {
    callback(...args);
  });
}
function mergeReactiveObjects(target, patchToApply) {
  if (target instanceof Map && patchToApply instanceof Map) {
    patchToApply.forEach((value, key) => target.set(key, value));
  }
  if (target instanceof Set && patchToApply instanceof Set) {
    patchToApply.forEach(target.add, target);
  }
  for (const key in patchToApply) {
    if (!patchToApply.hasOwnProperty(key))
      continue;
    const subPatch = patchToApply[key];
    const targetValue = target[key];
    if (isPlainObject(targetValue) && isPlainObject(subPatch) && target.hasOwnProperty(key) && !isRef(subPatch) && !isReactive(subPatch)) {
      target[key] = mergeReactiveObjects(targetValue, subPatch);
    } else {
      target[key] = subPatch;
    }
  }
  return target;
}
const skipHydrateSymbol = (
  /* istanbul ignore next */
  Symbol()
);
function shouldHydrate(obj) {
  return !isPlainObject(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
}
const { assign: assign$1 } = Object;
function isComputed(o) {
  return !!(isRef(o) && o.effect);
}
function createOptionsStore(id, options, pinia, hot) {
  const { state, actions, getters } = options;
  const initialState = pinia.state.value[id];
  let store;
  function setup() {
    if (!initialState && true) {
      {
        pinia.state.value[id] = state ? state() : {};
      }
    }
    const localState = toRefs(pinia.state.value[id]);
    return assign$1(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
      computedGetters[name] = markRaw(computed(() => {
        setActivePinia(pinia);
        const store2 = pinia._s.get(id);
        return getters[name].call(store2, store2);
      }));
      return computedGetters;
    }, {}));
  }
  store = createSetupStore(id, setup, options, pinia, hot, true);
  return store;
}
function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
  let scope;
  const optionsForPlugin = assign$1({ actions: {} }, options);
  const $subscribeOptions = {
    deep: true
    // flush: 'post',
  };
  let isListening;
  let isSyncListening;
  let subscriptions = markRaw([]);
  let actionSubscriptions = markRaw([]);
  let debuggerEvents;
  const initialState = pinia.state.value[$id];
  if (!isOptionsStore && !initialState && true) {
    {
      pinia.state.value[$id] = {};
    }
  }
  ref({});
  let activeListener;
  function $patch(partialStateOrMutator) {
    let subscriptionMutation;
    isListening = isSyncListening = false;
    if (typeof partialStateOrMutator === "function") {
      partialStateOrMutator(pinia.state.value[$id]);
      subscriptionMutation = {
        type: MutationType.patchFunction,
        storeId: $id,
        events: debuggerEvents
      };
    } else {
      mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
      subscriptionMutation = {
        type: MutationType.patchObject,
        payload: partialStateOrMutator,
        storeId: $id,
        events: debuggerEvents
      };
    }
    const myListenerId = activeListener = Symbol();
    nextTick().then(() => {
      if (activeListener === myListenerId) {
        isListening = true;
      }
    });
    isSyncListening = true;
    triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
  }
  const $reset = isOptionsStore ? function $reset2() {
    const { state } = options;
    const newState = state ? state() : {};
    this.$patch(($state) => {
      assign$1($state, newState);
    });
  } : (
    /* istanbul ignore next */
    noop$1
  );
  function $dispose() {
    scope.stop();
    subscriptions = [];
    actionSubscriptions = [];
    pinia._s.delete($id);
  }
  function wrapAction(name, action) {
    return function() {
      setActivePinia(pinia);
      const args = Array.from(arguments);
      const afterCallbackList = [];
      const onErrorCallbackList = [];
      function after(callback) {
        afterCallbackList.push(callback);
      }
      function onError(callback) {
        onErrorCallbackList.push(callback);
      }
      triggerSubscriptions(actionSubscriptions, {
        args,
        name,
        store,
        after,
        onError
      });
      let ret;
      try {
        ret = action.apply(this && this.$id === $id ? this : store, args);
      } catch (error) {
        triggerSubscriptions(onErrorCallbackList, error);
        throw error;
      }
      if (ret instanceof Promise) {
        return ret.then((value) => {
          triggerSubscriptions(afterCallbackList, value);
          return value;
        }).catch((error) => {
          triggerSubscriptions(onErrorCallbackList, error);
          return Promise.reject(error);
        });
      }
      triggerSubscriptions(afterCallbackList, ret);
      return ret;
    };
  }
  const partialStore = {
    _p: pinia,
    // _s: scope,
    $id,
    $onAction: addSubscription.bind(null, actionSubscriptions),
    $patch,
    $reset,
    $subscribe(callback, options2 = {}) {
      const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
      const stopWatcher = scope.run(() => watch(() => pinia.state.value[$id], (state) => {
        if (options2.flush === "sync" ? isSyncListening : isListening) {
          callback({
            storeId: $id,
            type: MutationType.direct,
            events: debuggerEvents
          }, state);
        }
      }, assign$1({}, $subscribeOptions, options2)));
      return removeSubscription;
    },
    $dispose
  };
  const store = reactive(partialStore);
  pinia._s.set($id, store);
  const setupStore = pinia._e.run(() => {
    scope = effectScope();
    return scope.run(() => setup());
  });
  for (const key in setupStore) {
    const prop = setupStore[key];
    if (isRef(prop) && !isComputed(prop) || isReactive(prop)) {
      if (!isOptionsStore) {
        if (initialState && shouldHydrate(prop)) {
          if (isRef(prop)) {
            prop.value = initialState[key];
          } else {
            mergeReactiveObjects(prop, initialState[key]);
          }
        }
        {
          pinia.state.value[$id][key] = prop;
        }
      }
    } else if (typeof prop === "function") {
      const actionValue = wrapAction(key, prop);
      {
        setupStore[key] = actionValue;
      }
      optionsForPlugin.actions[key] = prop;
    } else
      ;
  }
  {
    assign$1(store, setupStore);
    assign$1(toRaw(store), setupStore);
  }
  Object.defineProperty(store, "$state", {
    get: () => pinia.state.value[$id],
    set: (state) => {
      $patch(($state) => {
        assign$1($state, state);
      });
    }
  });
  pinia._p.forEach((extender) => {
    {
      assign$1(store, scope.run(() => extender({
        store,
        app: pinia._a,
        pinia,
        options: optionsForPlugin
      })));
    }
  });
  if (initialState && isOptionsStore && options.hydrate) {
    options.hydrate(store.$state, initialState);
  }
  isListening = true;
  isSyncListening = true;
  return store;
}
function defineStore(idOrOptions, setup, setupOptions) {
  let id;
  let options;
  const isSetupStore = typeof setup === "function";
  if (typeof idOrOptions === "string") {
    id = idOrOptions;
    options = isSetupStore ? setupOptions : setup;
  } else {
    options = idOrOptions;
    id = idOrOptions.id;
  }
  function useStore(pinia, hot) {
    const currentInstance2 = getCurrentInstance();
    pinia = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    pinia || currentInstance2 && inject(piniaSymbol, null);
    if (pinia)
      setActivePinia(pinia);
    pinia = activePinia;
    if (!pinia._s.has(id)) {
      if (isSetupStore) {
        createSetupStore(id, setup, options, pinia);
      } else {
        createOptionsStore(id, options, pinia);
      }
    }
    const store = pinia._s.get(id);
    return store;
  }
  useStore.$id = id;
  return useStore;
}
/*!
  * vue-router v4.1.6
  * (c) 2022 Eduardo San Martin Morote
  * @license MIT
  */
const isBrowser = typeof window !== "undefined";
function isESModule(obj) {
  return obj.__esModule || obj[Symbol.toStringTag] === "Module";
}
const assign = Object.assign;
function applyToParams(fn, params) {
  const newParams = {};
  for (const key in params) {
    const value = params[key];
    newParams[key] = isArray(value) ? value.map(fn) : fn(value);
  }
  return newParams;
}
const noop = () => {
};
const isArray = Array.isArray;
const TRAILING_SLASH_RE = /\/$/;
const removeTrailingSlash = (path) => path.replace(TRAILING_SLASH_RE, "");
function parseURL(parseQuery2, location2, currentLocation = "/") {
  let path, query = {}, searchString = "", hash = "";
  const hashPos = location2.indexOf("#");
  let searchPos = location2.indexOf("?");
  if (hashPos < searchPos && hashPos >= 0) {
    searchPos = -1;
  }
  if (searchPos > -1) {
    path = location2.slice(0, searchPos);
    searchString = location2.slice(searchPos + 1, hashPos > -1 ? hashPos : location2.length);
    query = parseQuery2(searchString);
  }
  if (hashPos > -1) {
    path = path || location2.slice(0, hashPos);
    hash = location2.slice(hashPos, location2.length);
  }
  path = resolveRelativePath(path != null ? path : location2, currentLocation);
  return {
    fullPath: path + (searchString && "?") + searchString + hash,
    path,
    query,
    hash
  };
}
function stringifyURL(stringifyQuery2, location2) {
  const query = location2.query ? stringifyQuery2(location2.query) : "";
  return location2.path + (query && "?") + query + (location2.hash || "");
}
function stripBase(pathname, base) {
  if (!base || !pathname.toLowerCase().startsWith(base.toLowerCase()))
    return pathname;
  return pathname.slice(base.length) || "/";
}
function isSameRouteLocation(stringifyQuery2, a, b) {
  const aLastIndex = a.matched.length - 1;
  const bLastIndex = b.matched.length - 1;
  return aLastIndex > -1 && aLastIndex === bLastIndex && isSameRouteRecord(a.matched[aLastIndex], b.matched[bLastIndex]) && isSameRouteLocationParams(a.params, b.params) && stringifyQuery2(a.query) === stringifyQuery2(b.query) && a.hash === b.hash;
}
function isSameRouteRecord(a, b) {
  return (a.aliasOf || a) === (b.aliasOf || b);
}
function isSameRouteLocationParams(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length)
    return false;
  for (const key in a) {
    if (!isSameRouteLocationParamsValue(a[key], b[key]))
      return false;
  }
  return true;
}
function isSameRouteLocationParamsValue(a, b) {
  return isArray(a) ? isEquivalentArray(a, b) : isArray(b) ? isEquivalentArray(b, a) : a === b;
}
function isEquivalentArray(a, b) {
  return isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function resolveRelativePath(to, from) {
  if (to.startsWith("/"))
    return to;
  if (!to)
    return from;
  const fromSegments = from.split("/");
  const toSegments = to.split("/");
  let position = fromSegments.length - 1;
  let toPosition;
  let segment;
  for (toPosition = 0; toPosition < toSegments.length; toPosition++) {
    segment = toSegments[toPosition];
    if (segment === ".")
      continue;
    if (segment === "..") {
      if (position > 1)
        position--;
    } else
      break;
  }
  return fromSegments.slice(0, position).join("/") + "/" + toSegments.slice(toPosition - (toPosition === toSegments.length ? 1 : 0)).join("/");
}
var NavigationType;
(function(NavigationType2) {
  NavigationType2["pop"] = "pop";
  NavigationType2["push"] = "push";
})(NavigationType || (NavigationType = {}));
var NavigationDirection;
(function(NavigationDirection2) {
  NavigationDirection2["back"] = "back";
  NavigationDirection2["forward"] = "forward";
  NavigationDirection2["unknown"] = "";
})(NavigationDirection || (NavigationDirection = {}));
function normalizeBase(base) {
  if (!base) {
    if (isBrowser) {
      const baseEl = document.querySelector("base");
      base = baseEl && baseEl.getAttribute("href") || "/";
      base = base.replace(/^\w+:\/\/[^\/]+/, "");
    } else {
      base = "/";
    }
  }
  if (base[0] !== "/" && base[0] !== "#")
    base = "/" + base;
  return removeTrailingSlash(base);
}
const BEFORE_HASH_RE = /^[^#]+#/;
function createHref(base, location2) {
  return base.replace(BEFORE_HASH_RE, "#") + location2;
}
function getElementPosition(el, offset) {
  const docRect = document.documentElement.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();
  return {
    behavior: offset.behavior,
    left: elRect.left - docRect.left - (offset.left || 0),
    top: elRect.top - docRect.top - (offset.top || 0)
  };
}
const computeScrollPosition = () => ({
  left: window.pageXOffset,
  top: window.pageYOffset
});
function scrollToPosition(position) {
  let scrollToOptions;
  if ("el" in position) {
    const positionEl = position.el;
    const isIdSelector = typeof positionEl === "string" && positionEl.startsWith("#");
    const el = typeof positionEl === "string" ? isIdSelector ? document.getElementById(positionEl.slice(1)) : document.querySelector(positionEl) : positionEl;
    if (!el) {
      return;
    }
    scrollToOptions = getElementPosition(el, position);
  } else {
    scrollToOptions = position;
  }
  if ("scrollBehavior" in document.documentElement.style)
    window.scrollTo(scrollToOptions);
  else {
    window.scrollTo(scrollToOptions.left != null ? scrollToOptions.left : window.pageXOffset, scrollToOptions.top != null ? scrollToOptions.top : window.pageYOffset);
  }
}
function getScrollKey(path, delta) {
  const position = history.state ? history.state.position - delta : -1;
  return position + path;
}
const scrollPositions = /* @__PURE__ */ new Map();
function saveScrollPosition(key, scrollPosition) {
  scrollPositions.set(key, scrollPosition);
}
function getSavedScrollPosition(key) {
  const scroll = scrollPositions.get(key);
  scrollPositions.delete(key);
  return scroll;
}
let createBaseLocation = () => location.protocol + "//" + location.host;
function createCurrentLocation(base, location2) {
  const { pathname, search, hash } = location2;
  const hashPos = base.indexOf("#");
  if (hashPos > -1) {
    let slicePos = hash.includes(base.slice(hashPos)) ? base.slice(hashPos).length : 1;
    let pathFromHash = hash.slice(slicePos);
    if (pathFromHash[0] !== "/")
      pathFromHash = "/" + pathFromHash;
    return stripBase(pathFromHash, "");
  }
  const path = stripBase(pathname, base);
  return path + search + hash;
}
function useHistoryListeners(base, historyState, currentLocation, replace) {
  let listeners = [];
  let teardowns = [];
  let pauseState = null;
  const popStateHandler = ({ state }) => {
    const to = createCurrentLocation(base, location);
    const from = currentLocation.value;
    const fromState = historyState.value;
    let delta = 0;
    if (state) {
      currentLocation.value = to;
      historyState.value = state;
      if (pauseState && pauseState === from) {
        pauseState = null;
        return;
      }
      delta = fromState ? state.position - fromState.position : 0;
    } else {
      replace(to);
    }
    listeners.forEach((listener) => {
      listener(currentLocation.value, from, {
        delta,
        type: NavigationType.pop,
        direction: delta ? delta > 0 ? NavigationDirection.forward : NavigationDirection.back : NavigationDirection.unknown
      });
    });
  };
  function pauseListeners() {
    pauseState = currentLocation.value;
  }
  function listen(callback) {
    listeners.push(callback);
    const teardown = () => {
      const index = listeners.indexOf(callback);
      if (index > -1)
        listeners.splice(index, 1);
    };
    teardowns.push(teardown);
    return teardown;
  }
  function beforeUnloadListener() {
    const { history: history2 } = window;
    if (!history2.state)
      return;
    history2.replaceState(assign({}, history2.state, { scroll: computeScrollPosition() }), "");
  }
  function destroy() {
    for (const teardown of teardowns)
      teardown();
    teardowns = [];
    window.removeEventListener("popstate", popStateHandler);
    window.removeEventListener("beforeunload", beforeUnloadListener);
  }
  window.addEventListener("popstate", popStateHandler);
  window.addEventListener("beforeunload", beforeUnloadListener);
  return {
    pauseListeners,
    listen,
    destroy
  };
}
function buildState(back, current, forward, replaced = false, computeScroll = false) {
  return {
    back,
    current,
    forward,
    replaced,
    position: window.history.length,
    scroll: computeScroll ? computeScrollPosition() : null
  };
}
function useHistoryStateNavigation(base) {
  const { history: history2, location: location2 } = window;
  const currentLocation = {
    value: createCurrentLocation(base, location2)
  };
  const historyState = { value: history2.state };
  if (!historyState.value) {
    changeLocation(currentLocation.value, {
      back: null,
      current: currentLocation.value,
      forward: null,
      // the length is off by one, we need to decrease it
      position: history2.length - 1,
      replaced: true,
      // don't add a scroll as the user may have an anchor, and we want
      // scrollBehavior to be triggered without a saved position
      scroll: null
    }, true);
  }
  function changeLocation(to, state, replace2) {
    const hashIndex = base.indexOf("#");
    const url = hashIndex > -1 ? (location2.host && document.querySelector("base") ? base : base.slice(hashIndex)) + to : createBaseLocation() + base + to;
    try {
      history2[replace2 ? "replaceState" : "pushState"](state, "", url);
      historyState.value = state;
    } catch (err) {
      {
        console.error(err);
      }
      location2[replace2 ? "replace" : "assign"](url);
    }
  }
  function replace(to, data) {
    const state = assign({}, history2.state, buildState(
      historyState.value.back,
      // keep back and forward entries but override current position
      to,
      historyState.value.forward,
      true
    ), data, { position: historyState.value.position });
    changeLocation(to, state, true);
    currentLocation.value = to;
  }
  function push(to, data) {
    const currentState = assign(
      {},
      // use current history state to gracefully handle a wrong call to
      // history.replaceState
      // https://github.com/vuejs/router/issues/366
      historyState.value,
      history2.state,
      {
        forward: to,
        scroll: computeScrollPosition()
      }
    );
    changeLocation(currentState.current, currentState, true);
    const state = assign({}, buildState(currentLocation.value, to, null), { position: currentState.position + 1 }, data);
    changeLocation(to, state, false);
    currentLocation.value = to;
  }
  return {
    location: currentLocation,
    state: historyState,
    push,
    replace
  };
}
function createWebHistory(base) {
  base = normalizeBase(base);
  const historyNavigation = useHistoryStateNavigation(base);
  const historyListeners = useHistoryListeners(base, historyNavigation.state, historyNavigation.location, historyNavigation.replace);
  function go(delta, triggerListeners = true) {
    if (!triggerListeners)
      historyListeners.pauseListeners();
    history.go(delta);
  }
  const routerHistory = assign({
    // it's overridden right after
    location: "",
    base,
    go,
    createHref: createHref.bind(null, base)
  }, historyNavigation, historyListeners);
  Object.defineProperty(routerHistory, "location", {
    enumerable: true,
    get: () => historyNavigation.location.value
  });
  Object.defineProperty(routerHistory, "state", {
    enumerable: true,
    get: () => historyNavigation.state.value
  });
  return routerHistory;
}
function createWebHashHistory(base) {
  base = location.host ? base || location.pathname + location.search : "";
  if (!base.includes("#"))
    base += "#";
  return createWebHistory(base);
}
function isRouteLocation(route) {
  return typeof route === "string" || route && typeof route === "object";
}
function isRouteName(name) {
  return typeof name === "string" || typeof name === "symbol";
}
const START_LOCATION_NORMALIZED = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
const NavigationFailureSymbol = Symbol("");
var NavigationFailureType;
(function(NavigationFailureType2) {
  NavigationFailureType2[NavigationFailureType2["aborted"] = 4] = "aborted";
  NavigationFailureType2[NavigationFailureType2["cancelled"] = 8] = "cancelled";
  NavigationFailureType2[NavigationFailureType2["duplicated"] = 16] = "duplicated";
})(NavigationFailureType || (NavigationFailureType = {}));
function createRouterError(type, params) {
  {
    return assign(new Error(), {
      type,
      [NavigationFailureSymbol]: true
    }, params);
  }
}
function isNavigationFailure(error, type) {
  return error instanceof Error && NavigationFailureSymbol in error && (type == null || !!(error.type & type));
}
const BASE_PARAM_PATTERN = "[^/]+?";
const BASE_PATH_PARSER_OPTIONS = {
  sensitive: false,
  strict: false,
  start: true,
  end: true
};
const REGEX_CHARS_RE = /[.+*?^${}()[\]/\\]/g;
function tokensToParser(segments, extraOptions) {
  const options = assign({}, BASE_PATH_PARSER_OPTIONS, extraOptions);
  const score = [];
  let pattern = options.start ? "^" : "";
  const keys = [];
  for (const segment of segments) {
    const segmentScores = segment.length ? [] : [
      90
      /* PathScore.Root */
    ];
    if (options.strict && !segment.length)
      pattern += "/";
    for (let tokenIndex = 0; tokenIndex < segment.length; tokenIndex++) {
      const token = segment[tokenIndex];
      let subSegmentScore = 40 + (options.sensitive ? 0.25 : 0);
      if (token.type === 0) {
        if (!tokenIndex)
          pattern += "/";
        pattern += token.value.replace(REGEX_CHARS_RE, "\\$&");
        subSegmentScore += 40;
      } else if (token.type === 1) {
        const { value, repeatable, optional, regexp } = token;
        keys.push({
          name: value,
          repeatable,
          optional
        });
        const re2 = regexp ? regexp : BASE_PARAM_PATTERN;
        if (re2 !== BASE_PARAM_PATTERN) {
          subSegmentScore += 10;
          try {
            new RegExp(`(${re2})`);
          } catch (err) {
            throw new Error(`Invalid custom RegExp for param "${value}" (${re2}): ` + err.message);
          }
        }
        let subPattern = repeatable ? `((?:${re2})(?:/(?:${re2}))*)` : `(${re2})`;
        if (!tokenIndex)
          subPattern = // avoid an optional / if there are more segments e.g. /:p?-static
          // or /:p?-:p2
          optional && segment.length < 2 ? `(?:/${subPattern})` : "/" + subPattern;
        if (optional)
          subPattern += "?";
        pattern += subPattern;
        subSegmentScore += 20;
        if (optional)
          subSegmentScore += -8;
        if (repeatable)
          subSegmentScore += -20;
        if (re2 === ".*")
          subSegmentScore += -50;
      }
      segmentScores.push(subSegmentScore);
    }
    score.push(segmentScores);
  }
  if (options.strict && options.end) {
    const i = score.length - 1;
    score[i][score[i].length - 1] += 0.7000000000000001;
  }
  if (!options.strict)
    pattern += "/?";
  if (options.end)
    pattern += "$";
  else if (options.strict)
    pattern += "(?:/|$)";
  const re = new RegExp(pattern, options.sensitive ? "" : "i");
  function parse(path) {
    const match = path.match(re);
    const params = {};
    if (!match)
      return null;
    for (let i = 1; i < match.length; i++) {
      const value = match[i] || "";
      const key = keys[i - 1];
      params[key.name] = value && key.repeatable ? value.split("/") : value;
    }
    return params;
  }
  function stringify(params) {
    let path = "";
    let avoidDuplicatedSlash = false;
    for (const segment of segments) {
      if (!avoidDuplicatedSlash || !path.endsWith("/"))
        path += "/";
      avoidDuplicatedSlash = false;
      for (const token of segment) {
        if (token.type === 0) {
          path += token.value;
        } else if (token.type === 1) {
          const { value, repeatable, optional } = token;
          const param = value in params ? params[value] : "";
          if (isArray(param) && !repeatable) {
            throw new Error(`Provided param "${value}" is an array but it is not repeatable (* or + modifiers)`);
          }
          const text = isArray(param) ? param.join("/") : param;
          if (!text) {
            if (optional) {
              if (segment.length < 2) {
                if (path.endsWith("/"))
                  path = path.slice(0, -1);
                else
                  avoidDuplicatedSlash = true;
              }
            } else
              throw new Error(`Missing required param "${value}"`);
          }
          path += text;
        }
      }
    }
    return path || "/";
  }
  return {
    re,
    score,
    keys,
    parse,
    stringify
  };
}
function compareScoreArray(a, b) {
  let i = 0;
  while (i < a.length && i < b.length) {
    const diff = b[i] - a[i];
    if (diff)
      return diff;
    i++;
  }
  if (a.length < b.length) {
    return a.length === 1 && a[0] === 40 + 40 ? -1 : 1;
  } else if (a.length > b.length) {
    return b.length === 1 && b[0] === 40 + 40 ? 1 : -1;
  }
  return 0;
}
function comparePathParserScore(a, b) {
  let i = 0;
  const aScore = a.score;
  const bScore = b.score;
  while (i < aScore.length && i < bScore.length) {
    const comp = compareScoreArray(aScore[i], bScore[i]);
    if (comp)
      return comp;
    i++;
  }
  if (Math.abs(bScore.length - aScore.length) === 1) {
    if (isLastScoreNegative(aScore))
      return 1;
    if (isLastScoreNegative(bScore))
      return -1;
  }
  return bScore.length - aScore.length;
}
function isLastScoreNegative(score) {
  const last = score[score.length - 1];
  return score.length > 0 && last[last.length - 1] < 0;
}
const ROOT_TOKEN = {
  type: 0,
  value: ""
};
const VALID_PARAM_RE = /[a-zA-Z0-9_]/;
function tokenizePath(path) {
  if (!path)
    return [[]];
  if (path === "/")
    return [[ROOT_TOKEN]];
  if (!path.startsWith("/")) {
    throw new Error(`Invalid path "${path}"`);
  }
  function crash(message) {
    throw new Error(`ERR (${state})/"${buffer}": ${message}`);
  }
  let state = 0;
  let previousState = state;
  const tokens = [];
  let segment;
  function finalizeSegment() {
    if (segment)
      tokens.push(segment);
    segment = [];
  }
  let i = 0;
  let char;
  let buffer = "";
  let customRe = "";
  function consumeBuffer() {
    if (!buffer)
      return;
    if (state === 0) {
      segment.push({
        type: 0,
        value: buffer
      });
    } else if (state === 1 || state === 2 || state === 3) {
      if (segment.length > 1 && (char === "*" || char === "+"))
        crash(`A repeatable param (${buffer}) must be alone in its segment. eg: '/:ids+.`);
      segment.push({
        type: 1,
        value: buffer,
        regexp: customRe,
        repeatable: char === "*" || char === "+",
        optional: char === "*" || char === "?"
      });
    } else {
      crash("Invalid state to consume buffer");
    }
    buffer = "";
  }
  function addCharToBuffer() {
    buffer += char;
  }
  while (i < path.length) {
    char = path[i++];
    if (char === "\\" && state !== 2) {
      previousState = state;
      state = 4;
      continue;
    }
    switch (state) {
      case 0:
        if (char === "/") {
          if (buffer) {
            consumeBuffer();
          }
          finalizeSegment();
        } else if (char === ":") {
          consumeBuffer();
          state = 1;
        } else {
          addCharToBuffer();
        }
        break;
      case 4:
        addCharToBuffer();
        state = previousState;
        break;
      case 1:
        if (char === "(") {
          state = 2;
        } else if (VALID_PARAM_RE.test(char)) {
          addCharToBuffer();
        } else {
          consumeBuffer();
          state = 0;
          if (char !== "*" && char !== "?" && char !== "+")
            i--;
        }
        break;
      case 2:
        if (char === ")") {
          if (customRe[customRe.length - 1] == "\\")
            customRe = customRe.slice(0, -1) + char;
          else
            state = 3;
        } else {
          customRe += char;
        }
        break;
      case 3:
        consumeBuffer();
        state = 0;
        if (char !== "*" && char !== "?" && char !== "+")
          i--;
        customRe = "";
        break;
      default:
        crash("Unknown state");
        break;
    }
  }
  if (state === 2)
    crash(`Unfinished custom RegExp for param "${buffer}"`);
  consumeBuffer();
  finalizeSegment();
  return tokens;
}
function createRouteRecordMatcher(record, parent, options) {
  const parser = tokensToParser(tokenizePath(record.path), options);
  const matcher = assign(parser, {
    record,
    parent,
    // these needs to be populated by the parent
    children: [],
    alias: []
  });
  if (parent) {
    if (!matcher.record.aliasOf === !parent.record.aliasOf)
      parent.children.push(matcher);
  }
  return matcher;
}
function createRouterMatcher(routes, globalOptions) {
  const matchers = [];
  const matcherMap = /* @__PURE__ */ new Map();
  globalOptions = mergeOptions({ strict: false, end: true, sensitive: false }, globalOptions);
  function getRecordMatcher(name) {
    return matcherMap.get(name);
  }
  function addRoute(record, parent, originalRecord) {
    const isRootAdd = !originalRecord;
    const mainNormalizedRecord = normalizeRouteRecord(record);
    mainNormalizedRecord.aliasOf = originalRecord && originalRecord.record;
    const options = mergeOptions(globalOptions, record);
    const normalizedRecords = [
      mainNormalizedRecord
    ];
    if ("alias" in record) {
      const aliases = typeof record.alias === "string" ? [record.alias] : record.alias;
      for (const alias of aliases) {
        normalizedRecords.push(assign({}, mainNormalizedRecord, {
          // this allows us to hold a copy of the `components` option
          // so that async components cache is hold on the original record
          components: originalRecord ? originalRecord.record.components : mainNormalizedRecord.components,
          path: alias,
          // we might be the child of an alias
          aliasOf: originalRecord ? originalRecord.record : mainNormalizedRecord
          // the aliases are always of the same kind as the original since they
          // are defined on the same record
        }));
      }
    }
    let matcher;
    let originalMatcher;
    for (const normalizedRecord of normalizedRecords) {
      const { path } = normalizedRecord;
      if (parent && path[0] !== "/") {
        const parentPath = parent.record.path;
        const connectingSlash = parentPath[parentPath.length - 1] === "/" ? "" : "/";
        normalizedRecord.path = parent.record.path + (path && connectingSlash + path);
      }
      matcher = createRouteRecordMatcher(normalizedRecord, parent, options);
      if (originalRecord) {
        originalRecord.alias.push(matcher);
      } else {
        originalMatcher = originalMatcher || matcher;
        if (originalMatcher !== matcher)
          originalMatcher.alias.push(matcher);
        if (isRootAdd && record.name && !isAliasRecord(matcher))
          removeRoute(record.name);
      }
      if (mainNormalizedRecord.children) {
        const children = mainNormalizedRecord.children;
        for (let i = 0; i < children.length; i++) {
          addRoute(children[i], matcher, originalRecord && originalRecord.children[i]);
        }
      }
      originalRecord = originalRecord || matcher;
      if (matcher.record.components && Object.keys(matcher.record.components).length || matcher.record.name || matcher.record.redirect) {
        insertMatcher(matcher);
      }
    }
    return originalMatcher ? () => {
      removeRoute(originalMatcher);
    } : noop;
  }
  function removeRoute(matcherRef) {
    if (isRouteName(matcherRef)) {
      const matcher = matcherMap.get(matcherRef);
      if (matcher) {
        matcherMap.delete(matcherRef);
        matchers.splice(matchers.indexOf(matcher), 1);
        matcher.children.forEach(removeRoute);
        matcher.alias.forEach(removeRoute);
      }
    } else {
      const index = matchers.indexOf(matcherRef);
      if (index > -1) {
        matchers.splice(index, 1);
        if (matcherRef.record.name)
          matcherMap.delete(matcherRef.record.name);
        matcherRef.children.forEach(removeRoute);
        matcherRef.alias.forEach(removeRoute);
      }
    }
  }
  function getRoutes() {
    return matchers;
  }
  function insertMatcher(matcher) {
    let i = 0;
    while (i < matchers.length && comparePathParserScore(matcher, matchers[i]) >= 0 && // Adding children with empty path should still appear before the parent
    // https://github.com/vuejs/router/issues/1124
    (matcher.record.path !== matchers[i].record.path || !isRecordChildOf(matcher, matchers[i])))
      i++;
    matchers.splice(i, 0, matcher);
    if (matcher.record.name && !isAliasRecord(matcher))
      matcherMap.set(matcher.record.name, matcher);
  }
  function resolve2(location2, currentLocation) {
    let matcher;
    let params = {};
    let path;
    let name;
    if ("name" in location2 && location2.name) {
      matcher = matcherMap.get(location2.name);
      if (!matcher)
        throw createRouterError(1, {
          location: location2
        });
      name = matcher.record.name;
      params = assign(
        // paramsFromLocation is a new object
        paramsFromLocation(
          currentLocation.params,
          // only keep params that exist in the resolved location
          // TODO: only keep optional params coming from a parent record
          matcher.keys.filter((k) => !k.optional).map((k) => k.name)
        ),
        // discard any existing params in the current location that do not exist here
        // #1497 this ensures better active/exact matching
        location2.params && paramsFromLocation(location2.params, matcher.keys.map((k) => k.name))
      );
      path = matcher.stringify(params);
    } else if ("path" in location2) {
      path = location2.path;
      matcher = matchers.find((m) => m.re.test(path));
      if (matcher) {
        params = matcher.parse(path);
        name = matcher.record.name;
      }
    } else {
      matcher = currentLocation.name ? matcherMap.get(currentLocation.name) : matchers.find((m) => m.re.test(currentLocation.path));
      if (!matcher)
        throw createRouterError(1, {
          location: location2,
          currentLocation
        });
      name = matcher.record.name;
      params = assign({}, currentLocation.params, location2.params);
      path = matcher.stringify(params);
    }
    const matched = [];
    let parentMatcher = matcher;
    while (parentMatcher) {
      matched.unshift(parentMatcher.record);
      parentMatcher = parentMatcher.parent;
    }
    return {
      name,
      path,
      params,
      matched,
      meta: mergeMetaFields(matched)
    };
  }
  routes.forEach((route) => addRoute(route));
  return { addRoute, resolve: resolve2, removeRoute, getRoutes, getRecordMatcher };
}
function paramsFromLocation(params, keys) {
  const newParams = {};
  for (const key of keys) {
    if (key in params)
      newParams[key] = params[key];
  }
  return newParams;
}
function normalizeRouteRecord(record) {
  return {
    path: record.path,
    redirect: record.redirect,
    name: record.name,
    meta: record.meta || {},
    aliasOf: void 0,
    beforeEnter: record.beforeEnter,
    props: normalizeRecordProps(record),
    children: record.children || [],
    instances: {},
    leaveGuards: /* @__PURE__ */ new Set(),
    updateGuards: /* @__PURE__ */ new Set(),
    enterCallbacks: {},
    components: "components" in record ? record.components || null : record.component && { default: record.component }
  };
}
function normalizeRecordProps(record) {
  const propsObject = {};
  const props = record.props || false;
  if ("component" in record) {
    propsObject.default = props;
  } else {
    for (const name in record.components)
      propsObject[name] = typeof props === "boolean" ? props : props[name];
  }
  return propsObject;
}
function isAliasRecord(record) {
  while (record) {
    if (record.record.aliasOf)
      return true;
    record = record.parent;
  }
  return false;
}
function mergeMetaFields(matched) {
  return matched.reduce((meta, record) => assign(meta, record.meta), {});
}
function mergeOptions(defaults, partialOptions) {
  const options = {};
  for (const key in defaults) {
    options[key] = key in partialOptions ? partialOptions[key] : defaults[key];
  }
  return options;
}
function isRecordChildOf(record, parent) {
  return parent.children.some((child) => child === record || isRecordChildOf(record, child));
}
const HASH_RE = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_CARET_RE = /%5E/g;
const ENC_BACKTICK_RE = /%60/g;
const ENC_CURLY_OPEN_RE = /%7B/g;
const ENC_PIPE_RE = /%7C/g;
const ENC_CURLY_CLOSE_RE = /%7D/g;
const ENC_SPACE_RE = /%20/g;
function commonEncode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]");
}
function encodeHash(text) {
  return commonEncode(text).replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryValue(text) {
  return commonEncode(text).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE, "^");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return commonEncode(text).replace(HASH_RE, "%23").replace(IM_RE, "%3F");
}
function encodeParam(text) {
  return text == null ? "" : encodePath(text).replace(SLASH_RE, "%2F");
}
function decode(text) {
  try {
    return decodeURIComponent("" + text);
  } catch (err) {
  }
  return "" + text;
}
function parseQuery(search) {
  const query = {};
  if (search === "" || search === "?")
    return query;
  const hasLeadingIM = search[0] === "?";
  const searchParams = (hasLeadingIM ? search.slice(1) : search).split("&");
  for (let i = 0; i < searchParams.length; ++i) {
    const searchParam = searchParams[i].replace(PLUS_RE, " ");
    const eqPos = searchParam.indexOf("=");
    const key = decode(eqPos < 0 ? searchParam : searchParam.slice(0, eqPos));
    const value = eqPos < 0 ? null : decode(searchParam.slice(eqPos + 1));
    if (key in query) {
      let currentValue = query[key];
      if (!isArray(currentValue)) {
        currentValue = query[key] = [currentValue];
      }
      currentValue.push(value);
    } else {
      query[key] = value;
    }
  }
  return query;
}
function stringifyQuery(query) {
  let search = "";
  for (let key in query) {
    const value = query[key];
    key = encodeQueryKey(key);
    if (value == null) {
      if (value !== void 0) {
        search += (search.length ? "&" : "") + key;
      }
      continue;
    }
    const values = isArray(value) ? value.map((v) => v && encodeQueryValue(v)) : [value && encodeQueryValue(value)];
    values.forEach((value2) => {
      if (value2 !== void 0) {
        search += (search.length ? "&" : "") + key;
        if (value2 != null)
          search += "=" + value2;
      }
    });
  }
  return search;
}
function normalizeQuery(query) {
  const normalizedQuery = {};
  for (const key in query) {
    const value = query[key];
    if (value !== void 0) {
      normalizedQuery[key] = isArray(value) ? value.map((v) => v == null ? null : "" + v) : value == null ? value : "" + value;
    }
  }
  return normalizedQuery;
}
const matchedRouteKey = Symbol("");
const viewDepthKey = Symbol("");
const routerKey = Symbol("");
const routeLocationKey = Symbol("");
const routerViewLocationKey = Symbol("");
function useCallbacks() {
  let handlers = [];
  function add2(handler) {
    handlers.push(handler);
    return () => {
      const i = handlers.indexOf(handler);
      if (i > -1)
        handlers.splice(i, 1);
    };
  }
  function reset() {
    handlers = [];
  }
  return {
    add: add2,
    list: () => handlers,
    reset
  };
}
function guardToPromiseFn(guard, to, from, record, name) {
  const enterCallbackArray = record && // name is defined if record is because of the function overload
  (record.enterCallbacks[name] = record.enterCallbacks[name] || []);
  return () => new Promise((resolve2, reject) => {
    const next = (valid) => {
      if (valid === false) {
        reject(createRouterError(4, {
          from,
          to
        }));
      } else if (valid instanceof Error) {
        reject(valid);
      } else if (isRouteLocation(valid)) {
        reject(createRouterError(2, {
          from: to,
          to: valid
        }));
      } else {
        if (enterCallbackArray && // since enterCallbackArray is truthy, both record and name also are
        record.enterCallbacks[name] === enterCallbackArray && typeof valid === "function") {
          enterCallbackArray.push(valid);
        }
        resolve2();
      }
    };
    const guardReturn = guard.call(record && record.instances[name], to, from, next);
    let guardCall = Promise.resolve(guardReturn);
    if (guard.length < 3)
      guardCall = guardCall.then(next);
    guardCall.catch((err) => reject(err));
  });
}
function extractComponentsGuards(matched, guardType, to, from) {
  const guards = [];
  for (const record of matched) {
    for (const name in record.components) {
      let rawComponent = record.components[name];
      if (guardType !== "beforeRouteEnter" && !record.instances[name])
        continue;
      if (isRouteComponent(rawComponent)) {
        const options = rawComponent.__vccOpts || rawComponent;
        const guard = options[guardType];
        guard && guards.push(guardToPromiseFn(guard, to, from, record, name));
      } else {
        let componentPromise = rawComponent();
        guards.push(() => componentPromise.then((resolved) => {
          if (!resolved)
            return Promise.reject(new Error(`Couldn't resolve component "${name}" at "${record.path}"`));
          const resolvedComponent = isESModule(resolved) ? resolved.default : resolved;
          record.components[name] = resolvedComponent;
          const options = resolvedComponent.__vccOpts || resolvedComponent;
          const guard = options[guardType];
          return guard && guardToPromiseFn(guard, to, from, record, name)();
        }));
      }
    }
  }
  return guards;
}
function isRouteComponent(component) {
  return typeof component === "object" || "displayName" in component || "props" in component || "__vccOpts" in component;
}
function useLink(props) {
  const router2 = inject(routerKey);
  const currentRoute = inject(routeLocationKey);
  const route = computed(() => router2.resolve(unref(props.to)));
  const activeRecordIndex = computed(() => {
    const { matched } = route.value;
    const { length } = matched;
    const routeMatched = matched[length - 1];
    const currentMatched = currentRoute.matched;
    if (!routeMatched || !currentMatched.length)
      return -1;
    const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
    if (index > -1)
      return index;
    const parentRecordPath = getOriginalPath(matched[length - 2]);
    return (
      // we are dealing with nested routes
      length > 1 && // if the parent and matched route have the same path, this link is
      // referring to the empty child. Or we currently are on a different
      // child of the same parent
      getOriginalPath(routeMatched) === parentRecordPath && // avoid comparing the child with its parent
      currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index
    );
  });
  const isActive = computed(() => activeRecordIndex.value > -1 && includesParams(currentRoute.params, route.value.params));
  const isExactActive = computed(() => activeRecordIndex.value > -1 && activeRecordIndex.value === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.value.params));
  function navigate(e = {}) {
    if (guardEvent(e)) {
      return router2[unref(props.replace) ? "replace" : "push"](
        unref(props.to)
        // avoid uncaught errors are they are logged anyway
      ).catch(noop);
    }
    return Promise.resolve();
  }
  return {
    route,
    href: computed(() => route.value.href),
    isActive,
    isExactActive,
    navigate
  };
}
const RouterLinkImpl = /* @__PURE__ */ defineComponent({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: true
    },
    replace: Boolean,
    activeClass: String,
    // inactiveClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    }
  },
  useLink,
  setup(props, { slots }) {
    const link = reactive(useLink(props));
    const { options } = inject(routerKey);
    const elClass = computed(() => ({
      [getLinkClass(props.activeClass, options.linkActiveClass, "router-link-active")]: link.isActive,
      // [getLinkClass(
      //   props.inactiveClass,
      //   options.linkInactiveClass,
      //   'router-link-inactive'
      // )]: !link.isExactActive,
      [getLinkClass(props.exactActiveClass, options.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
    }));
    return () => {
      const children = slots.default && slots.default(link);
      return props.custom ? children : h("a", {
        "aria-current": link.isExactActive ? props.ariaCurrentValue : null,
        href: link.href,
        // this would override user added attrs but Vue will still add
        // the listener, so we end up triggering both
        onClick: link.navigate,
        class: elClass.value
      }, children);
    };
  }
});
const RouterLink = RouterLinkImpl;
function guardEvent(e) {
  if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
    return;
  if (e.defaultPrevented)
    return;
  if (e.button !== void 0 && e.button !== 0)
    return;
  if (e.currentTarget && e.currentTarget.getAttribute) {
    const target = e.currentTarget.getAttribute("target");
    if (/\b_blank\b/i.test(target))
      return;
  }
  if (e.preventDefault)
    e.preventDefault();
  return true;
}
function includesParams(outer, inner) {
  for (const key in inner) {
    const innerValue = inner[key];
    const outerValue = outer[key];
    if (typeof innerValue === "string") {
      if (innerValue !== outerValue)
        return false;
    } else {
      if (!isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value !== outerValue[i]))
        return false;
    }
  }
  return true;
}
function getOriginalPath(record) {
  return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
const getLinkClass = (propClass, globalClass, defaultClass) => propClass != null ? propClass : globalClass != null ? globalClass : defaultClass;
const RouterViewImpl = /* @__PURE__ */ defineComponent({
  name: "RouterView",
  // #674 we manually inherit them
  inheritAttrs: false,
  props: {
    name: {
      type: String,
      default: "default"
    },
    route: Object
  },
  // Better compat for @vue/compat users
  // https://github.com/vuejs/router/issues/1315
  compatConfig: { MODE: 3 },
  setup(props, { attrs, slots }) {
    const injectedRoute = inject(routerViewLocationKey);
    const routeToDisplay = computed(() => props.route || injectedRoute.value);
    const injectedDepth = inject(viewDepthKey, 0);
    const depth = computed(() => {
      let initialDepth = unref(injectedDepth);
      const { matched } = routeToDisplay.value;
      let matchedRoute;
      while ((matchedRoute = matched[initialDepth]) && !matchedRoute.components) {
        initialDepth++;
      }
      return initialDepth;
    });
    const matchedRouteRef = computed(() => routeToDisplay.value.matched[depth.value]);
    provide(viewDepthKey, computed(() => depth.value + 1));
    provide(matchedRouteKey, matchedRouteRef);
    provide(routerViewLocationKey, routeToDisplay);
    const viewRef = ref();
    watch(() => [viewRef.value, matchedRouteRef.value, props.name], ([instance, to, name], [oldInstance, from, oldName]) => {
      if (to) {
        to.instances[name] = instance;
        if (from && from !== to && instance && instance === oldInstance) {
          if (!to.leaveGuards.size) {
            to.leaveGuards = from.leaveGuards;
          }
          if (!to.updateGuards.size) {
            to.updateGuards = from.updateGuards;
          }
        }
      }
      if (instance && to && // if there is no instance but to and from are the same this might be
      // the first visit
      (!from || !isSameRouteRecord(to, from) || !oldInstance)) {
        (to.enterCallbacks[name] || []).forEach((callback) => callback(instance));
      }
    }, { flush: "post" });
    return () => {
      const route = routeToDisplay.value;
      const currentName = props.name;
      const matchedRoute = matchedRouteRef.value;
      const ViewComponent = matchedRoute && matchedRoute.components[currentName];
      if (!ViewComponent) {
        return normalizeSlot(slots.default, { Component: ViewComponent, route });
      }
      const routePropsOption = matchedRoute.props[currentName];
      const routeProps = routePropsOption ? routePropsOption === true ? route.params : typeof routePropsOption === "function" ? routePropsOption(route) : routePropsOption : null;
      const onVnodeUnmounted = (vnode) => {
        if (vnode.component.isUnmounted) {
          matchedRoute.instances[currentName] = null;
        }
      };
      const component = h(ViewComponent, assign({}, routeProps, attrs, {
        onVnodeUnmounted,
        ref: viewRef
      }));
      return (
        // pass the vnode to the slot as a prop.
        // h and <component :is="..."> both accept vnodes
        normalizeSlot(slots.default, { Component: component, route }) || component
      );
    };
  }
});
function normalizeSlot(slot, data) {
  if (!slot)
    return null;
  const slotContent = slot(data);
  return slotContent.length === 1 ? slotContent[0] : slotContent;
}
const RouterView = RouterViewImpl;
function createRouter(options) {
  const matcher = createRouterMatcher(options.routes, options);
  const parseQuery$1 = options.parseQuery || parseQuery;
  const stringifyQuery$1 = options.stringifyQuery || stringifyQuery;
  const routerHistory = options.history;
  const beforeGuards = useCallbacks();
  const beforeResolveGuards = useCallbacks();
  const afterGuards = useCallbacks();
  const currentRoute = shallowRef(START_LOCATION_NORMALIZED);
  let pendingLocation = START_LOCATION_NORMALIZED;
  if (isBrowser && options.scrollBehavior && "scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  const normalizeParams = applyToParams.bind(null, (paramValue) => "" + paramValue);
  const encodeParams = applyToParams.bind(null, encodeParam);
  const decodeParams = (
    // @ts-expect-error: intentionally avoid the type check
    applyToParams.bind(null, decode)
  );
  function addRoute(parentOrRoute, route) {
    let parent;
    let record;
    if (isRouteName(parentOrRoute)) {
      parent = matcher.getRecordMatcher(parentOrRoute);
      record = route;
    } else {
      record = parentOrRoute;
    }
    return matcher.addRoute(record, parent);
  }
  function removeRoute(name) {
    const recordMatcher = matcher.getRecordMatcher(name);
    if (recordMatcher) {
      matcher.removeRoute(recordMatcher);
    }
  }
  function getRoutes() {
    return matcher.getRoutes().map((routeMatcher) => routeMatcher.record);
  }
  function hasRoute(name) {
    return !!matcher.getRecordMatcher(name);
  }
  function resolve2(rawLocation, currentLocation) {
    currentLocation = assign({}, currentLocation || currentRoute.value);
    if (typeof rawLocation === "string") {
      const locationNormalized = parseURL(parseQuery$1, rawLocation, currentLocation.path);
      const matchedRoute2 = matcher.resolve({ path: locationNormalized.path }, currentLocation);
      const href2 = routerHistory.createHref(locationNormalized.fullPath);
      return assign(locationNormalized, matchedRoute2, {
        params: decodeParams(matchedRoute2.params),
        hash: decode(locationNormalized.hash),
        redirectedFrom: void 0,
        href: href2
      });
    }
    let matcherLocation;
    if ("path" in rawLocation) {
      matcherLocation = assign({}, rawLocation, {
        path: parseURL(parseQuery$1, rawLocation.path, currentLocation.path).path
      });
    } else {
      const targetParams = assign({}, rawLocation.params);
      for (const key in targetParams) {
        if (targetParams[key] == null) {
          delete targetParams[key];
        }
      }
      matcherLocation = assign({}, rawLocation, {
        params: encodeParams(rawLocation.params)
      });
      currentLocation.params = encodeParams(currentLocation.params);
    }
    const matchedRoute = matcher.resolve(matcherLocation, currentLocation);
    const hash = rawLocation.hash || "";
    matchedRoute.params = normalizeParams(decodeParams(matchedRoute.params));
    const fullPath = stringifyURL(stringifyQuery$1, assign({}, rawLocation, {
      hash: encodeHash(hash),
      path: matchedRoute.path
    }));
    const href = routerHistory.createHref(fullPath);
    return assign({
      fullPath,
      // keep the hash encoded so fullPath is effectively path + encodedQuery +
      // hash
      hash,
      query: (
        // if the user is using a custom query lib like qs, we might have
        // nested objects, so we keep the query as is, meaning it can contain
        // numbers at `$route.query`, but at the point, the user will have to
        // use their own type anyway.
        // https://github.com/vuejs/router/issues/328#issuecomment-649481567
        stringifyQuery$1 === stringifyQuery ? normalizeQuery(rawLocation.query) : rawLocation.query || {}
      )
    }, matchedRoute, {
      redirectedFrom: void 0,
      href
    });
  }
  function locationAsObject(to) {
    return typeof to === "string" ? parseURL(parseQuery$1, to, currentRoute.value.path) : assign({}, to);
  }
  function checkCanceledNavigation(to, from) {
    if (pendingLocation !== to) {
      return createRouterError(8, {
        from,
        to
      });
    }
  }
  function push(to) {
    return pushWithRedirect(to);
  }
  function replace(to) {
    return push(assign(locationAsObject(to), { replace: true }));
  }
  function handleRedirectRecord(to) {
    const lastMatched = to.matched[to.matched.length - 1];
    if (lastMatched && lastMatched.redirect) {
      const { redirect } = lastMatched;
      let newTargetLocation = typeof redirect === "function" ? redirect(to) : redirect;
      if (typeof newTargetLocation === "string") {
        newTargetLocation = newTargetLocation.includes("?") || newTargetLocation.includes("#") ? newTargetLocation = locationAsObject(newTargetLocation) : (
          // force empty params
          { path: newTargetLocation }
        );
        newTargetLocation.params = {};
      }
      return assign({
        query: to.query,
        hash: to.hash,
        // avoid transferring params if the redirect has a path
        params: "path" in newTargetLocation ? {} : to.params
      }, newTargetLocation);
    }
  }
  function pushWithRedirect(to, redirectedFrom) {
    const targetLocation = pendingLocation = resolve2(to);
    const from = currentRoute.value;
    const data = to.state;
    const force = to.force;
    const replace2 = to.replace === true;
    const shouldRedirect = handleRedirectRecord(targetLocation);
    if (shouldRedirect)
      return pushWithRedirect(
        assign(locationAsObject(shouldRedirect), {
          state: typeof shouldRedirect === "object" ? assign({}, data, shouldRedirect.state) : data,
          force,
          replace: replace2
        }),
        // keep original redirectedFrom if it exists
        redirectedFrom || targetLocation
      );
    const toLocation = targetLocation;
    toLocation.redirectedFrom = redirectedFrom;
    let failure;
    if (!force && isSameRouteLocation(stringifyQuery$1, from, targetLocation)) {
      failure = createRouterError(16, { to: toLocation, from });
      handleScroll(
        from,
        from,
        // this is a push, the only way for it to be triggered from a
        // history.listen is with a redirect, which makes it become a push
        true,
        // This cannot be the first navigation because the initial location
        // cannot be manually navigated to
        false
      );
    }
    return (failure ? Promise.resolve(failure) : navigate(toLocation, from)).catch((error) => isNavigationFailure(error) ? (
      // navigation redirects still mark the router as ready
      isNavigationFailure(
        error,
        2
        /* ErrorTypes.NAVIGATION_GUARD_REDIRECT */
      ) ? error : markAsReady(error)
    ) : (
      // reject any unknown error
      triggerError(error, toLocation, from)
    )).then((failure2) => {
      if (failure2) {
        if (isNavigationFailure(
          failure2,
          2
          /* ErrorTypes.NAVIGATION_GUARD_REDIRECT */
        )) {
          return pushWithRedirect(
            // keep options
            assign({
              // preserve an existing replacement but allow the redirect to override it
              replace: replace2
            }, locationAsObject(failure2.to), {
              state: typeof failure2.to === "object" ? assign({}, data, failure2.to.state) : data,
              force
            }),
            // preserve the original redirectedFrom if any
            redirectedFrom || toLocation
          );
        }
      } else {
        failure2 = finalizeNavigation(toLocation, from, true, replace2, data);
      }
      triggerAfterEach(toLocation, from, failure2);
      return failure2;
    });
  }
  function checkCanceledNavigationAndReject(to, from) {
    const error = checkCanceledNavigation(to, from);
    return error ? Promise.reject(error) : Promise.resolve();
  }
  function navigate(to, from) {
    let guards;
    const [leavingRecords, updatingRecords, enteringRecords] = extractChangingRecords(to, from);
    guards = extractComponentsGuards(leavingRecords.reverse(), "beforeRouteLeave", to, from);
    for (const record of leavingRecords) {
      record.leaveGuards.forEach((guard) => {
        guards.push(guardToPromiseFn(guard, to, from));
      });
    }
    const canceledNavigationCheck = checkCanceledNavigationAndReject.bind(null, to, from);
    guards.push(canceledNavigationCheck);
    return runGuardQueue(guards).then(() => {
      guards = [];
      for (const guard of beforeGuards.list()) {
        guards.push(guardToPromiseFn(guard, to, from));
      }
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = extractComponentsGuards(updatingRecords, "beforeRouteUpdate", to, from);
      for (const record of updatingRecords) {
        record.updateGuards.forEach((guard) => {
          guards.push(guardToPromiseFn(guard, to, from));
        });
      }
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const record of to.matched) {
        if (record.beforeEnter && !from.matched.includes(record)) {
          if (isArray(record.beforeEnter)) {
            for (const beforeEnter of record.beforeEnter)
              guards.push(guardToPromiseFn(beforeEnter, to, from));
          } else {
            guards.push(guardToPromiseFn(record.beforeEnter, to, from));
          }
        }
      }
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      to.matched.forEach((record) => record.enterCallbacks = {});
      guards = extractComponentsGuards(enteringRecords, "beforeRouteEnter", to, from);
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).then(() => {
      guards = [];
      for (const guard of beforeResolveGuards.list()) {
        guards.push(guardToPromiseFn(guard, to, from));
      }
      guards.push(canceledNavigationCheck);
      return runGuardQueue(guards);
    }).catch((err) => isNavigationFailure(
      err,
      8
      /* ErrorTypes.NAVIGATION_CANCELLED */
    ) ? err : Promise.reject(err));
  }
  function triggerAfterEach(to, from, failure) {
    for (const guard of afterGuards.list())
      guard(to, from, failure);
  }
  function finalizeNavigation(toLocation, from, isPush, replace2, data) {
    const error = checkCanceledNavigation(toLocation, from);
    if (error)
      return error;
    const isFirstNavigation = from === START_LOCATION_NORMALIZED;
    const state = !isBrowser ? {} : history.state;
    if (isPush) {
      if (replace2 || isFirstNavigation)
        routerHistory.replace(toLocation.fullPath, assign({
          scroll: isFirstNavigation && state && state.scroll
        }, data));
      else
        routerHistory.push(toLocation.fullPath, data);
    }
    currentRoute.value = toLocation;
    handleScroll(toLocation, from, isPush, isFirstNavigation);
    markAsReady();
  }
  let removeHistoryListener;
  function setupListeners() {
    if (removeHistoryListener)
      return;
    removeHistoryListener = routerHistory.listen((to, _from, info) => {
      if (!router2.listening)
        return;
      const toLocation = resolve2(to);
      const shouldRedirect = handleRedirectRecord(toLocation);
      if (shouldRedirect) {
        pushWithRedirect(assign(shouldRedirect, { replace: true }), toLocation).catch(noop);
        return;
      }
      pendingLocation = toLocation;
      const from = currentRoute.value;
      if (isBrowser) {
        saveScrollPosition(getScrollKey(from.fullPath, info.delta), computeScrollPosition());
      }
      navigate(toLocation, from).catch((error) => {
        if (isNavigationFailure(
          error,
          4 | 8
          /* ErrorTypes.NAVIGATION_CANCELLED */
        )) {
          return error;
        }
        if (isNavigationFailure(
          error,
          2
          /* ErrorTypes.NAVIGATION_GUARD_REDIRECT */
        )) {
          pushWithRedirect(
            error.to,
            toLocation
            // avoid an uncaught rejection, let push call triggerError
          ).then((failure) => {
            if (isNavigationFailure(
              failure,
              4 | 16
              /* ErrorTypes.NAVIGATION_DUPLICATED */
            ) && !info.delta && info.type === NavigationType.pop) {
              routerHistory.go(-1, false);
            }
          }).catch(noop);
          return Promise.reject();
        }
        if (info.delta) {
          routerHistory.go(-info.delta, false);
        }
        return triggerError(error, toLocation, from);
      }).then((failure) => {
        failure = failure || finalizeNavigation(
          // after navigation, all matched components are resolved
          toLocation,
          from,
          false
        );
        if (failure) {
          if (info.delta && // a new navigation has been triggered, so we do not want to revert, that will change the current history
          // entry while a different route is displayed
          !isNavigationFailure(
            failure,
            8
            /* ErrorTypes.NAVIGATION_CANCELLED */
          )) {
            routerHistory.go(-info.delta, false);
          } else if (info.type === NavigationType.pop && isNavigationFailure(
            failure,
            4 | 16
            /* ErrorTypes.NAVIGATION_DUPLICATED */
          )) {
            routerHistory.go(-1, false);
          }
        }
        triggerAfterEach(toLocation, from, failure);
      }).catch(noop);
    });
  }
  let readyHandlers = useCallbacks();
  let errorHandlers = useCallbacks();
  let ready;
  function triggerError(error, to, from) {
    markAsReady(error);
    const list = errorHandlers.list();
    if (list.length) {
      list.forEach((handler) => handler(error, to, from));
    } else {
      console.error(error);
    }
    return Promise.reject(error);
  }
  function isReady() {
    if (ready && currentRoute.value !== START_LOCATION_NORMALIZED)
      return Promise.resolve();
    return new Promise((resolve3, reject) => {
      readyHandlers.add([resolve3, reject]);
    });
  }
  function markAsReady(err) {
    if (!ready) {
      ready = !err;
      setupListeners();
      readyHandlers.list().forEach(([resolve3, reject]) => err ? reject(err) : resolve3());
      readyHandlers.reset();
    }
    return err;
  }
  function handleScroll(to, from, isPush, isFirstNavigation) {
    const { scrollBehavior } = options;
    if (!isBrowser || !scrollBehavior)
      return Promise.resolve();
    const scrollPosition = !isPush && getSavedScrollPosition(getScrollKey(to.fullPath, 0)) || (isFirstNavigation || !isPush) && history.state && history.state.scroll || null;
    return nextTick().then(() => scrollBehavior(to, from, scrollPosition)).then((position) => position && scrollToPosition(position)).catch((err) => triggerError(err, to, from));
  }
  const go = (delta) => routerHistory.go(delta);
  let started;
  const installedApps = /* @__PURE__ */ new Set();
  const router2 = {
    currentRoute,
    listening: true,
    addRoute,
    removeRoute,
    hasRoute,
    getRoutes,
    resolve: resolve2,
    options,
    push,
    replace,
    go,
    back: () => go(-1),
    forward: () => go(1),
    beforeEach: beforeGuards.add,
    beforeResolve: beforeResolveGuards.add,
    afterEach: afterGuards.add,
    onError: errorHandlers.add,
    isReady,
    install(app2) {
      const router3 = this;
      app2.component("RouterLink", RouterLink);
      app2.component("RouterView", RouterView);
      app2.config.globalProperties.$router = router3;
      Object.defineProperty(app2.config.globalProperties, "$route", {
        enumerable: true,
        get: () => unref(currentRoute)
      });
      if (isBrowser && // used for the initial navigation client side to avoid pushing
      // multiple times when the router is used in multiple apps
      !started && currentRoute.value === START_LOCATION_NORMALIZED) {
        started = true;
        push(routerHistory.location).catch((err) => {
        });
      }
      const reactiveRoute = {};
      for (const key in START_LOCATION_NORMALIZED) {
        reactiveRoute[key] = computed(() => currentRoute.value[key]);
      }
      app2.provide(routerKey, router3);
      app2.provide(routeLocationKey, reactive(reactiveRoute));
      app2.provide(routerViewLocationKey, currentRoute);
      const unmountApp = app2.unmount;
      installedApps.add(app2);
      app2.unmount = function() {
        installedApps.delete(app2);
        if (installedApps.size < 1) {
          pendingLocation = START_LOCATION_NORMALIZED;
          removeHistoryListener && removeHistoryListener();
          removeHistoryListener = null;
          currentRoute.value = START_LOCATION_NORMALIZED;
          started = false;
          ready = false;
        }
        unmountApp();
      };
    }
  };
  return router2;
}
function runGuardQueue(guards) {
  return guards.reduce((promise, guard) => promise.then(() => guard()), Promise.resolve());
}
function extractChangingRecords(to, from) {
  const leavingRecords = [];
  const updatingRecords = [];
  const enteringRecords = [];
  const len = Math.max(from.matched.length, to.matched.length);
  for (let i = 0; i < len; i++) {
    const recordFrom = from.matched[i];
    if (recordFrom) {
      if (to.matched.find((record) => isSameRouteRecord(record, recordFrom)))
        updatingRecords.push(recordFrom);
      else
        leavingRecords.push(recordFrom);
    }
    const recordTo = to.matched[i];
    if (recordTo) {
      if (!from.matched.find((record) => isSameRouteRecord(record, recordTo))) {
        enteringRecords.push(recordTo);
      }
    }
  }
  return [leavingRecords, updatingRecords, enteringRecords];
}
function useRouter() {
  return inject(routerKey);
}
function useRoute() {
  return inject(routeLocationKey);
}
const useConfigStore = defineStore("config", {
  state: () => ({
    config: {}
  })
});
const useContentStore = defineStore("content", {
  state: () => ({
    course: {},
    modules: [],
    messages: {},
    modal: {}
  }),
  getters: {
    getActivitiesByMoment: (state) => (value) => {
      let ret = {};
      if (value) {
        const stageAndMoment = value.split(".");
        ret = state.stages[stageAndMoment[0]].moments[stageAndMoment[1]];
      }
      return ret;
    },
    getNotificationByDate: (state) => (value) => {
      return state.notifications[value];
    },
    getTeamNameById: (state) => (teamId) => {
      return state.bandas.filter((x) => x.teamId == teamId).shift().name;
    }
  },
  actions: {
    setModal(modal) {
      this.modal = modal;
    },
    closeModal() {
      this.modal = {};
    }
  }
});
const useContentStatusStore = defineStore("contentStatus", {
  state: () => ({
    contentStatus: [],
    testUserAnswers: [],
    testUserResults: []
  }),
  actions: {
    setContentStatusAndTestUserAnswers(contentStatus, testUserAnswers) {
      this.contentStatus = contentStatus;
      this.testUserAnswers = testUserAnswers;
      window.PS.suspendData.contentStatus = this.contentStatus;
      window.PS.suspendData.testUserAnswers = this.testUserAnswers;
    },
    setContentStatus(contentStatus, dontSave) {
      this.contentStatus = contentStatus;
      window.PS.suspendData.contentStatus = this.contentStatus;
      if (!dontSave) {
        window.PS.setSuspendData(JSON.stringify(PS.suspendData));
      }
    },
    updateContentStatus(module, section, activity, value) {
      this.contentStatus[module][section][activity] = value;
      window.PS.suspendData.contentStatus = this.contentStatus;
      window.PS.setSuspendData(JSON.stringify(PS.suspendData));
    },
    setTestUserAnswers(testUserAnswers) {
      this.testUserAnswers = testUserAnswers;
      window.PS.suspendData.testUserAnswers = this.testUserAnswers;
    },
    addUserAnswer(module, content, answer, result) {
      let userAnswer = {
        [content.c_id]: {
          a: answer,
          r: result ? 1 : 0
        }
      };
      if (this.testUserAnswers[module]) {
        this.testUserAnswers[module] = { ...this.testUserAnswers[module], ...userAnswer };
      } else {
        this.testUserAnswers[module] = userAnswer;
      }
      window.PS.suspendData.testUserAnswers = this.testUserAnswers;
      window.PS.setSuspendData(JSON.stringify(PS.suspendData));
    },
    setTestUserResults(testUserResults) {
      this.testUserResults = testUserResults;
      window.PS.suspendData.testUserResults = this.testUserResults;
    },
    addTestUserResults(module, result) {
      if (Array.isArray(this.testUserResults[module])) {
        this.testUserResults[module].push(result);
      } else {
        this.testUserResults[module] = [result];
      }
      window.PS.suspendData.testUserResults = this.testUserResults;
      window.PS.setSuspendData(JSON.stringify(PS.suspendData));
    }
  }
});
const ImageModal_vue_vue_type_style_index_0_scoped_6adc23e3_lang = "";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _hoisted_1$n = {
  class: "modal",
  open: ""
};
const _hoisted_2$m = { class: "modal__form" };
const _sfc_main$o = {
  __name: "ImageModal",
  setup(__props) {
    const contentStore = useContentStore();
    function closeModal() {
      contentStore.setModal({});
    }
    function clickOutside(e) {
      const popover = document.querySelector(".modal");
      if (popover && !popover.contains(e.target)) {
        closeModal();
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, { name: "modal-transition" }, {
        default: withCtx(() => [
          unref(contentStore).modal.src ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "modal-container",
            onClick: _cache[1] || (_cache[1] = ($event) => clickOutside($event))
          }, [
            createBaseVNode("dialog", _hoisted_1$n, [
              createBaseVNode("div", _hoisted_2$m, [
                createBaseVNode("button", {
                  class: "modal__button",
                  onClick: _cache[0] || (_cache[0] = ($event) => closeModal())
                }, "⨉")
              ]),
              createBaseVNode("div", {
                class: "modal__img",
                style: normalizeStyle(`background-image: url(${unref(contentStore).modal.src})`)
              }, null, 4)
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const ImageModal = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["__scopeId", "data-v-6adc23e3"]]);
const _hoisted_1$m = { class: "c-message-popover" };
const _sfc_main$n = {
  __name: "AppLearningModal",
  emits: ["close"],
  setup(__props, { emit: emits }) {
    function clickOutside(e) {
      const popover = document.querySelector(".c-message-popover");
      if (popover && !popover.contains(e.target)) {
        closeModal();
      }
    }
    function closeModal() {
      emits("close");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "c-module-popover-container",
        onClick: _cache[0] || (_cache[0] = ($event) => clickOutside($event))
      }, [
        createBaseVNode("div", _hoisted_1$m, [
          renderSlot(_ctx.$slots, "default")
        ])
      ]);
    };
  }
};
const App_vue_vue_type_style_index_0_scoped_5c837dff_lang = "";
const _hoisted_1$l = { class: "c-module-popover__header" };
const _hoisted_2$l = { class: "c-module-popover__title" };
const _hoisted_3$k = { class: "c-module-popover__title__text" };
const _hoisted_4$k = { class: "c-message-popover__body" };
const _hoisted_5$j = { class: "c-message__text" };
const _hoisted_6$i = { class: "c-message__buttons" };
const _sfc_main$m = {
  __name: "App",
  setup(__props) {
    const route = useRoute();
    const router2 = useRouter();
    const configStore = useConfigStore();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const showLastContentPopover = ref(false);
    const lessonLocation = ref("");
    function loadDataFromPlatform() {
      if (window.PS.lmsConnected) {
        const suspendData = window.PS.getSuspendData();
        if (suspendData != "") {
          const oSuspendData = JSON.parse(suspendData);
          if (oSuspendData.contentStatus && oSuspendData.testUserAnswers) {
            contentStatusStore.setContentStatusAndTestUserAnswers(
              oSuspendData.contentStatus,
              oSuspendData.testUserAnswers
            );
          } else if (oSuspendData.contentStatus) {
            contentStatusStore.setContentStatus(oSuspendData.contentStatus, true);
          } else if (oSuspendData.testUserAnswers) {
            contentStatusStore.setTestUserAnswers(oSuspendData.testUserAnswers);
          }
        }
      }
    }
    async function loadConfig() {
      const fetchConfigJson = async () => await (await fetch(`data/config.json`)).json();
      const configData = await fetchConfigJson();
      configStore.config = configData;
      let startingPage = `/${configData.langs[0].code}/0/0/0`;
      if (window.PS.lmsConnected) {
        lessonLocation.value = window.PS.getLessonLocation();
        if (lessonLocation.value != "") {
          showLastContentPopover.value = true;
        }
      }
      router2.push(startingPage);
    }
    async function loadContentByLanguage() {
      const fetchContentJson = async () => await (await fetch(`lang/${route.params.lan}/content.json`)).json();
      const fetchMessagesJson = async () => await (await fetch(`lang/${route.params.lan}/messages.json`)).json();
      const contentData = await fetchContentJson();
      contentStore.course = contentData.course;
      contentStore.modules = contentData.modules;
      const messagesData = await fetchMessagesJson();
      contentStore.messages = messagesData.messages;
    }
    function goToLastContent() {
      showLastContentPopover.value = false;
      if (lessonLocation.value != "") {
        router2.push(lessonLocation.value);
      }
    }
    watch(
      () => {
        var _a;
        return (_a = route == null ? void 0 : route.params) == null ? void 0 : _a.lan;
      },
      (value) => {
        if (value) {
          loadContentByLanguage();
        }
      },
      { immediate: true }
    );
    onMounted(() => {
      loadConfig();
      loadDataFromPlatform();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(Transition, { name: "c-popover-transition" }, {
          default: withCtx(() => [
            showLastContentPopover.value ? (openBlock(), createBlock(_sfc_main$n, {
              key: 0,
              class: "popover--lessonLocation",
              onClose: _cache[3] || (_cache[3] = ($event) => showLastContentPopover.value = false)
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_1$l, [
                  createBaseVNode("div", _hoisted_2$l, [
                    createBaseVNode("div", _hoisted_3$k, toDisplayString(unref(contentStore).messages.warning), 1)
                  ]),
                  createBaseVNode("span", {
                    onClick: _cache[0] || (_cache[0] = ($event) => showLastContentPopover.value = false),
                    href: "",
                    class: "c-module-popover__close"
                  }, "✕")
                ]),
                createBaseVNode("div", _hoisted_4$k, [
                  createBaseVNode("div", _hoisted_5$j, toDisplayString(unref(contentStore).messages.go_back_last_content), 1),
                  createBaseVNode("div", _hoisted_6$i, [
                    createBaseVNode("button", {
                      class: "c-message__button",
                      onClick: _cache[1] || (_cache[1] = ($event) => showLastContentPopover.value = false)
                    }, toDisplayString(unref(contentStore).messages.no), 1),
                    createBaseVNode("button", {
                      class: "c-message__button c-message__button--primary",
                      onClick: _cache[2] || (_cache[2] = ($event) => goToLastContent())
                    }, toDisplayString(unref(contentStore).messages.yes), 1)
                  ])
                ])
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createVNode(ImageModal),
        createVNode(unref(RouterView))
      ], 64);
    };
  }
};
const App = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["__scopeId", "data-v-5c837dff"]]);
const _imports_0$9 = "/assets/images/message-icon.svg";
const _hoisted_1$k = { class: "c-module__icon" };
const _hoisted_2$k = ["src"];
const _hoisted_3$j = {
  key: 0,
  class: "c-module__icon__bubble c-module__icon__bubble--done"
};
const _hoisted_4$j = {
  key: 1,
  class: "c-module__icon__bubble"
};
const _hoisted_5$i = { class: "c-module__title" };
const _hoisted_6$h = { class: "c-module__title__pretitle" };
const _hoisted_7$g = { class: "c-module__progress" };
const _hoisted_8$g = { class: "c-progress__bar" };
const _hoisted_9$g = { class: "c-progress__text" };
const _sfc_main$l = {
  __name: "MenuModule",
  props: ["mod", "index", "active"],
  setup(__props) {
    const props = __props;
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const totalSections = computed(() => contentStatusStore.contentStatus[props.mod.id].length);
    const completedSections = computed(
      () => contentStatusStore.contentStatus[props.mod.id].filter(
        (subArr) => subArr.every((el) => el !== 0 && el !== 1)
      ).length
    );
    const moduleCompleted = computed(() => {
      return contentStatusStore.contentStatus[props.mod.id].every(
        (subArr) => subArr.every((el) => el !== 0 && el !== 1)
      );
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "c-modules__item",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("open"))
      }, [
        createBaseVNode("div", _hoisted_1$k, [
          createBaseVNode("img", {
            src: props.mod.icon,
            alt: "",
            class: "c-module__icon__img"
          }, null, 8, _hoisted_2$k),
          unref(moduleCompleted) ? (openBlock(), createElementBlock("div", _hoisted_3$j, " ✔ ")) : createCommentVNode("", true),
          props.active ? (openBlock(), createElementBlock("div", _hoisted_4$j, "1")) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_5$i, [
          createBaseVNode("span", _hoisted_6$h, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(props.mod.id + 1) + ": ", 1),
          createTextVNode(toDisplayString(props.mod.title), 1)
        ]),
        createBaseVNode("div", _hoisted_7$g, [
          createBaseVNode("div", _hoisted_8$g, [
            createBaseVNode("div", {
              class: "c-progress__bar__completed",
              style: normalizeStyle("width: " + unref(completedSections) * 100 / unref(totalSections) + "%")
            }, null, 4)
          ]),
          createBaseVNode("div", _hoisted_9$g, toDisplayString(unref(completedSections)) + "/" + toDisplayString(unref(totalSections)), 1)
        ])
      ]);
    };
  }
};
const ModulePopover_vue_vue_type_style_index_0_scoped_cee28682_lang = "";
const _hoisted_1$j = { class: "c-module-popover" };
const _hoisted_2$j = { class: "c-module-popover__header" };
const _hoisted_3$i = { class: "c-module-popover__title" };
const _hoisted_4$i = ["src"];
const _hoisted_5$h = { class: "c-module-popover__title__text" };
const _hoisted_6$g = { class: "c-module-popover__body" };
const _hoisted_7$f = ["src"];
const _hoisted_8$f = { class: "c-module-section__title" };
const _hoisted_9$f = {
  key: 1,
  class: "c-module-popover__section c-module-popover__section--disabled"
};
const _hoisted_10$e = ["src"];
const _hoisted_11$e = { class: "c-module-section__title" };
const _sfc_main$k = {
  __name: "ModulePopover",
  props: ["mod"],
  emits: ["close", "sectionClick"],
  setup(__props, { emit: emits }) {
    const props = __props;
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const route = useRoute();
    const sections = computed(() => props.mod.sections);
    const cardLink = (section) => {
      for (let activityId in contentStore.modules[props.mod.id].sections[section.id].activities) {
        if (contentStore.modules[props.mod.id].sections[section.id].activities[activityId].activity_type != "MENU") {
          return `/${route.params.lan}/${props.mod.id}/${section.id}/${activityId}`;
        }
      }
    };
    const sectionAvailable = (sectionId) => {
      if (configStore.config.free_navigation === true || props.mod.id == 0 && sectionId == 0) {
        return true;
      }
      if (sectionId == 0) {
        let prevMod = contentStatusStore.contentStatus[props.mod.id - 1];
        return prevMod[prevMod.length - 1].every((el) => el !== 0 && el !== 1);
      }
      return contentStatusStore.contentStatus[props.mod.id][parseInt(sectionId) - 1].every(
        (el) => el !== 0 && el !== 1
      );
    };
    function clickOutside(e) {
      const popover = document.querySelector(".c-module-popover");
      if (popover && !popover.contains(e.target)) {
        emits("close");
      }
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createBlock(Transition, { name: "c-popover-transition" }, {
        default: withCtx(() => [
          props.mod != null ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "c-module-popover-container",
            onClick: _cache[2] || (_cache[2] = ($event) => clickOutside($event))
          }, [
            createBaseVNode("div", _hoisted_1$j, [
              createBaseVNode("div", _hoisted_2$j, [
                createBaseVNode("div", _hoisted_3$i, [
                  createBaseVNode("img", {
                    src: props.mod.icon,
                    alt: "",
                    class: "c-module-popover__title__img"
                  }, null, 8, _hoisted_4$i),
                  createBaseVNode("div", _hoisted_5$h, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(props.mod.id + 1) + ": " + toDisplayString(props.mod.title), 1)
                ]),
                createBaseVNode("span", {
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close")),
                  href: "",
                  class: "c-module-popover__close"
                }, "✕")
              ]),
              createBaseVNode("div", _hoisted_6$g, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(sections), (section) => {
                  return openBlock(), createElementBlock(Fragment, {
                    key: section.id
                  }, [
                    sectionAvailable(section.id) ? (openBlock(), createBlock(_component_router_link, {
                      key: 0,
                      onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("sectionClick")),
                      to: cardLink(section),
                      class: "c-module-popover__section"
                    }, {
                      default: withCtx(() => [
                        createBaseVNode("img", {
                          src: section.icon,
                          alt: "",
                          class: "c-module-section__icon"
                        }, null, 8, _hoisted_7$f),
                        createBaseVNode("div", _hoisted_8$f, toDisplayString(section.title), 1)
                      ]),
                      _: 2
                    }, 1032, ["to"])) : (openBlock(), createElementBlock("div", _hoisted_9$f, [
                      createBaseVNode("img", {
                        src: section.icon,
                        alt: "",
                        class: "c-module-section__icon"
                      }, null, 8, _hoisted_10$e),
                      createBaseVNode("div", _hoisted_11$e, toDisplayString(section.title), 1)
                    ]))
                  ], 64);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const ModulePopover = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["__scopeId", "data-v-cee28682"]]);
const MessagePopover_vue_vue_type_style_index_0_scoped_03589c99_lang = "";
const _withScopeId$4 = (n) => (pushScopeId("data-v-03589c99"), n = n(), popScopeId(), n);
const _hoisted_1$i = { class: "c-message-popover" };
const _hoisted_2$i = { class: "c-module-popover__header" };
const _hoisted_3$h = { class: "c-module-popover__title" };
const _hoisted_4$h = /* @__PURE__ */ _withScopeId$4(() => /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$9,
  alt: "",
  class: "c-module-popover__title__img"
}, null, -1));
const _hoisted_5$g = { class: "c-module-popover__title__text" };
const _hoisted_6$f = { class: "c-message-popover__body" };
const _hoisted_7$e = { class: "c-message__icon" };
const _hoisted_8$e = ["src"];
const _hoisted_9$e = { class: "c-message__text" };
const _hoisted_10$d = { class: "c-message__title" };
const _hoisted_11$d = ["innerHTML"];
const _sfc_main$j = {
  __name: "MessagePopover",
  props: ["message"],
  emits: ["close"],
  setup(__props, { emit: emits }) {
    const props = __props;
    const contentStore = useContentStore();
    function clickOutside(e) {
      const popover = document.querySelector(".c-message-popover");
      if (popover && !popover.contains(e.target)) {
        emits("close");
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, { name: "c-popover-transition" }, {
        default: withCtx(() => [
          props.message.popover == true ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "c-module-popover-container",
            onClick: _cache[1] || (_cache[1] = ($event) => clickOutside($event))
          }, [
            createBaseVNode("div", _hoisted_1$i, [
              createBaseVNode("div", _hoisted_2$i, [
                createBaseVNode("div", _hoisted_3$h, [
                  _hoisted_4$h,
                  createBaseVNode("div", _hoisted_5$g, toDisplayString(unref(contentStore).messages.messages), 1)
                ]),
                createBaseVNode("span", {
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close")),
                  href: "",
                  class: "c-module-popover__close"
                }, "✕")
              ]),
              createBaseVNode("div", _hoisted_6$f, [
                createBaseVNode("div", _hoisted_7$e, [
                  createBaseVNode("img", {
                    src: props.message.avatar,
                    alt: "",
                    class: "c-icon__avatar"
                  }, null, 8, _hoisted_8$e)
                ]),
                createBaseVNode("div", _hoisted_9$e, [
                  createBaseVNode("div", _hoisted_10$d, toDisplayString(props.message.autor), 1),
                  createBaseVNode("div", {
                    class: "c-message__body",
                    innerHTML: props.message.text
                  }, null, 8, _hoisted_11$d)
                ])
              ])
            ])
          ])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
};
const MessagePopover = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["__scopeId", "data-v-03589c99"]]);
const _hoisted_1$h = { class: "l-main__container" };
const _hoisted_2$h = { class: "l-main__cell c-course-info" };
const _hoisted_3$g = ["src"];
const _hoisted_4$g = { class: "c-course-info__title" };
const _hoisted_5$f = { class: "c-course-info__subtitle" };
const _hoisted_6$e = { class: "c-course-info__progress" };
const _hoisted_7$d = { class: "c-progress__bar" };
const _hoisted_8$d = { class: "c-progress__text" };
const _hoisted_9$d = {
  key: 0,
  class: "c-languaje-container"
};
const _hoisted_10$c = { class: "l-main__cell c-notifications" };
const _hoisted_11$c = { class: "c-message__icon" };
const _hoisted_12$c = ["src"];
const _hoisted_13$b = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$9,
  alt: "",
  class: "c-icon__app"
}, null, -1);
const _hoisted_14$a = { class: "c-message__text" };
const _hoisted_15$b = { class: "c-message__title" };
const _hoisted_16$b = ["innerHTML"];
const _hoisted_17$b = { class: "c-next-content__header" };
const _hoisted_18$a = { class: "c-next-content__body" };
const _hoisted_19$a = ["src"];
const _hoisted_20$b = { class: "c-next-content__text" };
const _hoisted_21$b = { class: "c-next-content__title" };
const _hoisted_22$a = { class: "c-next-content__desc" };
const _hoisted_23$a = { class: "l-main__cell c-modules" };
const _sfc_main$i = {
  __name: "MenuApp",
  setup(__props) {
    const configStore = useConfigStore();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const route = useRoute();
    const activity = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId]
    );
    const nextContent = computed(() => {
      for (let moduleId = 0; moduleId < contentStatusStore.contentStatus.length; moduleId++) {
        for (let sectionId = 0; sectionId < contentStatusStore.contentStatus[moduleId].length; sectionId++) {
          for (let activityId = 0; activityId < contentStatusStore.contentStatus[moduleId][sectionId].length; activityId++) {
            if (contentStatusStore.contentStatus[moduleId][sectionId][activityId] == 1 || contentStatusStore.contentStatus[moduleId][sectionId][activityId] == 0) {
              return { moduleId, sectionId, activityId };
            }
          }
        }
      }
      return null;
    });
    const activeModule = ref(null);
    const progress = computed(() => {
      let flattenArray = contentStatusStore.contentStatus.flat(Infinity);
      return Math.round(
        flattenArray.filter((x) => x === 2).length / flattenArray.filter((x) => x !== 5 && x !== 4).length * 100
      );
    });
    const moduleMessage = computed(() => {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 5) {
        return {
          avatar: activity.value.default_message.m_avatar || contentStore.messages.default_message.m_avatar,
          autor: activity.value.default_message.m_autor || contentStore.messages.default_message.m_autor,
          text: activity.value.default_message.m_text || contentStore.messages.default_message.m_text,
          popover: activity.value.default_message.m_popover
        };
      } else {
        return {
          avatar: activity.value.welcome_message.m_avatar || contentStore.messages.welcome_message.m_avatar,
          autor: activity.value.welcome_message.m_autor || contentStore.messages.welcome_message.m_autor,
          text: activity.value.welcome_message.m_text || contentStore.messages.welcome_message.m_text,
          popover: activity.value.welcome_message.m_popover
        };
      }
    });
    const popoverMessage = computed(() => {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 5) {
        if (!activity.value.default_message.m_popover_text) {
          return null;
        }
        return {
          avatar: activity.value.default_message.m_avatar || contentStore.messages.default_message.m_avatar,
          autor: activity.value.default_message.m_autor || contentStore.messages.default_message.m_autor,
          text: activity.value.default_message.m_popover_text,
          popover: activity.value.default_message.m_popover
        };
      } else {
        if (!activity.value.welcome_message.m_popover_text) {
          return null;
        }
        return {
          avatar: activity.value.welcome_message.m_avatar || contentStore.messages.welcome_message.m_avatar,
          autor: activity.value.welcome_message.m_autor || contentStore.messages.welcome_message.m_autor,
          text: activity.value.welcome_message.m_popover_text,
          popover: activity.value.welcome_message.m_popover
        };
      }
    });
    function handleModuleClick(mod) {
      activeModule.value = mod;
    }
    function closeModulePopover() {
      activeModule.value = null;
    }
    function closeMessagePopover() {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 5) {
        contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].default_message.m_popover = false;
      } else {
        contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].welcome_message.m_popover = false;
      }
    }
    function openMessagePopover() {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 5) {
        contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].default_message.m_popover = true;
      } else {
        contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].welcome_message.m_popover = true;
      }
    }
    function completeMenuActivity() {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] != 5) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          5
        );
      }
    }
    onMounted(() => document.body.classList.add("t-menu"));
    onUnmounted(() => document.body.classList.remove("t-menu"));
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", {
        class: "l-main",
        style: normalizeStyle({ backgroundImage: "url(" + unref(configStore).config.menu_bg + ")" })
      }, [
        createBaseVNode("div", _hoisted_1$h, [
          createBaseVNode("div", _hoisted_2$h, [
            createBaseVNode("img", {
              src: unref(configStore).config.logo_color_src,
              alt: "",
              class: "c-course-info__logo"
            }, null, 8, _hoisted_3$g),
            createBaseVNode("div", _hoisted_4$g, toDisplayString(unref(contentStore).course.title), 1),
            createBaseVNode("div", _hoisted_5$f, toDisplayString(unref(contentStore).course.subtitle), 1),
            createBaseVNode("div", _hoisted_6$e, [
              createBaseVNode("div", _hoisted_7$d, [
                createBaseVNode("div", {
                  class: "c-progress__bar__completed",
                  style: normalizeStyle("width: " + unref(progress) + "%")
                }, null, 4)
              ]),
              createBaseVNode("div", _hoisted_8$d, toDisplayString(unref(progress)) + " %", 1)
            ]),
            unref(configStore).config.langs.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_9$d, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(configStore).config.langs, (lan) => {
                return openBlock(), createBlock(_component_router_link, {
                  to: `/${lan.code}/${unref(route).params.moduleId}/${unref(route).params.sectionId}/${unref(route).params.activityId}`,
                  key: lan.code,
                  class: normalizeClass(["c-languaje-container__item", { "c-languaje-container__item--active": lan.code == unref(route).params.lan }])
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(lan.display), 1)
                  ]),
                  _: 2
                }, 1032, ["to", "class"]);
              }), 128))
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_10$c, [
            createBaseVNode("div", {
              class: "c-notifications__message",
              onClick: _cache[0] || (_cache[0] = ($event) => openMessagePopover())
            }, [
              createBaseVNode("div", _hoisted_11$c, [
                createBaseVNode("img", {
                  src: unref(moduleMessage).avatar,
                  alt: "",
                  class: "c-icon__avatar"
                }, null, 8, _hoisted_12$c),
                _hoisted_13$b
              ]),
              createBaseVNode("div", _hoisted_14$a, [
                createBaseVNode("div", _hoisted_15$b, toDisplayString(unref(moduleMessage).autor), 1),
                createBaseVNode("div", {
                  class: "c-message__body",
                  innerHTML: unref(moduleMessage).text
                }, null, 8, _hoisted_16$b)
              ])
            ]),
            unref(nextContent) != null ? (openBlock(), createBlock(_component_router_link, {
              key: 0,
              onClick: _cache[1] || (_cache[1] = ($event) => completeMenuActivity()),
              to: `/${unref(route).params.lan}/${unref(nextContent).moduleId}/${unref(nextContent).sectionId}/${unref(nextContent).activityId}`,
              class: "c-notifications__next-content"
            }, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_17$b, toDisplayString(unref(contentStore).messages.next_content), 1),
                createBaseVNode("div", _hoisted_18$a, [
                  createBaseVNode("img", {
                    src: unref(contentStore).modules[unref(nextContent).moduleId].sections[unref(nextContent).sectionId].icon,
                    alt: "",
                    class: "c-next-content__icon"
                  }, null, 8, _hoisted_19$a),
                  createBaseVNode("div", _hoisted_20$b, [
                    createBaseVNode("div", _hoisted_21$b, toDisplayString(unref(contentStore).modules[unref(nextContent).moduleId].sections[unref(nextContent).sectionId].title), 1),
                    createBaseVNode("div", _hoisted_22$a, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(unref(nextContent).moduleId + 1) + ". " + toDisplayString(unref(contentStore).messages.section) + " " + toDisplayString(unref(nextContent).sectionId + 1) + ". ", 1)
                  ])
                ])
              ]),
              _: 1
            }, 8, ["to"])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_23$a, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(contentStore).modules, (mod) => {
              return openBlock(), createBlock(_sfc_main$l, {
                key: mod.id,
                mod,
                index: mod.id,
                active: unref(nextContent) && mod.id == unref(nextContent).moduleId,
                onOpen: ($event) => handleModuleClick(mod)
              }, null, 8, ["mod", "index", "active", "onOpen"]);
            }), 128))
          ])
        ]),
        createVNode(ModulePopover, {
          mod: activeModule.value,
          onClose: _cache[2] || (_cache[2] = ($event) => closeModulePopover()),
          onSectionClick: _cache[3] || (_cache[3] = ($event) => completeMenuActivity())
        }, null, 8, ["mod"]),
        createVNode(MessagePopover, {
          message: unref(popoverMessage) || unref(moduleMessage),
          onClose: _cache[4] || (_cache[4] = ($event) => closeMessagePopover())
        }, null, 8, ["message"])
      ], 4);
    };
  }
};
const _imports_0$8 = "prj/icons/learntok-long.svg";
const _imports_0$7 = "assets/images/icon-house-white.svg";
const _imports_1$3 = "assets/images/icon-house-black.svg";
const _hoisted_1$g = { class: "l-sidebar" };
const _hoisted_2$g = { class: "l-sidebar__content" };
const _hoisted_3$f = { class: "l-sidebar__block l-sidebar__logo" };
const _hoisted_4$f = { class: "l-sidebar__title-progress centered" };
const _hoisted_5$e = { class: "c-logo" };
const _hoisted_6$d = ["src"];
const _hoisted_7$c = ["src"];
const _hoisted_8$c = {
  key: 0,
  class: "l-header__language-container lg:u-hide"
};
const _hoisted_9$c = { class: "l-header__copy" };
const _hoisted_10$b = { class: "l-header__copy_subtitle" };
const _hoisted_11$b = { class: "l-sidebar__progress-container" };
const _hoisted_12$b = { class: "l-sidebar__progress__subtitle" };
const _hoisted_13$a = { class: "l-sidebar__progress" };
const _hoisted_14$9 = { class: "l-sidebar__percentage" };
const _hoisted_15$a = {
  key: 0,
  class: "l-sidebar__language-container md:u-show"
};
const _hoisted_16$a = { class: "l-sidebar__block l-sidebar__nav md:u-show" };
const _hoisted_17$a = {
  key: 0,
  src: _imports_0$7,
  alt: ""
};
const _hoisted_18$9 = {
  key: 1,
  src: _imports_1$3,
  alt: ""
};
const _hoisted_19$9 = /* @__PURE__ */ createBaseVNode("div", { class: "l-sidebar__divider md:u-show" }, " ", -1);
const _hoisted_20$a = { class: "l-sidebar__block l-sidebar__nav" };
const _hoisted_21$a = { class: "c-module" };
const _hoisted_22$9 = ["src"];
const _hoisted_23$9 = {
  key: 0,
  src: _imports_0$7,
  alt: ""
};
const _hoisted_24$9 = {
  key: 1,
  src: _imports_1$3,
  alt: ""
};
const _hoisted_25$9 = {
  key: 0,
  class: "c-episode c-episode--current"
};
const _hoisted_26$7 = ["src"];
const _hoisted_27$7 = ["src"];
const _hoisted_28$8 = {
  key: 2,
  class: "c-episode c-unavailable md:u-show"
};
const _hoisted_29$8 = ["src"];
const _hoisted_30$8 = {
  key: 0,
  class: "l-sidebar__divider md:u-show"
};
const _hoisted_31$7 = {
  key: 1,
  class: "l-sidebar__block md:u-show"
};
const _hoisted_32$6 = { class: "c-module" };
const _hoisted_33$6 = ["src"];
const _hoisted_34$6 = {
  key: 1,
  class: "c-next-module c-unavailable"
};
const _hoisted_35$5 = ["src"];
const _hoisted_36$5 = ["fill"];
const _hoisted_37$5 = /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_bgCarrier",
  "stroke-width": "0"
}, null, -1);
const _hoisted_38$5 = /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_tracerCarrier",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, null, -1);
const _hoisted_39$4 = /* @__PURE__ */ createBaseVNode("g", { id: "SVGRepo_iconCarrier" }, [
  /* @__PURE__ */ createBaseVNode("path", { d: "M14.293,9.707a1,1,0,0,1,0-1.414L18.586,4H16a1,1,0,0,1,0-2h5a1,1,0,0,1,1,1V8a1,1,0,0,1-2,0V5.414L15.707,9.707a1,1,0,0,1-1.414,0ZM3,22H8a1,1,0,0,0,0-2H5.414l4.293-4.293a1,1,0,0,0-1.414-1.414L4,18.586V16a1,1,0,0,0-2,0v5A1,1,0,0,0,3,22Z" })
], -1);
const _hoisted_40$4 = [
  _hoisted_37$5,
  _hoisted_38$5,
  _hoisted_39$4
];
const _hoisted_41$5 = ["fill"];
const _hoisted_42$4 = /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_bgCarrier",
  "stroke-width": "0"
}, null, -1);
const _hoisted_43$4 = /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_tracerCarrier",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, null, -1);
const _hoisted_44$3 = /* @__PURE__ */ createBaseVNode("g", { id: "SVGRepo_iconCarrier" }, [
  /* @__PURE__ */ createBaseVNode("path", { d: "M21.707,3.707,17.414,8H20a1,1,0,0,1,0,2H15a1,1,0,0,1-1-1V4a1,1,0,0,1,2,0V6.586l4.293-4.293a1,1,0,1,1,1.414,1.414ZM3,22a1,1,0,0,0,.707-.293L8,17.414V20a1,1,0,0,0,2,0V15a1,1,0,0,0-1-1H4a1,1,0,0,0,0,2H6.586L2.293,20.293A1,1,0,0,0,3,22Z" })
], -1);
const _hoisted_45$3 = [
  _hoisted_42$4,
  _hoisted_43$4,
  _hoisted_44$3
];
const _sfc_main$h = {
  __name: "AppLearningSide",
  setup(__props) {
    const configStore = useConfigStore();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const route = useRoute();
    const activity = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId]
    );
    const sidebarMinimized = computed(() => contentStore.sidebarMinimized);
    let nextContent = computed(() => {
      if (contentStore.modules[parseInt(route.params.moduleId) + 1]) {
        return parseInt(route.params.moduleId) + 1;
      } else {
        return null;
      }
    });
    const progress = computed(() => {
      let flattenArray = contentStatusStore.contentStatus.flat(Infinity);
      return Math.round(
        flattenArray.filter((x) => x === 2).length / flattenArray.filter((x) => x !== 5 && x !== 4).length * 100
      );
    });
    const nextContentAvailable = computed(() => {
      if (configStore.config.free_navigation === true)
        return true;
      return contentStatusStore.contentStatus[route.params.moduleId].every(
        (section) => section.every((activity2) => activity2 !== 0 && activity2 !== 1)
      );
    });
    const routerTo = computed(() => {
      return `/${route.params.lan}/${nextContent.value}/0/0`;
    });
    const menuLink = computed(() => {
      let activeModuleIndex = 0;
      for (let moduleIndex = contentStatusStore.contentStatus.length - 1; moduleIndex >= 0; moduleIndex--) {
        if (contentStatusStore.contentStatus[moduleIndex].every(
          (section) => section.every((activity2) => activity2 != 1 && activity2 != 0)
        )) {
          activeModuleIndex = parseInt(moduleIndex) + 1;
          break;
        }
      }
      let sectionMenu = 0;
      let activityMenu = 0;
      if (activeModuleIndex == contentStore.modules.length) {
        activeModuleIndex = activeModuleIndex - 1;
        for (let sectionIndex = contentStore.modules[activeModuleIndex].sections.length - 1; sectionIndex >= 0; sectionIndex--) {
          for (let activityIndex = contentStore.modules[activeModuleIndex].sections[sectionIndex].activities.length - 1; activityIndex >= 0; activityIndex--) {
            if (contentStore.modules[activeModuleIndex].sections[sectionIndex].activities[activityIndex].activity_type == "MENU") {
              return `/${route.params.lan}/${activeModuleIndex}/${sectionIndex}/${activityIndex}`;
            }
          }
        }
      } else {
        for (let sectionIndex in contentStore.modules[activeModuleIndex].sections) {
          for (let activityIndex in contentStore.modules[activeModuleIndex].sections[sectionIndex].activities) {
            if (contentStore.modules[activeModuleIndex].sections[sectionIndex].activities[activityIndex].activity_type == "MENU") {
              return `/${route.params.lan}/${activeModuleIndex}/${sectionIndex}/${activityIndex}`;
            }
          }
        }
      }
      return `/${route.params.lan}/${activeModuleIndex}/${sectionMenu}/${activityMenu}`;
    });
    function sectionAvailable(sectionId) {
      if (configStore.config.free_navigation === true)
        return true;
      if (route.params.moduleId == 0 && sectionId == 0)
        return true;
      if (sectionId == 0)
        return contentStatusStore.contentStatus[parseInt(route.params.moduleId) - 1].every(
          (section) => section.every((activity2) => activity2 !== 0 && activity2 !== 1)
        );
      return contentStatusStore.contentStatus[route.params.moduleId][parseInt(sectionId - 1)].every(
        (activity2) => activity2 !== 0 && activity2 !== 1
      );
    }
    function currentSection(sectionId) {
      return sectionId == route.params.sectionId;
    }
    function onClickExpandMinimizeSidebar() {
      contentStore.sidebarMinimized = !contentStore.sidebarMinimized;
    }
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["l-main__sidebar", { "l-main__sidebar--minimized": unref(sidebarMinimized) }])
      }, [
        createBaseVNode("div", _hoisted_1$g, [
          createBaseVNode("div", _hoisted_2$g, [
            createBaseVNode("div", _hoisted_3$f, [
              createBaseVNode("div", _hoisted_4$f, [
                createBaseVNode("div", _hoisted_5$e, [
                  createVNode(_component_router_link, { to: unref(menuLink) }, {
                    default: withCtx(() => [
                      createBaseVNode("img", {
                        class: "c-logo__maximized",
                        src: unref(configStore).config.logo_white_src,
                        alt: ""
                      }, null, 8, _hoisted_6$d),
                      createBaseVNode("img", {
                        class: "c-logo__minimized",
                        src: unref(configStore).config.minimized_logo_white_src,
                        alt: ""
                      }, null, 8, _hoisted_7$c)
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  unref(configStore).config.langs.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_8$c, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(configStore).config.langs, (lan) => {
                      return openBlock(), createBlock(_component_router_link, {
                        to: `/${lan.code}/${unref(route).params.moduleId}/${unref(route).params.sectionId}/${unref(route).params.activityId}`,
                        key: lan.code,
                        class: normalizeClass(["l-header__language-container__item", {
                          "l-header__language-container__item--active": lan.code == unref(route).params.lan
                        }])
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(lan.display), 1)
                        ]),
                        _: 2
                      }, 1032, ["to", "class"]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", _hoisted_9$c, toDisplayString(unref(contentStore).course.title), 1),
                createBaseVNode("div", _hoisted_10$b, toDisplayString(unref(contentStore).course.subtitle), 1),
                createBaseVNode("div", _hoisted_11$b, [
                  createBaseVNode("div", _hoisted_12$b, toDisplayString(unref(contentStore).course.subtitle), 1),
                  createBaseVNode("div", _hoisted_13$a, [
                    createBaseVNode("div", {
                      class: "l-sidebar__progress__completed",
                      style: normalizeStyle("width: " + unref(progress) + "%")
                    }, null, 4)
                  ]),
                  createBaseVNode("p", _hoisted_14$9, toDisplayString(unref(progress)) + " %", 1)
                ]),
                unref(configStore).config.langs.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_15$a, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(configStore).config.langs, (lan) => {
                    return openBlock(), createBlock(_component_router_link, {
                      to: `/${lan.code}/${unref(route).params.moduleId}/${unref(route).params.sectionId}/${unref(route).params.activityId}`,
                      key: lan.code,
                      class: normalizeClass(["l-sidebar__language", { "l-sidebar__language--active": lan.code == unref(route).params.lan }])
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(lan.display), 1)
                      ]),
                      _: 2
                    }, 1032, ["to", "class"]);
                  }), 128))
                ])) : createCommentVNode("", true)
              ])
            ]),
            createBaseVNode("div", _hoisted_16$a, [
              createVNode(_component_router_link, {
                to: unref(menuLink),
                class: "c-home"
              }, {
                default: withCtx(() => [
                  unref(activity).activity_type == "LEARNIFY" ? (openBlock(), createElementBlock("img", _hoisted_17$a)) : (openBlock(), createElementBlock("img", _hoisted_18$9)),
                  createBaseVNode("span", null, toDisplayString(unref(contentStore).messages.home), 1)
                ]),
                _: 1
              }, 8, ["to"])
            ]),
            _hoisted_19$9,
            createBaseVNode("div", _hoisted_20$a, [
              createBaseVNode("div", _hoisted_21$a, [
                createBaseVNode("img", {
                  class: "md:u-show",
                  src: (_b = (_a = unref(contentStore)) == null ? void 0 : _a.modules[unref(route).params.moduleId]) == null ? void 0 : _b.icon,
                  alt: ""
                }, null, 8, _hoisted_22$9),
                createVNode(_component_router_link, {
                  to: unref(menuLink),
                  class: "c-module__home-icon"
                }, {
                  default: withCtx(() => [
                    unref(activity).activity_type == "LEARNIFY" ? (openBlock(), createElementBlock("img", _hoisted_23$9)) : (openBlock(), createElementBlock("img", _hoisted_24$9))
                  ]),
                  _: 1
                }, 8, ["to"]),
                createBaseVNode("span", null, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(parseInt(unref(route).params.moduleId) + 1) + ": " + toDisplayString((_d = (_c = unref(contentStore)) == null ? void 0 : _c.modules[unref(route).params.moduleId]) == null ? void 0 : _d.title) + ":", 1)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(contentStore).modules[unref(route).params.moduleId].sections, (section) => {
                return openBlock(), createElementBlock(Fragment, {
                  key: section.id
                }, [
                  currentSection(section.id) ? (openBlock(), createElementBlock("div", _hoisted_25$9, [
                    createBaseVNode("img", {
                      src: section.icon,
                      alt: ""
                    }, null, 8, _hoisted_26$7),
                    createBaseVNode("span", null, toDisplayString(parseInt(section.id) + 1) + ". " + toDisplayString(section.title), 1)
                  ])) : sectionAvailable(section.id) ? (openBlock(), createBlock(_component_router_link, {
                    key: 1,
                    to: section.activities[0].activity_type == "MENU" ? `/${unref(route).params.lan}/${unref(route).params.moduleId}/${section.id}/1` : `/${unref(route).params.lan}/${unref(route).params.moduleId}/${section.id}/0`,
                    class: "c-episode md:u-show"
                  }, {
                    default: withCtx(() => [
                      createBaseVNode("img", {
                        src: section.icon,
                        alt: ""
                      }, null, 8, _hoisted_27$7),
                      createBaseVNode("span", null, toDisplayString(parseInt(section.id) + 1) + ". " + toDisplayString(section.title), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"])) : (openBlock(), createElementBlock("div", _hoisted_28$8, [
                    createBaseVNode("img", {
                      src: section.icon,
                      alt: ""
                    }, null, 8, _hoisted_29$8),
                    createBaseVNode("span", null, toDisplayString(parseInt(section.id) + 1) + ". " + toDisplayString(section.title), 1)
                  ]))
                ], 64);
              }), 128))
            ]),
            unref(nextContent) ? (openBlock(), createElementBlock("div", _hoisted_30$8, " ")) : createCommentVNode("", true),
            unref(nextContent) ? (openBlock(), createElementBlock("div", _hoisted_31$7, [
              createBaseVNode("div", _hoisted_32$6, [
                createBaseVNode("span", null, toDisplayString(unref(contentStore).messages.next) + " " + toDisplayString(unref(contentStore).messages.module.toLowerCase()) + ":", 1)
              ]),
              unref(nextContentAvailable) ? (openBlock(), createBlock(_component_router_link, {
                key: 0,
                class: "c-next-module",
                to: unref(routerTo)
              }, {
                default: withCtx(() => {
                  var _a2, _b2, _c2, _d2;
                  return [
                    createBaseVNode("img", {
                      src: (_b2 = (_a2 = unref(contentStore)) == null ? void 0 : _a2.modules[unref(nextContent)]) == null ? void 0 : _b2.icon,
                      alt: ""
                    }, null, 8, _hoisted_33$6),
                    createBaseVNode("span", null, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(unref(nextContent) + 1) + ": " + toDisplayString((_d2 = (_c2 = unref(contentStore)) == null ? void 0 : _c2.modules[unref(nextContent)]) == null ? void 0 : _d2.title), 1)
                  ];
                }),
                _: 1
              }, 8, ["to"])) : (openBlock(), createElementBlock("div", _hoisted_34$6, [
                createBaseVNode("img", {
                  src: (_f = (_e = unref(contentStore)) == null ? void 0 : _e.modules[unref(nextContent)]) == null ? void 0 : _f.icon,
                  alt: ""
                }, null, 8, _hoisted_35$5),
                createBaseVNode("span", null, toDisplayString(unref(contentStore).messages.module) + " " + toDisplayString(unref(nextContent) + 1) + ": " + toDisplayString((_h = (_g = unref(contentStore)) == null ? void 0 : _g.modules[unref(nextContent)]) == null ? void 0 : _h.title), 1)
              ]))
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", {
            class: "l-sidebar__button md:u-show",
            onClick: _cache[0] || (_cache[0] = ($event) => onClickExpandMinimizeSidebar())
          }, [
            unref(sidebarMinimized) ? (openBlock(), createElementBlock("svg", {
              key: 0,
              fill: unref(activity).activity_type == "LEARNIFY" ? "#ffffff" : "#000000",
              width: "40px",
              viewBox: "0 0 24 24",
              xmlns: "http://www.w3.org/2000/svg"
            }, _hoisted_40$4, 8, _hoisted_36$5)) : (openBlock(), createElementBlock("svg", {
              key: 1,
              fill: unref(activity).activity_type == "LEARNIFY" ? "#ffffff" : "#000000",
              width: "40px",
              viewBox: "0 0 24 24",
              xmlns: "http://www.w3.org/2000/svg"
            }, _hoisted_45$3, 8, _hoisted_41$5))
          ])
        ])
      ], 2);
    };
  }
};
const _hoisted_1$f = { class: "l-main__footer" };
const _hoisted_2$f = { class: "l-footer" };
const _hoisted_3$e = /* @__PURE__ */ createBaseVNode("div", { class: "c-progress" }, [
  /* @__PURE__ */ createBaseVNode("div", { class: "c-progress__bar" }, [
    /* @__PURE__ */ createBaseVNode("div", { class: "c-progress__bar__complete" })
  ])
], -1);
const _hoisted_4$e = { class: "l-footer__wrapper" };
const _hoisted_5$d = {
  key: 1,
  class: "l-footer__message md:u-show"
};
const _hoisted_6$c = ["innerHTML"];
const _sfc_main$g = {
  __name: "AppLearningFooter",
  setup(__props) {
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const route = useRoute();
    const activityFinished = computed(
      () => contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 2
    );
    const uncompletedMessage = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].uncompleted_message || contentStore.modules[route.params.moduleId].sections[route.params.sectionId].uncompleted_message || contentStore.messages.uncompleted_message
    );
    const routerPrevious = () => {
      var _a, _b, _c, _d, _e, _f;
      if ((_b = (_a = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _a.sections[route.params.sectionId]) == null ? void 0 : _b.activities[parseInt(route.params.activityId) - 1]) {
        return "/" + route.params.lan + "/" + route.params.moduleId + "/" + route.params.sectionId + "/" + (parseInt(route.params.activityId) - 1);
      } else {
        if ((_c = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _c.sections[parseInt(route.params.sectionId) - 1]) {
          return "/" + route.params.lan + "/" + route.params.moduleId + "/" + (parseInt(route.params.sectionId) - 1) + "/" + (((_d = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _d.sections[parseInt(route.params.sectionId) - 1].activities.length) - 1);
        } else if (contentStore == null ? void 0 : contentStore.modules[parseInt(route.params.moduleId) - 1]) {
          return "/" + route.params.lan + "/" + (parseInt(route.params.moduleId) - 1) + "/" + (((_e = contentStore == null ? void 0 : contentStore.modules[parseInt(route.params.moduleId) - 1]) == null ? void 0 : _e.sections.length) - 1) + "/" + (((_f = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _f.sections[parseInt(route.params.sectionId) - 1].activities.length) - 1);
        } else {
          return null;
        }
      }
    };
    const routerContinue = () => {
      var _a, _b, _c;
      if ((_b = (_a = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _a.sections[route.params.sectionId]) == null ? void 0 : _b.activities[parseInt(route.params.activityId) + 1]) {
        return "/" + route.params.lan + "/" + route.params.moduleId + "/" + route.params.sectionId + "/" + (parseInt(route.params.activityId) + 1);
      } else {
        if ((_c = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _c.sections[parseInt(route.params.sectionId) + 1]) {
          return "/" + route.params.lan + "/" + route.params.moduleId + "/" + (parseInt(route.params.sectionId) + 1) + "/0";
        } else if (contentStore == null ? void 0 : contentStore.modules[parseInt(route.params.moduleId) + 1]) {
          return "/" + route.params.lan + "/" + (parseInt(route.params.moduleId) + 1) + "/0/0";
        } else {
          return null;
        }
      }
    };
    function showSpeechBubble() {
      const bubble = document.querySelector(".c-uncompleted-bubble");
      bubble.classList.toggle("c-uncompleted-bubble--show");
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$f, [
        createBaseVNode("div", _hoisted_2$f, [
          _hoisted_3$e,
          createBaseVNode("div", _hoisted_4$e, [
            routerPrevious() ? (openBlock(), createBlock(_component_router_link, {
              key: 0,
              to: routerPrevious(),
              class: "c-button c-button--outline"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(contentStore).messages.previous), 1)
              ]),
              _: 1
            }, 8, ["to"])) : createCommentVNode("", true),
            !unref(activityFinished) ? (openBlock(), createElementBlock("div", _hoisted_5$d, toDisplayString(unref(uncompletedMessage)), 1)) : createCommentVNode("", true),
            unref(activityFinished) && routerContinue() ? (openBlock(), createBlock(_component_router_link, {
              key: 2,
              to: routerContinue(),
              class: "c-button c-button--outline c-button--santander"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(contentStore).messages.next), 1)
              ]),
              _: 1
            }, 8, ["to"])) : (openBlock(), createElementBlock("div", {
              key: 3,
              onMouseover: _cache[0] || (_cache[0] = ($event) => showSpeechBubble()),
              onMouseleave: _cache[1] || (_cache[1] = ($event) => showSpeechBubble()),
              class: "c-button c-button--outline c-button--santander c-button--disabled"
            }, toDisplayString(unref(contentStore).messages.next), 33)),
            createBaseVNode("div", {
              class: "c-uncompleted-bubble",
              innerHTML: unref(uncompletedMessage)
            }, null, 8, _hoisted_6$c)
          ])
        ])
      ]);
    };
  }
};
const AppLearningVideo_vue_vue_type_style_index_0_scoped_126a2471_lang = "";
const _withScopeId$3 = (n) => (pushScopeId("data-v-126a2471"), n = n(), popScopeId(), n);
const _hoisted_1$e = ["poster", "src", "autoplay"];
const _hoisted_2$e = ["label", "src", "default"];
const _hoisted_3$d = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_bgCarrier",
  "stroke-width": "0"
}, null, -1));
const _hoisted_4$d = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_tracerCarrier",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, null, -1));
const _hoisted_5$c = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", { id: "SVGRepo_iconCarrier" }, [
  /* @__PURE__ */ createBaseVNode("title", null, "play [#1003]"),
  /* @__PURE__ */ createBaseVNode("desc", null, "Created with Sketch."),
  /* @__PURE__ */ createBaseVNode("defs"),
  /* @__PURE__ */ createBaseVNode("g", {
    id: "Page-1",
    stroke: "none",
    "stroke-width": "1",
    fill: "none",
    "fill-rule": "evenodd"
  }, [
    /* @__PURE__ */ createBaseVNode("g", {
      id: "Dribbble-Light-Preview",
      transform: "translate(-347.000000, -3766.000000)",
      fill: "#ffffff"
    }, [
      /* @__PURE__ */ createBaseVNode("g", {
        id: "icons",
        transform: "translate(56.000000, 160.000000)"
      }, [
        /* @__PURE__ */ createBaseVNode("path", {
          d: "M296.494737,3608.57322 L292.500752,3606.14219 C291.83208,3605.73542 291,3606.25002 291,3607.06891 L291,3611.93095 C291,3612.7509 291.83208,3613.26444 292.500752,3612.85767 L296.494737,3610.42771 C297.168421,3610.01774 297.168421,3608.98319 296.494737,3608.57322",
          id: "play-[#1003]"
        })
      ])
    ])
  ])
], -1));
const _hoisted_6$b = [
  _hoisted_3$d,
  _hoisted_4$d,
  _hoisted_5$c
];
const _hoisted_7$b = { class: "video-controls" };
const _hoisted_8$b = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("div", { class: "gray-fade" }, null, -1));
const _hoisted_9$b = { class: "play-pause-progress" };
const _hoisted_10$a = { class: "play-pause-button" };
const _hoisted_11$a = {
  key: 0,
  class: "play-button",
  width: "22px",
  viewBox: "-0.5 0 7 7",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  fill: "#000000"
};
const _hoisted_12$a = /* @__PURE__ */ createStaticVNode('<g id="SVGRepo_bgCarrier" stroke-width="0" data-v-126a2471></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" data-v-126a2471></g><g id="SVGRepo_iconCarrier" data-v-126a2471><title data-v-126a2471>play [#1003]</title><desc data-v-126a2471>Created with Sketch.</desc><defs data-v-126a2471></defs><g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" data-v-126a2471><g id="Dribbble-Light-Preview" transform="translate(-347.000000, -3766.000000)" fill="#ffffff" data-v-126a2471><g id="icons" transform="translate(56.000000, 160.000000)" data-v-126a2471><path d="M296.494737,3608.57322 L292.500752,3606.14219 C291.83208,3605.73542 291,3606.25002 291,3607.06891 L291,3611.93095 C291,3612.7509 291.83208,3613.26444 292.500752,3612.85767 L296.494737,3610.42771 C297.168421,3610.01774 297.168421,3608.98319 296.494737,3608.57322" id="play-[#1003]" data-v-126a2471></path></g></g></g></g>', 3);
const _hoisted_15$9 = [
  _hoisted_12$a
];
const _hoisted_16$9 = {
  key: 1,
  class: "play-button",
  width: "22px",
  viewBox: "-1 0 8 8",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  fill: "#000000"
};
const _hoisted_17$9 = /* @__PURE__ */ createStaticVNode('<g id="SVGRepo_bgCarrier" stroke-width="0" data-v-126a2471></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" data-v-126a2471></g><g id="SVGRepo_iconCarrier" data-v-126a2471><title data-v-126a2471>pause [#ffffff]</title><desc data-v-126a2471>Created with Sketch.</desc><defs data-v-126a2471></defs><g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" data-v-126a2471><g id="Dribbble-Light-Preview" transform="translate(-227.000000, -3765.000000)" fill="#ffffff" data-v-126a2471><g id="icons" transform="translate(56.000000, 160.000000)" data-v-126a2471><path d="M172,3605 C171.448,3605 171,3605.448 171,3606 L171,3612 C171,3612.552 171.448,3613 172,3613 C172.552,3613 173,3612.552 173,3612 L173,3606 C173,3605.448 172.552,3605 172,3605 M177,3606 L177,3612 C177,3612.552 176.552,3613 176,3613 C175.448,3613 175,3612.552 175,3612 L175,3606 C175,3605.448 175.448,3605 176,3605 C176.552,3605 177,3605.448 177,3606" id="pause-[#ffffff]" data-v-126a2471></path></g></g></g></g>', 3);
const _hoisted_20$9 = [
  _hoisted_17$9
];
const _hoisted_21$9 = { class: "progress-number" };
const _hoisted_22$8 = ["max", "disabled"];
const _hoisted_23$8 = { class: "subtitles__options" };
const _hoisted_24$8 = ["onClick"];
const _hoisted_25$8 = /* @__PURE__ */ createStaticVNode('<g id="SVGRepo_bgCarrier" stroke-width="0" data-v-126a2471></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" data-v-126a2471></g><g id="SVGRepo_iconCarrier" data-v-126a2471><title data-v-126a2471>cc [#ffffff]</title><desc data-v-126a2471>Created with Sketch.</desc><defs data-v-126a2471></defs><g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" data-v-126a2471><g id="Dribbble-Light-Preview" transform="translate(-140.000000, -4039.000000)" fill="#ffffff" data-v-126a2471><g id="icons" transform="translate(56.000000, 160.000000)" data-v-126a2471><path d="M100,3892 L100,3892 C100,3892.552 99.552,3893 99,3893 L97,3893 C95.895,3893 95,3892.105 95,3891 L95,3887 C95,3885.895 95.895,3885 97,3885 L99,3885 C99.552,3885 100,3885.448 100,3886 C100,3886.552 99.552,3887 99,3887 L98,3887 C97.448,3887 97,3887.448 97,3888 L97,3890 C97,3890.552 97.448,3891 98,3891 L99,3891 C99.552,3891 100,3891.448 100,3892 M93,3892 L93,3892 C93,3892.552 92.552,3893 92,3893 L90,3893 C88.895,3893 88,3892.105 88,3891 L88,3887 C88,3885.895 88.895,3885 90,3885 L92,3885 C92.552,3885 93,3885.448 93,3886 C93,3886.552 92.552,3887 92,3887 L91,3887 C90.448,3887 90,3887.448 90,3888 L90,3890 C90,3890.552 90.448,3891 91,3891 L92,3891 C92.552,3891 93,3891.448 93,3892 M101,3897 L87,3897 C86.448,3897 86,3896.552 86,3896 L86,3882 C86,3881.448 86.448,3881 87,3881 L101,3881 C101.552,3881 102,3881.448 102,3882 L102,3896 C102,3896.552 101.552,3897 101,3897 M84,3881 L84,3897 C84,3898.105 84.895,3899 86,3899 L102,3899 C103.105,3899 104,3898.105 104,3897 L104,3881 C104,3879.895 103.105,3879 102,3879 L86,3879 C84.895,3879 84,3879.895 84,3881" id="cc-[#ffffff]" data-v-126a2471></path></g></g></g></g>', 3);
const _hoisted_28$7 = [
  _hoisted_25$8
];
const _hoisted_29$7 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_bgCarrier",
  "stroke-width": "0"
}, null, -1));
const _hoisted_30$7 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_tracerCarrier",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, null, -1));
const _hoisted_31$6 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", { id: "SVGRepo_iconCarrier" }, [
  /* @__PURE__ */ createBaseVNode("path", {
    d: "M16 9.50009L21 14.5001M21 9.50009L16 14.5001M4.6 9.00009H5.5012C6.05213 9.00009 6.32759 9.00009 6.58285 8.93141C6.80903 8.87056 7.02275 8.77046 7.21429 8.63566C7.43047 8.48353 7.60681 8.27191 7.95951 7.84868L10.5854 4.69758C11.0211 4.17476 11.2389 3.91335 11.4292 3.88614C11.594 3.86258 11.7597 3.92258 11.8712 4.04617C12 4.18889 12 4.52917 12 5.20973V18.7904C12 19.471 12 19.8113 11.8712 19.954C11.7597 20.0776 11.594 20.1376 11.4292 20.114C11.239 20.0868 11.0211 19.8254 10.5854 19.3026L7.95951 16.1515C7.60681 15.7283 7.43047 15.5166 7.21429 15.3645C7.02275 15.2297 6.80903 15.1296 6.58285 15.0688C6.32759 15.0001 6.05213 15.0001 5.5012 15.0001H4.6C4.03995 15.0001 3.75992 15.0001 3.54601 14.8911C3.35785 14.7952 3.20487 14.6422 3.10899 14.4541C3 14.2402 3 13.9601 3 13.4001V10.6001C3 10.04 3 9.76001 3.10899 9.54609C3.20487 9.35793 3.35785 9.20495 3.54601 9.10908C3.75992 9.00009 4.03995 9.00009 4.6 9.00009Z",
    stroke: "#ffffff",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  })
], -1));
const _hoisted_32$5 = [
  _hoisted_29$7,
  _hoisted_30$7,
  _hoisted_31$6
];
const _hoisted_33$5 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_bgCarrier",
  "stroke-width": "0"
}, null, -1));
const _hoisted_34$5 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", {
  id: "SVGRepo_tracerCarrier",
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}, null, -1));
const _hoisted_35$4 = /* @__PURE__ */ _withScopeId$3(() => /* @__PURE__ */ createBaseVNode("g", { id: "SVGRepo_iconCarrier" }, [
  /* @__PURE__ */ createBaseVNode("path", {
    d: "M16.0004 9.00009C16.6281 9.83575 17 10.8745 17 12.0001C17 13.1257 16.6281 14.1644 16.0004 15.0001M18 5.29177C19.8412 6.93973 21 9.33459 21 12.0001C21 14.6656 19.8412 17.0604 18 18.7084M4.6 9.00009H5.5012C6.05213 9.00009 6.32759 9.00009 6.58285 8.93141C6.80903 8.87056 7.02275 8.77046 7.21429 8.63566C7.43047 8.48353 7.60681 8.27191 7.95951 7.84868L10.5854 4.69758C11.0211 4.17476 11.2389 3.91335 11.4292 3.88614C11.594 3.86258 11.7597 3.92258 11.8712 4.04617C12 4.18889 12 4.52917 12 5.20973V18.7904C12 19.471 12 19.8113 11.8712 19.954C11.7597 20.0776 11.594 20.1376 11.4292 20.114C11.239 20.0868 11.0211 19.8254 10.5854 19.3026L7.95951 16.1515C7.60681 15.7283 7.43047 15.5166 7.21429 15.3645C7.02275 15.2297 6.80903 15.1296 6.58285 15.0688C6.32759 15.0001 6.05213 15.0001 5.5012 15.0001H4.6C4.03995 15.0001 3.75992 15.0001 3.54601 14.8911C3.35785 14.7952 3.20487 14.6422 3.10899 14.4541C3 14.2402 3 13.9601 3 13.4001V10.6001C3 10.04 3 9.76001 3.10899 9.54609C3.20487 9.35793 3.35785 9.20495 3.54601 9.10908C3.75992 9.00009 4.03995 9.00009 4.6 9.00009Z",
    stroke: "#ffffff",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  })
], -1));
const _hoisted_36$4 = [
  _hoisted_33$5,
  _hoisted_34$5,
  _hoisted_35$4
];
const _hoisted_37$4 = { class: "volume-slider" };
const _hoisted_38$4 = /* @__PURE__ */ createStaticVNode('<div class="fullscreen-button" data-v-126a2471><svg width="26px" height="26px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-126a2471><g id="SVGRepo_bgCarrier" stroke-width="0" data-v-126a2471></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" data-v-126a2471></g><g id="SVGRepo_iconCarrier" data-v-126a2471><path d="M4 1.5C2.61929 1.5 1.5 2.61929 1.5 4V8.5C1.5 9.05228 1.94772 9.5 2.5 9.5H3.5C4.05228 9.5 4.5 9.05228 4.5 8.5V4.5H8.5C9.05228 4.5 9.5 4.05228 9.5 3.5V2.5C9.5 1.94772 9.05228 1.5 8.5 1.5H4Z" fill="#ffffff" data-v-126a2471></path><path d="M20 1.5C21.3807 1.5 22.5 2.61929 22.5 4V8.5C22.5 9.05228 22.0523 9.5 21.5 9.5H20.5C19.9477 9.5 19.5 9.05228 19.5 8.5V4.5H15.5C14.9477 4.5 14.5 4.05228 14.5 3.5V2.5C14.5 1.94772 14.9477 1.5 15.5 1.5H20Z" fill="#ffffff" data-v-126a2471></path><path d="M20 22.5C21.3807 22.5 22.5 21.3807 22.5 20V15.5C22.5 14.9477 22.0523 14.5 21.5 14.5H20.5C19.9477 14.5 19.5 14.9477 19.5 15.5V19.5H15.5C14.9477 19.5 14.5 19.9477 14.5 20.5V21.5C14.5 22.0523 14.9477 22.5 15.5 22.5H20Z" fill="#ffffff" data-v-126a2471></path><path d="M1.5 20C1.5 21.3807 2.61929 22.5 4 22.5H8.5C9.05228 22.5 9.5 22.0523 9.5 21.5V20.5C9.5 19.9477 9.05228 19.5 8.5 19.5H4.5V15.5C4.5 14.9477 4.05228 14.5 3.5 14.5H2.5C1.94772 14.5 1.5 14.9477 1.5 15.5V20Z" fill="#ffffff" data-v-126a2471></path></g></svg></div>', 1);
const _hoisted_39$3 = [
  _hoisted_38$4
];
const _hoisted_40$3 = /* @__PURE__ */ createStaticVNode('<div class="no-fullscreen-button" data-v-126a2471><svg width="26px" height="26px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-126a2471><g id="SVGRepo_bgCarrier" stroke-width="0" data-v-126a2471></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" data-v-126a2471></g><g id="SVGRepo_iconCarrier" data-v-126a2471><path d="M7 9.5C8.38071 9.5 9.5 8.38071 9.5 7V2.5C9.5 1.94772 9.05228 1.5 8.5 1.5H7.5C6.94772 1.5 6.5 1.94772 6.5 2.5V6.5H2.5C1.94772 6.5 1.5 6.94772 1.5 7.5V8.5C1.5 9.05228 1.94772 9.5 2.5 9.5H7Z" fill="#ffffff" data-v-126a2471></path><path d="M17 9.5C15.6193 9.5 14.5 8.38071 14.5 7V2.5C14.5 1.94772 14.9477 1.5 15.5 1.5H16.5C17.0523 1.5 17.5 1.94772 17.5 2.5V6.5H21.5C22.0523 6.5 22.5 6.94772 22.5 7.5V8.5C22.5 9.05228 22.0523 9.5 21.5 9.5H17Z" fill="#ffffff" data-v-126a2471></path><path d="M17 14.5C15.6193 14.5 14.5 15.6193 14.5 17V21.5C14.5 22.0523 14.9477 22.5 15.5 22.5H16.5C17.0523 22.5 17.5 22.0523 17.5 21.5V17.5H21.5C22.0523 17.5 22.5 17.0523 22.5 16.5V15.5C22.5 14.9477 22.0523 14.5 21.5 14.5H17Z" fill="#ffffff" data-v-126a2471></path><path d="M9.5 17C9.5 15.6193 8.38071 14.5 7 14.5H2.5C1.94772 14.5 1.5 14.9477 1.5 15.5V16.5C1.5 17.0523 1.94772 17.5 2.5 17.5H6.5V21.5C6.5 22.0523 6.94772 22.5 7.5 22.5H8.5C9.05228 22.5 9.5 22.0523 9.5 21.5V17Z" fill="#ffffff" data-v-126a2471></path></g></svg></div>', 1);
const _hoisted_41$4 = [
  _hoisted_40$3
];
const _sfc_main$f = {
  __name: "AppLearningVideo",
  props: ["video"],
  emits: ["videoended", "videoloaded"],
  setup(__props, { emit: emits }) {
    var _a;
    const props = __props;
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const isIOS = ref(/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream);
    const videoContainer = ref(null);
    const video = ref(null);
    const isVideoFullscreen = ref(false);
    const isVideoCompleted = ref(contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 2);
    computed(() => {
      const ret = contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content;
      initializeVideoComponent();
      return ret;
    });
    const freeNavigation = computed(
      () => {
        var _a2;
        return ((_a2 = props.video) == null ? void 0 : _a2.v_free_navigation) !== false || isVideoCompleted.value;
      }
    );
    function initializeVideoComponent() {
      var _a2, _b, _c, _d, _e, _f;
      if (video.value != null) {
        videoContainer.value.onfullscreenchange = () => isVideoFullscreen.value = !isVideoFullscreen.value;
        volumeInput.value = 100;
        video.value.volume = 1;
        videoVolume.value = ref((_a2 = video.value) == null ? void 0 : _a2.volume);
        video.value.ontimeupdate = updateProgressBar;
        video.value.ondurationchange = videoInitialize;
        for (let index = 0; index < ((_b = video.value) == null ? void 0 : _b.textTracks.length); index++) {
          video.value.textTracks[index].mode = "hidden";
        }
        for (let index = 0; index < ((_d = (_c = props == null ? void 0 : props.video) == null ? void 0 : _c.v_subtitles) == null ? void 0 : _d.length); index++) {
          if ((_f = (_e = props.video) == null ? void 0 : _e.v_subtitles[index]) == null ? void 0 : _f.s_default) {
            onClickSubtitles(index);
          }
        }
        const instance = getCurrentInstance();
        const parentElement = instance && instance.vnode.el.parentNode;
        new MutationObserver((mutationsList) => {
          for (let mutation of mutationsList) {
            if (mutation.type === "attributes" && mutation.attributeName === "class") {
              if (!parentElement.className.includes("is-selected") && !isVideoPaused.value) {
                playPause();
              }
            }
          }
        }).observe(parentElement, { attributes: true });
      }
    }
    const videoInitialize = () => {
      var _a2;
      return videoDuration.value = (_a2 = video.value) == null ? void 0 : _a2.duration;
    };
    function videoEnded() {
      isVideoCompleted.value = true;
      emits("videoended");
    }
    const videoPlayIcon = ref(null);
    const isVideoPaused = ref(((_a = props.video) == null ? void 0 : _a.v_autoplay) ? false : true);
    const playPause = () => {
      if (video.value.paused) {
        video.value.play();
        isVideoPaused.value = false;
      } else {
        video.value.pause();
        isVideoPaused.value = true;
      }
    };
    const isMouseOverSubtitle = ref(false);
    const subtitlesSelected = ref(null);
    const mouseOverSubtitle = () => isMouseOverSubtitle.value = true;
    const mouseLeaveSubtitle = () => isMouseOverSubtitle.value = false;
    const onClickSubtitles = (i) => {
      subtitlesSelected.value = i;
      for (let j = 0; j < video.value.textTracks.length; j++) {
        if (j === i) {
          video.value.textTracks[j].mode = "showing";
        } else {
          video.value.textTracks[j].mode = "hidden";
        }
      }
    };
    const volumeLine = ref(null);
    const videoVolume = ref(null);
    const videoVolumeControl = ref(null);
    const isMouseOverVolume = ref(false);
    const lastVolume = ref(1);
    const volumeInput = ref(null);
    const onChangeVolumeSlider = (e) => {
      var _a2;
      video.value.volume = e.target.value / 100;
      videoVolume.value = ref((_a2 = video.value) == null ? void 0 : _a2.volume);
      volumeLine.value.style.width = e.target.value + "%";
    };
    const mouseOverVolume = () => isMouseOverVolume.value = true;
    const mouseLeaveVolume = () => isMouseOverVolume.value = false;
    const onClickMute = () => {
      var _a2;
      lastVolume.value = video.value.volume;
      video.value.volume = 0;
      videoVolume.value = ref((_a2 = video.value) == null ? void 0 : _a2.volume);
      volumeLine.value.style.width = "0%";
      volumeInput.value = 0;
    };
    const onClickUnmute = () => {
      var _a2;
      volumeInput.value = lastVolume.value * 100;
      video.value.volume = lastVolume.value;
      videoVolume.value = ref((_a2 = video.value) == null ? void 0 : _a2.volume);
      volumeLine.value.style.width = lastVolume.value * 100 + "%";
    };
    const videoTime = ref(0);
    const videoDuration = ref(0);
    const progressLine = ref(null);
    const isInputChanging = ref(false);
    const secondsToMinutes = (seconds) => {
      const minutes = Math.floor(seconds / 60);
      const secondsLeft = Math.floor(seconds % 60);
      const formattedSeconds = secondsLeft.toString().padStart(2, "0");
      return `${minutes}:${formattedSeconds}`;
    };
    const updateProgressBar = () => {
      var _a2, _b;
      if (!isInputChanging.value)
        videoTime.value = ((_a2 = video.value) == null ? void 0 : _a2.currentTime) || 0;
      progressLine.value.style.width = ((_b = video.value) == null ? void 0 : _b.currentTime) / videoDuration.value * 100 + "%";
    };
    let timeoutId = null;
    const seekVideo = () => {
      if (!freeNavigation.value)
        return;
      progressLine.value.style.width = videoTime.value / videoDuration.value * 100 + "%";
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        video.value.currentTime = videoTime.value;
      }, 50);
    };
    const mouseDownProgressInput = () => {
      if (!freeNavigation.value)
        return;
      if (!isVideoPaused.value)
        video.value.pause();
      isInputChanging.value = true;
    };
    const mouseUpProgressInput = () => {
      if (!freeNavigation.value)
        return;
      if (!isVideoPaused.value)
        video.value.play();
      isInputChanging.value = false;
    };
    const enterFullscreen = () => {
      var _a2, _b, _c, _d, _e, _f;
      if ((_a2 = videoContainer.value) == null ? void 0 : _a2.requestFullscreen) {
        (_b = videoContainer.value) == null ? void 0 : _b.requestFullscreen();
      } else if ((_c = videoContainer.value) == null ? void 0 : _c.webkitRequestFullscreen) {
        (_d = videoContainer.value) == null ? void 0 : _d.webkitRequestFullscreen();
      } else if ((_e = videoContainer.value) == null ? void 0 : _e.msRequestFullscreen) {
        (_f = videoContainer.value) == null ? void 0 : _f.msRequestFullscreen();
      }
    };
    const exitFullscreen = () => {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    };
    onMounted(() => {
      initializeVideoComponent();
    });
    return (_ctx, _cache) => {
      var _a2, _b, _c, _d, _e, _f, _g;
      return openBlock(), createElementBlock("div", {
        class: "app-learning-video-container",
        ref_key: "videoContainer",
        ref: videoContainer,
        onClick: _cache[10] || (_cache[10] = ($event) => playPause())
      }, [
        createBaseVNode("video", {
          ref_key: "video",
          ref: video,
          preload: "auto",
          playsinline: "",
          poster: (_a2 = props.video) == null ? void 0 : _a2.v_poster,
          onLoadeddata: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("videoloaded")),
          onEnded: _cache[1] || (_cache[1] = ($event) => videoEnded()),
          src: (_b = props.video) == null ? void 0 : _b.v_src,
          autoplay: (_c = props.video) == null ? void 0 : _c.v_autoplay
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList((_d = props.video) == null ? void 0 : _d.v_subtitles, (subtitle, i) => {
            return openBlock(), createElementBlock("track", {
              key: i,
              kind: "subtitles",
              label: subtitle.s_label,
              src: subtitle.s_src,
              default: subtitle == null ? void 0 : subtitle.s_default
            }, null, 8, _hoisted_2$e);
          }), 128))
        ], 40, _hoisted_1$e),
        createVNode(Transition, { name: "fade-play" }, {
          default: withCtx(() => [
            isVideoPaused.value ? (openBlock(), createElementBlock("svg", {
              key: 0,
              ref_key: "videoPlayIcon",
              ref: videoPlayIcon,
              class: "video-play-icon",
              width: "100px",
              viewBox: "-0.5 0 7 7",
              version: "1.1",
              xmlns: "http://www.w3.org/2000/svg",
              "xmlns:xlink": "http://www.w3.org/1999/xlink",
              fill: "#000000",
              opacity: "0.7"
            }, _hoisted_6$b, 512)) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        createBaseVNode("div", _hoisted_7$b, [
          _hoisted_8$b,
          createBaseVNode("div", {
            class: "video-progress",
            onClick: _cache[3] || (_cache[3] = withModifiers(() => {
            }, ["stop"]))
          }, [
            createBaseVNode("div", _hoisted_9$b, [
              createBaseVNode("span", _hoisted_10$a, [
                isVideoPaused.value ? (openBlock(), createElementBlock("svg", _hoisted_11$a, _hoisted_15$9)) : (openBlock(), createElementBlock("svg", _hoisted_16$9, _hoisted_20$9))
              ]),
              createBaseVNode("span", _hoisted_21$9, toDisplayString(secondsToMinutes(videoTime.value)) + " / " + toDisplayString(secondsToMinutes(videoDuration.value)), 1)
            ]),
            createBaseVNode("div", {
              class: "progress-line",
              ref_key: "progressLine",
              ref: progressLine
            }, null, 512),
            withDirectives(createBaseVNode("input", {
              class: "progress-input",
              type: "range",
              step: "0.2",
              min: "0",
              onMousedown: mouseDownProgressInput,
              onMouseup: mouseUpProgressInput,
              max: videoDuration.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => videoTime.value = $event),
              onInput: seekVideo,
              disabled: !unref(freeNavigation)
            }, null, 40, _hoisted_22$8), [
              [vModelText, videoTime.value]
            ])
          ]),
          createBaseVNode("div", {
            class: "video-buttons",
            onClick: _cache[9] || (_cache[9] = withModifiers(() => {
            }, ["stop"]))
          }, [
            ((_e = props.video) == null ? void 0 : _e.v_subtitles) ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "video-subtitles-control",
              onMouseleave: mouseLeaveSubtitle
            }, [
              withDirectives(createBaseVNode("div", _hoisted_23$8, [
                createBaseVNode("button", {
                  class: normalizeClass(["subtitles__select", subtitlesSelected.value === null && "subtitles--selected"]),
                  onClick: _cache[4] || (_cache[4] = ($event) => onClickSubtitles(null))
                }, toDisplayString(unref(contentStore).messages.off), 3),
                (openBlock(true), createElementBlock(Fragment, null, renderList((_f = props.video) == null ? void 0 : _f.v_subtitles, (subtitle, i) => {
                  return openBlock(), createElementBlock("button", {
                    class: normalizeClass(["subtitles__select", subtitlesSelected.value === i && "subtitles--selected"]),
                    key: i,
                    onClick: ($event) => onClickSubtitles(i)
                  }, toDisplayString(subtitle.s_label), 11, _hoisted_24$8);
                }), 128))
              ], 512), [
                [vShow, isMouseOverSubtitle.value]
              ]),
              (openBlock(), createElementBlock("svg", {
                class: "video-subtitles-control__button",
                width: "26px",
                viewBox: "0 0 20 20",
                version: "1.1",
                xmlns: "http://www.w3.org/2000/svg",
                "xmlns:xlink": "http://www.w3.org/1999/xlink",
                fill: "#ffffff",
                stroke: "#ffffff",
                onMouseover: mouseOverSubtitle
              }, _hoisted_28$7, 32))
            ], 32)) : createCommentVNode("", true),
            !isIOS.value ? (openBlock(), createElementBlock("div", {
              key: 1,
              class: "video-volume-control",
              onMouseleave: mouseLeaveVolume,
              ref_key: "videoVolumeControl",
              ref: videoVolumeControl
            }, [
              createBaseVNode("div", {
                class: "volume-button",
                onMouseover: mouseOverVolume
              }, [
                ((_g = videoVolume.value) == null ? void 0 : _g.value) === 0 ? (openBlock(), createElementBlock("svg", {
                  key: 0,
                  onClick: _cache[5] || (_cache[5] = ($event) => onClickUnmute()),
                  width: "30px",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg"
                }, _hoisted_32$5)) : (openBlock(), createElementBlock("svg", {
                  key: 1,
                  onClick: _cache[6] || (_cache[6] = ($event) => onClickMute()),
                  width: "30px",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg"
                }, _hoisted_36$4))
              ], 32),
              withDirectives(createBaseVNode("div", _hoisted_37$4, [
                createBaseVNode("div", {
                  class: "volume-line",
                  ref_key: "volumeLine",
                  ref: volumeLine
                }, null, 512),
                withDirectives(createBaseVNode("input", {
                  type: "range",
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => volumeInput.value = $event),
                  class: "volume-input",
                  min: "0",
                  max: "100",
                  orient: "vertical",
                  onInput: onChangeVolumeSlider
                }, null, 544), [
                  [vModelText, volumeInput.value]
                ])
              ], 512), [
                [vShow, isMouseOverVolume.value]
              ])
            ], 544)) : createCommentVNode("", true),
            !isVideoFullscreen.value && !isIOS.value ? (openBlock(), createElementBlock("div", {
              key: 2,
              class: "video-fullscreen-control",
              onClick: _cache[8] || (_cache[8] = ($event) => enterFullscreen())
            }, _hoisted_39$3)) : !isIOS.value ? (openBlock(), createElementBlock("div", {
              key: 3,
              class: "video-fullscreen-control",
              onClick: exitFullscreen
            }, _hoisted_41$4)) : createCommentVNode("", true)
          ])
        ])
      ], 512);
    };
  }
};
const AppLearningVideo = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-126a2471"]]);
const _hoisted_1$d = { class: "l-main" };
const _hoisted_2$d = { class: "l-main__container" };
const _hoisted_3$c = { class: "l-main__body" };
const _hoisted_4$c = { class: "l-main__content" };
const _hoisted_5$b = { class: "l-main__page" };
const _hoisted_6$a = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$8,
  class: "logo-app"
}, null, -1);
const _hoisted_7$a = { class: "l-main__pageInner l-main__pageInner--centered" };
const _hoisted_8$a = { class: "p-learntok__block" };
const _hoisted_9$a = {
  href: "#",
  class: "p-learntok__link etvrc4k3"
};
const _hoisted_10$9 = {
  class: "p-learntok__container",
  style: { "width": "56px", "height": "56px" }
};
const _hoisted_11$9 = {
  class: "p-learntok__avatar",
  style: { "width": "50px", "height": "50px" }
};
const _hoisted_12$9 = ["src"];
const _hoisted_13$9 = { class: "p-learntok__content" };
const _hoisted_14$8 = { class: "p-learntok__info" };
const _hoisted_15$8 = { class: "p-learntok__author" };
const _hoisted_16$8 = {
  href: "#",
  class: "p-learntok__link etvrc4k3"
};
const _hoisted_17$8 = {
  class: "p-learntok__container",
  style: { "width": "56px", "height": "56px" }
};
const _hoisted_18$8 = {
  class: "p-learntok__avatar",
  style: { "width": "50px", "height": "50px" }
};
const _hoisted_19$8 = ["src"];
const _hoisted_20$8 = {
  class: "p-learntok__author__anchor",
  href: "#"
};
const _hoisted_21$8 = { class: "p-learntok__author__title" };
const _hoisted_22$7 = { class: "p-learntok__author__name" };
const _hoisted_23$7 = { class: "p-learntok__tags" };
const _hoisted_24$7 = { class: "p-learntok__tag" };
const _hoisted_25$7 = { class: "u-fw--medium" };
const _hoisted_26$6 = /* @__PURE__ */ createBaseVNode("span", { class: "p-learntok__space" }, " ", -1);
const _hoisted_27$6 = { class: "p-learntok__related" };
const _hoisted_28$6 = { href: "#" };
const _hoisted_29$6 = /* @__PURE__ */ createBaseVNode("svg", {
  fill: "rgba(22, 24, 35, 1)",
  viewBox: "0 0 48 48",
  xmlns: "http://www.w3.org/2000/svg",
  width: "1em",
  height: "1em"
}, [
  /* @__PURE__ */ createBaseVNode("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M35.0001 10.7587C35.0001 10.1169 34.4041 9.64129 33.7784 9.78359L17.7902 13.4192C17.335 13.5227 17.0119 13.9275 17.0119 14.3943V37.9972H17.0109C17.0374 40.1644 14.8022 42.4189 11.612 43.2737C8.05093 44.2279 4.64847 43.0769 4.01236 40.7028C3.37624 38.3288 5.74735 35.6308 9.30838 34.6766C10.606 34.3289 11.8826 34.2608 13.0119 34.4294V14.3943C13.0119 12.0601 14.6271 10.0364 16.9033 9.5188L32.8914 5.88317C36.0204 5.17165 39.0001 7.54986 39.0001 10.7587V33.1191C39.084 35.3108 36.8331 37.6109 33.6032 38.4763C30.0421 39.4305 26.6397 38.2795 26.0036 35.9055C25.3675 33.5315 27.7386 30.8334 31.2996 29.8792C32.5961 29.5319 33.8715 29.4635 35.0001 29.6316V10.7587Z"
  })
], -1);
const _hoisted_30$6 = { class: "p-learntok__video" };
const _hoisted_31$5 = { class: "p-learntok__card__video" };
const _hoisted_32$4 = { class: "p-learntok__card__content" };
const _hoisted_33$4 = { class: "p-learntok__card__wrapper" };
const _hoisted_34$4 = /* @__PURE__ */ createBaseVNode("div", { class: "p-learntok__card__bottom" }, null, -1);
const _hoisted_35$3 = { class: "p-learntok__comments" };
const _hoisted_36$3 = {
  class: "p-learntok__avatar",
  style: { "width": "40px", "height": "40px" }
};
const _hoisted_37$3 = ["src"];
const _hoisted_38$3 = { class: "p-learntok__comment__content" };
const _hoisted_39$2 = { class: "p-learntok__author__title" };
const _hoisted_40$2 = ["innerHTML"];
const _hoisted_41$3 = {
  key: 0,
  class: "p-learntok__input"
};
const _hoisted_42$3 = ["placeholder"];
const _hoisted_43$3 = {
  type: "submit",
  class: "c-button c-button--learntok c-button--outline"
};
const _sfc_main$e = {
  __name: "LearntokApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const content = computed(() => {
      const ret = contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content;
      init();
      return ret;
    });
    const videos = ref([]);
    const pushVideo = () => videos.value.push(0);
    const videoEnded = (i) => {
      videos.value[i] = 1;
      if (videos.value.length > 0 && videos.value.every((video) => video === 1) && contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 1) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    };
    function init() {
      videos.value = [];
      if (configStore.config.free_navigation === true) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    }
    onMounted(() => {
      document.body.classList.add("t-learntok");
      init();
    });
    onUnmounted(() => document.body.classList.remove("t-learntok"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$d, [
        createBaseVNode("div", _hoisted_2$d, [
          createBaseVNode("div", _hoisted_3$c, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$c, [
              createBaseVNode("div", _hoisted_5$b, [
                _hoisted_6$a,
                createBaseVNode("div", _hoisted_7$a, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content), (post, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: i,
                      class: "p-learntok"
                    }, [
                      createBaseVNode("div", _hoisted_8$a, [
                        createBaseVNode("div", _hoisted_9$a, [
                          createBaseVNode("div", _hoisted_10$9, [
                            createBaseVNode("span", _hoisted_11$9, [
                              createBaseVNode("img", {
                                src: post.c_user.u_avatar_src
                              }, null, 8, _hoisted_12$9)
                            ])
                          ])
                        ]),
                        createBaseVNode("div", _hoisted_13$9, [
                          createBaseVNode("div", _hoisted_14$8, [
                            createBaseVNode("div", _hoisted_15$8, [
                              createBaseVNode("div", _hoisted_16$8, [
                                createBaseVNode("div", _hoisted_17$8, [
                                  createBaseVNode("span", _hoisted_18$8, [
                                    createBaseVNode("img", {
                                      src: post.c_user.u_avatar_src
                                    }, null, 8, _hoisted_19$8)
                                  ])
                                ])
                              ]),
                              createBaseVNode("div", _hoisted_20$8, [
                                createBaseVNode("h3", _hoisted_21$8, toDisplayString(post.c_user.u_username), 1),
                                createBaseVNode("h4", _hoisted_22$7, toDisplayString(post.c_user.u_name), 1)
                              ])
                            ]),
                            createBaseVNode("div", _hoisted_23$7, [
                              createTextVNode(toDisplayString(post.c_desc) + " ", 1),
                              (openBlock(true), createElementBlock(Fragment, null, renderList(post.c_hashtags, (hashtag, j) => {
                                return openBlock(), createElementBlock("span", { key: j }, [
                                  createBaseVNode("div", _hoisted_24$7, [
                                    createBaseVNode("strong", _hoisted_25$7, toDisplayString(hashtag), 1)
                                  ]),
                                  _hoisted_26$6
                                ]);
                              }), 128))
                            ]),
                            createBaseVNode("h4", _hoisted_27$6, [
                              createBaseVNode("div", _hoisted_28$6, [
                                _hoisted_29$6,
                                createBaseVNode("span", null, toDisplayString(post.c_song), 1)
                              ])
                            ])
                          ]),
                          createBaseVNode("div", _hoisted_30$6, [
                            createBaseVNode("div", {
                              class: normalizeClass([
                                "p-learntok__card c-video",
                                post.c_video_orientation === "horizontal" ? "c-video--16/9" : "c-video--9/16"
                              ])
                            }, [
                              createBaseVNode("div", _hoisted_31$5, [
                                createBaseVNode("div", _hoisted_32$4, [
                                  createBaseVNode("div", _hoisted_33$4, [
                                    createVNode(AppLearningVideo, {
                                      video: post.c_video,
                                      onVideoloaded: pushVideo,
                                      onVideoended: ($event) => videoEnded(i)
                                    }, null, 8, ["video", "onVideoended"])
                                  ])
                                ]),
                                _hoisted_34$4
                              ])
                            ], 2)
                          ])
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_35$3, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(post.c_comments, (comment, i2) => {
                          return openBlock(), createElementBlock("div", {
                            key: i2,
                            class: "p-learntok__comment"
                          }, [
                            createBaseVNode("span", _hoisted_36$3, [
                              createBaseVNode("img", {
                                src: comment.cm_user.u_avatar_src
                              }, null, 8, _hoisted_37$3)
                            ]),
                            createBaseVNode("div", _hoisted_38$3, [
                              createBaseVNode("h3", _hoisted_39$2, toDisplayString(comment.cm_user.u_name), 1),
                              createBaseVNode("p", {
                                class: "p-learntok__comment__text",
                                innerHTML: comment.cm_content
                              }, null, 8, _hoisted_40$2),
                              createBaseVNode("time", null, toDisplayString(comment.cm_days), 1)
                            ])
                          ]);
                        }), 128)),
                        post.c_add_comment ? (openBlock(), createElementBlock("div", _hoisted_41$3, [
                          createBaseVNode("input", {
                            type: "text",
                            name: "comment",
                            placeholder: unref(contentStore).messages.add_comment
                          }, null, 8, _hoisted_42$3),
                          createBaseVNode("button", _hoisted_43$3, toDisplayString(unref(contentStore).messages.post), 1)
                        ])) : createCommentVNode("", true)
                      ])
                    ]);
                  }), 128))
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0$6 = "/prj/icons/learnify/learnify-long-transparente.png";
const LearnifyApp_vue_vue_type_style_index_0_lang = "";
const _hoisted_1$c = { class: "l-main" };
const _hoisted_2$c = { class: "l-main__container" };
const _hoisted_3$b = { class: "l-main__body" };
const _hoisted_4$b = { class: "l-main__content" };
const _hoisted_5$a = { class: "l-main__page" };
const _hoisted_6$9 = { class: "l-main__pageInner l-main__pageInner--gapless" };
const _hoisted_7$9 = {
  "data-testid": "episode",
  class: "p-learnify"
};
const _hoisted_8$9 = { class: "p-learnify__container p-learnify__header" };
const _hoisted_9$9 = {
  key: 0,
  src: _imports_0$6,
  class: "logo-app"
};
const _hoisted_10$8 = /* @__PURE__ */ createBaseVNode("div", { class: "p-learnify__background p-learnify__shape" }, null, -1);
const _hoisted_11$8 = /* @__PURE__ */ createBaseVNode("div", null, null, -1);
const _hoisted_12$8 = { class: "p-learnify__cover" };
const _hoisted_13$8 = { class: "p-learnify__wihe" };
const _hoisted_14$7 = ["src"];
const _hoisted_15$7 = { class: "p-learnify__title" };
const _hoisted_16$7 = { class: "p-learnify__clamp" };
const _hoisted_17$7 = { class: "p-learnify__content" };
const _hoisted_18$7 = ["src", "autoplay"];
const _hoisted_19$7 = { class: "p-learnify__inner p-learnify__container" };
const _hoisted_20$7 = { class: "p-learnify__wrapper" };
const _hoisted_21$7 = { class: "p-learnify__date" };
const _hoisted_22$6 = {
  class: "p-learnify__wrapper",
  "data-testid": "action-bar-row"
};
const _hoisted_23$6 = {
  key: 0,
  role: "img",
  height: "16",
  width: "16",
  "aria-hidden": "true",
  fill: "#000000",
  viewBox: "-1 0 8 8"
};
const _hoisted_24$6 = /* @__PURE__ */ createBaseVNode("g", {
  fill: "none",
  "fill-rule": "evenodd"
}, [
  /* @__PURE__ */ createBaseVNode("g", {
    transform: "translate(-67 -3765)",
    fill: "#000"
  }, [
    /* @__PURE__ */ createBaseVNode("g", { transform: "translate(56 160)" }, [
      /* @__PURE__ */ createBaseVNode("path", { d: "m11 3613h2v-8h-2v8zm4 0h2v-8h-2v8z" })
    ])
  ])
], -1);
const _hoisted_25$6 = [
  _hoisted_24$6
];
const _hoisted_26$5 = {
  key: 1,
  role: "img",
  height: "24",
  width: "24",
  "aria-hidden": "true",
  viewBox: "0 0 24 24"
};
const _hoisted_27$5 = /* @__PURE__ */ createBaseVNode("path", {
  fill: "#000000",
  d: "M7.05 3.606l13.49 7.788a.7.7 0 010 1.212L7.05 20.394A.7.7 0 016 19.788V4.212a.7.7 0 011.05-.606z"
}, null, -1);
const _hoisted_28$5 = [
  _hoisted_27$5
];
const _hoisted_29$5 = { class: "p-learnify__time-line__text" };
const _hoisted_30$5 = { class: "p-learnify__time-line" };
const _hoisted_31$4 = ["max", "disabled"];
const _hoisted_32$3 = { class: "p-learnify__time-line__text" };
const _hoisted_33$3 = { class: "p-learnify__volume-control-button" };
const _hoisted_34$3 = /* @__PURE__ */ createStaticVNode('<g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M2 10.1595V14.1595C2 16.1595 3 17.1595 5 17.1595H6.43C6.8 17.1595 7.17 17.2695 7.49 17.4595L10.41 19.2895C12.93 20.8695 15 19.7195 15 16.7495V7.56946C15 4.58946 12.93 3.44946 10.41 5.02946L7.49 6.85946C7.17 7.04946 6.8 7.15946 6.43 7.15946H5C3 7.15946 2 8.15946 2 10.1595Z" stroke="#ffffff" stroke-width="1.5"></path><path d="M22 14.1194L18.04 10.1594" stroke="#ffffff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M21.96 10.1995L18 14.1595" stroke="#ffffff" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></g>', 3);
const _hoisted_37$2 = [
  _hoisted_34$3
];
const _hoisted_38$2 = /* @__PURE__ */ createStaticVNode('<g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M2 10V14C2 16 3 17 5 17H6.43C6.8 17 7.17 17.11 7.49 17.3L10.41 19.13C12.93 20.71 15 19.56 15 16.59V7.41003C15 4.43003 12.93 3.29003 10.41 4.87003L7.49 6.70003C7.17 6.89003 6.8 7.00003 6.43 7.00003H5C3 7.00003 2 8.00003 2 10Z" stroke="#ffffff" stroke-width="1.5"></path><path d="M18 8C19.78 10.37 19.78 13.63 18 16" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19.83 5.5C22.72 9.35 22.72 14.65 19.83 18.5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></g>', 3);
const _hoisted_41$2 = [
  _hoisted_38$2
];
const _hoisted_42$2 = { class: "p-learnify__volume-slider" };
const _hoisted_43$2 = { class: "p-learnify__container" };
const _hoisted_44$2 = { class: "p-learnify__description-transcription" };
const _hoisted_45$2 = ["innerHTML"];
const _hoisted_46$2 = ["innerHTML"];
const _hoisted_47$2 = { class: "p-learnify__comments" };
const _hoisted_48$2 = { class: "p-learnify__comments__comment" };
const _hoisted_49$2 = { class: "p-learnify__comments__avatar" };
const _hoisted_50$2 = ["src"];
const _hoisted_51$2 = { class: "p-learnify__comments__content" };
const _hoisted_52$2 = { class: "p-learnify__comments__author" };
const _hoisted_53$2 = ["innerHTML"];
const _hoisted_54$2 = {
  key: 0,
  class: "p-learnify__comments__input"
};
const _hoisted_55$2 = ["placeholder"];
const _hoisted_56$1 = {
  type: "submit",
  class: "c-button c-button--learnify c-button--outline"
};
const _sfc_main$d = {
  __name: "LearnifyApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    const isAudioCompleted = ref(contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] == 2);
    const freeNavigation = computed(
      () => {
        var _a;
        return ((_a = content.value[0]) == null ? void 0 : _a.c_free_navigation) !== false || isAudioCompleted.value;
      }
    );
    const isIOS = ref(/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream);
    const isPlaying = ref(content.value[0].c_audio_autoplay ? true : false);
    const audio = ref(null);
    const audioTime = ref("");
    const audioSeconds = ref(0);
    const timeLineInput = ref(null);
    const timeLineProgress = ref(null);
    const timeLineCurrentTime = ref("0:00");
    const timeLineTotalTime = ref("0:00");
    const volumeLine = ref(null);
    const audioVolume = ref(null);
    const audioVolumeControl = ref(null);
    const lastVolume = ref(0.5);
    const volumeInput = ref(null);
    const tabSelected = ref("description");
    const onClickPlay = () => {
      isPlaying.value = !isPlaying.value;
      if (isPlaying.value) {
        audio.value.play();
      } else {
        audio.value.pause();
      }
    };
    const secondsToFormatText = (s) => {
      const minutes = Math.floor(s / 60);
      const seconds = Math.floor(s - minutes * 60);
      if (minutes === 0) {
        return `${seconds} s`;
      } else {
        return `${minutes} min ${seconds} s`;
      }
    };
    const secondsToFormatMMSS = (s) => {
      const minutes = Math.floor(s / 60);
      const seconds = Math.floor(s - minutes * 60);
      if (seconds < 10) {
        return `${minutes}:0${seconds}`;
      } else {
        return `${minutes}:${seconds}`;
      }
    };
    const onChangeTimeLine = (e) => {
      audio.value.currentTime = timeLineInput.value;
      timeLineProgress.value.style.width = e.target.value * 100 / audioSeconds.value + "%";
    };
    const onChangeVolumeSlider = (e) => {
      var _a;
      audio.value.volume = e.target.value / 100;
      audioVolume.value = ref((_a = audio.value) == null ? void 0 : _a.volume);
      volumeLine.value.style.width = e.target.value + "%";
    };
    const onClickMute = () => {
      var _a;
      lastVolume.value = audio.value.volume;
      audio.value.volume = 0;
      audioVolume.value = ref((_a = audio.value) == null ? void 0 : _a.volume);
      volumeLine.value.style.width = "0%";
      volumeInput.value = 0;
    };
    const onClickUnmute = () => {
      var _a;
      volumeInput.value = lastVolume.value * 100;
      audio.value.volume = lastVolume.value;
      audioVolume.value = ref((_a = audio.value) == null ? void 0 : _a.volume);
      volumeLine.value.style.width = lastVolume.value * 100 + "%";
    };
    const audioEnded = () => {
      isAudioCompleted.value = true;
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 1) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    };
    const onClickTab = (tab) => {
      tabSelected.value = tab;
    };
    onMounted(() => {
      var _a;
      document.body.classList.add("t-learnify");
      audio.value.volume = 1;
      audioVolume.value = ref((_a = audio.value) == null ? void 0 : _a.volume);
      volumeInput.value = 100;
      timeLineInput.value = 0;
      audio.value.ondurationchange = () => {
        audioTime.value = secondsToFormatText(audio.value.duration);
        timeLineTotalTime.value = secondsToFormatMMSS(audio.value.duration);
        audioSeconds.value = audio.value.duration;
      };
      audio.value.ontimeupdate = () => {
        timeLineCurrentTime.value = secondsToFormatMMSS(audio.value.currentTime);
        timeLineInput.value = audio.value.currentTime;
        timeLineProgress.value.style.width = audio.value.currentTime * 100 / audioSeconds.value + "%";
      };
      if (configStore.config.free_navigation === true) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    });
    onUnmounted(() => document.body.classList.remove("t-learnify"));
    return (_ctx, _cache) => {
      var _a;
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createBaseVNode("div", _hoisted_2$c, [
          createBaseVNode("div", _hoisted_3$b, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$b, [
              createBaseVNode("div", _hoisted_5$a, [
                createBaseVNode("div", _hoisted_6$9, [
                  createBaseVNode("section", _hoisted_7$9, [
                    createBaseVNode("div", _hoisted_8$9, [
                      createBaseVNode("div", {
                        class: "p-learnify__background",
                        style: normalizeStyle("background-color: " + unref(content)[0].c_color)
                      }, [
                        !isIOS.value ? (openBlock(), createElementBlock("img", _hoisted_9$9)) : createCommentVNode("", true)
                      ], 4),
                      _hoisted_10$8,
                      _hoisted_11$8,
                      createBaseVNode("div", _hoisted_12$8, [
                        createBaseVNode("div", _hoisted_13$8, [
                          createBaseVNode("img", {
                            "aria-hidden": "false",
                            src: unref(content)[0].c_img_src,
                            alt: "Episode 53: The Toybox Killer",
                            class: "p-learnify__wihe"
                          }, null, 8, _hoisted_14$7)
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_15$7, [
                        createBaseVNode("h2", null, toDisplayString(unref(contentStore).messages.podcast_episode), 1),
                        createBaseVNode("span", _hoisted_16$7, [
                          createBaseVNode("h1", null, toDisplayString(unref(content)[0].c_title), 1)
                        ]),
                        createBaseVNode("h3", null, toDisplayString(unref(content)[0].c_subtitle), 1)
                      ])
                    ]),
                    createBaseVNode("div", {
                      class: "p-learnify__divider",
                      style: normalizeStyle("background-color: " + unref(content)[0].c_color)
                    }, null, 4),
                    createBaseVNode("div", _hoisted_17$7, [
                      createBaseVNode("audio", {
                        src: unref(content)[0].c_audio_src,
                        ref_key: "audio",
                        ref: audio,
                        autoplay: unref(content)[0].c_audio_autoplay,
                        onEnded: audioEnded
                      }, null, 40, _hoisted_18$7),
                      createBaseVNode("div", _hoisted_19$7, [
                        createBaseVNode("div", _hoisted_20$7, [
                          createBaseVNode("div", _hoisted_21$7, [
                            createBaseVNode("p", null, toDisplayString(unref(content)[0].c_date || "feb 2015"), 1),
                            createBaseVNode("p", null, toDisplayString(audioTime.value), 1)
                          ])
                        ]),
                        createBaseVNode("div", _hoisted_22$6, [
                          createBaseVNode("div", null, [
                            createBaseVNode("button", {
                              class: "p-learnify__button p-learnify__button--play",
                              "aria-label": "Reproducir Episode 53: The Toybox Killer de Last Podcast On The Left",
                              onClick: _cache[0] || (_cache[0] = ($event) => onClickPlay())
                            }, [
                              isPlaying.value ? (openBlock(), createElementBlock("svg", _hoisted_23$6, _hoisted_25$6)) : (openBlock(), createElementBlock("svg", _hoisted_26$5, _hoisted_28$5))
                            ])
                          ]),
                          createBaseVNode("p", _hoisted_29$5, toDisplayString(timeLineCurrentTime.value), 1),
                          createBaseVNode("div", _hoisted_30$5, [
                            createBaseVNode("div", {
                              class: "p-learnify__time-line-progress",
                              ref_key: "timeLineProgress",
                              ref: timeLineProgress
                            }, null, 512),
                            withDirectives(createBaseVNode("input", {
                              type: "range",
                              class: "p-learnify__time-line-input",
                              min: "0",
                              step: "0.1",
                              max: audioSeconds.value,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => timeLineInput.value = $event),
                              onInput: _cache[2] || (_cache[2] = ($event) => onChangeTimeLine($event)),
                              disabled: !unref(freeNavigation)
                            }, null, 40, _hoisted_31$4), [
                              [vModelText, timeLineInput.value]
                            ])
                          ]),
                          createBaseVNode("p", _hoisted_32$3, toDisplayString(timeLineTotalTime.value), 1),
                          !isIOS.value ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: "p-learnify__volume-control",
                            ref_key: "audioVolumeControl",
                            ref: audioVolumeControl
                          }, [
                            createBaseVNode("div", _hoisted_33$3, [
                              ((_a = audioVolume.value) == null ? void 0 : _a.value) === 0 ? (openBlock(), createElementBlock("svg", {
                                key: 0,
                                onClick: _cache[3] || (_cache[3] = ($event) => onClickUnmute()),
                                viewBox: "0 0 24 24",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "24px"
                              }, _hoisted_37$2)) : (openBlock(), createElementBlock("svg", {
                                key: 1,
                                onClick: _cache[4] || (_cache[4] = ($event) => onClickMute()),
                                viewBox: "0 0 24 24",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "24px"
                              }, _hoisted_41$2))
                            ]),
                            createBaseVNode("div", _hoisted_42$2, [
                              createBaseVNode("div", {
                                class: "p-learnify__volume-line",
                                ref_key: "volumeLine",
                                ref: volumeLine
                              }, null, 512),
                              withDirectives(createBaseVNode("input", {
                                type: "range",
                                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => volumeInput.value = $event),
                                class: "p-learnify__volume-input",
                                min: "0",
                                max: "100",
                                onInput: onChangeVolumeSlider
                              }, null, 544), [
                                [vModelText, volumeInput.value]
                              ])
                            ])
                          ], 512)) : createCommentVNode("", true)
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_43$2, [
                      createBaseVNode("div", _hoisted_44$2, [
                        createBaseVNode("h2", {
                          class: normalizeClass(["p-learnify__episode", { "p-learnify__tab--selected": tabSelected.value === "description" }]),
                          onClick: _cache[6] || (_cache[6] = ($event) => onClickTab("description"))
                        }, [
                          createTextVNode(toDisplayString(unref(contentStore).messages.description) + " ", 1),
                          createBaseVNode("span", {
                            class: normalizeClass(["p-learnify__selected-bar", {
                              "p-learnify__selected-bar--show": tabSelected.value === "description"
                            }])
                          }, null, 2)
                        ], 2),
                        unref(content)[0].c_transcription ? (openBlock(), createElementBlock("h2", {
                          key: 0,
                          class: normalizeClass(["p-learnify__episode", { "p-learnify__tab--selected": tabSelected.value === "transcription" }]),
                          onClick: _cache[7] || (_cache[7] = ($event) => onClickTab("transcription"))
                        }, [
                          createTextVNode(toDisplayString(unref(contentStore).messages.transcription) + " ", 1),
                          createBaseVNode("span", {
                            class: normalizeClass(["p-learnify__selected-bar", {
                              "p-learnify__selected-bar--show": tabSelected.value === "transcription"
                            }])
                          }, null, 2)
                        ], 2)) : createCommentVNode("", true)
                      ]),
                      tabSelected.value === "description" ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "p-learnify__inside",
                        innerHTML: unref(content)[0].c_desc
                      }, null, 8, _hoisted_45$2)) : createCommentVNode("", true),
                      tabSelected.value === "transcription" ? (openBlock(), createElementBlock("div", {
                        key: 1,
                        class: "p-learnify__inside",
                        innerHTML: unref(content)[0].c_transcription
                      }, null, 8, _hoisted_46$2)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_47$2, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content)[0].c_comments, (comment, i) => {
                        return openBlock(), createElementBlock("span", { key: i }, [
                          createBaseVNode("div", _hoisted_48$2, [
                            createBaseVNode("span", _hoisted_49$2, [
                              createBaseVNode("img", {
                                src: comment.cm_user.u_avatar_src
                              }, null, 8, _hoisted_50$2)
                            ]),
                            createBaseVNode("div", _hoisted_51$2, [
                              createBaseVNode("h3", _hoisted_52$2, [
                                createTextVNode(toDisplayString(comment.cm_user.u_name) + " ", 1),
                                createBaseVNode("time", null, toDisplayString(comment.cm_days), 1)
                              ]),
                              createBaseVNode("p", {
                                class: "p-learnify__comments__text",
                                innerHTML: comment.cm_content
                              }, null, 8, _hoisted_53$2)
                            ])
                          ])
                        ]);
                      }), 128)),
                      unref(content)[0].c_add_comment ? (openBlock(), createElementBlock("div", _hoisted_54$2, [
                        createBaseVNode("input", {
                          type: "text",
                          name: "comment",
                          placeholder: unref(contentStore).messages.add_comment
                        }, null, 8, _hoisted_55$2),
                        createBaseVNode("button", _hoisted_56$1, toDisplayString(unref(contentStore).messages.post), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ])
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0$5 = "prj/icons/learnin-long.svg";
const LearninApp_vue_vue_type_style_index_0_scoped_66666ac0_lang = "";
const _withScopeId$2 = (n) => (pushScopeId("data-v-66666ac0"), n = n(), popScopeId(), n);
const _hoisted_1$b = { class: "l-main" };
const _hoisted_2$b = { class: "l-main__container" };
const _hoisted_3$a = { class: "l-main__body" };
const _hoisted_4$a = { class: "l-main__content" };
const _hoisted_5$9 = { class: "l-main__page" };
const _hoisted_6$8 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$5,
  class: "logo-app"
}, null, -1));
const _hoisted_7$8 = { class: "l-main__pageInner l-main__pageInner--centered" };
const _hoisted_8$8 = { class: "feed-shared-actor u-flex feed-shared-actor--with-control-menu" };
const _hoisted_9$8 = {
  class: "app-aware-link feed-shared-actor__container-link u-relative u-flex flex-grow-1",
  "aria-label": "Ver: Carles Marsal Visual Artist, Art Director and Instructor. Making Digital Art projects worldwide. hace 3 horas",
  target: "_self"
};
const _hoisted_10$7 = { class: "feed-shared-actor__image u-relative" };
const _hoisted_11$7 = ["src", "alt"];
const _hoisted_12$7 = { class: "feed-shared-actor__meta u-relative" };
const _hoisted_13$7 = { class: "feed-shared-actor__title" };
const _hoisted_14$6 = { class: "feed-shared-actor__name u-fw--bold" };
const _hoisted_15$6 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createBaseVNode("span", { class: "feed-shared-actor__supplementary-actor-info" }, "• 1er", -1));
const _hoisted_16$6 = { class: "feed-shared-actor__description" };
const _hoisted_17$6 = { class: "feed-shared-actor__sub-description" };
const _hoisted_18$6 = { "aria-hidden": "true" };
const _hoisted_19$6 = /* @__PURE__ */ _withScopeId$2(() => /* @__PURE__ */ createBaseVNode("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 16 16",
  "data-supported-dps": "16x16",
  fill: "currentColor",
  class: "mercado-match",
  width: "16",
  height: "16",
  focusable: "false"
}, [
  /* @__PURE__ */ createBaseVNode("path", { d: "M8 1a7 7 0 107 7 7 7 0 00-7-7zM3 8a5 5 0 011-3l.55.55A1.5 1.5 0 015 6.62v1.07a.75.75 0 00.22.53l.56.56a.75.75 0 00.53.22H7v.69a.75.75 0 00.22.53l.56.56a.75.75 0 01.22.53V13a5 5 0 01-5-5zm6.24 4.83l2-2.46a.75.75 0 00.09-.8l-.58-1.16A.76.76 0 0010 8H7v-.19a.51.51 0 01.28-.45l.38-.19a.74.74 0 01.68 0L9 7.5l.38-.7a1 1 0 00.12-.48v-.85a.78.78 0 01.21-.53l1.07-1.09a5 5 0 01-1.54 9z" })
], -1));
const _hoisted_20$6 = {
  class: "feed-shared-update-v2__description-wrapper",
  style: {},
  tabindex: "-1"
};
const _hoisted_21$6 = {
  class: "feed-shared-inline-show-more-text feed-shared-update-v2__description feed-shared-inline-show-more-text--minimal-padding feed-shared-inline-show-more-text--2-lines",
  tabindex: "-1"
};
const _hoisted_22$5 = {
  class: "update-components-text u-relative feed-shared-update-v2__commentary",
  dir: "ltr"
};
const _hoisted_23$5 = { class: "break-words" };
const _hoisted_24$5 = ["innerHTML"];
const _hoisted_25$5 = {
  key: 0,
  dir: "ltr"
};
const _hoisted_26$4 = { class: "document-container" };
const _hoisted_27$4 = ["onClick"];
const _hoisted_28$4 = ["src"];
const _hoisted_29$4 = { key: 1 };
const _hoisted_30$4 = ["innerHTML"];
const _hoisted_31$3 = { class: "feed-shared-article feed-shared-update-v2__content" };
const _hoisted_32$2 = {
  key: 0,
  class: "feed-shared-article--with-large-image"
};
const _hoisted_33$2 = {
  class: "feed-shared-article__link-container",
  style: { "padding-top": "100%" }
};
const _hoisted_34$2 = {
  class: "app-aware-link feed-shared-article__image-link tap-target",
  "aria-label": "Ver página patrocinada",
  target: "_blank",
  href: ""
};
const _hoisted_35$2 = { class: "ivm-image-view-model" };
const _hoisted_36$2 = { class: "ivm-view-attr__img-wrapper ivm-view-attr__img-wrapper--use-img-tag u-flex" };
const _hoisted_37$1 = ["src"];
const _hoisted_38$1 = { class: "social-details-social-activity update-v2-social-activity" };
const _hoisted_39$1 = {
  key: 0,
  class: "p-learnin__comments"
};
const _hoisted_40$1 = { class: "p-learnin__comments__comment" };
const _hoisted_41$1 = { class: "p-learnin__comments__avatar" };
const _hoisted_42$1 = ["src"];
const _hoisted_43$1 = { class: "p-learnin__comments__content" };
const _hoisted_44$1 = { class: "p-learnin__comments__author" };
const _hoisted_45$1 = ["innerHTML"];
const _hoisted_46$1 = {
  key: 0,
  class: "p-learnin__comments__input"
};
const _hoisted_47$1 = ["placeholder"];
const _hoisted_48$1 = {
  type: "submit",
  class: "c-button c-button--outline"
};
const _hoisted_49$1 = {
  key: 0,
  class: "modals"
};
const _hoisted_50$1 = { class: "modal" };
const _hoisted_51$1 = { class: "modal-content" };
const _hoisted_52$1 = { class: "modal-title" };
const _hoisted_53$1 = ["src"];
const _hoisted_54$1 = { style: { "text-align": "center" } };
const _hoisted_55$1 = ["href"];
const _sfc_main$c = {
  __name: "LearninApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    const showingModal = ref(false);
    const modalData = ref(null);
    function openModal(data) {
      showingModal.value = true;
      modalData.value = data;
    }
    function closeModal() {
      showingModal.value = false;
      modalData.value = null;
    }
    onMounted(() => document.body.classList.add("t-learnin"));
    onUnmounted(() => document.body.classList.remove("t-learnin"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1$b, [
          createBaseVNode("div", _hoisted_2$b, [
            createBaseVNode("div", _hoisted_3$a, [
              createVNode(_sfc_main$h),
              createBaseVNode("div", _hoisted_4$a, [
                createBaseVNode("div", _hoisted_5$9, [
                  _hoisted_6$8,
                  createBaseVNode("div", _hoisted_7$8, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content), (post, postIndex) => {
                      return openBlock(), createElementBlock("div", {
                        class: "p-learnin",
                        key: postIndex
                      }, [
                        createBaseVNode("div", null, [
                          createBaseVNode("div", _hoisted_8$8, [
                            createBaseVNode("div", _hoisted_9$8, [
                              createBaseVNode("div", _hoisted_10$7, [
                                createBaseVNode("img", {
                                  src: post.c_user.u_avatar_src,
                                  loading: "lazy",
                                  alt: post.c_user.u_name,
                                  id: "ember2230",
                                  class: "presence-entity__image ivm-view-attr__img--centered EntityPhoto-circle-3 feed-shared-actor__avatar-image EntityPhoto-circle-3 lazy-image ember-view"
                                }, null, 8, _hoisted_11$7)
                              ]),
                              createBaseVNode("div", _hoisted_12$7, [
                                createBaseVNode("span", _hoisted_13$7, [
                                  createBaseVNode("span", _hoisted_14$6, toDisplayString(post.c_user.u_name), 1),
                                  _hoisted_15$6
                                ]),
                                createBaseVNode("span", _hoisted_16$6, toDisplayString(post.c_user.u_desc), 1),
                                createBaseVNode("span", _hoisted_17$6, [
                                  createBaseVNode("span", null, [
                                    createBaseVNode("span", _hoisted_18$6, [
                                      createTextVNode(toDisplayString(post.c_time_published || "3 horas") + " • ", 1),
                                      _hoisted_19$6
                                    ])
                                  ])
                                ])
                              ])
                            ])
                          ]),
                          createBaseVNode("div", _hoisted_20$6, [
                            createBaseVNode("div", _hoisted_21$6, [
                              createBaseVNode("div", _hoisted_22$5, [
                                createBaseVNode("span", _hoisted_23$5, [
                                  createBaseVNode("span", {
                                    dir: "ltr",
                                    innerHTML: post.c_desc
                                  }, null, 8, _hoisted_24$5),
                                  post.c_document ? (openBlock(), createElementBlock("span", _hoisted_25$5, [
                                    createBaseVNode("div", _hoisted_26$4, [
                                      createBaseVNode("a", {
                                        onClick: ($event) => openModal(post.c_document),
                                        style: { "cursor": "pointer" }
                                      }, [
                                        post.c_document.icon ? (openBlock(), createElementBlock("img", {
                                          key: 0,
                                          src: post.c_document.icon,
                                          width: "64",
                                          alt: "Documento"
                                        }, null, 8, _hoisted_28$4)) : createCommentVNode("", true),
                                        post.c_document.icon ? (openBlock(), createElementBlock("br", _hoisted_29$4)) : createCommentVNode("", true),
                                        createBaseVNode("strong", null, [
                                          createBaseVNode("span", {
                                            class: normalizeClass(post.c_document.title_class),
                                            innerHTML: post.c_document.title
                                          }, null, 10, _hoisted_30$4)
                                        ])
                                      ], 8, _hoisted_27$4)
                                    ])
                                  ])) : createCommentVNode("", true)
                                ])
                              ])
                            ])
                          ]),
                          createBaseVNode("article", _hoisted_31$3, [
                            post.c_img_src ? (openBlock(), createElementBlock("div", _hoisted_32$2, [
                              createBaseVNode("div", _hoisted_33$2, [
                                createBaseVNode("div", _hoisted_34$2, [
                                  createBaseVNode("div", _hoisted_35$2, [
                                    createBaseVNode("div", _hoisted_36$2, [
                                      createBaseVNode("img", {
                                        src: post.c_img_src,
                                        loading: "lazy",
                                        alt: "",
                                        id: "ember1531",
                                        class: "ivm-view-attr__img--centered feed-shared-article__image lazy-image ember-view"
                                      }, null, 8, _hoisted_37$1)
                                    ])
                                  ])
                                ])
                              ])
                            ])) : createCommentVNode("", true)
                          ]),
                          createBaseVNode("div", _hoisted_38$1, [
                            post.c_comments ? (openBlock(), createElementBlock("div", _hoisted_39$1, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(post.c_comments, (comment, i) => {
                                return openBlock(), createElementBlock("span", { key: i }, [
                                  createBaseVNode("div", _hoisted_40$1, [
                                    createBaseVNode("span", _hoisted_41$1, [
                                      createBaseVNode("img", {
                                        src: comment.cm_user.u_avatar_src
                                      }, null, 8, _hoisted_42$1)
                                    ]),
                                    createBaseVNode("div", _hoisted_43$1, [
                                      createBaseVNode("h3", _hoisted_44$1, toDisplayString(comment.cm_user.u_name), 1),
                                      createBaseVNode("time", null, toDisplayString(comment.cm_days), 1),
                                      createBaseVNode("p", {
                                        class: "p-learnin__comments__text",
                                        innerHTML: comment.cm_content
                                      }, null, 8, _hoisted_45$1)
                                    ])
                                  ])
                                ]);
                              }), 128)),
                              post.c_add_comment ? (openBlock(), createElementBlock("div", _hoisted_46$1, [
                                createBaseVNode("input", {
                                  type: "text",
                                  name: "comment",
                                  placeholder: unref(contentStore).messages.add_comment
                                }, null, 8, _hoisted_47$1),
                                createBaseVNode("button", _hoisted_48$1, toDisplayString(unref(contentStore).messages.post), 1)
                              ])) : createCommentVNode("", true)
                            ])) : createCommentVNode("", true)
                          ])
                        ])
                      ]);
                    }), 128))
                  ])
                ]),
                createVNode(_sfc_main$g)
              ])
            ])
          ])
        ]),
        showingModal.value ? (openBlock(), createElementBlock("div", _hoisted_49$1, [
          createBaseVNode("div", _hoisted_50$1, [
            createBaseVNode("div", _hoisted_51$1, [
              createBaseVNode("span", {
                class: "close",
                onClick: closeModal
              }, "×"),
              createBaseVNode("h2", _hoisted_52$1, toDisplayString(modalData.value.title), 1),
              createBaseVNode("iframe", {
                src: modalData.value.src,
                width: "100%",
                height: "100%"
              }, "\r\n            <p>Lo sentimos, no se puede mostrar el documento. <a :href='modalData.src' target='_blank'>Pulsa aquí</a> para verlo.</p>\r\n          ", 8, _hoisted_53$1),
              createBaseVNode("p", _hoisted_54$1, [
                createTextVNode("Si tienes algún problema para ver el documento "),
                createBaseVNode("a", {
                  href: modalData.value.src,
                  target: "_blank"
                }, "pulsa aquí", 8, _hoisted_55$1),
                createTextVNode(".")
              ])
            ])
          ])
        ])) : createCommentVNode("", true)
      ], 64);
    };
  }
};
const LearninApp = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-66666ac0"]]);
const _imports_0$4 = "/prj/icons/twilearn/twilearn-long.png";
const _hoisted_1$a = { class: "l-main" };
const _hoisted_2$a = { class: "l-main__container" };
const _hoisted_3$9 = { class: "l-main__body" };
const _hoisted_4$9 = { class: "l-main__content" };
const _hoisted_5$8 = { class: "l-main__page" };
const _hoisted_6$7 = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$4,
  class: "logo-app"
}, null, -1);
const _hoisted_7$7 = { class: "l-main__pageInner l-main__pageInner--centered" };
const _hoisted_8$7 = { class: "p-twilearn__avatar" };
const _hoisted_9$7 = {
  key: 0,
  class: "p-twilearn__response-line"
};
const _hoisted_10$6 = { class: "p-twilearn__avatar__image" };
const _hoisted_11$6 = ["src"];
const _hoisted_12$6 = {
  key: 1,
  class: "p-twilearn__thread-line"
};
const _hoisted_13$6 = { class: "p-twilearn__content" };
const _hoisted_14$5 = { class: "p-twilearn__user" };
const _hoisted_15$5 = { class: "p-twilearn__user__info" };
const _hoisted_16$5 = { class: "p-twilearn__user__name" };
const _hoisted_17$5 = { class: "p-twilearn__user__status" };
const _hoisted_18$5 = { class: "p-twilearn__user__nickname" };
const _hoisted_19$5 = /* @__PURE__ */ createBaseVNode("span", { class: "p-twilearn__user__dot" }, "·", -1);
const _hoisted_20$5 = { class: "p-twilearn__user__time" };
const _hoisted_21$5 = { class: "p-twilearn__comment" };
const _hoisted_22$4 = ["innerHTML"];
const _hoisted_23$4 = {
  key: 0,
  class: "p-twilearn__media"
};
const _hoisted_24$4 = { class: "p-twilearn__media__image c-video c-video--16/9" };
const _hoisted_25$4 = ["src"];
const _sfc_main$b = {
  __name: "TwilearnApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    onMounted(() => document.body.classList.add("t-twilearn"));
    onUnmounted(() => document.body.classList.remove("t-twilearn"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        createBaseVNode("div", _hoisted_2$a, [
          createBaseVNode("div", _hoisted_3$9, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$9, [
              createBaseVNode("div", _hoisted_5$8, [
                _hoisted_6$7,
                createBaseVNode("div", _hoisted_7$7, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content), (post, i) => {
                    return openBlock(), createElementBlock("div", {
                      class: normalizeClass([
                        "p-twilearn",
                        (post.c_is_response && "p-twilearn--is-response") + " " + (post.c_has_response && "p-twilearn--has-response")
                      ]),
                      key: i
                    }, [
                      createBaseVNode("div", _hoisted_8$7, [
                        post.c_is_response ? (openBlock(), createElementBlock("div", _hoisted_9$7)) : createCommentVNode("", true),
                        createBaseVNode("div", _hoisted_10$6, [
                          createBaseVNode("img", {
                            alt: "",
                            src: post.c_user.u_avatar_src
                          }, null, 8, _hoisted_11$6)
                        ]),
                        post.c_has_response ? (openBlock(), createElementBlock("div", _hoisted_12$6)) : createCommentVNode("", true)
                      ]),
                      createBaseVNode("div", _hoisted_13$6, [
                        createBaseVNode("div", _hoisted_14$5, [
                          createBaseVNode("div", _hoisted_15$5, [
                            createBaseVNode("div", _hoisted_16$5, [
                              createBaseVNode("span", null, toDisplayString(post.c_user.u_name), 1)
                            ]),
                            createBaseVNode("div", _hoisted_17$5, [
                              createBaseVNode("span", _hoisted_18$5, "@" + toDisplayString(post.c_user.u_username), 1),
                              _hoisted_19$5,
                              createBaseVNode("span", _hoisted_20$5, toDisplayString(post.c_time_published), 1)
                            ])
                          ])
                        ]),
                        createBaseVNode("div", _hoisted_21$5, [
                          createBaseVNode("span", {
                            innerHTML: post.c_content
                          }, null, 8, _hoisted_22$4)
                        ]),
                        post.c_media ? (openBlock(), createElementBlock("div", _hoisted_23$4, [
                          createBaseVNode("div", _hoisted_24$4, [
                            createBaseVNode("img", {
                              src: post.c_media
                            }, null, 8, _hoisted_25$4)
                          ])
                        ])) : createCommentVNode("", true)
                      ])
                    ], 2);
                  }), 128))
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0$3 = "/prj/icons/instalearn/instalearn-long.png";
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var js = { exports: {} };
var core = { exports: {} };
var evEmitter = { exports: {} };
var hasRequiredEvEmitter;
function requireEvEmitter() {
  if (hasRequiredEvEmitter)
    return evEmitter.exports;
  hasRequiredEvEmitter = 1;
  (function(module) {
    (function(global2, factory) {
      if (module.exports) {
        module.exports = factory();
      } else {
        global2.EvEmitter = factory();
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function() {
      function EvEmitter() {
      }
      let proto = EvEmitter.prototype;
      proto.on = function(eventName, listener) {
        if (!eventName || !listener)
          return this;
        let events = this._events = this._events || {};
        let listeners = events[eventName] = events[eventName] || [];
        if (!listeners.includes(listener)) {
          listeners.push(listener);
        }
        return this;
      };
      proto.once = function(eventName, listener) {
        if (!eventName || !listener)
          return this;
        this.on(eventName, listener);
        let onceEvents = this._onceEvents = this._onceEvents || {};
        let onceListeners = onceEvents[eventName] = onceEvents[eventName] || {};
        onceListeners[listener] = true;
        return this;
      };
      proto.off = function(eventName, listener) {
        let listeners = this._events && this._events[eventName];
        if (!listeners || !listeners.length)
          return this;
        let index = listeners.indexOf(listener);
        if (index != -1) {
          listeners.splice(index, 1);
        }
        return this;
      };
      proto.emitEvent = function(eventName, args) {
        let listeners = this._events && this._events[eventName];
        if (!listeners || !listeners.length)
          return this;
        listeners = listeners.slice(0);
        args = args || [];
        let onceListeners = this._onceEvents && this._onceEvents[eventName];
        for (let listener of listeners) {
          let isOnce = onceListeners && onceListeners[listener];
          if (isOnce) {
            this.off(eventName, listener);
            delete onceListeners[listener];
          }
          listener.apply(this, args);
        }
        return this;
      };
      proto.allOff = function() {
        delete this._events;
        delete this._onceEvents;
        return this;
      };
      return EvEmitter;
    });
  })(evEmitter);
  return evEmitter.exports;
}
var getSize = { exports: {} };
/*!
 * Infinite Scroll v2.0.4
 * measure size of elements
 * MIT license
 */
var hasRequiredGetSize;
function requireGetSize() {
  if (hasRequiredGetSize)
    return getSize.exports;
  hasRequiredGetSize = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory();
      } else {
        window2.getSize = factory();
      }
    })(window, function factory() {
      function getStyleSize(value) {
        let num = parseFloat(value);
        let isValid = value.indexOf("%") == -1 && !isNaN(num);
        return isValid && num;
      }
      let measurements = [
        "paddingLeft",
        "paddingRight",
        "paddingTop",
        "paddingBottom",
        "marginLeft",
        "marginRight",
        "marginTop",
        "marginBottom",
        "borderLeftWidth",
        "borderRightWidth",
        "borderTopWidth",
        "borderBottomWidth"
      ];
      function getZeroSize() {
        let size2 = {
          width: 0,
          height: 0,
          innerWidth: 0,
          innerHeight: 0,
          outerWidth: 0,
          outerHeight: 0
        };
        measurements.forEach((measurement) => {
          size2[measurement] = 0;
        });
        return size2;
      }
      function getSize2(elem) {
        if (typeof elem == "string")
          elem = document.querySelector(elem);
        let isElement = elem && typeof elem == "object" && elem.nodeType;
        if (!isElement)
          return;
        let style = getComputedStyle(elem);
        if (style.display == "none")
          return getZeroSize();
        let size2 = {};
        size2.width = elem.offsetWidth;
        size2.height = elem.offsetHeight;
        let isBorderBox = size2.isBorderBox = style.boxSizing == "border-box";
        measurements.forEach((measurement) => {
          let value = style[measurement];
          let num = parseFloat(value);
          size2[measurement] = !isNaN(num) ? num : 0;
        });
        let paddingWidth = size2.paddingLeft + size2.paddingRight;
        let paddingHeight = size2.paddingTop + size2.paddingBottom;
        let marginWidth = size2.marginLeft + size2.marginRight;
        let marginHeight = size2.marginTop + size2.marginBottom;
        let borderWidth = size2.borderLeftWidth + size2.borderRightWidth;
        let borderHeight = size2.borderTopWidth + size2.borderBottomWidth;
        let styleWidth = getStyleSize(style.width);
        if (styleWidth !== false) {
          size2.width = styleWidth + // add padding and border unless it's already including it
          (isBorderBox ? 0 : paddingWidth + borderWidth);
        }
        let styleHeight = getStyleSize(style.height);
        if (styleHeight !== false) {
          size2.height = styleHeight + // add padding and border unless it's already including it
          (isBorderBox ? 0 : paddingHeight + borderHeight);
        }
        size2.innerWidth = size2.width - (paddingWidth + borderWidth);
        size2.innerHeight = size2.height - (paddingHeight + borderHeight);
        size2.outerWidth = size2.width + marginWidth;
        size2.outerHeight = size2.height + marginHeight;
        return size2;
      }
      return getSize2;
    });
  })(getSize);
  return getSize.exports;
}
var utils = { exports: {} };
var hasRequiredUtils;
function requireUtils() {
  if (hasRequiredUtils)
    return utils.exports;
  hasRequiredUtils = 1;
  (function(module) {
    (function(global2, factory) {
      if (module.exports) {
        module.exports = factory(global2);
      } else {
        global2.fizzyUIUtils = factory(global2);
      }
    })(commonjsGlobal, function factory(global2) {
      let utils2 = {};
      utils2.extend = function(a, b) {
        return Object.assign(a, b);
      };
      utils2.modulo = function(num, div) {
        return (num % div + div) % div;
      };
      utils2.makeArray = function(obj) {
        if (Array.isArray(obj))
          return obj;
        if (obj === null || obj === void 0)
          return [];
        let isArrayLike = typeof obj == "object" && typeof obj.length == "number";
        if (isArrayLike)
          return [...obj];
        return [obj];
      };
      utils2.removeFrom = function(ary, obj) {
        let index = ary.indexOf(obj);
        if (index != -1) {
          ary.splice(index, 1);
        }
      };
      utils2.getParent = function(elem, selector) {
        while (elem.parentNode && elem != document.body) {
          elem = elem.parentNode;
          if (elem.matches(selector))
            return elem;
        }
      };
      utils2.getQueryElement = function(elem) {
        if (typeof elem == "string") {
          return document.querySelector(elem);
        }
        return elem;
      };
      utils2.handleEvent = function(event) {
        let method = "on" + event.type;
        if (this[method]) {
          this[method](event);
        }
      };
      utils2.filterFindElements = function(elems, selector) {
        elems = utils2.makeArray(elems);
        return elems.filter((elem) => elem instanceof HTMLElement).reduce((ffElems, elem) => {
          if (!selector) {
            ffElems.push(elem);
            return ffElems;
          }
          if (elem.matches(selector)) {
            ffElems.push(elem);
          }
          let childElems = elem.querySelectorAll(selector);
          ffElems = ffElems.concat(...childElems);
          return ffElems;
        }, []);
      };
      utils2.debounceMethod = function(_class, methodName, threshold) {
        threshold = threshold || 100;
        let method = _class.prototype[methodName];
        let timeoutName = methodName + "Timeout";
        _class.prototype[methodName] = function() {
          clearTimeout(this[timeoutName]);
          let args = arguments;
          this[timeoutName] = setTimeout(() => {
            method.apply(this, args);
            delete this[timeoutName];
          }, threshold);
        };
      };
      utils2.docReady = function(onDocReady) {
        let readyState = document.readyState;
        if (readyState == "complete" || readyState == "interactive") {
          setTimeout(onDocReady);
        } else {
          document.addEventListener("DOMContentLoaded", onDocReady);
        }
      };
      utils2.toDashed = function(str) {
        return str.replace(/(.)([A-Z])/g, function(match, $1, $2) {
          return $1 + "-" + $2;
        }).toLowerCase();
      };
      let console2 = global2.console;
      utils2.htmlInit = function(WidgetClass, namespace) {
        utils2.docReady(function() {
          let dashedNamespace = utils2.toDashed(namespace);
          let dataAttr = "data-" + dashedNamespace;
          let dataAttrElems = document.querySelectorAll(`[${dataAttr}]`);
          let jQuery = global2.jQuery;
          [...dataAttrElems].forEach((elem) => {
            let attr = elem.getAttribute(dataAttr);
            let options;
            try {
              options = attr && JSON.parse(attr);
            } catch (error) {
              if (console2) {
                console2.error(`Error parsing ${dataAttr} on ${elem.className}: ${error}`);
              }
              return;
            }
            let instance = new WidgetClass(elem, options);
            if (jQuery) {
              jQuery.data(elem, namespace, instance);
            }
          });
        });
      };
      return utils2;
    });
  })(utils);
  return utils.exports;
}
var cell = { exports: {} };
var hasRequiredCell;
function requireCell() {
  if (hasRequiredCell)
    return cell.exports;
  hasRequiredCell = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(requireGetSize());
      } else {
        window2.Flickity = window2.Flickity || {};
        window2.Flickity.Cell = factory(window2.getSize);
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(getSize2) {
      const cellClassName = "flickity-cell";
      function Cell(elem) {
        this.element = elem;
        this.element.classList.add(cellClassName);
        this.x = 0;
        this.unselect();
      }
      let proto = Cell.prototype;
      proto.destroy = function() {
        this.unselect();
        this.element.classList.remove(cellClassName);
        this.element.style.transform = "";
        this.element.removeAttribute("aria-hidden");
      };
      proto.getSize = function() {
        this.size = getSize2(this.element);
      };
      proto.select = function() {
        this.element.classList.add("is-selected");
        this.element.removeAttribute("aria-hidden");
      };
      proto.unselect = function() {
        this.element.classList.remove("is-selected");
        this.element.setAttribute("aria-hidden", "true");
      };
      proto.remove = function() {
        this.element.remove();
      };
      return Cell;
    });
  })(cell);
  return cell.exports;
}
var slide = { exports: {} };
var hasRequiredSlide;
function requireSlide() {
  if (hasRequiredSlide)
    return slide.exports;
  hasRequiredSlide = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory();
      } else {
        window2.Flickity = window2.Flickity || {};
        window2.Flickity.Slide = factory();
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory() {
      function Slide(beginMargin, endMargin, cellAlign) {
        this.beginMargin = beginMargin;
        this.endMargin = endMargin;
        this.cellAlign = cellAlign;
        this.cells = [];
        this.outerWidth = 0;
        this.height = 0;
      }
      let proto = Slide.prototype;
      proto.addCell = function(cell2) {
        this.cells.push(cell2);
        this.outerWidth += cell2.size.outerWidth;
        this.height = Math.max(cell2.size.outerHeight, this.height);
        if (this.cells.length === 1) {
          this.x = cell2.x;
          this.firstMargin = cell2.size[this.beginMargin];
        }
      };
      proto.updateTarget = function() {
        let lastCell = this.getLastCell();
        let lastMargin = lastCell ? lastCell.size[this.endMargin] : 0;
        let slideWidth = this.outerWidth - (this.firstMargin + lastMargin);
        this.target = this.x + this.firstMargin + slideWidth * this.cellAlign;
      };
      proto.getLastCell = function() {
        return this.cells[this.cells.length - 1];
      };
      proto.select = function() {
        this.cells.forEach((cell2) => cell2.select());
      };
      proto.unselect = function() {
        this.cells.forEach((cell2) => cell2.unselect());
      };
      proto.getCellElements = function() {
        return this.cells.map((cell2) => cell2.element);
      };
      return Slide;
    });
  })(slide);
  return slide.exports;
}
var animate = { exports: {} };
var hasRequiredAnimate;
function requireAnimate() {
  if (hasRequiredAnimate)
    return animate.exports;
  hasRequiredAnimate = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(requireUtils());
      } else {
        window2.Flickity = window2.Flickity || {};
        window2.Flickity.animatePrototype = factory(window2.fizzyUIUtils);
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(utils2) {
      let proto = {};
      proto.startAnimation = function() {
        if (this.isAnimating)
          return;
        this.isAnimating = true;
        this.restingFrames = 0;
        this.animate();
      };
      proto.animate = function() {
        this.applyDragForce();
        this.applySelectedAttraction();
        let previousX = this.x;
        this.integratePhysics();
        this.positionSlider();
        this.settle(previousX);
        if (this.isAnimating)
          requestAnimationFrame(() => this.animate());
      };
      proto.positionSlider = function() {
        let x = this.x;
        if (this.isWrapping) {
          x = utils2.modulo(x, this.slideableWidth) - this.slideableWidth;
          this.shiftWrapCells(x);
        }
        this.setTranslateX(x, this.isAnimating);
        this.dispatchScrollEvent();
      };
      proto.setTranslateX = function(x, is3d) {
        x += this.cursorPosition;
        if (this.options.rightToLeft)
          x = -x;
        let translateX = this.getPositionValue(x);
        this.slider.style.transform = is3d ? `translate3d(${translateX},0,0)` : `translateX(${translateX})`;
      };
      proto.dispatchScrollEvent = function() {
        let firstSlide = this.slides[0];
        if (!firstSlide)
          return;
        let positionX = -this.x - firstSlide.target;
        let progress = positionX / this.slidesWidth;
        this.dispatchEvent("scroll", null, [progress, positionX]);
      };
      proto.positionSliderAtSelected = function() {
        if (!this.cells.length)
          return;
        this.x = -this.selectedSlide.target;
        this.velocity = 0;
        this.positionSlider();
      };
      proto.getPositionValue = function(position) {
        if (this.options.percentPosition) {
          return Math.round(position / this.size.innerWidth * 1e4) * 0.01 + "%";
        } else {
          return Math.round(position) + "px";
        }
      };
      proto.settle = function(previousX) {
        let isResting = !this.isPointerDown && Math.round(this.x * 100) === Math.round(previousX * 100);
        if (isResting)
          this.restingFrames++;
        if (this.restingFrames > 2) {
          this.isAnimating = false;
          delete this.isFreeScrolling;
          this.positionSlider();
          this.dispatchEvent("settle", null, [this.selectedIndex]);
        }
      };
      proto.shiftWrapCells = function(x) {
        let beforeGap = this.cursorPosition + x;
        this._shiftCells(this.beforeShiftCells, beforeGap, -1);
        let afterGap = this.size.innerWidth - (x + this.slideableWidth + this.cursorPosition);
        this._shiftCells(this.afterShiftCells, afterGap, 1);
      };
      proto._shiftCells = function(cells, gap, shift) {
        cells.forEach((cell2) => {
          let cellShift = gap > 0 ? shift : 0;
          this._wrapShiftCell(cell2, cellShift);
          gap -= cell2.size.outerWidth;
        });
      };
      proto._unshiftCells = function(cells) {
        if (!cells || !cells.length)
          return;
        cells.forEach((cell2) => this._wrapShiftCell(cell2, 0));
      };
      proto._wrapShiftCell = function(cell2, shift) {
        this._renderCellPosition(cell2, cell2.x + this.slideableWidth * shift);
      };
      proto.integratePhysics = function() {
        this.x += this.velocity;
        this.velocity *= this.getFrictionFactor();
      };
      proto.applyForce = function(force) {
        this.velocity += force;
      };
      proto.getFrictionFactor = function() {
        return 1 - this.options[this.isFreeScrolling ? "freeScrollFriction" : "friction"];
      };
      proto.getRestingPosition = function() {
        return this.x + this.velocity / (1 - this.getFrictionFactor());
      };
      proto.applyDragForce = function() {
        if (!this.isDraggable || !this.isPointerDown)
          return;
        let dragVelocity = this.dragX - this.x;
        let dragForce = dragVelocity - this.velocity;
        this.applyForce(dragForce);
      };
      proto.applySelectedAttraction = function() {
        let dragDown = this.isDraggable && this.isPointerDown;
        if (dragDown || this.isFreeScrolling || !this.slides.length)
          return;
        let distance = this.selectedSlide.target * -1 - this.x;
        let force = distance * this.options.selectedAttraction;
        this.applyForce(force);
      };
      return proto;
    });
  })(animate);
  return animate.exports;
}
var hasRequiredCore;
function requireCore() {
  if (hasRequiredCore)
    return core.exports;
  hasRequiredCore = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          window2,
          requireEvEmitter(),
          requireGetSize(),
          requireUtils(),
          requireCell(),
          requireSlide(),
          requireAnimate()
        );
      } else {
        let _Flickity = window2.Flickity;
        window2.Flickity = factory(
          window2,
          window2.EvEmitter,
          window2.getSize,
          window2.fizzyUIUtils,
          _Flickity.Cell,
          _Flickity.Slide,
          _Flickity.animatePrototype
        );
      }
    })(
      typeof window != "undefined" ? window : commonjsGlobal,
      function factory(window2, EvEmitter, getSize2, utils2, Cell, Slide, animatePrototype) {
        const { getComputedStyle: getComputedStyle2, console: console2 } = window2;
        let { jQuery } = window2;
        let GUID = 0;
        let instances = {};
        function Flickity2(element, options) {
          let queryElement = utils2.getQueryElement(element);
          if (!queryElement) {
            if (console2)
              console2.error(`Bad element for Flickity: ${queryElement || element}`);
            return;
          }
          this.element = queryElement;
          if (this.element.flickityGUID) {
            let instance = instances[this.element.flickityGUID];
            if (instance)
              instance.option(options);
            return instance;
          }
          if (jQuery) {
            this.$element = jQuery(this.element);
          }
          this.options = { ...this.constructor.defaults };
          this.option(options);
          this._create();
        }
        Flickity2.defaults = {
          accessibility: true,
          // adaptiveHeight: false,
          cellAlign: "center",
          // cellSelector: undefined,
          // contain: false,
          freeScrollFriction: 0.075,
          // friction when free-scrolling
          friction: 0.28,
          // friction when selecting
          namespaceJQueryEvents: true,
          // initialIndex: 0,
          percentPosition: true,
          resize: true,
          selectedAttraction: 0.025,
          setGallerySize: true
          // watchCSS: false,
          // wrapAround: false
        };
        Flickity2.create = {};
        let proto = Flickity2.prototype;
        Object.assign(proto, EvEmitter.prototype);
        proto._create = function() {
          let { resize, watchCSS, rightToLeft } = this.options;
          let id = this.guid = ++GUID;
          this.element.flickityGUID = id;
          instances[id] = this;
          this.selectedIndex = 0;
          this.restingFrames = 0;
          this.x = 0;
          this.velocity = 0;
          this.beginMargin = rightToLeft ? "marginRight" : "marginLeft";
          this.endMargin = rightToLeft ? "marginLeft" : "marginRight";
          this.viewport = document.createElement("div");
          this.viewport.className = "flickity-viewport";
          this._createSlider();
          this.focusableElems = [this.element];
          if (resize || watchCSS) {
            window2.addEventListener("resize", this);
          }
          for (let eventName in this.options.on) {
            let listener = this.options.on[eventName];
            this.on(eventName, listener);
          }
          for (let method in Flickity2.create) {
            Flickity2.create[method].call(this);
          }
          if (watchCSS) {
            this.watchCSS();
          } else {
            this.activate();
          }
        };
        proto.option = function(opts) {
          Object.assign(this.options, opts);
        };
        proto.activate = function() {
          if (this.isActive)
            return;
          this.isActive = true;
          this.element.classList.add("flickity-enabled");
          if (this.options.rightToLeft) {
            this.element.classList.add("flickity-rtl");
          }
          this.getSize();
          let cellElems = this._filterFindCellElements(this.element.children);
          this.slider.append(...cellElems);
          this.viewport.append(this.slider);
          this.element.append(this.viewport);
          this.reloadCells();
          if (this.options.accessibility) {
            this.element.tabIndex = 0;
            this.element.addEventListener("keydown", this);
          }
          this.emitEvent("activate");
          this.selectInitialIndex();
          this.isInitActivated = true;
          this.dispatchEvent("ready");
        };
        proto._createSlider = function() {
          let slider = document.createElement("div");
          slider.className = "flickity-slider";
          this.slider = slider;
        };
        proto._filterFindCellElements = function(elems) {
          return utils2.filterFindElements(elems, this.options.cellSelector);
        };
        proto.reloadCells = function() {
          this.cells = this._makeCells(this.slider.children);
          this.positionCells();
          this._updateWrapShiftCells();
          this.setGallerySize();
        };
        proto._makeCells = function(elems) {
          let cellElems = this._filterFindCellElements(elems);
          return cellElems.map((cellElem) => new Cell(cellElem));
        };
        proto.getLastCell = function() {
          return this.cells[this.cells.length - 1];
        };
        proto.getLastSlide = function() {
          return this.slides[this.slides.length - 1];
        };
        proto.positionCells = function() {
          this._sizeCells(this.cells);
          this._positionCells(0);
        };
        proto._positionCells = function(index) {
          index = index || 0;
          this.maxCellHeight = index ? this.maxCellHeight || 0 : 0;
          let cellX = 0;
          if (index > 0) {
            let startCell = this.cells[index - 1];
            cellX = startCell.x + startCell.size.outerWidth;
          }
          this.cells.slice(index).forEach((cell2) => {
            cell2.x = cellX;
            this._renderCellPosition(cell2, cellX);
            cellX += cell2.size.outerWidth;
            this.maxCellHeight = Math.max(cell2.size.outerHeight, this.maxCellHeight);
          });
          this.slideableWidth = cellX;
          this.updateSlides();
          this._containSlides();
          this.slidesWidth = this.cells.length ? this.getLastSlide().target - this.slides[0].target : 0;
        };
        proto._renderCellPosition = function(cell2, x) {
          let sideOffset = this.options.rightToLeft ? -1 : 1;
          let renderX = x * sideOffset;
          if (this.options.percentPosition)
            renderX *= this.size.innerWidth / cell2.size.width;
          let positionValue = this.getPositionValue(renderX);
          cell2.element.style.transform = `translateX( ${positionValue} )`;
        };
        proto._sizeCells = function(cells) {
          cells.forEach((cell2) => cell2.getSize());
        };
        proto.updateSlides = function() {
          this.slides = [];
          if (!this.cells.length)
            return;
          let { beginMargin, endMargin } = this;
          let slide2 = new Slide(beginMargin, endMargin, this.cellAlign);
          this.slides.push(slide2);
          let canCellFit = this._getCanCellFit();
          this.cells.forEach((cell2, i) => {
            if (!slide2.cells.length) {
              slide2.addCell(cell2);
              return;
            }
            let slideWidth = slide2.outerWidth - slide2.firstMargin + (cell2.size.outerWidth - cell2.size[endMargin]);
            if (canCellFit(i, slideWidth)) {
              slide2.addCell(cell2);
            } else {
              slide2.updateTarget();
              slide2 = new Slide(beginMargin, endMargin, this.cellAlign);
              this.slides.push(slide2);
              slide2.addCell(cell2);
            }
          });
          slide2.updateTarget();
          this.updateSelectedSlide();
        };
        proto._getCanCellFit = function() {
          let { groupCells } = this.options;
          if (!groupCells)
            return () => false;
          if (typeof groupCells == "number") {
            let number = parseInt(groupCells, 10);
            return (i) => i % number !== 0;
          }
          let percent = 1;
          let percentMatch = typeof groupCells == "string" && groupCells.match(/^(\d+)%$/);
          if (percentMatch)
            percent = parseInt(percentMatch[1], 10) / 100;
          let groupWidth = (this.size.innerWidth + 1) * percent;
          return (i, slideWidth) => slideWidth <= groupWidth;
        };
        proto._init = proto.reposition = function() {
          this.positionCells();
          this.positionSliderAtSelected();
        };
        proto.getSize = function() {
          this.size = getSize2(this.element);
          this.setCellAlign();
          this.cursorPosition = this.size.innerWidth * this.cellAlign;
        };
        let cellAlignShorthands = {
          left: 0,
          center: 0.5,
          right: 1
        };
        proto.setCellAlign = function() {
          let { cellAlign, rightToLeft } = this.options;
          let shorthand = cellAlignShorthands[cellAlign];
          this.cellAlign = shorthand !== void 0 ? shorthand : cellAlign;
          if (rightToLeft)
            this.cellAlign = 1 - this.cellAlign;
        };
        proto.setGallerySize = function() {
          if (!this.options.setGallerySize)
            return;
          let height = this.options.adaptiveHeight && this.selectedSlide ? this.selectedSlide.height : this.maxCellHeight;
          this.viewport.style.height = `${height}px`;
        };
        proto._updateWrapShiftCells = function() {
          this.isWrapping = this.getIsWrapping();
          if (!this.isWrapping)
            return;
          this._unshiftCells(this.beforeShiftCells);
          this._unshiftCells(this.afterShiftCells);
          let beforeGapX = this.cursorPosition;
          let lastIndex = this.cells.length - 1;
          this.beforeShiftCells = this._getGapCells(beforeGapX, lastIndex, -1);
          let afterGapX = this.size.innerWidth - this.cursorPosition;
          this.afterShiftCells = this._getGapCells(afterGapX, 0, 1);
        };
        proto.getIsWrapping = function() {
          let { wrapAround } = this.options;
          if (!wrapAround || this.slides.length < 2)
            return false;
          if (wrapAround !== "fill")
            return true;
          let gapWidth = this.slideableWidth - this.size.innerWidth;
          if (gapWidth > this.size.innerWidth)
            return true;
          for (let cell2 of this.cells) {
            if (cell2.size.outerWidth > gapWidth)
              return false;
          }
          return true;
        };
        proto._getGapCells = function(gapX, cellIndex, increment) {
          let cells = [];
          while (gapX > 0) {
            let cell2 = this.cells[cellIndex];
            if (!cell2)
              break;
            cells.push(cell2);
            cellIndex += increment;
            gapX -= cell2.size.outerWidth;
          }
          return cells;
        };
        proto._containSlides = function() {
          let isContaining = this.options.contain && !this.isWrapping && this.cells.length;
          if (!isContaining)
            return;
          let contentWidth = this.slideableWidth - this.getLastCell().size[this.endMargin];
          let isContentSmaller = contentWidth < this.size.innerWidth;
          if (isContentSmaller) {
            this.slides.forEach((slide2) => {
              slide2.target = contentWidth * this.cellAlign;
            });
          } else {
            let beginBound = this.cursorPosition + this.cells[0].size[this.beginMargin];
            let endBound = contentWidth - this.size.innerWidth * (1 - this.cellAlign);
            this.slides.forEach((slide2) => {
              slide2.target = Math.max(slide2.target, beginBound);
              slide2.target = Math.min(slide2.target, endBound);
            });
          }
        };
        proto.dispatchEvent = function(type, event, args) {
          let emitArgs = event ? [event].concat(args) : args;
          this.emitEvent(type, emitArgs);
          if (jQuery && this.$element) {
            type += this.options.namespaceJQueryEvents ? ".flickity" : "";
            let $event = type;
            if (event) {
              let jQEvent = new jQuery.Event(event);
              jQEvent.type = type;
              $event = jQEvent;
            }
            this.$element.trigger($event, args);
          }
        };
        const unidraggerEvents = [
          "dragStart",
          "dragMove",
          "dragEnd",
          "pointerDown",
          "pointerMove",
          "pointerEnd",
          "staticClick"
        ];
        let _emitEvent = proto.emitEvent;
        proto.emitEvent = function(eventName, args) {
          if (eventName === "staticClick") {
            let clickedCell = this.getParentCell(args[0].target);
            let cellElem = clickedCell && clickedCell.element;
            let cellIndex = clickedCell && this.cells.indexOf(clickedCell);
            args = args.concat(cellElem, cellIndex);
          }
          _emitEvent.call(this, eventName, args);
          let isUnidraggerEvent = unidraggerEvents.includes(eventName);
          if (!isUnidraggerEvent || !jQuery || !this.$element)
            return;
          eventName += this.options.namespaceJQueryEvents ? ".flickity" : "";
          let event = args.shift(0);
          let jQEvent = new jQuery.Event(event);
          jQEvent.type = eventName;
          this.$element.trigger(jQEvent, args);
        };
        proto.select = function(index, isWrap, isInstant) {
          if (!this.isActive)
            return;
          index = parseInt(index, 10);
          this._wrapSelect(index);
          if (this.isWrapping || isWrap) {
            index = utils2.modulo(index, this.slides.length);
          }
          if (!this.slides[index])
            return;
          let prevIndex = this.selectedIndex;
          this.selectedIndex = index;
          this.updateSelectedSlide();
          if (isInstant) {
            this.positionSliderAtSelected();
          } else {
            this.startAnimation();
          }
          if (this.options.adaptiveHeight) {
            this.setGallerySize();
          }
          this.dispatchEvent("select", null, [index]);
          if (index !== prevIndex) {
            this.dispatchEvent("change", null, [index]);
          }
        };
        proto._wrapSelect = function(index) {
          if (!this.isWrapping)
            return;
          const { selectedIndex, slideableWidth, slides: { length } } = this;
          if (!this.isDragSelect) {
            let wrapIndex = utils2.modulo(index, length);
            let delta = Math.abs(wrapIndex - selectedIndex);
            let backWrapDelta = Math.abs(wrapIndex + length - selectedIndex);
            let forewardWrapDelta = Math.abs(wrapIndex - length - selectedIndex);
            if (backWrapDelta < delta) {
              index += length;
            } else if (forewardWrapDelta < delta) {
              index -= length;
            }
          }
          if (index < 0) {
            this.x -= slideableWidth;
          } else if (index >= length) {
            this.x += slideableWidth;
          }
        };
        proto.previous = function(isWrap, isInstant) {
          this.select(this.selectedIndex - 1, isWrap, isInstant);
        };
        proto.next = function(isWrap, isInstant) {
          this.select(this.selectedIndex + 1, isWrap, isInstant);
        };
        proto.updateSelectedSlide = function() {
          let slide2 = this.slides[this.selectedIndex];
          if (!slide2)
            return;
          this.unselectSelectedSlide();
          this.selectedSlide = slide2;
          slide2.select();
          this.selectedCells = slide2.cells;
          this.selectedElements = slide2.getCellElements();
          this.selectedCell = slide2.cells[0];
          this.selectedElement = this.selectedElements[0];
        };
        proto.unselectSelectedSlide = function() {
          if (this.selectedSlide)
            this.selectedSlide.unselect();
        };
        proto.selectInitialIndex = function() {
          let initialIndex = this.options.initialIndex;
          if (this.isInitActivated) {
            this.select(this.selectedIndex, false, true);
            return;
          }
          if (initialIndex && typeof initialIndex == "string") {
            let cell2 = this.queryCell(initialIndex);
            if (cell2) {
              this.selectCell(initialIndex, false, true);
              return;
            }
          }
          let index = 0;
          if (initialIndex && this.slides[initialIndex]) {
            index = initialIndex;
          }
          this.select(index, false, true);
        };
        proto.selectCell = function(value, isWrap, isInstant) {
          let cell2 = this.queryCell(value);
          if (!cell2)
            return;
          let index = this.getCellSlideIndex(cell2);
          this.select(index, isWrap, isInstant);
        };
        proto.getCellSlideIndex = function(cell2) {
          let cellSlide = this.slides.find((slide2) => slide2.cells.includes(cell2));
          return this.slides.indexOf(cellSlide);
        };
        proto.getCell = function(elem) {
          for (let cell2 of this.cells) {
            if (cell2.element === elem)
              return cell2;
          }
        };
        proto.getCells = function(elems) {
          elems = utils2.makeArray(elems);
          return elems.map((elem) => this.getCell(elem)).filter(Boolean);
        };
        proto.getCellElements = function() {
          return this.cells.map((cell2) => cell2.element);
        };
        proto.getParentCell = function(elem) {
          let cell2 = this.getCell(elem);
          if (cell2)
            return cell2;
          let closest = elem.closest(".flickity-slider > *");
          return this.getCell(closest);
        };
        proto.getAdjacentCellElements = function(adjCount, index) {
          if (!adjCount)
            return this.selectedSlide.getCellElements();
          index = index === void 0 ? this.selectedIndex : index;
          let len = this.slides.length;
          if (1 + adjCount * 2 >= len) {
            return this.getCellElements();
          }
          let cellElems = [];
          for (let i = index - adjCount; i <= index + adjCount; i++) {
            let slideIndex = this.isWrapping ? utils2.modulo(i, len) : i;
            let slide2 = this.slides[slideIndex];
            if (slide2) {
              cellElems = cellElems.concat(slide2.getCellElements());
            }
          }
          return cellElems;
        };
        proto.queryCell = function(selector) {
          if (typeof selector == "number") {
            return this.cells[selector];
          }
          let isSelectorString = typeof selector == "string" && !selector.match(/^[#.]?[\d/]/);
          if (isSelectorString) {
            selector = this.element.querySelector(selector);
          }
          return this.getCell(selector);
        };
        proto.uiChange = function() {
          this.emitEvent("uiChange");
        };
        proto.onresize = function() {
          this.watchCSS();
          this.resize();
        };
        utils2.debounceMethod(Flickity2, "onresize", 150);
        proto.resize = function() {
          if (!this.isActive || this.isAnimating || this.isDragging)
            return;
          this.getSize();
          if (this.isWrapping) {
            this.x = utils2.modulo(this.x, this.slideableWidth);
          }
          this.positionCells();
          this._updateWrapShiftCells();
          this.setGallerySize();
          this.emitEvent("resize");
          let selectedElement = this.selectedElements && this.selectedElements[0];
          this.selectCell(selectedElement, false, true);
        };
        proto.watchCSS = function() {
          if (!this.options.watchCSS)
            return;
          let afterContent = getComputedStyle2(this.element, ":after").content;
          if (afterContent.includes("flickity")) {
            this.activate();
          } else {
            this.deactivate();
          }
        };
        proto.onkeydown = function(event) {
          let { activeElement } = document;
          let handler = Flickity2.keyboardHandlers[event.key];
          if (!this.options.accessibility || !activeElement || !handler)
            return;
          let isFocused = this.focusableElems.some((elem) => activeElement === elem);
          if (isFocused)
            handler.call(this);
        };
        Flickity2.keyboardHandlers = {
          ArrowLeft: function() {
            this.uiChange();
            let leftMethod = this.options.rightToLeft ? "next" : "previous";
            this[leftMethod]();
          },
          ArrowRight: function() {
            this.uiChange();
            let rightMethod = this.options.rightToLeft ? "previous" : "next";
            this[rightMethod]();
          }
        };
        proto.focus = function() {
          this.element.focus({ preventScroll: true });
        };
        proto.deactivate = function() {
          if (!this.isActive)
            return;
          this.element.classList.remove("flickity-enabled");
          this.element.classList.remove("flickity-rtl");
          this.unselectSelectedSlide();
          this.cells.forEach((cell2) => cell2.destroy());
          this.viewport.remove();
          this.element.append(...this.slider.children);
          if (this.options.accessibility) {
            this.element.removeAttribute("tabIndex");
            this.element.removeEventListener("keydown", this);
          }
          this.isActive = false;
          this.emitEvent("deactivate");
        };
        proto.destroy = function() {
          this.deactivate();
          window2.removeEventListener("resize", this);
          this.allOff();
          this.emitEvent("destroy");
          if (jQuery && this.$element) {
            jQuery.removeData(this.element, "flickity");
          }
          delete this.element.flickityGUID;
          delete instances[this.guid];
        };
        Object.assign(proto, animatePrototype);
        Flickity2.data = function(elem) {
          elem = utils2.getQueryElement(elem);
          if (elem)
            return instances[elem.flickityGUID];
        };
        utils2.htmlInit(Flickity2, "flickity");
        let { jQueryBridget } = window2;
        if (jQuery && jQueryBridget) {
          jQueryBridget("flickity", Flickity2, jQuery);
        }
        Flickity2.setJQuery = function(jq) {
          jQuery = jq;
        };
        Flickity2.Cell = Cell;
        Flickity2.Slide = Slide;
        return Flickity2;
      }
    );
  })(core);
  return core.exports;
}
var drag = { exports: {} };
var unidragger = { exports: {} };
/*!
 * Unidragger v3.0.1
 * Draggable base class
 * MIT license
 */
var hasRequiredUnidragger;
function requireUnidragger() {
  if (hasRequiredUnidragger)
    return unidragger.exports;
  hasRequiredUnidragger = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          window2,
          requireEvEmitter()
        );
      } else {
        window2.Unidragger = factory(
          window2,
          window2.EvEmitter
        );
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(window2, EvEmitter) {
      function Unidragger() {
      }
      let proto = Unidragger.prototype = Object.create(EvEmitter.prototype);
      proto.handleEvent = function(event) {
        let method = "on" + event.type;
        if (this[method]) {
          this[method](event);
        }
      };
      let startEvent, activeEvents;
      if ("ontouchstart" in window2) {
        startEvent = "touchstart";
        activeEvents = ["touchmove", "touchend", "touchcancel"];
      } else if (window2.PointerEvent) {
        startEvent = "pointerdown";
        activeEvents = ["pointermove", "pointerup", "pointercancel"];
      } else {
        startEvent = "mousedown";
        activeEvents = ["mousemove", "mouseup"];
      }
      proto.touchActionValue = "none";
      proto.bindHandles = function() {
        this._bindHandles("addEventListener", this.touchActionValue);
      };
      proto.unbindHandles = function() {
        this._bindHandles("removeEventListener", "");
      };
      proto._bindHandles = function(bindMethod, touchAction) {
        this.handles.forEach((handle) => {
          handle[bindMethod](startEvent, this);
          handle[bindMethod]("click", this);
          if (window2.PointerEvent)
            handle.style.touchAction = touchAction;
        });
      };
      proto.bindActivePointerEvents = function() {
        activeEvents.forEach((eventName) => {
          window2.addEventListener(eventName, this);
        });
      };
      proto.unbindActivePointerEvents = function() {
        activeEvents.forEach((eventName) => {
          window2.removeEventListener(eventName, this);
        });
      };
      proto.withPointer = function(methodName, event) {
        if (event.pointerId === this.pointerIdentifier) {
          this[methodName](event, event);
        }
      };
      proto.withTouch = function(methodName, event) {
        let touch;
        for (let changedTouch of event.changedTouches) {
          if (changedTouch.identifier === this.pointerIdentifier) {
            touch = changedTouch;
          }
        }
        if (touch)
          this[methodName](event, touch);
      };
      proto.onmousedown = function(event) {
        this.pointerDown(event, event);
      };
      proto.ontouchstart = function(event) {
        this.pointerDown(event, event.changedTouches[0]);
      };
      proto.onpointerdown = function(event) {
        this.pointerDown(event, event);
      };
      const cursorNodes = ["TEXTAREA", "INPUT", "SELECT", "OPTION"];
      const clickTypes = ["radio", "checkbox", "button", "submit", "image", "file"];
      proto.pointerDown = function(event, pointer) {
        let isCursorNode = cursorNodes.includes(event.target.nodeName);
        let isClickType = clickTypes.includes(event.target.type);
        let isOkayElement = !isCursorNode || isClickType;
        let isOkay = !this.isPointerDown && !event.button && isOkayElement;
        if (!isOkay)
          return;
        this.isPointerDown = true;
        this.pointerIdentifier = pointer.pointerId !== void 0 ? (
          // pointerId for pointer events, touch.indentifier for touch events
          pointer.pointerId
        ) : pointer.identifier;
        this.pointerDownPointer = {
          pageX: pointer.pageX,
          pageY: pointer.pageY
        };
        this.bindActivePointerEvents();
        this.emitEvent("pointerDown", [event, pointer]);
      };
      proto.onmousemove = function(event) {
        this.pointerMove(event, event);
      };
      proto.onpointermove = function(event) {
        this.withPointer("pointerMove", event);
      };
      proto.ontouchmove = function(event) {
        this.withTouch("pointerMove", event);
      };
      proto.pointerMove = function(event, pointer) {
        let moveVector = {
          x: pointer.pageX - this.pointerDownPointer.pageX,
          y: pointer.pageY - this.pointerDownPointer.pageY
        };
        this.emitEvent("pointerMove", [event, pointer, moveVector]);
        let isDragStarting = !this.isDragging && this.hasDragStarted(moveVector);
        if (isDragStarting)
          this.dragStart(event, pointer);
        if (this.isDragging)
          this.dragMove(event, pointer, moveVector);
      };
      proto.hasDragStarted = function(moveVector) {
        return Math.abs(moveVector.x) > 3 || Math.abs(moveVector.y) > 3;
      };
      proto.dragStart = function(event, pointer) {
        this.isDragging = true;
        this.isPreventingClicks = true;
        this.emitEvent("dragStart", [event, pointer]);
      };
      proto.dragMove = function(event, pointer, moveVector) {
        this.emitEvent("dragMove", [event, pointer, moveVector]);
      };
      proto.onmouseup = function(event) {
        this.pointerUp(event, event);
      };
      proto.onpointerup = function(event) {
        this.withPointer("pointerUp", event);
      };
      proto.ontouchend = function(event) {
        this.withTouch("pointerUp", event);
      };
      proto.pointerUp = function(event, pointer) {
        this.pointerDone();
        this.emitEvent("pointerUp", [event, pointer]);
        if (this.isDragging) {
          this.dragEnd(event, pointer);
        } else {
          this.staticClick(event, pointer);
        }
      };
      proto.dragEnd = function(event, pointer) {
        this.isDragging = false;
        setTimeout(() => delete this.isPreventingClicks);
        this.emitEvent("dragEnd", [event, pointer]);
      };
      proto.pointerDone = function() {
        this.isPointerDown = false;
        delete this.pointerIdentifier;
        this.unbindActivePointerEvents();
        this.emitEvent("pointerDone");
      };
      proto.onpointercancel = function(event) {
        this.withPointer("pointerCancel", event);
      };
      proto.ontouchcancel = function(event) {
        this.withTouch("pointerCancel", event);
      };
      proto.pointerCancel = function(event, pointer) {
        this.pointerDone();
        this.emitEvent("pointerCancel", [event, pointer]);
      };
      proto.onclick = function(event) {
        if (this.isPreventingClicks)
          event.preventDefault();
      };
      proto.staticClick = function(event, pointer) {
        let isMouseup = event.type === "mouseup";
        if (isMouseup && this.isIgnoringMouseUp)
          return;
        this.emitEvent("staticClick", [event, pointer]);
        if (isMouseup) {
          this.isIgnoringMouseUp = true;
          setTimeout(() => {
            delete this.isIgnoringMouseUp;
          }, 400);
        }
      };
      return Unidragger;
    });
  })(unidragger);
  return unidragger.exports;
}
var hasRequiredDrag;
function requireDrag() {
  if (hasRequiredDrag)
    return drag.exports;
  hasRequiredDrag = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          window2,
          requireCore(),
          requireUnidragger(),
          requireUtils()
        );
      } else {
        window2.Flickity = factory(
          window2,
          window2.Flickity,
          window2.Unidragger,
          window2.fizzyUIUtils
        );
      }
    })(
      typeof window != "undefined" ? window : commonjsGlobal,
      function factory(window2, Flickity2, Unidragger, utils2) {
        Object.assign(Flickity2.defaults, {
          draggable: ">1",
          dragThreshold: 3
        });
        let proto = Flickity2.prototype;
        Object.assign(proto, Unidragger.prototype);
        proto.touchActionValue = "";
        Flickity2.create.drag = function() {
          this.on("activate", this.onActivateDrag);
          this.on("uiChange", this._uiChangeDrag);
          this.on("deactivate", this.onDeactivateDrag);
          this.on("cellChange", this.updateDraggable);
          this.on("pointerDown", this.handlePointerDown);
          this.on("pointerUp", this.handlePointerUp);
          this.on("pointerDown", this.handlePointerDone);
          this.on("dragStart", this.handleDragStart);
          this.on("dragMove", this.handleDragMove);
          this.on("dragEnd", this.handleDragEnd);
          this.on("staticClick", this.handleStaticClick);
        };
        proto.onActivateDrag = function() {
          this.handles = [this.viewport];
          this.bindHandles();
          this.updateDraggable();
        };
        proto.onDeactivateDrag = function() {
          this.unbindHandles();
          this.element.classList.remove("is-draggable");
        };
        proto.updateDraggable = function() {
          if (this.options.draggable === ">1") {
            this.isDraggable = this.slides.length > 1;
          } else {
            this.isDraggable = this.options.draggable;
          }
          this.element.classList.toggle("is-draggable", this.isDraggable);
        };
        proto._uiChangeDrag = function() {
          delete this.isFreeScrolling;
        };
        proto.handlePointerDown = function(event) {
          if (!this.isDraggable) {
            this.bindActivePointerEvents(event);
            return;
          }
          let isTouchStart = event.type === "touchstart";
          let isTouchPointer = event.pointerType === "touch";
          let isFocusNode = event.target.matches("input, textarea, select");
          if (!isTouchStart && !isTouchPointer && !isFocusNode)
            event.preventDefault();
          if (!isFocusNode)
            this.focus();
          if (document.activeElement !== this.element)
            document.activeElement.blur();
          this.dragX = this.x;
          this.viewport.classList.add("is-pointer-down");
          this.pointerDownScroll = getScrollPosition();
          window2.addEventListener("scroll", this);
          this.bindActivePointerEvents(event);
        };
        proto.hasDragStarted = function(moveVector) {
          return Math.abs(moveVector.x) > this.options.dragThreshold;
        };
        proto.handlePointerUp = function() {
          delete this.isTouchScrolling;
          this.viewport.classList.remove("is-pointer-down");
        };
        proto.handlePointerDone = function() {
          window2.removeEventListener("scroll", this);
          delete this.pointerDownScroll;
        };
        proto.handleDragStart = function() {
          if (!this.isDraggable)
            return;
          this.dragStartPosition = this.x;
          this.startAnimation();
          window2.removeEventListener("scroll", this);
        };
        proto.handleDragMove = function(event, pointer, moveVector) {
          if (!this.isDraggable)
            return;
          event.preventDefault();
          this.previousDragX = this.dragX;
          let direction = this.options.rightToLeft ? -1 : 1;
          if (this.isWrapping)
            moveVector.x %= this.slideableWidth;
          let dragX = this.dragStartPosition + moveVector.x * direction;
          if (!this.isWrapping) {
            let originBound = Math.max(-this.slides[0].target, this.dragStartPosition);
            dragX = dragX > originBound ? (dragX + originBound) * 0.5 : dragX;
            let endBound = Math.min(-this.getLastSlide().target, this.dragStartPosition);
            dragX = dragX < endBound ? (dragX + endBound) * 0.5 : dragX;
          }
          this.dragX = dragX;
          this.dragMoveTime = /* @__PURE__ */ new Date();
        };
        proto.handleDragEnd = function() {
          if (!this.isDraggable)
            return;
          let { freeScroll } = this.options;
          if (freeScroll)
            this.isFreeScrolling = true;
          let index = this.dragEndRestingSelect();
          if (freeScroll && !this.isWrapping) {
            let restingX = this.getRestingPosition();
            this.isFreeScrolling = -restingX > this.slides[0].target && -restingX < this.getLastSlide().target;
          } else if (!freeScroll && index === this.selectedIndex) {
            index += this.dragEndBoostSelect();
          }
          delete this.previousDragX;
          this.isDragSelect = this.isWrapping;
          this.select(index);
          delete this.isDragSelect;
        };
        proto.dragEndRestingSelect = function() {
          let restingX = this.getRestingPosition();
          let distance = Math.abs(this.getSlideDistance(-restingX, this.selectedIndex));
          let positiveResting = this._getClosestResting(restingX, distance, 1);
          let negativeResting = this._getClosestResting(restingX, distance, -1);
          return positiveResting.distance < negativeResting.distance ? positiveResting.index : negativeResting.index;
        };
        proto._getClosestResting = function(restingX, distance, increment) {
          let index = this.selectedIndex;
          let minDistance = Infinity;
          let condition = this.options.contain && !this.isWrapping ? (
            // if containing, keep going if distance is equal to minDistance
            (dist, minDist) => dist <= minDist
          ) : (dist, minDist) => dist < minDist;
          while (condition(distance, minDistance)) {
            index += increment;
            minDistance = distance;
            distance = this.getSlideDistance(-restingX, index);
            if (distance === null)
              break;
            distance = Math.abs(distance);
          }
          return {
            distance: minDistance,
            // selected was previous index
            index: index - increment
          };
        };
        proto.getSlideDistance = function(x, index) {
          let len = this.slides.length;
          let isWrapAround = this.options.wrapAround && len > 1;
          let slideIndex = isWrapAround ? utils2.modulo(index, len) : index;
          let slide2 = this.slides[slideIndex];
          if (!slide2)
            return null;
          let wrap = isWrapAround ? this.slideableWidth * Math.floor(index / len) : 0;
          return x - (slide2.target + wrap);
        };
        proto.dragEndBoostSelect = function() {
          if (this.previousDragX === void 0 || !this.dragMoveTime || // or if drag was held for 100 ms
          /* @__PURE__ */ new Date() - this.dragMoveTime > 100) {
            return 0;
          }
          let distance = this.getSlideDistance(-this.dragX, this.selectedIndex);
          let delta = this.previousDragX - this.dragX;
          if (distance > 0 && delta > 0) {
            return 1;
          } else if (distance < 0 && delta < 0) {
            return -1;
          }
          return 0;
        };
        proto.onscroll = function() {
          let scroll = getScrollPosition();
          let scrollMoveX = this.pointerDownScroll.x - scroll.x;
          let scrollMoveY = this.pointerDownScroll.y - scroll.y;
          if (Math.abs(scrollMoveX) > 3 || Math.abs(scrollMoveY) > 3) {
            this.pointerDone();
          }
        };
        function getScrollPosition() {
          return {
            x: window2.pageXOffset,
            y: window2.pageYOffset
          };
        }
        return Flickity2;
      }
    );
  })(drag);
  return drag.exports;
}
var prevNextButton = { exports: {} };
var hasRequiredPrevNextButton;
function requirePrevNextButton() {
  if (hasRequiredPrevNextButton)
    return prevNextButton.exports;
  hasRequiredPrevNextButton = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(requireCore());
      } else {
        factory(window2.Flickity);
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(Flickity2) {
      const svgURI = "http://www.w3.org/2000/svg";
      function PrevNextButton(increment, direction, arrowShape) {
        this.increment = increment;
        this.direction = direction;
        this.isPrevious = increment === "previous";
        this.isLeft = direction === "left";
        this._create(arrowShape);
      }
      PrevNextButton.prototype._create = function(arrowShape) {
        let element = this.element = document.createElement("button");
        element.className = `flickity-button flickity-prev-next-button ${this.increment}`;
        let label = this.isPrevious ? "Previous" : "Next";
        element.setAttribute("type", "button");
        element.setAttribute("aria-label", label);
        this.disable();
        let svg = this.createSVG(label, arrowShape);
        element.append(svg);
      };
      PrevNextButton.prototype.createSVG = function(label, arrowShape) {
        let svg = document.createElementNS(svgURI, "svg");
        svg.setAttribute("class", "flickity-button-icon");
        svg.setAttribute("viewBox", "0 0 100 100");
        let title = document.createElementNS(svgURI, "title");
        title.append(label);
        let path = document.createElementNS(svgURI, "path");
        let pathMovements = getArrowMovements(arrowShape);
        path.setAttribute("d", pathMovements);
        path.setAttribute("class", "arrow");
        if (!this.isLeft) {
          path.setAttribute("transform", "translate(100, 100) rotate(180)");
        }
        svg.append(title, path);
        return svg;
      };
      function getArrowMovements(shape) {
        if (typeof shape == "string")
          return shape;
        let { x0, x1, x2, x3, y1, y2 } = shape;
        return `M ${x0}, 50
    L ${x1}, ${y1 + 50}
    L ${x2}, ${y2 + 50}
    L ${x3}, 50
    L ${x2}, ${50 - y2}
    L ${x1}, ${50 - y1}
    Z`;
      }
      PrevNextButton.prototype.enable = function() {
        this.element.removeAttribute("disabled");
      };
      PrevNextButton.prototype.disable = function() {
        this.element.setAttribute("disabled", true);
      };
      Object.assign(Flickity2.defaults, {
        prevNextButtons: true,
        arrowShape: {
          x0: 10,
          x1: 60,
          y1: 50,
          x2: 70,
          y2: 40,
          x3: 30
        }
      });
      Flickity2.create.prevNextButtons = function() {
        if (!this.options.prevNextButtons)
          return;
        let { rightToLeft, arrowShape } = this.options;
        let prevDirection = rightToLeft ? "right" : "left";
        let nextDirection = rightToLeft ? "left" : "right";
        this.prevButton = new PrevNextButton("previous", prevDirection, arrowShape);
        this.nextButton = new PrevNextButton("next", nextDirection, arrowShape);
        this.focusableElems.push(this.prevButton.element);
        this.focusableElems.push(this.nextButton.element);
        this.handlePrevButtonClick = () => {
          this.uiChange();
          this.previous();
        };
        this.handleNextButtonClick = () => {
          this.uiChange();
          this.next();
        };
        this.on("activate", this.activatePrevNextButtons);
        this.on("select", this.updatePrevNextButtons);
      };
      let proto = Flickity2.prototype;
      proto.updatePrevNextButtons = function() {
        let lastIndex = this.slides.length ? this.slides.length - 1 : 0;
        this.updatePrevNextButton(this.prevButton, 0);
        this.updatePrevNextButton(this.nextButton, lastIndex);
      };
      proto.updatePrevNextButton = function(button, disabledIndex) {
        if (this.isWrapping && this.slides.length > 1) {
          button.enable();
          return;
        }
        let isEnabled = this.selectedIndex !== disabledIndex;
        button[isEnabled ? "enable" : "disable"]();
        let isDisabledFocused = !isEnabled && document.activeElement === button.element;
        if (isDisabledFocused)
          this.focus();
      };
      proto.activatePrevNextButtons = function() {
        this.prevButton.element.addEventListener("click", this.handlePrevButtonClick);
        this.nextButton.element.addEventListener("click", this.handleNextButtonClick);
        this.element.append(this.prevButton.element, this.nextButton.element);
        this.on("deactivate", this.deactivatePrevNextButtons);
      };
      proto.deactivatePrevNextButtons = function() {
        this.prevButton.element.remove();
        this.nextButton.element.remove();
        this.prevButton.element.removeEventListener("click", this.handlePrevButtonClick);
        this.nextButton.element.removeEventListener("click", this.handleNextButtonClick);
        this.off("deactivate", this.deactivatePrevNextButtons);
      };
      Flickity2.PrevNextButton = PrevNextButton;
      return Flickity2;
    });
  })(prevNextButton);
  return prevNextButton.exports;
}
var pageDots = { exports: {} };
var hasRequiredPageDots;
function requirePageDots() {
  if (hasRequiredPageDots)
    return pageDots.exports;
  hasRequiredPageDots = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          requireCore(),
          requireUtils()
        );
      } else {
        factory(
          window2.Flickity,
          window2.fizzyUIUtils
        );
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(Flickity2, utils2) {
      function PageDots() {
        this.holder = document.createElement("div");
        this.holder.className = "flickity-page-dots";
        this.dots = [];
      }
      PageDots.prototype.setDots = function(slidesLength) {
        let delta = slidesLength - this.dots.length;
        if (delta > 0) {
          this.addDots(delta);
        } else if (delta < 0) {
          this.removeDots(-delta);
        }
      };
      PageDots.prototype.addDots = function(count) {
        let newDots = new Array(count).fill().map((item, i) => {
          let dot = document.createElement("button");
          dot.setAttribute("type", "button");
          let num = i + 1 + this.dots.length;
          dot.className = "flickity-page-dot";
          dot.textContent = `View slide ${num}`;
          return dot;
        });
        this.holder.append(...newDots);
        this.dots = this.dots.concat(newDots);
      };
      PageDots.prototype.removeDots = function(count) {
        let removeDots = this.dots.splice(this.dots.length - count, count);
        removeDots.forEach((dot) => dot.remove());
      };
      PageDots.prototype.updateSelected = function(index) {
        if (this.selectedDot) {
          this.selectedDot.classList.remove("is-selected");
          this.selectedDot.removeAttribute("aria-current");
        }
        if (!this.dots.length)
          return;
        this.selectedDot = this.dots[index];
        this.selectedDot.classList.add("is-selected");
        this.selectedDot.setAttribute("aria-current", "step");
      };
      Flickity2.PageDots = PageDots;
      Object.assign(Flickity2.defaults, {
        pageDots: true
      });
      Flickity2.create.pageDots = function() {
        if (!this.options.pageDots)
          return;
        this.pageDots = new PageDots();
        this.handlePageDotsClick = this.onPageDotsClick.bind(this);
        this.on("activate", this.activatePageDots);
        this.on("select", this.updateSelectedPageDots);
        this.on("cellChange", this.updatePageDots);
        this.on("resize", this.updatePageDots);
        this.on("deactivate", this.deactivatePageDots);
      };
      let proto = Flickity2.prototype;
      proto.activatePageDots = function() {
        this.pageDots.setDots(this.slides.length);
        this.focusableElems.push(...this.pageDots.dots);
        this.pageDots.holder.addEventListener("click", this.handlePageDotsClick);
        this.element.append(this.pageDots.holder);
      };
      proto.onPageDotsClick = function(event) {
        let index = this.pageDots.dots.indexOf(event.target);
        if (index === -1)
          return;
        this.uiChange();
        this.select(index);
      };
      proto.updateSelectedPageDots = function() {
        this.pageDots.updateSelected(this.selectedIndex);
      };
      proto.updatePageDots = function() {
        this.pageDots.dots.forEach((dot) => {
          utils2.removeFrom(this.focusableElems, dot);
        });
        this.pageDots.setDots(this.slides.length);
        this.focusableElems.push(...this.pageDots.dots);
      };
      proto.deactivatePageDots = function() {
        this.pageDots.holder.remove();
        this.pageDots.holder.removeEventListener("click", this.handlePageDotsClick);
      };
      Flickity2.PageDots = PageDots;
      return Flickity2;
    });
  })(pageDots);
  return pageDots.exports;
}
var player = { exports: {} };
var hasRequiredPlayer;
function requirePlayer() {
  if (hasRequiredPlayer)
    return player.exports;
  hasRequiredPlayer = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(requireCore());
      } else {
        factory(window2.Flickity);
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(Flickity2) {
      function Player(autoPlay, onTick) {
        this.autoPlay = autoPlay;
        this.onTick = onTick;
        this.state = "stopped";
        this.onVisibilityChange = this.visibilityChange.bind(this);
        this.onVisibilityPlay = this.visibilityPlay.bind(this);
      }
      Player.prototype.play = function() {
        if (this.state === "playing")
          return;
        let isPageHidden = document.hidden;
        if (isPageHidden) {
          document.addEventListener("visibilitychange", this.onVisibilityPlay);
          return;
        }
        this.state = "playing";
        document.addEventListener("visibilitychange", this.onVisibilityChange);
        this.tick();
      };
      Player.prototype.tick = function() {
        if (this.state !== "playing")
          return;
        let time = typeof this.autoPlay == "number" ? this.autoPlay : 3e3;
        this.clear();
        this.timeout = setTimeout(() => {
          this.onTick();
          this.tick();
        }, time);
      };
      Player.prototype.stop = function() {
        this.state = "stopped";
        this.clear();
        document.removeEventListener("visibilitychange", this.onVisibilityChange);
      };
      Player.prototype.clear = function() {
        clearTimeout(this.timeout);
      };
      Player.prototype.pause = function() {
        if (this.state === "playing") {
          this.state = "paused";
          this.clear();
        }
      };
      Player.prototype.unpause = function() {
        if (this.state === "paused")
          this.play();
      };
      Player.prototype.visibilityChange = function() {
        let isPageHidden = document.hidden;
        this[isPageHidden ? "pause" : "unpause"]();
      };
      Player.prototype.visibilityPlay = function() {
        this.play();
        document.removeEventListener("visibilitychange", this.onVisibilityPlay);
      };
      Object.assign(Flickity2.defaults, {
        pauseAutoPlayOnHover: true
      });
      Flickity2.create.player = function() {
        this.player = new Player(this.options.autoPlay, () => {
          this.next(true);
        });
        this.on("activate", this.activatePlayer);
        this.on("uiChange", this.stopPlayer);
        this.on("pointerDown", this.stopPlayer);
        this.on("deactivate", this.deactivatePlayer);
      };
      let proto = Flickity2.prototype;
      proto.activatePlayer = function() {
        if (!this.options.autoPlay)
          return;
        this.player.play();
        this.element.addEventListener("mouseenter", this);
      };
      proto.playPlayer = function() {
        this.player.play();
      };
      proto.stopPlayer = function() {
        this.player.stop();
      };
      proto.pausePlayer = function() {
        this.player.pause();
      };
      proto.unpausePlayer = function() {
        this.player.unpause();
      };
      proto.deactivatePlayer = function() {
        this.player.stop();
        this.element.removeEventListener("mouseenter", this);
      };
      proto.onmouseenter = function() {
        if (!this.options.pauseAutoPlayOnHover)
          return;
        this.player.pause();
        this.element.addEventListener("mouseleave", this);
      };
      proto.onmouseleave = function() {
        this.player.unpause();
        this.element.removeEventListener("mouseleave", this);
      };
      Flickity2.Player = Player;
      return Flickity2;
    });
  })(player);
  return player.exports;
}
var addRemoveCell = { exports: {} };
var hasRequiredAddRemoveCell;
function requireAddRemoveCell() {
  if (hasRequiredAddRemoveCell)
    return addRemoveCell.exports;
  hasRequiredAddRemoveCell = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          requireCore(),
          requireUtils()
        );
      } else {
        factory(
          window2.Flickity,
          window2.fizzyUIUtils
        );
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(Flickity2, utils2) {
      function getCellsFragment(cells) {
        let fragment = document.createDocumentFragment();
        cells.forEach((cell2) => fragment.appendChild(cell2.element));
        return fragment;
      }
      let proto = Flickity2.prototype;
      proto.insert = function(elems, index) {
        let cells = this._makeCells(elems);
        if (!cells || !cells.length)
          return;
        let len = this.cells.length;
        index = index === void 0 ? len : index;
        let fragment = getCellsFragment(cells);
        let isAppend = index === len;
        if (isAppend) {
          this.slider.appendChild(fragment);
        } else {
          let insertCellElement = this.cells[index].element;
          this.slider.insertBefore(fragment, insertCellElement);
        }
        if (index === 0) {
          this.cells = cells.concat(this.cells);
        } else if (isAppend) {
          this.cells = this.cells.concat(cells);
        } else {
          let endCells = this.cells.splice(index, len - index);
          this.cells = this.cells.concat(cells).concat(endCells);
        }
        this._sizeCells(cells);
        this.cellChange(index);
        this.positionSliderAtSelected();
      };
      proto.append = function(elems) {
        this.insert(elems, this.cells.length);
      };
      proto.prepend = function(elems) {
        this.insert(elems, 0);
      };
      proto.remove = function(elems) {
        let cells = this.getCells(elems);
        if (!cells || !cells.length)
          return;
        let minCellIndex = this.cells.length - 1;
        cells.forEach((cell2) => {
          cell2.remove();
          let index = this.cells.indexOf(cell2);
          minCellIndex = Math.min(index, minCellIndex);
          utils2.removeFrom(this.cells, cell2);
        });
        this.cellChange(minCellIndex);
        this.positionSliderAtSelected();
      };
      proto.cellSizeChange = function(elem) {
        let cell2 = this.getCell(elem);
        if (!cell2)
          return;
        cell2.getSize();
        let index = this.cells.indexOf(cell2);
        this.cellChange(index);
      };
      proto.cellChange = function(changedCellIndex) {
        let prevSelectedElem = this.selectedElement;
        this._positionCells(changedCellIndex);
        this._updateWrapShiftCells();
        this.setGallerySize();
        let cell2 = this.getCell(prevSelectedElem);
        if (cell2)
          this.selectedIndex = this.getCellSlideIndex(cell2);
        this.selectedIndex = Math.min(this.slides.length - 1, this.selectedIndex);
        this.emitEvent("cellChange", [changedCellIndex]);
        this.select(this.selectedIndex);
      };
      return Flickity2;
    });
  })(addRemoveCell);
  return addRemoveCell.exports;
}
var lazyload = { exports: {} };
var hasRequiredLazyload;
function requireLazyload() {
  if (hasRequiredLazyload)
    return lazyload.exports;
  hasRequiredLazyload = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          requireCore(),
          requireUtils()
        );
      } else {
        factory(
          window2.Flickity,
          window2.fizzyUIUtils
        );
      }
    })(typeof window != "undefined" ? window : commonjsGlobal, function factory(Flickity2, utils2) {
      const lazyAttr = "data-flickity-lazyload";
      const lazySrcAttr = `${lazyAttr}-src`;
      const lazySrcsetAttr = `${lazyAttr}-srcset`;
      const imgSelector = `img[${lazyAttr}], img[${lazySrcAttr}], img[${lazySrcsetAttr}], source[${lazySrcsetAttr}]`;
      Flickity2.create.lazyLoad = function() {
        this.on("select", this.lazyLoad);
        this.handleLazyLoadComplete = this.onLazyLoadComplete.bind(this);
      };
      let proto = Flickity2.prototype;
      proto.lazyLoad = function() {
        let { lazyLoad } = this.options;
        if (!lazyLoad)
          return;
        let adjCount = typeof lazyLoad == "number" ? lazyLoad : 0;
        this.getAdjacentCellElements(adjCount).map(getCellLazyImages).flat().forEach((img) => new LazyLoader(img, this.handleLazyLoadComplete));
      };
      function getCellLazyImages(cellElem) {
        if (cellElem.matches("img")) {
          let cellAttr = cellElem.getAttribute(lazyAttr);
          let cellSrcAttr = cellElem.getAttribute(lazySrcAttr);
          let cellSrcsetAttr = cellElem.getAttribute(lazySrcsetAttr);
          if (cellAttr || cellSrcAttr || cellSrcsetAttr) {
            return cellElem;
          }
        }
        return [...cellElem.querySelectorAll(imgSelector)];
      }
      proto.onLazyLoadComplete = function(img, event) {
        let cell2 = this.getParentCell(img);
        let cellElem = cell2 && cell2.element;
        this.cellSizeChange(cellElem);
        this.dispatchEvent("lazyLoad", event, cellElem);
      };
      function LazyLoader(img, onComplete) {
        this.img = img;
        this.onComplete = onComplete;
        this.load();
      }
      LazyLoader.prototype.handleEvent = utils2.handleEvent;
      LazyLoader.prototype.load = function() {
        this.img.addEventListener("load", this);
        this.img.addEventListener("error", this);
        let src = this.img.getAttribute(lazyAttr) || this.img.getAttribute(lazySrcAttr);
        let srcset = this.img.getAttribute(lazySrcsetAttr);
        this.img.src = src;
        if (srcset)
          this.img.setAttribute("srcset", srcset);
        this.img.removeAttribute(lazyAttr);
        this.img.removeAttribute(lazySrcAttr);
        this.img.removeAttribute(lazySrcsetAttr);
      };
      LazyLoader.prototype.onload = function(event) {
        this.complete(event, "flickity-lazyloaded");
      };
      LazyLoader.prototype.onerror = function(event) {
        this.complete(event, "flickity-lazyerror");
      };
      LazyLoader.prototype.complete = function(event, className) {
        this.img.removeEventListener("load", this);
        this.img.removeEventListener("error", this);
        let mediaElem = this.img.parentNode.matches("picture") ? this.img.parentNode : this.img;
        mediaElem.classList.add(className);
        this.onComplete(this.img, event);
      };
      Flickity2.LazyLoader = LazyLoader;
      return Flickity2;
    });
  })(lazyload);
  return lazyload.exports;
}
var imagesloaded$1 = { exports: {} };
var imagesloaded = { exports: {} };
/*!
 * imagesLoaded v5.0.0
 * JavaScript is all like "You images are done yet or what?"
 * MIT License
 */
var hasRequiredImagesloaded$1;
function requireImagesloaded$1() {
  if (hasRequiredImagesloaded$1)
    return imagesloaded.exports;
  hasRequiredImagesloaded$1 = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(window2, requireEvEmitter());
      } else {
        window2.imagesLoaded = factory(window2, window2.EvEmitter);
      }
    })(
      typeof window !== "undefined" ? window : commonjsGlobal,
      function factory(window2, EvEmitter) {
        let $ = window2.jQuery;
        let console2 = window2.console;
        function makeArray(obj) {
          if (Array.isArray(obj))
            return obj;
          let isArrayLike = typeof obj == "object" && typeof obj.length == "number";
          if (isArrayLike)
            return [...obj];
          return [obj];
        }
        function ImagesLoaded(elem, options, onAlways) {
          if (!(this instanceof ImagesLoaded)) {
            return new ImagesLoaded(elem, options, onAlways);
          }
          let queryElem = elem;
          if (typeof elem == "string") {
            queryElem = document.querySelectorAll(elem);
          }
          if (!queryElem) {
            console2.error(`Bad element for imagesLoaded ${queryElem || elem}`);
            return;
          }
          this.elements = makeArray(queryElem);
          this.options = {};
          if (typeof options == "function") {
            onAlways = options;
          } else {
            Object.assign(this.options, options);
          }
          if (onAlways)
            this.on("always", onAlways);
          this.getImages();
          if ($)
            this.jqDeferred = new $.Deferred();
          setTimeout(this.check.bind(this));
        }
        ImagesLoaded.prototype = Object.create(EvEmitter.prototype);
        ImagesLoaded.prototype.getImages = function() {
          this.images = [];
          this.elements.forEach(this.addElementImages, this);
        };
        const elementNodeTypes = [1, 9, 11];
        ImagesLoaded.prototype.addElementImages = function(elem) {
          if (elem.nodeName === "IMG") {
            this.addImage(elem);
          }
          if (this.options.background === true) {
            this.addElementBackgroundImages(elem);
          }
          let { nodeType } = elem;
          if (!nodeType || !elementNodeTypes.includes(nodeType))
            return;
          let childImgs = elem.querySelectorAll("img");
          for (let img of childImgs) {
            this.addImage(img);
          }
          if (typeof this.options.background == "string") {
            let children = elem.querySelectorAll(this.options.background);
            for (let child of children) {
              this.addElementBackgroundImages(child);
            }
          }
        };
        const reURL = /url\((['"])?(.*?)\1\)/gi;
        ImagesLoaded.prototype.addElementBackgroundImages = function(elem) {
          let style = getComputedStyle(elem);
          if (!style)
            return;
          let matches = reURL.exec(style.backgroundImage);
          while (matches !== null) {
            let url = matches && matches[2];
            if (url) {
              this.addBackground(url, elem);
            }
            matches = reURL.exec(style.backgroundImage);
          }
        };
        ImagesLoaded.prototype.addImage = function(img) {
          let loadingImage = new LoadingImage(img);
          this.images.push(loadingImage);
        };
        ImagesLoaded.prototype.addBackground = function(url, elem) {
          let background = new Background(url, elem);
          this.images.push(background);
        };
        ImagesLoaded.prototype.check = function() {
          this.progressedCount = 0;
          this.hasAnyBroken = false;
          if (!this.images.length) {
            this.complete();
            return;
          }
          let onProgress = (image, elem, message) => {
            setTimeout(() => {
              this.progress(image, elem, message);
            });
          };
          this.images.forEach(function(loadingImage) {
            loadingImage.once("progress", onProgress);
            loadingImage.check();
          });
        };
        ImagesLoaded.prototype.progress = function(image, elem, message) {
          this.progressedCount++;
          this.hasAnyBroken = this.hasAnyBroken || !image.isLoaded;
          this.emitEvent("progress", [this, image, elem]);
          if (this.jqDeferred && this.jqDeferred.notify) {
            this.jqDeferred.notify(this, image);
          }
          if (this.progressedCount === this.images.length) {
            this.complete();
          }
          if (this.options.debug && console2) {
            console2.log(`progress: ${message}`, image, elem);
          }
        };
        ImagesLoaded.prototype.complete = function() {
          let eventName = this.hasAnyBroken ? "fail" : "done";
          this.isComplete = true;
          this.emitEvent(eventName, [this]);
          this.emitEvent("always", [this]);
          if (this.jqDeferred) {
            let jqMethod = this.hasAnyBroken ? "reject" : "resolve";
            this.jqDeferred[jqMethod](this);
          }
        };
        function LoadingImage(img) {
          this.img = img;
        }
        LoadingImage.prototype = Object.create(EvEmitter.prototype);
        LoadingImage.prototype.check = function() {
          let isComplete = this.getIsImageComplete();
          if (isComplete) {
            this.confirm(this.img.naturalWidth !== 0, "naturalWidth");
            return;
          }
          this.proxyImage = new Image();
          if (this.img.crossOrigin) {
            this.proxyImage.crossOrigin = this.img.crossOrigin;
          }
          this.proxyImage.addEventListener("load", this);
          this.proxyImage.addEventListener("error", this);
          this.img.addEventListener("load", this);
          this.img.addEventListener("error", this);
          this.proxyImage.src = this.img.currentSrc || this.img.src;
        };
        LoadingImage.prototype.getIsImageComplete = function() {
          return this.img.complete && this.img.naturalWidth;
        };
        LoadingImage.prototype.confirm = function(isLoaded, message) {
          this.isLoaded = isLoaded;
          let { parentNode } = this.img;
          let elem = parentNode.nodeName === "PICTURE" ? parentNode : this.img;
          this.emitEvent("progress", [this, elem, message]);
        };
        LoadingImage.prototype.handleEvent = function(event) {
          let method = "on" + event.type;
          if (this[method]) {
            this[method](event);
          }
        };
        LoadingImage.prototype.onload = function() {
          this.confirm(true, "onload");
          this.unbindEvents();
        };
        LoadingImage.prototype.onerror = function() {
          this.confirm(false, "onerror");
          this.unbindEvents();
        };
        LoadingImage.prototype.unbindEvents = function() {
          this.proxyImage.removeEventListener("load", this);
          this.proxyImage.removeEventListener("error", this);
          this.img.removeEventListener("load", this);
          this.img.removeEventListener("error", this);
        };
        function Background(url, element) {
          this.url = url;
          this.element = element;
          this.img = new Image();
        }
        Background.prototype = Object.create(LoadingImage.prototype);
        Background.prototype.check = function() {
          this.img.addEventListener("load", this);
          this.img.addEventListener("error", this);
          this.img.src = this.url;
          let isComplete = this.getIsImageComplete();
          if (isComplete) {
            this.confirm(this.img.naturalWidth !== 0, "naturalWidth");
            this.unbindEvents();
          }
        };
        Background.prototype.unbindEvents = function() {
          this.img.removeEventListener("load", this);
          this.img.removeEventListener("error", this);
        };
        Background.prototype.confirm = function(isLoaded, message) {
          this.isLoaded = isLoaded;
          this.emitEvent("progress", [this, this.element, message]);
        };
        ImagesLoaded.makeJQueryPlugin = function(jQuery) {
          jQuery = jQuery || window2.jQuery;
          if (!jQuery)
            return;
          $ = jQuery;
          $.fn.imagesLoaded = function(options, onAlways) {
            let instance = new ImagesLoaded(this, options, onAlways);
            return instance.jqDeferred.promise($(this));
          };
        };
        ImagesLoaded.makeJQueryPlugin();
        return ImagesLoaded;
      }
    );
  })(imagesloaded);
  return imagesloaded.exports;
}
var hasRequiredImagesloaded;
function requireImagesloaded() {
  if (hasRequiredImagesloaded)
    return imagesloaded$1.exports;
  hasRequiredImagesloaded = 1;
  (function(module) {
    (function(window2, factory) {
      if (module.exports) {
        module.exports = factory(
          requireCore(),
          requireImagesloaded$1()
        );
      } else {
        factory(
          window2.Flickity,
          window2.imagesLoaded
        );
      }
    })(
      typeof window != "undefined" ? window : commonjsGlobal,
      function factory(Flickity2, imagesLoaded) {
        Flickity2.create.imagesLoaded = function() {
          this.on("activate", this.imagesLoaded);
        };
        Flickity2.prototype.imagesLoaded = function() {
          if (!this.options.imagesLoaded)
            return;
          let onImagesLoadedProgress = (instance, image) => {
            let cell2 = this.getParentCell(image.img);
            this.cellSizeChange(cell2 && cell2.element);
            if (!this.options.freeScroll)
              this.positionSliderAtSelected();
          };
          imagesLoaded(this.slider).on("progress", onImagesLoadedProgress);
        };
        return Flickity2;
      }
    );
  })(imagesloaded$1);
  return imagesloaded$1.exports;
}
/*!
 * Flickity v3.0.0
 * Touch, responsive, flickable carousels
 *
 * Licensed GPLv3 for open source use
 * or Flickity Commercial License for commercial use
 *
 * https://flickity.metafizzy.co
 * Copyright 2015-2022 Metafizzy
 */
(function(module) {
  if (module.exports) {
    const Flickity2 = requireCore();
    requireDrag();
    requirePrevNextButton();
    requirePageDots();
    requirePlayer();
    requireAddRemoveCell();
    requireLazyload();
    requireImagesloaded();
    module.exports = Flickity2;
  }
})(js);
var jsExports = js.exports;
const Flickity = /* @__PURE__ */ getDefaultExportFromCjs(jsExports);
const _hoisted_1$9 = { class: "p-instalearn__slider" };
const _hoisted_2$9 = ["src"];
const _sfc_main$a = {
  __name: "InstalearnSlider",
  props: ["post"],
  emits: ["sliderended", "sliderloaded"],
  setup(__props, { emit: emits }) {
    const props = __props;
    const videos = ref([]);
    const videosEnded = ref(false);
    const carrouselEnded = ref(false);
    const pushVideo = () => videos.value.push(0);
    const videoEnded = (i) => {
      videos.value[i] = 1;
      if (videos.value.length > 0 && videos.value.every((video) => video === 1)) {
        videosEnded.value = true;
      }
    };
    watchEffect(() => {
      if (videosEnded.value && carrouselEnded.value) {
        emits("sliderended");
      }
    });
    onMounted(() => {
      let elem = document.querySelector(".main-carousel");
      let flkty = new Flickity(elem, {
        cellAlign: "left",
        contain: true,
        draggable: false
      });
      flkty.on("select", () => {
        if (flkty.selectedIndex === flkty.cells.length - 1 && flkty.selectedElement.classList.contains("is-selected")) {
          carrouselEnded.value = true;
        }
      });
      emits("sliderloaded", flkty.cells.length);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        createBaseVNode("div", {
          class: "main-carousel c-video",
          style: normalizeStyle(
            "padding-bottom: calc(1/(" + (__props.post.m_ratio === void 0 ? "1" : __props.post.m_ratio) + ")*100%);"
          )
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(props.post.c_media, (media, i) => {
            return openBlock(), createElementBlock("div", {
              class: "carousel-cell",
              key: i
            }, [
              media.m_type === "video" ? (openBlock(), createBlock(AppLearningVideo, {
                key: 0,
                video: media.m_video,
                onVideoended: ($event) => videoEnded(i),
                onVideoloaded: pushVideo
              }, null, 8, ["video", "onVideoended"])) : (openBlock(), createElementBlock("img", {
                key: 1,
                src: media.m_src,
                alt: ""
              }, null, 8, _hoisted_2$9))
            ]);
          }), 128))
        ], 4)
      ]);
    };
  }
};
const AppLearningImg_vue_vue_type_style_index_0_scoped_316f7cfc_lang = "";
const _hoisted_1$8 = {
  key: 0,
  class: "app-learning__lens-container"
};
const _hoisted_2$8 = /* @__PURE__ */ createStaticVNode('<svg class="app-learning__lens" fill="#000000" width="99px" height="99px" viewBox="-1.92 -1.92 35.84 35.84" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#000000" data-v-316f7cfc><g id="SVGRepo_bgCarrier" stroke-width="0" data-v-316f7cfc></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#fcfcfc" stroke-width="3.3920000000000003" data-v-316f7cfc><title data-v-316f7cfc>lens</title><path d="M0 13.024q0-2.624 1.024-5.056t2.784-4.16 4.16-2.752 5.056-1.056q2.656 0 5.056 1.056t4.16 2.752 2.784 4.16 1.024 5.056q0 3.616-1.984 6.816l7.072 7.040q0.864 0.896 0.864 2.144t-0.864 2.112-2.144 0.864-2.112-0.864l-7.040-7.040q-3.2 1.952-6.816 1.952-2.656 0-5.056-1.024t-4.16-2.784-2.784-4.128-1.024-5.088zM4 13.024q0 2.464 1.216 4.544t3.296 3.264 4.512 1.216q1.824 0 3.488-0.704t2.88-1.92 1.92-2.88 0.736-3.52-0.736-3.52-1.92-2.848-2.88-1.92-3.488-0.736q-2.432 0-4.512 1.216t-3.296 3.296-1.216 4.512z" data-v-316f7cfc></path></g><g id="SVGRepo_iconCarrier" data-v-316f7cfc><title data-v-316f7cfc>lens</title><path d="M0 13.024q0-2.624 1.024-5.056t2.784-4.16 4.16-2.752 5.056-1.056q2.656 0 5.056 1.056t4.16 2.752 2.784 4.16 1.024 5.056q0 3.616-1.984 6.816l7.072 7.040q0.864 0.896 0.864 2.144t-0.864 2.112-2.144 0.864-2.112-0.864l-7.040-7.040q-3.2 1.952-6.816 1.952-2.656 0-5.056-1.024t-4.16-2.784-2.784-4.128-1.024-5.088zM4 13.024q0 2.464 1.216 4.544t3.296 3.264 4.512 1.216q1.824 0 3.488-0.704t2.88-1.92 1.92-2.88 0.736-3.52-0.736-3.52-1.92-2.848-2.88-1.92-3.488-0.736q-2.432 0-4.512 1.216t-3.296 3.296-1.216 4.512z" data-v-316f7cfc></path></g></svg>', 1);
const _hoisted_3$8 = [
  _hoisted_2$8
];
const _hoisted_4$8 = ["src"];
const _sfc_main$9 = {
  __name: "AppLearningImg",
  props: ["src", "fullscreen"],
  setup(__props) {
    const props = __props;
    const contentStore = useContentStore();
    function showModal() {
      if (props.fullscreen) {
        let modal = {
          src: props.src
        };
        contentStore.setModal(modal);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["app-learning-img-container", props.fullscreen && "app-learning-clickable"]),
        onClick: showModal
      }, [
        props.fullscreen ? (openBlock(), createElementBlock("div", _hoisted_1$8, _hoisted_3$8)) : createCommentVNode("", true),
        createBaseVNode("img", {
          class: "app-learning-img",
          src: props.src
        }, null, 8, _hoisted_4$8)
      ], 2);
    };
  }
};
const AppLearningImg = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-316f7cfc"]]);
const _hoisted_1$7 = { class: "l-main" };
const _hoisted_2$7 = { class: "l-main__container" };
const _hoisted_3$7 = { class: "l-main__body" };
const _hoisted_4$7 = { class: "l-main__content" };
const _hoisted_5$7 = { class: "l-main__page" };
const _hoisted_6$6 = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$3,
  class: "logo-app"
}, null, -1);
const _hoisted_7$6 = { class: "l-main__pageInner l-main__pageInner--centered" };
const _hoisted_8$6 = { class: "p-instalearn__header" };
const _hoisted_9$6 = { class: "p-instalearn__header__avatar" };
const _hoisted_10$5 = ["src"];
const _hoisted_11$5 = { class: "p-instalearn__header__user" };
const _hoisted_12$5 = { class: "p-instalearn__header__username" };
const _hoisted_13$5 = {
  key: 0,
  class: "p-instalearn__media"
};
const _hoisted_14$4 = /* @__PURE__ */ createBaseVNode("div", { class: "p-instalearn__actions" }, null, -1);
const _hoisted_15$4 = { class: "p-instalearn__likes" };
const _hoisted_16$4 = { class: "p-instalearn__likes__avatar" };
const _hoisted_17$4 = ["src"];
const _hoisted_18$4 = { class: "p-instalearn__likes__count" };
const _hoisted_19$4 = { class: "p-instalearn__comments" };
const _hoisted_20$4 = { class: "p-instalearn__comments__block" };
const _hoisted_21$4 = { class: "p-instalearn__comments__username" };
const _hoisted_22$3 = ["innerHTML"];
const _hoisted_23$3 = { class: "p-instalearn__comments__username" };
const _hoisted_24$3 = ["innerHTML"];
const _hoisted_25$3 = { class: "p-instalearn__date" };
const _hoisted_26$3 = { class: "p-instalearn__date__time" };
const _hoisted_27$3 = {
  key: 2,
  class: "p-instalearn__reply"
};
const _hoisted_28$3 = /* @__PURE__ */ createBaseVNode("div", { class: "p-instalearn__reply__icon" }, [
  /* @__PURE__ */ createBaseVNode("svg", {
    color: "#262626",
    fill: "#262626",
    height: "24",
    role: "img",
    viewBox: "0 0 24 24",
    width: "24"
  }, [
    /* @__PURE__ */ createBaseVNode("path", { d: "M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z" })
  ])
], -1);
const _hoisted_29$3 = ["placeholder"];
const _hoisted_30$3 = { class: "p-instalearn__reply__button" };
const _hoisted_31$2 = { type: "button" };
const _sfc_main$8 = {
  __name: "InstalearnApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    const elements = ref([]);
    const pushElement = () => elements.value.push(0);
    const elementEnded = (i) => {
      elements.value[i] = 1;
      if (elements.value.length > 0 && elements.value.every((element) => element === 1) && contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 1) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    };
    const imageLoaded = (i) => {
      pushElement();
      elementEnded(i);
    };
    onMounted(() => document.body.classList.add("t-instalearn"));
    onUnmounted(() => document.body.classList.remove("t-instalearn"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createBaseVNode("div", _hoisted_2$7, [
          createBaseVNode("div", _hoisted_3$7, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$7, [
              createBaseVNode("div", _hoisted_5$7, [
                _hoisted_6$6,
                createBaseVNode("div", _hoisted_7$6, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content), (post, i) => {
                    return openBlock(), createElementBlock("div", {
                      class: "p-instalearn",
                      key: i
                    }, [
                      createBaseVNode("div", _hoisted_8$6, [
                        createBaseVNode("div", _hoisted_9$6, [
                          createBaseVNode("img", {
                            src: post.c_user.u_avatar_src
                          }, null, 8, _hoisted_10$5)
                        ]),
                        createBaseVNode("div", _hoisted_11$5, [
                          createBaseVNode("span", _hoisted_12$5, toDisplayString(post.c_user.u_username), 1)
                        ])
                      ]),
                      post.c_media.length === 1 ? (openBlock(), createElementBlock("div", _hoisted_13$5, [
                        createBaseVNode("div", {
                          class: "p-instalearn__media__image c-video",
                          style: normalizeStyle(
                            "padding-bottom: calc(1/(" + (post.m_ratio === void 0 ? "1" : post.m_ratio) + ")*100%);"
                          )
                        }, [
                          post.c_media[0].m_type === "video" ? (openBlock(), createBlock(AppLearningVideo, {
                            key: 0,
                            video: post.c_media[0].m_video,
                            onVideoloaded: pushElement,
                            onVideoended: ($event) => elementEnded(i)
                          }, null, 8, ["video", "onVideoended"])) : (openBlock(), createBlock(AppLearningImg, {
                            key: 1,
                            src: post.c_media[0].m_src,
                            fullscreen: post.c_media[0].c_fullscreen,
                            onVnodeMounted: ($event) => imageLoaded(i)
                          }, null, 8, ["src", "fullscreen", "onVnodeMounted"]))
                        ], 4)
                      ])) : (openBlock(), createBlock(_sfc_main$a, {
                        key: 1,
                        post,
                        onSliderloaded: pushElement,
                        onSliderended: ($event) => elementEnded(i)
                      }, null, 8, ["post", "onSliderended"])),
                      _hoisted_14$4,
                      createBaseVNode("div", _hoisted_15$4, [
                        createBaseVNode("div", _hoisted_16$4, [
                          createBaseVNode("img", {
                            src: post.c_liked_by_src
                          }, null, 8, _hoisted_17$4)
                        ]),
                        createBaseVNode("div", _hoisted_18$4, [
                          createBaseVNode("span", null, [
                            createTextVNode(toDisplayString(unref(contentStore).messages.liked_by) + " ", 1),
                            createBaseVNode("strong", null, toDisplayString(post.c_liked_by), 1),
                            createTextVNode(" " + toDisplayString(unref(contentStore).messages.and) + " ", 1),
                            createBaseVNode("strong", null, toDisplayString(post.c_likes_count) + " " + toDisplayString(unref(contentStore).messages.others), 1)
                          ])
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_19$4, [
                        createBaseVNode("div", _hoisted_20$4, [
                          createBaseVNode("span", _hoisted_21$4, toDisplayString(post.c_user.u_username) + " ", 1),
                          createBaseVNode("span", {
                            class: "p-instalearn__comments__comment",
                            innerHTML: post.c_desc
                          }, null, 8, _hoisted_22$3)
                        ]),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(post.c_comments, (comment, i2) => {
                          return openBlock(), createElementBlock("div", {
                            class: "p-instalearn__comments__block",
                            key: i2
                          }, [
                            createBaseVNode("span", _hoisted_23$3, toDisplayString(comment.cm_user.u_username) + " ", 1),
                            createBaseVNode("span", {
                              class: "p-instalearn__comments__comment",
                              innerHTML: comment.cm_content
                            }, null, 8, _hoisted_24$3)
                          ]);
                        }), 128))
                      ]),
                      createBaseVNode("div", _hoisted_25$3, [
                        createBaseVNode("span", _hoisted_26$3, toDisplayString(post.c_time_published), 1)
                      ]),
                      post.c_add_comment ? (openBlock(), createElementBlock("div", _hoisted_27$3, [
                        _hoisted_28$3,
                        createBaseVNode("input", {
                          type: "text",
                          class: "p-instalearn__reply__input",
                          placeholder: unref(contentStore).messages.add_comment
                        }, null, 8, _hoisted_29$3),
                        createBaseVNode("div", _hoisted_30$3, [
                          createBaseVNode("button", _hoisted_31$2, toDisplayString(unref(contentStore).messages.post), 1)
                        ])
                      ])) : createCommentVNode("", true)
                    ]);
                  }), 128))
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0$2 = "prj/icons/youlearn-long.svg";
const _hoisted_1$6 = { class: "l-main" };
const _hoisted_2$6 = { class: "l-main__container" };
const _hoisted_3$6 = { class: "l-main__body" };
const _hoisted_4$6 = { class: "l-main__content" };
const _hoisted_5$6 = { class: "l-main__page" };
const _hoisted_6$5 = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$2,
  class: "logo-app"
}, null, -1);
const _hoisted_7$5 = { class: "l-main__pageInner" };
const _hoisted_8$5 = { class: "p-learntube" };
const _hoisted_9$5 = { class: "p-learntube__video c-video c-video--16/9" };
const _hoisted_10$4 = /* @__PURE__ */ createBaseVNode("div", { class: "p-learntube__icons" }, null, -1);
const _hoisted_11$4 = { class: "p-learntube__content" };
const _hoisted_12$4 = { class: "p-learntube__title" };
const _hoisted_13$4 = { class: "p-learntube__status" };
const _hoisted_14$3 = { class: "p-learntube__author" };
const _hoisted_15$3 = ["src"];
const _hoisted_16$3 = { class: "p-learntube__author__info" };
const _hoisted_17$3 = { class: "p-learntube__author__name" };
const _hoisted_18$3 = { class: "p-learntube__author__subs" };
const _hoisted_19$3 = { class: "p-learntube__stats" };
const _hoisted_20$3 = {
  key: 0,
  class: "p-learntube__description"
};
const _hoisted_21$3 = ["innerHTML"];
const _hoisted_22$2 = { class: "p-learntube__comments" };
const _hoisted_23$2 = { class: "p-learntube__comments__avatar" };
const _hoisted_24$2 = ["src"];
const _hoisted_25$2 = { class: "p-learntube__comments__content" };
const _hoisted_26$2 = { class: "p-learntube__comments__author" };
const _hoisted_27$2 = ["innerHTML"];
const _hoisted_28$2 = {
  key: 0,
  class: "p-learntube__comments__input"
};
const _hoisted_29$2 = ["placeholder"];
const _hoisted_30$2 = {
  type: "submit",
  class: "c-button c-button--outline"
};
const _sfc_main$7 = {
  __name: "LearntubeApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const content = computed(() => {
      const ret = contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content;
      return ret;
    });
    function videoEnded() {
      if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 1) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    }
    onMounted(() => {
      document.body.classList.add("t-learntube");
      if (configStore.config.free_navigation === true) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    });
    onUnmounted(() => document.body.classList.remove("t-learntube"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createBaseVNode("div", _hoisted_2$6, [
          createBaseVNode("div", _hoisted_3$6, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$6, [
              createBaseVNode("div", _hoisted_5$6, [
                _hoisted_6$5,
                createBaseVNode("div", _hoisted_7$5, [
                  createBaseVNode("div", _hoisted_8$5, [
                    createBaseVNode("div", _hoisted_9$5, [
                      createVNode(AppLearningVideo, {
                        video: unref(content)[0].c_video,
                        onVideoended: _cache[0] || (_cache[0] = ($event) => videoEnded())
                      }, null, 8, ["video"])
                    ]),
                    _hoisted_10$4,
                    createBaseVNode("div", _hoisted_11$4, [
                      createBaseVNode("div", _hoisted_12$4, [
                        createBaseVNode("p", null, toDisplayString(unref(content)[0].c_title), 1)
                      ]),
                      createBaseVNode("div", _hoisted_13$4, [
                        createBaseVNode("div", _hoisted_14$3, [
                          createBaseVNode("img", {
                            class: "p-learntube__author__avatar",
                            src: unref(content)[0].c_user.u_avatar_src
                          }, null, 8, _hoisted_15$3),
                          createBaseVNode("div", _hoisted_16$3, [
                            createBaseVNode("span", _hoisted_17$3, toDisplayString(unref(content)[0].c_user.u_name), 1),
                            createBaseVNode("span", _hoisted_18$3, toDisplayString(unref(content)[0].c_user.u_subscribers_count || "178 K suscriptores"), 1)
                          ])
                        ]),
                        createBaseVNode("div", _hoisted_19$3, [
                          createBaseVNode("span", null, toDisplayString(unref(content)[0].c_views_count || "143.025") + " " + toDisplayString(unref(contentStore).messages.views), 1),
                          createTextVNode(" · "),
                          createBaseVNode("span", null, toDisplayString(unref(content)[0].c_date || "5 abr 2022"), 1)
                        ])
                      ])
                    ]),
                    unref(content)[0].c_desc ? (openBlock(), createElementBlock("div", _hoisted_20$3, [
                      createBaseVNode("p", {
                        innerHTML: unref(content)[0].c_desc
                      }, null, 8, _hoisted_21$3)
                    ])) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_22$2, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content)[0].c_comments, (comment, i) => {
                        return openBlock(), createElementBlock("div", {
                          key: i,
                          class: "p-learntube__comments__comment"
                        }, [
                          createBaseVNode("span", _hoisted_23$2, [
                            createBaseVNode("img", {
                              src: comment.cm_user.u_avatar_src
                            }, null, 8, _hoisted_24$2)
                          ]),
                          createBaseVNode("div", _hoisted_25$2, [
                            createBaseVNode("h3", _hoisted_26$2, [
                              createTextVNode(toDisplayString(comment.cm_user.u_name) + " ", 1),
                              createBaseVNode("time", null, toDisplayString(comment.cm_days), 1)
                            ]),
                            createBaseVNode("p", {
                              class: "p-learntube__comments__text",
                              innerHTML: comment.cm_content
                            }, null, 8, _hoisted_27$2)
                          ])
                        ]);
                      }), 128)),
                      unref(content)[0].c_add_comment ? (openBlock(), createElementBlock("div", _hoisted_28$2, [
                        createBaseVNode("input", {
                          type: "text",
                          name: "comment",
                          placeholder: unref(contentStore).messages.add_comment
                        }, null, 8, _hoisted_29$2),
                        createBaseVNode("button", _hoisted_30$2, toDisplayString(unref(contentStore).messages.post), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ])
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$5 = { class: "l-main" };
const _hoisted_2$5 = { class: "l-main__container" };
const _hoisted_3$5 = { class: "l-main__body" };
const _hoisted_4$5 = { class: "l-main__content" };
const _hoisted_5$5 = /* @__PURE__ */ createStaticVNode('<div class="l-main__page l-main__page--gapless"><div class="l-main__pageInner"><div class="p-learndle"><div class="p-learndle__viewer"><div><button id="prev">Previous</button><button id="next">Next</button><span>Page: <span id="page_num"></span> / <span id="page_count"></span></span></div><canvas id="pdf_renderer"></canvas></div></div></div></div>', 1);
const _sfc_main$6 = {
  __name: "LearndleApp",
  setup(__props) {
    onMounted(() => document.body.classList.add("t-learndle"));
    onUnmounted(() => document.body.classList.remove("t-learndle"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createBaseVNode("div", _hoisted_2$5, [
          createBaseVNode("div", _hoisted_3$5, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$5, [
              _hoisted_5$5,
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0$1 = "prj/icons/Learntest-Long.svg";
const _imports_1$2 = "prj/icons/duolearn/tutor_duolearn/pj_default.png";
const _hoisted_1$4 = { class: "l-main" };
const _hoisted_2$4 = { class: "l-main__container" };
const _hoisted_3$4 = { class: "l-main__body" };
const _hoisted_4$4 = { class: "l-main__content" };
const _hoisted_5$4 = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$1,
  class: "logo-app"
}, null, -1);
const _hoisted_6$4 = { class: "l-main__page" };
const _hoisted_7$4 = { class: "p-duolearn-start" };
const _hoisted_8$4 = ["innerHTML"];
const _hoisted_9$4 = /* @__PURE__ */ createBaseVNode("img", {
  class: "p-duolearn-start__img",
  src: _imports_1$2,
  alt: ""
}, null, -1);
const _sfc_main$5 = {
  __name: "DuolearnAppStart",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    onMounted(() => document.body.classList.add("t-duolearn--start"));
    onUnmounted(() => document.body.classList.remove("t-duolearn--start"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createBaseVNode("div", _hoisted_2$4, [
          createBaseVNode("div", _hoisted_3$4, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$4, [
              _hoisted_5$4,
              createBaseVNode("div", _hoisted_6$4, [
                createBaseVNode("div", _hoisted_7$4, [
                  createBaseVNode("div", {
                    class: "p-duolearn__bubble",
                    innerHTML: unref(content)[0].c_text
                  }, null, 8, _hoisted_8$4),
                  _hoisted_9$4
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_1$1 = "/assets/images/icon-answer-done.svg";
const _imports_2$1 = "/assets/images/icon-answer-error.svg";
const DuolearnApp_vue_vue_type_style_index_0_scoped_6ad6dd7a_lang = "";
const _withScopeId$1 = (n) => (pushScopeId("data-v-6ad6dd7a"), n = n(), popScopeId(), n);
const _hoisted_1$3 = { class: "l-main" };
const _hoisted_2$3 = { class: "l-main__container" };
const _hoisted_3$3 = { class: "l-main__body" };
const _hoisted_4$3 = { class: "l-main__content" };
const _hoisted_5$3 = { class: "l-main__page" };
const _hoisted_6$3 = /* @__PURE__ */ _withScopeId$1(() => /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$1,
  class: "logo-app"
}, null, -1));
const _hoisted_7$3 = { class: "l-main__pageInner" };
const _hoisted_8$3 = { class: "p-duolearn" };
const _hoisted_9$3 = { class: "p-duolearn__num" };
const _hoisted_10$3 = ["innerHTML"];
const _hoisted_11$3 = ["innerHTML"];
const _hoisted_12$3 = {
  key: 0,
  class: "p-duolearn__list"
};
const _hoisted_13$3 = ["type", "id", "onClick", "onUpdate:modelValue", "disabled"];
const _hoisted_14$2 = ["for"];
const _hoisted_15$2 = { class: "p-duolearn__option__label" };
const _hoisted_16$2 = { class: "p-duolearn__option__label__number" };
const _hoisted_17$2 = ["innerHTML"];
const _hoisted_18$2 = {
  key: 1,
  class: "p-duolearn__inline"
};
const _hoisted_19$2 = ["type", "id"];
const _hoisted_20$2 = ["for"];
const _hoisted_21$2 = { class: "p-duolearn__option__image" };
const _hoisted_22$1 = ["src"];
const _hoisted_23$1 = { class: "p-duolearn__option__label" };
const _hoisted_24$1 = { class: "p-duolearn__option__label__question" };
const _hoisted_25$1 = { class: "p-duolearn__option__label__number" };
const _hoisted_26$1 = { class: "p-duolearn__actions" };
const _hoisted_27$1 = {
  key: 0,
  class: "p-duolearn__answer p-duolearn__answer--correct"
};
const _hoisted_28$1 = /* @__PURE__ */ _withScopeId$1(() => /* @__PURE__ */ createBaseVNode("div", { class: "p-duolearn__answer__icon" }, [
  /* @__PURE__ */ createBaseVNode("div", { class: "p-duolearn__answer__icon__shape" }, [
    /* @__PURE__ */ createBaseVNode("img", {
      src: _imports_1$1,
      alt: ""
    })
  ])
], -1));
const _hoisted_29$1 = { class: "p-duolearn__answer__content" };
const _hoisted_30$1 = ["innerHTML"];
const _hoisted_31$1 = ["innerHTML"];
const _hoisted_32$1 = {
  key: 1,
  class: "p-duolearn__answer p-duolearn__answer--incorrect"
};
const _hoisted_33$1 = /* @__PURE__ */ _withScopeId$1(() => /* @__PURE__ */ createBaseVNode("div", { class: "p-duolearn__answer__icon" }, [
  /* @__PURE__ */ createBaseVNode("div", { class: "p-duolearn__answer__icon__shape" }, [
    /* @__PURE__ */ createBaseVNode("img", {
      src: _imports_2$1,
      alt: ""
    })
  ])
], -1));
const _hoisted_34$1 = { class: "p-duolearn__answer__content" };
const _hoisted_35$1 = ["innerHTML"];
const _hoisted_36$1 = ["innerHTML"];
const _sfc_main$4 = {
  __name: "DuolearnApp",
  setup(__props) {
    const route = useRoute();
    const router2 = useRouter();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    const isCorrect = ref(null);
    const options = ref([]);
    const form = ref(null);
    const numberOfQuestions = computed(() => {
      return contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities.filter((activity) => activity.activity_type === "DUOLEARN").length;
    });
    const currentQuestion = computed(() => {
      return contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities.filter((activity) => activity.activity_type === "DUOLEARN").findIndex((activity) => activity.id == route.params.activityId) + 1;
    });
    const onClickCheck = () => {
      if (isFormValid()) {
        let ret = true;
        let answer = [];
        for (let optionIndex in content.value[0].c_options) {
          if (options.value[optionIndex]) {
            answer.push(parseInt(optionIndex));
          }
          ret = ret && options.value[optionIndex] === content.value[0].c_options[optionIndex].o_correct;
        }
        if (answer.length === 1) {
          answer = answer[0];
          content.value[0].c_options[answer].o_checked = true;
        } else {
          content.value[0].c_options.forEach((option, index) => {
            option.o_checked = options.value[index];
          });
        }
        if (contentStatusStore.contentStatus[route.params.moduleId][route.params.sectionId][route.params.activityId] === 1) {
          contentStatusStore.updateContentStatus(
            route.params.moduleId,
            route.params.sectionId,
            route.params.activityId,
            2
          );
        }
        content.value[0].c_id = `${route.params.moduleId}.${route.params.sectionId}.${route.params.activityId}`;
        contentStatusStore.addUserAnswer(route.params.moduleId, content.value[0], answer, ret);
        isCorrect.value = ret;
        nextTick(() => {
          scrollToFeedback();
        });
      }
    };
    const onOptionClick = (optionIndex) => {
      if (content.value[0].c_options_type === "SINGLE_OPTION") {
        options.value = options.value.map(() => false);
        options.value[optionIndex] = true;
      }
    };
    const isFormValid = () => {
      const inputs = form.value.querySelectorAll("input");
      const isValid = Array.from(inputs).some((input) => input.checked);
      return isValid;
    };
    const initializeDuolearn = () => {
      if (configStore.config.free_navigation === true) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
      if (contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].activity_type === "DUOLEARN") {
        isCorrect.value = null;
        options.value = [];
        options.value = content.value[0].c_options.map(() => false);
        if (contentStatusStore.testUserAnswers[route.params.moduleId] && contentStatusStore.testUserAnswers[route.params.moduleId][`${route.params.moduleId}.${route.params.sectionId}.${route.params.activityId}`]) {
          isCorrect.value = Boolean(
            // contentStatusStore.testUserAnswers[route.params.moduleId][`${route.params.moduleId}.${route.params.activityId}`].result
            // Para reducir el espacio de almacenamiento en el suspendData la variable result se almacena como r
            contentStatusStore.testUserAnswers[route.params.moduleId][`${route.params.moduleId}.${route.params.sectionId}.${route.params.activityId}`].r
          );
          let answer = contentStatusStore.testUserAnswers[route.params.moduleId][`${route.params.moduleId}.${route.params.sectionId}.${route.params.activityId}`].a;
          options.value = content.value[0].c_options.map((o, i) => {
            if (isNaN(answer)) {
              return answer.includes(i);
            } else {
              return answer === i;
            }
          });
        }
      }
    };
    const scrollToFeedback = () => {
      const element = document.querySelector(".p-duolearn__answer");
      if (element)
        element.scrollIntoView();
    };
    const routerContinue = () => {
      var _a, _b, _c;
      if ((_b = (_a = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _a.sections[route.params.sectionId]) == null ? void 0 : _b.activities[parseInt(route.params.activityId) + 1]) {
        return "/" + route.params.lan + "/" + route.params.moduleId + "/" + route.params.sectionId + "/" + (parseInt(route.params.activityId) + 1);
      } else {
        if ((_c = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _c.sections[parseInt(route.params.sectionId) + 1]) {
          return "/" + route.params.lan + "/" + route.params.moduleId + "/" + (parseInt(route.params.sectionId) + 1) + "/0";
        } else if (contentStore == null ? void 0 : contentStore.modules[parseInt(route.params.moduleId) + 1]) {
          return "/" + route.params.lan + "/" + (parseInt(route.params.moduleId) + 1) + "/0/0";
        } else {
          return null;
        }
      }
    };
    watch(
      () => router2.currentRoute.value,
      () => initializeDuolearn(),
      { immediate: true }
    );
    onMounted(() => document.body.classList.add("t-duolearn"));
    onUnmounted(() => document.body.classList.remove("t-duolearn"));
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("div", _hoisted_2$3, [
          createBaseVNode("div", _hoisted_3$3, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$3, [
              createBaseVNode("div", _hoisted_5$3, [
                _hoisted_6$3,
                createBaseVNode("div", _hoisted_7$3, [
                  createBaseVNode("div", _hoisted_8$3, [
                    createBaseVNode("form", {
                      class: "p-duolearn__form",
                      ref_key: "form",
                      ref: form
                    }, [
                      createBaseVNode("div", _hoisted_9$3, toDisplayString(unref(contentStore).messages.question) + " " + toDisplayString(unref(currentQuestion)) + " " + toDisplayString(unref(contentStore).messages.of) + " " + toDisplayString(unref(numberOfQuestions)), 1),
                      createBaseVNode("label", {
                        class: "p-duolearn__label",
                        for: "",
                        innerHTML: unref(content)[0].c_title
                      }, null, 8, _hoisted_10$3),
                      createBaseVNode("div", {
                        class: "p-duolearn__instructions",
                        innerHTML: unref(content)[0].c_instructions
                      }, null, 8, _hoisted_11$3),
                      unref(content)[0].c_type === "TEST_TYPE" ? (openBlock(), createElementBlock("div", _hoisted_12$3, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content)[0].c_options, (option, optionIndex) => {
                          return openBlock(), createElementBlock("div", {
                            class: "p-duolearn__option",
                            key: optionIndex
                          }, [
                            withDirectives(createBaseVNode("input", {
                              class: "p-duolearn__option__input",
                              type: unref(content)[0].c_options_type === "MULTIPLE_OPTION" ? "checkbox" : "radio",
                              id: unref(route).params.activityId + "-option-" + optionIndex,
                              name: "option-radio",
                              value: true,
                              onClick: ($event) => onOptionClick(optionIndex),
                              "onUpdate:modelValue": ($event) => options.value[optionIndex] = $event,
                              disabled: isCorrect.value != null
                            }, null, 8, _hoisted_13$3), [
                              [vModelDynamic, options.value[optionIndex]]
                            ]),
                            createBaseVNode("label", {
                              class: "p-duolearn__option__block",
                              for: unref(route).params.activityId + "-option-" + optionIndex
                            }, [
                              createBaseVNode("div", _hoisted_15$2, [
                                createBaseVNode("span", _hoisted_16$2, toDisplayString(optionIndex + 1), 1),
                                createBaseVNode("span", {
                                  class: "p-duolearn__option__label__question",
                                  innerHTML: option.o_title
                                }, null, 8, _hoisted_17$2)
                              ])
                            ], 8, _hoisted_14$2)
                          ]);
                        }), 128))
                      ])) : unref(content)[0].c_type === "IMG_TEST_TYPE" ? (openBlock(), createElementBlock("div", _hoisted_18$2, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(content)[0].c_options, (option, optionIndex) => {
                          return openBlock(), createElementBlock("div", {
                            class: "p-duolearn__option",
                            key: optionIndex
                          }, [
                            createBaseVNode("input", {
                              class: "p-duolearn__option__input",
                              type: unref(content)[0].c_options_type === "MULTIPLE_OPTION" ? "checkbox" : "radio",
                              id: "option-" + optionIndex,
                              name: "option-radio"
                            }, null, 8, _hoisted_19$2),
                            createBaseVNode("label", {
                              class: "p-duolearn__option__block",
                              for: "option-" + optionIndex
                            }, [
                              createBaseVNode("div", _hoisted_21$2, [
                                createBaseVNode("img", {
                                  src: option.o_img_src,
                                  alt: ""
                                }, null, 8, _hoisted_22$1)
                              ]),
                              createBaseVNode("div", _hoisted_23$1, [
                                createBaseVNode("span", _hoisted_24$1, toDisplayString(option.o_title), 1),
                                createBaseVNode("span", _hoisted_25$1, toDisplayString(optionIndex + 1), 1)
                              ])
                            ], 8, _hoisted_20$2)
                          ]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ], 512),
                    createBaseVNode("div", _hoisted_26$1, [
                      isCorrect.value === null ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        onClick: _cache[0] || (_cache[0] = ($event) => onClickCheck(_ctx.i)),
                        type: "button",
                        class: "c-button c-button--duolearn"
                      }, toDisplayString(unref(contentStore).messages.check), 1)) : (openBlock(), createBlock(_component_router_link, {
                        key: 1,
                        to: routerContinue(),
                        type: "button",
                        class: "c-button c-button--duolearn"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(contentStore).messages.next), 1)
                        ]),
                        _: 1
                      }, 8, ["to"]))
                    ]),
                    isCorrect.value === true ? (openBlock(), createElementBlock("div", _hoisted_27$1, [
                      _hoisted_28$1,
                      createBaseVNode("div", _hoisted_29$1, [
                        createBaseVNode("div", {
                          class: "p-duolearn__answer__title",
                          innerHTML: unref(contentStore).messages.duolearn_feedback_ok
                        }, null, 8, _hoisted_30$1),
                        createBaseVNode("div", {
                          class: "p-duolearn__answer__solution",
                          innerHTML: unref(content)[0].c_feedback_ok
                        }, null, 8, _hoisted_31$1)
                      ])
                    ])) : createCommentVNode("", true),
                    isCorrect.value === false ? (openBlock(), createElementBlock("div", _hoisted_32$1, [
                      _hoisted_33$1,
                      createBaseVNode("div", _hoisted_34$1, [
                        createBaseVNode("div", {
                          class: "p-duolearn__answer__title",
                          innerHTML: unref(contentStore).messages.duolearn_feedback_ko
                        }, null, 8, _hoisted_35$1),
                        createBaseVNode("div", {
                          class: "p-duolearn__answer__solution",
                          innerHTML: unref(content)[0].c_feedback_ko
                        }, null, 8, _hoisted_36$1)
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const DuolearnApp = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-6ad6dd7a"]]);
const _imports_1 = "/prj/icons/duolearn/tutor_duolearn/pj_acierto.png";
const _imports_2 = "/prj/icons/duolearn/tutor_duolearn/pj_error.png";
const _hoisted_1$2 = { class: "l-main" };
const _hoisted_2$2 = { class: "l-main__container" };
const _hoisted_3$2 = { class: "l-main__body" };
const _hoisted_4$2 = { class: "l-main__content" };
const _hoisted_5$2 = /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0$1,
  class: "logo-app"
}, null, -1);
const _hoisted_6$2 = { class: "l-main__page" };
const _hoisted_7$2 = { class: "l-main__pageInner" };
const _hoisted_8$2 = {
  key: 0,
  class: "p-duolearn"
};
const _hoisted_9$2 = { class: "p-duolearn__content" };
const _hoisted_10$2 = /* @__PURE__ */ createBaseVNode("img", {
  class: "p-duolearn__img",
  src: _imports_1,
  alt: ""
}, null, -1);
const _hoisted_11$2 = { class: "p-duolearn__message" };
const _hoisted_12$2 = ["innerHTML"];
const _hoisted_13$2 = { class: "p-duolearn__stats" };
const _hoisted_14$1 = { class: "p-duolearn__stats__card p-duolearn__stats__card--answers" };
const _hoisted_15$1 = { class: "p-duolearn__card__header" };
const _hoisted_16$1 = { class: "p-duolearn__card__body" };
const _hoisted_17$1 = { class: "p-duolearn__stats__card p-duolearn__stats__card--ok" };
const _hoisted_18$1 = { class: "p-duolearn__card__header" };
const _hoisted_19$1 = { class: "p-duolearn__card__body" };
const _hoisted_20$1 = { class: "p-duolearn__actions p-duolearn__actions--results" };
const _hoisted_21$1 = {
  key: 1,
  class: "p-duolearn"
};
const _hoisted_22 = { class: "p-duolearn__content" };
const _hoisted_23 = /* @__PURE__ */ createBaseVNode("img", {
  class: "p-duolearn__img",
  src: _imports_2,
  alt: ""
}, null, -1);
const _hoisted_24 = { class: "p-duolearn__message" };
const _hoisted_25 = ["innerHTML"];
const _hoisted_26 = { class: "p-duolearn__attempts__text" };
const _hoisted_27 = { class: "p-duolearn__attempts__text--red" };
const _hoisted_28 = { class: "p-duolearn__stats" };
const _hoisted_29 = { class: "p-duolearn__stats__card p-duolearn__stats__card--answers" };
const _hoisted_30 = { class: "p-duolearn__card__header" };
const _hoisted_31 = { class: "p-duolearn__card__body" };
const _hoisted_32 = { class: "p-duolearn__stats__card p-duolearn__stats__card--ko" };
const _hoisted_33 = { class: "p-duolearn__card__header" };
const _hoisted_34 = { class: "p-duolearn__card__body" };
const _hoisted_35 = { class: "p-duolearn__actions p-duolearn__actions--results" };
const _hoisted_36 = {
  key: 2,
  class: "p-duolearn"
};
const _hoisted_37 = { class: "p-duolearn__content" };
const _hoisted_38 = /* @__PURE__ */ createBaseVNode("img", {
  class: "p-duolearn__img",
  src: _imports_2,
  alt: ""
}, null, -1);
const _hoisted_39 = { class: "p-duolearn__message" };
const _hoisted_40 = ["innerHTML"];
const _hoisted_41 = { class: "p-duolearn__stats" };
const _hoisted_42 = { class: "p-duolearn__stats__card p-duolearn__stats__card--answers" };
const _hoisted_43 = { class: "p-duolearn__card__header" };
const _hoisted_44 = { class: "p-duolearn__card__body" };
const _hoisted_45 = { class: "p-duolearn__stats__card p-duolearn__stats__card--ko" };
const _hoisted_46 = { class: "p-duolearn__card__header" };
const _hoisted_47 = { class: "p-duolearn__card__body" };
const _hoisted_48 = { class: "p-duolearn__actions p-duolearn__actions--results" };
const _hoisted_49 = {
  key: 3,
  class: "p-duolearn"
};
const _hoisted_50 = { class: "p-duolearn__content" };
const _hoisted_51 = /* @__PURE__ */ createBaseVNode("img", {
  class: "p-duolearn__img",
  src: _imports_2,
  alt: ""
}, null, -1);
const _hoisted_52 = { class: "p-duolearn__message" };
const _hoisted_53 = ["innerHTML"];
const _hoisted_54 = { class: "p-duolearn__attempts__text" };
const _hoisted_55 = { class: "p-duolearn__stats" };
const _hoisted_56 = { class: "p-duolearn__stats__card p-duolearn__stats__card--answers" };
const _hoisted_57 = { class: "p-duolearn__card__header" };
const _hoisted_58 = { class: "p-duolearn__card__body" };
const _hoisted_59 = { class: "p-duolearn__stats__card p-duolearn__stats__card--ko" };
const _hoisted_60 = { class: "p-duolearn__card__header" };
const _hoisted_61 = { class: "p-duolearn__card__body" };
const _hoisted_62 = { class: "p-duolearn__actions p-duolearn__actions--results" };
const _sfc_main$3 = {
  __name: "DuolearnAppResult",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    const totalAnswers = computed(
      () => Object.values(contentStatusStore.testUserAnswers[route.params.moduleId]).length
    );
    const correctAnswers = computed(
      () => Object.values(contentStatusStore.testUserAnswers[route.params.moduleId]).filter(
        (answer) => answer.r === 1
      ).length
    );
    const percentage = computed(() => Math.round(correctAnswers.value / totalAnswers.value * 100));
    const testPassed = computed(() => {
      return percentage.value >= content.value[0].c_min_percentage;
    });
    const attempts = computed(() => content.value[0].c_attempts - 1);
    const checkAnswersTo = computed(() => {
      let activityId;
      for (let activity of contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities) {
        if (activity.activity_type === "DUOLEARN") {
          activityId = activity.id;
          break;
        }
      }
      return activityId;
    });
    function tryAgain() {
      contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content[0].c_attempts--;
      contentStatusStore.addTestUserResults(route.params.moduleId, percentage.value);
      contentStatusStore.setTestUserAnswers([]);
      for (let activity of contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities) {
        if (activity.activity_type === "DUOLEARN") {
          contentStatusStore.updateContentStatus(
            route.params.moduleId,
            route.params.sectionId,
            activity.id,
            0
          );
        }
      }
    }
    onMounted(() => {
      document.body.classList.add("t-duolearn--result");
      if (configStore.config.free_navigation === true || testPassed.value === true || attempts.value === 0) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
    });
    onUnmounted(() => document.body.classList.remove("t-duolearn--result"));
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$2, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$2, [
              _hoisted_5$2,
              createBaseVNode("div", _hoisted_6$2, [
                createBaseVNode("div", _hoisted_7$2, [
                  unref(testPassed) ? (openBlock(), createElementBlock("div", _hoisted_8$2, [
                    createBaseVNode("div", _hoisted_9$2, [
                      _hoisted_10$2,
                      createBaseVNode("div", _hoisted_11$2, [
                        createBaseVNode("p", {
                          class: "p-duolearn__text",
                          innerHTML: unref(content)[0].c_feedback_ok
                        }, null, 8, _hoisted_12$2),
                        createBaseVNode("div", _hoisted_13$2, [
                          createBaseVNode("div", _hoisted_14$1, [
                            createBaseVNode("div", _hoisted_15$1, toDisplayString(unref(contentStore).messages.answers_correct.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_16$1, toDisplayString(unref(correctAnswers)) + " " + toDisplayString(unref(contentStore).messages.of) + " " + toDisplayString(unref(totalAnswers)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_17$1, [
                            createBaseVNode("div", _hoisted_18$1, toDisplayString(unref(contentStore).messages.score.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_19$1, toDisplayString(unref(percentage)) + "%", 1)
                          ])
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_20$1, [
                      createVNode(_component_router_link, {
                        class: "c-button .c-button--outline c-button--results",
                        to: "./" + unref(checkAnswersTo)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(contentStore).messages.check_answers), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ])
                  ])) : unref(attempts) > 0 ? (openBlock(), createElementBlock("div", _hoisted_21$1, [
                    createBaseVNode("div", _hoisted_22, [
                      _hoisted_23,
                      createBaseVNode("div", _hoisted_24, [
                        createBaseVNode("p", {
                          class: "p-duolearn__text",
                          innerHTML: unref(content)[0].c_feedback_ko
                        }, null, 8, _hoisted_25),
                        createBaseVNode("p", _hoisted_26, [
                          createTextVNode(toDisplayString(unref(attempts) > 1 ? unref(contentStore).messages.you_have_p : unref(contentStore).messages.you_have_s) + " ", 1),
                          createBaseVNode("span", _hoisted_27, toDisplayString(unref(attempts)) + " " + toDisplayString(unref(attempts) > 1 ? unref(contentStore).messages.attempts : unref(contentStore).messages.attempt), 1)
                        ]),
                        createBaseVNode("div", _hoisted_28, [
                          createBaseVNode("div", _hoisted_29, [
                            createBaseVNode("div", _hoisted_30, toDisplayString(unref(contentStore).messages.answers_correct.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_31, toDisplayString(unref(correctAnswers)) + " " + toDisplayString(unref(contentStore).messages.of) + " " + toDisplayString(unref(totalAnswers)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_32, [
                            createBaseVNode("div", _hoisted_33, toDisplayString(unref(contentStore).messages.score.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_34, toDisplayString(unref(percentage)) + "%", 1)
                          ])
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_35, [
                      createVNode(_component_router_link, {
                        class: "c-button .c-button--outline c-button--results",
                        onClick: _cache[0] || (_cache[0] = ($event) => tryAgain()),
                        to: "./" + unref(checkAnswersTo)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(contentStore).messages.try_again), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ])
                  ])) : unref(attempts) < 0 ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createBaseVNode("div", _hoisted_37, [
                      _hoisted_38,
                      createBaseVNode("div", _hoisted_39, [
                        createBaseVNode("p", {
                          class: "p-duolearn__text",
                          innerHTML: unref(content)[0].c_feedback_ko
                        }, null, 8, _hoisted_40),
                        createBaseVNode("div", _hoisted_41, [
                          createBaseVNode("div", _hoisted_42, [
                            createBaseVNode("div", _hoisted_43, toDisplayString(unref(contentStore).messages.answers_correct.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_44, toDisplayString(unref(correctAnswers)) + " " + toDisplayString(unref(contentStore).messages.of) + " " + toDisplayString(unref(totalAnswers)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_45, [
                            createBaseVNode("div", _hoisted_46, toDisplayString(unref(contentStore).messages.score.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_47, toDisplayString(unref(percentage)) + "%", 1)
                          ])
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_48, [
                      createVNode(_component_router_link, {
                        class: "c-button .c-button--outline c-button--results",
                        onClick: _cache[1] || (_cache[1] = ($event) => tryAgain()),
                        to: "./" + unref(checkAnswersTo)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(contentStore).messages.try_again), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ])
                  ])) : (openBlock(), createElementBlock("div", _hoisted_49, [
                    createBaseVNode("div", _hoisted_50, [
                      _hoisted_51,
                      createBaseVNode("div", _hoisted_52, [
                        createBaseVNode("p", {
                          class: "p-duolearn__text",
                          innerHTML: unref(content)[0].c_feedback_ko
                        }, null, 8, _hoisted_53),
                        createBaseVNode("p", _hoisted_54, toDisplayString(unref(contentStore).messages.no_attempts_left), 1),
                        createBaseVNode("div", _hoisted_55, [
                          createBaseVNode("div", _hoisted_56, [
                            createBaseVNode("div", _hoisted_57, toDisplayString(unref(contentStore).messages.answers_correct.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_58, toDisplayString(unref(correctAnswers)) + " " + toDisplayString(unref(contentStore).messages.of) + " " + toDisplayString(unref(totalAnswers)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_59, [
                            createBaseVNode("div", _hoisted_60, toDisplayString(unref(contentStore).messages.score.toUpperCase()), 1),
                            createBaseVNode("div", _hoisted_61, toDisplayString(unref(percentage)) + "%", 1)
                          ])
                        ])
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_62, [
                      createVNode(_component_router_link, {
                        class: "c-button .c-button--outline c-button--results",
                        to: "./" + unref(checkAnswersTo)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(contentStore).messages.check_answers), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ])
                  ]))
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _imports_0 = "prj/icons/everlearn-long.svg";
const EverlearnApp_vue_vue_type_style_index_0_scoped_2102d0f4_lang = "";
const EverlearnApp_vue_vue_type_style_index_1_lang = "";
const _withScopeId = (n) => (pushScopeId("data-v-2102d0f4"), n = n(), popScopeId(), n);
const _hoisted_1$1 = { class: "l-main" };
const _hoisted_2$1 = { class: "l-main__container" };
const _hoisted_3$1 = { class: "l-main__body" };
const _hoisted_4$1 = { class: "l-main__content" };
const _hoisted_5$1 = { class: "l-main__page" };
const _hoisted_6$1 = /* @__PURE__ */ _withScopeId(() => /* @__PURE__ */ createBaseVNode("img", {
  src: _imports_0,
  class: "logo-app"
}, null, -1));
const _hoisted_7$1 = { class: "l-main__pageInner l-main__pageInner--centered" };
const _hoisted_8$1 = { class: "p-everlearn" };
const _hoisted_9$1 = { class: "p-learnin ps-p2" };
const _hoisted_10$1 = { class: "p-everlearn__header" };
const _hoisted_11$1 = {
  key: 0,
  class: "p-everlearn__header__title"
};
const _hoisted_12$1 = ["innerHTML"];
const _hoisted_13$1 = ["innerHTML"];
const _hoisted_14 = ["src", "alt"];
const _hoisted_15 = { class: "p-learnin ps-p2" };
const _hoisted_16 = ["innerHTML"];
const _hoisted_17 = ["onUpdate:modelValue"];
const _hoisted_18 = ["innerHTML"];
const _hoisted_19 = ["onUpdate:modelValue"];
const _hoisted_20 = { for: "check_answer" };
const _hoisted_21 = {
  key: 2,
  class: "p-everlearn__divider",
  style: { "margin-top": "1.5rem" }
};
const _sfc_main$2 = {
  __name: "EverlearnApp",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const configStore = useConfigStore();
    const activity = computed(() => {
      return contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId];
    });
    function saveData() {
      activity.value.questions.forEach((question) => {
        if (question.q_type === "TEXTAREA") {
          localStorage.setItem(question.DBID, encodeURIComponent(question.answer));
        } else if (question.q_type === "CHECKBOX") {
          localStorage.setItem(question.DBID, JSON.stringify(question.answer));
        }
      });
    }
    onMounted(() => {
      var _a;
      document.body.classList.add("t-everlearn");
      if (configStore.config.free_navigation === true) {
        contentStatusStore.updateContentStatus(
          route.params.moduleId,
          route.params.sectionId,
          route.params.activityId,
          2
        );
      }
      (_a = activity.value) == null ? void 0 : _a.questions.forEach((question, index) => {
        question.DBID = `EVERLEARN_M${route.params.moduleId}S${route.params.sectionId}A${route.params.activityId}Q${index}`;
        if (question.q_type === "TEXTAREA") {
          question.answer = decodeURIComponent(localStorage.getItem(question.DBID) || "");
        } else if (question.q_type === "CHECKBOX") {
          question.answer = JSON.parse(localStorage.getItem(question.DBID)) || [];
        }
      });
    });
    onUnmounted(() => document.body.classList.remove("t-everlearn"));
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("div", _hoisted_3$1, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4$1, [
              createBaseVNode("div", _hoisted_5$1, [
                _hoisted_6$1,
                createBaseVNode("div", _hoisted_7$1, [
                  createBaseVNode("div", _hoisted_8$1, [
                    createBaseVNode("div", _hoisted_9$1, [
                      createBaseVNode("div", _hoisted_10$1, [
                        unref(activity).title ? (openBlock(), createElementBlock("div", _hoisted_11$1, toDisplayString(unref(activity).title), 1)) : createCommentVNode("", true),
                        (openBlock(true), createElementBlock(Fragment, null, renderList((_a = unref(activity)) == null ? void 0 : _a.content, (element, i) => {
                          return openBlock(), createElementBlock(Fragment, { key: i }, [
                            element.c_type === "PARAGRAPH" ? (openBlock(), createElementBlock("p", {
                              key: 0,
                              class: normalizeClass(["p-everlearn__header__text", element.c_class]),
                              innerHTML: element.c_text
                            }, null, 10, _hoisted_12$1)) : element.c_type === "LIST" ? (openBlock(), createElementBlock("ul", {
                              key: 1,
                              class: normalizeClass(["p-everlearn__header__text", element.c_class])
                            }, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(element.c_items, (item, j) => {
                                return openBlock(), createElementBlock("li", {
                                  key: j,
                                  innerHTML: item,
                                  class: normalizeClass(element.c_items_class)
                                }, null, 10, _hoisted_13$1);
                              }), 128))
                            ], 2)) : element.c_type === "IMAGE" ? (openBlock(), createElementBlock("img", {
                              key: 2,
                              src: element.c_src,
                              alt: element.c_alt,
                              class: normalizeClass(element.c_class)
                            }, null, 10, _hoisted_14)) : createCommentVNode("", true)
                          ], 64);
                        }), 128))
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_15, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList((_b = unref(activity)) == null ? void 0 : _b.questions, (question, index) => {
                        var _a2;
                        return openBlock(), createElementBlock("div", {
                          class: "p-everlearn__block",
                          key: index
                        }, [
                          question.q_type === "TEXTAREA" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createBaseVNode("div", {
                              class: "p-everlearn__block__question",
                              innerHTML: question.q_text
                            }, null, 8, _hoisted_16),
                            withDirectives(createBaseVNode("textarea", {
                              class: "p-everlearn__block__answer",
                              name: "name",
                              rows: "8",
                              cols: "80",
                              "onUpdate:modelValue": ($event) => question.answer = $event,
                              onBlur: _cache[0] || (_cache[0] = ($event) => saveData())
                            }, null, 40, _hoisted_17), [
                              [vModelText, question.answer]
                            ])
                          ], 64)) : createCommentVNode("", true),
                          question.q_type === "CHECKBOX" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                            createBaseVNode("div", {
                              class: "p-everlearn__block__question",
                              innerHTML: question.q_text
                            }, null, 8, _hoisted_18),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(question.q_list, (item, index2) => {
                              return openBlock(), createElementBlock("div", {
                                key: index2,
                                class: "p-everlean__checkbox__container"
                              }, [
                                withDirectives(createBaseVNode("input", {
                                  onChange: _cache[1] || (_cache[1] = ($event) => saveData()),
                                  type: "checkbox",
                                  "onUpdate:modelValue": ($event) => question.answer[index2] = $event
                                }, null, 40, _hoisted_19), [
                                  [vModelCheckbox, question.answer[index2]]
                                ]),
                                createBaseVNode("label", _hoisted_20, toDisplayString(item), 1)
                              ]);
                            }), 128))
                          ], 64)) : createCommentVNode("", true),
                          index < ((_a2 = unref(activity)) == null ? void 0 : _a2.questions.length) - 1 ? (openBlock(), createElementBlock("div", _hoisted_21)) : createCommentVNode("", true)
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const EverlearnApp = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-2102d0f4"]]);
const _hoisted_1 = { class: "l-main" };
const _hoisted_2 = { class: "l-main__container" };
const _hoisted_3 = { class: "l-main__body" };
const _hoisted_4 = { class: "l-main__content" };
const _hoisted_5 = { class: "l-main__page" };
const _hoisted_6 = ["src"];
const _hoisted_7 = ["innerHTML"];
const _hoisted_8 = ["innerHTML"];
const _hoisted_9 = {
  key: 2,
  class: "p-generic-screen--card"
};
const _hoisted_10 = { class: "p-generic-screen__card" };
const _hoisted_11 = ["innerHTML"];
const _hoisted_12 = ["src"];
const _hoisted_13 = ["innerHTML"];
const _sfc_main$1 = {
  __name: "GenericScreen",
  setup(__props) {
    const route = useRoute();
    const contentStore = useContentStore();
    const activity = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId]
    );
    const content = computed(
      () => contentStore.modules[route.params.moduleId].sections[route.params.sectionId].activities[route.params.activityId].content
    );
    onMounted(() => document.body.classList.add("t-generic-screen"));
    onUnmounted(() => document.body.classList.remove("t-generic-screen"));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_sfc_main$h),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, [
                unref(activity).logo_app_src ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: unref(activity).logo_app_src,
                  class: "logo-app"
                }, null, 8, _hoisted_6)) : createCommentVNode("", true),
                unref(activity).screen_type === "FULLSCREEN" ? (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "p-generic-screen--full-screen",
                  style: normalizeStyle(`background-image:url(${unref(content)[0].c_background_image})`)
                }, [
                  createBaseVNode("span", {
                    class: "p-title",
                    innerHTML: unref(content)[0].c_title
                  }, null, 8, _hoisted_7),
                  createBaseVNode("span", {
                    class: "p-text",
                    innerHTML: unref(content)[0].c_text
                  }, null, 8, _hoisted_8)
                ], 4)) : createCommentVNode("", true),
                unref(activity).screen_type === "CARD" ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  createBaseVNode("div", _hoisted_10, [
                    createBaseVNode("div", {
                      class: "p-card__header",
                      innerHTML: unref(content)[0].c_title,
                      style: normalizeStyle(`background-color:${unref(content)[0].c_card_color}`)
                    }, null, 12, _hoisted_11),
                    createBaseVNode("div", {
                      class: "p-card__body",
                      style: normalizeStyle(`background-image:url(${unref(content)[0].c_card_background})`)
                    }, [
                      createBaseVNode("img", {
                        class: "p-card__body__img md:u-show",
                        src: unref(content)[0].c_card_img,
                        alt: ""
                      }, null, 8, _hoisted_12),
                      createBaseVNode("span", {
                        class: "p-card__body__text",
                        innerHTML: unref(content)[0].c_text
                      }, null, 8, _hoisted_13)
                    ], 4)
                  ])
                ])) : createCommentVNode("", true)
              ]),
              createVNode(_sfc_main$g)
            ])
          ])
        ])
      ]);
    };
  }
};
const _sfc_main = {
  __name: "AppLearningView",
  setup(__props) {
    const contentStore = useContentStore();
    const contentStatusStore = useContentStatusStore();
    const route = useRoute();
    const activityData = computed(() => {
      var _a, _b;
      const ret = (_b = (_a = contentStore == null ? void 0 : contentStore.modules[route.params.moduleId]) == null ? void 0 : _a.sections[route.params.sectionId]) == null ? void 0 : _b.activities[route.params.activityId];
      switch (ret == null ? void 0 : ret.activity_type) {
        default:
          break;
        case "MENU":
          break;
        case "LEARNTOK":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "LEARNIFY":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "LEARNIN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
        case "TWILEARN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
        case "INSTALEARN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "LEARNTUBE":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "LEARNDLE":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
        case "DUOLEARN_START":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
        case "DUOLEARN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "DUOLEARN_RESULT":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 1);
          break;
        case "EVERLEARN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
        case "GENERIC_SCREEN":
          initializeActivity(route.params.moduleId, route.params.sectionId, route.params.activityId, 2);
          break;
      }
      return ret;
    });
    function initializeActivity(module, section, activity, value) {
      if (contentStatusStore.contentStatus[module][section][activity] == 0) {
        contentStatusStore.updateContentStatus(module, section, activity, value);
      }
    }
    function initializeContentStatus() {
      if (contentStatusStore.contentStatus.length == 0) {
        contentStatusStore.setContentStatus(
          contentStore == null ? void 0 : contentStore.modules.map(
            (module) => module.sections.map(
              (section) => section.activities.map((activity) => activity.activity_type == "MENU" ? 4 : 0)
            )
          )
        );
      }
    }
    watch(contentStore, () => {
      initializeContentStatus();
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
      return openBlock(), createElementBlock(Fragment, null, [
        ((_a = unref(activityData)) == null ? void 0 : _a.activity_type) == "MENU" ? (openBlock(), createBlock(_sfc_main$i, { key: 0 })) : createCommentVNode("", true),
        ((_b = unref(activityData)) == null ? void 0 : _b.activity_type) == "LEARNTOK" ? (openBlock(), createBlock(_sfc_main$e, { key: 1 })) : createCommentVNode("", true),
        ((_c = unref(activityData)) == null ? void 0 : _c.activity_type) == "LEARNIFY" ? (openBlock(), createBlock(_sfc_main$d, { key: 2 })) : createCommentVNode("", true),
        ((_d = unref(activityData)) == null ? void 0 : _d.activity_type) == "LEARNIN" ? (openBlock(), createBlock(LearninApp, { key: 3 })) : createCommentVNode("", true),
        ((_e = unref(activityData)) == null ? void 0 : _e.activity_type) == "TWILEARN" ? (openBlock(), createBlock(_sfc_main$b, { key: 4 })) : createCommentVNode("", true),
        ((_f = unref(activityData)) == null ? void 0 : _f.activity_type) == "INSTALEARN" ? (openBlock(), createBlock(_sfc_main$8, { key: 5 })) : createCommentVNode("", true),
        ((_g = unref(activityData)) == null ? void 0 : _g.activity_type) == "LEARNTUBE" ? (openBlock(), createBlock(_sfc_main$7, { key: 6 })) : createCommentVNode("", true),
        ((_h = unref(activityData)) == null ? void 0 : _h.activity_type) == "LEARNDLE" ? (openBlock(), createBlock(_sfc_main$6, { key: 7 })) : createCommentVNode("", true),
        ((_i = unref(activityData)) == null ? void 0 : _i.activity_type) == "DUOLEARN_START" ? (openBlock(), createBlock(_sfc_main$5, { key: 8 })) : createCommentVNode("", true),
        ((_j = unref(activityData)) == null ? void 0 : _j.activity_type) == "DUOLEARN" ? (openBlock(), createBlock(DuolearnApp, { key: 9 })) : createCommentVNode("", true),
        ((_k = unref(activityData)) == null ? void 0 : _k.activity_type) == "DUOLEARN_RESULT" ? (openBlock(), createBlock(_sfc_main$3, { key: 10 })) : createCommentVNode("", true),
        ((_l = unref(activityData)) == null ? void 0 : _l.activity_type) == "EVERLEARN" ? (openBlock(), createBlock(EverlearnApp, { key: 11 })) : createCommentVNode("", true),
        ((_m = unref(activityData)) == null ? void 0 : _m.activity_type) == "GENERIC_SCREEN" ? (openBlock(), createBlock(_sfc_main$1, { key: 12 })) : createCommentVNode("", true)
      ], 64);
    };
  }
};
const router = createRouter({
  history: createWebHashHistory("/"),
  routes: [
    {
      path: "/:lan/:moduleId/:sectionId/:activityId",
      name: "home",
      component: _sfc_main
    }
  ]
});
router.afterEach((to, from) => {
  window.PS.setLessonLocation(to.path);
});
const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");
