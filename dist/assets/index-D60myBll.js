(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const s of i)
      if (s.type === "childList")
        for (const o of s.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const s = {};
    return (
      i.integrity && (s.integrity = i.integrity),
      i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const s = n(i);
    fetch(i.href, s);
  }
})();
function By(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Rd = { exports: {} },
  $s = {},
  _d = { exports: {} },
  _ = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var si = Symbol.for("react.element"),
  Uy = Symbol.for("react.portal"),
  Wy = Symbol.for("react.fragment"),
  $y = Symbol.for("react.strict_mode"),
  Hy = Symbol.for("react.profiler"),
  Ky = Symbol.for("react.provider"),
  Xy = Symbol.for("react.context"),
  Gy = Symbol.for("react.forward_ref"),
  Yy = Symbol.for("react.suspense"),
  by = Symbol.for("react.memo"),
  Qy = Symbol.for("react.lazy"),
  Yu = Symbol.iterator;
function Zy(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Yu && e[Yu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Id = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Fd = Object.assign,
  zd = {};
function tr(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = zd),
    (this.updater = n || Id));
}
tr.prototype.isReactComponent = {};
tr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
tr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Od() {}
Od.prototype = tr.prototype;
function Tl(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = zd),
    (this.updater = n || Id));
}
var Cl = (Tl.prototype = new Od());
Cl.constructor = Tl;
Fd(Cl, tr.prototype);
Cl.isPureReactComponent = !0;
var bu = Array.isArray,
  Bd = Object.prototype.hasOwnProperty,
  El = { current: null },
  Ud = { key: !0, ref: !0, __self: !0, __source: !0 };
function Wd(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      Bd.call(t, r) && !Ud.hasOwnProperty(r) && (i[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) i.children = n;
  else if (1 < a) {
    for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
    i.children = l;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
  return {
    $$typeof: si,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: El.current,
  };
}
function qy(e, t) {
  return {
    $$typeof: si,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Pl(e) {
  return typeof e == "object" && e !== null && e.$$typeof === si;
}
function Jy(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Qu = /\/+/g;
function ho(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Jy("" + e.key)
    : t.toString(36);
}
function $i(e, t, n, r, i) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (s) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case si:
          case Uy:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (i = i(o)),
      (e = r === "" ? "." + ho(o, 0) : r),
      bu(i)
        ? ((n = ""),
          e != null && (n = e.replace(Qu, "$&/") + "/"),
          $i(i, t, n, "", function (u) {
            return u;
          }))
        : i != null &&
          (Pl(i) &&
            (i = qy(
              i,
              n +
                (!i.key || (o && o.key === i.key)
                  ? ""
                  : ("" + i.key).replace(Qu, "$&/") + "/") +
                e,
            )),
          t.push(i)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), bu(e)))
    for (var a = 0; a < e.length; a++) {
      s = e[a];
      var l = r + ho(s, a);
      o += $i(s, t, n, l, i);
    }
  else if (((l = Zy(e)), typeof l == "function"))
    for (e = l.call(e), a = 0; !(s = e.next()).done; )
      ((s = s.value), (l = r + ho(s, a++)), (o += $i(s, t, n, l, i)));
  else if (s === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function vi(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    $i(e, r, "", "", function (s) {
      return t.call(n, s, i++);
    }),
    r
  );
}
function eg(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Te = { current: null },
  Hi = { transition: null },
  tg = {
    ReactCurrentDispatcher: Te,
    ReactCurrentBatchConfig: Hi,
    ReactCurrentOwner: El,
  };
function $d() {
  throw Error("act(...) is not supported in production builds of React.");
}
_.Children = {
  map: vi,
  forEach: function (e, t, n) {
    vi(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      vi(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      vi(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Pl(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
_.Component = tr;
_.Fragment = Wy;
_.Profiler = Hy;
_.PureComponent = Tl;
_.StrictMode = $y;
_.Suspense = Yy;
_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tg;
_.act = $d;
_.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Fd({}, e.props),
    i = e.key,
    s = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (o = El.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (l in t)
      Bd.call(t, l) &&
        !Ud.hasOwnProperty(l) &&
        (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l]);
  }
  var l = arguments.length - 2;
  if (l === 1) r.children = n;
  else if (1 < l) {
    a = Array(l);
    for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: si, type: e.type, key: i, ref: s, props: r, _owner: o };
};
_.createContext = function (e) {
  return (
    (e = {
      $$typeof: Xy,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Ky, _context: e }),
    (e.Consumer = e)
  );
};
_.createElement = Wd;
_.createFactory = function (e) {
  var t = Wd.bind(null, e);
  return ((t.type = e), t);
};
_.createRef = function () {
  return { current: null };
};
_.forwardRef = function (e) {
  return { $$typeof: Gy, render: e };
};
_.isValidElement = Pl;
_.lazy = function (e) {
  return { $$typeof: Qy, _payload: { _status: -1, _result: e }, _init: eg };
};
_.memo = function (e, t) {
  return { $$typeof: by, type: e, compare: t === void 0 ? null : t };
};
_.startTransition = function (e) {
  var t = Hi.transition;
  Hi.transition = {};
  try {
    e();
  } finally {
    Hi.transition = t;
  }
};
_.unstable_act = $d;
_.useCallback = function (e, t) {
  return Te.current.useCallback(e, t);
};
_.useContext = function (e) {
  return Te.current.useContext(e);
};
_.useDebugValue = function () {};
_.useDeferredValue = function (e) {
  return Te.current.useDeferredValue(e);
};
_.useEffect = function (e, t) {
  return Te.current.useEffect(e, t);
};
_.useId = function () {
  return Te.current.useId();
};
_.useImperativeHandle = function (e, t, n) {
  return Te.current.useImperativeHandle(e, t, n);
};
_.useInsertionEffect = function (e, t) {
  return Te.current.useInsertionEffect(e, t);
};
_.useLayoutEffect = function (e, t) {
  return Te.current.useLayoutEffect(e, t);
};
_.useMemo = function (e, t) {
  return Te.current.useMemo(e, t);
};
_.useReducer = function (e, t, n) {
  return Te.current.useReducer(e, t, n);
};
_.useRef = function (e) {
  return Te.current.useRef(e);
};
_.useState = function (e) {
  return Te.current.useState(e);
};
_.useSyncExternalStore = function (e, t, n) {
  return Te.current.useSyncExternalStore(e, t, n);
};
_.useTransition = function () {
  return Te.current.useTransition();
};
_.version = "18.3.1";
_d.exports = _;
var E = _d.exports;
const ng = By(E);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var rg = E,
  ig = Symbol.for("react.element"),
  sg = Symbol.for("react.fragment"),
  og = Object.prototype.hasOwnProperty,
  ag = rg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  lg = { key: !0, ref: !0, __self: !0, __source: !0 };
function Hd(e, t, n) {
  var r,
    i = {},
    s = null,
    o = null;
  (n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) og.call(t, r) && !lg.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return {
    $$typeof: ig,
    type: e,
    key: s,
    ref: o,
    props: i,
    _owner: ag.current,
  };
}
$s.Fragment = sg;
$s.jsx = Hd;
$s.jsxs = Hd;
Rd.exports = $s;
var v = Rd.exports,
  ra = {},
  Kd = { exports: {} },
  ze = {},
  Xd = { exports: {} },
  Gd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(N, D) {
    var R = N.length;
    N.push(D);
    e: for (; 0 < R; ) {
      var B = (R - 1) >>> 1,
        te = N[B];
      if (0 < i(te, D)) ((N[B] = D), (N[R] = te), (R = B));
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var D = N[0],
      R = N.pop();
    if (R !== D) {
      N[0] = R;
      e: for (var B = 0, te = N.length, yi = te >>> 1; B < yi; ) {
        var qt = 2 * (B + 1) - 1,
          fo = N[qt],
          Jt = qt + 1,
          gi = N[Jt];
        if (0 > i(fo, R))
          Jt < te && 0 > i(gi, fo)
            ? ((N[B] = gi), (N[Jt] = R), (B = Jt))
            : ((N[B] = fo), (N[qt] = R), (B = qt));
        else if (Jt < te && 0 > i(gi, R)) ((N[B] = gi), (N[Jt] = R), (B = Jt));
        else break e;
      }
    }
    return D;
  }
  function i(N, D) {
    var R = N.sortIndex - D.sortIndex;
    return R !== 0 ? R : N.id - D.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var o = Date,
      a = o.now();
    e.unstable_now = function () {
      return o.now() - a;
    };
  }
  var l = [],
    u = [],
    c = 1,
    f = null,
    d = 3,
    m = !1,
    g = !1,
    w = !1,
    k = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(N) {
    for (var D = n(u); D !== null; ) {
      if (D.callback === null) r(u);
      else if (D.startTime <= N)
        (r(u), (D.sortIndex = D.expirationTime), t(l, D));
      else break;
      D = n(u);
    }
  }
  function x(N) {
    if (((w = !1), y(N), !g))
      if (n(l) !== null) ((g = !0), Ee(S));
      else {
        var D = n(u);
        D !== null && mi(x, D.startTime - N);
      }
  }
  function S(N, D) {
    ((g = !1), w && ((w = !1), p(T), (T = -1)), (m = !0));
    var R = d;
    try {
      for (
        y(D), f = n(l);
        f !== null && (!(f.expirationTime > D) || (N && !I()));
      ) {
        var B = f.callback;
        if (typeof B == "function") {
          ((f.callback = null), (d = f.priorityLevel));
          var te = B(f.expirationTime <= D);
          ((D = e.unstable_now()),
            typeof te == "function" ? (f.callback = te) : f === n(l) && r(l),
            y(D));
        } else r(l);
        f = n(l);
      }
      if (f !== null) var yi = !0;
      else {
        var qt = n(u);
        (qt !== null && mi(x, qt.startTime - D), (yi = !1));
      }
      return yi;
    } finally {
      ((f = null), (d = R), (m = !1));
    }
  }
  var M = !1,
    A = null,
    T = -1,
    j = 5,
    P = -1;
  function I() {
    return !(e.unstable_now() - P < j);
  }
  function Y() {
    if (A !== null) {
      var N = e.unstable_now();
      P = N;
      var D = !0;
      try {
        D = A(!0, N);
      } finally {
        D ? ve() : ((M = !1), (A = null));
      }
    } else M = !1;
  }
  var ve;
  if (typeof h == "function")
    ve = function () {
      h(Y);
    };
  else if (typeof MessageChannel < "u") {
    var je = new MessageChannel(),
      Ye = je.port2;
    ((je.port1.onmessage = Y),
      (ve = function () {
        Ye.postMessage(null);
      }));
  } else
    ve = function () {
      k(Y, 0);
    };
  function Ee(N) {
    ((A = N), M || ((M = !0), ve()));
  }
  function mi(N, D) {
    T = k(function () {
      N(e.unstable_now());
    }, D);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (N) {
      N.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      g || m || ((g = !0), Ee(S));
    }),
    (e.unstable_forceFrameRate = function (N) {
      0 > N || 125 < N
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (j = 0 < N ? Math.floor(1e3 / N) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return d;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(l);
    }),
    (e.unstable_next = function (N) {
      switch (d) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = d;
      }
      var R = d;
      d = D;
      try {
        return N();
      } finally {
        d = R;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (N, D) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var R = d;
      d = N;
      try {
        return D();
      } finally {
        d = R;
      }
    }),
    (e.unstable_scheduleCallback = function (N, D, R) {
      var B = e.unstable_now();
      switch (
        (typeof R == "object" && R !== null
          ? ((R = R.delay), (R = typeof R == "number" && 0 < R ? B + R : B))
          : (R = B),
        N)
      ) {
        case 1:
          var te = -1;
          break;
        case 2:
          te = 250;
          break;
        case 5:
          te = 1073741823;
          break;
        case 4:
          te = 1e4;
          break;
        default:
          te = 5e3;
      }
      return (
        (te = R + te),
        (N = {
          id: c++,
          callback: D,
          priorityLevel: N,
          startTime: R,
          expirationTime: te,
          sortIndex: -1,
        }),
        R > B
          ? ((N.sortIndex = R),
            t(u, N),
            n(l) === null &&
              N === n(u) &&
              (w ? (p(T), (T = -1)) : (w = !0), mi(x, R - B)))
          : ((N.sortIndex = te), t(l, N), g || m || ((g = !0), Ee(S))),
        N
      );
    }),
    (e.unstable_shouldYield = I),
    (e.unstable_wrapCallback = function (N) {
      var D = d;
      return function () {
        var R = d;
        d = D;
        try {
          return N.apply(this, arguments);
        } finally {
          d = R;
        }
      };
    }));
})(Gd);
Xd.exports = Gd;
var ug = Xd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var cg = E,
  Fe = ug;
function C(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Yd = new Set(),
  Fr = {};
function xn(e, t) {
  (Kn(e, t), Kn(e + "Capture", t));
}
function Kn(e, t) {
  for (Fr[e] = t, e = 0; e < t.length; e++) Yd.add(t[e]);
}
var wt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  ia = Object.prototype.hasOwnProperty,
  fg =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Zu = {},
  qu = {};
function dg(e) {
  return ia.call(qu, e)
    ? !0
    : ia.call(Zu, e)
      ? !1
      : fg.test(e)
        ? (qu[e] = !0)
        : ((Zu[e] = !0), !1);
}
function hg(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function pg(e, t, n, r) {
  if (t === null || typeof t > "u" || hg(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ce(e, t, n, r, i, s, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = o));
}
var he = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    he[e] = new Ce(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  he[t] = new Ce(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  he[e] = new Ce(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  he[e] = new Ce(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    he[e] = new Ce(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  he[e] = new Ce(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  he[e] = new Ce(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  he[e] = new Ce(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  he[e] = new Ce(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ml = /[\-:]([a-z])/g;
function Nl(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ml, Nl);
    he[t] = new Ce(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ml, Nl);
    he[t] = new Ce(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Ml, Nl);
  he[t] = new Ce(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  he[e] = new Ce(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
he.xlinkHref = new Ce(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  he[e] = new Ce(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Al(e, t, n, r) {
  var i = he.hasOwnProperty(t) ? he[t] : null;
  (i !== null
    ? i.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (pg(t, n, i, r) && (n = null),
    r || i === null
      ? dg(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Ct = cg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  xi = Symbol.for("react.element"),
  Cn = Symbol.for("react.portal"),
  En = Symbol.for("react.fragment"),
  Vl = Symbol.for("react.strict_mode"),
  sa = Symbol.for("react.profiler"),
  bd = Symbol.for("react.provider"),
  Qd = Symbol.for("react.context"),
  Ll = Symbol.for("react.forward_ref"),
  oa = Symbol.for("react.suspense"),
  aa = Symbol.for("react.suspense_list"),
  jl = Symbol.for("react.memo"),
  Nt = Symbol.for("react.lazy"),
  Zd = Symbol.for("react.offscreen"),
  Ju = Symbol.iterator;
function ar(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Ju && e[Ju]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Z = Object.assign,
  po;
function yr(e) {
  if (po === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      po = (t && t[1]) || "";
    }
  return (
    `
` +
    po +
    e
  );
}
var mo = !1;
function yo(e, t) {
  if (!e || mo) return "";
  mo = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var i = u.stack.split(`
`),
          s = r.stack.split(`
`),
          o = i.length - 1,
          a = s.length - 1;
        1 <= o && 0 <= a && i[o] !== s[a];
      )
        a--;
      for (; 1 <= o && 0 <= a; o--, a--)
        if (i[o] !== s[a]) {
          if (o !== 1 || a !== 1)
            do
              if ((o--, a--, 0 > a || i[o] !== s[a])) {
                var l =
                  `
` + i[o].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    l.includes("<anonymous>") &&
                    (l = l.replace("<anonymous>", e.displayName)),
                  l
                );
              }
            while (1 <= o && 0 <= a);
          break;
        }
    }
  } finally {
    ((mo = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? yr(e) : "";
}
function mg(e) {
  switch (e.tag) {
    case 5:
      return yr(e.type);
    case 16:
      return yr("Lazy");
    case 13:
      return yr("Suspense");
    case 19:
      return yr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = yo(e.type, !1)), e);
    case 11:
      return ((e = yo(e.type.render, !1)), e);
    case 1:
      return ((e = yo(e.type, !0)), e);
    default:
      return "";
  }
}
function la(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case En:
      return "Fragment";
    case Cn:
      return "Portal";
    case sa:
      return "Profiler";
    case Vl:
      return "StrictMode";
    case oa:
      return "Suspense";
    case aa:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Qd:
        return (e.displayName || "Context") + ".Consumer";
      case bd:
        return (e._context.displayName || "Context") + ".Provider";
      case Ll:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case jl:
        return (
          (t = e.displayName || null),
          t !== null ? t : la(e.type) || "Memo"
        );
      case Nt:
        ((t = e._payload), (e = e._init));
        try {
          return la(e(t));
        } catch {}
    }
  return null;
}
function yg(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return la(t);
    case 8:
      return t === Vl ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function $t(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function qd(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function gg(e) {
  var t = qd(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (o) {
          ((r = "" + o), s.call(this, o));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function wi(e) {
  e._valueTracker || (e._valueTracker = gg(e));
}
function Jd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = qd(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function ls(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ua(e, t) {
  var n = t.checked;
  return Z({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function ec(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = $t(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function eh(e, t) {
  ((t = t.checked), t != null && Al(e, "checked", t, !1));
}
function ca(e, t) {
  eh(e, t);
  var n = $t(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? fa(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && fa(e, t.type, $t(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function tc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function fa(e, t, n) {
  (t !== "number" || ls(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var gr = Array.isArray;
function On(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + $t(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function da(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(C(91));
  return Z({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function nc(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(C(92));
      if (gr(n)) {
        if (1 < n.length) throw Error(C(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: $t(n) };
}
function th(e, t) {
  var n = $t(t.value),
    r = $t(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function rc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function nh(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ha(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? nh(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var Si,
  rh = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Si = Si || document.createElement("div"),
          Si.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Si.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function zr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var kr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  vg = ["Webkit", "ms", "Moz", "O"];
Object.keys(kr).forEach(function (e) {
  vg.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (kr[t] = kr[e]));
  });
});
function ih(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (kr.hasOwnProperty(e) && kr[e])
      ? ("" + t).trim()
      : t + "px";
}
function sh(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = ih(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
var xg = Z(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function pa(e, t) {
  if (t) {
    if (xg[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(C(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(C(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(C(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(C(62));
  }
}
function ma(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var ya = null;
function Dl(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var ga = null,
  Bn = null,
  Un = null;
function ic(e) {
  if ((e = li(e))) {
    if (typeof ga != "function") throw Error(C(280));
    var t = e.stateNode;
    t && ((t = Ys(t)), ga(e.stateNode, e.type, t));
  }
}
function oh(e) {
  Bn ? (Un ? Un.push(e) : (Un = [e])) : (Bn = e);
}
function ah() {
  if (Bn) {
    var e = Bn,
      t = Un;
    if (((Un = Bn = null), ic(e), t)) for (e = 0; e < t.length; e++) ic(t[e]);
  }
}
function lh(e, t) {
  return e(t);
}
function uh() {}
var go = !1;
function ch(e, t, n) {
  if (go) return e(t, n);
  go = !0;
  try {
    return lh(e, t, n);
  } finally {
    ((go = !1), (Bn !== null || Un !== null) && (uh(), ah()));
  }
}
function Or(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ys(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(C(231, t, typeof n));
  return n;
}
var va = !1;
if (wt)
  try {
    var lr = {};
    (Object.defineProperty(lr, "passive", {
      get: function () {
        va = !0;
      },
    }),
      window.addEventListener("test", lr, lr),
      window.removeEventListener("test", lr, lr));
  } catch {
    va = !1;
  }
function wg(e, t, n, r, i, s, o, a, l) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (c) {
    this.onError(c);
  }
}
var Tr = !1,
  us = null,
  cs = !1,
  xa = null,
  Sg = {
    onError: function (e) {
      ((Tr = !0), (us = e));
    },
  };
function kg(e, t, n, r, i, s, o, a, l) {
  ((Tr = !1), (us = null), wg.apply(Sg, arguments));
}
function Tg(e, t, n, r, i, s, o, a, l) {
  if ((kg.apply(this, arguments), Tr)) {
    if (Tr) {
      var u = us;
      ((Tr = !1), (us = null));
    } else throw Error(C(198));
    cs || ((cs = !0), (xa = u));
  }
}
function wn(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function fh(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function sc(e) {
  if (wn(e) !== e) throw Error(C(188));
}
function Cg(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = wn(e)), t === null)) throw Error(C(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var s = i.alternate;
    if (s === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === s.child) {
      for (s = i.child; s; ) {
        if (s === n) return (sc(i), e);
        if (s === r) return (sc(i), t);
        s = s.sibling;
      }
      throw Error(C(188));
    }
    if (n.return !== r.return) ((n = i), (r = s));
    else {
      for (var o = !1, a = i.child; a; ) {
        if (a === n) {
          ((o = !0), (n = i), (r = s));
          break;
        }
        if (a === r) {
          ((o = !0), (r = i), (n = s));
          break;
        }
        a = a.sibling;
      }
      if (!o) {
        for (a = s.child; a; ) {
          if (a === n) {
            ((o = !0), (n = s), (r = i));
            break;
          }
          if (a === r) {
            ((o = !0), (r = s), (n = i));
            break;
          }
          a = a.sibling;
        }
        if (!o) throw Error(C(189));
      }
    }
    if (n.alternate !== r) throw Error(C(190));
  }
  if (n.tag !== 3) throw Error(C(188));
  return n.stateNode.current === n ? e : t;
}
function dh(e) {
  return ((e = Cg(e)), e !== null ? hh(e) : null);
}
function hh(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = hh(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ph = Fe.unstable_scheduleCallback,
  oc = Fe.unstable_cancelCallback,
  Eg = Fe.unstable_shouldYield,
  Pg = Fe.unstable_requestPaint,
  ee = Fe.unstable_now,
  Mg = Fe.unstable_getCurrentPriorityLevel,
  Rl = Fe.unstable_ImmediatePriority,
  mh = Fe.unstable_UserBlockingPriority,
  fs = Fe.unstable_NormalPriority,
  Ng = Fe.unstable_LowPriority,
  yh = Fe.unstable_IdlePriority,
  Hs = null,
  dt = null;
function Ag(e) {
  if (dt && typeof dt.onCommitFiberRoot == "function")
    try {
      dt.onCommitFiberRoot(Hs, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var nt = Math.clz32 ? Math.clz32 : jg,
  Vg = Math.log,
  Lg = Math.LN2;
function jg(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((Vg(e) / Lg) | 0)) | 0);
}
var ki = 64,
  Ti = 4194304;
function vr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function ds(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    s = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var a = o & ~i;
    a !== 0 ? (r = vr(a)) : ((s &= o), s !== 0 && (r = vr(s)));
  } else ((o = n & ~i), o !== 0 ? (r = vr(o)) : s !== 0 && (r = vr(s)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (s = t & -t), i >= s || (i === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - nt(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function Dg(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Rg(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      i = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;
  ) {
    var o = 31 - nt(s),
      a = 1 << o,
      l = i[o];
    (l === -1
      ? (!(a & n) || a & r) && (i[o] = Dg(a, t))
      : l <= t && (e.expiredLanes |= a),
      (s &= ~a));
  }
}
function wa(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function gh() {
  var e = ki;
  return ((ki <<= 1), !(ki & 4194240) && (ki = 64), e);
}
function vo(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function oi(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - nt(t)),
    (e[t] = n));
}
function _g(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - nt(n),
      s = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~s));
  }
}
function _l(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - nt(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
var O = 0;
function vh(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var xh,
  Il,
  wh,
  Sh,
  kh,
  Sa = !1,
  Ci = [],
  _t = null,
  It = null,
  Ft = null,
  Br = new Map(),
  Ur = new Map(),
  Vt = [],
  Ig =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function ac(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      _t = null;
      break;
    case "dragenter":
    case "dragleave":
      It = null;
      break;
    case "mouseover":
    case "mouseout":
      Ft = null;
      break;
    case "pointerover":
    case "pointerout":
      Br.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ur.delete(t.pointerId);
  }
}
function ur(e, t, n, r, i, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [i],
      }),
      t !== null && ((t = li(t)), t !== null && Il(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function Fg(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return ((_t = ur(_t, e, t, n, r, i)), !0);
    case "dragenter":
      return ((It = ur(It, e, t, n, r, i)), !0);
    case "mouseover":
      return ((Ft = ur(Ft, e, t, n, r, i)), !0);
    case "pointerover":
      var s = i.pointerId;
      return (Br.set(s, ur(Br.get(s) || null, e, t, n, r, i)), !0);
    case "gotpointercapture":
      return (
        (s = i.pointerId),
        Ur.set(s, ur(Ur.get(s) || null, e, t, n, r, i)),
        !0
      );
  }
  return !1;
}
function Th(e) {
  var t = sn(e.target);
  if (t !== null) {
    var n = wn(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = fh(n)), t !== null)) {
          ((e.blockedOn = t),
            kh(e.priority, function () {
              wh(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ki(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ka(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((ya = r), n.target.dispatchEvent(r), (ya = null));
    } else return ((t = li(n)), t !== null && Il(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function lc(e, t, n) {
  Ki(e) && n.delete(t);
}
function zg() {
  ((Sa = !1),
    _t !== null && Ki(_t) && (_t = null),
    It !== null && Ki(It) && (It = null),
    Ft !== null && Ki(Ft) && (Ft = null),
    Br.forEach(lc),
    Ur.forEach(lc));
}
function cr(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Sa ||
      ((Sa = !0),
      Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority, zg)));
}
function Wr(e) {
  function t(i) {
    return cr(i, e);
  }
  if (0 < Ci.length) {
    cr(Ci[0], e);
    for (var n = 1; n < Ci.length; n++) {
      var r = Ci[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    _t !== null && cr(_t, e),
      It !== null && cr(It, e),
      Ft !== null && cr(Ft, e),
      Br.forEach(t),
      Ur.forEach(t),
      n = 0;
    n < Vt.length;
    n++
  )
    ((r = Vt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < Vt.length && ((n = Vt[0]), n.blockedOn === null); )
    (Th(n), n.blockedOn === null && Vt.shift());
}
var Wn = Ct.ReactCurrentBatchConfig,
  hs = !0;
function Og(e, t, n, r) {
  var i = O,
    s = Wn.transition;
  Wn.transition = null;
  try {
    ((O = 1), Fl(e, t, n, r));
  } finally {
    ((O = i), (Wn.transition = s));
  }
}
function Bg(e, t, n, r) {
  var i = O,
    s = Wn.transition;
  Wn.transition = null;
  try {
    ((O = 4), Fl(e, t, n, r));
  } finally {
    ((O = i), (Wn.transition = s));
  }
}
function Fl(e, t, n, r) {
  if (hs) {
    var i = ka(e, t, n, r);
    if (i === null) (No(e, t, r, ps, n), ac(e, r));
    else if (Fg(i, e, t, n, r)) r.stopPropagation();
    else if ((ac(e, r), t & 4 && -1 < Ig.indexOf(e))) {
      for (; i !== null; ) {
        var s = li(i);
        if (
          (s !== null && xh(s),
          (s = ka(e, t, n, r)),
          s === null && No(e, t, r, ps, n),
          s === i)
        )
          break;
        i = s;
      }
      i !== null && r.stopPropagation();
    } else No(e, t, r, null, n);
  }
}
var ps = null;
function ka(e, t, n, r) {
  if (((ps = null), (e = Dl(r)), (e = sn(e)), e !== null))
    if (((t = wn(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = fh(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((ps = e), null);
}
function Ch(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Mg()) {
        case Rl:
          return 1;
        case mh:
          return 4;
        case fs:
        case Ng:
          return 16;
        case yh:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var jt = null,
  zl = null,
  Xi = null;
function Eh() {
  if (Xi) return Xi;
  var e,
    t = zl,
    n = t.length,
    r,
    i = "value" in jt ? jt.value : jt.textContent,
    s = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[s - r]; r++);
  return (Xi = i.slice(e, 1 < r ? 1 - r : void 0));
}
function Gi(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Ei() {
  return !0;
}
function uc() {
  return !1;
}
function Oe(e) {
  function t(n, r, i, s, o) {
    ((this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = o),
      (this.currentTarget = null));
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(s) : s[a]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? Ei
        : uc),
      (this.isPropagationStopped = uc),
      this
    );
  }
  return (
    Z(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Ei));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Ei));
      },
      persist: function () {},
      isPersistent: Ei,
    }),
    t
  );
}
var nr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Ol = Oe(nr),
  ai = Z({}, nr, { view: 0, detail: 0 }),
  Ug = Oe(ai),
  xo,
  wo,
  fr,
  Ks = Z({}, ai, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Bl,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== fr &&
            (fr && e.type === "mousemove"
              ? ((xo = e.screenX - fr.screenX), (wo = e.screenY - fr.screenY))
              : (wo = xo = 0),
            (fr = e)),
          xo);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : wo;
    },
  }),
  cc = Oe(Ks),
  Wg = Z({}, Ks, { dataTransfer: 0 }),
  $g = Oe(Wg),
  Hg = Z({}, ai, { relatedTarget: 0 }),
  So = Oe(Hg),
  Kg = Z({}, nr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Xg = Oe(Kg),
  Gg = Z({}, nr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Yg = Oe(Gg),
  bg = Z({}, nr, { data: 0 }),
  fc = Oe(bg),
  Qg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Zg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  qg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Jg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = qg[e]) ? !!t[e] : !1;
}
function Bl() {
  return Jg;
}
var e0 = Z({}, ai, {
    key: function (e) {
      if (e.key) {
        var t = Qg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Gi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Zg[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Bl,
    charCode: function (e) {
      return e.type === "keypress" ? Gi(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Gi(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  t0 = Oe(e0),
  n0 = Z({}, Ks, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  dc = Oe(n0),
  r0 = Z({}, ai, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Bl,
  }),
  i0 = Oe(r0),
  s0 = Z({}, nr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  o0 = Oe(s0),
  a0 = Z({}, Ks, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  l0 = Oe(a0),
  u0 = [9, 13, 27, 32],
  Ul = wt && "CompositionEvent" in window,
  Cr = null;
wt && "documentMode" in document && (Cr = document.documentMode);
var c0 = wt && "TextEvent" in window && !Cr,
  Ph = wt && (!Ul || (Cr && 8 < Cr && 11 >= Cr)),
  hc = " ",
  pc = !1;
function Mh(e, t) {
  switch (e) {
    case "keyup":
      return u0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Nh(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var Pn = !1;
function f0(e, t) {
  switch (e) {
    case "compositionend":
      return Nh(t);
    case "keypress":
      return t.which !== 32 ? null : ((pc = !0), hc);
    case "textInput":
      return ((e = t.data), e === hc && pc ? null : e);
    default:
      return null;
  }
}
function d0(e, t) {
  if (Pn)
    return e === "compositionend" || (!Ul && Mh(e, t))
      ? ((e = Eh()), (Xi = zl = jt = null), (Pn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Ph && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var h0 = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function mc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!h0[e.type] : t === "textarea";
}
function Ah(e, t, n, r) {
  (oh(r),
    (t = ms(t, "onChange")),
    0 < t.length &&
      ((n = new Ol("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var Er = null,
  $r = null;
function p0(e) {
  Bh(e, 0);
}
function Xs(e) {
  var t = An(e);
  if (Jd(t)) return e;
}
function m0(e, t) {
  if (e === "change") return t;
}
var Vh = !1;
if (wt) {
  var ko;
  if (wt) {
    var To = "oninput" in document;
    if (!To) {
      var yc = document.createElement("div");
      (yc.setAttribute("oninput", "return;"),
        (To = typeof yc.oninput == "function"));
    }
    ko = To;
  } else ko = !1;
  Vh = ko && (!document.documentMode || 9 < document.documentMode);
}
function gc() {
  Er && (Er.detachEvent("onpropertychange", Lh), ($r = Er = null));
}
function Lh(e) {
  if (e.propertyName === "value" && Xs($r)) {
    var t = [];
    (Ah(t, $r, e, Dl(e)), ch(p0, t));
  }
}
function y0(e, t, n) {
  e === "focusin"
    ? (gc(), (Er = t), ($r = n), Er.attachEvent("onpropertychange", Lh))
    : e === "focusout" && gc();
}
function g0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Xs($r);
}
function v0(e, t) {
  if (e === "click") return Xs(t);
}
function x0(e, t) {
  if (e === "input" || e === "change") return Xs(t);
}
function w0(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var st = typeof Object.is == "function" ? Object.is : w0;
function Hr(e, t) {
  if (st(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!ia.call(t, i) || !st(e[i], t[i])) return !1;
  }
  return !0;
}
function vc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function xc(e, t) {
  var n = vc(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = vc(n);
  }
}
function jh(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? jh(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function Dh() {
  for (var e = window, t = ls(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ls(e.document);
  }
  return t;
}
function Wl(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function S0(e) {
  var t = Dh(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    jh(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Wl(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          s = Math.min(r.start, i);
        ((r = r.end === void 0 ? s : Math.min(r.end, i)),
          !e.extend && s > r && ((i = r), (r = s), (s = i)),
          (i = xc(n, s)));
        var o = xc(n, r);
        i &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var k0 = wt && "documentMode" in document && 11 >= document.documentMode,
  Mn = null,
  Ta = null,
  Pr = null,
  Ca = !1;
function wc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ca ||
    Mn == null ||
    Mn !== ls(r) ||
    ((r = Mn),
    "selectionStart" in r && Wl(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Pr && Hr(Pr, r)) ||
      ((Pr = r),
      (r = ms(Ta, "onSelect")),
      0 < r.length &&
        ((t = new Ol("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Mn))));
}
function Pi(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var Nn = {
    animationend: Pi("Animation", "AnimationEnd"),
    animationiteration: Pi("Animation", "AnimationIteration"),
    animationstart: Pi("Animation", "AnimationStart"),
    transitionend: Pi("Transition", "TransitionEnd"),
  },
  Co = {},
  Rh = {};
wt &&
  ((Rh = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Nn.animationend.animation,
    delete Nn.animationiteration.animation,
    delete Nn.animationstart.animation),
  "TransitionEvent" in window || delete Nn.transitionend.transition);
function Gs(e) {
  if (Co[e]) return Co[e];
  if (!Nn[e]) return e;
  var t = Nn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Rh) return (Co[e] = t[n]);
  return e;
}
var _h = Gs("animationend"),
  Ih = Gs("animationiteration"),
  Fh = Gs("animationstart"),
  zh = Gs("transitionend"),
  Oh = new Map(),
  Sc =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Gt(e, t) {
  (Oh.set(e, t), xn(t, [e]));
}
for (var Eo = 0; Eo < Sc.length; Eo++) {
  var Po = Sc[Eo],
    T0 = Po.toLowerCase(),
    C0 = Po[0].toUpperCase() + Po.slice(1);
  Gt(T0, "on" + C0);
}
Gt(_h, "onAnimationEnd");
Gt(Ih, "onAnimationIteration");
Gt(Fh, "onAnimationStart");
Gt("dblclick", "onDoubleClick");
Gt("focusin", "onFocus");
Gt("focusout", "onBlur");
Gt(zh, "onTransitionEnd");
Kn("onMouseEnter", ["mouseout", "mouseover"]);
Kn("onMouseLeave", ["mouseout", "mouseover"]);
Kn("onPointerEnter", ["pointerout", "pointerover"]);
Kn("onPointerLeave", ["pointerout", "pointerover"]);
xn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
xn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
xn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
xn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
xn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
xn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var xr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  E0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(xr));
function kc(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), Tg(r, t, void 0, e), (e.currentTarget = null));
}
function Bh(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var a = r[o],
            l = a.instance,
            u = a.currentTarget;
          if (((a = a.listener), l !== s && i.isPropagationStopped())) break e;
          (kc(i, a, u), (s = l));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((a = r[o]),
            (l = a.instance),
            (u = a.currentTarget),
            (a = a.listener),
            l !== s && i.isPropagationStopped())
          )
            break e;
          (kc(i, a, u), (s = l));
        }
    }
  }
  if (cs) throw ((e = xa), (cs = !1), (xa = null), e);
}
function W(e, t) {
  var n = t[Aa];
  n === void 0 && (n = t[Aa] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Uh(t, e, 2, !1), n.add(r));
}
function Mo(e, t, n) {
  var r = 0;
  (t && (r |= 4), Uh(n, e, r, t));
}
var Mi = "_reactListening" + Math.random().toString(36).slice(2);
function Kr(e) {
  if (!e[Mi]) {
    ((e[Mi] = !0),
      Yd.forEach(function (n) {
        n !== "selectionchange" && (E0.has(n) || Mo(n, !1, e), Mo(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Mi] || ((t[Mi] = !0), Mo("selectionchange", !1, t));
  }
}
function Uh(e, t, n, r) {
  switch (Ch(t)) {
    case 1:
      var i = Og;
      break;
    case 4:
      i = Bg;
      break;
    default:
      i = Fl;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !va ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: i })
        : e.addEventListener(t, n, !0)
      : i !== void 0
        ? e.addEventListener(t, n, { passive: i })
        : e.addEventListener(t, n, !1));
}
function No(e, t, n, r, i) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var a = r.stateNode.containerInfo;
        if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
        if (o === 4)
          for (o = r.return; o !== null; ) {
            var l = o.tag;
            if (
              (l === 3 || l === 4) &&
              ((l = o.stateNode.containerInfo),
              l === i || (l.nodeType === 8 && l.parentNode === i))
            )
              return;
            o = o.return;
          }
        for (; a !== null; ) {
          if (((o = sn(a)), o === null)) return;
          if (((l = o.tag), l === 5 || l === 6)) {
            r = s = o;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  ch(function () {
    var u = s,
      c = Dl(n),
      f = [];
    e: {
      var d = Oh.get(e);
      if (d !== void 0) {
        var m = Ol,
          g = e;
        switch (e) {
          case "keypress":
            if (Gi(n) === 0) break e;
          case "keydown":
          case "keyup":
            m = t0;
            break;
          case "focusin":
            ((g = "focus"), (m = So));
            break;
          case "focusout":
            ((g = "blur"), (m = So));
            break;
          case "beforeblur":
          case "afterblur":
            m = So;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            m = cc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            m = $g;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            m = i0;
            break;
          case _h:
          case Ih:
          case Fh:
            m = Xg;
            break;
          case zh:
            m = o0;
            break;
          case "scroll":
            m = Ug;
            break;
          case "wheel":
            m = l0;
            break;
          case "copy":
          case "cut":
          case "paste":
            m = Yg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            m = dc;
        }
        var w = (t & 4) !== 0,
          k = !w && e === "scroll",
          p = w ? (d !== null ? d + "Capture" : null) : d;
        w = [];
        for (var h = u, y; h !== null; ) {
          y = h;
          var x = y.stateNode;
          if (
            (y.tag === 5 &&
              x !== null &&
              ((y = x),
              p !== null && ((x = Or(h, p)), x != null && w.push(Xr(h, x, y)))),
            k)
          )
            break;
          h = h.return;
        }
        0 < w.length &&
          ((d = new m(d, g, null, n, c)), f.push({ event: d, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((d = e === "mouseover" || e === "pointerover"),
          (m = e === "mouseout" || e === "pointerout"),
          d &&
            n !== ya &&
            (g = n.relatedTarget || n.fromElement) &&
            (sn(g) || g[St]))
        )
          break e;
        if (
          (m || d) &&
          ((d =
            c.window === c
              ? c
              : (d = c.ownerDocument)
                ? d.defaultView || d.parentWindow
                : window),
          m
            ? ((g = n.relatedTarget || n.toElement),
              (m = u),
              (g = g ? sn(g) : null),
              g !== null &&
                ((k = wn(g)), g !== k || (g.tag !== 5 && g.tag !== 6)) &&
                (g = null))
            : ((m = null), (g = u)),
          m !== g)
        ) {
          if (
            ((w = cc),
            (x = "onMouseLeave"),
            (p = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((w = dc),
              (x = "onPointerLeave"),
              (p = "onPointerEnter"),
              (h = "pointer")),
            (k = m == null ? d : An(m)),
            (y = g == null ? d : An(g)),
            (d = new w(x, h + "leave", m, n, c)),
            (d.target = k),
            (d.relatedTarget = y),
            (x = null),
            sn(c) === u &&
              ((w = new w(p, h + "enter", g, n, c)),
              (w.target = y),
              (w.relatedTarget = k),
              (x = w)),
            (k = x),
            m && g)
          )
            t: {
              for (w = m, p = g, h = 0, y = w; y; y = Sn(y)) h++;
              for (y = 0, x = p; x; x = Sn(x)) y++;
              for (; 0 < h - y; ) ((w = Sn(w)), h--);
              for (; 0 < y - h; ) ((p = Sn(p)), y--);
              for (; h--; ) {
                if (w === p || (p !== null && w === p.alternate)) break t;
                ((w = Sn(w)), (p = Sn(p)));
              }
              w = null;
            }
          else w = null;
          (m !== null && Tc(f, d, m, w, !1),
            g !== null && k !== null && Tc(f, k, g, w, !0));
        }
      }
      e: {
        if (
          ((d = u ? An(u) : window),
          (m = d.nodeName && d.nodeName.toLowerCase()),
          m === "select" || (m === "input" && d.type === "file"))
        )
          var S = m0;
        else if (mc(d))
          if (Vh) S = x0;
          else {
            S = g0;
            var M = y0;
          }
        else
          (m = d.nodeName) &&
            m.toLowerCase() === "input" &&
            (d.type === "checkbox" || d.type === "radio") &&
            (S = v0);
        if (S && (S = S(e, u))) {
          Ah(f, S, n, c);
          break e;
        }
        (M && M(e, d, u),
          e === "focusout" &&
            (M = d._wrapperState) &&
            M.controlled &&
            d.type === "number" &&
            fa(d, "number", d.value));
      }
      switch (((M = u ? An(u) : window), e)) {
        case "focusin":
          (mc(M) || M.contentEditable === "true") &&
            ((Mn = M), (Ta = u), (Pr = null));
          break;
        case "focusout":
          Pr = Ta = Mn = null;
          break;
        case "mousedown":
          Ca = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((Ca = !1), wc(f, n, c));
          break;
        case "selectionchange":
          if (k0) break;
        case "keydown":
        case "keyup":
          wc(f, n, c);
      }
      var A;
      if (Ul)
        e: {
          switch (e) {
            case "compositionstart":
              var T = "onCompositionStart";
              break e;
            case "compositionend":
              T = "onCompositionEnd";
              break e;
            case "compositionupdate":
              T = "onCompositionUpdate";
              break e;
          }
          T = void 0;
        }
      else
        Pn
          ? Mh(e, n) && (T = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      (T &&
        (Ph &&
          n.locale !== "ko" &&
          (Pn || T !== "onCompositionStart"
            ? T === "onCompositionEnd" && Pn && (A = Eh())
            : ((jt = c),
              (zl = "value" in jt ? jt.value : jt.textContent),
              (Pn = !0))),
        (M = ms(u, T)),
        0 < M.length &&
          ((T = new fc(T, e, null, n, c)),
          f.push({ event: T, listeners: M }),
          A ? (T.data = A) : ((A = Nh(n)), A !== null && (T.data = A)))),
        (A = c0 ? f0(e, n) : d0(e, n)) &&
          ((u = ms(u, "onBeforeInput")),
          0 < u.length &&
            ((c = new fc("onBeforeInput", "beforeinput", null, n, c)),
            f.push({ event: c, listeners: u }),
            (c.data = A))));
    }
    Bh(f, t);
  });
}
function Xr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ms(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e,
      s = i.stateNode;
    (i.tag === 5 &&
      s !== null &&
      ((i = s),
      (s = Or(e, n)),
      s != null && r.unshift(Xr(e, s, i)),
      (s = Or(e, t)),
      s != null && r.push(Xr(e, s, i))),
      (e = e.return));
  }
  return r;
}
function Sn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Tc(e, t, n, r, i) {
  for (var s = t._reactName, o = []; n !== null && n !== r; ) {
    var a = n,
      l = a.alternate,
      u = a.stateNode;
    if (l !== null && l === r) break;
    (a.tag === 5 &&
      u !== null &&
      ((a = u),
      i
        ? ((l = Or(n, s)), l != null && o.unshift(Xr(n, l, a)))
        : i || ((l = Or(n, s)), l != null && o.push(Xr(n, l, a)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var P0 = /\r\n?/g,
  M0 = /\u0000|\uFFFD/g;
function Cc(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      P0,
      `
`,
    )
    .replace(M0, "");
}
function Ni(e, t, n) {
  if (((t = Cc(t)), Cc(e) !== t && n)) throw Error(C(425));
}
function ys() {}
var Ea = null,
  Pa = null;
function Ma(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Na = typeof setTimeout == "function" ? setTimeout : void 0,
  N0 = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Ec = typeof Promise == "function" ? Promise : void 0,
  A0 =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Ec < "u"
        ? function (e) {
            return Ec.resolve(null).then(e).catch(V0);
          }
        : Na;
function V0(e) {
  setTimeout(function () {
    throw e;
  });
}
function Ao(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(i), Wr(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  Wr(t);
}
function zt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Pc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var rr = Math.random().toString(36).slice(2),
  ft = "__reactFiber$" + rr,
  Gr = "__reactProps$" + rr,
  St = "__reactContainer$" + rr,
  Aa = "__reactEvents$" + rr,
  L0 = "__reactListeners$" + rr,
  j0 = "__reactHandles$" + rr;
function sn(e) {
  var t = e[ft];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[St] || n[ft])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = Pc(e); e !== null; ) {
          if ((n = e[ft])) return n;
          e = Pc(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function li(e) {
  return (
    (e = e[ft] || e[St]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function An(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(C(33));
}
function Ys(e) {
  return e[Gr] || null;
}
var Va = [],
  Vn = -1;
function Yt(e) {
  return { current: e };
}
function K(e) {
  0 > Vn || ((e.current = Va[Vn]), (Va[Vn] = null), Vn--);
}
function U(e, t) {
  (Vn++, (Va[Vn] = e.current), (e.current = t));
}
var Ht = {},
  ge = Yt(Ht),
  Ne = Yt(!1),
  pn = Ht;
function Xn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ht;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    s;
  for (s in n) i[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function Ae(e) {
  return ((e = e.childContextTypes), e != null);
}
function gs() {
  (K(Ne), K(ge));
}
function Mc(e, t, n) {
  if (ge.current !== Ht) throw Error(C(168));
  (U(ge, t), U(Ne, n));
}
function Wh(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(C(108, yg(e) || "Unknown", i));
  return Z({}, n, r);
}
function vs(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Ht),
    (pn = ge.current),
    U(ge, e),
    U(Ne, Ne.current),
    !0
  );
}
function Nc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(C(169));
  (n
    ? ((e = Wh(e, t, pn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      K(Ne),
      K(ge),
      U(ge, e))
    : K(Ne),
    U(Ne, n));
}
var yt = null,
  bs = !1,
  Vo = !1;
function $h(e) {
  yt === null ? (yt = [e]) : yt.push(e);
}
function D0(e) {
  ((bs = !0), $h(e));
}
function bt() {
  if (!Vo && yt !== null) {
    Vo = !0;
    var e = 0,
      t = O;
    try {
      var n = yt;
      for (O = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((yt = null), (bs = !1));
    } catch (i) {
      throw (yt !== null && (yt = yt.slice(e + 1)), ph(Rl, bt), i);
    } finally {
      ((O = t), (Vo = !1));
    }
  }
  return null;
}
var Ln = [],
  jn = 0,
  xs = null,
  ws = 0,
  Be = [],
  Ue = 0,
  mn = null,
  gt = 1,
  vt = "";
function tn(e, t) {
  ((Ln[jn++] = ws), (Ln[jn++] = xs), (xs = e), (ws = t));
}
function Hh(e, t, n) {
  ((Be[Ue++] = gt), (Be[Ue++] = vt), (Be[Ue++] = mn), (mn = e));
  var r = gt;
  e = vt;
  var i = 32 - nt(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var s = 32 - nt(t) + i;
  if (30 < s) {
    var o = i - (i % 5);
    ((s = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (i -= o),
      (gt = (1 << (32 - nt(t) + i)) | (n << i) | r),
      (vt = s + e));
  } else ((gt = (1 << s) | (n << i) | r), (vt = e));
}
function $l(e) {
  e.return !== null && (tn(e, 1), Hh(e, 1, 0));
}
function Hl(e) {
  for (; e === xs; )
    ((xs = Ln[--jn]), (Ln[jn] = null), (ws = Ln[--jn]), (Ln[jn] = null));
  for (; e === mn; )
    ((mn = Be[--Ue]),
      (Be[Ue] = null),
      (vt = Be[--Ue]),
      (Be[Ue] = null),
      (gt = Be[--Ue]),
      (Be[Ue] = null));
}
var _e = null,
  Re = null,
  X = !1,
  et = null;
function Kh(e, t) {
  var n = We(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function Ac(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (_e = e), (Re = zt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (_e = e), (Re = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = mn !== null ? { id: gt, overflow: vt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = We(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (_e = e),
            (Re = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function La(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function ja(e) {
  if (X) {
    var t = Re;
    if (t) {
      var n = t;
      if (!Ac(e, t)) {
        if (La(e)) throw Error(C(418));
        t = zt(n.nextSibling);
        var r = _e;
        t && Ac(e, t)
          ? Kh(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (X = !1), (_e = e));
      }
    } else {
      if (La(e)) throw Error(C(418));
      ((e.flags = (e.flags & -4097) | 2), (X = !1), (_e = e));
    }
  }
}
function Vc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  _e = e;
}
function Ai(e) {
  if (e !== _e) return !1;
  if (!X) return (Vc(e), (X = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Ma(e.type, e.memoizedProps))),
    t && (t = Re))
  ) {
    if (La(e)) throw (Xh(), Error(C(418)));
    for (; t; ) (Kh(e, t), (t = zt(t.nextSibling)));
  }
  if ((Vc(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(C(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Re = zt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Re = null;
    }
  } else Re = _e ? zt(e.stateNode.nextSibling) : null;
  return !0;
}
function Xh() {
  for (var e = Re; e; ) e = zt(e.nextSibling);
}
function Gn() {
  ((Re = _e = null), (X = !1));
}
function Kl(e) {
  et === null ? (et = [e]) : et.push(e);
}
var R0 = Ct.ReactCurrentBatchConfig;
function dr(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(C(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(C(147, e));
      var i = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (o) {
            var a = i.refs;
            o === null ? delete a[s] : (a[s] = o);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(C(284));
    if (!n._owner) throw Error(C(290, e));
  }
  return e;
}
function Vi(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      C(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function Lc(e) {
  var t = e._init;
  return t(e._payload);
}
function Gh(e) {
  function t(p, h) {
    if (e) {
      var y = p.deletions;
      y === null ? ((p.deletions = [h]), (p.flags |= 16)) : y.push(h);
    }
  }
  function n(p, h) {
    if (!e) return null;
    for (; h !== null; ) (t(p, h), (h = h.sibling));
    return null;
  }
  function r(p, h) {
    for (p = new Map(); h !== null; )
      (h.key !== null ? p.set(h.key, h) : p.set(h.index, h), (h = h.sibling));
    return p;
  }
  function i(p, h) {
    return ((p = Wt(p, h)), (p.index = 0), (p.sibling = null), p);
  }
  function s(p, h, y) {
    return (
      (p.index = y),
      e
        ? ((y = p.alternate),
          y !== null
            ? ((y = y.index), y < h ? ((p.flags |= 2), h) : y)
            : ((p.flags |= 2), h))
        : ((p.flags |= 1048576), h)
    );
  }
  function o(p) {
    return (e && p.alternate === null && (p.flags |= 2), p);
  }
  function a(p, h, y, x) {
    return h === null || h.tag !== 6
      ? ((h = Fo(y, p.mode, x)), (h.return = p), h)
      : ((h = i(h, y)), (h.return = p), h);
  }
  function l(p, h, y, x) {
    var S = y.type;
    return S === En
      ? c(p, h, y.props.children, x, y.key)
      : h !== null &&
          (h.elementType === S ||
            (typeof S == "object" &&
              S !== null &&
              S.$$typeof === Nt &&
              Lc(S) === h.type))
        ? ((x = i(h, y.props)), (x.ref = dr(p, h, y)), (x.return = p), x)
        : ((x = es(y.type, y.key, y.props, null, p.mode, x)),
          (x.ref = dr(p, h, y)),
          (x.return = p),
          x);
  }
  function u(p, h, y, x) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== y.containerInfo ||
      h.stateNode.implementation !== y.implementation
      ? ((h = zo(y, p.mode, x)), (h.return = p), h)
      : ((h = i(h, y.children || [])), (h.return = p), h);
  }
  function c(p, h, y, x, S) {
    return h === null || h.tag !== 7
      ? ((h = fn(y, p.mode, x, S)), (h.return = p), h)
      : ((h = i(h, y)), (h.return = p), h);
  }
  function f(p, h, y) {
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return ((h = Fo("" + h, p.mode, y)), (h.return = p), h);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case xi:
          return (
            (y = es(h.type, h.key, h.props, null, p.mode, y)),
            (y.ref = dr(p, null, h)),
            (y.return = p),
            y
          );
        case Cn:
          return ((h = zo(h, p.mode, y)), (h.return = p), h);
        case Nt:
          var x = h._init;
          return f(p, x(h._payload), y);
      }
      if (gr(h) || ar(h))
        return ((h = fn(h, p.mode, y, null)), (h.return = p), h);
      Vi(p, h);
    }
    return null;
  }
  function d(p, h, y, x) {
    var S = h !== null ? h.key : null;
    if ((typeof y == "string" && y !== "") || typeof y == "number")
      return S !== null ? null : a(p, h, "" + y, x);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case xi:
          return y.key === S ? l(p, h, y, x) : null;
        case Cn:
          return y.key === S ? u(p, h, y, x) : null;
        case Nt:
          return ((S = y._init), d(p, h, S(y._payload), x));
      }
      if (gr(y) || ar(y)) return S !== null ? null : c(p, h, y, x, null);
      Vi(p, y);
    }
    return null;
  }
  function m(p, h, y, x, S) {
    if ((typeof x == "string" && x !== "") || typeof x == "number")
      return ((p = p.get(y) || null), a(h, p, "" + x, S));
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case xi:
          return (
            (p = p.get(x.key === null ? y : x.key) || null),
            l(h, p, x, S)
          );
        case Cn:
          return (
            (p = p.get(x.key === null ? y : x.key) || null),
            u(h, p, x, S)
          );
        case Nt:
          var M = x._init;
          return m(p, h, y, M(x._payload), S);
      }
      if (gr(x) || ar(x)) return ((p = p.get(y) || null), c(h, p, x, S, null));
      Vi(h, x);
    }
    return null;
  }
  function g(p, h, y, x) {
    for (
      var S = null, M = null, A = h, T = (h = 0), j = null;
      A !== null && T < y.length;
      T++
    ) {
      A.index > T ? ((j = A), (A = null)) : (j = A.sibling);
      var P = d(p, A, y[T], x);
      if (P === null) {
        A === null && (A = j);
        break;
      }
      (e && A && P.alternate === null && t(p, A),
        (h = s(P, h, T)),
        M === null ? (S = P) : (M.sibling = P),
        (M = P),
        (A = j));
    }
    if (T === y.length) return (n(p, A), X && tn(p, T), S);
    if (A === null) {
      for (; T < y.length; T++)
        ((A = f(p, y[T], x)),
          A !== null &&
            ((h = s(A, h, T)),
            M === null ? (S = A) : (M.sibling = A),
            (M = A)));
      return (X && tn(p, T), S);
    }
    for (A = r(p, A); T < y.length; T++)
      ((j = m(A, p, T, y[T], x)),
        j !== null &&
          (e && j.alternate !== null && A.delete(j.key === null ? T : j.key),
          (h = s(j, h, T)),
          M === null ? (S = j) : (M.sibling = j),
          (M = j)));
    return (
      e &&
        A.forEach(function (I) {
          return t(p, I);
        }),
      X && tn(p, T),
      S
    );
  }
  function w(p, h, y, x) {
    var S = ar(y);
    if (typeof S != "function") throw Error(C(150));
    if (((y = S.call(y)), y == null)) throw Error(C(151));
    for (
      var M = (S = null), A = h, T = (h = 0), j = null, P = y.next();
      A !== null && !P.done;
      T++, P = y.next()
    ) {
      A.index > T ? ((j = A), (A = null)) : (j = A.sibling);
      var I = d(p, A, P.value, x);
      if (I === null) {
        A === null && (A = j);
        break;
      }
      (e && A && I.alternate === null && t(p, A),
        (h = s(I, h, T)),
        M === null ? (S = I) : (M.sibling = I),
        (M = I),
        (A = j));
    }
    if (P.done) return (n(p, A), X && tn(p, T), S);
    if (A === null) {
      for (; !P.done; T++, P = y.next())
        ((P = f(p, P.value, x)),
          P !== null &&
            ((h = s(P, h, T)),
            M === null ? (S = P) : (M.sibling = P),
            (M = P)));
      return (X && tn(p, T), S);
    }
    for (A = r(p, A); !P.done; T++, P = y.next())
      ((P = m(A, p, T, P.value, x)),
        P !== null &&
          (e && P.alternate !== null && A.delete(P.key === null ? T : P.key),
          (h = s(P, h, T)),
          M === null ? (S = P) : (M.sibling = P),
          (M = P)));
    return (
      e &&
        A.forEach(function (Y) {
          return t(p, Y);
        }),
      X && tn(p, T),
      S
    );
  }
  function k(p, h, y, x) {
    if (
      (typeof y == "object" &&
        y !== null &&
        y.type === En &&
        y.key === null &&
        (y = y.props.children),
      typeof y == "object" && y !== null)
    ) {
      switch (y.$$typeof) {
        case xi:
          e: {
            for (var S = y.key, M = h; M !== null; ) {
              if (M.key === S) {
                if (((S = y.type), S === En)) {
                  if (M.tag === 7) {
                    (n(p, M.sibling),
                      (h = i(M, y.props.children)),
                      (h.return = p),
                      (p = h));
                    break e;
                  }
                } else if (
                  M.elementType === S ||
                  (typeof S == "object" &&
                    S !== null &&
                    S.$$typeof === Nt &&
                    Lc(S) === M.type)
                ) {
                  (n(p, M.sibling),
                    (h = i(M, y.props)),
                    (h.ref = dr(p, M, y)),
                    (h.return = p),
                    (p = h));
                  break e;
                }
                n(p, M);
                break;
              } else t(p, M);
              M = M.sibling;
            }
            y.type === En
              ? ((h = fn(y.props.children, p.mode, x, y.key)),
                (h.return = p),
                (p = h))
              : ((x = es(y.type, y.key, y.props, null, p.mode, x)),
                (x.ref = dr(p, h, y)),
                (x.return = p),
                (p = x));
          }
          return o(p);
        case Cn:
          e: {
            for (M = y.key; h !== null; ) {
              if (h.key === M)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === y.containerInfo &&
                  h.stateNode.implementation === y.implementation
                ) {
                  (n(p, h.sibling),
                    (h = i(h, y.children || [])),
                    (h.return = p),
                    (p = h));
                  break e;
                } else {
                  n(p, h);
                  break;
                }
              else t(p, h);
              h = h.sibling;
            }
            ((h = zo(y, p.mode, x)), (h.return = p), (p = h));
          }
          return o(p);
        case Nt:
          return ((M = y._init), k(p, h, M(y._payload), x));
      }
      if (gr(y)) return g(p, h, y, x);
      if (ar(y)) return w(p, h, y, x);
      Vi(p, y);
    }
    return (typeof y == "string" && y !== "") || typeof y == "number"
      ? ((y = "" + y),
        h !== null && h.tag === 6
          ? (n(p, h.sibling), (h = i(h, y)), (h.return = p), (p = h))
          : (n(p, h), (h = Fo(y, p.mode, x)), (h.return = p), (p = h)),
        o(p))
      : n(p, h);
  }
  return k;
}
var Yn = Gh(!0),
  Yh = Gh(!1),
  Ss = Yt(null),
  ks = null,
  Dn = null,
  Xl = null;
function Gl() {
  Xl = Dn = ks = null;
}
function Yl(e) {
  var t = Ss.current;
  (K(Ss), (e._currentValue = t));
}
function Da(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function $n(e, t) {
  ((ks = e),
    (Xl = Dn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Me = !0), (e.firstContext = null)));
}
function Ke(e) {
  var t = e._currentValue;
  if (Xl !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Dn === null)) {
      if (ks === null) throw Error(C(308));
      ((Dn = e), (ks.dependencies = { lanes: 0, firstContext: e }));
    } else Dn = Dn.next = e;
  return t;
}
var on = null;
function bl(e) {
  on === null ? (on = [e]) : on.push(e);
}
function bh(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), bl(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    kt(e, r)
  );
}
function kt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var At = !1;
function Ql(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Qh(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function xt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Ot(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), z & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      kt(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), bl(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    kt(e, n)
  );
}
function Yi(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _l(e, n));
  }
}
function jc(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (s === null ? (i = s = o) : (s = s.next = o), (n = n.next));
      } while (n !== null);
      s === null ? (i = s = t) : (s = s.next = t);
    } else i = s = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function Ts(e, t, n, r) {
  var i = e.updateQueue;
  At = !1;
  var s = i.firstBaseUpdate,
    o = i.lastBaseUpdate,
    a = i.shared.pending;
  if (a !== null) {
    i.shared.pending = null;
    var l = a,
      u = l.next;
    ((l.next = null), o === null ? (s = u) : (o.next = u), (o = l));
    var c = e.alternate;
    c !== null &&
      ((c = c.updateQueue),
      (a = c.lastBaseUpdate),
      a !== o &&
        (a === null ? (c.firstBaseUpdate = u) : (a.next = u),
        (c.lastBaseUpdate = l)));
  }
  if (s !== null) {
    var f = i.baseState;
    ((o = 0), (c = u = l = null), (a = s));
    do {
      var d = a.lane,
        m = a.eventTime;
      if ((r & d) === d) {
        c !== null &&
          (c = c.next =
            {
              eventTime: m,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var g = e,
            w = a;
          switch (((d = t), (m = n), w.tag)) {
            case 1:
              if (((g = w.payload), typeof g == "function")) {
                f = g.call(m, f, d);
                break e;
              }
              f = g;
              break e;
            case 3:
              g.flags = (g.flags & -65537) | 128;
            case 0:
              if (
                ((g = w.payload),
                (d = typeof g == "function" ? g.call(m, f, d) : g),
                d == null)
              )
                break e;
              f = Z({}, f, d);
              break e;
            case 2:
              At = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (d = i.effects),
          d === null ? (i.effects = [a]) : d.push(a));
      } else
        ((m = {
          eventTime: m,
          lane: d,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          c === null ? ((u = c = m), (l = f)) : (c = c.next = m),
          (o |= d));
      if (((a = a.next), a === null)) {
        if (((a = i.shared.pending), a === null)) break;
        ((d = a),
          (a = d.next),
          (d.next = null),
          (i.lastBaseUpdate = d),
          (i.shared.pending = null));
      }
    } while (!0);
    if (
      (c === null && (l = f),
      (i.baseState = l),
      (i.firstBaseUpdate = u),
      (i.lastBaseUpdate = c),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((o |= i.lane), (i = i.next));
      while (i !== t);
    } else s === null && (i.shared.lanes = 0);
    ((gn |= o), (e.lanes = o), (e.memoizedState = f));
  }
}
function Dc(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function"))
          throw Error(C(191, i));
        i.call(r);
      }
    }
}
var ui = {},
  ht = Yt(ui),
  Yr = Yt(ui),
  br = Yt(ui);
function an(e) {
  if (e === ui) throw Error(C(174));
  return e;
}
function Zl(e, t) {
  switch ((U(br, t), U(Yr, e), U(ht, ui), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ha(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = ha(t, e)));
  }
  (K(ht), U(ht, t));
}
function bn() {
  (K(ht), K(Yr), K(br));
}
function Zh(e) {
  an(br.current);
  var t = an(ht.current),
    n = ha(t, e.type);
  t !== n && (U(Yr, e), U(ht, n));
}
function ql(e) {
  Yr.current === e && (K(ht), K(Yr));
}
var b = Yt(0);
function Cs(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Lo = [];
function Jl() {
  for (var e = 0; e < Lo.length; e++)
    Lo[e]._workInProgressVersionPrimary = null;
  Lo.length = 0;
}
var bi = Ct.ReactCurrentDispatcher,
  jo = Ct.ReactCurrentBatchConfig,
  yn = 0,
  Q = null,
  se = null,
  ue = null,
  Es = !1,
  Mr = !1,
  Qr = 0,
  _0 = 0;
function pe() {
  throw Error(C(321));
}
function eu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!st(e[n], t[n])) return !1;
  return !0;
}
function tu(e, t, n, r, i, s) {
  if (
    ((yn = s),
    (Q = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (bi.current = e === null || e.memoizedState === null ? O0 : B0),
    (e = n(r, i)),
    Mr)
  ) {
    s = 0;
    do {
      if (((Mr = !1), (Qr = 0), 25 <= s)) throw Error(C(301));
      ((s += 1),
        (ue = se = null),
        (t.updateQueue = null),
        (bi.current = U0),
        (e = n(r, i)));
    } while (Mr);
  }
  if (
    ((bi.current = Ps),
    (t = se !== null && se.next !== null),
    (yn = 0),
    (ue = se = Q = null),
    (Es = !1),
    t)
  )
    throw Error(C(300));
  return e;
}
function nu() {
  var e = Qr !== 0;
  return ((Qr = 0), e);
}
function lt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (ue === null ? (Q.memoizedState = ue = e) : (ue = ue.next = e), ue);
}
function Xe() {
  if (se === null) {
    var e = Q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = se.next;
  var t = ue === null ? Q.memoizedState : ue.next;
  if (t !== null) ((ue = t), (se = e));
  else {
    if (e === null) throw Error(C(310));
    ((se = e),
      (e = {
        memoizedState: se.memoizedState,
        baseState: se.baseState,
        baseQueue: se.baseQueue,
        queue: se.queue,
        next: null,
      }),
      ue === null ? (Q.memoizedState = ue = e) : (ue = ue.next = e));
  }
  return ue;
}
function Zr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Do(e) {
  var t = Xe(),
    n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = se,
    i = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (i !== null) {
      var o = i.next;
      ((i.next = s.next), (s.next = o));
    }
    ((r.baseQueue = i = s), (n.pending = null));
  }
  if (i !== null) {
    ((s = i.next), (r = r.baseState));
    var a = (o = null),
      l = null,
      u = s;
    do {
      var c = u.lane;
      if ((yn & c) === c)
        (l !== null &&
          (l = l.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
      else {
        var f = {
          lane: c,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (l === null ? ((a = l = f), (o = r)) : (l = l.next = f),
          (Q.lanes |= c),
          (gn |= c));
      }
      u = u.next;
    } while (u !== null && u !== s);
    (l === null ? (o = r) : (l.next = a),
      st(r, t.memoizedState) || (Me = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = l),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((s = i.lane), (Q.lanes |= s), (gn |= s), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ro(e) {
  var t = Xe(),
    n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    s = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = (i = i.next);
    do ((s = e(s, o.action)), (o = o.next));
    while (o !== i);
    (st(s, t.memoizedState) || (Me = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s));
  }
  return [s, r];
}
function qh() {}
function Jh(e, t) {
  var n = Q,
    r = Xe(),
    i = t(),
    s = !st(r.memoizedState, i);
  if (
    (s && ((r.memoizedState = i), (Me = !0)),
    (r = r.queue),
    ru(np.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (ue !== null && ue.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      qr(9, tp.bind(null, n, r, i, t), void 0, null),
      ce === null)
    )
      throw Error(C(349));
    yn & 30 || ep(n, t, i);
  }
  return i;
}
function ep(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function tp(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), rp(t) && ip(e));
}
function np(e, t, n) {
  return n(function () {
    rp(t) && ip(e);
  });
}
function rp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function ip(e) {
  var t = kt(e, 1);
  t !== null && rt(t, e, 1, -1);
}
function Rc(e) {
  var t = lt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = z0.bind(null, Q, e)),
    [t.memoizedState, e]
  );
}
function qr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = Q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Q.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function sp() {
  return Xe().memoizedState;
}
function Qi(e, t, n, r) {
  var i = lt();
  ((Q.flags |= e),
    (i.memoizedState = qr(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Qs(e, t, n, r) {
  var i = Xe();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (se !== null) {
    var o = se.memoizedState;
    if (((s = o.destroy), r !== null && eu(r, o.deps))) {
      i.memoizedState = qr(t, n, s, r);
      return;
    }
  }
  ((Q.flags |= e), (i.memoizedState = qr(1 | t, n, s, r)));
}
function _c(e, t) {
  return Qi(8390656, 8, e, t);
}
function ru(e, t) {
  return Qs(2048, 8, e, t);
}
function op(e, t) {
  return Qs(4, 2, e, t);
}
function ap(e, t) {
  return Qs(4, 4, e, t);
}
function lp(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function up(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Qs(4, 4, lp.bind(null, t, e), n)
  );
}
function iu() {}
function cp(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eu(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function fp(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eu(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function dp(e, t, n) {
  return yn & 21
    ? (st(n, t) || ((n = gh()), (Q.lanes |= n), (gn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Me = !0)), (e.memoizedState = n));
}
function I0(e, t) {
  var n = O;
  ((O = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = jo.transition;
  jo.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((O = n), (jo.transition = r));
  }
}
function hp() {
  return Xe().memoizedState;
}
function F0(e, t, n) {
  var r = Ut(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    pp(e))
  )
    mp(t, n);
  else if (((n = bh(e, t, n, r)), n !== null)) {
    var i = ke();
    (rt(n, e, r, i), yp(n, t, r));
  }
}
function z0(e, t, n) {
  var r = Ut(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (pp(e)) mp(t, i);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var o = t.lastRenderedState,
          a = s(o, n);
        if (((i.hasEagerState = !0), (i.eagerState = a), st(a, o))) {
          var l = t.interleaved;
          (l === null
            ? ((i.next = i), bl(t))
            : ((i.next = l.next), (l.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {
      } finally {
      }
    ((n = bh(e, t, i, r)),
      n !== null && ((i = ke()), rt(n, e, r, i), yp(n, t, r)));
  }
}
function pp(e) {
  var t = e.alternate;
  return e === Q || (t !== null && t === Q);
}
function mp(e, t) {
  Mr = Es = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function yp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _l(e, n));
  }
}
var Ps = {
    readContext: Ke,
    useCallback: pe,
    useContext: pe,
    useEffect: pe,
    useImperativeHandle: pe,
    useInsertionEffect: pe,
    useLayoutEffect: pe,
    useMemo: pe,
    useReducer: pe,
    useRef: pe,
    useState: pe,
    useDebugValue: pe,
    useDeferredValue: pe,
    useTransition: pe,
    useMutableSource: pe,
    useSyncExternalStore: pe,
    useId: pe,
    unstable_isNewReconciler: !1,
  },
  O0 = {
    readContext: Ke,
    useCallback: function (e, t) {
      return ((lt().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ke,
    useEffect: _c,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Qi(4194308, 4, lp.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Qi(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Qi(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = lt();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = lt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = F0.bind(null, Q, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = lt();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: Rc,
    useDebugValue: iu,
    useDeferredValue: function (e) {
      return (lt().memoizedState = e);
    },
    useTransition: function () {
      var e = Rc(!1),
        t = e[0];
      return ((e = I0.bind(null, e[1])), (lt().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = Q,
        i = lt();
      if (X) {
        if (n === void 0) throw Error(C(407));
        n = n();
      } else {
        if (((n = t()), ce === null)) throw Error(C(349));
        yn & 30 || ep(r, t, n);
      }
      i.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (i.queue = s),
        _c(np.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        qr(9, tp.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = lt(),
        t = ce.identifierPrefix;
      if (X) {
        var n = vt,
          r = gt;
        ((n = (r & ~(1 << (32 - nt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Qr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = _0++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  B0 = {
    readContext: Ke,
    useCallback: cp,
    useContext: Ke,
    useEffect: ru,
    useImperativeHandle: up,
    useInsertionEffect: op,
    useLayoutEffect: ap,
    useMemo: fp,
    useReducer: Do,
    useRef: sp,
    useState: function () {
      return Do(Zr);
    },
    useDebugValue: iu,
    useDeferredValue: function (e) {
      var t = Xe();
      return dp(t, se.memoizedState, e);
    },
    useTransition: function () {
      var e = Do(Zr)[0],
        t = Xe().memoizedState;
      return [e, t];
    },
    useMutableSource: qh,
    useSyncExternalStore: Jh,
    useId: hp,
    unstable_isNewReconciler: !1,
  },
  U0 = {
    readContext: Ke,
    useCallback: cp,
    useContext: Ke,
    useEffect: ru,
    useImperativeHandle: up,
    useInsertionEffect: op,
    useLayoutEffect: ap,
    useMemo: fp,
    useReducer: Ro,
    useRef: sp,
    useState: function () {
      return Ro(Zr);
    },
    useDebugValue: iu,
    useDeferredValue: function (e) {
      var t = Xe();
      return se === null ? (t.memoizedState = e) : dp(t, se.memoizedState, e);
    },
    useTransition: function () {
      var e = Ro(Zr)[0],
        t = Xe().memoizedState;
      return [e, t];
    },
    useMutableSource: qh,
    useSyncExternalStore: Jh,
    useId: hp,
    unstable_isNewReconciler: !1,
  };
function qe(e, t) {
  if (e && e.defaultProps) {
    ((t = Z({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ra(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : Z({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Zs = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? wn(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ke(),
      i = Ut(e),
      s = xt(r, i);
    ((s.payload = t),
      n != null && (s.callback = n),
      (t = Ot(e, s, i)),
      t !== null && (rt(t, e, i, r), Yi(t, e, i)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ke(),
      i = Ut(e),
      s = xt(r, i);
    ((s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = Ot(e, s, i)),
      t !== null && (rt(t, e, i, r), Yi(t, e, i)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ke(),
      r = Ut(e),
      i = xt(n, r);
    ((i.tag = 2),
      t != null && (i.callback = t),
      (t = Ot(e, i, r)),
      t !== null && (rt(t, e, r, n), Yi(t, e, r)));
  },
};
function Ic(e, t, n, r, i, s, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Hr(n, r) || !Hr(i, s)
        : !0
  );
}
function gp(e, t, n) {
  var r = !1,
    i = Ht,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = Ke(s))
      : ((i = Ae(t) ? pn : ge.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? Xn(e, i) : Ht)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Zs),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function Fc(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Zs.enqueueReplaceState(t, t.state, null));
}
function _a(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), Ql(e));
  var s = t.contextType;
  (typeof s == "object" && s !== null
    ? (i.context = Ke(s))
    : ((s = Ae(t) ? pn : ge.current), (i.context = Xn(e, s))),
    (i.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (Ra(e, t, s, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" &&
        i.UNSAFE_componentWillMount(),
      t !== i.state && Zs.enqueueReplaceState(i, i.state, null),
      Ts(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308));
}
function Qn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += mg(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (s) {
    i =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function _o(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ia(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var W0 = typeof WeakMap == "function" ? WeakMap : Map;
function vp(e, t, n) {
  ((n = xt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (Ns || ((Ns = !0), (Xa = r)), Ia(e, t));
    }),
    n
  );
}
function xp(e, t, n) {
  ((n = xt(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        Ia(e, t);
      }));
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        (Ia(e, t),
          typeof r != "function" &&
            (Bt === null ? (Bt = new Set([this])) : Bt.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: o !== null ? o : "",
        });
      }),
    n
  );
}
function zc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new W0();
    var i = new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = nv.bind(null, e, t, n)), t.then(e, e));
}
function Oc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Bc(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = xt(-1, 1)), (t.tag = 2), Ot(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var $0 = Ct.ReactCurrentOwner,
  Me = !1;
function xe(e, t, n, r) {
  t.child = e === null ? Yh(t, null, n, r) : Yn(t, e.child, n, r);
}
function Uc(e, t, n, r, i) {
  n = n.render;
  var s = t.ref;
  return (
    $n(t, i),
    (r = tu(e, t, n, r, s, i)),
    (n = nu()),
    e !== null && !Me
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        Tt(e, t, i))
      : (X && n && $l(t), (t.flags |= 1), xe(e, t, r, i), t.child)
  );
}
function Wc(e, t, n, r, i) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !du(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), wp(e, t, s, r, i))
      : ((e = es(n.type, null, r, t, t.mode, i)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & i))) {
    var o = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Hr), n(o, r) && e.ref === t.ref)
    )
      return Tt(e, t, i);
  }
  return (
    (t.flags |= 1),
    (e = Wt(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function wp(e, t, n, r, i) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (Hr(s, r) && e.ref === t.ref)
      if (((Me = !1), (t.pendingProps = r = s), (e.lanes & i) !== 0))
        e.flags & 131072 && (Me = !0);
      else return ((t.lanes = e.lanes), Tt(e, t, i));
  }
  return Fa(e, t, n, r, i);
}
function Sp(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        U(_n, De),
        (De |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          U(_n, De),
          (De |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = s !== null ? s.baseLanes : n),
        U(_n, De),
        (De |= r));
    }
  else
    (s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      U(_n, De),
      (De |= r));
  return (xe(e, t, i, n), t.child);
}
function kp(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Fa(e, t, n, r, i) {
  var s = Ae(n) ? pn : ge.current;
  return (
    (s = Xn(t, s)),
    $n(t, i),
    (n = tu(e, t, n, r, s, i)),
    (r = nu()),
    e !== null && !Me
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~i),
        Tt(e, t, i))
      : (X && r && $l(t), (t.flags |= 1), xe(e, t, n, i), t.child)
  );
}
function $c(e, t, n, r, i) {
  if (Ae(n)) {
    var s = !0;
    vs(t);
  } else s = !1;
  if (($n(t, i), t.stateNode === null))
    (Zi(e, t), gp(t, n, r), _a(t, n, r, i), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      a = t.memoizedProps;
    o.props = a;
    var l = o.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = Ke(u))
      : ((u = Ae(n) ? pn : ge.current), (u = Xn(t, u)));
    var c = n.getDerivedStateFromProps,
      f =
        typeof c == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== r || l !== u) && Fc(t, o, r, u)),
      (At = !1));
    var d = t.memoizedState;
    ((o.state = d),
      Ts(t, r, o, i),
      (l = t.memoizedState),
      a !== r || d !== l || Ne.current || At
        ? (typeof c == "function" && (Ra(t, n, c, r), (l = t.memoizedState)),
          (a = At || Ic(t, n, a, r, d, l, u))
            ? (f ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" &&
                  o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" &&
                  o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = l)),
          (o.props = r),
          (o.state = l),
          (o.context = u),
          (r = a))
        : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((o = t.stateNode),
      Qh(e, t),
      (a = t.memoizedProps),
      (u = t.type === t.elementType ? a : qe(t.type, a)),
      (o.props = u),
      (f = t.pendingProps),
      (d = o.context),
      (l = n.contextType),
      typeof l == "object" && l !== null
        ? (l = Ke(l))
        : ((l = Ae(n) ? pn : ge.current), (l = Xn(t, l))));
    var m = n.getDerivedStateFromProps;
    ((c =
      typeof m == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== f || d !== l) && Fc(t, o, r, l)),
      (At = !1),
      (d = t.memoizedState),
      (o.state = d),
      Ts(t, r, o, i));
    var g = t.memoizedState;
    a !== f || d !== g || Ne.current || At
      ? (typeof m == "function" && (Ra(t, n, m, r), (g = t.memoizedState)),
        (u = At || Ic(t, n, u, r, d, g, l) || !1)
          ? (c ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" &&
                o.componentWillUpdate(r, g, l),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, g, l)),
            typeof o.componentDidUpdate == "function" && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (a === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = g)),
        (o.props = r),
        (o.state = g),
        (o.context = l),
        (r = u))
      : (typeof o.componentDidUpdate != "function" ||
          (a === e.memoizedProps && d === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && d === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return za(e, t, n, r, s, i);
}
function za(e, t, n, r, i, s) {
  kp(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (i && Nc(t, n, !1), Tt(e, t, s));
  ((r = t.stateNode), ($0.current = t));
  var a =
    o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = Yn(t, e.child, null, s)), (t.child = Yn(t, null, a, s)))
      : xe(e, t, a, s),
    (t.memoizedState = r.state),
    i && Nc(t, n, !0),
    t.child
  );
}
function Tp(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? Mc(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Mc(e, t.context, !1),
    Zl(e, t.containerInfo));
}
function Hc(e, t, n, r, i) {
  return (Gn(), Kl(i), (t.flags |= 256), xe(e, t, n, r), t.child);
}
var Oa = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ba(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Cp(e, t, n) {
  var r = t.pendingProps,
    i = b.current,
    s = !1,
    o = (t.flags & 128) !== 0,
    a;
  if (
    ((a = o) ||
      (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (i |= 1),
    U(b, i & 1),
    e === null)
  )
    return (
      ja(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (o = { mode: "hidden", children: o }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = o))
                : (s = eo(o, r, 0, null)),
              (e = fn(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = Ba(n)),
              (t.memoizedState = Oa),
              e)
            : su(t, o))
    );
  if (((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
    return H0(e, t, o, r, a, i, n);
  if (s) {
    ((s = r.fallback), (o = t.mode), (i = e.child), (a = i.sibling));
    var l = { mode: "hidden", children: r.children };
    return (
      !(o & 1) && t.child !== i
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = l),
          (t.deletions = null))
        : ((r = Wt(i, l)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      a !== null ? (s = Wt(a, s)) : ((s = fn(s, o, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? Ba(n)
          : {
              baseLanes: o.baseLanes | n,
              cachePool: null,
              transitions: o.transitions,
            }),
      (s.memoizedState = o),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = Oa),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = Wt(s, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function su(e, t) {
  return (
    (t = eo({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Li(e, t, n, r) {
  return (
    r !== null && Kl(r),
    Yn(t, e.child, null, n),
    (e = su(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function H0(e, t, n, r, i, s, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = _o(Error(C(422)))), Li(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((s = r.fallback),
          (i = t.mode),
          (r = eo({ mode: "visible", children: r.children }, i, 0, null)),
          (s = fn(s, i, o, null)),
          (s.flags |= 2),
          (r.return = t),
          (s.return = t),
          (r.sibling = s),
          (t.child = r),
          t.mode & 1 && Yn(t, e.child, null, o),
          (t.child.memoizedState = Ba(o)),
          (t.memoizedState = Oa),
          s);
  if (!(t.mode & 1)) return Li(e, t, o, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
    return (
      (r = a),
      (s = Error(C(419))),
      (r = _o(s, r, void 0)),
      Li(e, t, o, r)
    );
  }
  if (((a = (o & e.childLanes) !== 0), Me || a)) {
    if (((r = ce), r !== null)) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = i & (r.suspendedLanes | o) ? 0 : i),
        i !== 0 &&
          i !== s.retryLane &&
          ((s.retryLane = i), kt(e, i), rt(r, e, i, -1)));
    }
    return (fu(), (r = _o(Error(C(421)))), Li(e, t, o, r));
  }
  return i.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = rv.bind(null, e)),
      (i._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (Re = zt(i.nextSibling)),
      (_e = t),
      (X = !0),
      (et = null),
      e !== null &&
        ((Be[Ue++] = gt),
        (Be[Ue++] = vt),
        (Be[Ue++] = mn),
        (gt = e.id),
        (vt = e.overflow),
        (mn = t)),
      (t = su(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Kc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), Da(e.return, t, n));
}
function Io(e, t, n, r, i) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = i));
}
function Ep(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    s = r.tail;
  if ((xe(e, t, r.children, n), (r = b.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Kc(e, n, t);
        else if (e.tag === 19) Kc(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((U(b, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; )
          ((e = n.alternate),
            e !== null && Cs(e) === null && (i = n),
            (n = n.sibling));
        ((n = i),
          n === null
            ? ((i = t.child), (t.child = null))
            : ((i = n.sibling), (n.sibling = null)),
          Io(t, !1, i, n, s));
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (((e = i.alternate), e !== null && Cs(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        Io(t, !0, n, null, s);
        break;
      case "together":
        Io(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Zi(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Tt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (gn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(C(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Wt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Wt(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function K0(e, t, n) {
  switch (t.tag) {
    case 3:
      (Tp(t), Gn());
      break;
    case 5:
      Zh(t);
      break;
    case 1:
      Ae(t.type) && vs(t);
      break;
    case 4:
      Zl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (U(Ss, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (U(b, b.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Cp(e, t, n)
            : (U(b, b.current & 1),
              (e = Tt(e, t, n)),
              e !== null ? e.sibling : null);
      U(b, b.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Ep(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null &&
          ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        U(b, b.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), Sp(e, t, n));
  }
  return Tt(e, t, n);
}
var Pp, Ua, Mp, Np;
Pp = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
Ua = function () {};
Mp = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    ((e = t.stateNode), an(ht.current));
    var s = null;
    switch (n) {
      case "input":
        ((i = ua(e, i)), (r = ua(e, r)), (s = []));
        break;
      case "select":
        ((i = Z({}, i, { value: void 0 })),
          (r = Z({}, r, { value: void 0 })),
          (s = []));
        break;
      case "textarea":
        ((i = da(e, i)), (r = da(e, r)), (s = []));
        break;
      default:
        typeof i.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = ys);
    }
    pa(n, r);
    var o;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var a = i[u];
          for (o in a) a.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (Fr.hasOwnProperty(u)
              ? s || (s = [])
              : (s = s || []).push(u, null));
    for (u in r) {
      var l = r[u];
      if (
        ((a = i != null ? i[u] : void 0),
        r.hasOwnProperty(u) && l !== a && (l != null || a != null))
      )
        if (u === "style")
          if (a) {
            for (o in a)
              !a.hasOwnProperty(o) ||
                (l && l.hasOwnProperty(o)) ||
                (n || (n = {}), (n[o] = ""));
            for (o in l)
              l.hasOwnProperty(o) &&
                a[o] !== l[o] &&
                (n || (n = {}), (n[o] = l[o]));
          } else (n || (s || (s = []), s.push(u, n)), (n = l));
        else
          u === "dangerouslySetInnerHTML"
            ? ((l = l ? l.__html : void 0),
              (a = a ? a.__html : void 0),
              l != null && a !== l && (s = s || []).push(u, l))
            : u === "children"
              ? (typeof l != "string" && typeof l != "number") ||
                (s = s || []).push(u, "" + l)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (Fr.hasOwnProperty(u)
                  ? (l != null && u === "onScroll" && W("scroll", e),
                    s || a === l || (s = []))
                  : (s = s || []).push(u, l));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Np = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function hr(e, t) {
  if (!X)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function me(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null; )
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function X0(e, t, n) {
  var r = t.pendingProps;
  switch ((Hl(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (me(t), null);
    case 1:
      return (Ae(t.type) && gs(), me(t), null);
    case 3:
      return (
        (r = t.stateNode),
        bn(),
        K(Ne),
        K(ge),
        Jl(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Ai(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), et !== null && (ba(et), (et = null)))),
        Ua(e, t),
        me(t),
        null
      );
    case 5:
      ql(t);
      var i = an(br.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Mp(e, t, n, r, i),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(C(166));
          return (me(t), null);
        }
        if (((e = an(ht.current)), Ai(t))) {
          ((r = t.stateNode), (n = t.type));
          var s = t.memoizedProps;
          switch (((r[ft] = t), (r[Gr] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (W("cancel", r), W("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              W("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < xr.length; i++) W(xr[i], r);
              break;
            case "source":
              W("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (W("error", r), W("load", r));
              break;
            case "details":
              W("toggle", r);
              break;
            case "input":
              (ec(r, s), W("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!s.multiple }),
                W("invalid", r));
              break;
            case "textarea":
              (nc(r, s), W("invalid", r));
          }
          (pa(n, s), (i = null));
          for (var o in s)
            if (s.hasOwnProperty(o)) {
              var a = s[o];
              o === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ni(r.textContent, a, e),
                    (i = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ni(r.textContent, a, e),
                    (i = ["children", "" + a]))
                : Fr.hasOwnProperty(o) &&
                  a != null &&
                  o === "onScroll" &&
                  W("scroll", r);
            }
          switch (n) {
            case "input":
              (wi(r), tc(r, s, !0));
              break;
            case "textarea":
              (wi(r), rc(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = ys);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = nh(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = o.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === "select" &&
                      ((o = e),
                      r.multiple
                        ? (o.multiple = !0)
                        : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[ft] = t),
            (e[Gr] = r),
            Pp(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = ma(n, r)), n)) {
              case "dialog":
                (W("cancel", e), W("close", e), (i = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (W("load", e), (i = r));
                break;
              case "video":
              case "audio":
                for (i = 0; i < xr.length; i++) W(xr[i], e);
                i = r;
                break;
              case "source":
                (W("error", e), (i = r));
                break;
              case "img":
              case "image":
              case "link":
                (W("error", e), W("load", e), (i = r));
                break;
              case "details":
                (W("toggle", e), (i = r));
                break;
              case "input":
                (ec(e, r), (i = ua(e, r)), W("invalid", e));
                break;
              case "option":
                i = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = Z({}, r, { value: void 0 })),
                  W("invalid", e));
                break;
              case "textarea":
                (nc(e, r), (i = da(e, r)), W("invalid", e));
                break;
              default:
                i = r;
            }
            (pa(n, i), (a = i));
            for (s in a)
              if (a.hasOwnProperty(s)) {
                var l = a[s];
                s === "style"
                  ? sh(e, l)
                  : s === "dangerouslySetInnerHTML"
                    ? ((l = l ? l.__html : void 0), l != null && rh(e, l))
                    : s === "children"
                      ? typeof l == "string"
                        ? (n !== "textarea" || l !== "") && zr(e, l)
                        : typeof l == "number" && zr(e, "" + l)
                      : s !== "suppressContentEditableWarning" &&
                        s !== "suppressHydrationWarning" &&
                        s !== "autoFocus" &&
                        (Fr.hasOwnProperty(s)
                          ? l != null && s === "onScroll" && W("scroll", e)
                          : l != null && Al(e, s, l, o));
              }
            switch (n) {
              case "input":
                (wi(e), tc(e, r, !1));
                break;
              case "textarea":
                (wi(e), rc(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + $t(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? On(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      On(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = ys);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (me(t), null);
    case 6:
      if (e && t.stateNode != null) Np(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(C(166));
        if (((n = an(br.current)), an(ht.current), Ai(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[ft] = t),
            (s = r.nodeValue !== n) && ((e = _e), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ni(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ni(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[ft] = t),
            (t.stateNode = r));
      }
      return (me(t), null);
    case 13:
      if (
        (K(b),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (X && Re !== null && t.mode & 1 && !(t.flags & 128))
          (Xh(), Gn(), (t.flags |= 98560), (s = !1));
        else if (((s = Ai(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(C(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(C(317));
            s[ft] = t;
          } else
            (Gn(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (me(t), (s = !1));
        } else (et !== null && (ba(et), (et = null)), (s = !0));
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || b.current & 1 ? oe === 0 && (oe = 3) : fu())),
          t.updateQueue !== null && (t.flags |= 4),
          me(t),
          null);
    case 4:
      return (
        bn(),
        Ua(e, t),
        e === null && Kr(t.stateNode.containerInfo),
        me(t),
        null
      );
    case 10:
      return (Yl(t.type._context), me(t), null);
    case 17:
      return (Ae(t.type) && gs(), me(t), null);
    case 19:
      if ((K(b), (s = t.memoizedState), s === null)) return (me(t), null);
      if (((r = (t.flags & 128) !== 0), (o = s.rendering), o === null))
        if (r) hr(s, !1);
        else {
          if (oe !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((o = Cs(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    hr(s, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (o = s.alternate),
                    o === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = o.childLanes),
                        (s.lanes = o.lanes),
                        (s.child = o.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = o.memoizedProps),
                        (s.memoizedState = o.memoizedState),
                        (s.updateQueue = o.updateQueue),
                        (s.type = o.type),
                        (e = o.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (U(b, (b.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          s.tail !== null &&
            ee() > Zn &&
            ((t.flags |= 128), (r = !0), hr(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = Cs(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              hr(s, !0),
              s.tail === null && s.tailMode === "hidden" && !o.alternate && !X)
            )
              return (me(t), null);
          } else
            2 * ee() - s.renderingStartTime > Zn &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), hr(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = s.last),
            n !== null ? (n.sibling = o) : (t.child = o),
            (s.last = o));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = ee()),
          (t.sibling = null),
          (n = b.current),
          U(b, r ? (n & 1) | 2 : n & 1),
          t)
        : (me(t), null);
    case 22:
    case 23:
      return (
        cu(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? De & 1073741824 && (me(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : me(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(C(156, t.tag));
}
function G0(e, t) {
  switch ((Hl(t), t.tag)) {
    case 1:
      return (
        Ae(t.type) && gs(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        bn(),
        K(Ne),
        K(ge),
        Jl(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (ql(t), null);
    case 13:
      if ((K(b), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(C(340));
        Gn();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (K(b), null);
    case 4:
      return (bn(), null);
    case 10:
      return (Yl(t.type._context), null);
    case 22:
    case 23:
      return (cu(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var ji = !1,
  ye = !1,
  Y0 = typeof WeakSet == "function" ? WeakSet : Set,
  V = null;
function Rn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        J(e, t, r);
      }
    else n.current = null;
}
function Wa(e, t, n) {
  try {
    n();
  } catch (r) {
    J(e, t, r);
  }
}
var Xc = !1;
function b0(e, t) {
  if (((Ea = hs), (e = Dh()), Wl(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, s.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            a = -1,
            l = -1,
            u = 0,
            c = 0,
            f = e,
            d = null;
          t: for (;;) {
            for (
              var m;
              f !== n || (i !== 0 && f.nodeType !== 3) || (a = o + i),
                f !== s || (r !== 0 && f.nodeType !== 3) || (l = o + r),
                f.nodeType === 3 && (o += f.nodeValue.length),
                (m = f.firstChild) !== null;
            )
              ((d = f), (f = m));
            for (;;) {
              if (f === e) break t;
              if (
                (d === n && ++u === i && (a = o),
                d === s && ++c === r && (l = o),
                (m = f.nextSibling) !== null)
              )
                break;
              ((f = d), (d = f.parentNode));
            }
            f = m;
          }
          n = a === -1 || l === -1 ? null : { start: a, end: l };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Pa = { focusedElem: e, selectionRange: n }, hs = !1, V = t; V !== null; )
    if (((t = V), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (V = e));
    else
      for (; V !== null; ) {
        t = V;
        try {
          var g = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (g !== null) {
                  var w = g.memoizedProps,
                    k = g.memoizedState,
                    p = t.stateNode,
                    h = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? w : qe(t.type, w),
                      k,
                    );
                  p.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var y = t.stateNode.containerInfo;
                y.nodeType === 1
                  ? (y.textContent = "")
                  : y.nodeType === 9 &&
                    y.documentElement &&
                    y.removeChild(y.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(C(163));
            }
        } catch (x) {
          J(t, t.return, x);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (V = e));
          break;
        }
        V = t.return;
      }
  return ((g = Xc), (Xc = !1), g);
}
function Nr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var s = i.destroy;
        ((i.destroy = void 0), s !== void 0 && Wa(t, n, s));
      }
      i = i.next;
    } while (i !== r);
  }
}
function qs(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function $a(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Ap(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), Ap(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[ft], delete t[Gr], delete t[Aa], delete t[L0], delete t[j0])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Vp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Gc(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Vp(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ha(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = ys)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ha(e, t, n), e = e.sibling; e !== null; )
      (Ha(e, t, n), (e = e.sibling));
}
function Ka(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ka(e, t, n), e = e.sibling; e !== null; )
      (Ka(e, t, n), (e = e.sibling));
}
var fe = null,
  Je = !1;
function Et(e, t, n) {
  for (n = n.child; n !== null; ) (Lp(e, t, n), (n = n.sibling));
}
function Lp(e, t, n) {
  if (dt && typeof dt.onCommitFiberUnmount == "function")
    try {
      dt.onCommitFiberUnmount(Hs, n);
    } catch {}
  switch (n.tag) {
    case 5:
      ye || Rn(n, t);
    case 6:
      var r = fe,
        i = Je;
      ((fe = null),
        Et(e, t, n),
        (fe = r),
        (Je = i),
        fe !== null &&
          (Je
            ? ((e = fe),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : fe.removeChild(n.stateNode)));
      break;
    case 18:
      fe !== null &&
        (Je
          ? ((e = fe),
            (n = n.stateNode),
            e.nodeType === 8
              ? Ao(e.parentNode, n)
              : e.nodeType === 1 && Ao(e, n),
            Wr(e))
          : Ao(fe, n.stateNode));
      break;
    case 4:
      ((r = fe),
        (i = Je),
        (fe = n.stateNode.containerInfo),
        (Je = !0),
        Et(e, t, n),
        (fe = r),
        (Je = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !ye &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        i = r = r.next;
        do {
          var s = i,
            o = s.destroy;
          ((s = s.tag),
            o !== void 0 && (s & 2 || s & 4) && Wa(n, t, o),
            (i = i.next));
        } while (i !== r);
      }
      Et(e, t, n);
      break;
    case 1:
      if (
        !ye &&
        (Rn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (a) {
          J(n, t, a);
        }
      Et(e, t, n);
      break;
    case 21:
      Et(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((ye = (r = ye) || n.memoizedState !== null), Et(e, t, n), (ye = r))
        : Et(e, t, n);
      break;
    default:
      Et(e, t, n);
  }
}
function Yc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Y0()),
      t.forEach(function (r) {
        var i = iv.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      }));
  }
}
function be(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e,
          o = t,
          a = o;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              ((fe = a.stateNode), (Je = !1));
              break e;
            case 3:
              ((fe = a.stateNode.containerInfo), (Je = !0));
              break e;
            case 4:
              ((fe = a.stateNode.containerInfo), (Je = !0));
              break e;
          }
          a = a.return;
        }
        if (fe === null) throw Error(C(160));
        (Lp(s, o, i), (fe = null), (Je = !1));
        var l = i.alternate;
        (l !== null && (l.return = null), (i.return = null));
      } catch (u) {
        J(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (jp(t, e), (t = t.sibling));
}
function jp(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((be(t, e), at(e), r & 4)) {
        try {
          (Nr(3, e, e.return), qs(3, e));
        } catch (w) {
          J(e, e.return, w);
        }
        try {
          Nr(5, e, e.return);
        } catch (w) {
          J(e, e.return, w);
        }
      }
      break;
    case 1:
      (be(t, e), at(e), r & 512 && n !== null && Rn(n, n.return));
      break;
    case 5:
      if (
        (be(t, e),
        at(e),
        r & 512 && n !== null && Rn(n, n.return),
        e.flags & 32)
      ) {
        var i = e.stateNode;
        try {
          zr(i, "");
        } catch (w) {
          J(e, e.return, w);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var s = e.memoizedProps,
          o = n !== null ? n.memoizedProps : s,
          a = e.type,
          l = e.updateQueue;
        if (((e.updateQueue = null), l !== null))
          try {
            (a === "input" && s.type === "radio" && s.name != null && eh(i, s),
              ma(a, o));
            var u = ma(a, s);
            for (o = 0; o < l.length; o += 2) {
              var c = l[o],
                f = l[o + 1];
              c === "style"
                ? sh(i, f)
                : c === "dangerouslySetInnerHTML"
                  ? rh(i, f)
                  : c === "children"
                    ? zr(i, f)
                    : Al(i, c, f, u);
            }
            switch (a) {
              case "input":
                ca(i, s);
                break;
              case "textarea":
                th(i, s);
                break;
              case "select":
                var d = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var m = s.value;
                m != null
                  ? On(i, !!s.multiple, m, !1)
                  : d !== !!s.multiple &&
                    (s.defaultValue != null
                      ? On(i, !!s.multiple, s.defaultValue, !0)
                      : On(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[Gr] = s;
          } catch (w) {
            J(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((be(t, e), at(e), r & 4)) {
        if (e.stateNode === null) throw Error(C(162));
        ((i = e.stateNode), (s = e.memoizedProps));
        try {
          i.nodeValue = s;
        } catch (w) {
          J(e, e.return, w);
        }
      }
      break;
    case 3:
      if (
        (be(t, e), at(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          Wr(t.containerInfo);
        } catch (w) {
          J(e, e.return, w);
        }
      break;
    case 4:
      (be(t, e), at(e));
      break;
    case 13:
      (be(t, e),
        at(e),
        (i = e.child),
        i.flags & 8192 &&
          ((s = i.memoizedState !== null),
          (i.stateNode.isHidden = s),
          !s ||
            (i.alternate !== null && i.alternate.memoizedState !== null) ||
            (lu = ee())),
        r & 4 && Yc(e));
      break;
    case 22:
      if (
        ((c = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((ye = (u = ye) || c), be(t, e), (ye = u)) : be(t, e),
        at(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !c && e.mode & 1)
        )
          for (V = e, c = e.child; c !== null; ) {
            for (f = V = c; V !== null; ) {
              switch (((d = V), (m = d.child), d.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Nr(4, d, d.return);
                  break;
                case 1:
                  Rn(d, d.return);
                  var g = d.stateNode;
                  if (typeof g.componentWillUnmount == "function") {
                    ((r = d), (n = d.return));
                    try {
                      ((t = r),
                        (g.props = t.memoizedProps),
                        (g.state = t.memoizedState),
                        g.componentWillUnmount());
                    } catch (w) {
                      J(r, n, w);
                    }
                  }
                  break;
                case 5:
                  Rn(d, d.return);
                  break;
                case 22:
                  if (d.memoizedState !== null) {
                    Qc(f);
                    continue;
                  }
              }
              m !== null ? ((m.return = d), (V = m)) : Qc(f);
            }
            c = c.sibling;
          }
        e: for (c = null, f = e; ; ) {
          if (f.tag === 5) {
            if (c === null) {
              c = f;
              try {
                ((i = f.stateNode),
                  u
                    ? ((s = i.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((a = f.stateNode),
                      (l = f.memoizedProps.style),
                      (o =
                        l != null && l.hasOwnProperty("display")
                          ? l.display
                          : null),
                      (a.style.display = ih("display", o))));
              } catch (w) {
                J(e, e.return, w);
              }
            }
          } else if (f.tag === 6) {
            if (c === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps;
              } catch (w) {
                J(e, e.return, w);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            (c === f && (c = null), (f = f.return));
          }
          (c === f && (c = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      (be(t, e), at(e), r & 4 && Yc(e));
      break;
    case 21:
      break;
    default:
      (be(t, e), at(e));
  }
}
function at(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Vp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(C(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (zr(i, ""), (r.flags &= -33));
          var s = Gc(e);
          Ka(e, s, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            a = Gc(e);
          Ha(e, a, o);
          break;
        default:
          throw Error(C(161));
      }
    } catch (l) {
      J(e, e.return, l);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Q0(e, t, n) {
  ((V = e), Dp(e));
}
function Dp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; V !== null; ) {
    var i = V,
      s = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || ji;
      if (!o) {
        var a = i.alternate,
          l = (a !== null && a.memoizedState !== null) || ye;
        a = ji;
        var u = ye;
        if (((ji = o), (ye = l) && !u))
          for (V = i; V !== null; )
            ((o = V),
              (l = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? Zc(i)
                : l !== null
                  ? ((l.return = o), (V = l))
                  : Zc(i));
        for (; s !== null; ) ((V = s), Dp(s), (s = s.sibling));
        ((V = i), (ji = a), (ye = u));
      }
      bc(e);
    } else
      i.subtreeFlags & 8772 && s !== null ? ((s.return = i), (V = s)) : bc(e);
  }
}
function bc(e) {
  for (; V !== null; ) {
    var t = V;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              ye || qs(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !ye)
                if (n === null) r.componentDidMount();
                else {
                  var i =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : qe(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    i,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var s = t.updateQueue;
              s !== null && Dc(t, s, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Dc(t, o, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var l = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    l.autoFocus && n.focus();
                    break;
                  case "img":
                    l.src && (n.src = l.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var c = u.memoizedState;
                  if (c !== null) {
                    var f = c.dehydrated;
                    f !== null && Wr(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(C(163));
          }
        ye || (t.flags & 512 && $a(t));
      } catch (d) {
        J(t, t.return, d);
      }
    }
    if (t === e) {
      V = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (V = n));
      break;
    }
    V = t.return;
  }
}
function Qc(e) {
  for (; V !== null; ) {
    var t = V;
    if (t === e) {
      V = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (V = n));
      break;
    }
    V = t.return;
  }
}
function Zc(e) {
  for (; V !== null; ) {
    var t = V;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            qs(4, t);
          } catch (l) {
            J(t, n, l);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (l) {
              J(t, i, l);
            }
          }
          var s = t.return;
          try {
            $a(t);
          } catch (l) {
            J(t, s, l);
          }
          break;
        case 5:
          var o = t.return;
          try {
            $a(t);
          } catch (l) {
            J(t, o, l);
          }
      }
    } catch (l) {
      J(t, t.return, l);
    }
    if (t === e) {
      V = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      ((a.return = t.return), (V = a));
      break;
    }
    V = t.return;
  }
}
var Z0 = Math.ceil,
  Ms = Ct.ReactCurrentDispatcher,
  ou = Ct.ReactCurrentOwner,
  He = Ct.ReactCurrentBatchConfig,
  z = 0,
  ce = null,
  re = null,
  de = 0,
  De = 0,
  _n = Yt(0),
  oe = 0,
  Jr = null,
  gn = 0,
  Js = 0,
  au = 0,
  Ar = null,
  Pe = null,
  lu = 0,
  Zn = 1 / 0,
  mt = null,
  Ns = !1,
  Xa = null,
  Bt = null,
  Di = !1,
  Dt = null,
  As = 0,
  Vr = 0,
  Ga = null,
  qi = -1,
  Ji = 0;
function ke() {
  return z & 6 ? ee() : qi !== -1 ? qi : (qi = ee());
}
function Ut(e) {
  return e.mode & 1
    ? z & 2 && de !== 0
      ? de & -de
      : R0.transition !== null
        ? (Ji === 0 && (Ji = gh()), Ji)
        : ((e = O),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Ch(e.type))),
          e)
    : 1;
}
function rt(e, t, n, r) {
  if (50 < Vr) throw ((Vr = 0), (Ga = null), Error(C(185)));
  (oi(e, n, r),
    (!(z & 2) || e !== ce) &&
      (e === ce && (!(z & 2) && (Js |= n), oe === 4 && Lt(e, de)),
      Ve(e, r),
      n === 1 && z === 0 && !(t.mode & 1) && ((Zn = ee() + 500), bs && bt())));
}
function Ve(e, t) {
  var n = e.callbackNode;
  Rg(e, t);
  var r = ds(e, e === ce ? de : 0);
  if (r === 0)
    (n !== null && oc(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && oc(n), t === 1))
      (e.tag === 0 ? D0(qc.bind(null, e)) : $h(qc.bind(null, e)),
        A0(function () {
          !(z & 6) && bt();
        }),
        (n = null));
    else {
      switch (vh(r)) {
        case 1:
          n = Rl;
          break;
        case 4:
          n = mh;
          break;
        case 16:
          n = fs;
          break;
        case 536870912:
          n = yh;
          break;
        default:
          n = fs;
      }
      n = Up(n, Rp.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Rp(e, t) {
  if (((qi = -1), (Ji = 0), z & 6)) throw Error(C(327));
  var n = e.callbackNode;
  if (Hn() && e.callbackNode !== n) return null;
  var r = ds(e, e === ce ? de : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Vs(e, r);
  else {
    t = r;
    var i = z;
    z |= 2;
    var s = Ip();
    (ce !== e || de !== t) && ((mt = null), (Zn = ee() + 500), cn(e, t));
    do
      try {
        ev();
        break;
      } catch (a) {
        _p(e, a);
      }
    while (!0);
    (Gl(),
      (Ms.current = s),
      (z = i),
      re !== null ? (t = 0) : ((ce = null), (de = 0), (t = oe)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((i = wa(e)), i !== 0 && ((r = i), (t = Ya(e, i)))), t === 1)
    )
      throw ((n = Jr), cn(e, 0), Lt(e, r), Ve(e, ee()), n);
    if (t === 6) Lt(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !q0(i) &&
          ((t = Vs(e, r)),
          t === 2 && ((s = wa(e)), s !== 0 && ((r = s), (t = Ya(e, s)))),
          t === 1))
      )
        throw ((n = Jr), cn(e, 0), Lt(e, r), Ve(e, ee()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(C(345));
        case 2:
          nn(e, Pe, mt);
          break;
        case 3:
          if (
            (Lt(e, r), (r & 130023424) === r && ((t = lu + 500 - ee()), 10 < t))
          ) {
            if (ds(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (ke(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = Na(nn.bind(null, e, Pe, mt), t);
            break;
          }
          nn(e, Pe, mt);
          break;
        case 4:
          if ((Lt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var o = 31 - nt(r);
            ((s = 1 << o), (o = t[o]), o > i && (i = o), (r &= ~s));
          }
          if (
            ((r = i),
            (r = ee() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Z0(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Na(nn.bind(null, e, Pe, mt), r);
            break;
          }
          nn(e, Pe, mt);
          break;
        case 5:
          nn(e, Pe, mt);
          break;
        default:
          throw Error(C(329));
      }
    }
  }
  return (Ve(e, ee()), e.callbackNode === n ? Rp.bind(null, e) : null);
}
function Ya(e, t) {
  var n = Ar;
  return (
    e.current.memoizedState.isDehydrated && (cn(e, t).flags |= 256),
    (e = Vs(e, t)),
    e !== 2 && ((t = Pe), (Pe = n), t !== null && ba(t)),
    e
  );
}
function ba(e) {
  Pe === null ? (Pe = e) : Pe.push.apply(Pe, e);
}
function q0(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            s = i.getSnapshot;
          i = i.value;
          try {
            if (!st(s(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Lt(e, t) {
  for (
    t &= ~au,
      t &= ~Js,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - nt(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function qc(e) {
  if (z & 6) throw Error(C(327));
  Hn();
  var t = ds(e, 0);
  if (!(t & 1)) return (Ve(e, ee()), null);
  var n = Vs(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wa(e);
    r !== 0 && ((t = r), (n = Ya(e, r)));
  }
  if (n === 1) throw ((n = Jr), cn(e, 0), Lt(e, t), Ve(e, ee()), n);
  if (n === 6) throw Error(C(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    nn(e, Pe, mt),
    Ve(e, ee()),
    null
  );
}
function uu(e, t) {
  var n = z;
  z |= 1;
  try {
    return e(t);
  } finally {
    ((z = n), z === 0 && ((Zn = ee() + 500), bs && bt()));
  }
}
function vn(e) {
  Dt !== null && Dt.tag === 0 && !(z & 6) && Hn();
  var t = z;
  z |= 1;
  var n = He.transition,
    r = O;
  try {
    if (((He.transition = null), (O = 1), e)) return e();
  } finally {
    ((O = r), (He.transition = n), (z = t), !(z & 6) && bt());
  }
}
function cu() {
  ((De = _n.current), K(_n));
}
function cn(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), N0(n)), re !== null))
    for (n = re.return; n !== null; ) {
      var r = n;
      switch ((Hl(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && gs());
          break;
        case 3:
          (bn(), K(Ne), K(ge), Jl());
          break;
        case 5:
          ql(r);
          break;
        case 4:
          bn();
          break;
        case 13:
          K(b);
          break;
        case 19:
          K(b);
          break;
        case 10:
          Yl(r.type._context);
          break;
        case 22:
        case 23:
          cu();
      }
      n = n.return;
    }
  if (
    ((ce = e),
    (re = e = Wt(e.current, null)),
    (de = De = t),
    (oe = 0),
    (Jr = null),
    (au = Js = gn = 0),
    (Pe = Ar = null),
    on !== null)
  ) {
    for (t = 0; t < on.length; t++)
      if (((n = on[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          s = n.pending;
        if (s !== null) {
          var o = s.next;
          ((s.next = i), (r.next = o));
        }
        n.pending = r;
      }
    on = null;
  }
  return e;
}
function _p(e, t) {
  do {
    var n = re;
    try {
      if ((Gl(), (bi.current = Ps), Es)) {
        for (var r = Q.memoizedState; r !== null; ) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        Es = !1;
      }
      if (
        ((yn = 0),
        (ue = se = Q = null),
        (Mr = !1),
        (Qr = 0),
        (ou.current = null),
        n === null || n.return === null)
      ) {
        ((oe = 1), (Jr = t), (re = null));
        break;
      }
      e: {
        var s = e,
          o = n.return,
          a = n,
          l = t;
        if (
          ((t = de),
          (a.flags |= 32768),
          l !== null && typeof l == "object" && typeof l.then == "function")
        ) {
          var u = l,
            c = a,
            f = c.tag;
          if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var d = c.alternate;
            d
              ? ((c.updateQueue = d.updateQueue),
                (c.memoizedState = d.memoizedState),
                (c.lanes = d.lanes))
              : ((c.updateQueue = null), (c.memoizedState = null));
          }
          var m = Oc(o);
          if (m !== null) {
            ((m.flags &= -257),
              Bc(m, o, a, s, t),
              m.mode & 1 && zc(s, u, t),
              (t = m),
              (l = u));
            var g = t.updateQueue;
            if (g === null) {
              var w = new Set();
              (w.add(l), (t.updateQueue = w));
            } else g.add(l);
            break e;
          } else {
            if (!(t & 1)) {
              (zc(s, u, t), fu());
              break e;
            }
            l = Error(C(426));
          }
        } else if (X && a.mode & 1) {
          var k = Oc(o);
          if (k !== null) {
            (!(k.flags & 65536) && (k.flags |= 256),
              Bc(k, o, a, s, t),
              Kl(Qn(l, a)));
            break e;
          }
        }
        ((s = l = Qn(l, a)),
          oe !== 4 && (oe = 2),
          Ar === null ? (Ar = [s]) : Ar.push(s),
          (s = o));
        do {
          switch (s.tag) {
            case 3:
              ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
              var p = vp(s, l, t);
              jc(s, p);
              break e;
            case 1:
              a = l;
              var h = s.type,
                y = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof h.getDerivedStateFromError == "function" ||
                  (y !== null &&
                    typeof y.componentDidCatch == "function" &&
                    (Bt === null || !Bt.has(y))))
              ) {
                ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                var x = xp(s, a, t);
                jc(s, x);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      zp(n);
    } catch (S) {
      ((t = S), re === n && n !== null && (re = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Ip() {
  var e = Ms.current;
  return ((Ms.current = Ps), e === null ? Ps : e);
}
function fu() {
  ((oe === 0 || oe === 3 || oe === 2) && (oe = 4),
    ce === null || (!(gn & 268435455) && !(Js & 268435455)) || Lt(ce, de));
}
function Vs(e, t) {
  var n = z;
  z |= 2;
  var r = Ip();
  (ce !== e || de !== t) && ((mt = null), cn(e, t));
  do
    try {
      J0();
      break;
    } catch (i) {
      _p(e, i);
    }
  while (!0);
  if ((Gl(), (z = n), (Ms.current = r), re !== null)) throw Error(C(261));
  return ((ce = null), (de = 0), oe);
}
function J0() {
  for (; re !== null; ) Fp(re);
}
function ev() {
  for (; re !== null && !Eg(); ) Fp(re);
}
function Fp(e) {
  var t = Bp(e.alternate, e, De);
  ((e.memoizedProps = e.pendingProps),
    t === null ? zp(e) : (re = t),
    (ou.current = null));
}
function zp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = G0(n, t)), n !== null)) {
        ((n.flags &= 32767), (re = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((oe = 6), (re = null));
        return;
      }
    } else if (((n = X0(n, t, De)), n !== null)) {
      re = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      re = t;
      return;
    }
    re = t = e;
  } while (t !== null);
  oe === 0 && (oe = 5);
}
function nn(e, t, n) {
  var r = O,
    i = He.transition;
  try {
    ((He.transition = null), (O = 1), tv(e, t, n, r));
  } finally {
    ((He.transition = i), (O = r));
  }
  return null;
}
function tv(e, t, n, r) {
  do Hn();
  while (Dt !== null);
  if (z & 6) throw Error(C(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(C(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var s = n.lanes | n.childLanes;
  if (
    (_g(e, s),
    e === ce && ((re = ce = null), (de = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Di ||
      ((Di = !0),
      Up(fs, function () {
        return (Hn(), null);
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    ((s = He.transition), (He.transition = null));
    var o = O;
    O = 1;
    var a = z;
    ((z |= 4),
      (ou.current = null),
      b0(e, n),
      jp(n, e),
      S0(Pa),
      (hs = !!Ea),
      (Pa = Ea = null),
      (e.current = n),
      Q0(n),
      Pg(),
      (z = a),
      (O = o),
      (He.transition = s));
  } else e.current = n;
  if (
    (Di && ((Di = !1), (Dt = e), (As = i)),
    (s = e.pendingLanes),
    s === 0 && (Bt = null),
    Ag(n.stateNode),
    Ve(e, ee()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest }));
  if (Ns) throw ((Ns = !1), (e = Xa), (Xa = null), e);
  return (
    As & 1 && e.tag !== 0 && Hn(),
    (s = e.pendingLanes),
    s & 1 ? (e === Ga ? Vr++ : ((Vr = 0), (Ga = e))) : (Vr = 0),
    bt(),
    null
  );
}
function Hn() {
  if (Dt !== null) {
    var e = vh(As),
      t = He.transition,
      n = O;
    try {
      if (((He.transition = null), (O = 16 > e ? 16 : e), Dt === null))
        var r = !1;
      else {
        if (((e = Dt), (Dt = null), (As = 0), z & 6)) throw Error(C(331));
        var i = z;
        for (z |= 4, V = e.current; V !== null; ) {
          var s = V,
            o = s.child;
          if (V.flags & 16) {
            var a = s.deletions;
            if (a !== null) {
              for (var l = 0; l < a.length; l++) {
                var u = a[l];
                for (V = u; V !== null; ) {
                  var c = V;
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Nr(8, c, s);
                  }
                  var f = c.child;
                  if (f !== null) ((f.return = c), (V = f));
                  else
                    for (; V !== null; ) {
                      c = V;
                      var d = c.sibling,
                        m = c.return;
                      if ((Ap(c), c === u)) {
                        V = null;
                        break;
                      }
                      if (d !== null) {
                        ((d.return = m), (V = d));
                        break;
                      }
                      V = m;
                    }
                }
              }
              var g = s.alternate;
              if (g !== null) {
                var w = g.child;
                if (w !== null) {
                  g.child = null;
                  do {
                    var k = w.sibling;
                    ((w.sibling = null), (w = k));
                  } while (w !== null);
                }
              }
              V = s;
            }
          }
          if (s.subtreeFlags & 2064 && o !== null) ((o.return = s), (V = o));
          else
            e: for (; V !== null; ) {
              if (((s = V), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Nr(9, s, s.return);
                }
              var p = s.sibling;
              if (p !== null) {
                ((p.return = s.return), (V = p));
                break e;
              }
              V = s.return;
            }
        }
        var h = e.current;
        for (V = h; V !== null; ) {
          o = V;
          var y = o.child;
          if (o.subtreeFlags & 2064 && y !== null) ((y.return = o), (V = y));
          else
            e: for (o = h; V !== null; ) {
              if (((a = V), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      qs(9, a);
                  }
                } catch (S) {
                  J(a, a.return, S);
                }
              if (a === o) {
                V = null;
                break e;
              }
              var x = a.sibling;
              if (x !== null) {
                ((x.return = a.return), (V = x));
                break e;
              }
              V = a.return;
            }
        }
        if (
          ((z = i), bt(), dt && typeof dt.onPostCommitFiberRoot == "function")
        )
          try {
            dt.onPostCommitFiberRoot(Hs, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((O = n), (He.transition = t));
    }
  }
  return !1;
}
function Jc(e, t, n) {
  ((t = Qn(n, t)),
    (t = vp(e, t, 1)),
    (e = Ot(e, t, 1)),
    (t = ke()),
    e !== null && (oi(e, 1, t), Ve(e, t)));
}
function J(e, t, n) {
  if (e.tag === 3) Jc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Jc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Bt === null || !Bt.has(r)))
        ) {
          ((e = Qn(n, e)),
            (e = xp(t, e, 1)),
            (t = Ot(t, e, 1)),
            (e = ke()),
            t !== null && (oi(t, 1, e), Ve(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function nv(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = ke()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ce === e &&
      (de & n) === n &&
      (oe === 4 || (oe === 3 && (de & 130023424) === de && 500 > ee() - lu)
        ? cn(e, 0)
        : (au |= n)),
    Ve(e, t));
}
function Op(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Ti), (Ti <<= 1), !(Ti & 130023424) && (Ti = 4194304))
      : (t = 1));
  var n = ke();
  ((e = kt(e, t)), e !== null && (oi(e, t, n), Ve(e, n)));
}
function rv(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Op(e, n));
}
function iv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(C(314));
  }
  (r !== null && r.delete(t), Op(e, n));
}
var Bp;
Bp = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ne.current) Me = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Me = !1), K0(e, t, n));
      Me = !!(e.flags & 131072);
    }
  else ((Me = !1), X && t.flags & 1048576 && Hh(t, ws, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Zi(e, t), (e = t.pendingProps));
      var i = Xn(t, ge.current);
      ($n(t, n), (i = tu(null, t, r, e, i, n)));
      var s = nu();
      return (
        (t.flags |= 1),
        typeof i == "object" &&
        i !== null &&
        typeof i.render == "function" &&
        i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Ae(r) ? ((s = !0), vs(t)) : (s = !1),
            (t.memoizedState =
              i.state !== null && i.state !== void 0 ? i.state : null),
            Ql(t),
            (i.updater = Zs),
            (t.stateNode = i),
            (i._reactInternals = t),
            _a(t, r, e, n),
            (t = za(null, t, r, !0, s, n)))
          : ((t.tag = 0), X && s && $l(t), xe(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Zi(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = ov(r)),
          (e = qe(r, e)),
          i)
        ) {
          case 0:
            t = Fa(null, t, r, e, n);
            break e;
          case 1:
            t = $c(null, t, r, e, n);
            break e;
          case 11:
            t = Uc(null, t, r, e, n);
            break e;
          case 14:
            t = Wc(null, t, r, qe(r.type, e), n);
            break e;
        }
        throw Error(C(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : qe(r, i)),
        Fa(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : qe(r, i)),
        $c(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((Tp(t), e === null)) throw Error(C(387));
        ((r = t.pendingProps),
          (s = t.memoizedState),
          (i = s.element),
          Qh(e, t),
          Ts(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            ((i = Qn(Error(C(423)), t)), (t = Hc(e, t, r, n, i)));
            break e;
          } else if (r !== i) {
            ((i = Qn(Error(C(424)), t)), (t = Hc(e, t, r, n, i)));
            break e;
          } else
            for (
              Re = zt(t.stateNode.containerInfo.firstChild),
                _e = t,
                X = !0,
                et = null,
                n = Yh(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Gn(), r === i)) {
            t = Tt(e, t, n);
            break e;
          }
          xe(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Zh(t),
        e === null && ja(t),
        (r = t.type),
        (i = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (o = i.children),
        Ma(r, i) ? (o = null) : s !== null && Ma(r, s) && (t.flags |= 32),
        kp(e, t),
        xe(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && ja(t), null);
    case 13:
      return Cp(e, t, n);
    case 4:
      return (
        Zl(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Yn(t, null, r, n)) : xe(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : qe(r, i)),
        Uc(e, t, r, i, n)
      );
    case 7:
      return (xe(e, t, t.pendingProps, n), t.child);
    case 8:
      return (xe(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (xe(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (s = t.memoizedProps),
          (o = i.value),
          U(Ss, r._currentValue),
          (r._currentValue = o),
          s !== null)
        )
          if (st(s.value, o)) {
            if (s.children === i.children && !Ne.current) {
              t = Tt(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var a = s.dependencies;
              if (a !== null) {
                o = s.child;
                for (var l = a.firstContext; l !== null; ) {
                  if (l.context === r) {
                    if (s.tag === 1) {
                      ((l = xt(-1, n & -n)), (l.tag = 2));
                      var u = s.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var c = u.pending;
                        (c === null
                          ? (l.next = l)
                          : ((l.next = c.next), (c.next = l)),
                          (u.pending = l));
                      }
                    }
                    ((s.lanes |= n),
                      (l = s.alternate),
                      l !== null && (l.lanes |= n),
                      Da(s.return, n, t),
                      (a.lanes |= n));
                    break;
                  }
                  l = l.next;
                }
              } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((o = s.return), o === null)) throw Error(C(341));
                ((o.lanes |= n),
                  (a = o.alternate),
                  a !== null && (a.lanes |= n),
                  Da(o, n, t),
                  (o = s.sibling));
              } else o = s.child;
              if (o !== null) o.return = s;
              else
                for (o = s; o !== null; ) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((s = o.sibling), s !== null)) {
                    ((s.return = o.return), (o = s));
                    break;
                  }
                  o = o.return;
                }
              s = o;
            }
        (xe(e, t, i.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        $n(t, n),
        (i = Ke(i)),
        (r = r(i)),
        (t.flags |= 1),
        xe(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (i = qe(r, t.pendingProps)),
        (i = qe(r.type, i)),
        Wc(e, t, r, i, n)
      );
    case 15:
      return wp(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : qe(r, i)),
        Zi(e, t),
        (t.tag = 1),
        Ae(r) ? ((e = !0), vs(t)) : (e = !1),
        $n(t, n),
        gp(t, r, i),
        _a(t, r, i, n),
        za(null, t, r, !0, e, n)
      );
    case 19:
      return Ep(e, t, n);
    case 22:
      return Sp(e, t, n);
  }
  throw Error(C(156, t.tag));
};
function Up(e, t) {
  return ph(e, t);
}
function sv(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function We(e, t, n, r) {
  return new sv(e, t, n, r);
}
function du(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function ov(e) {
  if (typeof e == "function") return du(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Ll)) return 11;
    if (e === jl) return 14;
  }
  return 2;
}
function Wt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = We(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function es(e, t, n, r, i, s) {
  var o = 2;
  if (((r = e), typeof e == "function")) du(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else
    e: switch (e) {
      case En:
        return fn(n.children, i, s, t);
      case Vl:
        ((o = 8), (i |= 8));
        break;
      case sa:
        return (
          (e = We(12, n, t, i | 2)),
          (e.elementType = sa),
          (e.lanes = s),
          e
        );
      case oa:
        return ((e = We(13, n, t, i)), (e.elementType = oa), (e.lanes = s), e);
      case aa:
        return ((e = We(19, n, t, i)), (e.elementType = aa), (e.lanes = s), e);
      case Zd:
        return eo(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case bd:
              o = 10;
              break e;
            case Qd:
              o = 9;
              break e;
            case Ll:
              o = 11;
              break e;
            case jl:
              o = 14;
              break e;
            case Nt:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(C(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = We(o, n, t, i)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = s),
    t
  );
}
function fn(e, t, n, r) {
  return ((e = We(7, e, r, t)), (e.lanes = n), e);
}
function eo(e, t, n, r) {
  return (
    (e = We(22, e, r, t)),
    (e.elementType = Zd),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Fo(e, t, n) {
  return ((e = We(6, e, null, t)), (e.lanes = n), e);
}
function zo(e, t, n) {
  return (
    (t = We(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function av(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = vo(0)),
    (this.expirationTimes = vo(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = vo(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function hu(e, t, n, r, i, s, o, a, l) {
  return (
    (e = new av(e, t, n, a, l)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = We(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Ql(s),
    e
  );
}
function lv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Cn,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Wp(e) {
  if (!e) return Ht;
  e = e._reactInternals;
  e: {
    if (wn(e) !== e || e.tag !== 1) throw Error(C(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ae(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(C(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ae(n)) return Wh(e, n, t);
  }
  return t;
}
function $p(e, t, n, r, i, s, o, a, l) {
  return (
    (e = hu(n, r, !0, e, i, s, o, a, l)),
    (e.context = Wp(null)),
    (n = e.current),
    (r = ke()),
    (i = Ut(n)),
    (s = xt(r, i)),
    (s.callback = t ?? null),
    Ot(n, s, i),
    (e.current.lanes = i),
    oi(e, i, r),
    Ve(e, r),
    e
  );
}
function to(e, t, n, r) {
  var i = t.current,
    s = ke(),
    o = Ut(i);
  return (
    (n = Wp(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = xt(s, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Ot(i, t, o)),
    e !== null && (rt(e, i, o, s), Yi(e, i, o)),
    o
  );
}
function Ls(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function ef(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function pu(e, t) {
  (ef(e, t), (e = e.alternate) && ef(e, t));
}
function uv() {
  return null;
}
var Hp =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function mu(e) {
  this._internalRoot = e;
}
no.prototype.render = mu.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(C(409));
  to(e, t, null, null);
};
no.prototype.unmount = mu.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (vn(function () {
      to(null, e, null, null);
    }),
      (t[St] = null));
  }
};
function no(e) {
  this._internalRoot = e;
}
no.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Sh();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Vt.length && t !== 0 && t < Vt[n].priority; n++);
    (Vt.splice(n, 0, e), n === 0 && Th(e));
  }
};
function yu(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function ro(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function tf() {}
function cv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var u = Ls(o);
        s.call(u);
      };
    }
    var o = $p(t, r, e, 0, null, !1, !1, "", tf);
    return (
      (e._reactRootContainer = o),
      (e[St] = o.current),
      Kr(e.nodeType === 8 ? e.parentNode : e),
      vn(),
      o
    );
  }
  for (; (i = e.lastChild); ) e.removeChild(i);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var u = Ls(l);
      a.call(u);
    };
  }
  var l = hu(e, 0, !1, null, null, !1, !1, "", tf);
  return (
    (e._reactRootContainer = l),
    (e[St] = l.current),
    Kr(e.nodeType === 8 ? e.parentNode : e),
    vn(function () {
      to(t, l, n, r);
    }),
    l
  );
}
function io(e, t, n, r, i) {
  var s = n._reactRootContainer;
  if (s) {
    var o = s;
    if (typeof i == "function") {
      var a = i;
      i = function () {
        var l = Ls(o);
        a.call(l);
      };
    }
    to(t, o, e, i);
  } else o = cv(n, t, e, i, r);
  return Ls(o);
}
xh = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = vr(t.pendingLanes);
        n !== 0 &&
          (_l(t, n | 1), Ve(t, ee()), !(z & 6) && ((Zn = ee() + 500), bt()));
      }
      break;
    case 13:
      (vn(function () {
        var r = kt(e, 1);
        if (r !== null) {
          var i = ke();
          rt(r, e, 1, i);
        }
      }),
        pu(e, 1));
  }
};
Il = function (e) {
  if (e.tag === 13) {
    var t = kt(e, 134217728);
    if (t !== null) {
      var n = ke();
      rt(t, e, 134217728, n);
    }
    pu(e, 134217728);
  }
};
wh = function (e) {
  if (e.tag === 13) {
    var t = Ut(e),
      n = kt(e, t);
    if (n !== null) {
      var r = ke();
      rt(n, e, t, r);
    }
    pu(e, t);
  }
};
Sh = function () {
  return O;
};
kh = function (e, t) {
  var n = O;
  try {
    return ((O = e), t());
  } finally {
    O = n;
  }
};
ga = function (e, t, n) {
  switch (t) {
    case "input":
      if ((ca(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Ys(r);
            if (!i) throw Error(C(90));
            (Jd(r), ca(r, i));
          }
        }
      }
      break;
    case "textarea":
      th(e, n);
      break;
    case "select":
      ((t = n.value), t != null && On(e, !!n.multiple, t, !1));
  }
};
lh = uu;
uh = vn;
var fv = { usingClientEntryPoint: !1, Events: [li, An, Ys, oh, ah, uu] },
  pr = {
    findFiberByHostInstance: sn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  dv = {
    bundleType: pr.bundleType,
    version: pr.version,
    rendererPackageName: pr.rendererPackageName,
    rendererConfig: pr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Ct.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = dh(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: pr.findFiberByHostInstance || uv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ri = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ri.isDisabled && Ri.supportsFiber)
    try {
      ((Hs = Ri.inject(dv)), (dt = Ri));
    } catch {}
}
ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = fv;
ze.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!yu(t)) throw Error(C(200));
  return lv(e, t, null, n);
};
ze.createRoot = function (e, t) {
  if (!yu(e)) throw Error(C(299));
  var n = !1,
    r = "",
    i = Hp;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = hu(e, 1, !1, null, null, n, !1, r, i)),
    (e[St] = t.current),
    Kr(e.nodeType === 8 ? e.parentNode : e),
    new mu(t)
  );
};
ze.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(C(188))
      : ((e = Object.keys(e).join(",")), Error(C(268, e)));
  return ((e = dh(t)), (e = e === null ? null : e.stateNode), e);
};
ze.flushSync = function (e) {
  return vn(e);
};
ze.hydrate = function (e, t, n) {
  if (!ro(t)) throw Error(C(200));
  return io(null, e, t, !0, n);
};
ze.hydrateRoot = function (e, t, n) {
  if (!yu(e)) throw Error(C(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    s = "",
    o = Hp;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = $p(t, null, e, 1, n ?? null, i, !1, s, o)),
    (e[St] = t.current),
    Kr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i));
  return new no(t);
};
ze.render = function (e, t, n) {
  if (!ro(t)) throw Error(C(200));
  return io(null, e, t, !1, n);
};
ze.unmountComponentAtNode = function (e) {
  if (!ro(e)) throw Error(C(40));
  return e._reactRootContainer
    ? (vn(function () {
        io(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[St] = null));
        });
      }),
      !0)
    : !1;
};
ze.unstable_batchedUpdates = uu;
ze.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!ro(n)) throw Error(C(200));
  if (e == null || e._reactInternals === void 0) throw Error(C(38));
  return io(e, t, n, !1, r);
};
ze.version = "18.3.1-next-f1338f8080-20240426";
function Kp() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kp);
    } catch (e) {
      console.error(e);
    }
}
(Kp(), (Kd.exports = ze));
var hv = Kd.exports,
  nf = hv;
((ra.createRoot = nf.createRoot), (ra.hydrateRoot = nf.hydrateRoot));
const gu = E.createContext({});
function Kt(e) {
  const t = E.useRef(null);
  return (t.current === null && (t.current = e()), t.current);
}
const pv = typeof window < "u",
  so = pv ? E.useLayoutEffect : E.useEffect,
  oo = E.createContext(null);
function vu(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function js(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const ot = (e, t, n) => (n > t ? t : n < e ? e : n);
let ei = () => {};
const Xt = {},
  Xp = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Gp(e) {
  return typeof e == "object" && e !== null;
}
const Yp = (e) => /^0[^.\s]+$/u.test(e);
function bp(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Le = (e) => e,
  mv = (e, t) => (n) => t(e(n)),
  ci = (...e) => e.reduce(mv),
  qn = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  };
class xu {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return (vu(this.subscriptions, t), () => js(this.subscriptions, t));
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1) this.subscriptions[0](t, n, r);
      else
        for (let s = 0; s < i; s++) {
          const o = this.subscriptions[s];
          o && o(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Ie = (e) => e * 1e3,
  $e = (e) => e / 1e3;
function wu(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Qp = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  yv = 1e-7,
  gv = 12;
function vv(e, t, n, r, i) {
  let s,
    o,
    a = 0;
  do ((o = t + (n - t) / 2), (s = Qp(o, r, i) - e), s > 0 ? (n = o) : (t = o));
  while (Math.abs(s) > yv && ++a < gv);
  return o;
}
function fi(e, t, n, r) {
  if (e === t && n === r) return Le;
  const i = (s) => vv(s, 0, 1, e, n);
  return (s) => (s === 0 || s === 1 ? s : Qp(i(s), t, r));
}
const Zp = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  qp = (e) => (t) => 1 - e(1 - t),
  Jp = fi(0.33, 1.53, 0.69, 0.99),
  Su = qp(Jp),
  em = Zp(Su),
  tm = (e) =>
    e >= 1
      ? 1
      : (e *= 2) < 1
        ? 0.5 * Su(e)
        : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
  ku = (e) => 1 - Math.sin(Math.acos(e)),
  nm = qp(ku),
  rm = Zp(ku),
  xv = fi(0.42, 0, 1, 1),
  wv = fi(0, 0, 0.58, 1),
  im = fi(0.42, 0, 0.58, 1),
  Sv = (e) => Array.isArray(e) && typeof e[0] != "number",
  sm = (e) => Array.isArray(e) && typeof e[0] == "number",
  kv = {
    linear: Le,
    easeIn: xv,
    easeInOut: im,
    easeOut: wv,
    circIn: ku,
    circInOut: rm,
    circOut: nm,
    backIn: Su,
    backInOut: em,
    backOut: Jp,
    anticipate: tm,
  },
  Tv = (e) => typeof e == "string",
  rf = (e) => {
    if (sm(e)) {
      ei(e.length === 4);
      const [t, n, r, i] = e;
      return fi(t, n, r, i);
    } else if (Tv(e)) return kv[e];
    return e;
  },
  _i = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function Cv(e, t) {
  let n = new Set(),
    r = new Set(),
    i = !1,
    s = !1;
  const o = new WeakSet();
  let a = { delta: 0, timestamp: 0, isProcessing: !1 };
  function l(c) {
    (o.has(c) && (u.schedule(c), e()), c(a));
  }
  const u = {
    schedule: (c, f = !1, d = !1) => {
      const g = d && i ? n : r;
      return (f && o.add(c), g.add(c), c);
    },
    cancel: (c) => {
      (r.delete(c), o.delete(c));
    },
    process: (c) => {
      if (((a = c), i)) {
        s = !0;
        return;
      }
      i = !0;
      const f = n;
      ((n = r),
        (r = f),
        n.forEach(l),
        n.clear(),
        (i = !1),
        s && ((s = !1), u.process(c)));
    },
  };
  return u;
}
const Ev = 40;
function om(e, t) {
  let n = !1,
    r = !0;
  const i = { delta: 0, timestamp: 0, isProcessing: !1 },
    s = () => (n = !0),
    o = _i.reduce((y, x) => ((y[x] = Cv(s)), y), {}),
    {
      setup: a,
      read: l,
      resolveKeyframes: u,
      preUpdate: c,
      update: f,
      preRender: d,
      render: m,
      postRender: g,
    } = o,
    w = () => {
      const y = Xt.useManualTiming,
        x = y ? i.timestamp : performance.now();
      ((n = !1),
        y ||
          (i.delta = r ? 1e3 / 60 : Math.max(Math.min(x - i.timestamp, Ev), 1)),
        (i.timestamp = x),
        (i.isProcessing = !0),
        a.process(i),
        l.process(i),
        u.process(i),
        c.process(i),
        f.process(i),
        d.process(i),
        m.process(i),
        g.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(w)));
    },
    k = () => {
      ((n = !0), (r = !0), i.isProcessing || e(w));
    };
  return {
    schedule: _i.reduce((y, x) => {
      const S = o[x];
      return (
        (y[x] = (M, A = !1, T = !1) => (n || k(), S.schedule(M, A, T))),
        y
      );
    }, {}),
    cancel: (y) => {
      for (let x = 0; x < _i.length; x++) o[_i[x]].cancel(y);
    },
    state: i,
    steps: o,
  };
}
const {
  schedule: F,
  cancel: Ge,
  state: le,
  steps: Oo,
} = om(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Le, !0);
let ts;
function Pv() {
  ts = void 0;
}
const we = {
    now: () => (
      ts === void 0 &&
        we.set(
          le.isProcessing || Xt.useManualTiming
            ? le.timestamp
            : performance.now(),
        ),
      ts
    ),
    set: (e) => {
      ((ts = e), queueMicrotask(Pv));
    },
  },
  am = (e) => (t) => typeof t == "string" && t.startsWith(e),
  lm = am("--"),
  Mv = am("var(--"),
  Tu = (e) => (Mv(e) ? Nv.test(e.split("/*")[0].trim()) : !1),
  Nv =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function sf(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const ir = {
    test: (e) => typeof e == "number",
    parse: parseFloat,
    transform: (e) => e,
  },
  ti = { ...ir, transform: (e) => ot(0, 1, e) },
  Ii = { ...ir, default: 1 },
  Lr = (e) => Math.round(e * 1e5) / 1e5,
  Cu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Av(e) {
  return e == null;
}
const Vv =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Eu = (e, t) => (n) =>
    !!(
      (typeof n == "string" && Vv.test(n) && n.startsWith(e)) ||
      (t && !Av(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  um = (e, t, n) => (r) => {
    if (typeof r != "string") return r;
    const [i, s, o, a] = r.match(Cu);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(s),
      [n]: parseFloat(o),
      alpha: a !== void 0 ? parseFloat(a) : 1,
    };
  },
  Lv = (e) => ot(0, 255, e),
  Bo = { ...ir, transform: (e) => Math.round(Lv(e)) },
  ln = {
    test: Eu("rgb", "red"),
    parse: um("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      Bo.transform(e) +
      ", " +
      Bo.transform(t) +
      ", " +
      Bo.transform(n) +
      ", " +
      Lr(ti.transform(r)) +
      ")",
  };
function jv(e) {
  let t = "",
    n = "",
    r = "",
    i = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const Qa = { test: Eu("#"), parse: jv, transform: ln.transform },
  di = (e) => ({
    test: (t) =>
      typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  Pt = di("deg"),
  pt = di("%"),
  L = di("px"),
  Dv = di("vh"),
  Rv = di("vw"),
  of = {
    ...pt,
    parse: (e) => pt.parse(e) / 100,
    transform: (e) => pt.transform(e * 100),
  },
  In = {
    test: Eu("hsl", "hue"),
    parse: um("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      pt.transform(Lr(t)) +
      ", " +
      pt.transform(Lr(n)) +
      ", " +
      Lr(ti.transform(r)) +
      ")",
  },
  ne = {
    test: (e) => ln.test(e) || Qa.test(e) || In.test(e),
    parse: (e) =>
      ln.test(e) ? ln.parse(e) : In.test(e) ? In.parse(e) : Qa.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
          ? ln.transform(e)
          : In.transform(e),
    getAnimatableNone: (e) => {
      const t = ne.parse(e);
      return ((t.alpha = 0), ne.transform(t));
    },
  },
  _v =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Iv(e) {
  var t, n;
  return (
    isNaN(e) &&
    typeof e == "string" &&
    (((t = e.match(Cu)) == null ? void 0 : t.length) || 0) +
      (((n = e.match(_v)) == null ? void 0 : n.length) || 0) >
      0
  );
}
const cm = "number",
  fm = "color",
  Fv = "var",
  zv = "var(",
  af = "${}",
  Ov =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Jn(e) {
  const t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [];
  let s = 0;
  const a = t
    .replace(
      Ov,
      (l) => (
        ne.test(l)
          ? (r.color.push(s), i.push(fm), n.push(ne.parse(l)))
          : l.startsWith(zv)
            ? (r.var.push(s), i.push(Fv), n.push(l))
            : (r.number.push(s), i.push(cm), n.push(parseFloat(l))),
        ++s,
        af
      ),
    )
    .split(af);
  return { values: n, split: a, indexes: r, types: i };
}
function Bv(e) {
  return Jn(e).values;
}
function dm({ split: e, types: t }) {
  const n = e.length;
  return (r) => {
    let i = "";
    for (let s = 0; s < n; s++)
      if (((i += e[s]), r[s] !== void 0)) {
        const o = t[s];
        o === cm
          ? (i += Lr(r[s]))
          : o === fm
            ? (i += ne.transform(r[s]))
            : (i += r[s]);
      }
    return i;
  };
}
function Uv(e) {
  return dm(Jn(e));
}
const Wv = (e) =>
    typeof e == "number" ? 0 : ne.test(e) ? ne.getAnimatableNone(e) : e,
  $v = (e, t) =>
    typeof e == "number"
      ? t != null && t.trim().endsWith("/")
        ? e
        : 0
      : Wv(e);
function Hv(e) {
  const t = Jn(e);
  return dm(t)(t.values.map((r, i) => $v(r, t.split[i])));
}
const it = {
  test: Iv,
  parse: Bv,
  createTransformer: Uv,
  getAnimatableNone: Hv,
};
function Uo(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function Kv({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    s = 0,
    o = 0;
  if (!t) i = s = o = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t,
      l = 2 * n - a;
    ((i = Uo(l, a, e + 1 / 3)), (s = Uo(l, a, e)), (o = Uo(l, a, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(s * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function Ds(e, t) {
  return (n) => (n > 0 ? t : e);
}
const H = (e, t, n) => e + (t - e) * n,
  Wo = (e, t, n) => {
    const r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  Xv = [Qa, ln, In],
  Gv = (e) => Xv.find((t) => t.test(e));
function lf(e) {
  const t = Gv(e);
  if (!t) return !1;
  let n = t.parse(e);
  return (t === In && (n = Kv(n)), n);
}
const uf = (e, t) => {
    const n = lf(e),
      r = lf(t);
    if (!n || !r) return Ds(e, t);
    const i = { ...n };
    return (s) => (
      (i.red = Wo(n.red, r.red, s)),
      (i.green = Wo(n.green, r.green, s)),
      (i.blue = Wo(n.blue, r.blue, s)),
      (i.alpha = H(n.alpha, r.alpha, s)),
      ln.transform(i)
    );
  },
  Za = new Set(["none", "hidden"]);
function Yv(e, t) {
  return Za.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function bv(e, t) {
  return (n) => H(e, t, n);
}
function Pu(e) {
  return typeof e == "number"
    ? bv
    : typeof e == "string"
      ? Tu(e)
        ? Ds
        : ne.test(e)
          ? uf
          : qv
      : Array.isArray(e)
        ? hm
        : typeof e == "object"
          ? ne.test(e)
            ? uf
            : Qv
          : Ds;
}
function hm(e, t) {
  const n = [...e],
    r = n.length,
    i = e.map((s, o) => Pu(s)(s, t[o]));
  return (s) => {
    for (let o = 0; o < r; o++) n[o] = i[o](s);
    return n;
  };
}
function Qv(e, t) {
  const n = { ...e, ...t },
    r = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = Pu(e[i])(e[i], t[i]));
  return (i) => {
    for (const s in r) n[s] = r[s](i);
    return n;
  };
}
function Zv(e, t) {
  const n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const s = t.types[i],
      o = e.indexes[s][r[s]],
      a = e.values[o] ?? 0;
    ((n[i] = a), r[s]++);
  }
  return n;
}
const qv = (e, t) => {
  const n = it.createTransformer(t),
    r = Jn(e),
    i = Jn(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (Za.has(e) && !i.values.length) || (Za.has(t) && !r.values.length)
      ? Yv(e, t)
      : ci(hm(Zv(r, i), i.values), n)
    : Ds(e, t);
};
function pm(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number"
    ? H(e, t, n)
    : Pu(e)(e, t);
}
const Jv = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: (n = !0) => F.update(t, n),
      stop: () => Ge(t),
      now: () => (le.isProcessing ? le.timestamp : we.now()),
    };
  },
  mm = (e, t, n = 10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let s = 0; s < i; s++)
      r += Math.round(e(s / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  Rs = 2e4;
function Mu(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < Rs; ) ((t += n), (r = e.next(t)));
  return t >= Rs ? 1 / 0 : t;
}
function e1(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }),
    i = Math.min(Mu(r), Rs);
  return {
    type: "keyframes",
    ease: (s) => r.next(i * s).value / t,
    duration: $e(i),
  };
}
const q = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
};
function qa(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const t1 = 12;
function n1(e, t, n) {
  let r = n;
  for (let i = 1; i < t1; i++) r = r - e(r) / t(r);
  return r;
}
const $o = 0.001;
function r1({
  duration: e = q.duration,
  bounce: t = q.bounce,
  velocity: n = q.velocity,
  mass: r = q.mass,
}) {
  let i,
    s,
    o = 1 - t;
  ((o = ot(q.minDamping, q.maxDamping, o)),
    (e = ot(q.minDuration, q.maxDuration, $e(e))),
    o < 1
      ? ((i = (u) => {
          const c = u * o,
            f = c * e,
            d = c - n,
            m = qa(u, o),
            g = Math.exp(-f);
          return $o - (d / m) * g;
        }),
        (s = (u) => {
          const f = u * o * e,
            d = f * n + n,
            m = Math.pow(o, 2) * Math.pow(u, 2) * e,
            g = Math.exp(-f),
            w = qa(Math.pow(u, 2), o);
          return ((-i(u) + $o > 0 ? -1 : 1) * ((d - m) * g)) / w;
        }))
      : ((i = (u) => {
          const c = Math.exp(-u * e),
            f = (u - n) * e + 1;
          return -$o + c * f;
        }),
        (s = (u) => {
          const c = Math.exp(-u * e),
            f = (n - u) * (e * e);
          return c * f;
        })));
  const a = 5 / e,
    l = n1(i, s, a);
  if (((e = Ie(e)), isNaN(l)))
    return { stiffness: q.stiffness, damping: q.damping, duration: e };
  {
    const u = Math.pow(l, 2) * r;
    return { stiffness: u, damping: o * 2 * Math.sqrt(r * u), duration: e };
  }
}
const i1 = ["duration", "bounce"],
  s1 = ["stiffness", "damping", "mass"];
function cf(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function o1(e) {
  let t = {
    velocity: q.velocity,
    stiffness: q.stiffness,
    damping: q.damping,
    mass: q.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!cf(e, s1) && cf(e, i1))
    if (((t.velocity = 0), e.visualDuration)) {
      const n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        s = 2 * ot(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: q.mass, stiffness: i, damping: s };
    } else {
      const n = r1({ ...e, velocity: 0 });
      ((t = { ...t, ...n, mass: q.mass }), (t.isResolvedFromDuration = !0));
    }
  return t;
}
function _s(e = q.visualDuration, t = q.bounce) {
  const n =
    typeof e != "object"
      ? { visualDuration: e, keyframes: [0, 1], bounce: t }
      : e;
  let { restSpeed: r, restDelta: i } = n;
  const s = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: s },
    {
      stiffness: l,
      damping: u,
      mass: c,
      duration: f,
      velocity: d,
      isResolvedFromDuration: m,
    } = o1({ ...n, velocity: -$e(n.velocity || 0) }),
    g = d || 0,
    w = u / (2 * Math.sqrt(l * c)),
    k = o - s,
    p = $e(Math.sqrt(l / c)),
    h = Math.abs(k) < 5;
  (r || (r = h ? q.restSpeed.granular : q.restSpeed.default),
    i || (i = h ? q.restDelta.granular : q.restDelta.default));
  let y, x, S, M, A, T;
  if (w < 1)
    ((S = qa(p, w)),
      (M = (g + w * p * k) / S),
      (y = (P) => {
        const I = Math.exp(-w * p * P);
        return o - I * (M * Math.sin(S * P) + k * Math.cos(S * P));
      }),
      (A = w * p * M + k * S),
      (T = w * p * k - M * S),
      (x = (P) =>
        Math.exp(-w * p * P) * (A * Math.sin(S * P) + T * Math.cos(S * P))));
  else if (w === 1) {
    y = (I) => o - Math.exp(-p * I) * (k + (g + p * k) * I);
    const P = g + p * k;
    x = (I) => Math.exp(-p * I) * (p * P * I - g);
  } else {
    const P = p * Math.sqrt(w * w - 1);
    y = (je) => {
      const Ye = Math.exp(-w * p * je),
        Ee = Math.min(P * je, 300);
      return (
        o - (Ye * ((g + w * p * k) * Math.sinh(Ee) + P * k * Math.cosh(Ee))) / P
      );
    };
    const I = (g + w * p * k) / P,
      Y = w * p * I - k * P,
      ve = w * p * k - I * P;
    x = (je) => {
      const Ye = Math.exp(-w * p * je),
        Ee = Math.min(P * je, 300);
      return Ye * (Y * Math.sinh(Ee) + ve * Math.cosh(Ee));
    };
  }
  const j = {
    calculatedDuration: (m && f) || null,
    velocity: (P) => Ie(x(P)),
    next: (P) => {
      if (!m && w < 1) {
        const Y = Math.exp(-w * p * P),
          ve = Math.sin(S * P),
          je = Math.cos(S * P),
          Ye = o - Y * (M * ve + k * je),
          Ee = Ie(Y * (A * ve + T * je));
        return (
          (a.done = Math.abs(Ee) <= r && Math.abs(o - Ye) <= i),
          (a.value = a.done ? o : Ye),
          a
        );
      }
      const I = y(P);
      if (m) a.done = P >= f;
      else {
        const Y = Ie(x(P));
        a.done = Math.abs(Y) <= r && Math.abs(o - I) <= i;
      }
      return ((a.value = a.done ? o : I), a);
    },
    toString: () => {
      const P = Math.min(Mu(j), Rs),
        I = mm((Y) => j.next(P * Y).value, P, 30);
      return P + "ms " + I;
    },
    toTransition: () => {},
  };
  return j;
}
_s.applyToOptions = (e) => {
  const t = e1(e, 100, _s);
  return (
    (e.ease = t.ease),
    (e.duration = Ie(t.duration)),
    (e.type = "keyframes"),
    e
  );
};
const a1 = 5;
function ym(e, t, n) {
  const r = Math.max(t - a1, 0);
  return wu(n - e(r), t - r);
}
function Ja({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: s = 500,
  modifyTarget: o,
  min: a,
  max: l,
  restDelta: u = 0.5,
  restSpeed: c,
}) {
  const f = e[0],
    d = { done: !1, value: f },
    m = (T) => (a !== void 0 && T < a) || (l !== void 0 && T > l),
    g = (T) =>
      a === void 0
        ? l
        : l === void 0 || Math.abs(a - T) < Math.abs(l - T)
          ? a
          : l;
  let w = n * t;
  const k = f + w,
    p = o === void 0 ? k : o(k);
  p !== k && (w = p - f);
  const h = (T) => -w * Math.exp(-T / r),
    y = (T) => p + h(T),
    x = (T) => {
      const j = h(T),
        P = y(T);
      ((d.done = Math.abs(j) <= u), (d.value = d.done ? p : P));
    };
  let S, M;
  const A = (T) => {
    m(d.value) &&
      ((S = T),
      (M = _s({
        keyframes: [d.value, g(d.value)],
        velocity: ym(y, T, d.value),
        damping: i,
        stiffness: s,
        restDelta: u,
        restSpeed: c,
      })));
  };
  return (
    A(0),
    {
      calculatedDuration: null,
      next: (T) => {
        let j = !1;
        return (
          !M && S === void 0 && ((j = !0), x(T), A(T)),
          S !== void 0 && T >= S ? M.next(T - S) : (!j && x(T), d)
        );
      },
    }
  );
}
function l1(e, t, n) {
  const r = [],
    i = n || Xt.mix || pm,
    s = e.length - 1;
  for (let o = 0; o < s; o++) {
    let a = i(e[o], e[o + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[o] || Le : t;
      a = ci(l, a);
    }
    r.push(a);
  }
  return r;
}
function Nu(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  const s = e.length;
  if ((ei(s === t.length), s === 1)) return () => t[0];
  if (s === 2 && t[0] === t[1]) return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[s - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const a = l1(t, r, i),
    l = a.length,
    u = (c) => {
      if (o && c < e[0]) return t[0];
      let f = 0;
      if (l > 1) for (; f < e.length - 2 && !(c < e[f + 1]); f++);
      const d = qn(e[f], e[f + 1], c);
      return a[f](d);
    };
  return n ? (c) => u(ot(e[0], e[s - 1], c)) : u;
}
function u1(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = qn(0, t, r);
    e.push(H(n, 1, i));
  }
}
function gm(e) {
  const t = [0];
  return (u1(t, e.length - 1), t);
}
function c1(e, t) {
  return e.map((n) => n * t);
}
function f1(e, t) {
  return e.map(() => t || im).splice(0, e.length - 1);
}
function jr({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = "easeInOut",
}) {
  const i = Sv(r) ? r.map(rf) : rf(r),
    s = { done: !1, value: t[0] },
    o = c1(n && n.length === t.length ? n : gm(t), e),
    a = Nu(o, t, { ease: Array.isArray(i) ? i : f1(t, i) });
  return {
    calculatedDuration: e,
    next: (l) => ((s.value = a(l)), (s.done = l >= e), s),
  };
}
const d1 = (e) => e !== null;
function ao(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
  const s = e.filter(d1),
    a = i < 0 || (t && n !== "loop" && t % 2 === 1) ? 0 : s.length - 1;
  return !a || r === void 0 ? s[a] : r;
}
const h1 = { decay: Ja, inertia: Ja, tween: jr, keyframes: jr, spring: _s };
function vm(e) {
  typeof e.type == "string" && (e.type = h1[e.type]);
}
class Au {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const p1 = (e) => e / 100;
class ni extends Au {
  constructor(t) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.delayState = { done: !1, value: void 0 }),
      (this.stop = () => {
        var r, i;
        const { motionValue: n } = this.options;
        (n && n.updatedAt !== we.now() && this.tick(we.now()),
          (this.isStopped = !0),
          this.state !== "idle" &&
            (this.teardown(),
            (i = (r = this.options).onStop) == null || i.call(r)));
      }),
      (this.options = t),
      this.initAnimation(),
      this.play(),
      t.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: t } = this;
    vm(t);
    const {
      type: n = jr,
      repeat: r = 0,
      repeatDelay: i = 0,
      repeatType: s,
      velocity: o = 0,
    } = t;
    let { keyframes: a } = t;
    const l = n || jr;
    l !== jr &&
      typeof a[0] != "number" &&
      ((this.mixKeyframes = ci(p1, pm(a[0], a[1]))), (a = [0, 100]));
    const u = l({ ...t, keyframes: a });
    (s === "mirror" &&
      (this.mirroredGenerator = l({
        ...t,
        keyframes: [...a].reverse(),
        velocity: -o,
      })),
      u.calculatedDuration === null && (u.calculatedDuration = Mu(u)));
    const { calculatedDuration: c } = u;
    ((this.calculatedDuration = c),
      (this.resolvedDuration = c + i),
      (this.totalDuration = this.resolvedDuration * (r + 1) - i),
      (this.generator = u));
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = n);
  }
  tick(t, n = !1) {
    const {
      generator: r,
      totalDuration: i,
      mixKeyframes: s,
      mirroredGenerator: o,
      resolvedDuration: a,
      calculatedDuration: l,
    } = this;
    if (this.startTime === null) return r.next(0);
    const {
      delay: u = 0,
      keyframes: c,
      repeat: f,
      repeatType: d,
      repeatDelay: m,
      type: g,
      onUpdate: w,
      finalKeyframe: k,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 &&
        (this.startTime = Math.min(t - i / this.speed, this.startTime)),
      n ? (this.currentTime = t) : this.updateTime(t));
    const p = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
      h = this.playbackSpeed >= 0 ? p < 0 : p > i;
    ((this.currentTime = Math.max(p, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = i));
    let y = this.currentTime,
      x = r;
    if (f) {
      const T = Math.min(this.currentTime, i) / a;
      let j = Math.floor(T),
        P = T % 1;
      (!P && T >= 1 && (P = 1),
        P === 1 && j--,
        (j = Math.min(j, f + 1)),
        !!(j % 2) &&
          (d === "reverse"
            ? ((P = 1 - P), m && (P -= m / a))
            : d === "mirror" && (x = o)),
        (y = ot(0, 1, P) * a));
    }
    let S;
    (h
      ? ((this.delayState.value = c[0]), (S = this.delayState))
      : (S = x.next(y)),
      s && !h && (S.value = s(S.value)));
    let { done: M } = S;
    !h &&
      l !== null &&
      (M =
        this.playbackSpeed >= 0
          ? this.currentTime >= i
          : this.currentTime <= 0);
    const A =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && M));
    return (
      A && g !== Ja && (S.value = ao(c, this.options, k, this.speed)),
      w && w(S.value),
      A && this.finish(),
      S
    );
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return $e(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + $e(t);
  }
  get time() {
    return $e(this.currentTime);
  }
  set time(t) {
    ((t = Ie(t)),
      (this.currentTime = t),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = t)
        : this.driver &&
          (this.startTime = this.driver.now() - t / this.playbackSpeed),
      this.driver
        ? this.driver.start(!1)
        : ((this.startTime = 0),
          (this.state = "paused"),
          (this.holdTime = t),
          this.tick(t)));
  }
  getGeneratorVelocity() {
    const t = this.currentTime;
    if (t <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(t);
    const n = this.generator.next(t).value;
    return ym((r) => this.generator.next(r).value, t, n);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    (n && this.driver && this.updateTime(we.now()),
      (this.playbackSpeed = t),
      n && this.driver && (this.time = $e(this.currentTime)));
  }
  play() {
    var i, s;
    if (this.isStopped) return;
    const { driver: t = Jv, startTime: n } = this.options;
    (this.driver || (this.driver = t((o) => this.tick(o))),
      (s = (i = this.options).onPlay) == null || s.call(i));
    const r = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = r))
      : this.holdTime !== null
        ? (this.startTime = r - this.holdTime)
        : this.startTime || (this.startTime = n ?? r),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"),
      this.updateTime(we.now()),
      (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    var t, n;
    (this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      (n = (t = this.options).onComplete) == null || n.call(t));
  }
  cancel() {
    var t, n;
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      (n = (t = this.options).onCancel) == null || n.call(t));
  }
  teardown() {
    ((this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return ((this.startTime = 0), this.tick(t, !0));
  }
  attachTimeline(t) {
    var n;
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      (n = this.driver) == null || n.stop(),
      t.observe(this)
    );
  }
}
function m1(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
const un = (e) => (e * 180) / Math.PI,
  el = (e) => {
    const t = un(Math.atan2(e[1], e[0]));
    return tl(t);
  },
  y1 = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: el,
    rotateZ: el,
    skewX: (e) => un(Math.atan(e[1])),
    skewY: (e) => un(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  tl = (e) => ((e = e % 360), e < 0 && (e += 360), e),
  ff = el,
  df = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  hf = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  g1 = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: df,
    scaleY: hf,
    scale: (e) => (df(e) + hf(e)) / 2,
    rotateX: (e) => tl(un(Math.atan2(e[6], e[5]))),
    rotateY: (e) => tl(un(Math.atan2(-e[2], e[0]))),
    rotateZ: ff,
    rotate: ff,
    skewX: (e) => un(Math.atan(e[4])),
    skewY: (e) => un(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function nl(e) {
  return e.includes("scale") ? 1 : 0;
}
function rl(e, t) {
  if (!e || e === "none") return nl(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, i;
  if (n) ((r = g1), (i = n));
  else {
    const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = y1), (i = a));
  }
  if (!i) return nl(t);
  const s = r[t],
    o = i[1].split(",").map(x1);
  return typeof s == "function" ? s(o) : o[s];
}
const v1 = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return rl(n, t);
};
function x1(e) {
  return parseFloat(e.trim());
}
const sr = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  or = new Set(sr),
  pf = (e) => e === ir || e === L,
  w1 = new Set(["x", "y", "z"]),
  S1 = sr.filter((e) => !w1.has(e));
function k1(e) {
  const t = [];
  return (
    S1.forEach((n) => {
      const r = e.getValue(n);
      r !== void 0 &&
        (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const Rt = {
  width: (
    { x: e },
    { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r },
  ) => {
    const i = e.max - e.min;
    return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
  },
  height: (
    { y: e },
    { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r },
  ) => {
    const i = e.max - e.min;
    return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
  },
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => rl(t, "x"),
  y: (e, { transform: t }) => rl(t, "y"),
};
Rt.translateX = Rt.x;
Rt.translateY = Rt.y;
const dn = new Set();
let il = !1,
  sl = !1,
  ol = !1;
function xm() {
  if (sl) {
    const e = Array.from(dn).filter((r) => r.needsMeasurement),
      t = new Set(e.map((r) => r.element)),
      n = new Map();
    (t.forEach((r) => {
      const i = k1(r);
      i.length && (n.set(r, i), r.render());
    }),
      e.forEach((r) => r.measureInitialState()),
      t.forEach((r) => {
        r.render();
        const i = n.get(r);
        i &&
          i.forEach(([s, o]) => {
            var a;
            (a = r.getValue(s)) == null || a.set(o);
          });
      }),
      e.forEach((r) => r.measureEndState()),
      e.forEach((r) => {
        r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
      }));
  }
  ((sl = !1), (il = !1), dn.forEach((e) => e.complete(ol)), dn.clear());
}
function wm() {
  dn.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (sl = !0));
  });
}
function T1() {
  ((ol = !0), wm(), xm(), (ol = !1));
}
class Vu {
  constructor(t, n, r, i, s, o = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = n),
      (this.name = r),
      (this.motionValue = i),
      (this.element = s),
      (this.isAsync = o));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (dn.add(this), il || ((il = !0), F.read(wm), F.resolveKeyframes(xm)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: t,
      name: n,
      element: r,
      motionValue: i,
    } = this;
    if (t[0] === null) {
      const s = i == null ? void 0 : i.get(),
        o = t[t.length - 1];
      if (s !== void 0) t[0] = s;
      else if (r && n) {
        const a = r.readValue(n, o);
        a != null && (t[0] = a);
      }
      (t[0] === void 0 && (t[0] = o), i && s === void 0 && i.set(t[0]));
    }
    m1(t);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(t = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
      dn.delete(this));
  }
  cancel() {
    this.state === "scheduled" && (dn.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const C1 = (e) => e.startsWith("--");
function Sm(e, t, n) {
  C1(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
const E1 = {};
function Lu(e, t) {
  const n = bp(e);
  return () => E1[t] ?? n();
}
const ju = Lu(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  km = Lu(() => window.ViewTimeline !== void 0, "viewTimeline"),
  Tm = Lu(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  wr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  mf = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: wr([0, 0.65, 0.55, 1]),
    circOut: wr([0.55, 0, 1, 0.45]),
    backIn: wr([0.31, 0.01, 0.66, -0.59]),
    backOut: wr([0.33, 1.53, 0.69, 0.99]),
  };
function Cm(e, t) {
  if (e)
    return typeof e == "function"
      ? Tm()
        ? mm(e, t)
        : "ease-out"
      : sm(e)
        ? wr(e)
        : Array.isArray(e)
          ? e.map((n) => Cm(n, t) || mf.easeOut)
          : mf[e];
}
function P1(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: s = 0,
    repeatType: o = "loop",
    ease: a = "easeOut",
    times: l,
  } = {},
  u = void 0,
) {
  const c = { [t]: n };
  l && (c.offset = l);
  const f = Cm(a, i);
  Array.isArray(f) && (c.easing = f);
  const d = {
    delay: r,
    duration: i,
    easing: Array.isArray(f) ? "linear" : f,
    fill: "both",
    iterations: s + 1,
    direction: o === "reverse" ? "alternate" : "normal",
  };
  return (u && (d.pseudoElement = u), e.animate(c, d));
}
function Em(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function M1({ type: e, ...t }) {
  return Em(e) && Tm()
    ? e.applyToOptions(t)
    : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class Pm extends Au {
  constructor(t) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !t)
    )
      return;
    const {
      element: n,
      name: r,
      keyframes: i,
      pseudoElement: s,
      allowFlatten: o = !1,
      finalKeyframe: a,
      onComplete: l,
    } = t;
    ((this.isPseudoElement = !!s),
      (this.allowFlatten = o),
      (this.options = t),
      ei(typeof t.type != "string"));
    const u = M1(t);
    ((this.animation = P1(n, r, i, u, s)),
      u.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !s)) {
          const c = ao(i, this.options, a, this.speed);
          (this.updateMotionValue && this.updateMotionValue(c),
            Sm(n, r, c),
            this.animation.cancel());
        }
        (l == null || l(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" ||
      t === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    var n, r, i;
    const t = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement &&
      t != null &&
      t.isConnected &&
      ((i = (r = this.animation).commitStyles) == null || i.call(r));
  }
  get duration() {
    var n, r;
    const t =
      ((r =
        (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) ==
      null
        ? void 0
        : r.call(n).duration) || 0;
    return $e(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + $e(t);
  }
  get time() {
    return $e(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const n = this.finishedTime !== null;
    ((this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = Ie(t)),
      n && this.animation.pause());
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    (t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  attachTimeline({ timeline: t, rangeStart: n, rangeEnd: r, observe: i }) {
    var s;
    return (
      this.allowFlatten &&
        ((s = this.animation.effect) == null ||
          s.updateTiming({ easing: "linear" })),
      (this.animation.onfinish = null),
      t && ju()
        ? ((this.animation.timeline = t),
          n && (this.animation.rangeStart = n),
          r && (this.animation.rangeEnd = r),
          Le)
        : i(this)
    );
  }
}
const Mm = { anticipate: tm, backInOut: em, circInOut: rm };
function N1(e) {
  return e in Mm;
}
function A1(e) {
  typeof e.ease == "string" && N1(e.ease) && (e.ease = Mm[e.ease]);
}
const Ho = 10;
class V1 extends Pm {
  constructor(t) {
    (A1(t),
      vm(t),
      super(t),
      t.startTime !== void 0 &&
        t.autoplay !== !1 &&
        (this.startTime = t.startTime),
      (this.options = t));
  }
  updateMotionValue(t) {
    const {
      motionValue: n,
      onUpdate: r,
      onComplete: i,
      element: s,
      ...o
    } = this.options;
    if (!n) return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const a = new ni({ ...o, autoplay: !1 }),
      l = Math.max(Ho, we.now() - this.startTime),
      u = ot(0, Ho, l - Ho),
      c = a.sample(l).value,
      { name: f } = this.options;
    (s && f && Sm(s, f, c),
      n.setWithVelocity(a.sample(Math.max(0, l - u)).value, c, u),
      a.stop());
  }
}
const yf = (e, t) =>
  t === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" &&
          (it.test(e) || e === "0") &&
          !e.startsWith("url("))
      );
function L1(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function j1(e, t, n, r) {
  const i = e[0];
  if (i === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const s = e[e.length - 1],
    o = yf(i, t),
    a = yf(s, t);
  return !o || !a ? !1 : L1(e) || ((n === "spring" || Em(n)) && r);
}
function al(e) {
  ((e.duration = 0), (e.type = "keyframes"));
}
const Nm = new Set(["opacity", "clipPath", "filter", "transform"]),
  D1 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function R1(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && D1.test(e[t])) return !0;
  return !1;
}
const _1 = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ]),
  I1 = bp(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function F1(e) {
  var f;
  const {
    motionValue: t,
    name: n,
    repeatDelay: r,
    repeatType: i,
    damping: s,
    type: o,
    keyframes: a,
  } = e;
  if (
    !(
      ((f = t == null ? void 0 : t.owner) == null
        ? void 0
        : f.current) instanceof HTMLElement
    )
  )
    return !1;
  const { onUpdate: u, transformTemplate: c } = t.owner.getProps();
  return (
    I1() &&
    n &&
    (Nm.has(n) || (_1.has(n) && R1(a))) &&
    (n !== "transform" || !c) &&
    !u &&
    !r &&
    i !== "mirror" &&
    s !== 0 &&
    o !== "inertia"
  );
}
const z1 = 40;
class O1 extends Au {
  constructor({
    autoplay: t = !0,
    delay: n = 0,
    type: r = "keyframes",
    repeat: i = 0,
    repeatDelay: s = 0,
    repeatType: o = "loop",
    keyframes: a,
    name: l,
    motionValue: u,
    element: c,
    ...f
  }) {
    var g;
    (super(),
      (this.stop = () => {
        var w, k;
        (this._animation &&
          (this._animation.stop(),
          (w = this.stopTimeline) == null || w.call(this)),
          (k = this.keyframeResolver) == null || k.cancel());
      }),
      (this.createdAt = we.now()));
    const d = {
        autoplay: t,
        delay: n,
        type: r,
        repeat: i,
        repeatDelay: s,
        repeatType: o,
        name: l,
        motionValue: u,
        element: c,
        ...f,
      },
      m = (c == null ? void 0 : c.KeyframeResolver) || Vu;
    ((this.keyframeResolver = new m(
      a,
      (w, k, p) => this.onKeyframesResolved(w, k, d, !p),
      l,
      u,
      c,
    )),
      (g = this.keyframeResolver) == null || g.scheduleResolve());
  }
  onKeyframesResolved(t, n, r, i) {
    var p, h;
    this.keyframeResolver = void 0;
    const {
      name: s,
      type: o,
      velocity: a,
      delay: l,
      isHandoff: u,
      onUpdate: c,
    } = r;
    this.resolvedAt = we.now();
    let f = !0;
    j1(t, s, o, a) ||
      ((f = !1),
      (Xt.instantAnimations || !l) && (c == null || c(ao(t, r, n))),
      (t[0] = t[t.length - 1]),
      al(r),
      (r.repeat = 0));
    const m = {
        startTime: i
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > z1
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: n,
        ...r,
        keyframes: t,
      },
      g = f && !u && F1(m),
      w =
        (h = (p = m.motionValue) == null ? void 0 : p.owner) == null
          ? void 0
          : h.current;
    let k;
    if (g)
      try {
        k = new V1({ ...m, element: w });
      } catch {
        k = new ni(m);
      }
    else k = new ni(m);
    (k.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(Le),
      this.pendingTimeline &&
        ((this.stopTimeline = k.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = k));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {});
  }
  get animation() {
    var t;
    return (
      this._animation ||
        ((t = this.keyframeResolver) == null || t.resume(), T1()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(t))
        : (this.pendingTimeline = t),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t;
    (this._animation && this.animation.cancel(),
      (t = this.keyframeResolver) == null || t.cancel());
  }
}
function Am(e, t, n, r = 0, i = 1) {
  const s = Array.from(e)
      .sort((u, c) => u.sortNodePosition(c))
      .indexOf(t),
    o = e.size,
    a = (o - 1) * r;
  return typeof n == "function" ? n(s, o) : i === 1 ? s * r : a - s * r;
}
const B1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function U1(e) {
  const t = B1.exec(e);
  if (!t) return [,];
  const [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function Vm(e, t, n = 1) {
  const [r, i] = U1(e);
  if (!r) return;
  const s = window.getComputedStyle(t).getPropertyValue(r);
  if (s) {
    const o = s.trim();
    return Xp(o) ? parseFloat(o) : o;
  }
  return Tu(i) ? Vm(i, t, n + 1) : i;
}
const W1 = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  $1 = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  H1 = { type: "keyframes", duration: 0.8 },
  K1 = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  X1 = (e, { keyframes: t }) =>
    t.length > 2
      ? H1
      : or.has(e)
        ? e.startsWith("scale")
          ? $1(t[1])
          : W1
        : K1;
function Lm(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...r } = e;
    return { ...t, ...r };
  }
  return e;
}
function Du(e, t) {
  const n =
    (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? Lm(n, e) : n;
}
const G1 = new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
]);
function Y1(e) {
  for (const t in e) if (!G1.has(t)) return !0;
  return !1;
}
const Ru =
  (e, t, n, r = {}, i, s) =>
  (o) => {
    const a = Du(r, e) || {},
      l = a.delay || r.delay || 0;
    let { elapsed: u = 0 } = r;
    u = u - Ie(l);
    const c = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...a,
      delay: -u,
      onUpdate: (d) => {
        (t.set(d), a.onUpdate && a.onUpdate(d));
      },
      onComplete: () => {
        (o(), a.onComplete && a.onComplete());
      },
      name: e,
      motionValue: t,
      element: s ? void 0 : i,
    };
    (Y1(a) || Object.assign(c, X1(e, c)),
      c.duration && (c.duration = Ie(c.duration)),
      c.repeatDelay && (c.repeatDelay = Ie(c.repeatDelay)),
      c.from !== void 0 && (c.keyframes[0] = c.from));
    let f = !1;
    if (
      ((c.type === !1 || (c.duration === 0 && !c.repeatDelay)) &&
        (al(c), c.delay === 0 && (f = !0)),
      (Xt.instantAnimations ||
        Xt.skipAnimations ||
        (i != null && i.shouldSkipAnimations)) &&
        ((f = !0), al(c), (c.delay = 0)),
      (c.allowFlatten = !a.type && !a.ease),
      f && !s && t.get() !== void 0)
    ) {
      const d = ao(c.keyframes, a);
      if (d !== void 0) {
        F.update(() => {
          (c.onUpdate(d), c.onComplete());
        });
        return;
      }
    }
    return a.isSync ? new ni(c) : new O1(c);
  };
function gf(e) {
  const t = [{}, {}];
  return (
    e == null ||
      e.values.forEach((n, r) => {
        ((t[0][r] = n.get()), (t[1][r] = n.getVelocity()));
      }),
    t
  );
}
function _u(e, t, n, r) {
  if (typeof t == "function") {
    const [i, s] = gf(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  if (
    (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function")
  ) {
    const [i, s] = gf(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  return t;
}
function hn(e, t, n) {
  const r = e.getProps();
  return _u(r, t, n !== void 0 ? n : r.custom, e);
}
const jm = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...sr,
  ]),
  vf = 30,
  b1 = (e) => !isNaN(parseFloat(e)),
  Dr = { current: void 0 };
class Q1 {
  constructor(t, n = {}) {
    ((this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (r) => {
        var s;
        const i = we.now();
        if (
          (this.updatedAt !== i && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(r),
          this.current !== this.prev &&
            ((s = this.events.change) == null || s.notify(this.current),
            this.dependents))
        )
          for (const o of this.dependents) o.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = n.owner));
  }
  setCurrent(t) {
    ((this.current = t),
      (this.updatedAt = we.now()),
      this.canTrackVelocity === null &&
        t !== void 0 &&
        (this.canTrackVelocity = b1(this.current)));
  }
  setPrevFrameValue(t = this.current) {
    ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new xu());
    const r = this.events[t].add(n);
    return t === "change"
      ? () => {
          (r(),
            F.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = n));
  }
  set(t) {
    this.passiveEffect
      ? this.passiveEffect(t, this.updateAndNotify)
      : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, r) {
    (this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - r));
  }
  jump(t, n = !0) {
    (this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  dirty() {
    var t;
    (t = this.events.change) == null || t.notify(this.current);
  }
  addDependent(t) {
    (this.dependents || (this.dependents = new Set()), this.dependents.add(t));
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  get() {
    return (Dr.current && Dr.current.push(this), this.current);
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = we.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      t - this.updatedAt > vf
    )
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, vf);
    return wu(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        ((this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    var t, n;
    ((t = this.dependents) == null || t.clear(),
      (n = this.events.destroy) == null || n.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function tt(e, t) {
  return new Q1(e, t);
}
const ll = (e) => Array.isArray(e);
function Z1(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, tt(n));
}
function q1(e) {
  return ll(e) ? e[e.length - 1] || 0 : e;
}
function J1(e, t) {
  const n = hn(e, t);
  let { transitionEnd: r = {}, transition: i = {}, ...s } = n || {};
  s = { ...s, ...r };
  for (const o in s) {
    const a = q1(s[o]);
    Z1(e, o, a);
  }
}
const ae = (e) => !!(e && e.getVelocity);
function ex(e) {
  return !!(ae(e) && e.add);
}
function ul(e, t) {
  const n = e.getValue("willChange");
  if (ex(n)) return n.add(t);
  if (!n && Xt.WillChange) {
    const r = new Xt.WillChange("auto");
    (e.addValue("willChange", r), r.add(t));
  }
}
function Iu(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const tx = "framerAppearId",
  Dm = "data-" + Iu(tx);
function Rm(e) {
  return e.props[Dm];
}
function nx({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function _m(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: s, transitionEnd: o, ...a } = t;
  const l = e.getDefaultTransition();
  s = s ? Lm(s, l) : l;
  const u = s == null ? void 0 : s.reduceMotion;
  r && (s = r);
  const c = [],
    f = i && e.animationState && e.animationState.getState()[i];
  for (const d in a) {
    const m = e.getValue(d, e.latestValues[d] ?? null),
      g = a[d];
    if (g === void 0 || (f && nx(f, d))) continue;
    const w = { delay: n, ...Du(s || {}, d) },
      k = m.get();
    if (
      k !== void 0 &&
      !m.isAnimating() &&
      !Array.isArray(g) &&
      g === k &&
      !w.velocity
    ) {
      F.update(() => m.set(g));
      continue;
    }
    let p = !1;
    if (window.MotionHandoffAnimation) {
      const x = Rm(e);
      if (x) {
        const S = window.MotionHandoffAnimation(x, d, F);
        S !== null && ((w.startTime = S), (p = !0));
      }
    }
    ul(e, d);
    const h = u ?? e.shouldReduceMotion;
    m.start(Ru(d, m, g, h && jm.has(d) ? { type: !1 } : w, e, p));
    const y = m.animation;
    y && c.push(y);
  }
  if (o) {
    const d = () =>
      F.update(() => {
        o && J1(e, o);
      });
    c.length ? Promise.all(c).then(d) : d();
  }
  return c;
}
function cl(e, t, n = {}) {
  var l;
  const r = hn(
    e,
    t,
    n.type === "exit"
      ? (l = e.presenceContext) == null
        ? void 0
        : l.custom
      : void 0,
  );
  let { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  const s = r ? () => Promise.all(_m(e, r, n)) : () => Promise.resolve(),
    o =
      e.variantChildren && e.variantChildren.size
        ? (u = 0) => {
            const {
              delayChildren: c = 0,
              staggerChildren: f,
              staggerDirection: d,
            } = i;
            return rx(e, t, u, c, f, d, n);
          }
        : () => Promise.resolve(),
    { when: a } = i;
  if (a) {
    const [u, c] = a === "beforeChildren" ? [s, o] : [o, s];
    return u().then(() => c());
  } else return Promise.all([s(), o(n.delay)]);
}
function rx(e, t, n = 0, r = 0, i = 0, s = 1, o) {
  const a = [];
  for (const l of e.variantChildren)
    (l.notify("AnimationStart", t),
      a.push(
        cl(l, t, {
          ...o,
          delay:
            n +
            (typeof r == "function" ? 0 : r) +
            Am(e.variantChildren, l, r, i, s),
        }).then(() => l.notify("AnimationComplete", t)),
      ));
  return Promise.all(a);
}
function ix(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((s) => cl(e, s, n));
    r = Promise.all(i);
  } else if (typeof t == "string") r = cl(e, t, n);
  else {
    const i = typeof t == "function" ? hn(e, t, n.custom) : t;
    r = Promise.all(_m(e, i, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const sx = { test: (e) => e === "auto", parse: (e) => e },
  Im = (e) => (t) => t.test(e),
  Fm = [ir, L, pt, Pt, Rv, Dv, sx],
  xf = (e) => Fm.find(Im(e));
function ox(e) {
  return typeof e == "number"
    ? e === 0
    : e !== null
      ? e === "none" || e === "0" || Yp(e)
      : !0;
}
const ax = new Set(["brightness", "contrast", "saturate", "opacity"]);
function lx(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(Cu) || [];
  if (!r) return e;
  const i = n.replace(r, "");
  let s = ax.has(t) ? 1 : 0;
  return (r !== n && (s *= 100), t + "(" + s + i + ")");
}
const ux = /\b([a-z-]*)\(.*?\)/gu,
  fl = {
    ...it,
    getAnimatableNone: (e) => {
      const t = e.match(ux);
      return t ? t.map(lx).join(" ") : e;
    },
  },
  dl = {
    ...it,
    getAnimatableNone: (e) => {
      const t = it.parse(e);
      return it.createTransformer(e)(
        t.map((r) =>
          typeof r == "number"
            ? 0
            : typeof r == "object"
              ? { ...r, alpha: 1 }
              : r,
        ),
      );
    },
  },
  wf = { ...ir, transform: Math.round },
  cx = {
    rotate: Pt,
    rotateX: Pt,
    rotateY: Pt,
    rotateZ: Pt,
    scale: Ii,
    scaleX: Ii,
    scaleY: Ii,
    scaleZ: Ii,
    skew: Pt,
    skewX: Pt,
    skewY: Pt,
    distance: L,
    translateX: L,
    translateY: L,
    translateZ: L,
    x: L,
    y: L,
    z: L,
    perspective: L,
    transformPerspective: L,
    opacity: ti,
    originX: of,
    originY: of,
    originZ: L,
  },
  Fu = {
    borderWidth: L,
    borderTopWidth: L,
    borderRightWidth: L,
    borderBottomWidth: L,
    borderLeftWidth: L,
    borderRadius: L,
    borderTopLeftRadius: L,
    borderTopRightRadius: L,
    borderBottomRightRadius: L,
    borderBottomLeftRadius: L,
    width: L,
    maxWidth: L,
    height: L,
    maxHeight: L,
    top: L,
    right: L,
    bottom: L,
    left: L,
    inset: L,
    insetBlock: L,
    insetBlockStart: L,
    insetBlockEnd: L,
    insetInline: L,
    insetInlineStart: L,
    insetInlineEnd: L,
    padding: L,
    paddingTop: L,
    paddingRight: L,
    paddingBottom: L,
    paddingLeft: L,
    paddingBlock: L,
    paddingBlockStart: L,
    paddingBlockEnd: L,
    paddingInline: L,
    paddingInlineStart: L,
    paddingInlineEnd: L,
    margin: L,
    marginTop: L,
    marginRight: L,
    marginBottom: L,
    marginLeft: L,
    marginBlock: L,
    marginBlockStart: L,
    marginBlockEnd: L,
    marginInline: L,
    marginInlineStart: L,
    marginInlineEnd: L,
    fontSize: L,
    backgroundPositionX: L,
    backgroundPositionY: L,
    ...cx,
    zIndex: wf,
    fillOpacity: ti,
    strokeOpacity: ti,
    numOctaves: wf,
  },
  fx = {
    ...Fu,
    color: ne,
    backgroundColor: ne,
    outlineColor: ne,
    fill: ne,
    stroke: ne,
    borderColor: ne,
    borderTopColor: ne,
    borderRightColor: ne,
    borderBottomColor: ne,
    borderLeftColor: ne,
    filter: fl,
    WebkitFilter: fl,
    mask: dl,
    WebkitMask: dl,
  },
  zm = (e) => fx[e],
  dx = new Set([fl, dl]);
function Om(e, t) {
  let n = zm(e);
  return (
    dx.has(n) || (n = it),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
const hx = new Set(["auto", "none", "0"]);
function px(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i; ) {
    const s = e[r];
    (typeof s == "string" && !hx.has(s) && Jn(s).values.length && (i = e[r]),
      r++);
  }
  if (i && n) for (const s of t) e[s] = Om(n, i);
}
class mx extends Vu {
  constructor(t, n, r, i, s) {
    super(t, n, r, i, s, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let c = 0; c < t.length; c++) {
      let f = t[c];
      if (typeof f == "string" && ((f = f.trim()), Tu(f))) {
        const d = Vm(f, n.current);
        (d !== void 0 && (t[c] = d),
          c === t.length - 1 && (this.finalKeyframe = f));
      }
    }
    if ((this.resolveNoneKeyframes(), !jm.has(r) || t.length !== 2)) return;
    const [i, s] = t,
      o = xf(i),
      a = xf(s),
      l = sf(i),
      u = sf(s);
    if (l !== u && Rt[r]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (pf(o) && pf(a))
        for (let c = 0; c < t.length; c++) {
          const f = t[c];
          typeof f == "string" && (t[c] = parseFloat(f));
        }
      else Rt[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this,
      r = [];
    for (let i = 0; i < t.length; i++) (t[i] === null || ox(t[i])) && r.push(i);
    r.length && px(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current) return;
    (r === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Rt[r](
        t.measureViewportBox(),
        window.getComputedStyle(t.current),
      )),
      (n[0] = this.measuredOrigin));
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(r, i).jump(i, !1);
  }
  measureEndState() {
    var a;
    const { element: t, name: n, unresolvedKeyframes: r } = this;
    if (!t || !t.current) return;
    const i = t.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const s = r.length - 1,
      o = r[s];
    ((r[s] = Rt[n](t.measureViewportBox(), window.getComputedStyle(t.current))),
      o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o),
      (a = this.removedTransforms) != null &&
        a.length &&
        this.removedTransforms.forEach(([l, u]) => {
          t.getValue(l).set(u);
        }),
      this.resolveNoneKeyframes());
  }
}
function Bm(e, t, n) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    const i = document.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((r) => r != null);
}
const Um = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
function Rr(e) {
  return Gp(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
const { schedule: zu } = om(queueMicrotask, !1),
  Ze = { x: !1, y: !1 };
function Wm() {
  return Ze.x || Ze.y;
}
function yx(e) {
  return e === "x" || e === "y"
    ? Ze[e]
      ? null
      : ((Ze[e] = !0),
        () => {
          Ze[e] = !1;
        })
    : Ze.x || Ze.y
      ? null
      : ((Ze.x = Ze.y = !0),
        () => {
          Ze.x = Ze.y = !1;
        });
}
function $m(e, t) {
  const n = Bm(e),
    r = new AbortController(),
    i = { passive: !0, ...t, signal: r.signal };
  return [n, i, () => r.abort()];
}
function gx(e) {
  return !(e.pointerType === "touch" || Wm());
}
function vx(e, t, n = {}) {
  const [r, i, s] = $m(e, n);
  return (
    r.forEach((o) => {
      let a = !1,
        l = !1,
        u;
      const c = () => {
          o.removeEventListener("pointerleave", g);
        },
        f = (k) => {
          (u && (u(k), (u = void 0)), c());
        },
        d = (k) => {
          ((a = !1),
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", d),
            l && ((l = !1), f(k)));
        },
        m = () => {
          ((a = !0),
            window.addEventListener("pointerup", d, i),
            window.addEventListener("pointercancel", d, i));
        },
        g = (k) => {
          if (k.pointerType !== "touch") {
            if (a) {
              l = !0;
              return;
            }
            f(k);
          }
        },
        w = (k) => {
          if (!gx(k)) return;
          l = !1;
          const p = t(o, k);
          typeof p == "function" &&
            ((u = p), o.addEventListener("pointerleave", g, i));
        };
      (o.addEventListener("pointerenter", w, i),
        o.addEventListener("pointerdown", m, i));
    }),
    s
  );
}
const Hm = (e, t) => (t ? (e === t ? !0 : Hm(e, t.parentElement)) : !1),
  Ou = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1,
  xx = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function wx(e) {
  return xx.has(e.tagName) || e.isContentEditable === !0;
}
const Sx = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function kx(e) {
  return Sx.has(e.tagName) || e.isContentEditable === !0;
}
const ns = new WeakSet();
function Sf(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Ko(e, t) {
  e.dispatchEvent(
    new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }),
  );
}
const Tx = (e, t) => {
  const n = e.currentTarget;
  if (!n) return;
  const r = Sf(() => {
    if (ns.has(n)) return;
    Ko(n, "down");
    const i = Sf(() => {
        Ko(n, "up");
      }),
      s = () => Ko(n, "cancel");
    (n.addEventListener("keyup", i, t), n.addEventListener("blur", s, t));
  });
  (n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
};
function kf(e) {
  return Ou(e) && !Wm();
}
const Tf = new WeakSet();
function Cx(e, t, n = {}) {
  const [r, i, s] = $m(e, n),
    o = (a) => {
      const l = a.currentTarget;
      if (!kf(a) || Tf.has(a)) return;
      (ns.add(l), n.stopPropagation && Tf.add(a));
      const u = t(l, a),
        c = (m, g) => {
          (window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", d),
            ns.has(l) && ns.delete(l),
            kf(m) && typeof u == "function" && u(m, { success: g }));
        },
        f = (m) => {
          c(
            m,
            l === window ||
              l === document ||
              n.useGlobalTarget ||
              Hm(l, m.target),
          );
        },
        d = (m) => {
          c(m, !1);
        };
      (window.addEventListener("pointerup", f, i),
        window.addEventListener("pointercancel", d, i));
    };
  return (
    r.forEach((a) => {
      ((n.useGlobalTarget ? window : a).addEventListener("pointerdown", o, i),
        Rr(a) &&
          (a.addEventListener("focus", (u) => Tx(u, i)),
          !wx(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0)));
    }),
    s
  );
}
function Bu(e) {
  return Gp(e) && "ownerSVGElement" in e;
}
const rs = new WeakMap();
let Mt;
const Km = (e, t, n) => (r, i) =>
    i && i[0]
      ? i[0][e + "Size"]
      : Bu(r) && "getBBox" in r
        ? r.getBBox()[t]
        : r[n],
  Ex = Km("inline", "width", "offsetWidth"),
  Px = Km("block", "height", "offsetHeight");
function Mx({ target: e, borderBoxSize: t }) {
  var n;
  (n = rs.get(e)) == null ||
    n.forEach((r) => {
      r(e, {
        get width() {
          return Ex(e, t);
        },
        get height() {
          return Px(e, t);
        },
      });
    });
}
function Nx(e) {
  e.forEach(Mx);
}
function Ax() {
  typeof ResizeObserver > "u" || (Mt = new ResizeObserver(Nx));
}
function Vx(e, t) {
  Mt || Ax();
  const n = Bm(e);
  return (
    n.forEach((r) => {
      let i = rs.get(r);
      (i || ((i = new Set()), rs.set(r, i)),
        i.add(t),
        Mt == null || Mt.observe(r));
    }),
    () => {
      n.forEach((r) => {
        const i = rs.get(r);
        (i == null || i.delete(t),
          (i != null && i.size) || Mt == null || Mt.unobserve(r));
      });
    }
  );
}
const is = new Set();
let Fn;
function Lx() {
  ((Fn = () => {
    const e = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    is.forEach((t) => t(e));
  }),
    window.addEventListener("resize", Fn));
}
function jx(e) {
  return (
    is.add(e),
    Fn || Lx(),
    () => {
      (is.delete(e),
        !is.size &&
          typeof Fn == "function" &&
          (window.removeEventListener("resize", Fn), (Fn = void 0)));
    }
  );
}
function hl(e, t) {
  return typeof e == "function" ? jx(e) : Vx(e, t);
}
function Xm(e, t) {
  let n;
  const r = () => {
    const { currentTime: i } = t,
      o = (i === null ? 0 : i.value) / 100;
    (n !== o && e(o), (n = o));
  };
  return (F.preUpdate(r, !0), () => Ge(r));
}
function Dx(e) {
  return Bu(e) && e.tagName === "svg";
}
function Rx(...e) {
  const t = !Array.isArray(e[0]),
    n = t ? 0 : -1,
    r = e[0 + n],
    i = e[1 + n],
    s = e[2 + n],
    o = e[3 + n],
    a = Nu(i, s, o);
  return t ? a(r) : a;
}
function _x(e, t, n = {}) {
  const r = e.get();
  let i = null,
    s = r,
    o;
  const a = typeof r == "string" ? r.replace(/[\d.-]/g, "") : void 0,
    l = () => {
      (i && (i.stop(), (i = null)), (e.animation = void 0));
    },
    u = () => {
      const f = Cf(e.get()),
        d = Cf(s);
      if (f === d) {
        l();
        return;
      }
      const m = i ? i.getGeneratorVelocity() : e.getVelocity();
      (l(),
        (i = new ni({
          keyframes: [f, d],
          velocity: m,
          type: "spring",
          restDelta: 0.001,
          restSpeed: 0.01,
          ...n,
          onUpdate: o,
        })));
    },
    c = () => {
      var f;
      (u(),
        (e.animation = i ?? void 0),
        (f = e.events.animationStart) == null || f.notify(),
        i == null ||
          i.then(() => {
            var d;
            ((e.animation = void 0),
              (d = e.events.animationComplete) == null || d.notify());
          }));
    };
  if (
    (e.attach((f, d) => {
      ((s = f), (o = (m) => d(Xo(m, a))), F.postRender(c));
    }, l),
    ae(t))
  ) {
    let f = n.skipInitialAnimation === !0;
    const d = t.on("change", (g) => {
        f ? ((f = !1), e.jump(Xo(g, a), !1)) : e.set(Xo(g, a));
      }),
      m = e.on("destroy", d);
    return () => {
      (d(), m());
    };
  }
  return l;
}
function Xo(e, t) {
  return t ? e + t : e;
}
function Cf(e) {
  return typeof e == "number" ? e : parseFloat(e);
}
const Ix = [...Fm, ne, it],
  Fx = (e) => Ix.find(Im(e)),
  Ef = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  zn = () => ({ x: Ef(), y: Ef() }),
  Pf = () => ({ min: 0, max: 0 }),
  ie = () => ({ x: Pf(), y: Pf() }),
  zx = new WeakMap();
function lo(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function ri(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Uu = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Wu = ["initial", ...Uu];
function uo(e) {
  return lo(e.animate) || Wu.some((t) => ri(e[t]));
}
function Gm(e) {
  return !!(uo(e) || e.variants);
}
function Ox(e, t, n) {
  for (const r in t) {
    const i = t[r],
      s = n[r];
    if (ae(i)) e.addValue(r, i);
    else if (ae(s)) e.addValue(r, tt(i, { owner: e }));
    else if (s !== i)
      if (e.hasValue(r)) {
        const o = e.getValue(r);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(r);
        e.addValue(r, tt(o !== void 0 ? o : i, { owner: e }));
      }
  }
  for (const r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
const pl = { current: null },
  Ym = { current: !1 },
  Bx = typeof window < "u";
function Ux() {
  if (((Ym.current = !0), !!Bx))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (pl.current = e.matches);
      (e.addEventListener("change", t), t());
    } else pl.current = !1;
}
const Mf = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let Is = {};
function bm(e) {
  Is = e;
}
function Wx() {
  return Is;
}
class $x {
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: r,
      reducedMotionConfig: i,
      skipAnimations: s,
      blockInitialAnimation: o,
      visualState: a,
    },
    l = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = Vu),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const m = we.now();
        this.renderScheduledAt < m &&
          ((this.renderScheduledAt = m), F.render(this.render, !1, !0));
      }));
    const { latestValues: u, renderState: c } = a;
    ((this.latestValues = u),
      (this.baseTarget = { ...u }),
      (this.initialValues = n.initial ? { ...u } : {}),
      (this.renderState = c),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = r),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.skipAnimationsConfig = s),
      (this.options = l),
      (this.blockInitialAnimation = !!o),
      (this.isControllingVariants = uo(n)),
      (this.isVariantNode = Gm(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: f, ...d } = this.scrapeMotionValuesFromProps(
      n,
      {},
      this,
    );
    for (const m in d) {
      const g = d[m];
      u[m] !== void 0 && ae(g) && g.set(u[m]);
    }
  }
  mount(t) {
    var n, r;
    if (this.hasBeenMounted)
      for (const i in this.initialValues)
        ((n = this.values.get(i)) == null || n.jump(this.initialValues[i]),
          (this.latestValues[i] = this.initialValues[i]));
    ((this.current = t),
      zx.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((i, s) => this.bindToMotionValue(s, i)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (Ym.current || Ux(), (this.shouldReduceMotion = pl.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      (r = this.parent) == null || r.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0));
  }
  unmount() {
    var t;
    (this.projection && this.projection.unmount(),
      Ge(this.notifyUpdate),
      Ge(this.render),
      this.valueSubscriptions.forEach((n) => n()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      (t = this.parent) == null || t.removeChild(this));
    for (const n in this.events) this.events[n].clear();
    for (const n in this.features) {
      const r = this.features[n];
      r && (r.unmount(), (r.isMounted = !1));
    }
    this.current = null;
  }
  addChild(t) {
    (this.children.add(t),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(t));
  }
  removeChild(t) {
    (this.children.delete(t),
      this.enteringChildren && this.enteringChildren.delete(t));
  }
  bindToMotionValue(t, n) {
    if (
      (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
      n.accelerate && Nm.has(t) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: o,
          keyframes: a,
          times: l,
          ease: u,
          duration: c,
        } = n.accelerate,
        f = new Pm({
          element: this.current,
          name: t,
          keyframes: a,
          times: l,
          ease: u,
          duration: Ie(c),
        }),
        d = o(f);
      this.valueSubscriptions.set(t, () => {
        (d(), f.cancel());
      });
      return;
    }
    const r = or.has(t);
    r && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      ((this.latestValues[t] = o),
        this.props.onUpdate && F.preRender(this.notifyUpdate),
        r && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender());
    });
    let s;
    (typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (s = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        (i(), s && s(), n.owner && n.stop());
      }));
  }
  sortNodePosition(t) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Is) {
      const n = Is[t];
      if (!n) continue;
      const { isEnabled: r, Feature: i } = n;
      if (
        (!this.features[t] &&
          i &&
          r(this.props) &&
          (this.features[t] = new i(this)),
        this.features[t])
      ) {
        const s = this.features[t];
        s.isMounted ? s.update() : (s.mount(), (s.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : ie();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    ((t.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n));
    for (let r = 0; r < Mf.length; r++) {
      const i = Mf[r];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](),
        delete this.propEventSubscriptions[i]);
      const s = "on" + i,
        o = t[s];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    ((this.prevMotionValues = Ox(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (
        n.variantChildren && n.variantChildren.add(t),
        () => n.variantChildren.delete(t)
      );
  }
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r &&
      (r && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    (n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return (
      r === void 0 &&
        n !== void 0 &&
        ((r = tt(n === null ? void 0 : n, { owner: this })),
        this.addValue(t, r)),
      r
    );
  }
  readValue(t, n) {
    let r =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (this.getBaseTargetFromProps(this.props, t) ??
          this.readValueFromInstance(this.current, t, this.options));
    return (
      r != null &&
        (typeof r == "string" && (Xp(r) || Yp(r))
          ? (r = parseFloat(r))
          : !Fx(r) && it.test(n) && (r = Om(t, n)),
        this.setBaseTarget(t, ae(r) ? r.get() : r)),
      ae(r) ? r.get() : r
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var s;
    const { initial: n } = this.props;
    let r;
    if (typeof n == "string" || typeof n == "object") {
      const o = _u(
        this.props,
        n,
        (s = this.presenceContext) == null ? void 0 : s.custom,
      );
      o && (r = o[t]);
    }
    if (n && r !== void 0) return r;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !ae(i)
      ? i
      : this.initialValues[t] !== void 0 && r === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, n) {
    return (
      this.events[t] || (this.events[t] = new xu()),
      this.events[t].add(n)
    );
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    zu.render(this.render);
  }
}
class Qm extends $x {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = mx));
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    const r = t.style;
    return r ? r[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    (delete n[t], delete r[t]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    ae(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
class Qt {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
function Zm({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function Hx({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function Kx(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Go(e) {
  return e === void 0 || e === 1;
}
function ml({ scale: e, scaleX: t, scaleY: n }) {
  return !Go(e) || !Go(t) || !Go(n);
}
function rn(e) {
  return (
    ml(e) ||
    qm(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function qm(e) {
  return Nf(e.x) || Nf(e.y);
}
function Nf(e) {
  return e && e !== "0%";
}
function Fs(e, t, n) {
  const r = e - n,
    i = t * r;
  return n + i;
}
function Af(e, t, n, r, i) {
  return (i !== void 0 && (e = Fs(e, i, r)), Fs(e, n, r) + t);
}
function yl(e, t = 0, n = 1, r, i) {
  ((e.min = Af(e.min, t, n, r, i)), (e.max = Af(e.max, t, n, r, i)));
}
function Jm(e, { x: t, y: n }) {
  (yl(e.x, t.translate, t.scale, t.originPoint),
    yl(e.y, n.translate, n.scale, n.originPoint));
}
const Vf = 0.999999999999,
  Lf = 1.0000000000001;
function Xx(e, t, n, r = !1) {
  var a;
  const i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let s, o;
  for (let l = 0; l < i; l++) {
    ((s = n[l]), (o = s.projectionDelta));
    const { visualElement: u } = s.options;
    (u && u.props.style && u.props.style.display === "contents") ||
      (r &&
        s.options.layoutScroll &&
        s.scroll &&
        s !== s.root &&
        (ct(e.x, -s.scroll.offset.x), ct(e.y, -s.scroll.offset.y)),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), Jm(e, o)),
      r &&
        rn(s.latestValues) &&
        ss(e, s.latestValues, (a = s.layout) == null ? void 0 : a.layoutBox));
  }
  (t.x < Lf && t.x > Vf && (t.x = 1), t.y < Lf && t.y > Vf && (t.y = 1));
}
function ct(e, t) {
  ((e.min += t), (e.max += t));
}
function jf(e, t, n, r, i = 0.5) {
  const s = H(e.min, e.max, i);
  yl(e, t, n, s, r);
}
function Df(e, t) {
  return typeof e == "string" ? (parseFloat(e) / 100) * (t.max - t.min) : e;
}
function ss(e, t, n) {
  const r = n ?? e;
  (jf(e.x, Df(t.x, r.x), t.scaleX, t.scale, t.originX),
    jf(e.y, Df(t.y, r.y), t.scaleY, t.scale, t.originY));
}
function ey(e, t) {
  return Zm(Kx(e.getBoundingClientRect(), t));
}
function Gx(e, t, n) {
  const r = ey(e, n),
    { scroll: i } = t;
  return (i && (ct(r.x, i.offset.x), ct(r.y, i.offset.y)), r);
}
const Yx = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  bx = sr.length;
function Qx(e, t, n) {
  let r = "",
    i = !0;
  for (let s = 0; s < bx; s++) {
    const o = sr[s],
      a = e[o];
    if (a === void 0) continue;
    let l = !0;
    if (typeof a == "number") l = a === (o.startsWith("scale") ? 1 : 0);
    else {
      const u = parseFloat(a);
      l = o.startsWith("scale") ? u === 1 : u === 0;
    }
    if (!l || n) {
      const u = Um(a, Fu[o]);
      if (!l) {
        i = !1;
        const c = Yx[o] || o;
        r += `${c}(${u}) `;
      }
      n && (t[o] = u);
    }
  }
  return ((r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r);
}
function $u(e, t, n) {
  const { style: r, vars: i, transformOrigin: s } = e;
  let o = !1,
    a = !1;
  for (const l in t) {
    const u = t[l];
    if (or.has(l)) {
      o = !0;
      continue;
    } else if (lm(l)) {
      i[l] = u;
      continue;
    } else {
      const c = Um(u, Fu[l]);
      l.startsWith("origin") ? ((a = !0), (s[l] = c)) : (r[l] = c);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = Qx(t, e.transform, n))
        : r.transform && (r.transform = "none")),
    a)
  ) {
    const { originX: l = "50%", originY: u = "50%", originZ: c = 0 } = s;
    r.transformOrigin = `${l} ${u} ${c}`;
  }
}
function ty(e, { style: t, vars: n }, r, i) {
  const s = e.style;
  let o;
  for (o in t) s[o] = t[o];
  i == null || i.applyProjectionStyles(s, r);
  for (o in n) s.setProperty(o, n[o]);
}
function Rf(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const mr = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (L.test(e)) e = parseFloat(e);
        else return e;
      const n = Rf(e, t.target.x),
        r = Rf(e, t.target.y);
      return `${n}% ${r}%`;
    },
  },
  Zx = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        i = it.parse(e);
      if (i.length > 5) return r;
      const s = it.createTransformer(e),
        o = typeof i[0] != "number" ? 1 : 0,
        a = n.x.scale * t.x,
        l = n.y.scale * t.y;
      ((i[0 + o] /= a), (i[1 + o] /= l));
      const u = H(a, l, 0.5);
      return (
        typeof i[2 + o] == "number" && (i[2 + o] /= u),
        typeof i[3 + o] == "number" && (i[3 + o] /= u),
        s(i)
      );
    },
  },
  gl = {
    borderRadius: {
      ...mr,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: mr,
    borderTopRightRadius: mr,
    borderBottomLeftRadius: mr,
    borderBottomRightRadius: mr,
    boxShadow: Zx,
  };
function ny(e, { layout: t, layoutId: n }) {
  return (
    or.has(e) ||
    e.startsWith("origin") ||
    ((t || n !== void 0) && (!!gl[e] || e === "opacity"))
  );
}
function Hu(e, t, n) {
  var o;
  const r = e.style,
    i = t == null ? void 0 : t.style,
    s = {};
  if (!r) return s;
  for (const a in r)
    (ae(r[a]) ||
      (i && ae(i[a])) ||
      ny(a, e) ||
      ((o = n == null ? void 0 : n.getValue(a)) == null
        ? void 0
        : o.liveStyle) !== void 0) &&
      (s[a] = r[a]);
  return s;
}
function qx(e) {
  return window.getComputedStyle(e);
}
class Jx extends Qm {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = ty));
  }
  readValueFromInstance(t, n) {
    var r;
    if (or.has(n))
      return (r = this.projection) != null && r.isProjecting ? nl(n) : v1(t, n);
    {
      const i = qx(t),
        s = (lm(n) ? i.getPropertyValue(n) : i[n]) || 0;
      return typeof s == "string" ? s.trim() : s;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return ey(t, n);
  }
  build(t, n, r) {
    $u(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Hu(t, n, r);
  }
}
const ew = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  tw = { offset: "strokeDashoffset", array: "strokeDasharray" };
function nw(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  const s = i ? ew : tw;
  ((e[s.offset] = `${-r}`), (e[s.array] = `${t} ${n}`));
}
const rw = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function ry(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: i,
    pathSpacing: s = 1,
    pathOffset: o = 0,
    ...a
  },
  l,
  u,
  c,
) {
  if (($u(e, a, u), l)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: f, style: d } = e;
  (f.transform && ((d.transform = f.transform), delete f.transform),
    (d.transform || f.transformOrigin) &&
      ((d.transformOrigin = f.transformOrigin ?? "50% 50%"),
      delete f.transformOrigin),
    d.transform &&
      ((d.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box"),
      delete f.transformBox));
  for (const m of rw) f[m] !== void 0 && ((d[m] = f[m]), delete f[m]);
  (t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    i !== void 0 && nw(f, i, s, o, !1));
}
const iy = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  sy = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function iw(e, t, n, r) {
  ty(e, t, void 0, r);
  for (const i in t.attrs) e.setAttribute(iy.has(i) ? i : Iu(i), t.attrs[i]);
}
function oy(e, t, n) {
  const r = Hu(e, t, n);
  for (const i in e)
    if (ae(e[i]) || ae(t[i])) {
      const s =
        sr.indexOf(i) !== -1
          ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
          : i;
      r[s] = e[i];
    }
  return r;
}
class sw extends Qm {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = ie));
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (or.has(n)) {
      const r = zm(n);
      return (r && r.default) || 0;
    }
    return ((n = iy.has(n) ? n : Iu(n)), t.getAttribute(n));
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return oy(t, n, r);
  }
  build(t, n, r) {
    ry(t, n, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(t, n, r, i) {
    iw(t, n, r, i);
  }
  mount(t) {
    ((this.isSVGTag = sy(t.tagName)), super.mount(t));
  }
}
const ow = Wu.length;
function ay(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? ay(e.parent) || {} : {};
    return (e.props.initial !== void 0 && (n.initial = e.props.initial), n);
  }
  const t = {};
  for (let n = 0; n < ow; n++) {
    const r = Wu[n],
      i = e.props[r];
    (ri(i) || i === !1) && (t[r] = i);
  }
  return t;
}
function ly(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
const aw = [...Uu].reverse(),
  lw = Uu.length;
function uw(e) {
  return (t) =>
    Promise.all(t.map(({ animation: n, options: r }) => ix(e, n, r)));
}
function cw(e) {
  let t = uw(e),
    n = _f(),
    r = !0,
    i = !1;
  const s = (u) => (c, f) => {
    var m;
    const d = hn(
      e,
      f,
      u === "exit"
        ? (m = e.presenceContext) == null
          ? void 0
          : m.custom
        : void 0,
    );
    if (d) {
      const { transition: g, transitionEnd: w, ...k } = d;
      c = { ...c, ...k, ...w };
    }
    return c;
  };
  function o(u) {
    t = u(e);
  }
  function a(u) {
    const { props: c } = e,
      f = ay(e.parent) || {},
      d = [],
      m = new Set();
    let g = {},
      w = 1 / 0;
    for (let p = 0; p < lw; p++) {
      const h = aw[p],
        y = n[h],
        x = c[h] !== void 0 ? c[h] : f[h],
        S = ri(x),
        M = h === u ? y.isActive : null;
      M === !1 && (w = p);
      let A = x === f[h] && x !== c[h] && S;
      if (
        (A && (r || i) && e.manuallyAnimateOnMount && (A = !1),
        (y.protectedKeys = { ...g }),
        (!y.isActive && M === null) ||
          (!x && !y.prevProp) ||
          lo(x) ||
          typeof x == "boolean")
      )
        continue;
      if (h === "exit" && y.isActive && M !== !0) {
        y.prevResolvedValues && (g = { ...g, ...y.prevResolvedValues });
        continue;
      }
      const T = fw(y.prevProp, x);
      let j = T || (h === u && y.isActive && !A && S) || (p > w && S),
        P = !1;
      const I = Array.isArray(x) ? x : [x];
      let Y = I.reduce(s(h), {});
      M === !1 && (Y = {});
      const { prevResolvedValues: ve = {} } = y,
        je = { ...ve, ...Y },
        Ye = (N) => {
          ((j = !0),
            m.has(N) && ((P = !0), m.delete(N)),
            (y.needsAnimating[N] = !0));
          const D = e.getValue(N);
          D && (D.liveStyle = !1);
        };
      for (const N in je) {
        const D = Y[N],
          R = ve[N];
        if (g.hasOwnProperty(N)) continue;
        let B = !1;
        (ll(D) && ll(R) ? (B = !ly(D, R)) : (B = D !== R),
          B
            ? D != null
              ? Ye(N)
              : m.add(N)
            : D !== void 0 && m.has(N)
              ? Ye(N)
              : (y.protectedKeys[N] = !0));
      }
      ((y.prevProp = x),
        (y.prevResolvedValues = Y),
        y.isActive && (g = { ...g, ...Y }),
        (r || i) && e.blockInitialAnimation && (j = !1));
      const Ee = A && T;
      j &&
        (!Ee || P) &&
        d.push(
          ...I.map((N) => {
            const D = { type: h };
            if (
              typeof N == "string" &&
              (r || i) &&
              !Ee &&
              e.manuallyAnimateOnMount &&
              e.parent
            ) {
              const { parent: R } = e,
                B = hn(R, N);
              if (R.enteringChildren && B) {
                const { delayChildren: te } = B.transition || {};
                D.delay = Am(R.enteringChildren, e, te);
              }
            }
            return { animation: N, options: D };
          }),
        );
    }
    if (m.size) {
      const p = {};
      if (typeof c.initial != "boolean") {
        const h = hn(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
        h && h.transition && (p.transition = h.transition);
      }
      (m.forEach((h) => {
        const y = e.getBaseTarget(h),
          x = e.getValue(h);
        (x && (x.liveStyle = !0), (p[h] = y ?? null));
      }),
        d.push({ animation: p }));
    }
    let k = !!d.length;
    return (
      r &&
        (c.initial === !1 || c.initial === c.animate) &&
        !e.manuallyAnimateOnMount &&
        (k = !1),
      (r = !1),
      (i = !1),
      k ? t(d) : Promise.resolve()
    );
  }
  function l(u, c) {
    var d;
    if (n[u].isActive === c) return Promise.resolve();
    ((d = e.variantChildren) == null ||
      d.forEach((m) => {
        var g;
        return (g = m.animationState) == null ? void 0 : g.setActive(u, c);
      }),
      (n[u].isActive = c));
    const f = a(u);
    for (const m in n) n[m].protectedKeys = {};
    return f;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      ((n = _f()), (i = !0));
    },
  };
}
function fw(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !ly(t, e) : !1;
}
function en(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function _f() {
  return {
    animate: en(!0),
    whileInView: en(),
    whileHover: en(),
    whileTap: en(),
    whileDrag: en(),
    whileFocus: en(),
    exit: en(),
  };
}
function vl(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Qe(e, t) {
  (vl(e.x, t.x), vl(e.y, t.y));
}
function If(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
const uy = 1e-4,
  dw = 1 - uy,
  hw = 1 + uy,
  cy = 0.01,
  pw = 0 - cy,
  mw = 0 + cy;
function Se(e) {
  return e.max - e.min;
}
function yw(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Ff(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = H(t.min, t.max, e.origin)),
    (e.scale = Se(n) / Se(t)),
    (e.translate = H(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= dw && e.scale <= hw) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= pw && e.translate <= mw) || isNaN(e.translate)) &&
      (e.translate = 0));
}
function _r(e, t, n, r) {
  (Ff(e.x, t.x, n.x, r ? r.originX : void 0),
    Ff(e.y, t.y, n.y, r ? r.originY : void 0));
}
function zf(e, t, n, r = 0) {
  const i = r ? H(n.min, n.max, r) : n.min;
  ((e.min = i + t.min), (e.max = e.min + Se(t)));
}
function gw(e, t, n, r) {
  (zf(e.x, t.x, n.x, r == null ? void 0 : r.x),
    zf(e.y, t.y, n.y, r == null ? void 0 : r.y));
}
function Of(e, t, n, r = 0) {
  const i = r ? H(n.min, n.max, r) : n.min;
  ((e.min = t.min - i), (e.max = e.min + Se(t)));
}
function zs(e, t, n, r) {
  (Of(e.x, t.x, n.x, r == null ? void 0 : r.x),
    Of(e.y, t.y, n.y, r == null ? void 0 : r.y));
}
function Bf(e, t, n, r, i) {
  return (
    (e -= t),
    (e = Fs(e, 1 / n, r)),
    i !== void 0 && (e = Fs(e, 1 / i, r)),
    e
  );
}
function vw(e, t = 0, n = 1, r = 0.5, i, s = e, o = e) {
  if (
    (pt.test(t) &&
      ((t = parseFloat(t)), (t = H(o.min, o.max, t / 100) - o.min)),
    typeof t != "number")
  )
    return;
  let a = H(s.min, s.max, r);
  (e === s && (a -= t),
    (e.min = Bf(e.min, t, n, a, i)),
    (e.max = Bf(e.max, t, n, a, i)));
}
function Uf(e, t, [n, r, i], s, o) {
  vw(e, t[n], t[r], t[i], t.scale, s, o);
}
const xw = ["x", "scaleX", "originX"],
  ww = ["y", "scaleY", "originY"];
function Wf(e, t, n, r) {
  (Uf(e.x, t, xw, n ? n.x : void 0, r ? r.x : void 0),
    Uf(e.y, t, ww, n ? n.y : void 0, r ? r.y : void 0));
}
function $f(e) {
  return e.translate === 0 && e.scale === 1;
}
function fy(e) {
  return $f(e.x) && $f(e.y);
}
function Hf(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Sw(e, t) {
  return Hf(e.x, t.x) && Hf(e.y, t.y);
}
function Kf(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function dy(e, t) {
  return Kf(e.x, t.x) && Kf(e.y, t.y);
}
function Xf(e) {
  return Se(e.x) / Se(e.y);
}
function Gf(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
function ut(e) {
  return [e("x"), e("y")];
}
function kw(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x,
    s = e.y.translate / t.y,
    o = (n == null ? void 0 : n.z) || 0;
  if (
    ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const {
      transformPerspective: u,
      rotate: c,
      rotateX: f,
      rotateY: d,
      skewX: m,
      skewY: g,
    } = n;
    (u && (r = `perspective(${u}px) ${r}`),
      c && (r += `rotate(${c}deg) `),
      f && (r += `rotateX(${f}deg) `),
      d && (r += `rotateY(${d}deg) `),
      m && (r += `skewX(${m}deg) `),
      g && (r += `skewY(${g}deg) `));
  }
  const a = e.x.scale * t.x,
    l = e.y.scale * t.y;
  return ((a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none");
}
const hy = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomLeftRadius",
    "borderBottomRightRadius",
  ],
  Tw = hy.length,
  Yf = (e) => (typeof e == "string" ? parseFloat(e) : e),
  bf = (e) => typeof e == "number" || L.test(e);
function Cw(e, t, n, r, i, s) {
  i
    ? ((e.opacity = H(0, n.opacity ?? 1, Ew(r))),
      (e.opacityExit = H(t.opacity ?? 1, 0, Pw(r))))
    : s && (e.opacity = H(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let o = 0; o < Tw; o++) {
    const a = hy[o];
    let l = Qf(t, a),
      u = Qf(n, a);
    if (l === void 0 && u === void 0) continue;
    (l || (l = 0),
      u || (u = 0),
      l === 0 || u === 0 || bf(l) === bf(u)
        ? ((e[a] = Math.max(H(Yf(l), Yf(u), r), 0)),
          (pt.test(u) || pt.test(l)) && (e[a] += "%"))
        : (e[a] = u));
  }
  (t.rotate || n.rotate) && (e.rotate = H(t.rotate || 0, n.rotate || 0, r));
}
function Qf(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const Ew = py(0, 0.5, nm),
  Pw = py(0.5, 0.95, Le);
function py(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(qn(e, t, r)));
}
function Mw(e, t, n) {
  const r = ae(e) ? e : tt(e);
  return (r.start(Ru("", r, t, n)), r.animation);
}
function ii(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
const Nw = (e, t) => e.depth - t.depth;
class Aw {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(t) {
    (vu(this.children, t), (this.isDirty = !0));
  }
  remove(t) {
    (js(this.children, t), (this.isDirty = !0));
  }
  forEach(t) {
    (this.isDirty && this.children.sort(Nw),
      (this.isDirty = !1),
      this.children.forEach(t));
  }
}
function Vw(e, t) {
  const n = we.now(),
    r = ({ timestamp: i }) => {
      const s = i - n;
      s >= t && (Ge(r), e(s - t));
    };
  return (F.setup(r, !0), () => Ge(r));
}
function os(e) {
  return ae(e) ? e.get() : e;
}
class Lw {
  constructor() {
    this.members = [];
  }
  add(t) {
    vu(this.members, t);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const r = this.members[n];
      if (r === t || r === this.lead || r === this.prevLead) continue;
      const i = r.instance;
      (!i || i.isConnected === !1) &&
        !r.snapshot &&
        (js(this.members, r), r.unmount());
    }
    t.scheduleRender();
  }
  remove(t) {
    if (
      (js(this.members, t),
      t === this.prevLead && (this.prevLead = void 0),
      t === this.lead)
    ) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    var n;
    for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
      const i = this.members[r];
      if (
        i.isPresent !== !1 &&
        ((n = i.instance) == null ? void 0 : n.isConnected) !== !1
      )
        return (this.promote(i), !0);
    }
    return !1;
  }
  promote(t, n) {
    var i;
    const r = this.lead;
    if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
      (r.updateSnapshot(), t.scheduleRender());
      const { layoutDependency: s } = r.options,
        { layoutDependency: o } = t.options;
      ((s === void 0 || s !== o) &&
        ((t.resumeFrom = r),
        n && (r.preserveOpacity = !0),
        r.snapshot &&
          ((t.snapshot = r.snapshot),
          (t.snapshot.latestValues = r.animationValues || r.latestValues)),
        (i = t.root) != null && i.isUpdating && (t.isLayoutDirty = !0)),
        t.options.crossfade === !1 && r.hide());
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      var n, r, i, s, o;
      ((r = (n = t.options).onExitComplete) == null || r.call(n),
        (o =
          (i = t.resumingFrom) == null
            ? void 0
            : (s = i.options).onExitComplete) == null || o.call(s));
    });
  }
  scheduleRender() {
    this.members.forEach((t) => t.instance && t.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var t;
    (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0);
  }
}
const as = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  Yo = ["", "X", "Y", "Z"],
  jw = 1e3;
let Dw = 0;
function bo(e, t, n, r) {
  const { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function my(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = Rm(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: s } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", F, !(i || s));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && my(r);
}
function yy({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(o = {}, a = t == null ? void 0 : t()) {
      ((this.id = Dw++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            this.nodes.forEach(Iw),
            this.nodes.forEach(Ww),
            this.nodes.forEach($w),
            this.nodes.forEach(Fw));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = o),
        (this.root = a ? a.root || a : this),
        (this.path = a ? [...a.path, a] : []),
        (this.parent = a),
        (this.depth = a ? a.depth + 1 : 0));
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Aw());
    }
    addEventListener(o, a) {
      return (
        this.eventHandlers.has(o) || this.eventHandlers.set(o, new xu()),
        this.eventHandlers.get(o).add(a)
      );
    }
    notifyListeners(o, ...a) {
      const l = this.eventHandlers.get(o);
      l && l.notify(...a);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    mount(o) {
      if (this.instance) return;
      ((this.isSVG = Bu(o) && !Dx(o)), (this.instance = o));
      const { layoutId: a, layout: l, visualElement: u } = this.options;
      if (
        (u && !u.current && u.mount(o),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
        e)
      ) {
        let c,
          f = 0;
        const d = () => (this.root.updateBlockedByResize = !1);
        (F.read(() => {
          f = window.innerWidth;
        }),
          e(o, () => {
            const m = window.innerWidth;
            m !== f &&
              ((f = m),
              (this.root.updateBlockedByResize = !0),
              c && c(),
              (c = Vw(d, 250)),
              as.hasAnimatedSinceResize &&
                ((as.hasAnimatedSinceResize = !1), this.nodes.forEach(Jf)));
          }));
      }
      (a && this.root.registerSharedNode(a, this),
        this.options.animate !== !1 &&
          u &&
          (a || l) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: c,
              hasLayoutChanged: f,
              hasRelativeLayoutChanged: d,
              layout: m,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const g =
                  this.options.transition || u.getDefaultTransition() || Yw,
                { onLayoutAnimationStart: w, onLayoutAnimationComplete: k } =
                  u.getProps(),
                p = !this.targetLayout || !dy(this.targetLayout, m),
                h = !f && d;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                h ||
                (f && (p || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const y = { ...Du(g, "layout"), onPlay: w, onComplete: k };
                ((u.shouldReduceMotion || this.options.layoutRoot) &&
                  ((y.delay = 0), (y.type = !1)),
                  this.startAnimation(y),
                  this.setAnimationOrigin(c, h));
              } else
                (f || Jf(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = m;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const o = this.getStack();
      (o && o.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Ge(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(Hw),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          my(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const f = this.path[c];
        ((f.shouldResetTransform = !0),
          (typeof f.latestValues.x == "string" ||
            typeof f.latestValues.y == "string") &&
            (f.isLayoutDirty = !0),
          f.updateScroll("snapshot"),
          f.options.layoutRoot && f.willUpdate(!1));
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l) return;
      const u = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = u
        ? u(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        o && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        const l = this.updateBlockedByResize;
        (this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          l && this.nodes.forEach(Ow),
          this.nodes.forEach(Zf));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(qf);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(Bw),
            this.nodes.forEach(Uw),
            this.nodes.forEach(Rw),
            this.nodes.forEach(_w))
          : this.nodes.forEach(qf),
        this.clearAllSnapshots());
      const a = we.now();
      ((le.delta = ot(0, 1e3 / 60, a - le.timestamp)),
        (le.timestamp = a),
        (le.isProcessing = !0),
        Oo.update.process(le),
        Oo.preRender.process(le),
        Oo.render.process(le),
        (le.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), zu.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(zw), this.sharedNodes.forEach(Kw));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        F.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      F.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !Se(this.snapshot.measuredBox.x) &&
          !Se(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
      const o = this.layout;
      ((this.layout = this.measure(!1)),
        this.layoutVersion++,
        this.layoutCorrected || (this.layoutCorrected = ie()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: a } = this.options;
      a &&
        a.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          o ? o.layoutBox : void 0,
        );
    }
    updateScroll(o = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === o &&
          (a = !1),
        a && this.instance)
      ) {
        const l = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      const o =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        a = this.projectionDelta && !fy(this.projectionDelta),
        l = this.getTransformTemplate(),
        u = l ? l(this.latestValues, "") : void 0,
        c = u !== this.prevTransformTemplateValue;
      o &&
        this.instance &&
        (a || rn(this.latestValues) || c) &&
        (i(this.instance, u),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(o = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return (
        o && (l = this.removeTransform(l)),
        bw(l),
        {
          animationId: this.root.animationId,
          measuredBox: a,
          layoutBox: l,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var u;
      const { visualElement: o } = this.options;
      if (!o) return ie();
      const a = o.measureViewportBox();
      if (
        !(
          ((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(Qw)
        )
      ) {
        const { scroll: c } = this.root;
        c && (ct(a.x, c.offset.x), ct(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = ie();
      if ((Qe(a, o), (l = this.scroll) != null && l.wasRoot)) return a;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u],
          { scroll: f, options: d } = c;
        c !== this.root &&
          f &&
          d.layoutScroll &&
          (f.wasRoot && Qe(a, o), ct(a.x, f.offset.x), ct(a.y, f.offset.y));
      }
      return a;
    }
    applyTransform(o, a = !1, l) {
      var c, f;
      const u = l || ie();
      Qe(u, o);
      for (let d = 0; d < this.path.length; d++) {
        const m = this.path[d];
        (!a &&
          m.options.layoutScroll &&
          m.scroll &&
          m !== m.root &&
          (ct(u.x, -m.scroll.offset.x), ct(u.y, -m.scroll.offset.y)),
          rn(m.latestValues) &&
            ss(
              u,
              m.latestValues,
              (c = m.layout) == null ? void 0 : c.layoutBox,
            ));
      }
      return (
        rn(this.latestValues) &&
          ss(
            u,
            this.latestValues,
            (f = this.layout) == null ? void 0 : f.layoutBox,
          ),
        u
      );
    }
    removeTransform(o) {
      var l;
      const a = ie();
      Qe(a, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        if (!rn(c.latestValues)) continue;
        let f;
        (c.instance &&
          (ml(c.latestValues) && c.updateSnapshot(),
          (f = ie()),
          Qe(f, c.measurePageBox())),
          Wf(
            a,
            c.latestValues,
            (l = c.snapshot) == null ? void 0 : l.layoutBox,
            f,
          ));
      }
      return (rn(this.latestValues) && Wf(a, this.latestValues), a);
    }
    setTargetDelta(o) {
      ((this.targetDelta = o),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== le.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var m;
      const a = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = a.isSharedProjectionDirty));
      const l = !!this.resumingFrom || this !== a;
      if (
        !(
          o ||
          (l && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          ((m = this.parent) != null && m.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: c, layoutId: f } = this.options;
      if (!this.layout || !(c || f)) return;
      this.resolvedRelativeTargetAt = le.timestamp;
      const d = this.getClosestProjectingParent();
      (d &&
        this.linkedParentVersion !== d.layoutVersion &&
        !d.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (this.options.layoutAnchor !== !1 && d && d.layout
            ? this.createRelativeTarget(
                d,
                this.layout.layoutBox,
                d.layout.layoutBox,
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = ie()), (this.targetWithTransforms = ie())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              gw(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0,
              ))
            : this.targetDelta
              ? (this.resumingFrom
                  ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                  : Qe(this.target, this.layout.layoutBox),
                Jm(this.target, this.targetDelta))
              : Qe(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            d &&
            !!d.resumingFrom == !!this.resumingFrom &&
            !d.options.layoutScroll &&
            d.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(d, this.target, d.target)
              : (this.relativeParent = this.relativeTarget = void 0))));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          ml(this.parent.latestValues) ||
          qm(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(o, a, l) {
      ((this.relativeParent = o),
        (this.linkedParentVersion = o.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = ie()),
        (this.relativeTargetOrigin = ie()),
        zs(
          this.relativeTargetOrigin,
          a,
          l,
          this.options.layoutAnchor || void 0,
        ),
        Qe(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var g;
      const o = this.getLead(),
        a = !!this.resumingFrom || this !== o;
      let l = !0;
      if (
        ((this.isProjectionDirty ||
          ((g = this.parent) != null && g.isProjectionDirty)) &&
          (l = !1),
        a &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (l = !1),
        this.resolvedRelativeTargetAt === le.timestamp && (l = !1),
        l)
      )
        return;
      const { layout: u, layoutId: c } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(u || c))
      )
        return;
      Qe(this.layoutCorrected, this.layout.layoutBox);
      const f = this.treeScale.x,
        d = this.treeScale.y;
      (Xx(this.layoutCorrected, this.treeScale, this.path, a),
        o.layout &&
          !o.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((o.target = o.layout.layoutBox), (o.targetWithTransforms = ie())));
      const { target: m } = o;
      if (!m) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (If(this.prevProjectionDelta.x, this.projectionDelta.x),
          If(this.prevProjectionDelta.y, this.projectionDelta.y)),
        _r(this.projectionDelta, this.layoutCorrected, m, this.latestValues),
        (this.treeScale.x !== f ||
          this.treeScale.y !== d ||
          !Gf(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Gf(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", m)));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var a;
      if (((a = this.options.visualElement) == null || a.scheduleRender(), o)) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = zn()),
        (this.projectionDelta = zn()),
        (this.projectionDeltaWithTransform = zn()));
    }
    setAnimationOrigin(o, a = !1) {
      const l = this.snapshot,
        u = l ? l.latestValues : {},
        c = { ...this.latestValues },
        f = zn();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !a));
      const d = ie(),
        m = l ? l.source : void 0,
        g = this.layout ? this.layout.source : void 0,
        w = m !== g,
        k = this.getStack(),
        p = !k || k.members.length <= 1,
        h = !!(w && !p && this.options.crossfade === !0 && !this.path.some(Gw));
      this.animationProgress = 0;
      let y;
      ((this.mixTargetDelta = (x) => {
        const S = x / 1e3;
        (ed(f.x, o.x, S),
          ed(f.y, o.y, S),
          this.setTargetDelta(f),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (zs(
              d,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0,
            ),
            Xw(this.relativeTarget, this.relativeTargetOrigin, d, S),
            y && Sw(this.relativeTarget, y) && (this.isProjectionDirty = !1),
            y || (y = ie()),
            Qe(y, this.relativeTarget)),
          w &&
            ((this.animationValues = c), Cw(c, u, this.latestValues, S, h, p)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = S));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(o) {
      var a, l, u;
      (this.notifyListeners("animationStart"),
        (a = this.currentAnimation) == null || a.stop(),
        (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) ==
          null || u.stop(),
        this.pendingAnimation &&
          (Ge(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = F.update(() => {
          ((as.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = tt(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = Mw(this.motionValue, [0, 1e3], {
              ...o,
              velocity: 0,
              isSync: !0,
              onUpdate: (c) => {
                (this.mixTargetDelta(c), o.onUpdate && o.onUpdate(c));
              },
              onStop: () => {},
              onComplete: () => {
                (o.onComplete && o.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const o = this.getStack();
      (o && o.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(jw),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let {
        targetWithTransforms: a,
        target: l,
        layout: u,
        latestValues: c,
      } = o;
      if (!(!a || !l || !u)) {
        if (
          this !== o &&
          this.layout &&
          u &&
          gy(this.options.animationType, this.layout.layoutBox, u.layoutBox)
        ) {
          l = this.target || ie();
          const f = Se(this.layout.layoutBox.x);
          ((l.x.min = o.target.x.min), (l.x.max = l.x.min + f));
          const d = Se(this.layout.layoutBox.y);
          ((l.y.min = o.target.y.min), (l.y.max = l.y.min + d));
        }
        (Qe(a, l),
          ss(a, c),
          _r(this.projectionDeltaWithTransform, this.layoutCorrected, a, c));
      }
    }
    registerSharedNode(o, a) {
      (this.sharedNodes.has(o) || this.sharedNodes.set(o, new Lw()),
        this.sharedNodes.get(o).add(a));
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity:
          u && u.shouldPreserveFollowOpacity
            ? u.shouldPreserveFollowOpacity(a)
            : void 0,
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var a;
      const { layoutId: o } = this.options;
      return o
        ? ((a = this.getStack()) == null ? void 0 : a.lead) || this
        : this;
    }
    getPrevLead() {
      var a;
      const { layoutId: o } = this.options;
      return o ? ((a = this.getStack()) == null ? void 0 : a.prevLead) : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o) return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: a, preserveFollowOpacity: l } = {}) {
      const u = this.getStack();
      (u && u.promote(this, l),
        o && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        a && this.setOptions({ transition: a }));
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o) return;
      let a = !1;
      const { latestValues: l } = o;
      if (
        ((l.z ||
          l.rotate ||
          l.rotateX ||
          l.rotateY ||
          l.rotateZ ||
          l.skewX ||
          l.skewY) &&
          (a = !0),
        !a)
      )
        return;
      const u = {};
      l.z && bo("z", o, u, this.animationValues);
      for (let c = 0; c < Yo.length; c++)
        (bo(`rotate${Yo[c]}`, o, u, this.animationValues),
          bo(`skew${Yo[c]}`, o, u, this.animationValues));
      o.render();
      for (const c in u)
        (o.setStaticValue(c, u[c]),
          this.animationValues && (this.animationValues[c] = u[c]));
      o.scheduleRender();
    }
    applyProjectionStyles(o, a) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        o.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (o.visibility = ""),
          (o.opacity = ""),
          (o.pointerEvents = os(a == null ? void 0 : a.pointerEvents) || ""),
          (o.transform = l ? l(this.latestValues, "") : "none"));
        return;
      }
      const u = this.getLead();
      if (!this.projectionDelta || !this.layout || !u.target) {
        (this.options.layoutId &&
          ((o.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (o.pointerEvents = os(a == null ? void 0 : a.pointerEvents) || "")),
          this.hasProjected &&
            !rn(this.latestValues) &&
            ((o.transform = l ? l({}, "") : "none"), (this.hasProjected = !1)));
        return;
      }
      o.visibility = "";
      const c = u.animationValues || u.latestValues;
      this.applyTransformsToTarget();
      let f = kw(this.projectionDeltaWithTransform, this.treeScale, c);
      (l && (f = l(c, f)), (o.transform = f));
      const { x: d, y: m } = this.projectionDelta;
      ((o.transformOrigin = `${d.origin * 100}% ${m.origin * 100}% 0`),
        u.animationValues
          ? (o.opacity =
              u === this
                ? (c.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : c.opacityExit)
          : (o.opacity =
              u === this
                ? c.opacity !== void 0
                  ? c.opacity
                  : ""
                : c.opacityExit !== void 0
                  ? c.opacityExit
                  : 0));
      for (const g in gl) {
        if (c[g] === void 0) continue;
        const { correct: w, applyTo: k, isCSSVariable: p } = gl[g],
          h = f === "none" ? c[g] : w(c[g], u);
        if (k) {
          const y = k.length;
          for (let x = 0; x < y; x++) o[k[x]] = h;
        } else
          p ? (this.options.visualElement.renderState.vars[g] = h) : (o[g] = h);
      }
      this.options.layoutId &&
        (o.pointerEvents =
          u === this ? os(a == null ? void 0 : a.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((o) => {
        var a;
        return (a = o.currentAnimation) == null ? void 0 : a.stop();
      }),
        this.root.nodes.forEach(Zf),
        this.root.sharedNodes.clear());
    }
  };
}
function Rw(e) {
  e.updateLayout();
}
function _w(e) {
  var n;
  const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: i } = e.layout,
      { animationType: s } = e.options,
      o = t.source !== e.layout.source;
    if (s === "size")
      ut((f) => {
        const d = o ? t.measuredBox[f] : t.layoutBox[f],
          m = Se(d);
        ((d.min = r[f].min), (d.max = d.min + m));
      });
    else if (s === "x" || s === "y") {
      const f = s === "x" ? "y" : "x";
      vl(o ? t.measuredBox[f] : t.layoutBox[f], r[f]);
    } else
      gy(s, t.layoutBox, r) &&
        ut((f) => {
          const d = o ? t.measuredBox[f] : t.layoutBox[f],
            m = Se(r[f]);
          ((d.max = d.min + m),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[f].max = e.relativeTarget[f].min + m)));
        });
    const a = zn();
    _r(a, r, t.layoutBox);
    const l = zn();
    o ? _r(l, e.applyTransform(i, !0), t.measuredBox) : _r(l, r, t.layoutBox);
    const u = !fy(a);
    let c = !1;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: d, layout: m } = f;
        if (d && m) {
          const g = e.options.layoutAnchor || void 0,
            w = ie();
          zs(w, t.layoutBox, d.layoutBox, g);
          const k = ie();
          (zs(k, r, m.layoutBox, g),
            dy(w, k) || (c = !0),
            f.options.layoutRoot &&
              ((e.relativeTarget = k),
              (e.relativeTargetOrigin = w),
              (e.relativeParent = f)));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: r,
      snapshot: t,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: u,
      hasRelativeLayoutChanged: c,
    });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function Iw(e) {
  e.parent &&
    (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||
      (e.isSharedProjectionDirty = !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function Fw(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function zw(e) {
  e.clearSnapshot();
}
function Zf(e) {
  e.clearMeasurements();
}
function Ow(e) {
  ((e.isLayoutDirty = !0), e.updateLayout());
}
function qf(e) {
  e.isLayoutDirty = !1;
}
function Bw(e) {
  e.isAnimationBlocked &&
    e.layout &&
    !e.isLayoutDirty &&
    ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
}
function Uw(e) {
  const { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform());
}
function Jf(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function Ww(e) {
  e.resolveTargetDelta();
}
function $w(e) {
  e.calcProjection();
}
function Hw(e) {
  e.resetSkewAndRotation();
}
function Kw(e) {
  e.removeLeadSnapshot();
}
function ed(e, t, n) {
  ((e.translate = H(t.translate, 0, n)),
    (e.scale = H(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function td(e, t, n, r) {
  ((e.min = H(t.min, n.min, r)), (e.max = H(t.max, n.max, r)));
}
function Xw(e, t, n, r) {
  (td(e.x, t.x, n.x, r), td(e.y, t.y, n.y, r));
}
function Gw(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const Yw = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  nd = (e) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  rd = nd("applewebkit/") && !nd("chrome/") ? Math.round : Le;
function id(e) {
  ((e.min = rd(e.min)), (e.max = rd(e.max)));
}
function bw(e) {
  (id(e.x), id(e.y));
}
function gy(e, t, n) {
  return (
    e === "position" || (e === "preserve-aspect" && !yw(Xf(t), Xf(n), 0.2))
  );
}
function Qw(e) {
  var t;
  return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
}
const Zw = yy({
    attachResizeListener: (e, t) => ii(e, "resize", t),
    measureScroll: () => {
      var e, t;
      return {
        x:
          document.documentElement.scrollLeft ||
          ((e = document.body) == null ? void 0 : e.scrollLeft) ||
          0,
        y:
          document.documentElement.scrollTop ||
          ((t = document.body) == null ? void 0 : t.scrollTop) ||
          0,
      };
    },
    checkIsScrollRoot: () => !0,
  }),
  Qo = { current: void 0 },
  vy = yy({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!Qo.current) {
        const e = new Zw({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (Qo.current = e));
      }
      return Qo.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  hi = E.createContext({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: "never",
  });
function sd(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function qw(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((i) => {
      const s = sd(i, t);
      return (!n && typeof s == "function" && (n = !0), s);
    });
    if (n)
      return () => {
        for (let i = 0; i < r.length; i++) {
          const s = r[i];
          typeof s == "function" ? s() : sd(e[i], null);
        }
      };
  };
}
function Jw(...e) {
  return E.useCallback(qw(...e), e);
}
class eS extends E.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (
      Rr(n) &&
      t.isPresent &&
      !this.props.isPresent &&
      this.props.pop !== !1
    ) {
      const r = n.offsetParent,
        i = (Rr(r) && r.offsetWidth) || 0,
        s = (Rr(r) && r.offsetHeight) || 0,
        o = getComputedStyle(n),
        a = this.props.sizeRef.current;
      ((a.height = parseFloat(o.height)),
        (a.width = parseFloat(o.width)),
        (a.top = n.offsetTop),
        (a.left = n.offsetLeft),
        (a.right = i - a.width - a.left),
        (a.bottom = s - a.height - a.top));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function tS({
  children: e,
  isPresent: t,
  anchorX: n,
  anchorY: r,
  root: i,
  pop: s,
}) {
  var d;
  const o = E.useId(),
    a = E.useRef(null),
    l = E.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: u } = E.useContext(hi),
    c =
      ((d = e.props) == null ? void 0 : d.ref) ?? (e == null ? void 0 : e.ref),
    f = Jw(a, c);
  return (
    E.useInsertionEffect(() => {
      const {
        width: m,
        height: g,
        top: w,
        left: k,
        right: p,
        bottom: h,
      } = l.current;
      if (t || s === !1 || !a.current || !m || !g) return;
      const y = n === "left" ? `left: ${k}` : `right: ${p}`,
        x = r === "bottom" ? `bottom: ${h}` : `top: ${w}`;
      a.current.dataset.motionPopId = o;
      const S = document.createElement("style");
      u && (S.nonce = u);
      const M = i ?? document.head;
      return (
        M.appendChild(S),
        S.sheet &&
          S.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${m}px !important;
            height: ${g}px !important;
            ${y}px !important;
            ${x}px !important;
          }
        `),
        () => {
          var A;
          ((A = a.current) == null || A.removeAttribute("data-motion-pop-id"),
            M.contains(S) && M.removeChild(S));
        }
      );
    }, [t]),
    v.jsx(eS, {
      isPresent: t,
      childRef: a,
      sizeRef: l,
      pop: s,
      children: s === !1 ? e : E.cloneElement(e, { ref: f }),
    })
  );
}
const nS = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: s,
  mode: o,
  anchorX: a,
  anchorY: l,
  root: u,
}) => {
  const c = Kt(rS),
    f = E.useId();
  let d = !0,
    m = E.useMemo(
      () => (
        (d = !1),
        {
          id: f,
          initial: t,
          isPresent: n,
          custom: i,
          onExitComplete: (g) => {
            c.set(g, !0);
            for (const w of c.values()) if (!w) return;
            r && r();
          },
          register: (g) => (c.set(g, !1), () => c.delete(g)),
        }
      ),
      [n, c, r],
    );
  return (
    s && d && (m = { ...m }),
    E.useMemo(() => {
      c.forEach((g, w) => c.set(w, !1));
    }, [n]),
    E.useEffect(() => {
      !n && !c.size && r && r();
    }, [n]),
    (e = v.jsx(tS, {
      pop: o === "popLayout",
      isPresent: n,
      anchorX: a,
      anchorY: l,
      root: u,
      children: e,
    })),
    v.jsx(oo.Provider, { value: m, children: e })
  );
};
function rS() {
  return new Map();
}
function xy(e = !0) {
  const t = E.useContext(oo);
  if (t === null) return [!0, null];
  const { isPresent: n, onExitComplete: r, register: i } = t,
    s = E.useId();
  E.useEffect(() => {
    if (e) return i(s);
  }, [e]);
  const o = E.useCallback(() => e && r && r(s), [s, r, e]);
  return !n && r ? [!1, o] : [!0];
}
const Fi = (e) => e.key || "";
function od(e) {
  const t = [];
  return (
    E.Children.forEach(e, (n) => {
      E.isValidElement(n) && t.push(n);
    }),
    t
  );
}
const wy = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: i = !0,
    mode: s = "sync",
    propagate: o = !1,
    anchorX: a = "left",
    anchorY: l = "top",
    root: u,
  }) => {
    const [c, f] = xy(o),
      d = E.useMemo(() => od(e), [e]),
      m = o && !c ? [] : d.map(Fi),
      g = E.useRef(!0),
      w = E.useRef(d),
      k = Kt(() => new Map()),
      p = E.useRef(new Set()),
      [h, y] = E.useState(d),
      [x, S] = E.useState(d);
    so(() => {
      ((g.current = !1), (w.current = d));
      for (let T = 0; T < x.length; T++) {
        const j = Fi(x[T]);
        m.includes(j)
          ? (k.delete(j), p.current.delete(j))
          : k.get(j) !== !0 && k.set(j, !1);
      }
    }, [x, m.length, m.join("-")]);
    const M = [];
    if (d !== h) {
      let T = [...d];
      for (let j = 0; j < x.length; j++) {
        const P = x[j],
          I = Fi(P);
        m.includes(I) || (T.splice(j, 0, P), M.push(P));
      }
      return (s === "wait" && M.length && (T = M), S(od(T)), y(d), null);
    }
    const { forceRender: A } = E.useContext(gu);
    return v.jsx(v.Fragment, {
      children: x.map((T) => {
        const j = Fi(T),
          P = o && !c ? !1 : d === x || m.includes(j),
          I = () => {
            if (p.current.has(j)) return;
            if (k.has(j)) (p.current.add(j), k.set(j, !0));
            else return;
            let Y = !0;
            (k.forEach((ve) => {
              ve || (Y = !1);
            }),
              Y &&
                (A == null || A(),
                S(w.current),
                o && (f == null || f()),
                r && r()));
          };
        return v.jsx(
          nS,
          {
            isPresent: P,
            initial: !g.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: i,
            mode: s,
            root: u,
            onExitComplete: P ? void 0 : I,
            anchorX: a,
            anchorY: l,
            children: T,
          },
          j,
        );
      }),
    });
  },
  Sy = E.createContext({ strict: !1 }),
  ad = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let ld = !1;
function iS() {
  if (ld) return;
  const e = {};
  for (const t in ad) e[t] = { isEnabled: (n) => ad[t].some((r) => !!n[r]) };
  (bm(e), (ld = !0));
}
function ky() {
  return (iS(), Wx());
}
function sS(e) {
  const t = ky();
  for (const n in e) t[n] = { ...t[n], ...e[n] };
  bm(t);
}
const oS = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function Os(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    oS.has(e)
  );
}
let Ty = (e) => !Os(e);
function aS(e) {
  typeof e == "function" && (Ty = (t) => (t.startsWith("on") ? !Os(t) : e(t)));
}
try {
  aS(require("@emotion/is-prop-valid").default);
} catch {}
function lS(e, t, n) {
  const r = {};
  for (const i in e)
    (i === "values" && typeof e.values == "object") ||
      ae(e[i]) ||
      ((Ty(i) ||
        (n === !0 && Os(i)) ||
        (!t && !Os(i)) ||
        (e.draggable && i.startsWith("onDrag"))) &&
        (r[i] = e[i]));
  return r;
}
const co = E.createContext({});
function uS(e, t) {
  if (uo(e)) {
    const { initial: n, animate: r } = e;
    return {
      initial: n === !1 || ri(n) ? n : void 0,
      animate: ri(r) ? r : void 0,
    };
  }
  return e.inherit !== !1 ? t : {};
}
function cS(e) {
  const { initial: t, animate: n } = uS(e, E.useContext(co));
  return E.useMemo(() => ({ initial: t, animate: n }), [ud(t), ud(n)]);
}
function ud(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Ku = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function Cy(e, t, n) {
  for (const r in t) !ae(t[r]) && !ny(r, n) && (e[r] = t[r]);
}
function fS({ transformTemplate: e }, t) {
  return E.useMemo(() => {
    const n = Ku();
    return ($u(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function dS(e, t) {
  const n = e.style || {},
    r = {};
  return (Cy(r, n, e), Object.assign(r, fS(e, t)), r);
}
function hS(e, t) {
  const n = {},
    r = dS(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
      (r.touchAction =
        e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
const Ey = () => ({ ...Ku(), attrs: {} });
function pS(e, t, n, r) {
  const i = E.useMemo(() => {
    const s = Ey();
    return (
      ry(s, t, sy(r), e.transformTemplate, e.style),
      { ...s.attrs, style: { ...s.style } }
    );
  }, [t]);
  if (e.style) {
    const s = {};
    (Cy(s, e.style, e), (i.style = { ...s, ...i.style }));
  }
  return i;
}
const mS = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Xu(e) {
  return typeof e != "string" || e.includes("-")
    ? !1
    : !!(mS.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function yS(e, t, n, { latestValues: r }, i, s = !1, o) {
  const l = ((o ?? Xu(e)) ? pS : hS)(t, r, i, e),
    u = lS(t, typeof e == "string", s),
    c = e !== E.Fragment ? { ...u, ...l, ref: n } : {},
    { children: f } = t,
    d = E.useMemo(() => (ae(f) ? f.get() : f), [f]);
  return E.createElement(e, { ...c, children: d });
}
function gS({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return { latestValues: vS(n, r, i, e), renderState: t() };
}
function vS(e, t, n, r) {
  const i = {},
    s = r(e, {});
  for (const d in s) i[d] = os(s[d]);
  let { initial: o, animate: a } = e;
  const l = uo(e),
    u = Gm(e);
  t &&
    u &&
    !l &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
  let c = n ? n.initial === !1 : !1;
  c = c || o === !1;
  const f = c ? a : o;
  if (f && typeof f != "boolean" && !lo(f)) {
    const d = Array.isArray(f) ? f : [f];
    for (let m = 0; m < d.length; m++) {
      const g = _u(e, d[m]);
      if (g) {
        const { transitionEnd: w, transition: k, ...p } = g;
        for (const h in p) {
          let y = p[h];
          if (Array.isArray(y)) {
            const x = c ? y.length - 1 : 0;
            y = y[x];
          }
          y !== null && (i[h] = y);
        }
        for (const h in w) i[h] = w[h];
      }
    }
  }
  return i;
}
const Py = (e) => (t, n) => {
    const r = E.useContext(co),
      i = E.useContext(oo),
      s = () => gS(e, t, r, i);
    return n ? s() : Kt(s);
  },
  xS = Py({ scrapeMotionValuesFromProps: Hu, createRenderState: Ku }),
  wS = Py({ scrapeMotionValuesFromProps: oy, createRenderState: Ey }),
  SS = Symbol.for("motionComponentSymbol");
function kS(e, t, n) {
  const r = E.useRef(n);
  E.useInsertionEffect(() => {
    r.current = n;
  });
  const i = E.useRef(null);
  return E.useCallback(
    (s) => {
      var a;
      s && ((a = e.onMount) == null || a.call(e, s));
      const o = r.current;
      if (typeof o == "function")
        if (s) {
          const l = o(s);
          typeof l == "function" && (i.current = l);
        } else i.current ? (i.current(), (i.current = null)) : o(s);
      else o && (o.current = s);
      t && (s ? t.mount(s) : t.unmount());
    },
    [t],
  );
}
const My = E.createContext({});
function Tn(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.hasOwnProperty.call(e, "current")
  );
}
function TS(e, t, n, r, i, s) {
  var y, x;
  const { visualElement: o } = E.useContext(co),
    a = E.useContext(Sy),
    l = E.useContext(oo),
    u = E.useContext(hi),
    c = u.reducedMotion,
    f = u.skipAnimations,
    d = E.useRef(null),
    m = E.useRef(!1);
  ((r = r || a.renderer),
    !d.current &&
      r &&
      ((d.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: f,
        isSVG: s,
      })),
      m.current && d.current && (d.current.manuallyAnimateOnMount = !0)));
  const g = d.current,
    w = E.useContext(My);
  g &&
    !g.projection &&
    i &&
    (g.type === "html" || g.type === "svg") &&
    CS(d.current, n, i, w);
  const k = E.useRef(!1);
  E.useInsertionEffect(() => {
    g && k.current && g.update(n, l);
  });
  const p = n[Dm],
    h = E.useRef(
      !!p &&
        typeof window < "u" &&
        !((y = window.MotionHandoffIsComplete) != null && y.call(window, p)) &&
        ((x = window.MotionHasOptimisedAnimation) == null
          ? void 0
          : x.call(window, p)),
    );
  return (
    so(() => {
      ((m.current = !0),
        g &&
          ((k.current = !0),
          (window.MotionIsMounted = !0),
          g.updateFeatures(),
          g.scheduleRenderMicrotask(),
          h.current && g.animationState && g.animationState.animateChanges()));
    }),
    E.useEffect(() => {
      g &&
        (!h.current && g.animationState && g.animationState.animateChanges(),
        h.current &&
          (queueMicrotask(() => {
            var S;
            (S = window.MotionHandoffMarkAsComplete) == null ||
              S.call(window, p);
          }),
          (h.current = !1)),
        (g.enteringChildren = void 0));
    }),
    g
  );
}
function CS(e, t, n, r) {
  const {
    layoutId: i,
    layout: s,
    drag: o,
    dragConstraints: a,
    layoutScroll: l,
    layoutRoot: u,
    layoutAnchor: c,
    layoutCrossfade: f,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t["data-framer-portal-id"] ? void 0 : Ny(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: s,
      alwaysMeasureLayout: !!o || (a && Tn(a)),
      visualElement: e,
      animationType: typeof s == "string" ? s : "both",
      initialPromotionConfig: r,
      crossfade: f,
      layoutScroll: l,
      layoutRoot: u,
      layoutAnchor: c,
    }));
}
function Ny(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : Ny(e.parent);
}
function Zo(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
  r && sS(r);
  const s = n ? n === "svg" : Xu(e),
    o = s ? wS : xS;
  function a(u, c) {
    let f;
    const d = { ...E.useContext(hi), ...u, layoutId: ES(u) },
      { isStatic: m } = d,
      g = cS(u),
      w = o(u, m);
    if (!m && typeof window < "u") {
      PS();
      const k = MS(d);
      ((f = k.MeasureLayout),
        (g.visualElement = TS(e, w, d, i, k.ProjectionNode, s)));
    }
    return v.jsxs(co.Provider, {
      value: g,
      children: [
        f && g.visualElement
          ? v.jsx(f, { visualElement: g.visualElement, ...d })
          : null,
        yS(e, u, kS(w, g.visualElement, c), w, m, t, s),
      ],
    });
  }
  a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const l = E.forwardRef(a);
  return ((l[SS] = e), l);
}
function ES({ layoutId: e }) {
  const t = E.useContext(gu).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function PS(e, t) {
  E.useContext(Sy).strict;
}
function MS(e) {
  const t = ky(),
    { drag: n, layout: r } = t;
  if (!n && !r) return {};
  const i = { ...n, ...r };
  return {
    MeasureLayout:
      (n != null && n.isEnabled(e)) || (r != null && r.isEnabled(e))
        ? i.MeasureLayout
        : void 0,
    ProjectionNode: i.ProjectionNode,
  };
}
function NS(e, t) {
  if (typeof Proxy > "u") return Zo;
  const n = new Map(),
    r = (s, o) => Zo(s, o, e, t),
    i = (s, o) => r(s, o);
  return new Proxy(i, {
    get: (s, o) =>
      o === "create"
        ? r
        : (n.has(o) || n.set(o, Zo(o, void 0, e, t)), n.get(o)),
  });
}
const AS = (e, t) =>
  (t.isSVG ?? Xu(e))
    ? new sw(t)
    : new Jx(t, { allowProjection: e !== E.Fragment });
class VS extends Qt {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = cw(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    lo(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    (this.node.animationState.reset(),
      (t = this.unmountControls) == null || t.call(this));
  }
}
let LS = 0;
class jS extends Qt {
  constructor() {
    (super(...arguments), (this.id = LS++), (this.isExitComplete = !1));
  }
  update() {
    var s;
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r) return;
    if (t && r === !1) {
      if (this.isExitComplete) {
        const { initial: o, custom: a } = this.node.getProps();
        if (typeof o == "string") {
          const l = hn(this.node, o, a);
          if (l) {
            const { transition: u, transitionEnd: c, ...f } = l;
            for (const d in f)
              (s = this.node.getValue(d)) == null || s.jump(f[d]);
          }
        }
        (this.node.animationState.reset(),
          this.node.animationState.animateChanges());
      } else this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const i = this.node.animationState.setActive("exit", !t);
    n &&
      !t &&
      i.then(() => {
        ((this.isExitComplete = !0), n(this.id));
      });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    (n && n(this.id), t && (this.unmount = t(this.id)));
  }
  unmount() {}
}
const DS = { animation: { Feature: VS }, exit: { Feature: jS } };
function pi(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const RS = (e) => (t) => Ou(t) && e(t, pi(t));
function Ir(e, t, n, r) {
  return ii(e, t, RS(n), r);
}
const Ay = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  cd = (e, t) => Math.abs(e - t);
function _S(e, t) {
  const n = cd(e.x, t.x),
    r = cd(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
const fd = new Set(["auto", "scroll"]);
class Vy {
  constructor(
    t,
    n,
    {
      transformPagePoint: r,
      contextWindow: i = window,
      dragSnapToOrigin: s = !1,
      distanceThreshold: o = 3,
      element: a,
    } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.lastRawMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (m) => {
        this.handleScroll(m.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo &&
          (this.lastMoveEventInfo = zi(
            this.lastRawMoveEventInfo,
            this.transformPagePoint,
          ));
        const m = qo(this.lastMoveEventInfo, this.history),
          g = this.startEvent !== null,
          w = _S(m.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!g && !w) return;
        const { point: k } = m,
          { timestamp: p } = le;
        this.history.push({ ...k, timestamp: p });
        const { onStart: h, onMove: y } = this.handlers;
        (g ||
          (h && h(this.lastMoveEvent, m),
          (this.startEvent = this.lastMoveEvent)),
          y && y(this.lastMoveEvent, m));
      }),
      (this.handlePointerMove = (m, g) => {
        ((this.lastMoveEvent = m),
          (this.lastRawMoveEventInfo = g),
          (this.lastMoveEventInfo = zi(g, this.transformPagePoint)),
          F.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (m, g) => {
        this.end();
        const { onEnd: w, onSessionEnd: k, resumeAnimation: p } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && p && p(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const h = qo(
          m.type === "pointercancel"
            ? this.lastMoveEventInfo
            : zi(g, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && w && w(m, h), k && k(m, h));
      }),
      !Ou(t))
    )
      return;
    ((this.dragSnapToOrigin = s),
      (this.handlers = n),
      (this.transformPagePoint = r),
      (this.distanceThreshold = o),
      (this.contextWindow = i || window));
    const l = pi(t),
      u = zi(l, this.transformPagePoint),
      { point: c } = u,
      { timestamp: f } = le;
    this.history = [{ ...c, timestamp: f }];
    const { onSessionStart: d } = n;
    (d && d(t, qo(u, this.history)),
      (this.removeListeners = ci(
        Ir(this.contextWindow, "pointermove", this.handlePointerMove),
        Ir(this.contextWindow, "pointerup", this.handlePointerUp),
        Ir(this.contextWindow, "pointercancel", this.handlePointerUp),
      )),
      a && this.startScrollTracking(a));
  }
  startScrollTracking(t) {
    let n = t.parentElement;
    for (; n; ) {
      const r = getComputedStyle(n);
      ((fd.has(r.overflowX) || fd.has(r.overflowY)) &&
        this.scrollPositions.set(n, { x: n.scrollLeft, y: n.scrollTop }),
        (n = n.parentElement));
    }
    (this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        (window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll));
      }));
  }
  handleScroll(t) {
    const n = this.scrollPositions.get(t);
    if (!n) return;
    const r = t === window,
      i = r
        ? { x: window.scrollX, y: window.scrollY }
        : { x: t.scrollLeft, y: t.scrollTop },
      s = { x: i.x - n.x, y: i.y - n.y };
    (s.x === 0 && s.y === 0) ||
      (r
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += s.x),
          (this.lastMoveEventInfo.point.y += s.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= s.x), (this.history[0].y -= s.y)),
      this.scrollPositions.set(t, i),
      F.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    (this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      Ge(this.updatePoint));
  }
}
function zi(e, t) {
  return t ? { point: t(e.point) } : e;
}
function dd(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function qo({ point: e }, t) {
  return {
    point: e,
    delta: dd(e, Ly(t)),
    offset: dd(e, IS(t)),
    velocity: FS(t, 0.1),
  };
}
function IS(e) {
  return e[0];
}
function Ly(e) {
  return e[e.length - 1];
}
function FS(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null;
  const i = Ly(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > Ie(t))); ) n--;
  if (!r) return { x: 0, y: 0 };
  r === e[0] &&
    e.length > 2 &&
    i.timestamp - r.timestamp > Ie(t) * 2 &&
    (r = e[1]);
  const s = $e(i.timestamp - r.timestamp);
  if (s === 0) return { x: 0, y: 0 };
  const o = { x: (i.x - r.x) / s, y: (i.y - r.y) / s };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
function zS(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? H(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? H(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function hd(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function OS(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: hd(e.x, n, i), y: hd(e.y, t, r) };
}
function pd(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    { min: n, max: r }
  );
}
function BS(e, t) {
  return { x: pd(e.x, t.x), y: pd(e.y, t.y) };
}
function US(e, t) {
  let n = 0.5;
  const r = Se(e),
    i = Se(t);
  return (
    i > r
      ? (n = qn(t.min, t.max - r, e.min))
      : r > i && (n = qn(e.min, e.max - i, t.min)),
    ot(0, 1, n)
  );
}
function WS(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const xl = 0.35;
function $S(e = xl) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = xl),
    { x: md(e, "left", "right"), y: md(e, "top", "bottom") }
  );
}
function md(e, t, n) {
  return { min: yd(e, t), max: yd(e, n) };
}
function yd(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const HS = new WeakMap();
class KS {
  constructor(t) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = ie()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = t));
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1) return;
    const s = (f) => {
        (n && this.snapToCursor(pi(f).point), this.stopAnimation());
      },
      o = (f, d) => {
        const { drag: m, dragPropagation: g, onDragStart: w } = this.getProps();
        if (
          m &&
          !g &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = yx(m)),
          !this.openDragLock)
        )
          return;
        ((this.latestPointerEvent = f),
          (this.latestPanInfo = d),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          ut((p) => {
            let h = this.getAxisMotionValue(p).get() || 0;
            if (pt.test(h)) {
              const { projection: y } = this.visualElement;
              if (y && y.layout) {
                const x = y.layout.layoutBox[p];
                x && (h = Se(x) * (parseFloat(h) / 100));
              }
            }
            this.originPoint[p] = h;
          }),
          w && F.update(() => w(f, d), !1, !0),
          ul(this.visualElement, "transform"));
        const { animationState: k } = this.visualElement;
        k && k.setActive("whileDrag", !0);
      },
      a = (f, d) => {
        ((this.latestPointerEvent = f), (this.latestPanInfo = d));
        const {
          dragPropagation: m,
          dragDirectionLock: g,
          onDirectionLock: w,
          onDrag: k,
        } = this.getProps();
        if (!m && !this.openDragLock) return;
        const { offset: p } = d;
        if (g && this.currentDirection === null) {
          ((this.currentDirection = GS(p)),
            this.currentDirection !== null && w && w(this.currentDirection));
          return;
        }
        (this.updateAxis("x", d.point, p),
          this.updateAxis("y", d.point, p),
          this.visualElement.render(),
          k && F.update(() => k(f, d), !1, !0));
      },
      l = (f, d) => {
        ((this.latestPointerEvent = f),
          (this.latestPanInfo = d),
          this.stop(f, d),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null));
      },
      u = () => {
        const { dragSnapToOrigin: f } = this.getProps();
        (f || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: c } = this.getProps();
    this.panSession = new Vy(
      t,
      {
        onSessionStart: s,
        onStart: o,
        onMove: a,
        onSessionEnd: l,
        resumeAnimation: u,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: c,
        distanceThreshold: r,
        contextWindow: Ay(this.visualElement),
        element: this.visualElement.current,
      },
    );
  }
  stop(t, n) {
    const r = t || this.latestPointerEvent,
      i = n || this.latestPanInfo,
      s = this.isDragging;
    if ((this.cancel(), !s || !i || !r)) return;
    const { velocity: o } = i;
    this.startAnimation(o);
    const { onDragEnd: a } = this.getProps();
    a && F.postRender(() => a(r, i));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    (t && (t.isAnimationBlocked = !1), this.endPanSession());
    const { dragPropagation: r } = this.getProps();
    (!r &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1));
  }
  endPanSession() {
    (this.panSession && this.panSession.end(), (this.panSession = void 0));
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !Oi(t, i, this.currentDirection)) return;
    const s = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + r[t];
    (this.constraints &&
      this.constraints[t] &&
      (o = zS(o, this.constraints[t], this.elastic[t])),
      s.set(o));
  }
  resolveConstraints() {
    var s;
    const { dragConstraints: t, dragElastic: n } = this.getProps(),
      r =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (s = this.visualElement.projection) == null
            ? void 0
            : s.layout,
      i = this.constraints;
    (t && Tn(t)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : t && r
        ? (this.constraints = OS(r.layoutBox, t))
        : (this.constraints = !1),
      (this.elastic = $S(n)),
      i !== this.constraints &&
        !Tn(t) &&
        r &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        ut((o) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(o) &&
            (this.constraints[o] = WS(r.layoutBox[o], this.constraints[o]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !Tn(t)) return !1;
    const r = t.current,
      { projection: i } = this.visualElement;
    if (!i || !i.layout) return !1;
    const s = Gx(r, i.root, this.visualElement.getTransformPagePoint());
    let o = BS(i.layout.layoutBox, s);
    if (n) {
      const a = n(Hx(o));
      ((this.hasMutatedConstraints = !!a), a && (o = Zm(a)));
    }
    return o;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: r,
        dragElastic: i,
        dragTransition: s,
        dragSnapToOrigin: o,
        onDragTransitionEnd: a,
      } = this.getProps(),
      l = this.constraints || {},
      u = ut((c) => {
        if (!Oi(c, n, this.currentDirection)) return;
        let f = (l && l[c]) || {};
        (o === !0 || o === c) && (f = { min: 0, max: 0 });
        const d = i ? 200 : 1e6,
          m = i ? 40 : 1e7,
          g = {
            type: "inertia",
            velocity: r ? t[c] : 0,
            bounceStiffness: d,
            bounceDamping: m,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...s,
            ...f,
          };
        return this.startAxisValueAnimation(c, g);
      });
    return Promise.all(u).then(a);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return (
      ul(this.visualElement, t),
      r.start(Ru(t, r, 0, n, this.visualElement, !1))
    );
  }
  stopAnimation() {
    ut((t) => this.getAxisMotionValue(t).stop());
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`,
      r = this.visualElement.getProps(),
      i = r[n];
    return (
      i ||
      this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    );
  }
  snapToCursor(t) {
    ut((n) => {
      const { drag: r } = this.getProps();
      if (!Oi(n, r, this.currentDirection)) return;
      const { projection: i } = this.visualElement,
        s = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: a } = i.layout.layoutBox[n],
          l = s.get() || 0;
        s.set(t[n] - H(o, a, 0.5) + l);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!Tn(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    ut((o) => {
      const a = this.getAxisMotionValue(o);
      if (a && this.constraints !== !1) {
        const l = a.get();
        i[o] = US({ min: l, max: l }, this.constraints[o]);
      }
    });
    const { transformTemplate: s } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = s ? s({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      ut((o) => {
        if (!Oi(o, t, null)) return;
        const a = this.getAxisMotionValue(o),
          { min: l, max: u } = this.constraints[o];
        a.set(H(l, u, i[o]));
      }),
      this.visualElement.render());
  }
  addListeners() {
    if (!this.visualElement.current) return;
    HS.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = Ir(t, "pointerdown", (u) => {
        const { drag: c, dragListener: f = !0 } = this.getProps(),
          d = u.target,
          m = d !== t && kx(d);
        c && f && !m && this.start(u);
      });
    let r;
    const i = () => {
        const { dragConstraints: u } = this.getProps();
        Tn(u) &&
          u.current &&
          ((this.constraints = this.resolveRefConstraints()),
          r ||
            (r = XS(t, u.current, () =>
              this.scalePositionWithinConstraints(),
            )));
      },
      { projection: s } = this.visualElement,
      o = s.addEventListener("measure", i);
    (s && !s.layout && (s.root && s.root.updateScroll(), s.updateLayout()),
      F.read(i));
    const a = ii(window, "resize", () => this.scalePositionWithinConstraints()),
      l = s.addEventListener(
        "didUpdate",
        ({ delta: u, hasLayoutChanged: c }) => {
          this.isDragging &&
            c &&
            (ut((f) => {
              const d = this.getAxisMotionValue(f);
              d &&
                ((this.originPoint[f] += u[f].translate),
                d.set(d.get() + u[f].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (a(), n(), o(), l && l(), r && r());
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: r = !1,
        dragPropagation: i = !1,
        dragConstraints: s = !1,
        dragElastic: o = xl,
        dragMomentum: a = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: i,
      dragConstraints: s,
      dragElastic: o,
      dragMomentum: a,
    };
  }
}
function gd(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
function XS(e, t, n) {
  const r = hl(e, gd(n)),
    i = hl(t, gd(n));
  return () => {
    (r(), i());
  };
}
function Oi(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function GS(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
}
class YS extends Qt {
  constructor(t) {
    (super(t),
      (this.removeGroupControls = Le),
      (this.removeListeners = Le),
      (this.controls = new KS(t)));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    (t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Le));
  }
  update() {
    const { dragControls: t } = this.node.getProps(),
      { dragControls: n } = this.node.prevProps || {};
    t !== n &&
      (this.removeGroupControls(),
      t && (this.removeGroupControls = t.subscribe(this.controls)));
  }
  unmount() {
    (this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession());
  }
}
const Jo = (e) => (t, n) => {
  e && F.update(() => e(t, n), !1, !0);
};
class bS extends Qt {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Le));
  }
  onPointerDown(t) {
    this.session = new Vy(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Ay(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: t,
      onPanStart: n,
      onPan: r,
      onPanEnd: i,
    } = this.node.getProps();
    return {
      onSessionStart: Jo(t),
      onStart: Jo(n),
      onMove: Jo(r),
      onEnd: (s, o) => {
        (delete this.session, i && F.postRender(() => i(s, o)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Ir(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
let ea = !1;
class QS extends E.Component {
  componentDidMount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
        layoutId: i,
      } = this.props,
      { projection: s } = t;
    (s &&
      (n.group && n.group.add(s),
      r && r.register && i && r.register(s),
      ea && s.root.didUpdate(),
      s.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      s.setOptions({
        ...s.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (as.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(t) {
    const {
        layoutDependency: n,
        visualElement: r,
        drag: i,
        isPresent: s,
      } = this.props,
      { projection: o } = r;
    return (
      o &&
        ((o.isPresent = s),
        t.layoutDependency !== n &&
          o.setOptions({ ...o.options, layoutDependency: n }),
        (ea = !0),
        i || t.layoutDependency !== n || n === void 0 || t.isPresent !== s
          ? o.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== s &&
          (s
            ? o.promote()
            : o.relegate() ||
              F.postRender(() => {
                const a = o.getStack();
                (!a || !a.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { visualElement: t, layoutAnchor: n } = this.props,
      { projection: r } = t;
    r &&
      ((r.options.layoutAnchor = n),
      r.root.didUpdate(),
      zu.postRender(() => {
        !r.currentAnimation && r.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: t,
        layoutGroup: n,
        switchLayoutGroup: r,
      } = this.props,
      { projection: i } = t;
    ((ea = !0),
      i &&
        (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i)));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function jy(e) {
  const [t, n] = xy(),
    r = E.useContext(gu);
  return v.jsx(QS, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: E.useContext(My),
    isPresent: t,
    safeToRemove: n,
  });
}
const ZS = {
  pan: { Feature: bS },
  drag: { Feature: YS, ProjectionNode: vy, MeasureLayout: jy },
};
function vd(e, t, n) {
  const { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n,
    s = r[i];
  s && F.postRender(() => s(t, pi(t)));
}
class qS extends Qt {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = vx(
        t,
        (n, r) => (vd(this.node, r, "Start"), (i) => vd(this.node, i, "End")),
      ));
  }
  unmount() {}
}
class JS extends Qt {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = ci(
      ii(this.node.current, "focus", () => this.onFocus()),
      ii(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function xd(e, t, n) {
  const { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n),
    s = r[i];
  s && F.postRender(() => s(t, pi(t)));
}
class ek extends Qt {
  mount() {
    const { current: t } = this.node;
    if (!t) return;
    const { globalTapTarget: n, propagate: r } = this.node.props;
    this.unmount = Cx(
      t,
      (i, s) => (
        xd(this.node, s, "Start"),
        (o, { success: a }) => xd(this.node, o, a ? "End" : "Cancel")
      ),
      {
        useGlobalTarget: n,
        stopPropagation: (r == null ? void 0 : r.tap) === !1,
      },
    );
  }
  unmount() {}
}
const wl = new WeakMap(),
  ta = new WeakMap(),
  tk = (e) => {
    const t = wl.get(e.target);
    t && t(e);
  },
  nk = (e) => {
    e.forEach(tk);
  };
function rk({ root: e, ...t }) {
  const n = e || document;
  ta.has(n) || ta.set(n, {});
  const r = ta.get(n),
    i = JSON.stringify(t);
  return (
    r[i] || (r[i] = new IntersectionObserver(nk, { root: e, ...t })),
    r[i]
  );
}
function ik(e, t, n) {
  const r = rk(t);
  return (
    wl.set(e, n),
    r.observe(e),
    () => {
      (wl.delete(e), r.unobserve(e));
    }
  );
}
const sk = { some: 0, all: 1 };
class ok extends Qt {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    var l;
    (l = this.stopObserver) == null || l.call(this);
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: r, amount: i = "some", once: s } = t,
      o = {
        root: n ? n.current : void 0,
        rootMargin: r,
        threshold: typeof i == "number" ? i : sk[i],
      },
      a = (u) => {
        const { isIntersecting: c } = u;
        if (
          this.isInView === c ||
          ((this.isInView = c), s && !c && this.hasEnteredView)
        )
          return;
        (c && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", c));
        const { onViewportEnter: f, onViewportLeave: d } = this.node.getProps(),
          m = c ? f : d;
        m && m(u);
      };
    this.stopObserver = ik(this.node.current, o, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(ak(t, n)) && this.startObserver();
  }
  unmount() {
    var t;
    ((t = this.stopObserver) == null || t.call(this),
      (this.hasEnteredView = !1),
      (this.isInView = !1));
  }
}
function ak({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const lk = {
    inView: { Feature: ok },
    tap: { Feature: ek },
    focus: { Feature: JS },
    hover: { Feature: qS },
  },
  uk = { layout: { ProjectionNode: vy, MeasureLayout: jy } },
  ck = { ...DS, ...lk, ...ZS, ...uk },
  $ = NS(ck, AS);
function Bs(e) {
  return typeof window > "u" ? !1 : e ? km() : ju();
}
const fk = 50,
  wd = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
  }),
  dk = () => ({ time: 0, x: wd(), y: wd() }),
  hk = {
    x: { length: "Width", position: "Left" },
    y: { length: "Height", position: "Top" },
  };
function Sd(e, t, n, r) {
  const i = n[t],
    { length: s, position: o } = hk[t],
    a = i.current,
    l = n.time;
  ((i.current = Math.abs(e[`scroll${o}`])),
    (i.scrollLength = e[`scroll${s}`] - e[`client${s}`]),
    (i.offset.length = 0),
    (i.offset[0] = 0),
    (i.offset[1] = i.scrollLength),
    (i.progress = qn(0, i.scrollLength, i.current)));
  const u = r - l;
  i.velocity = u > fk ? 0 : wu(i.current - a, u);
}
function pk(e, t, n) {
  (Sd(e, "x", t, n), Sd(e, "y", t, n), (t.time = n));
}
function mk(e, t) {
  const n = { x: 0, y: 0 };
  let r = e;
  for (; r && r !== t; )
    if (Rr(r))
      ((n.x += r.offsetLeft), (n.y += r.offsetTop), (r = r.offsetParent));
    else if (r.tagName === "svg") {
      const i = r.getBoundingClientRect();
      r = r.parentElement;
      const s = r.getBoundingClientRect();
      ((n.x += i.left - s.left), (n.y += i.top - s.top));
    } else if (r instanceof SVGGraphicsElement) {
      const { x: i, y: s } = r.getBBox();
      ((n.x += i), (n.y += s));
      let o = null,
        a = r.parentNode;
      for (; !o; ) (a.tagName === "svg" && (o = a), (a = r.parentNode));
      r = o;
    } else break;
  return n;
}
const Sl = { start: 0, center: 0.5, end: 1 };
function kd(e, t, n = 0) {
  let r = 0;
  if ((e in Sl && (e = Sl[e]), typeof e == "string")) {
    const i = parseFloat(e);
    e.endsWith("px")
      ? (r = i)
      : e.endsWith("%")
        ? (e = i / 100)
        : e.endsWith("vw")
          ? (r = (i / 100) * document.documentElement.clientWidth)
          : e.endsWith("vh")
            ? (r = (i / 100) * document.documentElement.clientHeight)
            : (e = i);
  }
  return (typeof e == "number" && (r = t * e), n + r);
}
const yk = [0, 0];
function gk(e, t, n, r) {
  let i = Array.isArray(e) ? e : yk,
    s = 0,
    o = 0;
  return (
    typeof e == "number"
      ? (i = [e, e])
      : typeof e == "string" &&
        ((e = e.trim()),
        e.includes(" ") ? (i = e.split(" ")) : (i = [e, Sl[e] ? e : "0"])),
    (s = kd(i[0], n, r)),
    (o = kd(i[1], t)),
    s - o
  );
}
const Sr = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  },
  vk = { x: 0, y: 0 };
function xk(e) {
  return "getBBox" in e && e.tagName !== "svg"
    ? e.getBBox()
    : { width: e.clientWidth, height: e.clientHeight };
}
function wk(e, t, n) {
  const { offset: r = Sr.All } = n,
    { target: i = e, axis: s = "y" } = n,
    o = s === "y" ? "height" : "width",
    a = i !== e ? mk(i, e) : vk,
    l = i === e ? { width: e.scrollWidth, height: e.scrollHeight } : xk(i),
    u = { width: e.clientWidth, height: e.clientHeight };
  t[s].offset.length = 0;
  let c = !t[s].interpolate;
  const f = r.length;
  for (let d = 0; d < f; d++) {
    const m = gk(r[d], u[o], l[o], a[s]);
    (!c && m !== t[s].interpolatorOffsets[d] && (c = !0), (t[s].offset[d] = m));
  }
  (c &&
    ((t[s].interpolate = Nu(t[s].offset, gm(r), { clamp: !1 })),
    (t[s].interpolatorOffsets = [...t[s].offset])),
    (t[s].progress = ot(0, 1, t[s].interpolate(t[s].current))));
}
function Sk(e, t = e, n) {
  if (((n.x.targetOffset = 0), (n.y.targetOffset = 0), t !== e)) {
    let r = t;
    for (; r && r !== e; )
      ((n.x.targetOffset += r.offsetLeft),
        (n.y.targetOffset += r.offsetTop),
        (r = r.offsetParent));
  }
  ((n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth),
    (n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight),
    (n.x.containerLength = e.clientWidth),
    (n.y.containerLength = e.clientHeight));
}
function kk(e, t, n, r = {}) {
  return {
    measure: (i) => {
      (Sk(e, r.target, n), pk(e, n, i), (r.offset || r.target) && wk(e, n, r));
    },
    notify: () => t(n),
  };
}
const kn = new WeakMap(),
  Td = new WeakMap(),
  na = new WeakMap(),
  Cd = new WeakMap(),
  Bi = new WeakMap(),
  Ed = (e) => (e === document.scrollingElement ? window : e);
function Dy(
  e,
  {
    container: t = document.scrollingElement,
    trackContentSize: n = !1,
    ...r
  } = {},
) {
  if (!t) return Le;
  let i = na.get(t);
  i || ((i = new Set()), na.set(t, i));
  const s = dk(),
    o = kk(t, e, s, r);
  if ((i.add(o), !kn.has(t))) {
    const l = () => {
        for (const d of i) d.measure(le.timestamp);
        F.preUpdate(u);
      },
      u = () => {
        for (const d of i) d.notify();
      },
      c = () => F.read(l);
    kn.set(t, c);
    const f = Ed(t);
    (window.addEventListener("resize", c),
      t !== document.documentElement && Td.set(t, hl(t, c)),
      f.addEventListener("scroll", c),
      c());
  }
  if (n && !Bi.has(t)) {
    const l = kn.get(t),
      u = { width: t.scrollWidth, height: t.scrollHeight };
    Cd.set(t, u);
    const c = () => {
        const d = t.scrollWidth,
          m = t.scrollHeight;
        (u.width !== d || u.height !== m) &&
          (l(), (u.width = d), (u.height = m));
      },
      f = F.read(c, !0);
    Bi.set(t, f);
  }
  const a = kn.get(t);
  return (
    F.read(a, !1, !0),
    () => {
      var f;
      Ge(a);
      const l = na.get(t);
      if (!l || (l.delete(o), l.size)) return;
      const u = kn.get(t);
      (kn.delete(t),
        u &&
          (Ed(t).removeEventListener("scroll", u),
          (f = Td.get(t)) == null || f(),
          window.removeEventListener("resize", u)));
      const c = Bi.get(t);
      (c && (Ge(c), Bi.delete(t)), Cd.delete(t));
    }
  );
}
const Tk = [
    [Sr.Enter, "entry"],
    [Sr.Exit, "exit"],
    [Sr.Any, "cover"],
    [Sr.All, "contain"],
  ],
  Pd = { start: 0, end: 1 };
function Ck(e) {
  const t = e.trim().split(/\s+/);
  if (t.length !== 2) return;
  const n = Pd[t[0]],
    r = Pd[t[1]];
  if (!(n === void 0 || r === void 0)) return [n, r];
}
function Ek(e) {
  if (e.length !== 2) return;
  const t = [];
  for (const n of e)
    if (Array.isArray(n)) t.push(n);
    else if (typeof n == "string") {
      const r = Ck(n);
      if (!r) return;
      t.push(r);
    } else return;
  return t;
}
function Pk(e, t) {
  const n = Ek(e);
  if (!n) return !1;
  for (let r = 0; r < 2; r++) {
    const i = n[r],
      s = t[r];
    if (i[0] !== s[0] || i[1] !== s[1]) return !1;
  }
  return !0;
}
function Gu(e) {
  if (!e) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [t, n] of Tk)
    if (Pk(e, t)) return { rangeStart: `${n} 0%`, rangeEnd: `${n} 100%` };
}
const Md = new Map();
function Nd(e) {
  const t = { value: 0 },
    n = Dy((r) => {
      t.value = r[e.axis].progress * 100;
    }, e);
  return { currentTime: t, cancel: n };
}
function Ry({ source: e, container: t, ...n }) {
  const { axis: r } = n;
  e && (t = e);
  let i = Md.get(t);
  i || ((i = new Map()), Md.set(t, i));
  const s = n.target ?? "self";
  let o = i.get(s);
  o || ((o = {}), i.set(s, o));
  const a = r + (n.offset ?? []).join(",");
  return (
    o[a] ||
      (n.target && Bs(n.target)
        ? Gu(n.offset)
          ? (o[a] = new ViewTimeline({ subject: n.target, axis: r }))
          : (o[a] = Nd({ container: t, ...n }))
        : Bs()
          ? (o[a] = new ScrollTimeline({ source: t, axis: r }))
          : (o[a] = Nd({ container: t, ...n }))),
    o[a]
  );
}
function Mk(e, t) {
  const n = Ry(t),
    r = t.target ? Gu(t.offset) : void 0,
    i = t.target ? Bs(t.target) && !!r : Bs();
  return e.attachTimeline({
    timeline: i ? n : void 0,
    ...(r && i && { rangeStart: r.rangeStart, rangeEnd: r.rangeEnd }),
    observe: (s) => (
      s.pause(),
      Xm((o) => {
        s.time = s.iterationDuration * o;
      }, n)
    ),
  });
}
function Nk(e) {
  return e.length === 2;
}
function Ak(e, t) {
  return Nk(e)
    ? Dy((n) => {
        e(n[t.axis].progress, n);
      }, t)
    : Xm(e, Ry(t));
}
function _y(
  e,
  { axis: t = "y", container: n = document.scrollingElement, ...r } = {},
) {
  if (!n) return Le;
  const i = { axis: t, container: n, ...r };
  return typeof e == "function" ? Ak(e, i) : Mk(e, i);
}
const Vk = () => ({
    scrollX: tt(0),
    scrollY: tt(0),
    scrollXProgress: tt(0),
    scrollYProgress: tt(0),
  }),
  Ui = (e) => (e ? !e.current : !1);
function Ad(e, t, n, r) {
  return {
    factory: (i) =>
      _y(i, {
        ...t,
        axis: e,
        container: (n == null ? void 0 : n.current) || void 0,
        target: (r == null ? void 0 : r.current) || void 0,
      }),
    times: [0, 1],
    keyframes: [0, 1],
    ease: (i) => i,
    duration: 1,
  };
}
function Lk(e, t) {
  return typeof window > "u" ? !1 : e ? km() && !!Gu(t) : ju();
}
function jk({ container: e, target: t, ...n } = {}) {
  const r = Kt(Vk);
  Lk(t, n.offset) &&
    ((r.scrollXProgress.accelerate = Ad("x", n, e, t)),
    (r.scrollYProgress.accelerate = Ad("y", n, e, t)));
  const i = E.useRef(null),
    s = E.useRef(!1),
    o = E.useCallback(
      () => (
        (i.current = _y(
          (a, { x: l, y: u }) => {
            (r.scrollX.set(l.current),
              r.scrollXProgress.set(l.progress),
              r.scrollY.set(u.current),
              r.scrollYProgress.set(u.progress));
          },
          {
            ...n,
            container: (e == null ? void 0 : e.current) || void 0,
            target: (t == null ? void 0 : t.current) || void 0,
          },
        )),
        () => {
          var a;
          (a = i.current) == null || a.call(i);
        }
      ),
      [e, t, JSON.stringify(n.offset)],
    );
  return (
    so(() => {
      if (((s.current = !1), Ui(e) || Ui(t))) {
        s.current = !0;
        return;
      } else return o();
    }, [o]),
    E.useEffect(() => {
      if (s.current) return (ei(!Ui(e)), ei(!Ui(t)), o());
    }, [o]),
    r
  );
}
function er(e) {
  const t = Kt(() => tt(e)),
    { isStatic: n } = E.useContext(hi);
  if (n) {
    const [, r] = E.useState(e);
    E.useEffect(() => t.on("change", r), []);
  }
  return t;
}
function Iy(e, t) {
  const n = er(t()),
    r = () => n.set(t());
  return (
    r(),
    so(() => {
      const i = () => F.preRender(r, !1, !0),
        s = e.map((o) => o.on("change", i));
      return () => {
        (s.forEach((o) => o()), Ge(r));
      };
    }),
    n
  );
}
function Dk(e) {
  ((Dr.current = []), e());
  const t = Iy(Dr.current, e);
  return ((Dr.current = void 0), t);
}
function Us(e, t, n, r) {
  if (typeof e == "function") return Dk(e);
  if (n !== void 0 && !Array.isArray(n) && typeof t != "function")
    return Rk(e, t, n, r);
  const o = typeof t == "function" ? t : Rx(t, n, r),
    a = Array.isArray(e) ? Vd(e, o) : Vd([e], ([u]) => o(u)),
    l = Array.isArray(e) ? void 0 : e.accelerate;
  return (
    l &&
      !l.isTransformed &&
      typeof t != "function" &&
      Array.isArray(n) &&
      (r == null ? void 0 : r.clamp) !== !1 &&
      (a.accelerate = { ...l, times: t, keyframes: n, isTransformed: !0 }),
    a
  );
}
function Vd(e, t) {
  const n = Kt(() => []);
  return Iy(e, () => {
    n.length = 0;
    const r = e.length;
    for (let i = 0; i < r; i++) n[i] = e[i].get();
    return t(n);
  });
}
function Rk(e, t, n, r) {
  const i = Kt(() => Object.keys(n)),
    s = Kt(() => ({}));
  for (const o of i) s[o] = Us(e, t, n[o], r);
  return s;
}
function _k(e, t = {}) {
  const { isStatic: n } = E.useContext(hi),
    r = () => (ae(e) ? e.get() : e);
  if (n) return Us(r);
  const i = er(r());
  return (E.useInsertionEffect(() => _x(i, e, t), [i, JSON.stringify(t)]), i);
}
function Ws(e, t = {}) {
  return _k(e, { type: "spring", ...t });
}
function Ik() {
  const e = er(0),
    t = er(0),
    n = Ws(e, { stiffness: 150, damping: 25, mass: 0.3 }),
    r = Ws(t, { stiffness: 150, damping: 25, mass: 0.3 });
  return (
    E.useEffect(() => {
      const i = (s) => {
        (e.set(s.clientX - 120), t.set(s.clientY - 120));
      };
      return (
        window.addEventListener("pointermove", i),
        () => window.removeEventListener("pointermove", i)
      );
    }, [e, t]),
    v.jsx($.div, {
      "aria-hidden": !0,
      style: { translateX: n, translateY: r },
      className:
        "pointer-events-none fixed left-0 top-0 z-10 h-60 w-60 rounded-full bg-gradient-to-r from-fuchsia-500/12 via-violet-400/10 to-fuchsia-500/12 blur-3xl",
    })
  );
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fk = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  zk = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, n, r) =>
      r ? r.toUpperCase() : n.toLowerCase(),
    ),
  Ld = (e) => {
    const t = zk(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  Fy = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim(),
  Ok = (e) => {
    for (const t in e)
      if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
  };
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Bk = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uk = E.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: i = "",
      children: s,
      iconNode: o,
      ...a
    },
    l,
  ) =>
    E.createElement(
      "svg",
      {
        ref: l,
        ...Bk,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: Fy("lucide", i),
        ...(!s && !Ok(a) && { "aria-hidden": "true" }),
        ...a,
      },
      [
        ...o.map(([u, c]) => E.createElement(u, c)),
        ...(Array.isArray(s) ? s : [s]),
      ],
    ),
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const G = (e, t) => {
  const n = E.forwardRef(({ className: r, ...i }, s) =>
    E.createElement(Uk, {
      ref: s,
      iconNode: t,
      className: Fy(`lucide-${Fk(Ld(e))}`, `lucide-${e}`, r),
      ...i,
    }),
  );
  return ((n.displayName = Ld(e)), n);
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wk = [
    [
      "path",
      {
        d: "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z",
        key: "3s7exb",
      },
    ],
    ["path", { d: "M10 2c1 .5 2 2 2 5", key: "fcco2y" }],
  ],
  $k = G("apple", Wk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Hk = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  Kk = G("arrow-right", Hk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xk = [
    [
      "rect",
      { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" },
    ],
    [
      "path",
      {
        d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
        key: "1fpvtg",
      },
    ],
  ],
  zy = G("blocks", Xk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gk = [
    [
      "path",
      {
        d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",
        key: "ezmyqa",
      },
    ],
    [
      "path",
      {
        d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
        key: "e1hn23",
      },
    ],
  ],
  Yk = G("braces", Gk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bk = [
    [
      "path",
      {
        d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",
        key: "1tn4o7",
      },
    ],
    ["path", { d: "m6.2 5.3 3.1 3.9", key: "iuk76l" }],
    ["path", { d: "m12.4 3.4 3.1 4", key: "6hsd6n" }],
    ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", key: "ltgou9" }],
  ],
  Qk = G("clapperboard", bk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zk = [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }],
  ],
  Oy = G("code-xml", Zk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qk = [
    [
      "path",
      { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" },
    ],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
    ["path", { d: "m9 18 3-3-3-3", key: "112psh" }],
  ],
  Jk = G("file-code-2", qk);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const e2 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
    ],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  t2 = G("globe", e2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const n2 = [
    [
      "rect",
      {
        width: "20",
        height: "20",
        x: "2",
        y: "2",
        rx: "5",
        ry: "5",
        key: "2e1cvw",
      },
    ],
    [
      "path",
      { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" },
    ],
    ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
  ],
  r2 = G("instagram", n2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const i2 = [
    [
      "rect",
      { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" },
    ],
    [
      "rect",
      { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" },
    ],
    [
      "rect",
      { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" },
    ],
    [
      "rect",
      { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" },
    ],
  ],
  s2 = G("layout-grid", i2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const o2 = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  a2 = G("lightbulb", o2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const l2 = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  u2 = G("linkedin", l2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c2 = [
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 18h16", key: "19g7jn" }],
    ["path", { d: "M4 6h16", key: "1o0s65" }],
  ],
  f2 = G("menu", c2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const d2 = [
    ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }],
  ],
  h2 = G("moon", d2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const p2 = [
    [
      "path",
      {
        d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
        key: "e79jfc",
      },
    ],
    [
      "circle",
      { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" },
    ],
    [
      "circle",
      { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" },
    ],
    [
      "circle",
      { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" },
    ],
    [
      "circle",
      { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" },
    ],
  ],
  m2 = G("palette", p2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const y2 = [
    [
      "path",
      {
        d: "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
        key: "nt11vn",
      },
    ],
    [
      "path",
      {
        d: "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
        key: "15qc1e",
      },
    ],
    ["path", { d: "m2.3 2.3 7.286 7.286", key: "1wuzzi" }],
    ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }],
  ],
  g2 = G("pen-tool", y2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const v2 = [
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
        key: "m3kijz",
      },
    ],
    [
      "path",
      {
        d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
        key: "1fmvmk",
      },
    ],
    ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", key: "1f8sc4" }],
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
  ],
  x2 = G("rocket", v2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const w2 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  S2 = G("search", w2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const k2 = [
    [
      "path",
      {
        d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",
        key: "hou9p0",
      },
    ],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
  ],
  T2 = G("shopping-bag", k2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const C2 = [
    ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
    ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
    [
      "path",
      {
        d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
        key: "9zh506",
      },
    ],
  ],
  E2 = G("shopping-cart", C2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const P2 = [
    [
      "rect",
      {
        width: "14",
        height: "20",
        x: "5",
        y: "2",
        rx: "2",
        ry: "2",
        key: "1yt0o3",
      },
    ],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ],
  M2 = G("smartphone", P2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const N2 = [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx",
      },
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }],
  ],
  A2 = G("sparkles", N2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const V2 = [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
  ],
  L2 = G("sun", V2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const j2 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  D2 = G("x", j2),
  jd = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Works", href: "#works" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ],
  R2 = [
    {
      title: "Mission",
      description:
        "Build digital products that move brands forward with clarity, performance, and visual precision.",
      icon: x2,
    },
    {
      title: "Vision",
      description:
        "Shape a future where every interaction feels intuitive, emotional, and unmistakably premium.",
      icon: zy,
    },
    {
      title: "Approach",
      description:
        "Blend strategy, design systems, and engineering craft into one streamlined creative workflow.",
      icon: s2,
    },
  ],
  _2 = [
    { title: "Nebula Commerce", category: "Web Platform" },
    { title: "Aether Banking", category: "UI/UX Design" },
    { title: "Lumen Fitness", category: "Mobile App" },
    { title: "Vertex Interiors", category: "Brand Website" },
    { title: "Pulse Motion", category: "Campaign Landing" },
    { title: "Studio Nova", category: "Creative Direction" },
  ],
  I2 = [
    {
      title: "Website Design",
      description:
        "Conversion-focused websites with premium visuals and fluid interactions.",
      icon: t2,
    },
    {
      title: "UI/UX Design",
      description:
        "Human-centered interfaces designed for clarity, emotion, and speed.",
      icon: m2,
    },
    {
      title: "App Development",
      description:
        "Scalable, performant applications crafted with modern frameworks and clean architecture.",
      icon: zy,
    },
    {
      title: "Video Editing",
      description:
        "High-impact visual storytelling for ads, launch films, and social-first campaigns.",
      icon: Qk,
    },
  ],
  F2 = [
    { name: "HTML", icon: Jk },
    { name: "JavaScript", icon: Yk },
    { name: "React", icon: Oy },
    { name: "Shopify", icon: T2 },
    { name: "Android", icon: M2 },
    { name: "iOS", icon: $k },
    { name: "WooCommerce", icon: E2 },
  ],
  z2 = [
    {
      title: "Discovery",
      description:
        "We align on goals, audience, and the product vision before execution begins.",
      icon: S2,
    },
    {
      title: "Strategy",
      description:
        "We define structure, content flow, and user journeys to create clear direction.",
      icon: a2,
    },
    {
      title: "Design",
      description:
        "We craft modern UI/UX with strong brand language and thoughtful interactions.",
      icon: g2,
    },
    {
      title: "Execution",
      description:
        "We build fast, scalable, and production-ready digital products with precision.",
      icon: Oy,
    },
  ],
  O2 = [
    {
      quote:
        "Corex Studio helped us translate a rough idea into a polished product experience. The process felt structured and premium from day one.",
      name: "Aarav Mehta",
      role: "Founder, Vertex Labs",
    },
    {
      quote:
        "Their team delivered modern designs that looked great and converted better. Communication was clear, fast, and professional throughout.",
      name: "Sophia Nair",
      role: "Marketing Lead, Lumen Retail",
    },
    {
      quote:
        "From UI/UX to development quality, everything was handled with detail and care. We launched on time with confidence.",
      name: "Rohan Kapoor",
      role: "Product Manager, Nova Health",
    },
    {
      quote:
        "If you need an agency that understands both aesthetics and business outcomes, Corex Studio is an easy recommendation.",
      name: "Emily Chen",
      role: "Director, Orbit Ventures",
    },
  ],
  B2 = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Works", href: "#works" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ],
  U2 = ["UI/UX Design", "Web Development", "App Development", "Video Editing"],
  W2 = [
    { name: "LinkedIn", href: "https://www.linkedin.com" },
    { name: "Instagram", href: "https://www.instagram.com" },
    { name: "Behance", href: "https://www.behance.net" },
  ];
function $2({ theme: e, toggleTheme: t }) {
  return v.jsx("button", {
    type: "button",
    onClick: t,
    className:
      "surface-soft text-primary inline-flex h-10 w-10 items-center justify-center rounded-full transition hover:-translate-y-0.5",
    "aria-label": "Toggle theme",
    children: e === "dark" ? v.jsx(L2, { size: 18 }) : v.jsx(h2, { size: 18 }),
  });
}
function H2({ theme: e, toggleTheme: t }) {
  const [n, r] = E.useState(!1),
    [i, s] = E.useState(!1);
  E.useEffect(() => {
    const a = () => s(window.scrollY > 16);
    return (
      a(),
      window.addEventListener("scroll", a),
      () => window.removeEventListener("scroll", a)
    );
  }, []);
  const o = (a) => {
    const l = document.querySelector(a);
    (l && l.scrollIntoView({ behavior: "smooth", block: "start" }), r(!1));
  };
  return v.jsx("header", {
    className: "fixed inset-x-0 top-0 z-50 flex justify-center px-4 py-4",
    children: v.jsxs("nav", {
      className: `w-full max-w-7xl rounded-2xl border transition ${i ? "glass-panel shadow-soft" : "surface-soft"}`,
      children: [
        v.jsxs("div", {
          className: "flex items-center justify-between px-5 py-3 md:px-7",
          children: [
            v.jsx("button", {
              type: "button",
              onClick: () => o("#home"),
              className: "text-primary text-sm font-semibold tracking-[0.18em]",
              children: "COREX STUDIO",
            }),
            v.jsx("div", {
              className: "hidden items-center gap-8 md:flex",
              children: jd.map((a) =>
                v.jsxs(
                  "button",
                  {
                    onClick: () => o(a.href),
                    className:
                      "text-secondary group relative text-sm transition hover:text-primary",
                    children: [
                      a.name,
                      v.jsx("span", {
                        className:
                          "absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-violet-300 to-fuchsia-400 transition-all duration-300 group-hover:w-full",
                      }),
                    ],
                  },
                  a.name,
                ),
              ),
            }),
            v.jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                v.jsx($2, { theme: e, toggleTheme: t }),
                v.jsx("button", {
                  type: "button",
                  className:
                    "surface-soft text-primary inline-flex h-10 w-10 items-center justify-center rounded-full transition md:hidden",
                  onClick: () => r((a) => !a),
                  "aria-label": "Toggle mobile menu",
                  children: n
                    ? v.jsx(D2, { size: 18 })
                    : v.jsx(f2, { size: 18 }),
                }),
              ],
            }),
          ],
        }),
        v.jsx(wy, {
          children:
            n &&
            v.jsx($.div, {
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              className: "border-t border-[var(--border)] px-5 py-4 md:hidden",
              children: v.jsx("div", {
                className: "flex flex-col gap-3",
                children: jd.map((a) =>
                  v.jsx(
                    "button",
                    {
                      onClick: () => o(a.href),
                      className:
                        "text-secondary rounded-xl px-3 py-2 text-left transition hover:bg-white/10 hover:text-primary",
                      children: a.name,
                    },
                    a.name,
                  ),
                ),
              }),
            }),
        }),
      ],
    }),
  });
}
function K2() {
  return v.jsx("div", {
    "aria-hidden": !0,
    className:
      "pointer-events-none fixed inset-0 z-10 opacity-[0.06] mix-blend-soft-light",
    style: {
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.22) 0.7px, transparent 0.7px)",
      backgroundSize: "3px 3px",
    },
  });
}
function Zt({ id: e, className: t = "", children: n }) {
  const r = E.useRef(null),
    { scrollYProgress: i } = jk({
      target: r,
      offset: ["start end", "end start"],
    }),
    s = Us(i, [0, 1], [40, -40]),
    o = Us(i, [0, 0.2, 0.8, 1], [0.45, 1, 1, 0.5]);
  return v.jsx("section", {
    id: e,
    ref: r,
    className: `relative z-20 mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28 ${t}`,
    children: v.jsx($.div, { style: { y: s, opacity: o }, children: n }),
  });
}
function X2() {
  return v.jsx(Zt, {
    id: "about",
    children: v.jsxs("div", {
      className: "grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start",
      children: [
        v.jsxs($.div, {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, amount: 0.35 },
          transition: { duration: 0.65 },
          children: [
            v.jsx("p", {
              className: "section-kicker",
              children: "About Corex",
            }),
            v.jsx("h2", {
              className: "section-title",
              children: "Designing with intent. Building with precision.",
            }),
            v.jsx("p", {
              className: "section-text mt-6 max-w-2xl",
              children:
                "Corex Studio is a creative digital agency focused on premium web and product experiences. We partner with startups and brands to launch work that is fast, memorable, and deeply human.",
            }),
          ],
        }),
        v.jsx("div", {
          className: "grid gap-4",
          children: R2.map((e, t) =>
            v.jsxs(
              $.article,
              {
                initial: { opacity: 0, y: 26 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, amount: 0.25 },
                transition: { duration: 0.6, delay: t * 0.12 },
                className: "glass-panel rounded-2xl p-5",
                children: [
                  v.jsx(e.icon, { className: "mb-4 accent-text", size: 20 }),
                  v.jsx("h3", {
                    className: "text-primary text-lg font-semibold",
                    children: e.title,
                  }),
                  v.jsx("p", {
                    className: "text-secondary mt-2 text-sm leading-relaxed",
                    children: e.description,
                  }),
                ],
              },
              e.title,
            ),
          ),
        }),
      ],
    }),
  });
}
const Dd = { stiffness: 180, damping: 16, mass: 0.25 };
function kl({ children: e, className: t = "", as: n = "button", ...r }) {
  const i = er(0),
    s = er(0),
    o = Ws(i, Dd),
    a = Ws(s, Dd),
    l = $[n] || $.button,
    u = (f) => {
      const d = f.currentTarget.getBoundingClientRect(),
        m = f.clientX - (d.left + d.width / 2),
        g = f.clientY - (d.top + d.height / 2);
      (i.set(m * 0.18), s.set(g * 0.18));
    },
    c = () => {
      (i.set(0), s.set(0));
    };
  return v.jsx(l, {
    onMouseMove: u,
    onMouseLeave: c,
    style: { x: o, y: a },
    className: t,
    whileTap: { scale: 0.98 },
    ...r,
    children: e,
  });
}
function G2() {
  return v.jsx(Zt, {
    id: "contact",
    className: "pb-14",
    children: v.jsxs("div", {
      className:
        "surface-card grid gap-10 rounded-3xl p-6 md:p-10 lg:grid-cols-[1fr_1.1fr]",
      children: [
        v.jsxs($.div, {
          initial: { opacity: 0, x: -22 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !0, amount: 0.3 },
          transition: { duration: 0.6 },
          children: [
            v.jsx("p", { className: "section-kicker", children: "Contact" }),
            v.jsx("h2", {
              className: "section-title",
              children: "Let's shape your next digital launch.",
            }),
            v.jsx("p", {
              className: "text-secondary mt-5 max-w-md",
              children:
                "Tell us about your project goals, timelines, and direction. We'll reply with a tailored plan.",
            }),
            v.jsx("div", {
              className: "mt-8 flex flex-wrap gap-3",
              children: W2.map((e) =>
                v.jsx(
                  "a",
                  {
                    href: e.href,
                    target: "_blank",
                    rel: "noreferrer",
                    className:
                      "surface-soft text-secondary rounded-full px-4 py-2 text-sm transition hover:-translate-y-0.5 hover:text-primary",
                    children: e.name,
                  },
                  e.name,
                ),
              ),
            }),
          ],
        }),
        v.jsxs($.form, {
          initial: { opacity: 0, x: 22 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !0, amount: 0.25 },
          transition: { duration: 0.6 },
          className: "space-y-4",
          onSubmit: (e) => e.preventDefault(),
          children: [
            v.jsxs("label", {
              className: "block",
              children: [
                v.jsx("span", {
                  className: "text-secondary mb-2 block text-sm",
                  children: "Name",
                }),
                v.jsx("input", {
                  type: "text",
                  className: "input-surface w-full rounded-2xl px-4 py-3",
                  placeholder: "Your name",
                }),
              ],
            }),
            v.jsxs("label", {
              className: "block",
              children: [
                v.jsx("span", {
                  className: "text-secondary mb-2 block text-sm",
                  children: "Email",
                }),
                v.jsx("input", {
                  type: "email",
                  className: "input-surface w-full rounded-2xl px-4 py-3",
                  placeholder: "you@company.com",
                }),
              ],
            }),
            v.jsxs("label", {
              className: "block",
              children: [
                v.jsx("span", {
                  className: "text-secondary mb-2 block text-sm",
                  children: "Message",
                }),
                v.jsx("textarea", {
                  rows: "5",
                  className: "input-surface w-full rounded-2xl px-4 py-3",
                  placeholder: "Tell us about your project",
                }),
              ],
            }),
            v.jsx(kl, {
              type: "submit",
              className:
                "inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-slate-100",
              children: "Send Message",
            }),
          ],
        }),
      ],
    }),
  });
}
function Y2() {
  return v.jsxs("footer", {
    className:
      "relative z-20 border-t border-[var(--border)] px-6 pb-7 pt-12 md:px-10",
    children: [
      v.jsxs("div", {
        className: "mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-3",
        children: [
          v.jsxs("div", {
            children: [
              v.jsx("p", {
                className: "text-primary text-lg font-semibold tracking-wide",
                children: "Corex Studio",
              }),
              v.jsx("p", {
                className: "text-secondary mt-3 max-w-xs text-sm",
                children: "We build modern digital experiences.",
              }),
            ],
          }),
          v.jsxs("div", {
            children: [
              v.jsx("p", {
                className:
                  "text-primary text-sm font-semibold uppercase tracking-[0.12em]",
                children: "Quick Links",
              }),
              v.jsx("ul", {
                className: "mt-4 space-y-2",
                children: B2.map((e) =>
                  v.jsx(
                    "li",
                    {
                      children: v.jsx("a", {
                        href: e.href,
                        className:
                          "text-secondary text-sm transition hover:text-primary",
                        children: e.name,
                      }),
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          }),
          v.jsxs("div", {
            children: [
              v.jsx("p", {
                className:
                  "text-primary text-sm font-semibold uppercase tracking-[0.12em]",
                children: "Services",
              }),
              v.jsx("ul", {
                className: "mt-4 space-y-2",
                children: U2.map((e) =>
                  v.jsx(
                    "li",
                    { className: "text-secondary text-sm", children: e },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      v.jsxs("div", {
        className:
          "mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5",
        children: [
          v.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              v.jsx("a", {
                href: "https://www.linkedin.com",
                target: "_blank",
                rel: "noreferrer",
                "aria-label": "LinkedIn",
                className:
                  "surface-soft text-secondary rounded-full p-2 transition hover:text-primary",
                children: v.jsx(u2, { size: 16 }),
              }),
              v.jsx("a", {
                href: "https://www.instagram.com",
                target: "_blank",
                rel: "noreferrer",
                "aria-label": "Instagram",
                className:
                  "surface-soft text-secondary rounded-full p-2 transition hover:text-primary",
                children: v.jsx(r2, { size: 16 }),
              }),
            ],
          }),
          v.jsx("p", {
            className: "text-muted text-sm",
            children: "@ 2026 Corex Studio. All rights reserved.",
          }),
        ],
      }),
    ],
  });
}
const Wi = {
  hidden: { opacity: 0, y: 28 },
  show: (e = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: e, ease: [0.22, 1, 0.36, 1] },
  }),
};
function b2() {
  const e = (t) => {
    const n = document.querySelector(t);
    n && n.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return v.jsxs("section", {
    id: "home",
    className:
      "relative z-20 flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-36 md:px-10",
    children: [
      v.jsxs("div", {
        "aria-hidden": !0,
        className: "pointer-events-none absolute inset-0 z-10",
        children: [
          v.jsx("div", {
            className:
              "hero-ambient-glow absolute -left-24 top-20 h-64 w-64 rounded-full md:h-80 md:w-80",
          }),
          v.jsx("div", {
            className:
              "hero-ambient-glow-alt absolute -right-20 bottom-10 h-72 w-72 rounded-full md:h-96 md:w-96",
          }),
        ],
      }),
      v.jsxs("div", {
        className:
          "mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center",
        children: [
          v.jsxs("div", {
            className: "relative z-30 max-w-3xl",
            children: [
              v.jsx($.p, {
                custom: 0.1,
                variants: Wi,
                initial: "hidden",
                animate: "show",
                className:
                  "surface-soft text-secondary mb-7 inline-flex rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em]",
                children: "Creative Digital Agency",
              }),
              v.jsxs($.h1, {
                custom: 0.2,
                variants: Wi,
                initial: "hidden",
                animate: "show",
                className:
                  "max-w-4xl text-balance text-[3rem] font-semibold leading-[1.01] tracking-[-0.03em] text-primary md:text-[5.1rem]",
                children: [
                  "We Build ",
                  v.jsx("span", {
                    className: "hero-title-highlight",
                    children: "Digital Experiences",
                  }),
                ],
              }),
              v.jsx($.p, {
                custom: 0.35,
                variants: Wi,
                initial: "hidden",
                animate: "show",
                className:
                  "text-secondary mt-9 max-w-2xl text-lg leading-[1.82]",
                children:
                  "Corex Studio creates thoughtful interfaces, immersive websites, and modern product journeys for ambitious brands.",
              }),
              v.jsxs($.div, {
                custom: 0.5,
                variants: Wi,
                initial: "hidden",
                animate: "show",
                className: "mt-11 flex flex-wrap items-center gap-4",
                children: [
                  v.jsxs(kl, {
                    onClick: () => e("#works"),
                    className:
                      "hero-primary-btn group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition",
                    children: [
                      "View Work",
                      v.jsx(Kk, {
                        size: 16,
                        className:
                          "transition-transform group-hover:translate-x-1",
                      }),
                    ],
                  }),
                  v.jsx(kl, {
                    onClick: () => e("#contact"),
                    className:
                      "hero-secondary-btn inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold transition",
                    children: "Get in Touch",
                  }),
                ],
              }),
            ],
          }),
          v.jsxs("div", {
            className: "relative mx-auto w-full max-w-md lg:max-w-lg",
            children: [
              v.jsx("div", {
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute inset-0 z-10 scale-110 rounded-[2.2rem] bg-gradient-to-br from-violet-500/12 to-fuchsia-400/12 blur-3xl",
              }),
              v.jsx($.div, {
                "aria-hidden": !0,
                animate: { y: [0, 8, 0], x: [0, -8, 0] },
                transition: { repeat: 1 / 0, duration: 7, ease: "easeInOut" },
                className:
                  "pointer-events-none absolute -left-12 -top-12 z-10 h-32 w-32 rounded-full bg-violet-400/18 blur-3xl md:-left-16 md:-top-14 md:h-36 md:w-36",
              }),
              v.jsx($.div, {
                "aria-hidden": !0,
                animate: { y: [0, -10, 0], x: [0, 10, 0] },
                transition: { repeat: 1 / 0, duration: 8, ease: "easeInOut" },
                className:
                  "pointer-events-none absolute -bottom-12 -right-10 z-10 h-36 w-36 rounded-full bg-fuchsia-400/16 blur-3xl md:-bottom-14 md:-right-14 md:h-40 md:w-40",
              }),
              v.jsx($.div, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                className: "relative z-20",
                whileHover: { scale: 1.015 },
                children: v.jsx($.div, {
                  animate: { y: [0, -16, 0] },
                  transition: { repeat: 1 / 0, duration: 6, ease: "easeInOut" },
                  className: "hero-stack-shell rounded-3xl p-7 md:p-8",
                  children: v.jsxs("div", {
                    className: "relative z-30",
                    children: [
                      v.jsx("p", {
                        className:
                          "text-muted text-xs uppercase tracking-[0.2em]",
                        children: "Featured Stack",
                      }),
                      v.jsx("div", {
                        className: "mt-6 space-y-3.5",
                        children: [
                          "Brand Strategy",
                          "UI/UX Systems",
                          "Web Engineering",
                          "Motion & Visuals",
                        ].map((t) =>
                          v.jsxs(
                            "div",
                            {
                              className:
                                "hero-stack-item text-secondary flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition duration-300 hover:-translate-y-0.5",
                              children: [
                                v.jsx(A2, {
                                  size: 14,
                                  className: "accent-text",
                                }),
                                t,
                              ],
                            },
                            t,
                          ),
                        ),
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Q2() {
  return v.jsxs(Zt, {
    id: "process",
    children: [
      v.jsxs("div", {
        className: "mb-10",
        children: [
          v.jsx("p", { className: "section-kicker", children: "Workflow" }),
          v.jsx("h2", { className: "section-title", children: "Our Process" }),
          v.jsx("p", {
            className: "section-text mt-4",
            children: "Creating User-Friendly Digital Experiences",
          }),
        ],
      }),
      v.jsx("div", {
        className: "grid gap-5 md:grid-cols-2 xl:grid-cols-4",
        children: z2.map((e, t) =>
          v.jsxs(
            $.article,
            {
              initial: { opacity: 0, y: 18 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.2 },
              transition: { duration: 0.5, delay: t * 0.08 },
              whileHover: { y: -4 },
              className: "surface-card group rounded-2xl p-6",
              children: [
                v.jsxs("div", {
                  className: "mb-4 flex items-center justify-between",
                  children: [
                    v.jsx("div", {
                      className:
                        "surface-soft accent-text inline-flex rounded-xl p-2.5",
                      children: v.jsx(e.icon, { size: 18 }),
                    }),
                    v.jsxs("span", {
                      className: "text-muted text-xs font-semibold",
                      children: ["0", t + 1],
                    }),
                  ],
                }),
                v.jsx("h3", {
                  className: "text-primary text-lg font-semibold",
                  children: e.title,
                }),
                v.jsx("p", {
                  className: "text-secondary mt-2 text-sm leading-relaxed",
                  children: e.description,
                }),
              ],
            },
            e.title,
          ),
        ),
      }),
    ],
  });
}
function Z2() {
  return v.jsxs(Zt, {
    id: "services",
    children: [
      v.jsxs("div", {
        className: "mb-10",
        children: [
          v.jsx("p", { className: "section-kicker", children: "Services" }),
          v.jsx("h2", {
            className: "section-title",
            children: "What we do best",
          }),
        ],
      }),
      v.jsx("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: I2.map((e, t) =>
          v.jsxs(
            $.article,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.25 },
              transition: { duration: 0.5, delay: t * 0.08 },
              whileHover: { y: -5 },
              className:
                "surface-card group rounded-3xl p-6 transition hover:shadow-glow",
              children: [
                v.jsx("div", {
                  className:
                    "surface-soft accent-text inline-flex rounded-2xl p-3 transition group-hover:text-primary",
                  children: v.jsx(e.icon, { size: 20 }),
                }),
                v.jsx("h3", {
                  className: "text-primary mt-5 text-xl font-semibold",
                  children: e.title,
                }),
                v.jsx("p", {
                  className:
                    "text-secondary mt-3 max-w-md text-sm leading-relaxed",
                  children: e.description,
                }),
              ],
            },
            e.title,
          ),
        ),
      }),
    ],
  });
}
function q2() {
  return v.jsxs(Zt, {
    id: "testimonials",
    children: [
      v.jsxs("div", {
        className: "mb-10",
        children: [
          v.jsx("p", {
            className: "section-kicker",
            children: "Client Voices",
          }),
          v.jsx("h2", {
            className: "section-title",
            children: "What our happy clients say about us",
          }),
        ],
      }),
      v.jsx("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: O2.map((e, t) =>
          v.jsxs(
            $.article,
            {
              initial: { opacity: 0, y: 18 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.2 },
              transition: { duration: 0.48, delay: t * 0.06 },
              className: "surface-card rounded-2xl p-6",
              children: [
                v.jsxs("p", {
                  className: "text-secondary text-sm leading-relaxed",
                  children: ['"', e.quote, '"'],
                }),
                v.jsxs("div", {
                  className: "mt-5",
                  children: [
                    v.jsx("p", {
                      className: "text-primary text-sm font-semibold",
                      children: e.name,
                    }),
                    v.jsx("p", {
                      className: "text-muted text-xs",
                      children: e.role,
                    }),
                  ],
                }),
              ],
            },
            e.name,
          ),
        ),
      }),
    ],
  });
}
function J2() {
  return v.jsxs(Zt, {
    id: "tools",
    children: [
      v.jsxs("div", {
        className: "mb-10",
        children: [
          v.jsx("p", { className: "section-kicker", children: "Capabilities" }),
          v.jsx("h2", {
            className: "section-title",
            children: "Tools & Technologies",
          }),
        ],
      }),
      v.jsx("div", {
        className: "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        children: F2.map((e, t) =>
          v.jsxs(
            $.article,
            {
              initial: { opacity: 0, y: 18 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.2 },
              transition: { duration: 0.45, delay: t * 0.05 },
              className: "surface-card group rounded-2xl p-5",
              children: [
                v.jsx("div", {
                  className:
                    "surface-soft accent-text inline-flex rounded-xl p-2.5",
                  children: v.jsx(e.icon, { size: 20 }),
                }),
                v.jsx("p", {
                  className: "text-primary mt-4 text-sm font-semibold",
                  children: e.name,
                }),
              ],
            },
            e.name,
          ),
        ),
      }),
    ],
  });
}
function eT() {
  return v.jsx(Zt, {
    id: "experience",
    children: v.jsxs($.div, {
      initial: { opacity: 0, y: 18 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: !0, amount: 0.35 },
      transition: { duration: 0.55 },
      className: "surface-card mx-auto max-w-4xl rounded-3xl p-7 md:p-10",
      children: [
        v.jsx("p", {
          className: "section-kicker",
          children: "User Experience",
        }),
        v.jsx("h2", {
          className: "section-title",
          children: "Creating User-Friendly Digital Experiences",
        }),
        v.jsx("p", {
          className: "section-text mt-5 max-w-3xl",
          children:
            "We design every touchpoint around clarity and ease of use. From navigation and interface decisions to loading speed and interaction flow, Corex Studio focuses on seamless, high-performance experiences that feel intuitive from the first click.",
        }),
      ],
    }),
  });
}
function tT() {
  return v.jsxs(Zt, {
    id: "works",
    children: [
      v.jsx("div", {
        className: "mb-10 flex flex-wrap items-end justify-between gap-4",
        children: v.jsxs("div", {
          children: [
            v.jsx("p", {
              className: "section-kicker",
              children: "Selected Works",
            }),
            v.jsx("h2", {
              className: "section-title",
              children: "Recent projects crafted for scale and style.",
            }),
          ],
        }),
      }),
      v.jsx("div", {
        className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
        children: _2.map((e, t) =>
          v.jsxs(
            $.article,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: !0, amount: 0.25 },
              transition: { duration: 0.55, delay: t * 0.07 },
              className:
                "surface-card group relative overflow-hidden rounded-3xl p-6",
              children: [
                v.jsx("div", {
                  className:
                    "absolute inset-0 z-10 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-fuchsia-500/0 transition duration-500 group-hover:from-violet-500/14 group-hover:via-fuchsia-400/8 group-hover:to-fuchsia-500/14",
                }),
                v.jsxs($.div, {
                  whileHover: { scale: 1.02 },
                  className: "relative z-20",
                  children: [
                    v.jsx("div", {
                      className:
                        "surface-soft mb-8 aspect-[5/4] rounded-2xl p-4",
                      children: v.jsx("div", {
                        className:
                          "h-full w-full rounded-xl border border-dashed border-[var(--border)]",
                      }),
                    }),
                    v.jsx("p", {
                      className:
                        "text-muted text-xs uppercase tracking-[0.18em]",
                      children: e.category,
                    }),
                    v.jsx("h3", {
                      className: "text-primary mt-2 text-xl font-semibold",
                      children: e.title,
                    }),
                    v.jsx("button", {
                      className:
                        "accent-text mt-4 text-sm transition group-hover:text-primary",
                      children: "View Project",
                    }),
                  ],
                }),
              ],
            },
            e.title,
          ),
        ),
      }),
    ],
  });
}
function nT() {
  const [e, t] = E.useState("dark");
  E.useEffect(() => {
    const i =
      localStorage.getItem("corex-theme") ||
      (window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    (t(i), document.documentElement.classList.toggle("dark", i === "dark"));
  }, []);
  const n = () => {
    t((r) => {
      const i = r === "dark" ? "light" : "dark";
      return (
        document.documentElement.classList.toggle("dark", i === "dark"),
        localStorage.setItem("corex-theme", i),
        i
      );
    });
  };
  return v.jsx(wy, {
    mode: "wait",
    children: v.jsxs(
      $.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.35 },
        className: "relative min-h-screen overflow-hidden",
        children: [
          v.jsx("div", {
            className: "site-background-layer",
            "aria-hidden": !0,
          }),
          v.jsx("div", { className: "animated-gradient", "aria-hidden": !0 }),
          v.jsx("div", {
            className: "animated-gradient-alt",
            "aria-hidden": !0,
          }),
          v.jsx(K2, {}),
          v.jsx(Ik, {}),
          v.jsx(H2, { theme: e, toggleTheme: n }),
          v.jsxs("main", {
            className: "relative z-20",
            children: [
              v.jsx(b2, {}),
              v.jsx(X2, {}),
              v.jsx(J2, {}),
              v.jsx(Q2, {}),
              v.jsx(eT, {}),
              v.jsx(tT, {}),
              v.jsx(Z2, {}),
              v.jsx(q2, {}),
              v.jsx(G2, {}),
            ],
          }),
          v.jsx(Y2, {}),
        ],
      },
      e,
    ),
  });
}
ra.createRoot(document.getElementById("root")).render(
  v.jsx(ng.StrictMode, { children: v.jsx(nT, {}) }),
);
