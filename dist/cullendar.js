import { toValue as L, unref as Z, ref as j, shallowRef as Lr, computed as D, watch as oe, reactive as nr, inject as zc, triggerRef as zi, onScopeDispose as xc, defineComponent as $t, toRefs as pt, nextTick as Pc, createElementBlock as Et, openBlock as ht, normalizeStyle as no, createElementVNode as Fe, Fragment as te, renderList as Ye, renderSlot as G, mergeProps as _e, provide as er, onMounted as kc, onUnmounted as Fc, normalizeClass as xi, createVNode as Yc, withCtx as Ze, normalizeProps as xt, guardReactiveProps as Pt, withModifiers as Le, createCommentVNode as _c, createBlock as Zc } from "vue";
function rt(t, n, e, r, o) {
  return Zt(n, ((i, s) => {
    const a = i[s];
    if (a === void 0)
      throw new TypeError(Go(s));
    return a;
  })(t, n), e, r, o);
}
function Zt(t, n, e, r, o, i) {
  const s = se(n, e, r);
  if (o && n !== s)
    throw new RangeError(Pa(t, n, e, r, i));
  return s;
}
function Q(t) {
  return t !== null && /object|function/.test(typeof t);
}
function ut(t, n = Map) {
  const e = new n();
  return (r, ...o) => {
    if (e.has(r))
      return e.get(r);
    const i = t(r, ...o);
    return e.set(r, i), i;
  };
}
function ie(t) {
  return kn({
    name: t
  }, 1);
}
function kn(t, n) {
  return jt((e) => ({
    value: e,
    configurable: 1,
    writable: !n
  }), t);
}
function jc(t) {
  return jt((n) => ({
    get: n,
    configurable: 1
  }), t);
}
function eo(t) {
  return {
    [Symbol.toStringTag]: {
      value: t,
      configurable: 1
    }
  };
}
function Zn(t, n) {
  const e = {};
  let r = t.length;
  for (const o of n)
    e[t[--r]] = o;
  return e;
}
function jt(t, n, e) {
  const r = {};
  for (const o in n)
    r[o] = t(n[o], o, e);
  return r;
}
function rr(t, n, e) {
  const r = {};
  for (let o = 0; o < n.length; o++) {
    const i = n[o];
    r[i] = t(i, o, e);
  }
  return r;
}
function bs(t, n, e) {
  const r = {};
  for (let o = 0; o < t.length; o++)
    r[n[o]] = e[t[o]];
  return r;
}
function vt(t, n) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const r of t)
    e[r] = n[r];
  return e;
}
function Pi(t, n) {
  for (const e of n)
    if (e in t)
      return 1;
  return 0;
}
function Ms(t, n, e) {
  for (const r of t)
    if (n[r] !== e[r])
      return 0;
  return 1;
}
function Es(t, n, e) {
  const r = {
    ...e
  };
  for (let o = 0; o < n; o++)
    r[t[o]] = 0;
  return r;
}
function O(t, ...n) {
  return (...e) => t(...n, ...e);
}
function ki(t) {
  return t[0].toUpperCase() + t.substring(1);
}
function me(t) {
  return t.slice().sort();
}
function Ue(t, n) {
  return String(n).padStart(t, "0");
}
function Jt(t, n) {
  return Math.sign(t - n);
}
function se(t, n, e) {
  return Math.min(Math.max(t, n), e);
}
function Ft(t, n) {
  return [Math.floor(t / n), ee(t, n)];
}
function ee(t, n) {
  return (t % n + n) % n;
}
function tn(t, n) {
  return [or(t, n), ro(t, n)];
}
function or(t, n) {
  return Math.trunc(t / n) || 0;
}
function ro(t, n) {
  return t % n || 0;
}
function ze(t) {
  return Math.abs(t % 1) === 0.5;
}
function Ds(t, n, e) {
  let r = 0, o = 0;
  for (let a = 0; a <= n; a++) {
    const u = t[e[a]], c = Ot[a], l = k / c, [f, d] = tn(u, l);
    r += d * c, o += f;
  }
  const [i, s] = tn(r, k);
  return [o + i, s];
}
function ir(t, n, e) {
  const r = {};
  for (let o = n; o >= 0; o--) {
    const i = Ot[o];
    r[e[o]] = or(t, i), t = ro(t, i);
  }
  return r;
}
function $c(t) {
  if (t !== void 0)
    return q(t);
}
function Bc(t) {
  if (t !== void 0)
    return kt(t);
}
function Ts(t) {
  if (t !== void 0)
    return oo(t);
}
function kt(t) {
  return Os(oo(t));
}
function oo(t) {
  return Ss(Jl(t));
}
function Is(t, n) {
  if (n == null)
    throw new RangeError(Go(t));
  return n;
}
function ge(t) {
  if (!Q(t))
    throw new TypeError(El);
  return t;
}
function io(t, n, e = t) {
  if (typeof n !== t)
    throw new TypeError(fn(e, n));
  return n;
}
function Ss(t, n = "number") {
  if (!Number.isInteger(t))
    throw new RangeError(pl(n, t));
  return t || 0;
}
function Os(t, n = "number") {
  if (t <= 0)
    throw new RangeError(vl(n, t));
  return t;
}
function so(t) {
  if (typeof t == "symbol")
    throw new TypeError(Ml);
  return String(t);
}
function je(t, n) {
  return Q(t) ? String(t) : q(t, n);
}
function ao(t) {
  if (typeof t == "string")
    return BigInt(t);
  if (typeof t != "bigint")
    throw new TypeError(bl(t));
  return t;
}
function Rs(t, n = "number") {
  if (typeof t == "bigint")
    throw new TypeError(yl(n));
  if (t = Number(t), !Number.isFinite(t))
    throw new RangeError(wl(n, t));
  return t;
}
function J(t, n) {
  return Math.trunc(Rs(t, n)) || 0;
}
function co(t, n) {
  return Ss(Rs(t, n), n);
}
function Fi(t, n) {
  return Os(J(t, n), n);
}
function uo(t, n) {
  let [e, r] = tn(n, k), o = t + e;
  const i = Math.sign(o);
  return i && i === -Math.sign(r) && (o -= i, r += i * k), [o, r];
}
function Fn(t, n, e = 1) {
  return uo(t[0] + n[0] * e, t[1] + n[1] * e);
}
function vn(t, n) {
  return uo(t[0], t[1] + n);
}
function It(t, n) {
  return Fn(n, t, -1);
}
function lt(t, n) {
  return Jt(t[0], n[0]) || Jt(t[1], n[1]);
}
function Cs(t, n, e) {
  return lt(t, n) === -1 || lt(t, e) === 1;
}
function lo(t, n = 1) {
  const e = BigInt(k / n);
  return [Number(t / e), Number(t % e) * n];
}
function Ve(t, n = 1) {
  const e = k / n, [r, o] = tn(t, e);
  return [r, o * n];
}
function St(t, n = 1, e) {
  const [r, o] = t, [i, s] = tn(o, n);
  return r * (k / n) + (i + (e ? s / n : 0));
}
function fo(t, n, e = Ft) {
  const [r, o] = t, [i, s] = e(o, n);
  return [r * (k / n) + i, s];
}
function ho(t) {
  return rt(t, "isoYear", de, fe, 1), t.isoYear === de ? rt(t, "isoMonth", 4, 12, 1) : t.isoYear === fe && rt(t, "isoMonth", 1, 9, 1), t;
}
function mt(t) {
  return st({
    ...t,
    ...at,
    isoHour: 12
  }), t;
}
function st(t) {
  const n = rt(t, "isoYear", de, fe, 1), e = n === de ? 1 : n === fe ? -1 : 0;
  return e && Rt(U({
    ...t,
    isoDay: t.isoDay + e,
    isoNanosecond: t.isoNanosecond - e
  })), t;
}
function Rt(t) {
  if (!t || Cs(t, sf, of))
    throw new RangeError(dn);
  return t;
}
function nn(t) {
  return Ds(t, 5, bt)[1];
}
function sr(t) {
  const [n, e] = Ft(t, k);
  return [ir(e, 5, bt), n];
}
function Yi(t) {
  return fo(t, Tt);
}
function K(t) {
  return jn(t.isoYear, t.isoMonth, t.isoDay, t.isoHour, t.isoMinute, t.isoSecond, t.isoMillisecond);
}
function U(t) {
  const n = K(t);
  if (n !== void 0) {
    const [e, r] = tn(n, it);
    return [e, r * Lt + (t.isoMicrosecond || 0) * Ee + (t.isoNanosecond || 0)];
  }
}
function mo(t, n) {
  const [e, r] = sr(nn(t) - n);
  return Rt(U({
    ...t,
    isoDay: t.isoDay + r,
    ...e
  }));
}
function We(...t) {
  return jn(...t) / Aa;
}
function jn(...t) {
  const [n, e] = Ns(...t), r = n.valueOf();
  if (!isNaN(r))
    return r - e * it;
}
function Ns(t, n = 1, e = 1, r = 0, o = 0, i = 0, s = 0) {
  const a = t === de ? 1 : t === fe ? -1 : 0, u = /* @__PURE__ */ new Date();
  return u.setUTCHours(r, o, i, s), u.setUTCFullYear(t, n - 1, e + a), [u, a];
}
function $n(t, n) {
  let [e, r] = vn(t, n);
  r < 0 && (r += k, e -= 1);
  const [o, i] = Ft(r, Lt), [s, a] = Ft(i, Ee);
  return ar(e * it + o, s, a);
}
function ar(t, n = 0, e = 0) {
  const r = Math.ceil(Math.max(0, Math.abs(t) - rf) / it) * Math.sign(t), o = new Date(t - r * it);
  return Zn(Rr, [o.getUTCFullYear(), o.getUTCMonth() + 1, o.getUTCDate() + r, o.getUTCHours(), o.getUTCMinutes(), o.getUTCSeconds(), o.getUTCMilliseconds(), n, e]);
}
function go(t, n) {
  if (n < -864e13)
    throw new RangeError(dn);
  const e = t.formatToParts(n), r = {};
  for (const o of e)
    r[o.type] = o.value;
  return r;
}
function po(t) {
  return [t.isoYear, t.isoMonth, t.isoDay];
}
function zs(t, n) {
  return [n, 0];
}
function xs() {
  return Wt;
}
function Ps(t, n) {
  switch (n) {
    case 2:
      return vo(t) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
  }
  return 31;
}
function ks(t) {
  return vo(t) ? 366 : 365;
}
function vo(t) {
  return t % 4 == 0 && (t % 100 != 0 || t % 400 == 0);
}
function Fs(t) {
  const [n, e] = Ns(t.isoYear, t.isoMonth, t.isoDay);
  return ee(n.getUTCDay() - e, 7) || 7;
}
function Ys(t) {
  return this.id === qn ? (({ isoYear: n }) => n < 1 ? ["gregory-inverse", 1 - n] : ["gregory", n])(t) : this.id === on ? uf(t) : [];
}
function Ac(t) {
  const n = K(t);
  if (n < cf) {
    const { isoYear: i } = t;
    return i < 1 ? ["japanese-inverse", 1 - i] : ["japanese", i];
  }
  const e = go(pi(on), n), { era: r, eraYear: o } = Ea(e, on);
  return [r, o];
}
function cr(t) {
  return bn(t), Bn(t, 1), t;
}
function bn(t) {
  return _s(t, 1), t;
}
function _i(t) {
  return Ms(ii, t, _s(t));
}
function _s(t, n) {
  const { isoYear: e } = t, r = rt(t, "isoMonth", 1, xs(), n);
  return {
    isoYear: e,
    isoMonth: r,
    isoDay: rt(t, "isoDay", 1, Ps(e, r), n)
  };
}
function Bn(t, n) {
  return Zn(bt, [rt(t, "isoHour", 0, 23, n), rt(t, "isoMinute", 0, 59, n), rt(t, "isoSecond", 0, 59, n), rt(t, "isoMillisecond", 0, 999, n), rt(t, "isoMicrosecond", 0, 999, n), rt(t, "isoNanosecond", 0, 999, n)]);
}
function N(t) {
  return t === void 0 ? 0 : oc(ge(t));
}
function ur(t, n = 0) {
  t = Ct(t);
  const e = ic(t), r = yf(t, n);
  return [oc(t), r, e];
}
function An(t, n, e, r = 9, o = 0, i = 4) {
  n = Ct(n);
  let s = rc(n, r, o), a = bo(n), u = Ie(n, i);
  const c = Te(n, r, o, 1);
  return s == null ? s = Math.max(e, c) : Bs(s, c), a = Mo(a, c, 1), t && (u = ((l) => l < 4 ? (l + 2) % 4 : l)(u)), [s, c, a, u];
}
function lr(t, n = 6, e) {
  let r = bo(t = fr(t, Ke));
  const o = Ie(t, 7);
  let i = Te(t, n);
  return i = Is(Ke, i), r = Mo(r, i, void 0, e), [i, r, o];
}
function wo(t) {
  return ai(Ct(t));
}
function Zs(t, n) {
  return yo(Ct(t), n);
}
function Lc(t) {
  const n = fr(t, $r), e = sn($r, vf, n, 0);
  if (!e)
    throw new RangeError(fn($r, e));
  return e;
}
function yo(t, n = 4) {
  const e = $s(t);
  return [Ie(t, 4), ...js(Te(t, n), e)];
}
function js(t, n) {
  return t != null ? [Ot[t], t < 4 ? 9 - 3 * t : -1] : [n === void 0 ? 1 : 10 ** (9 - n), n];
}
function bo(t) {
  const n = t[re];
  return n === void 0 ? 1 : J(n, re);
}
function Mo(t, n, e, r) {
  const o = r ? k : Ot[n + 1];
  if (o) {
    const i = Ot[n];
    if (o % ((t = Zt(re, t, 1, o / i - (r ? 0 : 1), 1)) * i))
      throw new RangeError(fn(re, t));
  } else
    t = Zt(re, t, 1, e ? 10 ** 9 : 1, 1);
  return t;
}
function $s(t) {
  let n = t[jr];
  if (n !== void 0) {
    if (typeof n != "number") {
      if (so(n) === "auto")
        return;
      throw new RangeError(fn(jr, n));
    }
    n = Zt(jr, Math.floor(n), 0, 9, 1);
  }
  return n;
}
function Ct(t) {
  return t === void 0 ? {} : ge(t);
}
function fr(t, n) {
  return typeof t == "string" ? {
    [n]: t
  } : ge(t);
}
function dr(t) {
  return {
    overflow: lf[t]
  };
}
function Eo(t, n, e = 9, r = 0, o) {
  let i = n[t];
  if (i === void 0)
    return o ? r : void 0;
  if (i = so(i), i === "auto")
    return o ? r : null;
  let s = Hr[i];
  if (s === void 0 && (s = tf[i]), s === void 0)
    throw new RangeError(Fa(t, i, Hr));
  return Zt(t, s, r, e, 1, Jo), s;
}
function sn(t, n, e, r = 0) {
  const o = e[t];
  if (o === void 0)
    return r;
  const i = so(o), s = n[i];
  if (s === void 0)
    throw new RangeError(Fa(t, i, n));
  return s;
}
function Bs(t, n) {
  if (n > t)
    throw new RangeError(Ll);
}
function Bt(t) {
  return {
    branding: fi,
    epochNanoseconds: t
  };
}
function wt(t, n, e) {
  return {
    branding: hn,
    calendar: e,
    timeZone: n,
    epochNanoseconds: t
  };
}
function yt(t, n = t.calendar) {
  return {
    branding: Xn,
    calendar: n,
    ...vt(nf, t)
  };
}
function At(t, n = t.calendar) {
  return {
    branding: Se,
    calendar: n,
    ...vt(si, t)
  };
}
function ae(t, n = t.calendar) {
  return {
    branding: ci,
    calendar: n,
    ...vt(si, t)
  };
}
function He(t, n = t.calendar) {
  return {
    branding: ui,
    calendar: n,
    ...vt(si, t)
  };
}
function Nt(t) {
  return {
    branding: li,
    ...vt(Ka, t)
  };
}
function B(t) {
  return {
    branding: di,
    sign: an(t),
    ...vt(ei, t)
  };
}
function Do(t) {
  return fo(t.epochNanoseconds, Lt)[0];
}
function Uc(t) {
  return ((n, e = 1) => {
    const [r, o] = n, i = Math.floor(o / e), s = k / e;
    return BigInt(r) * BigInt(s) + BigInt(i);
  })(t.epochNanoseconds);
}
function As(t) {
  return t.epochNanoseconds;
}
function Vc(t, n, e, r, o) {
  const i = wn(r), [s, a] = ((v, w) => {
    const b = w((v = fr(v, Gr))[nc]);
    let y = wf(v);
    return y = Is(Gr, y), [y, b];
  })(o, t), u = Math.max(s, i);
  if (!a && ue(u, a))
    return Zi(r, s);
  if (!a)
    throw new RangeError(Ir);
  if (!r.sign)
    return 0;
  const [c, l, f] = vr(n, e, a), d = xo(f), m = wr(f), h = Po(f), g = m(l, c, r);
  Yn(a) || (st(c), st(g));
  const p = h(l, c, g, s);
  return ue(s, a) ? Zi(p, s) : ((v, w, b, y, T, I, R) => {
    const F = an(v), [E, x] = To(y, oi(b, v), b, F, T, I, R), _ = Io(w, E, x);
    return v[z[b]] + _ * F;
  })(p, d(g), s, l, c, d, m);
}
function Zi(t, n) {
  return St(V(t), Ot[n], 1);
}
function To(t, n, e, r, o, i, s) {
  const a = z[e], u = {
    ...n,
    [a]: n[a] + r
  }, c = s(t, o, n), l = s(t, o, u);
  return [i(c), i(l)];
}
function Io(t, n, e) {
  const r = St(It(n, e));
  if (!r)
    throw new RangeError(Hn);
  return St(It(n, t)) / r;
}
function Wc(t, n) {
  const [e, r, o] = lr(n, 5, 1);
  return Bt(mr(t.epochNanoseconds, e, r, o, 1));
}
function Hc(t, n, e) {
  let { epochNanoseconds: r, timeZone: o, calendar: i } = n;
  const [s, a, u] = lr(e);
  if (s === 0 && a === 1)
    return n;
  const c = t(o);
  if (s === 6)
    r = ((l, f, d, m) => {
      const h = dt(d, f), [g, p] = l(h), v = d.epochNanoseconds, w = rn(f, g), b = rn(f, p);
      if (Cs(v, w, b))
        throw new RangeError(Hn);
      return Hs(Io(v, w, b), m) ? b : w;
    })(Vs, c, n, u);
  else {
    const l = c.R(r);
    r = Ln(c, Ls($n(r, l), s, a, u), l, 2, 0, 1);
  }
  return wt(r, o, i);
}
function qc(t, n) {
  return yt(Ls(t, ...lr(n)), t.calendar);
}
function Xc(t, n) {
  const [e, r, o] = lr(n, 5);
  var i;
  return Nt((i = o, So(t, pe(e, r), i)[0]));
}
function Gc(t, n) {
  const e = t(n.timeZone), r = dt(n, e), [o, i] = Vs(r), s = St(It(rn(e, o), rn(e, i)), Or, 1);
  if (s <= 0)
    throw new RangeError(Hn);
  return s;
}
function Jc(t, n) {
  const { timeZone: e, calendar: r } = n, o = ((i, s, a) => rn(s, i(dt(a, s))))(Ws, t(e), n);
  return wt(o, e, r);
}
function Ls(t, n, e, r) {
  return Us(t, pe(n, e), r);
}
function Us(t, n, e) {
  const [r, o] = So(t, n, e);
  return st({
    ...Mn(t, o),
    ...r
  });
}
function So(t, n, e) {
  return sr(en(nn(t), n, e));
}
function qe(t) {
  return en(t, Sr, 7);
}
function pe(t, n) {
  return Ot[t] * n;
}
function Vs(t) {
  const n = Ws(t);
  return [n, Mn(n, 1)];
}
function Ws(t) {
  return ef(6, t);
}
function Kc(t, n, e) {
  const r = Math.min(wn(t), 6);
  return Un(gr(V(t, r), n, e), r);
}
function hr(t, n, e, r, o, i, s, a, u, c) {
  if (r === 0 && o === 1)
    return t;
  const l = ue(r, a) ? Yn(a) && r < 6 && e >= 6 ? tu : Qc : nu;
  let [f, d, m] = l(t, n, e, r, o, i, s, a, u, c);
  return m && r !== 7 && (f = ((h, g, p, v, w, b, y, T) => {
    const I = an(h);
    for (let R = v + 1; R <= p; R++) {
      if (R === 7 && p !== 7)
        continue;
      const F = oi(R, h);
      F[z[R]] += I;
      const E = St(It(y(T(w, b, F)), g));
      if (E && Math.sign(E) !== I)
        break;
      h = F;
    }
    return h;
  })(f, d, e, Math.max(6, r), s, a, u, c)), f;
}
function mr(t, n, e, r, o) {
  if (n === 6) {
    const i = ((s) => s[0] + s[1] / k)(t);
    return [en(i, e, r), 0];
  }
  return gr(t, pe(n, e), r, o);
}
function gr(t, n, e, r) {
  let [o, i] = t;
  r && i < 0 && (i += k, o -= 1);
  const [s, a] = Ft(en(i, n, e), k);
  return uo(o + s, a);
}
function en(t, n, e) {
  return Hs(t / n, e) * n;
}
function Hs(t, n) {
  return Ef[n](t);
}
function Qc(t, n, e, r, o, i) {
  const s = an(t), a = V(t), u = mr(a, r, o, i), c = It(a, u), l = Math.sign(u[0] - a[0]) === s, f = Un(u, Math.min(e, 6));
  return [{
    ...t,
    ...f
  }, Fn(n, c), l];
}
function tu(t, n, e, r, o, i, s, a, u, c) {
  const l = an(t) || 1, f = St(V(t, 5)), d = pe(r, o);
  let m = en(f, d, i);
  const [h, g] = To(s, {
    ...t,
    ...ri
  }, 6, l, a, u, c), p = m - St(It(h, g));
  let v = 0;
  p && Math.sign(p) !== l ? n = vn(h, m) : (v += l, m = en(p, d, i), n = vn(g, m));
  const w = yr(m);
  return [{
    ...t,
    ...w,
    days: t.days + v
  }, n, !!v];
}
function nu(t, n, e, r, o, i, s, a, u, c) {
  const l = an(t), f = z[r], d = oi(r, t);
  r === 7 && (t = {
    ...t,
    weeks: t.weeks + Math.trunc(t.days / 7)
  });
  const m = or(t[f], o) * o;
  d[f] = m;
  const [h, g] = To(s, d, r, o * l, a, u, c), p = m + Io(n, h, g) * l * o, v = en(p, o, i), w = Math.sign(v - p) === l;
  return d[f] = v, [d, w ? g : h, w];
}
function ji(t, n, e, r) {
  const [o, i, s, a] = ((c) => {
    const l = yo(c = Ct(c));
    return [c.timeZone, ...l];
  })(r), u = o !== void 0;
  return ((c, l, f, d, m, h) => {
    f = gr(f, m, d, 1);
    const g = l.R(f);
    return Oo($n(f, g), h) + (c ? ve(qe(g)) : "Z");
  })(u, n(u ? t(o) : In), e.epochNanoseconds, i, s, a);
}
function $i(t, n, e) {
  const [r, o, i, s, a, u] = ((c) => {
    c = Ct(c);
    const l = ai(c), f = $s(c), d = Mf(c), m = Ie(c, 4), h = Te(c, 4);
    return [l, bf(c), d, m, ...js(h, f)];
  })(e);
  return ((c, l, f, d, m, h, g, p, v, w) => {
    d = gr(d, v, p, 1);
    const b = c(f).R(d);
    return Oo($n(d, b), w) + ve(qe(b), g) + ((y, T) => T !== 1 ? "[" + (T === 2 ? "!" : "") + y + "]" : "")(f, h) + Ro(l, m);
  })(t, n.calendar, n.timeZone, n.epochNanoseconds, r, o, i, s, a, u);
}
function Bi(t, n) {
  const [e, r, o, i] = ((c) => (c = Ct(c), [ai(c), ...yo(c)]))(n);
  return s = t.calendar, a = e, u = i, Oo(Us(t, o, r), u) + Ro(s, a);
  var s, a, u;
}
function Ai(t, n) {
  return e = t.calendar, r = t, o = wo(n), Xe(r) + Ro(e, o);
  var e, r, o;
}
function Li(t, n) {
  return qs(t.calendar, Xs, t, wo(n));
}
function Ui(t, n) {
  return qs(t.calendar, eu, t, wo(n));
}
function Vi(t, n) {
  const [e, r, o] = Zs(n);
  return i = o, Gs(So(t, r, e)[0], i);
  var i;
}
function Pr(t, n) {
  const [e, r, o] = Zs(n, 3);
  return r > 1 && En(t = {
    ...t,
    ...Kc(t, r, e)
  }), ((i, s) => {
    const { sign: a } = i, u = a === -1 ? tt(i) : i, { hours: c, minutes: l } = u, [f, d] = fo(V(u, 3), Tt, tn);
    ta(f);
    const m = Co(d, s), h = s >= 0 || !a || m;
    return (a < 0 ? "-" : "") + "P" + Wi({
      Y: pn(u.years),
      M: pn(u.months),
      W: pn(u.weeks),
      D: pn(u.days)
    }) + (c || l || f || h ? "T" + Wi({
      H: pn(c),
      M: pn(l),
      S: pn(f, h) + m
    }) : "");
  })(t, o);
}
function qs(t, n, e, r) {
  const o = r > 1 || r === 0 && t !== C;
  return r === 1 ? t === C ? n(e) : Xe(e) : o ? Xe(e) + Js(t, r === 2) : n(e);
}
function Wi(t) {
  const n = [];
  for (const e in t) {
    const r = t[e];
    r && n.push(r, e);
  }
  return n.join("");
}
function Oo(t, n) {
  return Xe(t) + "T" + Gs(t, n);
}
function Xe(t) {
  return Xs(t) + "-" + gt(t.isoDay);
}
function Xs(t) {
  const { isoYear: n } = t;
  return (n < 0 || n > 9999 ? Ks(n) + Ue(6, Math.abs(n)) : Ue(4, n)) + "-" + gt(t.isoMonth);
}
function eu(t) {
  return gt(t.isoMonth) + "-" + gt(t.isoDay);
}
function Gs(t, n) {
  const e = [gt(t.isoHour), gt(t.isoMinute)];
  return n !== -1 && e.push(gt(t.isoSecond) + ((r, o, i, s) => Co(r * Lt + o * Ee + i, s))(t.isoMillisecond, t.isoMicrosecond, t.isoNanosecond, n)), e.join(":");
}
function ve(t, n = 0) {
  if (n === 1)
    return "";
  const [e, r] = Ft(Math.abs(t), Or), [o, i] = Ft(r, Sr), [s, a] = Ft(i, Tt);
  return Ks(t) + gt(e) + ":" + gt(o) + (s || a ? ":" + gt(s) + Co(a) : "");
}
function Ro(t, n) {
  return n !== 1 && (n > 1 || n === 0 && t !== C) ? Js(t, n === 2) : "";
}
function Js(t, n) {
  return "[" + (n ? "!" : "") + "u-ca=" + t + "]";
}
function Co(t, n) {
  let e = Ue(9, t);
  return e = n === void 0 ? e.replace(If, "") : e.slice(0, n), e ? "." + e : "";
}
function Ks(t) {
  return t < 0 ? "-" : "+";
}
function pn(t, n) {
  return t || n ? t.toLocaleString("fullwide", {
    useGrouping: 0
  }) : "";
}
function ru(t, n) {
  const { epochNanoseconds: e } = t, r = (n.R ? n : n(t.timeZone)).R(e), o = $n(e, r);
  return {
    calendar: t.calendar,
    ...o,
    offsetNanoseconds: r
  };
}
function Ln(t, n, e, r = 0, o = 0, i, s) {
  if (e !== void 0 && r === 1 && (r === 1 || s))
    return mo(n, e);
  const a = t.I(n);
  if (e !== void 0 && r !== 3) {
    const u = ((c, l, f, d) => {
      const m = U(l);
      d && (f = qe(f));
      for (const h of c) {
        let g = St(It(h, m));
        if (d && (g = qe(g)), g === f)
          return h;
      }
    })(a, n, e, i);
    if (u !== void 0)
      return u;
    if (r === 0)
      throw new RangeError(_l);
  }
  return s ? U(n) : we(t, n, o, a);
}
function we(t, n, e = 0, r = t.I(n)) {
  if (r.length === 1)
    return r[0];
  if (e === 1)
    throw new RangeError(Zl);
  if (r.length)
    return r[e === 3 ? 1 : 0];
  const o = U(n), i = ((a, u) => {
    const c = a.R(vn(u, -864e11));
    return ((l) => {
      if (l > k)
        throw new RangeError(Yl);
      return l;
    })(a.R(vn(u, k)) - c);
  })(t, o), s = i * (e === 2 ? -1 : 1);
  return (r = t.I($n(o, s)))[e === 2 ? 0 : r.length - 1];
}
function rn(t, n) {
  const e = t.I(n);
  if (e.length)
    return e[0];
  const r = vn(U(n), -864e11);
  return t.O(r, 1);
}
function Hi(t, n, e) {
  return Bt(Rt(Fn(n.epochNanoseconds, ((r) => {
    if (na(r))
      throw new RangeError(Bl);
    return V(r, 5);
  })(t ? tt(e) : e))));
}
function qi(t, n, e, r, o, i = /* @__PURE__ */ Object.create(null)) {
  const s = n(r.timeZone), a = t(r.calendar);
  return {
    ...r,
    ...No(s, a, r, e ? tt(o) : o, i)
  };
}
function Xi(t, n, e, r, o = /* @__PURE__ */ Object.create(null)) {
  const { calendar: i } = e;
  return yt(zo(t(i), e, n ? tt(r) : r, o), i);
}
function Gi(t, n, e, r, o) {
  const { calendar: i } = e;
  return At(pr(t(i), e, n ? tt(r) : r, o), i);
}
function Ji(t, n, e, r, o) {
  const i = e.calendar, s = t(i);
  let a = mt(ce(s, e));
  n && (r = ko(r)), r.sign < 0 && (a = s.P(a, {
    ...W,
    months: 1
  }), a = Mn(a, -1));
  const u = s.P(a, r, o);
  return ae(ce(s, u), i);
}
function Ki(t, n, e) {
  return Nt(Qs(n, t ? tt(e) : e)[0]);
}
function No(t, n, e, r, o) {
  const i = V(r, 5);
  let s = e.epochNanoseconds;
  if (na(r)) {
    const a = dt(e, t);
    s = Fn(we(t, {
      ...pr(n, a, {
        ...r,
        ...ri
      }, o),
      ...vt(bt, a)
    }), i);
  } else
    s = Fn(s, i), N(o);
  return {
    epochNanoseconds: Rt(s)
  };
}
function zo(t, n, e, r) {
  const [o, i] = Qs(n, e);
  return st({
    ...pr(t, n, {
      ...e,
      ...ri,
      days: e.days + i
    }, r),
    ...o
  });
}
function pr(t, n, e, r) {
  if (e.years || e.months || e.weeks)
    return t.P(n, e, r);
  N(r);
  const o = e.days + V(e, 5)[0];
  return o ? mt(Mn(n, o)) : n;
}
function ce(t, n, e = 1) {
  return Mn(n, e - t.day(n));
}
function Qs(t, n) {
  const [e, r] = V(n, 5), [o, i] = sr(nn(t) + r);
  return [o, e + i];
}
function Mn(t, n) {
  return n ? {
    ...t,
    ...ar(K(t) + n * it)
  } : t;
}
function vr(t, n, e) {
  const r = t(e.calendar);
  return Yn(e) ? [e, r, n(e.timeZone)] : [{
    ...e,
    ...at
  }, r];
}
function xo(t) {
  return t ? As : U;
}
function wr(t) {
  return t ? O(No, t) : zo;
}
function Po(t) {
  return t ? O(Ou, t) : Ru;
}
function Yn(t) {
  return t && t.epochNanoseconds;
}
function ue(t, n) {
  return t <= 6 - (Yn(n) ? 1 : 0);
}
function Qi(t, n, e, r, o, i, s) {
  const a = t(Ct(s).relativeTo), u = Math.max(wn(o), wn(i));
  if (ue(u, a))
    return B(En(((g, p, v, w) => {
      const b = Fn(V(g), V(p), w ? -1 : 1);
      if (!Number.isFinite(b[0]))
        throw new RangeError(dn);
      return {
        ...W,
        ...Un(b, v)
      };
    })(o, i, u, r)));
  if (!a)
    throw new RangeError(Ir);
  r && (i = tt(i));
  const [c, l, f] = vr(n, e, a), d = wr(f), m = Po(f), h = d(l, c, o);
  return B(m(l, c, d(l, h, i), u));
}
function ou(t, n, e, r, o) {
  const i = wn(r), [s, a, u, c, l] = ((I, R, F) => {
    I = fr(I, Ke);
    let E = rc(I);
    const x = F(I[nc]);
    let _ = bo(I);
    const et = Ie(I, 7);
    let A = Te(I);
    if (E === void 0 && A === void 0)
      throw new RangeError(Al);
    if (A == null && (A = 0), E == null && (E = Math.max(A, R)), Bs(E, A), _ = Mo(_, A, 1), _ > 1 && A > 5 && E !== A)
      throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
    return [E, A, _, et, x];
  })(o, i, t), f = Math.max(i, s);
  if (!l && f <= 6)
    return B(En(((I, R, F, E, x) => {
      const _ = mr(V(I), F, E, x);
      return {
        ...W,
        ...Un(_, R)
      };
    })(r, s, a, u, c)));
  if (!Yn(l) && !r.sign)
    return r;
  if (!l)
    throw new RangeError(Ir);
  const [d, m, h] = vr(n, e, l), g = xo(h), p = wr(h), v = Po(h), w = p(m, d, r);
  Yn(l) || (st(d), st(w));
  let b = v(m, d, w, s);
  const y = r.sign, T = an(b);
  if (y && T && y !== T)
    throw new RangeError(Hn);
  return b = hr(b, g(w), s, a, u, c, m, d, g, p), B(b);
}
function iu(t) {
  return t.sign === -1 ? ko(t) : t;
}
function ko(t) {
  return B(tt(t));
}
function tt(t) {
  const n = {};
  for (const e of z)
    n[e] = -1 * t[e] || 0;
  return n;
}
function su(t) {
  return !t.sign;
}
function an(t, n = z) {
  let e = 0;
  for (const r of n) {
    const o = Math.sign(t[r]);
    if (o) {
      if (e && e !== o)
        throw new RangeError($l);
      e = o;
    }
  }
  return e;
}
function En(t) {
  for (const n of Ql)
    Zt(n, t[n], -4294967295, Sf, 1);
  return ta(St(V(t), Tt)), t;
}
function ta(t) {
  if (!Number.isSafeInteger(t))
    throw new RangeError(jl);
}
function V(t, n = 6) {
  return Ds(t, n, z);
}
function Un(t, n = 6) {
  const [e, r] = t, o = ir(r, n, z);
  if (o[z[n]] += e * (k / Ot[n]), !Number.isFinite(o[z[n]]))
    throw new RangeError(dn);
  return o;
}
function yr(t, n = 5) {
  return ir(t, n, z);
}
function na(t) {
  return !!an(t, Ja);
}
function wn(t) {
  let n = 9;
  for (; n > 0 && !t[z[n]]; n--)
    ;
  return n;
}
function au(t, n) {
  return [t, n];
}
function ts(t) {
  const n = Math.floor(t / Be) * Be;
  return [n, n + Be];
}
function cu(t) {
  const n = cn(t = je(t));
  if (!n)
    throw new RangeError(ot(t));
  let e;
  if (n.j)
    e = 0;
  else {
    if (!n.offset)
      throw new RangeError(ot(t));
    e = Dn(n.offset);
  }
  return n.timeZone && jo(n.timeZone, 1), Bt(mo(cr(n), e));
}
function uu(t) {
  const n = cn(q(t));
  if (!n)
    throw new RangeError(ot(t));
  if (n.timeZone)
    return ea(n, n.offset ? Dn(n.offset) : void 0);
  if (n.j)
    throw new RangeError(ot(t));
  return oa(n);
}
function lu(t, n) {
  const e = cn(q(t));
  if (!e || !e.timeZone)
    throw new RangeError(ot(t));
  const { offset: r } = e, o = r ? Dn(r) : void 0, [, i, s] = ur(n);
  return ea(e, o, i, s);
}
function Dn(t) {
  const n = jo(t);
  if (n === void 0)
    throw new RangeError(ot(t));
  return n;
}
function fu(t) {
  const n = cn(q(t));
  if (!n || n.j)
    throw new RangeError(ot(t));
  return yt(ra(n));
}
function Fo(t, n, e) {
  let r = cn(q(t));
  if (!r || r.j)
    throw new RangeError(ot(t));
  return n ? r.calendar === C && (r = r.isoYear === -271821 && r.isoMonth === 4 ? {
    ...r,
    isoDay: 20,
    ...at
  } : {
    ...r,
    isoDay: 1,
    ...at
  }) : e && r.calendar === C && (r = {
    ...r,
    isoYear: _t
  }), At(r.C ? ra(r) : oa(r));
}
function du(t, n) {
  const e = _o(q(n));
  if (e)
    return Yo(e), ae(ho(bn(e)));
  const r = Fo(n, 1);
  return ae(ce(t(r.calendar), r));
}
function Yo(t) {
  if (t.calendar !== C)
    throw new RangeError(Yt(t.calendar));
}
function hu(t, n) {
  const e = Zo(q(n));
  if (e)
    return Yo(e), He(bn(e));
  const r = Fo(n, 0, 1), { calendar: o } = r, i = t(o), [s, a, u] = i.v(r), [c, l] = i.q(s, a), [f, d] = i.G(c, l, u);
  return He(mt(i.V(f, d, u)), o);
}
function mu(t) {
  let n, e = ((r) => {
    const o = Pf.exec(r);
    return o ? (br(o[10]), aa(o)) : void 0;
  })(q(t));
  if (!e) {
    if (e = cn(t), !e)
      throw new RangeError(ot(t));
    if (!e.C)
      throw new RangeError(ot(t));
    if (e.j)
      throw new RangeError(Yt("Z"));
    Yo(e);
  }
  if ((n = _o(t)) && _i(n))
    throw new RangeError(ot(t));
  if ((n = Zo(t)) && _i(n))
    throw new RangeError(ot(t));
  return Nt(Bn(e, 1));
}
function gu(t) {
  const n = ((e) => {
    const r = Yf.exec(e);
    return r ? ((o) => {
      function i(l, f, d) {
        let m = 0, h = 0;
        if (d && ([m, u] = Ft(u, Ot[d])), l !== void 0) {
          if (a)
            throw new RangeError(Yt(l));
          h = ((g) => {
            const p = parseInt(g);
            if (!Number.isFinite(p))
              throw new RangeError(Yt(g));
            return p;
          })(l), s = 1, f && (u = $o(f) * (Ot[d] / Tt), a = 1);
        }
        return m + h;
      }
      let s = 0, a = 0, u = 0, c = {
        ...Zn(z, [i(o[2]), i(o[3]), i(o[4]), i(o[5]), i(o[6], o[7], 5), i(o[8], o[9], 4), i(o[10], o[11], 3)]),
        ...ir(u, 2, z)
      };
      if (!s)
        throw new RangeError(ka(z));
      return Bo(o[1]) < 0 && (c = tt(c)), c;
    })(r) : void 0;
  })(q(t));
  if (!n)
    throw new RangeError(ot(t));
  return B(En(n));
}
function pu(t) {
  const n = cn(t) || _o(t) || Zo(t);
  return n ? n.calendar : t;
}
function vu(t) {
  const n = cn(t);
  return n && (n.timeZone || n.j && In || n.offset) || t;
}
function ea(t, n, e = 0, r = 0) {
  const o = Ao(t.timeZone), i = S(o);
  let s;
  return cr(t), s = t.C ? Ln(i, t, n, e, r, !i.$, t.j) : rn(i, t), wt(s, o, Tr(t.calendar));
}
function ra(t) {
  return ia(st(cr(t)));
}
function oa(t) {
  return ia(mt(bn(t)));
}
function ia(t) {
  return {
    ...t,
    calendar: Tr(t.calendar)
  };
}
function cn(t) {
  const n = xf.exec(t);
  return n ? ((e) => {
    const r = e[10], o = (r || "").toUpperCase() === "Z";
    return {
      isoYear: sa(e),
      isoMonth: parseInt(e[4]),
      isoDay: parseInt(e[5]),
      ...aa(e.slice(5)),
      ...br(e[16]),
      C: !!e[6],
      j: o,
      offset: o ? void 0 : r
    };
  })(n) : void 0;
}
function _o(t) {
  const n = Nf.exec(t);
  return n ? ((e) => ({
    isoYear: sa(e),
    isoMonth: parseInt(e[4]),
    isoDay: 1,
    ...br(e[5])
  }))(n) : void 0;
}
function Zo(t) {
  const n = zf.exec(t);
  return n ? ((e) => ({
    isoYear: _t,
    isoMonth: parseInt(e[1]),
    isoDay: parseInt(e[2]),
    ...br(e[3])
  }))(n) : void 0;
}
function jo(t, n) {
  const e = kf.exec(t);
  return e ? ((r, o) => {
    const i = r[4] || r[5];
    if (o && i)
      throw new RangeError(Yt(i));
    return ((s) => {
      if (Math.abs(s) >= k)
        throw new RangeError(Fl);
      return s;
    })((Pn(r[2]) * Or + Pn(r[3]) * Sr + Pn(r[4]) * Tt + $o(r[5] || "")) * Bo(r[1]));
  })(e, n) : void 0;
}
function sa(t) {
  const n = Bo(t[1]), e = parseInt(t[2] || t[3]);
  if (n < 0 && !e)
    throw new RangeError(Yt(-0));
  return n * e;
}
function aa(t) {
  const n = Pn(t[3]);
  return {
    ...sr($o(t[4] || ""))[0],
    isoHour: Pn(t[1]),
    isoMinute: Pn(t[2]),
    isoSecond: n === 60 ? 59 : n
  };
}
function br(t) {
  let n, e;
  const r = [];
  if (t.replace(Ff, (o, i, s) => {
    const a = !!i, [u, c] = s.split("=").reverse();
    if (c) {
      if (c === "u-ca")
        r.push(u), n || (n = a);
      else if (a || /[A-Z]/.test(c))
        throw new RangeError(Yt(o));
    } else {
      if (e)
        throw new RangeError(Yt(o));
      e = u;
    }
    return "";
  }), r.length > 1 && n)
    throw new RangeError(Yt(t));
  return {
    timeZone: e,
    calendar: r[0] || C
  };
}
function $o(t) {
  return parseInt(t.padEnd(9, "0"));
}
function Vn(t) {
  return new RegExp(`^${t}$`, "i");
}
function Bo(t) {
  return t && t !== "+" ? -1 : 1;
}
function Pn(t) {
  return t === void 0 ? 0 : parseInt(t);
}
function wu(t) {
  return Ao(q(t));
}
function Ao(t) {
  const n = Lo(t);
  return typeof n == "number" ? ve(n) : n ? ((e) => {
    if (jf.test(e))
      throw new RangeError(ja(e));
    if (Zf.test(e))
      throw new RangeError(kl);
    return e.toLowerCase().split("/").map((r, o) => (r.length <= 3 || /\d/.test(r)) && !/etc|yap/.test(r) ? r.toUpperCase() : r.replace(/baja|dumont|[a-z]+/g, (i, s) => i.length <= 2 && !o || i === "in" || i === "chat" ? i.toUpperCase() : i.length > 2 || !s ? ki(i).replace(/island|noronha|murdo|rivadavia|urville/, ki) : i)).join("/");
  })(t) : In;
}
function ns(t) {
  const n = Lo(t);
  return typeof n == "number" ? n : n ? n.resolvedOptions().timeZone : In;
}
function Lo(t) {
  const n = jo(t = t.toUpperCase(), 1);
  return n !== void 0 ? n : t !== In ? _f(t) : void 0;
}
function ca(t, n) {
  return lt(t.epochNanoseconds, n.epochNanoseconds);
}
function ua(t, n) {
  return lt(t.epochNanoseconds, n.epochNanoseconds);
}
function yu(t, n, e, r, o, i) {
  const s = t(Ct(i).relativeTo), a = Math.max(wn(r), wn(o));
  if (Ms(z, r, o))
    return 0;
  if (ue(a, s))
    return lt(V(r), V(o));
  if (!s)
    throw new RangeError(Ir);
  const [u, c, l] = vr(n, e, s), f = xo(l), d = wr(l);
  return lt(f(d(c, u, r)), f(d(c, u, o)));
}
function la(t, n) {
  return Wn(t, n) || Uo(t, n);
}
function Wn(t, n) {
  return Jt(K(t), K(n));
}
function Uo(t, n) {
  return Jt(nn(t), nn(n));
}
function bu(t, n) {
  return !ca(t, n);
}
function Mu(t, n) {
  return !ua(t, n) && !!fa(t.timeZone, n.timeZone) && t.calendar === n.calendar;
}
function Eu(t, n) {
  return !la(t, n) && t.calendar === n.calendar;
}
function Du(t, n) {
  return !Wn(t, n) && t.calendar === n.calendar;
}
function Tu(t, n) {
  return !Wn(t, n) && t.calendar === n.calendar;
}
function Iu(t, n) {
  return !Wn(t, n) && t.calendar === n.calendar;
}
function Su(t, n) {
  return !Uo(t, n);
}
function fa(t, n) {
  if (t === n)
    return 1;
  try {
    return ns(t) === ns(n);
  } catch {
  }
}
function es(t, n, e, r) {
  const o = An(t, r, 3, 5), i = Mr(n.epochNanoseconds, e.epochNanoseconds, ...o);
  return B(t ? tt(i) : i);
}
function rs(t, n, e, r, o, i) {
  const s = Dr(r.calendar, o.calendar), [a, u, c, l] = An(e, i, 5), f = r.epochNanoseconds, d = o.epochNanoseconds, m = lt(d, f);
  let h;
  if (m)
    if (a < 6)
      h = Mr(f, d, a, u, c, l);
    else {
      const g = n(((v, w) => {
        if (!fa(v, w))
          throw new RangeError($a);
        return v;
      })(r.timeZone, o.timeZone)), p = t(s);
      h = ha(p, g, r, o, m, a, i), h = hr(h, d, a, u, c, l, p, r, As, O(No, g));
    }
  else
    h = W;
  return B(e ? tt(h) : h);
}
function os(t, n, e, r, o) {
  const i = Dr(e.calendar, r.calendar), [s, a, u, c] = An(n, o, 6), l = U(e), f = U(r), d = lt(f, l);
  let m;
  if (d)
    if (s <= 6)
      m = Mr(l, f, s, a, u, c);
    else {
      const h = t(i);
      m = ma(h, e, r, d, s, o), m = hr(m, f, s, a, u, c, h, e, U, zo);
    }
  else
    m = W;
  return B(n ? tt(m) : m);
}
function is(t, n, e, r, o) {
  const i = Dr(e.calendar, r.calendar);
  return da(n, () => t(i), e, r, ...An(n, o, 6, 9, 6));
}
function ss(t, n, e, r, o) {
  const i = Dr(e.calendar, r.calendar), s = An(n, o, 9, 9, 8), a = t(i), u = ce(a, e), c = ce(a, r);
  return u.isoYear === c.isoYear && u.isoMonth === c.isoMonth && u.isoDay === c.isoDay ? B(W) : da(n, () => a, mt(u), mt(c), ...s, 8);
}
function da(t, n, e, r, o, i, s, a, u = 6) {
  const c = U(e), l = U(r);
  if (c === void 0 || l === void 0)
    throw new RangeError(dn);
  let f;
  if (lt(l, c))
    if (o === 6)
      f = Mr(c, l, o, i, s, a);
    else {
      const d = n();
      f = d.N(e, r, o), i === u && s === 1 || (f = hr(f, l, o, i, s, a, d, e, U, pr));
    }
  else
    f = W;
  return B(t ? tt(f) : f);
}
function as(t, n, e, r) {
  const [o, i, s, a] = An(t, r, 5, 5), u = en(Vo(n, e), pe(i, s), a), c = {
    ...W,
    ...yr(u, o)
  };
  return B(t ? tt(c) : c);
}
function Ou(t, n, e, r, o, i) {
  const s = lt(r.epochNanoseconds, e.epochNanoseconds);
  return s ? o < 6 ? ga(e.epochNanoseconds, r.epochNanoseconds, o) : ha(n, t, e, r, s, o, i) : W;
}
function Ru(t, n, e, r, o) {
  const i = U(n), s = U(e), a = lt(s, i);
  return a ? r <= 6 ? ga(i, s, r) : ma(t, n, e, a, r, o) : W;
}
function ha(t, n, e, r, o, i, s) {
  const [a, u, c] = ((d, m, h, g) => {
    function p() {
      return R = {
        ...Mn(b, T++ * -g),
        ...w
      }, F = we(d, R), lt(y, F) === -g;
    }
    const v = dt(m, d), w = vt(bt, v), b = dt(h, d), y = h.epochNanoseconds;
    let T = 0;
    const I = Vo(v, b);
    let R, F;
    if (Math.sign(I) === -g && T++, p() && (g === -1 || p()))
      throw new RangeError(Hn);
    const E = St(It(F, y));
    return [v, R, E];
  })(n, e, r, o);
  var l, f;
  return {
    ...i === 6 ? (l = a, f = u, {
      ...W,
      days: pa(l, f)
    }) : t.N(a, u, i, s),
    ...yr(c)
  };
}
function ma(t, n, e, r, o, i) {
  const [s, a, u] = ((c, l, f) => {
    let d = l, m = Vo(c, l);
    return Math.sign(m) === -f && (d = Mn(l, -f), m += k * f), [c, d, m];
  })(n, e, r);
  return {
    ...t.N(s, a, o, i),
    ...yr(u)
  };
}
function Mr(t, n, e, r, o, i) {
  return {
    ...W,
    ...Un(mr(It(t, n), r, o, i), e)
  };
}
function ga(t, n, e) {
  return {
    ...W,
    ...Un(It(t, n), e)
  };
}
function pa(t, n) {
  return Er(K(t), K(n));
}
function Er(t, n) {
  return Math.trunc((n - t) / it);
}
function Vo(t, n) {
  return nn(n) - nn(t);
}
function Dr(t, n) {
  if (t !== n)
    throw new RangeError(Za);
  return t;
}
function va(t) {
  return this.m(t)[0];
}
function wa(t) {
  return this.m(t)[1];
}
function Wo(t) {
  const [n] = this.v(t);
  return Er(this.p(n), K(t)) + 1;
}
function Ho(t) {
  const n = $f.exec(t);
  if (!n)
    throw new RangeError(xl(t));
  return [parseInt(n[1]), !!n[2]];
}
function ye(t, n) {
  return "M" + gt(t) + (n ? "L" : "");
}
function Ge(t, n, e) {
  return t + (n || e && t >= e ? 1 : 0);
}
function qo(t, n) {
  return t - (n && t >= n ? 1 : 0);
}
function ya(t, n) {
  return (n + t) * (Math.sign(n) || 1) || 0;
}
function Ur(t) {
  return Xa[Ma(t)];
}
function ba(t) {
  return Xl[Ma(t)];
}
function Ma(t) {
  return yn(t.id || C);
}
function Cu(t) {
  function n(o) {
    return ((i, s) => ({
      ...Ea(i, s),
      o: i.month,
      day: parseInt(i.day)
    }))(go(e, o), r);
  }
  const e = pi(t), r = yn(t);
  return {
    id: t,
    h: Nu(n),
    l: zu(n)
  };
}
function Nu(t) {
  return ut((n) => {
    const e = K(n);
    return t(e);
  }, WeakMap);
}
function zu(t) {
  const n = t(0).year - af;
  return ut((e) => {
    let r, o = jn(e - n), i = 0;
    const s = [], a = [];
    do
      o += 400 * it;
    while ((r = t(o)).year <= e);
    do
      if (o += (1 - r.day) * it, r.year === e && (s.push(o), a.push(r.o)), o -= it, ++i > 100 || o < -864e13)
        throw new RangeError(Hn);
    while ((r = t(o)).year >= e);
    return {
      i: s.reverse(),
      u: Ba(a.reverse())
    };
  });
}
function Ea(t, n) {
  let e, r, o = Da(t);
  if (t.era) {
    const i = Xa[n], s = Ga[n] || {};
    i !== void 0 && (e = n === "islamic" ? "ah" : t.era.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, ""), e === "bc" || e === "b" ? e = "bce" : e === "ad" || e === "a" ? e = "ce" : e === "beforeroc" && (e = "broc"), e = s[e] || e, r = o, o = ya(r, i[e] || 0));
  }
  return {
    era: e,
    eraYear: r,
    year: o
  };
}
function Da(t) {
  return parseInt(t.relatedYear || t.year);
}
function Je(t) {
  const { year: n, o: e, day: r } = this.h(t), { u: o } = this.l(n);
  return [n, o[e] + 1, r];
}
function le(t, n = 1, e = 1) {
  return this.l(t).i[n - 1] + (e - 1) * it;
}
function Ta(t, n) {
  const e = $e.call(this, t);
  return [qo(n, e), e === n];
}
function $e(t) {
  const n = us(this, t), e = us(this, t - 1), r = n.length;
  if (r > e.length) {
    const o = ba(this);
    if (o < 0)
      return -o;
    for (let i = 0; i < r; i++)
      if (n[i] !== e[i])
        return i + 1;
  }
}
function xe(t) {
  return Er(le.call(this, t), le.call(this, t + 1));
}
function cs(t, n) {
  const { i: e } = this.l(t);
  let r = n + 1, o = e;
  return r > e.length && (r = 1, o = this.l(t + 1).i), Er(e[n - 1], o[r - 1]);
}
function Pe(t) {
  return this.l(t).i.length;
}
function Ia(t) {
  const n = this.h(t);
  return [n.era, n.eraYear];
}
function us(t, n) {
  return Object.keys(t.l(n).u);
}
function be(t) {
  return Tr(q(t));
}
function Tr(t) {
  if ((t = t.toLowerCase()) !== C && t !== qn) {
    const n = pi(t).resolvedOptions().calendar;
    if (yn(t) !== yn(n))
      throw new RangeError(_a(t));
    return n;
  }
  return t;
}
function yn(t) {
  return t === "islamicc" && (t = "islamic"), t.split("-")[0];
}
function Sa(t, n) {
  return (e) => e === C ? t : e === qn || e === on ? Object.assign(Object.create(t), {
    id: e
  }) : Object.assign(Object.create(n), Bf(e));
}
function xu(t, n, e, r) {
  const o = un(e, r, Vt, [], Va);
  if (o.timeZone !== void 0) {
    const i = e.F(o), s = Me(o), a = t(o.timeZone);
    return {
      epochNanoseconds: Ln(n(a), {
        ...i,
        ...s
      }, o.offset !== void 0 ? Dn(o.offset) : void 0),
      timeZone: a
    };
  }
  return {
    ...e.F(o),
    ...at
  };
}
function Pu(t, n, e, r, o, i) {
  const s = un(e, o, Vt, La, Va), a = t(s.timeZone), [u, c, l] = ur(i), f = e.F(s, dr(u)), d = Me(s, u);
  return wt(Ln(n(a), {
    ...f,
    ...d
  }, s.offset !== void 0 ? Dn(s.offset) : void 0, c, l), a, r);
}
function ku(t, n, e) {
  const r = un(t, n, Vt, [], Ut), o = N(e);
  return yt(st({
    ...t.F(r, dr(o)),
    ...Me(r, o)
  }));
}
function Fu(t, n, e, r = []) {
  const o = un(t, n, Vt, r);
  return t.F(o, e);
}
function Yu(t, n, e, r) {
  const o = un(t, n, ni, r);
  return t.K(o, e);
}
function _u(t, n, e, r) {
  const o = un(t, e, Vt, De);
  return n && o.month !== void 0 && o.monthCode === void 0 && o.year === void 0 && (o.year = _t), t._(o, r);
}
function Zu(t, n) {
  return Nt(Me(ft(t, qr, [], 1), N(n)));
}
function ju(t) {
  const n = ft(t, ei);
  return B(En({
    ...W,
    ...n
  }));
}
function un(t, n, e, r = [], o = []) {
  return ft(n, [...t.fields(e), ...o].sort(), r);
}
function ft(t, n, e, r = !e) {
  const o = {};
  let i, s = 0;
  for (const a of n) {
    if (a === i)
      throw new RangeError(Tl(a));
    if (a === "constructor" || a === "__proto__")
      throw new RangeError(Dl(a));
    let u = t[a];
    if (u !== void 0)
      s = 1, ls[a] && (u = ls[a](u, a)), o[a] = u;
    else if (e) {
      if (e.includes(a))
        throw new TypeError(Go(a));
      o[a] = qa[a];
    }
    i = a;
  }
  if (r && !s)
    throw new TypeError(ka(n));
  return o;
}
function Me(t, n) {
  return Bn(vi({
    ...qa,
    ...t
  }), n);
}
function $u(t, n, e, r, o) {
  const { calendar: i, timeZone: s } = e, a = t(i), u = n(s), c = [...a.fields(Vt), ...Ua].sort(), l = ((v) => {
    const w = dt(v, S), b = ve(w.offsetNanoseconds), y = Nr(v.calendar), [T, I, R] = y.v(w), [F, E] = y.q(T, I), x = ye(F, E);
    return {
      ...Xf(w),
      year: T,
      monthCode: x,
      day: R,
      offset: b
    };
  })(e), f = ft(r, c), d = a.k(l, f), m = {
    ...l,
    ...f
  }, [h, g, p] = ur(o, 2);
  return wt(Ln(u, {
    ...a.F(d, dr(h)),
    ...Bn(vi(m), h)
  }, Dn(m.offset), g, p), s, i);
}
function Bu(t, n, e, r) {
  const o = t(n.calendar), i = [...o.fields(Vt), ...Ut].sort(), s = {
    ...Ra(a = n),
    hour: a.isoHour,
    minute: a.isoMinute,
    second: a.isoSecond,
    millisecond: a.isoMillisecond,
    microsecond: a.isoMicrosecond,
    nanosecond: a.isoNanosecond
  };
  var a;
  const u = ft(e, i), c = N(r), l = o.k(s, u), f = {
    ...s,
    ...u
  };
  return yt(st({
    ...o.F(l, dr(c)),
    ...Bn(vi(f), c)
  }));
}
function Au(t, n, e, r) {
  const o = t(n.calendar), i = o.fields(Vt).sort(), s = Ra(n), a = ft(e, i), u = o.k(s, a);
  return o.F(u, r);
}
function Lu(t, n, e, r) {
  const o = t(n.calendar), i = o.fields(ni).sort(), s = ((c) => {
    const l = Nr(c.calendar), [f, d] = l.v(c), [m, h] = l.q(f, d);
    return {
      year: f,
      monthCode: ye(m, h)
    };
  })(n), a = ft(e, i), u = o.k(s, a);
  return o.K(u, r);
}
function Uu(t, n, e, r) {
  const o = t(n.calendar), i = o.fields(Vt).sort(), s = ((c) => {
    const l = Nr(c.calendar), [f, d, m] = l.v(c), [h, g] = l.q(f, d);
    return {
      monthCode: ye(h, g),
      day: m
    };
  })(n), a = ft(e, i), u = o.k(s, a);
  return o._(u, r);
}
function Vu(t, n, e) {
  return Nt(((r, o, i) => Me({
    ...vt(qr, r),
    ...ft(o, qr)
  }, N(i)))(t, n, e));
}
function Wu(t, n) {
  return B((e = t, r = n, En({
    ...e,
    ...ft(r, ei)
  })));
  var e, r;
}
function Oa(t, n, e, r, o) {
  n = vt(e = t.fields(e), n), r = ft(r, o = t.fields(o), []);
  let i = t.k(n, r);
  return i = ft(i, [...e, ...o].sort(), []), t.F(i);
}
function kr(t, n) {
  const e = Ur(t), r = Ga[t.id || ""] || {};
  let { era: o, eraYear: i, year: s } = n;
  if (o !== void 0 || i !== void 0) {
    if (o === void 0 || i === void 0)
      throw new TypeError(Rl);
    if (!e)
      throw new RangeError(Ol);
    const a = e[r[o] || o];
    if (a === void 0)
      throw new RangeError(Nl(o));
    const u = ya(i, a);
    if (s !== void 0 && s !== u)
      throw new RangeError(Cl);
    s = u;
  } else if (s === void 0)
    throw new TypeError(zl(e));
  return s;
}
function ke(t, n, e, r) {
  let { month: o, monthCode: i } = n;
  if (i !== void 0) {
    const s = ((a, u, c, l) => {
      const f = a.L(c), [d, m] = Ho(u);
      let h = Ge(d, m, f);
      if (m) {
        const g = ba(a);
        if (g === void 0)
          throw new RangeError(Kn);
        if (g > 0) {
          if (h > g)
            throw new RangeError(Kn);
          if (f === void 0) {
            if (l === 1)
              throw new RangeError(Kn);
            h--;
          }
        } else {
          if (h !== -g)
            throw new RangeError(Kn);
          if (f === void 0 && l === 1)
            throw new RangeError(Kn);
        }
      }
      return h;
    })(t, i, e, r);
    if (o !== void 0 && o !== s)
      throw new RangeError(Pl);
    o = s, r = 1;
  } else if (o === void 0)
    throw new TypeError(Ya);
  return Zt("month", o, 1, t.B(e), r);
}
function Fr(t, n, e, r, o) {
  return rt(n, "day", 1, t.U(r, e), o);
}
function Yr(t, n, e, r) {
  let o = 0;
  const i = [];
  for (const s of e)
    n[s] !== void 0 ? o = 1 : i.push(s);
  if (Object.assign(t, n), o)
    for (const s of r || i)
      delete t[s];
}
function Ra(t) {
  const n = Nr(t.calendar), [e, r, o] = n.v(t), [i, s] = n.q(e, r);
  return {
    year: e,
    monthCode: ye(i, s),
    day: o
  };
}
function Hu(t) {
  return Bt(Rt(lo(ao(t))));
}
function qu(t, n, e, r, o = C) {
  return wt(Rt(lo(ao(e))), n(r), t(o));
}
function Xu(t, n, e, r, o = 0, i = 0, s = 0, a = 0, u = 0, c = 0, l = C) {
  return yt(st(cr(jt(J, Zn(Rr, [n, e, r, o, i, s, a, u, c])))), t(l));
}
function Gu(t, n, e, r, o = C) {
  return At(mt(bn(jt(J, {
    isoYear: n,
    isoMonth: e,
    isoDay: r
  }))), t(o));
}
function Ju(t, n, e, r = C, o = 1) {
  const i = J(n), s = J(e), a = t(r);
  return ae(ho(bn({
    isoYear: i,
    isoMonth: s,
    isoDay: J(o)
  })), a);
}
function Ku(t, n, e, r = C, o = _t) {
  const i = J(n), s = J(e), a = t(r);
  return He(mt(bn({
    isoYear: J(o),
    isoMonth: i,
    isoDay: s
  })), a);
}
function Qu(t = 0, n = 0, e = 0, r = 0, o = 0, i = 0) {
  return Nt(Bn(jt(J, Zn(bt, [t, n, e, r, o, i])), 1));
}
function tl(t = 0, n = 0, e = 0, r = 0, o = 0, i = 0, s = 0, a = 0, u = 0, c = 0) {
  return B(En(jt(co, Zn(z, [t, n, e, r, o, i, s, a, u, c]))));
}
function nl(t, n, e = C) {
  return wt(t.epochNanoseconds, n, e);
}
function el(t) {
  return Bt(t.epochNanoseconds);
}
function Ca(t, n) {
  return yt(dt(n, t));
}
function Na(t, n) {
  return At(dt(n, t));
}
function za(t, n) {
  return Nt(dt(n, t));
}
function rl(t, n, e, r) {
  const o = ((i, s, a, u) => {
    const c = ((l) => ic(Ct(l)))(u);
    return we(i(s), a, c);
  })(t, e, n, r);
  return wt(Rt(o), e, n.calendar);
}
function ol(t, n, e, r, o) {
  const i = t(o.timeZone), s = o.plainTime, a = s !== void 0 ? n(s) : void 0, u = e(i);
  let c;
  return c = a ? we(u, {
    ...r,
    ...a
  }) : rn(u, {
    ...r,
    ...at
  }), wt(c, i, r.calendar);
}
function il(t, n = at) {
  return yt(st({
    ...t,
    ...n
  }));
}
function sl(t, n, e) {
  return ((r, o) => {
    const i = un(r, o, Wa);
    return r.K(i, void 0);
  })(t(n.calendar), e);
}
function al(t, n, e) {
  return ((r, o) => {
    const i = un(r, o, Ha);
    return r._(i);
  })(t(n.calendar), e);
}
function cl(t, n, e, r) {
  return ((o, i, s) => Oa(o, i, Wa, ge(s), De))(t(n.calendar), e, r);
}
function ul(t, n, e, r) {
  return ((o, i, s) => Oa(o, i, Ha, ge(s), Ko))(t(n.calendar), e, r);
}
function ll(t) {
  return Bt(Rt(Ve(co(t), Lt)));
}
function fl(t) {
  return Bt(Rt(lo(ao(t))));
}
function Tn(t, n, e) {
  const r = new Set(e);
  return (o, i) => {
    const s = e && Pi(o, e);
    if (!Pi(o = ((a, u) => {
      const c = {};
      for (const l in u)
        a.has(l) || (c[l] = u[l]);
      return c;
    })(r, o), t)) {
      if (i && s)
        throw new TypeError("Invalid formatting options");
      o = {
        ...n,
        ...o
      };
    }
    return e && (o.timeZone = In, ["full", "long"].includes(o.J) && (o.J = "medium")), o;
  };
}
function ln(t, n = xa, e = 0) {
  const [r, , , o] = t;
  return (i, s = md, ...a) => {
    const u = n(o && o(...a), i, s, r, e), c = u.resolvedOptions();
    return [u, ...dl(t, c, a)];
  };
}
function xa(t, n, e, r, o) {
  if (e = r(e, o), t) {
    if (e.timeZone !== void 0)
      throw new TypeError(Vl);
    e.timeZone = t;
  }
  return new Kt(n, e);
}
function dl(t, n, e) {
  const [, r, o] = t;
  return e.map((i) => (i.calendar && ((s, a, u) => {
    if ((u || s !== C) && s !== a)
      throw new RangeError(Za);
  })(i.calendar, n.calendar, o), r(i, n)));
}
function hl(t, n, e) {
  const r = n.timeZone, o = t(r), i = {
    ...dt(n, o),
    ...e || at
  };
  let s;
  return s = e ? Ln(o, i, i.offsetNanoseconds, 2) : rn(o, i), wt(s, r, n.calendar);
}
function ml(t, n = at) {
  return yt(st({
    ...t,
    ...n
  }));
}
function Xo(t, n) {
  return {
    ...t,
    calendar: n
  };
}
function gl(t, n) {
  return {
    ...t,
    timeZone: n
  };
}
function _r(t) {
  const n = Vr();
  return $n(n, t.R(n));
}
function Vr() {
  return Ve(Date.now(), Lt);
}
function Jn() {
  return fs || (fs = new Kt().resolvedOptions().timeZone);
}
const pl = (t, n) => `Non-integer ${t}: ${n}`, vl = (t, n) => `Non-positive ${t}: ${n}`, wl = (t, n) => `Non-finite ${t}: ${n}`, yl = (t) => `Cannot convert bigint to ${t}`, bl = (t) => `Invalid bigint: ${t}`, Ml = "Cannot convert Symbol to string", El = "Invalid object", Pa = (t, n, e, r, o) => o ? Pa(t, o[n], o[e], o[r]) : fn(t, n) + `; must be between ${e}-${r}`, fn = (t, n) => `Invalid ${t}: ${n}`, Go = (t) => `Missing ${t}`, Dl = (t) => `Invalid field ${t}`, Tl = (t) => `Duplicate field ${t}`, ka = (t) => "No valid fields: " + t.join(), Il = "Invalid bag", Fa = (t, n, e) => fn(t, n) + "; must be " + Object.keys(e).join(), Sl = "Cannot use valueOf", Wr = "Invalid calling context", Ol = "Forbidden era/eraYear", Rl = "Mismatching era/eraYear", Cl = "Mismatching year/eraYear", Nl = (t) => `Invalid era: ${t}`, zl = (t) => "Missing year" + (t ? "/era/eraYear" : ""), xl = (t) => `Invalid monthCode: ${t}`, Pl = "Mismatching month/monthCode", Ya = "Missing month/monthCode", Kn = "Invalid leap month", Hn = "Invalid protocol results", _a = (t) => fn("Calendar", t), Za = "Mismatching Calendars", ja = (t) => fn("TimeZone", t), $a = "Mismatching TimeZones", kl = "Forbidden ICU TimeZone", Fl = "Out-of-bounds offset", Yl = "Out-of-bounds TimeZone gap", _l = "Invalid TimeZone offset", Zl = "Ambiguous offset", dn = "Out-of-bounds date", jl = "Out-of-bounds duration", $l = "Cannot mix duration signs", Ir = "Missing relativeTo", Bl = "Cannot use large units", Al = "Required smallestUnit or largestUnit", Ll = "smallestUnit > largestUnit", ot = (t) => `Cannot parse: ${t}`, Yt = (t) => `Invalid substring: ${t}`, Ul = (t) => `Cannot format ${t}`, Zr = "Mismatching types for formatting", Vl = "Cannot specify TimeZone", Ba = /* @__PURE__ */ O(rr, (t, n) => n), _n = /* @__PURE__ */ O(rr, (t, n, e) => e), gt = /* @__PURE__ */ O(Ue, 2), Hr = {
  nanosecond: 0,
  microsecond: 1,
  millisecond: 2,
  second: 3,
  minute: 4,
  hour: 5,
  day: 6,
  week: 7,
  month: 8,
  year: 9
}, Jo = /* @__PURE__ */ Object.keys(Hr), it = 864e5, Aa = 1e3, Ee = 1e3, Lt = 1e6, Tt = 1e9, Sr = 6e10, Or = 36e11, k = 864e11, Ot = [1, Ee, Lt, Tt, Sr, Or, k], Ut = /* @__PURE__ */ Jo.slice(0, 6), qr = /* @__PURE__ */ me(Ut), Wl = ["offset"], La = ["timeZone"], Ua = /* @__PURE__ */ Ut.concat(Wl), Va = /* @__PURE__ */ Ua.concat(La), Xr = ["era", "eraYear"], Hl = /* @__PURE__ */ Xr.concat(["year"]), Ko = ["year"], Qo = ["monthCode"], ti = /* @__PURE__ */ ["month"].concat(Qo), De = ["day"], ni = /* @__PURE__ */ ti.concat(Ko), Wa = /* @__PURE__ */ Qo.concat(Ko), Vt = /* @__PURE__ */ De.concat(ni), ql = /* @__PURE__ */ De.concat(ti), Ha = /* @__PURE__ */ De.concat(Qo), qa = /* @__PURE__ */ _n(Ut, 0), C = "iso8601", qn = "gregory", on = "japanese", Xa = {
  [qn]: {
    "gregory-inverse": -1,
    gregory: 0
  },
  [on]: {
    "japanese-inverse": -1,
    japanese: 0,
    meiji: 1867,
    taisho: 1911,
    showa: 1925,
    heisei: 1988,
    reiwa: 2018
  },
  ethiopic: {
    ethioaa: 0,
    ethiopic: 5500
  },
  coptic: {
    "coptic-inverse": -1,
    coptic: 0
  },
  roc: {
    "roc-inverse": -1,
    roc: 0
  },
  buddhist: {
    be: 0
  },
  islamic: {
    ah: 0
  },
  indian: {
    saka: 0
  },
  persian: {
    ap: 0
  }
}, Ga = {
  [qn]: {
    bce: "gregory-inverse",
    ce: "gregory"
  },
  [on]: {
    bce: "japanese-inverse",
    ce: "japanese"
  },
  ethiopic: {
    era0: "ethioaa",
    era1: "ethiopic"
  },
  coptic: {
    era0: "coptic-inverse",
    era1: "coptic"
  },
  roc: {
    broc: "roc-inverse",
    minguo: "roc"
  }
}, Xl = {
  chinese: 13,
  dangi: 13,
  hebrew: -6
}, q = /* @__PURE__ */ O(io, "string"), Gl = /* @__PURE__ */ O(io, "boolean"), Jl = /* @__PURE__ */ O(io, "number"), z = /* @__PURE__ */ Jo.map((t) => t + "s"), ei = /* @__PURE__ */ me(z), Kl = /* @__PURE__ */ z.slice(0, 6), Ja = /* @__PURE__ */ z.slice(6), Ql = /* @__PURE__ */ Ja.slice(1), tf = /* @__PURE__ */ Ba(z), W = /* @__PURE__ */ _n(z, 0), ri = /* @__PURE__ */ _n(Kl, 0), oi = /* @__PURE__ */ O(Es, z), bt = ["isoNanosecond", "isoMicrosecond", "isoMillisecond", "isoSecond", "isoMinute", "isoHour"], ii = ["isoDay", "isoMonth", "isoYear"], Rr = /* @__PURE__ */ bt.concat(ii), si = /* @__PURE__ */ me(ii), Ka = /* @__PURE__ */ me(bt), nf = /* @__PURE__ */ me(Rr), at = /* @__PURE__ */ _n(Ka, 0), ef = /* @__PURE__ */ O(Es, Rr), Qa = 1e8, rf = Qa * it, of = [Qa, 0], sf = [-1e8, 0], fe = 275760, de = -271821, Kt = Intl.DateTimeFormat, tc = "en-GB", af = 1970, _t = 1972, Wt = 12, cf = /* @__PURE__ */ jn(1868, 9, 8), uf = /* @__PURE__ */ ut(Ac, WeakMap), Ke = "smallestUnit", Gr = "unit", re = "roundingIncrement", jr = "fractionalSecondDigits", nc = "relativeTo", $r = "direction", ec = {
  constrain: 0,
  reject: 1
}, lf = /* @__PURE__ */ Object.keys(ec), ff = {
  compatible: 0,
  reject: 1,
  earlier: 2,
  later: 3
}, df = {
  reject: 0,
  use: 1,
  prefer: 2,
  ignore: 3
}, hf = {
  auto: 0,
  never: 1,
  critical: 2,
  always: 3
}, mf = {
  auto: 0,
  never: 1,
  critical: 2
}, gf = {
  auto: 0,
  never: 1
}, pf = {
  floor: 0,
  halfFloor: 1,
  ceil: 2,
  halfCeil: 3,
  trunc: 4,
  halfTrunc: 5,
  expand: 6,
  halfExpand: 7,
  halfEven: 8
}, vf = {
  previous: -1,
  next: 1
}, Te = /* @__PURE__ */ O(Eo, Ke), rc = /* @__PURE__ */ O(Eo, "largestUnit"), wf = /* @__PURE__ */ O(Eo, Gr), oc = /* @__PURE__ */ O(sn, "overflow", ec), ic = /* @__PURE__ */ O(sn, "disambiguation", ff), yf = /* @__PURE__ */ O(sn, "offset", df), ai = /* @__PURE__ */ O(sn, "calendarName", hf), bf = /* @__PURE__ */ O(sn, "timeZoneName", mf), Mf = /* @__PURE__ */ O(sn, "offset", gf), Ie = /* @__PURE__ */ O(sn, "roundingMode", pf), ci = "PlainYearMonth", ui = "PlainMonthDay", Se = "PlainDate", Xn = "PlainDateTime", li = "PlainTime", hn = "ZonedDateTime", fi = "Instant", di = "Duration", Ef = [Math.floor, (t) => ze(t) ? Math.floor(t) : Math.round(t), Math.ceil, (t) => ze(t) ? Math.ceil(t) : Math.round(t), Math.trunc, (t) => ze(t) ? Math.trunc(t) || 0 : Math.round(t), (t) => t < 0 ? Math.floor(t) : Math.ceil(t), (t) => Math.sign(t) * Math.round(Math.abs(t)) || 0, (t) => ze(t) ? (t = Math.trunc(t) || 0) + t % 2 : Math.round(t)], In = "UTC", Be = 5184e3, Df = /* @__PURE__ */ We(1847), Tf = /* @__PURE__ */ We(/* @__PURE__ */ (/* @__PURE__ */ new Date()).getUTCFullYear() + 10), If = /0+$/, dt = /* @__PURE__ */ ut(ru, WeakMap), Sf = 2 ** 32 - 1, S = /* @__PURE__ */ ut((t) => {
  const n = Lo(t);
  return typeof n == "object" ? new Rf(n) : new Of(n || 0);
});
class Of {
  constructor(n) {
    this.$ = n;
  }
  R() {
    return this.$;
  }
  I(n) {
    return ((e) => {
      const r = U({
        ...e,
        ...at
      });
      if (!r || Math.abs(r[0]) > 1e8)
        throw new RangeError(dn);
    })(n), [mo(n, this.$)];
  }
  O() {
  }
}
class Rf {
  constructor(n) {
    this.nn = ((e) => {
      function r(c) {
        const l = se(c, a, u), [f, d] = ts(l), m = i(f), h = i(d);
        return m === h ? m : o(s(f, d), m, h, c);
      }
      function o(c, l, f, d) {
        let m, h;
        for (; (d === void 0 || (m = d < c[0] ? l : d >= c[1] ? f : void 0) === void 0) && (h = c[1] - c[0]); ) {
          const g = c[0] + Math.floor(h / 2);
          e(g) === f ? c[1] = g : c[0] = g + 1;
        }
        return m;
      }
      const i = ut(e), s = ut(au);
      let a = Df, u = Tf;
      return {
        tn(c) {
          const l = r(c - 86400), f = r(c + 86400), d = c - l, m = c - f;
          if (l === f)
            return [d];
          const h = r(d);
          return h === r(m) ? [c - h] : l > f ? [d, m] : [];
        },
        rn: r,
        O(c, l) {
          const f = se(c, a, u);
          let [d, m] = ts(f);
          const h = Be * l, g = l < 0 ? () => m > a || (a = f, 0) : () => d < u || (u = f, 0);
          for (; g(); ) {
            const p = i(d), v = i(m);
            if (p !== v) {
              const w = s(d, m);
              o(w, p, v);
              const b = w[0];
              if ((Jt(b, c) || 1) === l)
                return b;
            }
            d += h, m += h;
          }
        }
      };
    })(/* @__PURE__ */ ((e) => (r) => {
      const o = go(e, r * Aa);
      return We(Da(o), parseInt(o.month), parseInt(o.day), parseInt(o.hour), parseInt(o.minute), parseInt(o.second)) - r;
    })(n));
  }
  R(n) {
    return this.nn.rn(((e) => Yi(e)[0])(n)) * Tt;
  }
  I(n) {
    const [e, r] = [We((o = n).isoYear, o.isoMonth, o.isoDay, o.isoHour, o.isoMinute, o.isoSecond), o.isoMillisecond * Lt + o.isoMicrosecond * Ee + o.isoNanosecond];
    var o;
    return this.nn.tn(e).map((i) => Rt(vn(Ve(i, Tt), r)));
  }
  O(n, e) {
    const [r, o] = Yi(n), i = this.nn.O(r + (e > 0 || o ? 1 : 0), e);
    if (i !== void 0)
      return Ve(i, Tt);
  }
}
const hi = "([+-])", Ae = "(?:[.,](\\d{1,9}))?", sc = `(?:(?:${hi}(\\d{6}))|(\\d{4}))-?(\\d{2})`, mi = "(\\d{2})(?::?(\\d{2})(?::?(\\d{2})" + Ae + ")?)?", gi = hi + mi, Cf = sc + "-?(\\d{2})(?:[T ]" + mi + "(Z|" + gi + ")?)?", ac = "\\[(!?)([^\\]]*)\\]", Cr = `((?:${ac}){0,9})`, Nf = /* @__PURE__ */ Vn(sc + Cr), zf = /* @__PURE__ */ Vn("(?:--)?(\\d{2})-?(\\d{2})" + Cr), xf = /* @__PURE__ */ Vn(Cf + Cr), Pf = /* @__PURE__ */ Vn("T?" + mi + "(?:" + gi + ")?" + Cr), kf = /* @__PURE__ */ Vn(gi), Ff = /* @__PURE__ */ new RegExp(ac, "g"), Yf = /* @__PURE__ */ Vn(`${hi}?P(\\d+Y)?(\\d+M)?(\\d+W)?(\\d+D)?(?:T(?:(\\d+)${Ae}H)?(?:(\\d+)${Ae}M)?(?:(\\d+)${Ae}S)?)?`), _f = /* @__PURE__ */ ut((t) => new Kt(tc, {
  timeZone: t,
  era: "short",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric"
})), Zf = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/, jf = /[^\w\/:+-]+/, $f = /^M(\d{2})(L?)$/, Bf = /* @__PURE__ */ ut(Cu), pi = /* @__PURE__ */ ut((t) => new Kt(tc, {
  calendar: t,
  timeZone: In,
  era: "short",
  year: "numeric",
  month: "short",
  day: "numeric"
})), cc = {
  P(t, n, e) {
    const r = N(e);
    let o, { years: i, months: s, weeks: a, days: u } = n;
    if (u += V(n, 5)[0], i || s)
      o = ((c, l, f, d, m) => {
        let [h, g, p] = c.v(l);
        if (f) {
          const [v, w] = c.q(h, g);
          h += f, g = Ge(v, w, c.L(h)), g = Zt("month", g, 1, c.B(h), m);
        }
        return d && ([h, g] = c.un(h, g, d)), p = Zt("day", p, 1, c.U(h, g), m), c.p(h, g, p);
      })(this, t, i, s, r);
    else {
      if (!a && !u)
        return t;
      o = K(t);
    }
    if (o === void 0)
      throw new RangeError(dn);
    return o += (7 * a + u) * it, mt(ar(o));
  },
  N(t, n, e) {
    if (e <= 7) {
      let u = 0, c = pa({
        ...t,
        ...at
      }, {
        ...n,
        ...at
      });
      return e === 7 && ([u, c] = tn(c, 7)), {
        ...W,
        weeks: u,
        days: c
      };
    }
    const r = this.v(t), o = this.v(n);
    let [i, s, a] = ((u, c, l, f, d, m, h) => {
      let g = d - c, p = m - l, v = h - f;
      if (g || p) {
        const w = Math.sign(g || p);
        let b = u.U(d, m), y = 0;
        if (Math.sign(v) === -w) {
          const T = b;
          [d, m] = u.un(d, m, -w), g = d - c, p = m - l, b = u.U(d, m), y = w < 0 ? -T : b;
        }
        if (v = h - Math.min(f, b) + y, g) {
          const [T, I] = u.q(c, l), [R, F] = u.q(d, m);
          if (p = R - T || Number(F) - Number(I), Math.sign(p) === -w) {
            const E = w < 0 && -u.B(d);
            g = (d -= w) - c, p = m - Ge(T, I, u.L(d)) + (E || u.B(d));
          }
        }
      }
      return [g, p, v];
    })(this, ...r, ...o);
    return e === 8 && (s += this.cn(i, r[0]), i = 0), {
      ...W,
      years: i,
      months: s,
      days: a
    };
  },
  F(t, n) {
    const e = N(n), r = kr(this, t), o = ke(this, t, r, e), i = Fr(this, t, o, r, e);
    return At(mt(this.V(r, o, i)), this.id || C);
  },
  K(t, n) {
    const e = N(n), r = kr(this, t), o = ke(this, t, r, e);
    return ae(ho(this.V(r, o, 1)), this.id || C);
  },
  _(t, n) {
    const e = N(n);
    let r, o, i, s = t.eraYear !== void 0 || t.year !== void 0 ? kr(this, t) : void 0;
    const a = !this.id;
    if (s === void 0 && a && (s = _t), s !== void 0) {
      const f = ke(this, t, s, e);
      r = Fr(this, t, f, s, e);
      const d = this.L(s);
      o = qo(f, d), i = f === d;
    } else {
      if (t.monthCode === void 0)
        throw new TypeError(Ya);
      if ([o, i] = Ho(t.monthCode), this.id && this.id !== qn && this.id !== on)
        if (this.id && yn(this.id) === "coptic" && e === 0) {
          const f = i || o !== 13 ? 30 : 6;
          r = t.day, r = se(r, 1, f);
        } else if (this.id && yn(this.id) === "chinese" && e === 0) {
          const f = !i || o !== 1 && o !== 9 && o !== 10 && o !== 11 && o !== 12 ? 30 : 29;
          r = t.day, r = se(r, 1, f);
        } else
          r = t.day;
      else
        r = Fr(this, t, ke(this, t, _t, e), _t, e);
    }
    const u = this.G(o, i, r);
    if (!u)
      throw new RangeError("Cannot guess year");
    const [c, l] = u;
    return He(mt(this.V(c, l, r)), this.id || C);
  },
  fields(t) {
    return Ur(this) && t.includes("year") ? [...t, ...Xr] : t;
  },
  k(t, n) {
    const e = Object.assign(/* @__PURE__ */ Object.create(null), t);
    return Yr(e, n, ti), Ur(this) && (Yr(e, n, Hl), this.id === on && Yr(e, n, ql, Xr)), e;
  },
  inLeapYear(t) {
    const [n] = this.v(t);
    return this.sn(n);
  },
  monthsInYear(t) {
    const [n] = this.v(t);
    return this.B(n);
  },
  daysInMonth(t) {
    const [n, e] = this.v(t);
    return this.U(n, e);
  },
  daysInYear(t) {
    const [n] = this.v(t);
    return this.fn(n);
  },
  dayOfYear: Wo,
  era(t) {
    return this.hn(t)[0];
  },
  eraYear(t) {
    return this.hn(t)[1];
  },
  monthCode(t) {
    const [n, e] = this.v(t), [r, o] = this.q(n, e);
    return ye(r, o);
  },
  dayOfWeek: Fs,
  daysInWeek() {
    return 7;
  }
}, Af = {
  v: po,
  hn: Ys,
  q: zs
}, Lf = {
  dayOfYear: Wo,
  v: po,
  p: jn
}, Uf = /* @__PURE__ */ Object.assign({}, Lf, {
  weekOfYear: va,
  yearOfWeek: wa,
  m(t) {
    function n(m) {
      return (7 - m < r ? 7 : 0) - m;
    }
    function e(m) {
      const h = ks(d + m), g = m || 1, p = n(ee(u + h * g, 7));
      return l = (h + (p - c) * g) / 7;
    }
    const r = this.id ? 1 : 4, o = Fs(t), i = this.dayOfYear(t), s = ee(o - 1, 7), a = i - 1, u = ee(s - a, 7), c = n(u);
    let l, f = Math.floor((a - c) / 7) + 1, d = t.isoYear;
    return f ? f > e(0) && (f = 1, d++) : (f = e(-1), d--), [f, d, l];
  }
}), Vf = /* @__PURE__ */ Object.assign({}, cc, Uf, {
  v: po,
  hn: Ys,
  q: zs,
  G(t, n) {
    if (!n)
      return [_t, t];
  },
  sn: vo,
  L() {
  },
  B: xs,
  cn: (t) => t * Wt,
  U: Ps,
  fn: ks,
  V: (t, n, e) => ({
    isoYear: t,
    isoMonth: n,
    isoDay: e
  }),
  p: jn,
  un: (t, n, e) => (t += or(e, Wt), (n += ro(e, Wt)) < 1 ? (t--, n += Wt) : n > Wt && (t++, n -= Wt), [t, n]),
  year(t) {
    return t.isoYear;
  },
  month(t) {
    return t.isoMonth;
  },
  day: (t) => t.isoDay
}), Wf = {
  v: Je,
  hn: Ia,
  q: Ta
}, Hf = {
  dayOfYear: Wo,
  v: Je,
  p: le,
  weekOfYear: va,
  yearOfWeek: wa,
  m() {
    return [];
  }
}, qf = /* @__PURE__ */ Object.assign({}, cc, Hf, {
  v: Je,
  hn: Ia,
  q: Ta,
  G(t, n, e) {
    const r = this.id && yn(this.id) === "chinese" ? ((c, l, f) => {
      if (l)
        switch (c) {
          case 1:
            return 1651;
          case 2:
            return f < 30 ? 1947 : 1765;
          case 3:
            return f < 30 ? 1966 : 1955;
          case 4:
            return f < 30 ? 1963 : 1944;
          case 5:
            return f < 30 ? 1971 : 1952;
          case 6:
            return f < 30 ? 1960 : 1941;
          case 7:
            return f < 30 ? 1968 : 1938;
          case 8:
            return f < 30 ? 1957 : 1718;
          case 9:
            return 1832;
          case 10:
            return 1870;
          case 11:
            return 1814;
          case 12:
            return 1890;
        }
      return 1972;
    })(t, n, e) : _t;
    let [o, i, s] = Je.call(this, {
      isoYear: r,
      isoMonth: Wt,
      isoDay: 31
    });
    const a = $e.call(this, o), u = i === a;
    (Jt(t, qo(i, a)) || Jt(Number(n), Number(u)) || Jt(e, s)) === 1 && o--;
    for (let c = 0; c < 100; c++) {
      const l = o - c, f = $e.call(this, l), d = Ge(t, n, f);
      if (n === (d === f) && e <= cs.call(this, l, d))
        return [l, d];
    }
  },
  sn(t) {
    const n = xe.call(this, t);
    return n > xe.call(this, t - 1) && n > xe.call(this, t + 1);
  },
  L: $e,
  B: Pe,
  cn(t, n) {
    const e = n + t, r = Math.sign(t), o = r < 0 ? -1 : 0;
    let i = 0;
    for (let s = n; s !== e; s += r)
      i += Pe.call(this, s + o);
    return i;
  },
  U: cs,
  fn: xe,
  V(t, n, e) {
    return ar(le.call(this, t, n, e));
  },
  p: le,
  un(t, n, e) {
    if (e) {
      if (n += e, !Number.isSafeInteger(n))
        throw new RangeError(dn);
      if (e < 0)
        for (; n < 1; )
          n += Pe.call(this, --t);
      else {
        let r;
        for (; n > (r = Pe.call(this, t)); )
          n -= r, t++;
      }
    }
    return [t, n];
  },
  year(t) {
    return this.h(t).year;
  },
  month(t) {
    const { year: n, o: e } = this.h(t), { u: r } = this.l(n);
    return r[e] + 1;
  },
  day(t) {
    return this.h(t).day;
  }
}), Nr = /* @__PURE__ */ Sa(Af, Wf), M = /* @__PURE__ */ Sa(Vf, qf), ls = {
  era: je,
  eraYear: J,
  year: J,
  month: Fi,
  monthCode(t) {
    const n = je(t);
    return Ho(n), n;
  },
  day: Fi,
  .../* @__PURE__ */ _n(Ut, J),
  .../* @__PURE__ */ _n(z, co),
  offset(t) {
    const n = je(t);
    return Dn(n), n;
  }
}, vi = /* @__PURE__ */ O(bs, Ut, bt), Xf = /* @__PURE__ */ O(bs, bt, Ut), Qt = "numeric", Oe = ["timeZoneName"], uc = {
  month: Qt,
  day: Qt
}, wi = {
  year: Qt,
  month: Qt
}, yi = /* @__PURE__ */ Object.assign({}, wi, {
  day: Qt
}), bi = {
  hour: Qt,
  minute: Qt,
  second: Qt
}, Mi = /* @__PURE__ */ Object.assign({}, yi, bi), Gf = /* @__PURE__ */ Object.assign({}, Mi, {
  timeZoneName: "short"
}), Jf = /* @__PURE__ */ Object.keys(wi), Kf = /* @__PURE__ */ Object.keys(uc), Qf = /* @__PURE__ */ Object.keys(yi), td = /* @__PURE__ */ Object.keys(bi), Ei = ["dateStyle"], nd = /* @__PURE__ */ Jf.concat(Ei), ed = /* @__PURE__ */ Kf.concat(Ei), Di = /* @__PURE__ */ Qf.concat(Ei, ["weekday"]), Re = /* @__PURE__ */ td.concat(["dayPeriod", "timeStyle", "fractionalSecondDigits"]), Ti = /* @__PURE__ */ Di.concat(Re), rd = /* @__PURE__ */ Oe.concat(Re), od = /* @__PURE__ */ Oe.concat(Di), id = /* @__PURE__ */ Oe.concat(["day", "weekday"], Re), sd = /* @__PURE__ */ Oe.concat(["year", "weekday"], Re), ad = /* @__PURE__ */ Tn(Ti, Mi), cd = /* @__PURE__ */ Tn(Ti, Gf), ud = /* @__PURE__ */ Tn(Ti, Mi, Oe), ld = /* @__PURE__ */ Tn(Di, yi, rd), fd = /* @__PURE__ */ Tn(Re, bi, od), dd = /* @__PURE__ */ Tn(nd, wi, id), hd = /* @__PURE__ */ Tn(ed, uc, sd), md = {}, lc = new Kt(void 0, {
  calendar: C
}).resolvedOptions().calendar === C, fc = [ad, Do], gd = [cd, Do, 0, (t, n) => {
  const e = t.timeZone;
  if (n && n.timeZone !== e)
    throw new RangeError($a);
  return e;
}], dc = [ud, K], hc = [ld, K], mc = [fd, (t) => nn(t) / Lt], gc = [dd, K, lc], pc = [hd, K, lc];
let fs;
function mn(t, n, e, r, o) {
  function i(...u) {
    if (!(this instanceof i))
      throw new TypeError(Wr);
    ms(this, n(...u));
  }
  function s(u, c) {
    return Object.defineProperties(function(...l) {
      return u.call(this, a(this), ...l);
    }, ie(c));
  }
  function a(u) {
    const c = nt(u);
    if (!c || c.branding !== t)
      throw new TypeError(Wr);
    return c;
  }
  return Object.defineProperties(i.prototype, {
    ...jc(jt(s, e)),
    ...kn(jt(s, r)),
    ...eo("Temporal." + t)
  }), Object.defineProperties(i, {
    ...kn(o),
    ...ie(t)
  }), [i, (u) => {
    const c = Object.create(i.prototype);
    return ms(c, u), c;
  }, a];
}
function Gn(t) {
  if (nt(t) || t.calendar !== void 0 || t.timeZone !== void 0)
    throw new TypeError(Il);
  return t;
}
function Ce(t) {
  return vc(t) || C;
}
function vc(t) {
  const { calendar: n } = t;
  if (n !== void 0)
    return zr(n);
}
function zr(t) {
  if (Q(t)) {
    const { calendar: n } = nt(t) || {};
    if (!n)
      throw new TypeError(_a(t));
    return n;
  }
  return ((n) => Tr(pu(q(n))))(t);
}
function Ii(t) {
  const n = {};
  for (const e in t)
    n[e] = (r) => {
      const { calendar: o } = r;
      return M(o)[e](r);
    };
  return n;
}
function gn() {
  throw new TypeError(Sl);
}
function ct(t) {
  if (Q(t)) {
    const { timeZone: n } = nt(t) || {};
    if (!n)
      throw new TypeError(ja(t));
    return n;
  }
  return ((n) => Ao(vu(q(n))))(t);
}
function $(t) {
  if (Q(t)) {
    const n = nt(t);
    return n && n.branding === di ? n : ju(t);
  }
  return gu(t);
}
function Qn(t) {
  if (t !== void 0) {
    if (Q(t)) {
      const n = nt(t) || {};
      switch (n.branding) {
        case hn:
        case Se:
          return n;
        case Xn:
          return At(n);
      }
      const e = Ce(t);
      return {
        ...xu(ct, S, M(e), t),
        calendar: e
      };
    }
    return uu(t);
  }
}
function Ht(t, n) {
  if (Q(t)) {
    const r = nt(t) || {};
    switch (r.branding) {
      case li:
        return N(n), r;
      case Xn:
        return N(n), Nt(r);
      case hn:
        return N(n), za(S, r);
    }
    return Zu(t, n);
  }
  const e = mu(t);
  return N(n), e;
}
function Si(t) {
  return t === void 0 ? void 0 : Ht(t);
}
function On(t, n) {
  if (Q(t)) {
    const r = nt(t) || {};
    switch (r.branding) {
      case Xn:
        return N(n), r;
      case Se:
        return N(n), yt({
          ...r,
          ...at
        });
      case hn:
        return N(n), Ca(S, r);
    }
    return ku(M(Ce(t)), t, n);
  }
  const e = fu(t);
  return N(n), e;
}
function ds(t, n) {
  if (Q(t)) {
    const r = nt(t);
    if (r && r.branding === ui)
      return N(n), r;
    const o = vc(t);
    return _u(M(o || C), !o, t, n);
  }
  const e = hu(M, t);
  return N(n), e;
}
function Rn(t, n) {
  if (Q(t)) {
    const r = nt(t);
    return r && r.branding === ci ? (N(n), r) : Yu(M(Ce(t)), t, n);
  }
  const e = du(M, t);
  return N(n), e;
}
function Cn(t, n) {
  if (Q(t)) {
    const r = nt(t) || {};
    switch (r.branding) {
      case Se:
        return N(n), r;
      case Xn:
        return N(n), At(r);
      case hn:
        return N(n), Na(S, r);
    }
    return Fu(M(Ce(t)), t, n);
  }
  const e = Fo(t);
  return N(n), e;
}
function Nn(t, n) {
  if (Q(t)) {
    const e = nt(t);
    if (e && e.branding === hn)
      return ur(n), e;
    const r = Ce(t);
    return Pu(ct, S, M(r), r, t, n);
  }
  return lu(t, n);
}
function hs(t) {
  return jt((n) => (e) => n(Jr(e)), t);
}
function Jr(t) {
  return dt(t, S);
}
function zn(t) {
  if (Q(t)) {
    const n = nt(t);
    if (n)
      switch (n.branding) {
        case fi:
          return n;
        case hn:
          return Bt(n.epochNanoseconds);
      }
  }
  return cu(t);
}
function pd() {
  function t(i, s) {
    return new n(i, s);
  }
  function n(i, s = /* @__PURE__ */ Object.create(null)) {
    tr.set(this, ((a, u) => {
      const c = new Kt(a, u), l = c.resolvedOptions(), f = l.locale, d = vt(Object.keys(u), l), m = ut(yd), h = (g, ...p) => {
        if (g) {
          if (p.length !== 2)
            throw new TypeError(Zr);
          for (const y of p)
            if (y === void 0)
              throw new TypeError(Zr);
        }
        g || p[0] !== void 0 || (p = []);
        const v = p.map((y) => nt(y) || Number(y));
        let w, b = 0;
        for (const y of v) {
          const T = typeof y == "object" ? y.branding : void 0;
          if (b++ && T !== w)
            throw new TypeError(Zr);
          w = T;
        }
        return w ? m(w)(f, d, ...v) : [c, ...v];
      };
      return h.X = c, h;
    })(i, s));
  }
  const e = Kt.prototype, r = Object.getOwnPropertyDescriptors(e), o = Object.getOwnPropertyDescriptors(Kt);
  for (const i in r) {
    const s = r[i], a = i.startsWith("format") && vd(i);
    typeof s.value == "function" ? s.value = i === "constructor" ? t : a || wd(i) : a && (s.get = function() {
      if (!tr.has(this))
        throw new TypeError(Wr);
      return (...u) => a.apply(this, u);
    }, Object.defineProperties(s.get, ie(`get ${i}`)));
  }
  return o.prototype.value = n.prototype = Object.create({}, r), Object.defineProperties(t, o), t;
}
function vd(t) {
  return Object.defineProperties(function(...n) {
    const e = tr.get(this), [r, ...o] = e(t.includes("Range"), ...n);
    return r[t](...o);
  }, ie(t));
}
function wd(t) {
  return Object.defineProperties(function(...n) {
    return tr.get(this).X[t](...n);
  }, ie(t));
}
function yd(t) {
  const n = Id[t];
  if (!n)
    throw new TypeError(Ul(t));
  return ln(n, ut(xa), 1);
}
const Qe = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ Qe.get.bind(Qe), ms = /* @__PURE__ */ Qe.set.bind(Qe), wc = {
  era: $c,
  eraYear: Ts,
  year: oo,
  month: kt,
  daysInMonth: kt,
  daysInYear: kt,
  inLeapYear: Gl,
  monthsInYear: kt
}, Oi = {
  monthCode: q
}, yc = {
  day: kt
}, bd = {
  dayOfWeek: kt,
  dayOfYear: kt,
  weekOfYear: Bc,
  yearOfWeek: Ts,
  daysInWeek: kt
}, Ri = /* @__PURE__ */ Ii(/* @__PURE__ */ Object.assign({}, wc, Oi, yc, bd)), Md = /* @__PURE__ */ Ii({
  ...wc,
  ...Oi
}), Ed = /* @__PURE__ */ Ii({
  ...Oi,
  ...yc
}), Ne = {
  calendarId: (t) => t.calendar
}, Dd = /* @__PURE__ */ rr((t) => (n) => n[t], z.concat("sign")), Ci = /* @__PURE__ */ rr((t, n) => (e) => e[bt[n]], Ut), bc = {
  epochMilliseconds: Do,
  epochNanoseconds: Uc
}, [Td, Y, Oh] = mn(di, tl, {
  ...Dd,
  blank: su
}, {
  with: (t, n) => Y(Wu(t, n)),
  negated: (t) => Y(ko(t)),
  abs: (t) => Y(iu(t)),
  add: (t, n, e) => Y(Qi(Qn, M, S, 0, t, $(n), e)),
  subtract: (t, n, e) => Y(Qi(Qn, M, S, 1, t, $(n), e)),
  round: (t, n) => Y(ou(Qn, M, S, t, n)),
  total: (t, n) => Vc(Qn, M, S, t, n),
  toLocaleString(t, n, e) {
    return Intl.DurationFormat ? new Intl.DurationFormat(n, e).format(this) : Pr(t);
  },
  toString: Pr,
  toJSON: (t) => Pr(t),
  valueOf: gn
}, {
  from: (t) => Y($(t)),
  compare: (t, n, e) => yu(Qn, M, S, $(t), $(n), e)
}), Id = {
  Instant: fc,
  PlainDateTime: dc,
  PlainDate: hc,
  PlainTime: mc,
  PlainYearMonth: gc,
  PlainMonthDay: pc
}, Sd = /* @__PURE__ */ ln(fc), Od = /* @__PURE__ */ ln(gd), Rd = /* @__PURE__ */ ln(dc), Cd = /* @__PURE__ */ ln(hc), Nd = /* @__PURE__ */ ln(mc), zd = /* @__PURE__ */ ln(gc), xd = /* @__PURE__ */ ln(pc), [Pd, Xt] = mn(li, Qu, Ci, {
  with(t, n, e) {
    return Xt(Vu(this, Gn(n), e));
  },
  add: (t, n) => Xt(Ki(0, t, $(n))),
  subtract: (t, n) => Xt(Ki(1, t, $(n))),
  until: (t, n, e) => Y(as(0, t, Ht(n), e)),
  since: (t, n, e) => Y(as(1, t, Ht(n), e)),
  round: (t, n) => Xt(Xc(t, n)),
  equals: (t, n) => Su(t, Ht(n)),
  toLocaleString(t, n, e) {
    const [r, o] = Nd(n, e, t);
    return r.format(o);
  },
  toString: Vi,
  toJSON: (t) => Vi(t),
  valueOf: gn
}, {
  from: (t, n) => Xt(Ht(t, n)),
  compare: (t, n) => Uo(Ht(t), Ht(n))
}), [kd, Mt] = mn(Xn, O(Xu, be), {
  ...Ne,
  ...Ri,
  ...Ci
}, {
  with: (t, n, e) => Mt(Bu(M, t, Gn(n), e)),
  withCalendar: (t, n) => Mt(Xo(t, zr(n))),
  withPlainTime: (t, n) => Mt(ml(t, Si(n))),
  add: (t, n, e) => Mt(Xi(M, 0, t, $(n), e)),
  subtract: (t, n, e) => Mt(Xi(M, 1, t, $(n), e)),
  until: (t, n, e) => Y(os(M, 0, t, On(n), e)),
  since: (t, n, e) => Y(os(M, 1, t, On(n), e)),
  round: (t, n) => Mt(qc(t, n)),
  equals: (t, n) => Eu(t, On(n)),
  toZonedDateTime: (t, n, e) => X(rl(S, t, ct(n), e)),
  toPlainDate: (t) => Dt(At(t)),
  toPlainTime: (t) => Xt(Nt(t)),
  toLocaleString(t, n, e) {
    const [r, o] = Rd(n, e, t);
    return r.format(o);
  },
  toString: Bi,
  toJSON: (t) => Bi(t),
  valueOf: gn
}, {
  from: (t, n) => Mt(On(t, n)),
  compare: (t, n) => la(On(t), On(n))
}), [Fd, Kr, Rh] = mn(ui, O(Ku, be), {
  ...Ne,
  ...Ed
}, {
  with: (t, n, e) => Kr(Uu(M, t, Gn(n), e)),
  equals: (t, n) => Iu(t, ds(n)),
  toPlainDate(t, n) {
    return Dt(ul(M, t, this, n));
  },
  toLocaleString(t, n, e) {
    const [r, o] = xd(n, e, t);
    return r.format(o);
  },
  toString: Ui,
  toJSON: (t) => Ui(t),
  valueOf: gn
}, {
  from: (t, n) => Kr(ds(t, n))
}), [Yd, ne, Ch] = mn(ci, O(Ju, be), {
  ...Ne,
  ...Md
}, {
  with: (t, n, e) => ne(Lu(M, t, Gn(n), e)),
  add: (t, n, e) => ne(Ji(M, 0, t, $(n), e)),
  subtract: (t, n, e) => ne(Ji(M, 1, t, $(n), e)),
  until: (t, n, e) => Y(ss(M, 0, t, Rn(n), e)),
  since: (t, n, e) => Y(ss(M, 1, t, Rn(n), e)),
  equals: (t, n) => Tu(t, Rn(n)),
  toPlainDate(t, n) {
    return Dt(cl(M, t, this, n));
  },
  toLocaleString(t, n, e) {
    const [r, o] = zd(n, e, t);
    return r.format(o);
  },
  toString: Li,
  toJSON: (t) => Li(t),
  valueOf: gn
}, {
  from: (t, n) => ne(Rn(t, n)),
  compare: (t, n) => Wn(Rn(t), Rn(n))
}), [_d, Dt, Nh] = mn(Se, O(Gu, be), {
  ...Ne,
  ...Ri
}, {
  with: (t, n, e) => Dt(Au(M, t, Gn(n), e)),
  withCalendar: (t, n) => Dt(Xo(t, zr(n))),
  add: (t, n, e) => Dt(Gi(M, 0, t, $(n), e)),
  subtract: (t, n, e) => Dt(Gi(M, 1, t, $(n), e)),
  until: (t, n, e) => Y(is(M, 0, t, Cn(n), e)),
  since: (t, n, e) => Y(is(M, 1, t, Cn(n), e)),
  equals: (t, n) => Du(t, Cn(n)),
  toZonedDateTime(t, n) {
    const e = Q(n) ? n : {
      timeZone: n
    };
    return X(ol(ct, Ht, S, t, e));
  },
  toPlainDateTime: (t, n) => Mt(il(t, Si(n))),
  toPlainYearMonth(t) {
    return ne(sl(M, t, this));
  },
  toPlainMonthDay(t) {
    return Kr(al(M, t, this));
  },
  toLocaleString(t, n, e) {
    const [r, o] = Cd(n, e, t);
    return r.format(o);
  },
  toString: Ai,
  toJSON: (t) => Ai(t),
  valueOf: gn
}, {
  from: (t, n) => Dt(Cn(t, n)),
  compare: (t, n) => Wn(Cn(t), Cn(n))
}), [Zd, X] = mn(hn, O(qu, be, wu), {
  ...bc,
  ...Ne,
  ...hs(Ri),
  ...hs(Ci),
  offset: (t) => ve(Jr(t).offsetNanoseconds),
  offsetNanoseconds: (t) => Jr(t).offsetNanoseconds,
  timeZoneId: (t) => t.timeZone,
  hoursInDay: (t) => Gc(S, t)
}, {
  with: (t, n, e) => X($u(M, S, t, Gn(n), e)),
  withCalendar: (t, n) => X(Xo(t, zr(n))),
  withTimeZone: (t, n) => X(gl(t, ct(n))),
  withPlainTime: (t, n) => X(hl(S, t, Si(n))),
  add: (t, n, e) => X(qi(M, S, 0, t, $(n), e)),
  subtract: (t, n, e) => X(qi(M, S, 1, t, $(n), e)),
  until: (t, n, e) => Y(B(rs(M, S, 0, t, Nn(n), e))),
  since: (t, n, e) => Y(B(rs(M, S, 1, t, Nn(n), e))),
  round: (t, n) => X(Hc(S, t, n)),
  startOfDay: (t) => X(Jc(S, t)),
  equals: (t, n) => Mu(t, Nn(n)),
  toInstant: (t) => qt(el(t)),
  toPlainDateTime: (t) => Mt(Ca(S, t)),
  toPlainDate: (t) => Dt(Na(S, t)),
  toPlainTime: (t) => Xt(za(S, t)),
  toLocaleString(t, n, e = {}) {
    const [r, o] = Od(n, e, t);
    return r.format(o);
  },
  toString: (t, n) => $i(S, t, n),
  toJSON: (t) => $i(S, t),
  valueOf: gn,
  getTimeZoneTransition(t, n) {
    const { timeZone: e, epochNanoseconds: r } = t, o = Lc(n), i = S(e).O(r, o);
    return i ? X({
      ...t,
      epochNanoseconds: i
    }) : null;
  }
}, {
  from: (t, n) => X(Nn(t, n)),
  compare: (t, n) => ua(Nn(t), Nn(n))
}), [jd, qt, zh] = mn(fi, Hu, bc, {
  add: (t, n) => qt(Hi(0, t, $(n))),
  subtract: (t, n) => qt(Hi(1, t, $(n))),
  until: (t, n, e) => Y(es(0, t, zn(n), e)),
  since: (t, n, e) => Y(es(1, t, zn(n), e)),
  round: (t, n) => qt(Wc(t, n)),
  equals: (t, n) => bu(t, zn(n)),
  toZonedDateTimeISO: (t, n) => X(nl(t, ct(n))),
  toLocaleString(t, n, e) {
    const [r, o] = Sd(n, e, t);
    return r.format(o);
  },
  toString: (t, n) => ji(ct, S, t, n),
  toJSON: (t) => ji(ct, S, t),
  valueOf: gn
}, {
  from: (t) => qt(zn(t)),
  fromEpochMilliseconds: (t) => qt(ll(t)),
  fromEpochNanoseconds: (t) => qt(fl(t)),
  compare: (t, n) => ca(zn(t), zn(n))
}), $d = /* @__PURE__ */ Object.defineProperties({}, {
  ...eo("Temporal.Now"),
  ...kn({
    timeZoneId: () => Jn(),
    instant: () => qt(Bt(Vr())),
    zonedDateTimeISO: (t = Jn()) => X(wt(Vr(), ct(t), C)),
    plainDateTimeISO: (t = Jn()) => Mt(yt(_r(S(ct(t))), C)),
    plainDateISO: (t = Jn()) => Dt(At(_r(S(ct(t))), C)),
    plainTimeISO: (t = Jn()) => Xt(Nt(_r(S(ct(t)))))
  })
}), P = /* @__PURE__ */ Object.defineProperties({}, {
  ...eo("Temporal"),
  ...kn({
    PlainYearMonth: Yd,
    PlainMonthDay: Fd,
    PlainDate: _d,
    PlainTime: Pd,
    PlainDateTime: kd,
    ZonedDateTime: Zd,
    Instant: jd,
    Duration: Td,
    Now: $d
  })
}), Bd = /* @__PURE__ */ pd(), tr = /* @__PURE__ */ new WeakMap();
Object.create(Intl), kn({
  DateTimeFormat: Bd
});
const Gt = {
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  unit: "days",
  period: "weeks",
  span: 1,
  daySize: 160,
  dayHeadSize: 32,
  rowSize: 48,
  overscan: { x: 0, y: 0 }
};
function Ad(t = {}) {
  const n = L(t.period) || Gt.period, e = Math.max(L(t.span) || Gt.span, 1), r = L(t.unit) || Gt.unit, o = L(t.firstDayOfWeek), i = L(t.timezone) || Gt.timezone, s = P.PlainDate.from(L(t.date) || P.Now.plainDateISO()), a = Ud(s, n, n === "weeks" || r === "weeks" ? o : void 0), u = Ld(a, n, e, r);
  return {
    start: u.at(0),
    end: u.at(-1),
    timezone: i,
    unit: r,
    period: n,
    span: e,
    firstDayOfWeek: o,
    dates: u
  };
}
function Ld(t, n, e, r) {
  const o = [], i = t.add({ [n]: e }), a = t.until(i).total({ unit: r, relativeTo: t });
  for (let u = 0; u < a; u++)
    o.push(t.add({ [r]: u }).toString());
  return o;
}
function Ud(t, n, e) {
  let r = t;
  return n === "years" && (r = t.with({ day: 1, month: 1 })), n === "months" && (r = t.with({ day: 1 })), e === void 0 ? r : r.subtract({ days: (r.dayOfWeek - e + 7) % 7 });
}
function Vd(t = {}) {
  const n = L(t.overscan) ?? Gt.overscan;
  return {
    rowSize: Wd(Z(t.rowSize) ?? Gt.rowSize),
    daySize: L(t.daySize) ?? Gt.daySize,
    dayHeadSize: L(t.dayHeadSize) ?? Gt.dayHeadSize,
    resourcesClass: L(t.resourcesClass),
    timelineClass: L(t.timelineClass),
    overscan: Hd(n)
  };
}
function Wd(t) {
  return typeof t == "number" ? () => t : t;
}
function Hd(t) {
  return typeof t == "number" ? { x: t, y: t } : t;
}
function he(t) {
  try {
    return P.PlainDate.from(t).toString() === t;
  } catch {
    return !1;
  }
}
function Mc(t, n) {
  return he(t) ? t : P.Instant.from(t).toZonedDateTimeISO(n).toPlainDate().toString();
}
function Ni(t) {
  return t === void 0 ? [] : Array.isArray(t) ? t : [t];
}
function gs(t, n, e) {
  return t.has(n) || t.set(n, e), t.get(n);
}
function qd(t = [], n) {
  const e = [], r = /* @__PURE__ */ new Map();
  for (var o = 0; o < t.length; o++) {
    const s = t[o], a = Mc(s.start, n), u = [...new Set(Ni(s.resourceId))];
    for (var i = 0; i < u.length; i++) {
      const c = u[i], l = gs(r, c, /* @__PURE__ */ new Map());
      gs(l, a, []).push(s);
    }
    e.push(s);
  }
  return {
    values: e,
    resourceDateMap: r
  };
}
function Xd(t, n) {
  const e = Object.entries(t), r = Ni(n);
  return Object.fromEntries(e.filter(([o]) => !r.includes(o)));
}
function Ec(t) {
  return t.slice().sort((n, e) => (n.nOrder ?? Number.MAX_SAFE_INTEGER) - (e.nOrder ?? Number.MAX_SAFE_INTEGER));
}
const Gd = ["id", "nOrder", "isGroup", "isCollapsed", "resources"];
function Jd(t = [], n) {
  const e = Ec(t), r = [], o = /* @__PURE__ */ new Map();
  for (var i = 0; i < e.length; i++) {
    const a = e[i], u = a.resources ? Kd(a, n.collapsedResourceGroups) : Qr(a);
    if (o.set(u.id, r.length), r.push(u), u.isGroup && !u.isCollapsed && u.resources.length)
      for (var s = 0; s < u.resources.length; s++) {
        const c = u.resources[s];
        o.set(c.id, r.length), r.push(c);
      }
  }
  return {
    values: r,
    map: o
  };
}
function Qr(t) {
  return {
    id: t.id,
    nOrder: t.nOrder,
    isGroup: !1,
    isEventDroppable: t.isEventDroppable ?? !0,
    data: Xd(t, Gd)
  };
}
function Kd(t, n) {
  const e = Qr(t), r = n.value.has(t.id);
  return {
    ...e,
    isGroup: !0,
    isCollapsed: r,
    resources: Ec(t.resources.map((o) => Qr(o))),
    open: () => n.value.delete(t.id),
    close: () => n.value.add(t.id),
    toggle: () => r ? n.value.delete(t.id) : n.value.add(t.id)
  };
}
function Qd(t = {}) {
  return {
    onReady: Z(t.onReady) ?? (() => {
    }),
    onView: Z(t.onView) ?? (() => {
    }),
    onAddEvent: Z(t.onAddEvent) ?? (() => {
    }),
    onMoveEvent: Z(t.onMoveEvent) ?? (() => {
    }),
    onResizeEvent: Z(t.onResizeEvent) ?? (() => {
    }),
    onBeforeDropEvent: Z(t.onBeforeDropEvent) ?? (() => !0)
  };
}
function th() {
  const t = j(), n = j(), e = j(), r = j(0), o = j(0);
  return {
    calendar: t,
    timeline: n,
    resources: e,
    timelineClientWidth: r,
    timelineScrollbarHeight: o
  };
}
function nh() {
  return Math.random().toString(36).substring(2, 11);
}
const to = 1440, eh = /* @__PURE__ */ new Map([["days", to], ["weeks", to * 7]]);
function rh(t, n, e) {
  const r = nh(), o = "application/x-cullendar-drag-event", i = Lr(), s = Lr(), a = j(!1), u = j(!1), c = j(/* @__PURE__ */ new Set()), l = j(/* @__PURE__ */ new Set()), f = j(/* @__PURE__ */ new Set()), d = D(() => oh(n.value)), m = D(() => d.value.durations), h = D(() => Math.max(d.value.total, 1)), g = D(() => ih(e.value.daySize, t.timelineClientWidth.value, h.value)), p = D(() => h.value * g.value);
  return {
    id: r,
    dataTransferType: o,
    isDragging: a,
    isResizing: u,
    rowVirtualizer: i,
    colVirtualizer: s,
    durations: m,
    scale: g,
    width: p,
    resizeDates: c,
    resizeResources: l,
    collapsedResourceGroups: f
  };
}
function oh(t) {
  const n = /* @__PURE__ */ new Map(), e = eh.get(t.unit);
  let r = 0;
  for (var o = 0; o < t.dates.length; o++) {
    const i = t.dates[o];
    if (e) {
      n.set(i, e), r += e;
      continue;
    }
    const s = P.PlainDate.from(i), a = s.add({ [t.unit]: 1 }), u = s.until(a).total("minutes");
    n.set(i, u), r += u;
  }
  return { durations: n, total: r };
}
function ih(t, n, e) {
  const r = Math.max(t, 1) / to, o = n / e;
  return Math.max(r, o);
}
function sh(t, n, e, r) {
  function o(u, c) {
    const l = n.value.resourceDateMap.get(u) || /* @__PURE__ */ new Map();
    return c ? l.get(c) || [] : Array.from(l.values()).flatMap((f) => f);
  }
  function i(u) {
    const c = e.value.map.get(u);
    return c === void 0 ? void 0 : e.value.values[c];
  }
  function s(u, c) {
    const l = P.PlainDate.from(t.value.start), f = P.PlainDate.from(u), d = l.until(f), m = Math.floor(r.scale.value * d.total({ unit: "minutes", relativeTo: l }));
    r.colVirtualizer.value.scrollToOffset(m, c);
  }
  function a(u, c) {
    const l = e.value.map.get(u);
    l !== void 0 && r.rowVirtualizer.value.scrollToIndex(l, c);
  }
  return {
    getResource: i,
    getEvents: o,
    scrollToDate: s,
    scrollToResource: a
  };
}
function xh(t = {}) {
  const n = th(), e = D(() => Ad(L(t.view))), r = D(() => Vd(L(t.layout))), o = rh(n, e, r), i = D(() => qd(L(t.events), e.value.timezone)), s = D(() => Jd(L(t.resources), o)), a = D(() => Qd(L(t.callbacks))), u = sh(e, i, s, o);
  return oe(e, () => a.value.onView(e.value)), nr({
    elements: n,
    view: e,
    layout: r,
    events: i,
    resources: s,
    callbacks: a,
    utils: u,
    internal: o
  });
}
const Dc = Symbol("api"), Tc = Symbol("row"), Ic = Symbol("column"), Sc = Symbol("column-head");
function xr(t) {
  const n = zc(t);
  if (n === void 0)
    throw new Error("Component must be used within Cullendar");
  return n;
}
function Sn() {
  return xr(Dc);
}
function Oc() {
  return xr(Ic);
}
function Ph() {
  return xr(Sc);
}
function kh() {
  return xr(Tc);
}
function xn(t, n, e) {
  let r = e.initialDeps ?? [], o;
  function i() {
    var s, a, u, c;
    let l;
    e.key && ((s = e.debug) != null && s.call(e)) && (l = Date.now());
    const f = t();
    if (!(f.length !== r.length || f.some((h, g) => r[g] !== h)))
      return o;
    r = f;
    let m;
    if (e.key && ((a = e.debug) != null && a.call(e)) && (m = Date.now()), o = n(...f), e.key && ((u = e.debug) != null && u.call(e))) {
      const h = Math.round((Date.now() - l) * 100) / 100, g = Math.round((Date.now() - m) * 100) / 100, p = g / 16, v = (w, b) => {
        for (w = String(w); w.length < b; )
          w = " " + w;
        return w;
      };
      console.info(
        `%c⏱ ${v(g, 5)} /${v(h, 5)} ms`,
        `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(
          0,
          Math.min(120 - 120 * p, 120)
        )}deg 100% 31%);`,
        e == null ? void 0 : e.key
      );
    }
    return (c = e == null ? void 0 : e.onChange) == null || c.call(e, o), o;
  }
  return i.updateDeps = (s) => {
    r = s;
  }, i;
}
function Br(t, n) {
  if (t === void 0)
    throw new Error("Unexpected undefined");
  return t;
}
const ah = (t, n) => Math.abs(t - n) < 1, ch = (t, n, e) => {
  let r;
  return function(...o) {
    t.clearTimeout(r), r = t.setTimeout(() => n.apply(this, o), e);
  };
}, uh = (t) => t, lh = (t) => {
  const n = Math.max(t.startIndex - t.overscan, 0), e = Math.min(t.endIndex + t.overscan, t.count - 1), r = [];
  for (let o = n; o <= e; o++)
    r.push(o);
  return r;
}, fh = (t, n) => {
  const e = t.scrollElement;
  if (!e)
    return;
  const r = t.targetWindow;
  if (!r)
    return;
  const o = (s) => {
    const { width: a, height: u } = s;
    n({ width: Math.round(a), height: Math.round(u) });
  };
  if (o(e.getBoundingClientRect()), !r.ResizeObserver)
    return () => {
    };
  const i = new r.ResizeObserver((s) => {
    const a = () => {
      const u = s[0];
      if (u != null && u.borderBoxSize) {
        const c = u.borderBoxSize[0];
        if (c) {
          o({ width: c.inlineSize, height: c.blockSize });
          return;
        }
      }
      o(e.getBoundingClientRect());
    };
    t.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(a) : a();
  });
  return i.observe(e, { box: "border-box" }), () => {
    i.unobserve(e);
  };
}, ps = {
  passive: !0
}, vs = typeof window > "u" ? !0 : "onscrollend" in window, dh = (t, n) => {
  const e = t.scrollElement;
  if (!e)
    return;
  const r = t.targetWindow;
  if (!r)
    return;
  let o = 0;
  const i = t.options.useScrollendEvent && vs ? () => {
  } : ch(
    r,
    () => {
      n(o, !1);
    },
    t.options.isScrollingResetDelay
  ), s = (l) => () => {
    const { horizontal: f, isRtl: d } = t.options;
    o = f ? e.scrollLeft * (d && -1 || 1) : e.scrollTop, i(), n(o, l);
  }, a = s(!0), u = s(!1);
  u(), e.addEventListener("scroll", a, ps);
  const c = t.options.useScrollendEvent && vs;
  return c && e.addEventListener("scrollend", u, ps), () => {
    e.removeEventListener("scroll", a), c && e.removeEventListener("scrollend", u);
  };
}, hh = (t, n, e) => {
  if (n != null && n.borderBoxSize) {
    const r = n.borderBoxSize[0];
    if (r)
      return Math.round(
        r[e.options.horizontal ? "inlineSize" : "blockSize"]
      );
  }
  return Math.round(
    t.getBoundingClientRect()[e.options.horizontal ? "width" : "height"]
  );
}, mh = (t, {
  adjustments: n = 0,
  behavior: e
}, r) => {
  var o, i;
  const s = t + n;
  (i = (o = r.scrollElement) == null ? void 0 : o.scrollTo) == null || i.call(o, {
    [r.options.horizontal ? "left" : "top"]: s,
    behavior: e
  });
};
class gh {
  constructor(n) {
    this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollToIndexTimeoutId = null, this.measurementsCache = [], this.itemSizeCache = /* @__PURE__ */ new Map(), this.pendingMeasuredCacheIndexes = [], this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = /* @__PURE__ */ new Map(), this.observer = /* @__PURE__ */ (() => {
      let e = null;
      const r = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver((o) => {
        o.forEach((i) => {
          const s = () => {
            this._measureElement(i.target, i);
          };
          this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(s) : s();
        });
      }));
      return {
        disconnect: () => {
          var o;
          (o = r()) == null || o.disconnect(), e = null;
        },
        observe: (o) => {
          var i;
          return (i = r()) == null ? void 0 : i.observe(o, { box: "border-box" });
        },
        unobserve: (o) => {
          var i;
          return (i = r()) == null ? void 0 : i.unobserve(o);
        }
      };
    })(), this.range = null, this.setOptions = (e) => {
      Object.entries(e).forEach(([r, o]) => {
        typeof o > "u" && delete e[r];
      }), this.options = {
        debug: !1,
        initialOffset: 0,
        overscan: 1,
        paddingStart: 0,
        paddingEnd: 0,
        scrollPaddingStart: 0,
        scrollPaddingEnd: 0,
        horizontal: !1,
        getItemKey: uh,
        rangeExtractor: lh,
        onChange: () => {
        },
        measureElement: hh,
        initialRect: { width: 0, height: 0 },
        scrollMargin: 0,
        gap: 0,
        indexAttribute: "data-index",
        initialMeasurementsCache: [],
        lanes: 1,
        isScrollingResetDelay: 150,
        enabled: !0,
        isRtl: !1,
        useScrollendEvent: !1,
        useAnimationFrameWithResizeObserver: !1,
        ...e
      };
    }, this.notify = (e) => {
      var r, o;
      (o = (r = this.options).onChange) == null || o.call(r, this, e);
    }, this.maybeNotify = xn(
      () => (this.calculateRange(), [
        this.isScrolling,
        this.range ? this.range.startIndex : null,
        this.range ? this.range.endIndex : null
      ]),
      (e) => {
        this.notify(e);
      },
      {
        key: process.env.NODE_ENV !== "production" && "maybeNotify",
        debug: () => this.options.debug,
        initialDeps: [
          this.isScrolling,
          this.range ? this.range.startIndex : null,
          this.range ? this.range.endIndex : null
        ]
      }
    ), this.cleanup = () => {
      this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.scrollElement = null, this.targetWindow = null;
    }, this._didMount = () => () => {
      this.cleanup();
    }, this._willUpdate = () => {
      var e;
      const r = this.options.enabled ? this.options.getScrollElement() : null;
      if (this.scrollElement !== r) {
        if (this.cleanup(), !r) {
          this.maybeNotify();
          return;
        }
        this.scrollElement = r, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((e = this.scrollElement) == null ? void 0 : e.window) ?? null, this.elementsCache.forEach((o) => {
          this.observer.observe(o);
        }), this._scrollToOffset(this.getScrollOffset(), {
          adjustments: void 0,
          behavior: void 0
        }), this.unsubs.push(
          this.options.observeElementRect(this, (o) => {
            this.scrollRect = o, this.maybeNotify();
          })
        ), this.unsubs.push(
          this.options.observeElementOffset(this, (o, i) => {
            this.scrollAdjustments = 0, this.scrollDirection = i ? this.getScrollOffset() < o ? "forward" : "backward" : null, this.scrollOffset = o, this.isScrolling = i, this.maybeNotify();
          })
        );
      }
    }, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, r) => {
      const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
      for (let s = r - 1; s >= 0; s--) {
        const a = e[s];
        if (o.has(a.lane))
          continue;
        const u = i.get(
          a.lane
        );
        if (u == null || a.end > u.end ? i.set(a.lane, a) : a.end < u.end && o.set(a.lane, !0), o.size === this.options.lanes)
          break;
      }
      return i.size === this.options.lanes ? Array.from(i.values()).sort((s, a) => s.end === a.end ? s.index - a.index : s.end - a.end)[0] : void 0;
    }, this.getMeasurementOptions = xn(
      () => [
        this.options.count,
        this.options.paddingStart,
        this.options.scrollMargin,
        this.options.getItemKey,
        this.options.enabled
      ],
      (e, r, o, i, s) => (this.pendingMeasuredCacheIndexes = [], {
        count: e,
        paddingStart: r,
        scrollMargin: o,
        getItemKey: i,
        enabled: s
      }),
      {
        key: !1
      }
    ), this.getMeasurements = xn(
      () => [this.getMeasurementOptions(), this.itemSizeCache],
      ({ count: e, paddingStart: r, scrollMargin: o, getItemKey: i, enabled: s }, a) => {
        if (!s)
          return this.measurementsCache = [], this.itemSizeCache.clear(), [];
        this.measurementsCache.length === 0 && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((l) => {
          this.itemSizeCache.set(l.key, l.size);
        }));
        const u = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
        this.pendingMeasuredCacheIndexes = [];
        const c = this.measurementsCache.slice(0, u);
        for (let l = u; l < e; l++) {
          const f = i(l), d = this.options.lanes === 1 ? c[l - 1] : this.getFurthestMeasurement(c, l), m = d ? d.end + this.options.gap : r + o, h = a.get(f), g = typeof h == "number" ? h : this.options.estimateSize(l), p = m + g, v = d ? d.lane : l % this.options.lanes;
          c[l] = {
            index: l,
            start: m,
            size: g,
            end: p,
            key: f,
            lane: v
          };
        }
        return this.measurementsCache = c, c;
      },
      {
        key: process.env.NODE_ENV !== "production" && "getMeasurements",
        debug: () => this.options.debug
      }
    ), this.calculateRange = xn(
      () => [
        this.getMeasurements(),
        this.getSize(),
        this.getScrollOffset(),
        this.options.lanes
      ],
      (e, r, o, i) => this.range = e.length > 0 && r > 0 ? ph({
        measurements: e,
        outerSize: r,
        scrollOffset: o,
        lanes: i
      }) : null,
      {
        key: process.env.NODE_ENV !== "production" && "calculateRange",
        debug: () => this.options.debug
      }
    ), this.getVirtualIndexes = xn(
      () => {
        let e = null, r = null;
        const o = this.calculateRange();
        return o && (e = o.startIndex, r = o.endIndex), this.maybeNotify.updateDeps([this.isScrolling, e, r]), [
          this.options.rangeExtractor,
          this.options.overscan,
          this.options.count,
          e,
          r
        ];
      },
      (e, r, o, i, s) => i === null || s === null ? [] : e({
        startIndex: i,
        endIndex: s,
        overscan: r,
        count: o
      }),
      {
        key: process.env.NODE_ENV !== "production" && "getVirtualIndexes",
        debug: () => this.options.debug
      }
    ), this.indexFromElement = (e) => {
      const r = this.options.indexAttribute, o = e.getAttribute(r);
      return o ? parseInt(o, 10) : (console.warn(
        `Missing attribute name '${r}={index}' on measured element.`
      ), -1);
    }, this._measureElement = (e, r) => {
      const o = this.indexFromElement(e), i = this.measurementsCache[o];
      if (!i)
        return;
      const s = i.key, a = this.elementsCache.get(s);
      a !== e && (a && this.observer.unobserve(a), this.observer.observe(e), this.elementsCache.set(s, e)), e.isConnected && this.resizeItem(o, this.options.measureElement(e, r, this));
    }, this.resizeItem = (e, r) => {
      const o = this.measurementsCache[e];
      if (!o)
        return;
      const i = this.itemSizeCache.get(o.key) ?? o.size, s = r - i;
      s !== 0 && ((this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(o, s, this) : o.start < this.getScrollOffset() + this.scrollAdjustments) && (process.env.NODE_ENV !== "production" && this.options.debug && console.info("correction", s), this._scrollToOffset(this.getScrollOffset(), {
        adjustments: this.scrollAdjustments += s,
        behavior: void 0
      })), this.pendingMeasuredCacheIndexes.push(o.index), this.itemSizeCache = new Map(this.itemSizeCache.set(o.key, r)), this.notify(!1));
    }, this.measureElement = (e) => {
      if (!e) {
        this.elementsCache.forEach((r, o) => {
          r.isConnected || (this.observer.unobserve(r), this.elementsCache.delete(o));
        });
        return;
      }
      this._measureElement(e, void 0);
    }, this.getVirtualItems = xn(
      () => [this.getVirtualIndexes(), this.getMeasurements()],
      (e, r) => {
        const o = [];
        for (let i = 0, s = e.length; i < s; i++) {
          const a = e[i], u = r[a];
          o.push(u);
        }
        return o;
      },
      {
        key: process.env.NODE_ENV !== "production" && "getVirtualItems",
        debug: () => this.options.debug
      }
    ), this.getVirtualItemForOffset = (e) => {
      const r = this.getMeasurements();
      if (r.length !== 0)
        return Br(
          r[Rc(
            0,
            r.length - 1,
            (o) => Br(r[o]).start,
            e
          )]
        );
    }, this.getOffsetForAlignment = (e, r, o = 0) => {
      const i = this.getSize(), s = this.getScrollOffset();
      r === "auto" && (r = e >= s + i ? "end" : "start"), r === "center" ? e += (o - i) / 2 : r === "end" && (e -= i);
      const a = this.options.horizontal ? "scrollWidth" : "scrollHeight", c = (this.scrollElement ? "document" in this.scrollElement ? this.scrollElement.document.documentElement[a] : this.scrollElement[a] : 0) - i;
      return Math.max(Math.min(c, e), 0);
    }, this.getOffsetForIndex = (e, r = "auto") => {
      e = Math.max(0, Math.min(e, this.options.count - 1));
      const o = this.measurementsCache[e];
      if (!o)
        return;
      const i = this.getSize(), s = this.getScrollOffset();
      if (r === "auto")
        if (o.end >= s + i - this.options.scrollPaddingEnd)
          r = "end";
        else if (o.start <= s + this.options.scrollPaddingStart)
          r = "start";
        else
          return [s, r];
      const a = r === "end" ? o.end + this.options.scrollPaddingEnd : o.start - this.options.scrollPaddingStart;
      return [
        this.getOffsetForAlignment(a, r, o.size),
        r
      ];
    }, this.isDynamicMode = () => this.elementsCache.size > 0, this.cancelScrollToIndex = () => {
      this.scrollToIndexTimeoutId !== null && this.targetWindow && (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), this.scrollToIndexTimeoutId = null);
    }, this.scrollToOffset = (e, { align: r = "start", behavior: o } = {}) => {
      this.cancelScrollToIndex(), o === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      ), this._scrollToOffset(this.getOffsetForAlignment(e, r), {
        adjustments: void 0,
        behavior: o
      });
    }, this.scrollToIndex = (e, { align: r = "auto", behavior: o } = {}) => {
      e = Math.max(0, Math.min(e, this.options.count - 1)), this.cancelScrollToIndex(), o === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      );
      const i = this.getOffsetForIndex(e, r);
      if (!i) return;
      const [s, a] = i;
      this._scrollToOffset(s, { adjustments: void 0, behavior: o }), o !== "smooth" && this.isDynamicMode() && this.targetWindow && (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
        if (this.scrollToIndexTimeoutId = null, this.elementsCache.has(
          this.options.getItemKey(e)
        )) {
          const [c] = Br(
            this.getOffsetForIndex(e, a)
          );
          ah(c, this.getScrollOffset()) || this.scrollToIndex(e, { align: a, behavior: o });
        } else
          this.scrollToIndex(e, { align: a, behavior: o });
      }));
    }, this.scrollBy = (e, { behavior: r } = {}) => {
      this.cancelScrollToIndex(), r === "smooth" && this.isDynamicMode() && console.warn(
        "The `smooth` scroll behavior is not fully supported with dynamic size."
      ), this._scrollToOffset(this.getScrollOffset() + e, {
        adjustments: void 0,
        behavior: r
      });
    }, this.getTotalSize = () => {
      var e;
      const r = this.getMeasurements();
      let o;
      if (r.length === 0)
        o = this.options.paddingStart;
      else if (this.options.lanes === 1)
        o = ((e = r[r.length - 1]) == null ? void 0 : e.end) ?? 0;
      else {
        const i = Array(this.options.lanes).fill(null);
        let s = r.length - 1;
        for (; s >= 0 && i.some((a) => a === null); ) {
          const a = r[s];
          i[a.lane] === null && (i[a.lane] = a.end), s--;
        }
        o = Math.max(...i.filter((a) => a !== null));
      }
      return Math.max(
        o - this.options.scrollMargin + this.options.paddingEnd,
        0
      );
    }, this._scrollToOffset = (e, {
      adjustments: r,
      behavior: o
    }) => {
      this.options.scrollToFn(e, { behavior: o, adjustments: r }, this);
    }, this.measure = () => {
      this.itemSizeCache = /* @__PURE__ */ new Map(), this.notify(!1);
    }, this.setOptions(n);
  }
}
const Rc = (t, n, e, r) => {
  for (; t <= n; ) {
    const o = (t + n) / 2 | 0, i = e(o);
    if (i < r)
      t = o + 1;
    else if (i > r)
      n = o - 1;
    else
      return o;
  }
  return t > 0 ? t - 1 : 0;
};
function ph({
  measurements: t,
  outerSize: n,
  scrollOffset: e,
  lanes: r
}) {
  const o = t.length - 1, i = (u) => t[u].start;
  if (t.length <= r)
    return {
      startIndex: 0,
      endIndex: o
    };
  let s = Rc(
    0,
    o,
    i,
    e
  ), a = s;
  if (r === 1)
    for (; a < o && t[a].end < e + n; )
      a++;
  else if (r > 1) {
    const u = Array(r).fill(0);
    for (; a < o && u.some((l) => l < e + n); ) {
      const l = t[a];
      u[l.lane] = l.end, a++;
    }
    const c = Array(r).fill(e + n);
    for (; s >= 0 && c.some((l) => l >= e); ) {
      const l = t[s];
      c[l.lane] = l.start, s--;
    }
    s = Math.max(0, s - s % r), a = Math.min(o, a + (r - 1 - a % r));
  }
  return { startIndex: s, endIndex: a };
}
function vh(t) {
  const n = new gh(Z(t)), e = Lr(n), r = n._didMount();
  return oe(
    () => Z(t).getScrollElement(),
    (o) => {
      o && n._willUpdate();
    },
    {
      immediate: !0
    }
  ), oe(
    () => Z(t),
    (o) => {
      n.setOptions({
        ...o,
        onChange: (i, s) => {
          var a;
          zi(e), (a = o.onChange) == null || a.call(o, i, s);
        }
      }), n._willUpdate(), zi(e);
    },
    {
      immediate: !0
    }
  ), xc(r), e;
}
function Cc(t) {
  return vh(
    D(() => ({
      observeElementRect: fh,
      observeElementOffset: dh,
      scrollToFn: mh,
      ...Z(t)
    }))
  );
}
function H(t) {
  return `${t}px`;
}
const wh = {
  class: "cullendar-timeline-head",
  style: { position: "sticky", top: "0", "z-index": "1" }
}, yh = /* @__PURE__ */ $t({
  name: "Timeline",
  __name: "index",
  props: {
    rows: {},
    height: {}
  },
  setup(t) {
    const n = t, e = Sn(), { view: r, layout: o, callbacks: i, internal: s } = pt(e), { timeline: a } = pt(e.elements), u = j(!1), c = D(() => ({
      horizontal: !0,
      count: r.value.dates.length,
      overscan: o.value.overscan.x,
      getScrollElement: () => a.value,
      estimateSize: (m) => {
        const h = e.view.dates.at(m);
        return s.value.durations.get(h) * s.value.scale;
      },
      onChange: () => {
        u.value || !a.value || (u.value = !0, Pc(() => i.value.onReady(e)));
      }
    })), l = Cc(c);
    s.value.colVirtualizer = l.value;
    const f = D(() => l.value.getVirtualItems()), d = D(() => ({
      height: H(n.height),
      width: H(s.value.width),
      position: "relative"
    }));
    return oe([() => s.value.scale, () => s.value.durations], () => l.value.measure(), { flush: "post" }), (m, h) => (ht(), Et("div", {
      style: no(d.value)
    }, [
      Fe("div", wh, [
        (ht(!0), Et(te, null, Ye(f.value, (g) => G(m.$slots, "head", _e({
          key: `col-head-${g.index}`,
          ref_for: !0
        }, { col: g }))), 128))
      ]),
      (ht(!0), Et(te, null, Ye(m.rows, (g) => (ht(), Et(te, {
        key: `row-${g.index}`
      }, [
        (ht(!0), Et(te, null, Ye(f.value, (p) => G(m.$slots, "column", _e({
          key: `col-${g.index}-${p.index}`,
          ref_for: !0
        }, { row: g, col: p }))), 128)),
        G(m.$slots, "row", _e({ ref_for: !0 }, { row: g }))
      ], 64))), 128))
    ], 4));
  }
}), bh = ["id", "data-dragging", "data-resizing"], Mh = /* @__PURE__ */ $t({
  name: "Cullendar",
  __name: "index",
  props: {
    cullendar: {}
  },
  setup(t) {
    const n = t;
    er(Dc, n.cullendar);
    const { layout: e, resources: r, internal: o } = pt(n.cullendar), { calendar: i, timeline: s, resources: a, timelineClientWidth: u, timelineScrollbarHeight: c } = pt(n.cullendar.elements);
    let l = 0, f;
    const d = D(() => r.value.values.map((y, T) => e.value.rowSize({ api: n.cullendar, index: T, resource: y }))), m = D(() => ({
      count: r.value.values.length,
      getScrollElement: () => s.value,
      paddingStart: e.value.dayHeadSize,
      overscan: e.value.overscan.y,
      estimateSize: (y) => d.value[y]
    })), h = Cc(m);
    o.value.rowVirtualizer = h.value;
    const g = D(() => h.value.getVirtualItems()), p = D(() => h.value.getTotalSize()), v = D(() => ({
      height: H(p.value),
      position: "relative",
      marginBottom: H(c.value)
    }));
    oe(d, () => h.value.measure()), kc(() => {
      f = new ResizeObserver(b), f.observe(s.value);
    }), Fc(() => f.disconnect());
    function w(y) {
      const T = y === "Timeline" ? s.value : a.value, I = y === "Timeline" ? a.value : s.value, R = T.scrollTop;
      R !== l && (l = R, I.scrollTop = R);
    }
    function b() {
      const y = s.value;
      u.value = y.clientWidth, c.value = y.offsetHeight - y.clientHeight;
    }
    return (y, T) => (ht(), Et("div", {
      ref_key: "calendarEl",
      ref: i,
      id: Z(o).id,
      "data-dragging": Z(o).isDragging,
      "data-resizing": Z(o).isResizing,
      class: "cullendar",
      style: { height: "100%", "min-width": "0", display: "flex", overflow: "hidden" }
    }, [
      Fe("div", {
        ref_key: "resourcesEl",
        ref: a,
        class: xi(["cullendar-resources", Z(e).resourcesClass]),
        style: { "flex-shrink": "0", "overflow-x": "hidden", "overflow-y": "auto", "scrollbar-width": "none", "border-block": "none!important" },
        onScrollPassive: T[0] || (T[0] = (I) => w("Resources"))
      }, [
        Fe("div", {
          style: no(v.value)
        }, [
          (ht(!0), Et(te, null, Ye(g.value, (I) => G(y.$slots, "resource", _e({
            key: `row-${I.index}`,
            ref_for: !0
          }, { api: y.cullendar, row: I }))), 128))
        ], 4)
      ], 34),
      Fe("div", {
        ref_key: "timelineEl",
        ref: s,
        class: xi(["cullendar-timeline", Z(e).timelineClass]),
        style: { "min-width": "0", flex: "1", overflow: "auto", "border-block": "none!important" },
        onScrollPassive: T[1] || (T[1] = (I) => w("Timeline"))
      }, [
        Yc(yh, {
          rows: g.value,
          height: p.value
        }, {
          head: Ze(({ col: I }) => [
            G(y.$slots, "head", xt(Pt({ api: y.cullendar, col: I })))
          ]),
          column: Ze(({ row: I, col: R }) => [
            G(y.$slots, "column", xt(Pt({ api: y.cullendar, row: I, col: R })))
          ]),
          row: Ze(({ row: I }) => [
            G(y.$slots, "row", xt(Pt({ api: y.cullendar, row: I })))
          ]),
          _: 3
        }, 8, ["rows", "height"])
      ], 34),
      G(y.$slots, "default", xt(Pt({ api: y.cullendar })))
    ], 8, bh));
  }
}), Fh = /* @__PURE__ */ $t({
  name: "Column",
  inheritAttrs: !1,
  __name: "index",
  props: {
    row: {},
    col: {}
  },
  setup(t) {
    const n = t, e = Sn(), { view: r, resources: o, internal: i, utils: s } = pt(e), a = D(() => o.value.values.at(n.row.index)), u = D(() => r.value.dates.at(n.col.index)), c = D(() => s.value.getEvents(a.value.id, u.value)), l = D(() => g(c.value)), f = D(() => c.value.slice().sort((p, v) => P.Instant.compare(l.value.get(p.id), l.value.get(v.id)))), d = D(() => h(n.row, n.col)), m = D(() => i.value.resizeResources.has(a.value.id) && i.value.resizeDates.has(u.value));
    er(Ic, nr({ resource: a, date: u, events: f, style: d, isResizeOver: m }));
    function h(p, v) {
      return {
        width: H(v.size),
        height: H(p.size),
        transform: `translateX(${H(v.start)}) translateY(${H(p.start)})`,
        position: "absolute",
        top: 0,
        left: 0
      };
    }
    function g(p) {
      const v = /* @__PURE__ */ new Map();
      for (let w = 0; w < p.length; w++) {
        const b = p[w], y = he(b.start) ? P.PlainDate.from(b.start).toZonedDateTime(r.value.timezone).toInstant() : P.Instant.from(b.start);
        v.set(b.id, y);
      }
      return v;
    }
    return (p, v) => G(p.$slots, "default", xt(Pt({ resource: a.value, date: u.value, events: f.value, style: d.value, isResizeOver: m.value })));
  }
}), Eh = /* @__PURE__ */ $t({
  inheritAttrs: !1,
  __name: "Row",
  props: {
    row: {}
  },
  setup(t) {
    const n = t, e = Sn(), { resources: r } = pt(e), o = D(() => r.value.values.at(n.row.index)), i = D(() => e.utils.getEvents(o.value.id)), s = D(() => a(n.row));
    er(Tc, nr({ resource: o, events: i, style: s }));
    function a(u) {
      return {
        height: H(u.size),
        width: "100%",
        transform: `translateY(${H(u.start)})`,
        position: "absolute",
        top: 0,
        left: 0
      };
    }
    return (u, c) => G(u.$slots, "default", xt(Pt({ resource: o.value, events: i.value, style: s.value })));
  }
}), Yh = /* @__PURE__ */ $t({
  __name: "DragEvent",
  props: {
    cullendar: {},
    data: {},
    dragClass: {},
    ghostClass: {}
  },
  setup(t) {
    const n = t;
    let e;
    const { internal: r } = pt(n.cullendar), o = D(() => {
      var c, l;
      return ((l = (c = n.dragClass) == null ? void 0 : c.split) == null ? void 0 : l.call(c, " ")) || [];
    }), i = D(() => {
      var c, l;
      return ((l = (c = n.ghostClass) == null ? void 0 : c.split) == null ? void 0 : l.call(c, " ")) || [];
    });
    function s(c) {
      if (!c.dataTransfer)
        return;
      const l = c.target, f = l.getBoundingClientRect();
      e = u(l, f), l.classList.add(...o.value), c.dataTransfer.setDragImage(e, c.clientX - f.left, c.clientY - f.top), c.dataTransfer.effectAllowed = "id" in n.data ? "move" : "copy", c.dataTransfer.setData(r.value.dataTransferType, JSON.stringify(n.data)), requestAnimationFrame(() => r.value.isDragging = !0);
    }
    function a(c) {
      c.target.classList.remove(...o.value), r.value.isDragging = !1, e && e.remove();
    }
    function u(c, l) {
      const f = c.cloneNode(!0);
      return f.classList.add("cullendar-ghost-event", ...i.value), f.style.height = H(l.height), f.style.width = H(l.width), f.style.position = "fixed", f.style.left = "-9999px", document.body.appendChild(f), f;
    }
    return (c, l) => (ht(), Et("div", {
      draggable: "true",
      class: "cullendar-drag-event",
      style: { position: "relative", "user-select": "none", "pointer-events": "all" },
      onDragstart: Le(s, ["stop"]),
      onDragend: Le(a, ["stop"])
    }, [
      G(c.$slots, "default")
    ], 32));
  }
}), Ar = 100, Dh = 60, ws = 0.1;
function Th(t) {
  const n = j(0), e = j(0);
  let r, o, i = 0, s = 0, a = 0, u = 0, c = 0, l = 0;
  function f(p) {
    const v = p.clientX - r.left, w = p.clientY - r.top;
    n.value = t.scrollLeft - i, e.value = t.scrollTop - s, a = ys(v, r.width), u = ys(w, r.height);
  }
  function d() {
    r = t.getBoundingClientRect(), i = t.scrollLeft, s = t.scrollTop, t.addEventListener("mousemove", f), g();
  }
  function m() {
    t.removeEventListener("mousemove", f), cancelAnimationFrame(o), a = 0, u = 0, c = 0, l = 0;
  }
  function h(p, v) {
    t.scrollBy(p, v), n.value = t.scrollLeft - i, e.value = t.scrollTop - s;
  }
  function g() {
    c = c + (a - c) * ws, l = l + (u - l) * ws, (c !== 0 || l !== 0) && h(c, l), o = requestAnimationFrame(g);
  }
  return {
    scrolledX: n,
    scrolledY: e,
    start: d,
    stop: m
  };
}
function ys(t, n) {
  const e = t < Ar ? -1 : t > n - Ar ? 1 : 0, r = e === -1 ? t : n - t;
  return e * Dh * (1 - r / Ar);
}
const _h = /* @__PURE__ */ $t({
  __name: "ResizeHandle",
  props: {
    event: {}
  },
  setup(t) {
    const n = t, e = Sn(), r = Oc(), { elements: o, view: i, resources: s, callbacks: a, utils: u, internal: c } = pt(e), l = [], f = [], d = j(!1), m = j(0), h = j(0), { scrolledX: g, scrolledY: p, start: v, stop: w } = Th(o.value.timeline);
    function b(E) {
      m.value = E.clientX, h.value = E.clientY, d.value = !0, c.value.isResizing = !0, F(), R(), document.addEventListener("mousemove", y), document.addEventListener("mouseup", T), v();
    }
    function y(E) {
      const x = Math.max(0, E.clientX - m.value + g.value), _ = Math.max(0, E.clientY - h.value + p.value);
      I(l, c.value.resizeResources, _, r.resource.id), I(f, c.value.resizeDates, x, r.date);
    }
    function T() {
      const E = Array.from(c.value.resizeResources.values()).slice(1).map((_) => u.value.getResource(_)), x = Array.from(c.value.resizeDates.values()).slice(1);
      d.value = !1, c.value.resizeResources.clear(), c.value.resizeDates.clear(), c.value.isResizing = !1, document.removeEventListener("mousemove", y), document.removeEventListener("mouseup", T), w(), !(!x.length && !E.length) && a.value.onResizeEvent({
        event: n.event,
        resource: r.resource,
        resources: E,
        date: r.date,
        dates: x,
        view: i.value
      });
    }
    function I(E, x, _, et) {
      const A = E.filter((zt) => _ > zt.edge);
      x.clear(), x.add(et);
      for (let zt = 0; zt < A.length; zt++) {
        const Nc = A[zt];
        x.add(Nc.id);
      }
    }
    function R() {
      let E = 20;
      const x = i.value.dates.indexOf(r.date) + 1, _ = c.value.colVirtualizer.measurementsCache;
      f.length = 0;
      for (let et = x; et < i.value.dates.length; et++) {
        const A = i.value.dates[et], zt = _[et].size;
        f.push({ id: A, edge: E }), E += zt;
      }
    }
    function F() {
      let E = 20;
      const x = s.value.map.get(r.resource.id) + 1, _ = c.value.rowVirtualizer.measurementsCache;
      l.length = 0;
      for (let et = x; et < s.value.values.length; et++) {
        const A = s.value.values[et], zt = _[et].size;
        l.push({ id: A.id, edge: E }), E += zt;
      }
    }
    return (E, x) => (ht(), Et("div", {
      draggable: "true",
      style: { position: "absolute", top: "0", bottom: "0", right: "0", cursor: "ew-resize" },
      onDragstart: x[0] || (x[0] = Le(() => {
      }, ["stop", "prevent"])),
      onMousedown: b
    }, [
      G(E.$slots, "default", xt(Pt({ isResizing: d.value })))
    ], 32));
  }
}), Ih = ["data-dragover"], Zh = /* @__PURE__ */ $t({
  __name: "Dropzone",
  props: {
    droppable: { type: Boolean, default: !0 }
  },
  setup(t) {
    const n = Sn(), e = Oc(), { view: r, callbacks: o, internal: i } = pt(n), s = j(!1), a = D(() => ({
      position: "absolute",
      inset: 0,
      pointerEvents: i.value.isDragging ? "all" : "none",
      zIndex: i.value.isDragging ? 1 : void 0
    }));
    function u(h) {
      l(h) && (s.value = !0);
    }
    function c(h) {
      if (!l(h))
        return;
      s.value = !1;
      const g = JSON.parse(h.dataTransfer.getData(i.value.dataTransferType));
      if (!g.id)
        return o.value.onAddEvent(m({ data: g }));
      if (Mc(g.start, r.value.timezone) === e.date && Ni(g.resourceId).includes(e.resource.id))
        return;
      const v = he(g.start) ? f(g) : d(g), w = m({ event: g, times: v });
      o.value.onBeforeDropEvent(w) && o.value.onMoveEvent(w);
    }
    function l(h) {
      return h.dataTransfer ? h.dataTransfer.types.includes(i.value.dataTransferType) : !1;
    }
    function f(h) {
      const g = P.PlainDate.from(e.date), p = P.PlainDate.from(h.start).until(P.PlainDate.from(h.end));
      return {
        start: g.toString(),
        end: g.add(p).toString()
      };
    }
    function d(h) {
      const g = P.PlainDate.from(e.date), p = P.Instant.from(h.start).toZonedDateTimeISO(r.value.timezone), v = P.Instant.from(h.end).toZonedDateTimeISO(r.value.timezone), w = p.until(v), b = p.with({
        year: g.year,
        month: g.month,
        day: g.day
      });
      return {
        start: b.toString({ timeZoneName: "never" }),
        end: b.add(w).toString({ timeZoneName: "never" })
      };
    }
    function m(h = {}) {
      return {
        ...h,
        date: e.date,
        resource: e.resource,
        view: r.value
      };
    }
    return (h, g) => h.droppable && Z(e).resource.isEventDroppable ? (ht(), Et("span", {
      key: 0,
      style: no(a.value),
      "data-dragover": s.value,
      onDragenter: u,
      onDragleave: g[0] || (g[0] = (p) => s.value = !1),
      onDragover: g[1] || (g[1] = Le(() => {
      }, ["prevent"])),
      onDrop: c
    }, null, 44, Ih)) : _c("", !0);
  }
}), jh = /* @__PURE__ */ $t({
  inheritAttrs: !1,
  __name: "ColumnHead",
  props: {
    col: {}
  },
  setup(t) {
    const n = t, e = Sn(), { view: r, layout: o } = pt(e), i = D(() => r.value.dates.at(n.col.index)), s = D(() => a(n.col));
    er(Sc, nr({ date: i, style: s }));
    function a(u) {
      return {
        height: H(o.value.dayHeadSize),
        width: H(u.size),
        transform: `translateX(${H(u.start)}) translateY(0)`,
        position: "absolute",
        top: 0,
        left: 0
      };
    }
    return (u, c) => G(u.$slots, "default", xt(Pt({ date: i.value, style: s.value })));
  }
}), $h = /* @__PURE__ */ $t({
  inheritAttrs: !1,
  __name: "Row",
  props: {
    row: {}
  },
  setup(t) {
    const n = t, e = Sn(), { resources: r, internal: o } = pt(e), i = D(() => r.value.values.at(n.row.index)), s = D(() => e.utils.getEvents(i.value.id)), a = D(() => c(s.value, e.view)), u = D(() => l(a.value, o.value.scale, o.value.width));
    function c(f, d) {
      const m = [], h = P.PlainDate.from(d.start), g = h.toZonedDateTime(d.timezone);
      for (let p = 0; p < f.length; p++) {
        const v = f[p], w = he(v.start) && he(v.end), b = w ? h : g, y = w ? P.PlainDate.from(v.start) : P.Instant.from(v.start).toZonedDateTimeISO(d.timezone), T = w ? P.PlainDate.from(v.end) : P.Instant.from(v.end).toZonedDateTimeISO(d.timezone);
        m.push({
          event: v,
          start: b.until(y).total({ unit: "minutes", relativeTo: b }),
          duration: y.until(T).total({ unit: "minutes", relativeTo: y })
        });
      }
      return m;
    }
    function l(f, d, m) {
      const h = [];
      for (let g = 0; g < f.length; g++) {
        const p = f[g], v = Math.floor(d * p.start), w = v + Math.floor(d * p.duration);
        if (w <= 0 || v >= m)
          continue;
        const b = Math.max(v, 0), y = Math.min(w, m);
        h.push({
          event: p.event,
          start: b,
          end: y,
          size: y - b
        });
      }
      return h;
    }
    return (f, d) => (ht(), Zc(Eh, { row: f.row }, {
      default: Ze((m) => [
        G(f.$slots, "default", xt(Pt({ eventRows: u.value, ...m })))
      ]),
      _: 3
    }, 8, ["row"]));
  }
}), Bh = { install: (t) => t.component("Cullendar", Mh) };
export {
  Fh as Column,
  Zh as ColumnDropzone,
  jh as ColumnHead,
  Mh as Cullendar,
  Yh as DragEvent,
  _h as ResizeHandle,
  Eh as Row,
  $h as TimelineRow,
  xh as create,
  Bh as default,
  Sn as useApi,
  Oc as useColumn,
  Ph as useColumnHead,
  kh as useRow
};
