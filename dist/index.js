import { cloneElement as e, createContext as t, memo as n, useContext as r, useEffect as i, useId as a, useLayoutEffect as o, useMemo as s, useRef as c, useState as l, useSyncExternalStore as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { createPortal as m } from "react-dom";
//#region src/utils.ts
var h = (...e) => e.filter(Boolean).join(" "), g = (...e) => (t) => {
	let n = e.map((e) => {
		if (typeof e == "function") {
			let n = e(t);
			return typeof n == "function" ? n : () => void e(null);
		}
		if (e) return e.current = t, () => {
			e.current = null;
		};
	});
	return () => n.forEach((e) => e?.());
}, _ = (...e) => s(() => g(...e), e), v = (e) => `var(--space-${e})`, y = {
	blur: 40,
	opacity: .66,
	glint: .6,
	sheen: .12,
	saturation: 1,
	hue: 218,
	lightHue: 52,
	roundness: 1,
	padding: 1,
	edge: 1,
	shadow: 1
}, b = t(y), x = {
	blur: (e) => ["--glass-blur", `${e}px`],
	opacity: (e) => ["--glass-opacity", String(e)],
	glint: (e) => ["--glass-glint", String(e)],
	sheen: (e) => ["--glass-sheen", String(e)],
	saturation: (e) => ["--glass-saturation", String(e)],
	hue: (e) => ["--glass-hue", String(e)],
	lightHue: (e) => ["--light-hue", String(e)],
	roundness: (e) => ["--glass-roundness", String(e)],
	padding: (e) => ["--glass-padding", String(e)],
	edge: (e) => ["--glass-edge", `${e}px`],
	shadow: (e) => ["--glass-shadow", String(e)]
}, S = Object.keys(x), C = (e) => Object.fromEntries(S.filter((t) => e[t] !== void 0).map((t) => x[t](e[t]))), w = ({ children: e, className: t, style: n, ...i }) => {
	let a = r(b), o = s(() => Object.fromEntries(S.map((e) => [e, i[e] ?? a[e]])), [a, ...S.map((e) => i[e])]);
	return /* @__PURE__ */ f(b.Provider, {
		value: o,
		children: /* @__PURE__ */ f("div", {
			className: h("glass-scope", t),
			style: {
				...C(i),
				...n
			},
			children: e
		})
	});
}, T = () => r(b), E = {
	x: .72,
	y: .18,
	angle: 45
}, D = (e, t = !0) => {
	i(() => {
		let n = e.current;
		if (!n || !t) return;
		let r = 0, i = E.angle, a = null, o = (e) => {
			i += ((e - i) % 360 + 540) % 360 - 180, n.style.setProperty("--glass-angle", `${i}deg`);
		}, s = (e, t) => {
			n.style.setProperty("--glass-x", e.toFixed(4)), n.style.setProperty("--glass-y", t.toFixed(4));
		}, c = () => {
			if (r = 0, !a) return;
			let { x: e, y: t } = a;
			a = null, s(e, t), o(Math.atan2(e - .5, .5 - t) * 180 / Math.PI);
		}, l = (e) => {
			if (e.pointerType === "touch") return;
			let t = n.getBoundingClientRect();
			a = {
				x: Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)),
				y: Math.min(1, Math.max(0, (e.clientY - t.top) / t.height))
			}, r ||= requestAnimationFrame(c);
		}, u = () => {
			a = null, s(E.x, E.y), o(E.angle);
		};
		return n.addEventListener("pointermove", l), n.addEventListener("pointerleave", u), () => {
			cancelAnimationFrame(r), n.removeEventListener("pointermove", l), n.removeEventListener("pointerleave", u);
		};
	}, [e, t]);
}, O = (e, t = !0) => {
	o(() => {
		let n = e.current;
		if (!n || !t || typeof IntersectionObserver > "u") return;
		n.dataset.reveal = "pending";
		let r = new IntersectionObserver((e) => {
			e.some((e) => e.isIntersecting) && (n.dataset.reveal = "in", r.disconnect());
		}, {
			rootMargin: "0px 0px -8% 0px",
			threshold: .08
		});
		return r.observe(n), () => r.disconnect();
	}, [e, t]);
}, k = ({ as: e, intensity: t = "medium", padding: n = "md", radius: r, glow: i = !1, prism: a = !1, refract: o = !1, tilt: s = !1, reveal: l = !1, pointerLight: u = !0, className: d, style: p, ref: m, ...g }) => {
	let v = e ?? "div", y = c(null), b = _(y, m);
	return D(y, u), O(y, l), /* @__PURE__ */ f(v, {
		ref: b,
		className: h("glass", t !== "medium" && `glass--${t}`, n !== "none" && `glass--pad-${typeof n == "number" ? "md" : n}`, r && `glass--radius-${r}`, i && "glass--glow", a && "glass--prism", o && "glass--refract", s && "glass--tilt", l && "glass--reveal", d),
		style: typeof n == "number" ? {
			"--_scale": n,
			...p
		} : p,
		...g
	});
}, A = [
	"tide",
	"kiln",
	"glacier",
	"noir",
	"abyss",
	"graphite",
	"nebula",
	"orchid",
	"ember",
	"forest",
	"aurora",
	"fjord",
	"ink",
	"velvet",
	"jade",
	"opal",
	"bloom",
	"reef",
	"dusk",
	"dawn",
	"lagoon"
], j = [
	"drift",
	"swirl",
	"breathe",
	"flow",
	"sway"
], M = [
	"none",
	"grain",
	"dots",
	"grid",
	"lines",
	"cross",
	"waves",
	"hex",
	"rings",
	"topo",
	"stars",
	"iso",
	"scan"
], N = [
	"none",
	"orbs",
	"halos",
	"beams",
	"shards"
], P = (e) => {
	if (e === !1) return "glass-backdrop--still";
	if (!(e === !0 || e === "drift")) return `glass-backdrop--${e}`;
}, F = 80, I = (e) => {
	if (!e.classList.contains("glass-backdrop__orb")) return;
	let t = getComputedStyle(e).getPropertyValue("--_speed").trim(), n = parseFloat(t) * (t.endsWith("ms") ? 1 : 1e3);
	for (let t of e.getAnimations?.() ?? []) {
		let e = Number(t.effect?.getTiming().duration), r = Math.round(e / n * F);
		r > 0 && Number.isFinite(r) && t.effect?.updateTiming({ easing: `steps(${r})` });
	}
}, L = ({ palette: e = "tide", motion: t = !0, speed: n, strength: r, texture: a = "none", shape: o = "none", fixed: s = !1, className: l, style: u }) => {
	let d = c(null), m = (typeof a == "string" ? [a] : a).filter((e) => e !== "none");
	return i(() => {
		for (let e of d.current?.children ?? []) I(e);
	}, []), /* @__PURE__ */ p("div", {
		ref: d,
		"aria-hidden": "true",
		onAnimationStart: (e) => I(e.target),
		className: h("glass-backdrop", e !== "tide" && `glass-backdrop--${e}`, P(t), ...m.map((e) => `glass-backdrop--${e}`), o !== "none" && `glass-backdrop--shape-${o}`, s && "glass-backdrop--fixed", l),
		style: {
			...n !== void 0 && { "--backdrop-speed": `${n}s` },
			...r !== void 0 && { "--backdrop-strength": r },
			...u
		},
		children: [Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ f("span", { className: "glass-backdrop__orb" }, t)), o !== "none" && Array.from({ length: 5 }, (e, t) => /* @__PURE__ */ f("i", { className: "glass-backdrop__shape" }, t))]
	});
}, R = ({ as: e, variant: t = "secondary", size: n = "md", pressed: r, loading: i = !1, icon: a = !1, block: o = !1, className: s, children: l, ref: u, ...m }) => {
	let g = e ?? "button", v = g === "button", y = c(null), b = _(y, u);
	return D(y), /* @__PURE__ */ f(g, {
		ref: b,
		type: v ? "button" : void 0,
		"aria-pressed": r,
		"aria-busy": i || void 0,
		className: h("glass-button", t !== "secondary" && `glass-button--${t}`, n !== "md" && `glass-button--${n}`, a && "glass-button--icon", o && "glass-button--block", s),
		...m,
		...i && { onClick: (e) => e.preventDefault() },
		children: i ? /* @__PURE__ */ p(d, { children: [/* @__PURE__ */ f("span", {
			className: "glass-button__label",
			children: l
		}), /* @__PURE__ */ f("span", {
			className: "glass-spinner",
			"aria-hidden": "true"
		})] }) : l
	});
}, z = t(null), B = () => r(z), V = (e) => {
	let t = B(), n = e.invalid ?? t?.invalid;
	return {
		id: t?.id ?? e.id,
		required: e.required ?? t?.required,
		"aria-invalid": n || void 0,
		"aria-describedby": h(t?.describedBy, e["aria-describedby"]) || void 0
	};
}, H = ({ label: e, hint: t, error: n, required: r, optional: i, id: o, className: s, children: c }) => {
	let l = a(), u = o ?? `field-${l}`, d = t ? `${u}-hint` : void 0, m = n ? `${u}-error` : void 0;
	return /* @__PURE__ */ f(z.Provider, {
		value: {
			id: u,
			describedBy: h(d, m) || void 0,
			invalid: !!n,
			required: r
		},
		children: /* @__PURE__ */ p("div", {
			className: h("glass-field", s),
			children: [
				/* @__PURE__ */ p("label", {
					className: "glass-field__label",
					htmlFor: u,
					children: [e, i && /* @__PURE__ */ f("span", {
						className: "glass-field__optional",
						children: "Optional"
					})]
				}),
				c,
				t && /* @__PURE__ */ f("p", {
					id: d,
					className: "glass-field__hint",
					children: t
				}),
				n && /* @__PURE__ */ f("p", {
					id: m,
					className: "glass-field__error",
					children: n
				})
			]
		})
	});
}, U = (e, t) => t !== "md" && `${e}--${t}`, W = ({ size: e = "md", invalid: t, leading: n, trailing: r, className: i, style: a, ref: o, id: s, required: l, "aria-describedby": u, ...d }) => {
	let m = c(null), g = _(m, o), v = V({
		id: s,
		invalid: t,
		required: l,
		"aria-describedby": u
	}), y = n != null || r != null, b = /* @__PURE__ */ f("input", {
		ref: g,
		className: h("glass-input", !y && U("glass-input", e), !y && i),
		style: y ? void 0 : a,
		...v,
		...d
	});
	return y ? /* @__PURE__ */ p("div", {
		className: h("glass-input-group", U("glass-input-group", e), i),
		style: a,
		onMouseDown: (e) => {
			e.target === m.current || e.target.closest("button, a, input, select, textarea") || (e.preventDefault(), m.current?.focus());
		},
		children: [
			n,
			b,
			r
		]
	}) : b;
}, G = ({ invalid: e, autoGrow: t = !1, className: n, id: r, required: i, "aria-describedby": a, ...o }) => {
	let s = V({
		id: r,
		invalid: e,
		required: i,
		"aria-describedby": a
	});
	return /* @__PURE__ */ f("textarea", {
		className: h("glass-input", t && "glass-input--auto", n),
		...s,
		...o
	});
}, K = ({ size: e = "md", invalid: t, className: n, id: r, required: i, "aria-describedby": a, ...o }) => {
	let s = V({
		id: r,
		invalid: t,
		required: i,
		"aria-describedby": a
	});
	return /* @__PURE__ */ f("select", {
		className: h("glass-input", U("glass-input", e), n),
		...s,
		...o
	});
}, ee = (e, { label: t, description: n, wrapperClassName: r }) => t == null ? e : /* @__PURE__ */ p("label", {
	className: h("glass-check", r),
	children: [e, /* @__PURE__ */ p("span", {
		className: "glass-check__text",
		children: [/* @__PURE__ */ f("span", { children: t }), n != null && /* @__PURE__ */ f("span", {
			className: "glass-check__description",
			children: n
		})]
	})]
}), te = ({ label: e, description: t, invalid: n, wrapperClassName: r, indeterminate: i = !1, className: a, ref: s, ...l }) => {
	let u = c(null), d = _(u, s);
	return o(() => {
		u.current && (u.current.indeterminate = i);
	}, [i]), ee(/* @__PURE__ */ f("input", {
		ref: d,
		type: "checkbox",
		"aria-invalid": n || void 0,
		className: h("glass-checkbox", a),
		...l
	}), {
		label: e,
		description: t,
		wrapperClassName: r
	});
}, ne = ({ label: e, description: t, invalid: n, wrapperClassName: r, className: i, ...a }) => ee(/* @__PURE__ */ f("input", {
	type: "radio",
	"aria-invalid": n || void 0,
	className: h("glass-checkbox", i),
	...a
}), {
	label: e,
	description: t,
	wrapperClassName: r
}), re = ({ checked: e, defaultChecked: t = !1, onChange: n, children: r, size: i = "md", block: a = !1, className: o, wrapperClassName: s, onClick: c, ...u }) => {
	let [d, m] = l(t), g = e ?? d, _ = /* @__PURE__ */ f("button", {
		type: "button",
		role: "switch",
		"aria-checked": g,
		className: h("glass-switch", i === "sm" && "glass-switch--sm", o),
		onClick: (t) => {
			c?.(t), !t.defaultPrevented && (e === void 0 && m(!g), n?.(!g));
		},
		...u,
		children: /* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			className: "glass-switch__thumb"
		})
	});
	return r == null ? _ : /* @__PURE__ */ p("label", {
		className: h("glass-switch-row", a && "glass-switch-row--block", s),
		children: [/* @__PURE__ */ f("span", { children: r }), _]
	});
}, ie = ({ value: e, defaultValue: t, onChange: n, min: r = 0, max: i = 100, step: a = 1, label: o, showValue: s = !0, format: c, className: u, wrapperClassName: d, style: m, ...g }) => {
	let [_, v] = l(t ?? r), y = e ?? _, b = c?.(y), x = i === r ? 0 : (y - r) / (i - r) * 100, S = /* @__PURE__ */ f("input", {
		type: "range",
		min: r,
		max: i,
		step: a,
		value: y,
		"aria-valuetext": b,
		onChange: (t) => {
			let r = Number(t.target.value);
			e === void 0 && v(r), n?.(r);
		},
		className: h("glass-slider", u),
		style: {
			"--fill": `${x}%`,
			...m
		},
		...g
	});
	return o == null ? S : /* @__PURE__ */ p("label", {
		className: h("glass-slider-field", d),
		children: [/* @__PURE__ */ p("span", {
			className: "glass-slider-field__head",
			children: [/* @__PURE__ */ f("span", { children: o }), s && /* @__PURE__ */ f("span", {
				className: "glass-slider-field__value",
				"aria-hidden": "true",
				children: b ?? y
			})]
		}), S]
	});
}, q = (e, t) => {
	o(() => {
		let n = e.current;
		if (!n) return;
		let r = 0, i = () => {
			r = 0;
			let e = n.querySelector(`:scope > ${t}`);
			if (n.style.setProperty("--indicator-on", e ? "1" : "0"), !e) return;
			let i = `${e.offsetLeft}px`, a = n.style.getPropertyValue("--indicator-x");
			n.style.setProperty("--indicator-x", i), n.style.setProperty("--indicator-w", `${e.offsetWidth}px`), a && a !== i && n.dataset.indicator === "ready" && (delete n.dataset.moving, n.offsetWidth, n.dataset.moving = "");
		}, a = () => {
			r ||= requestAnimationFrame(i);
		};
		i();
		let o = requestAnimationFrame(() => {
			n.dataset.indicator = "ready";
		}), s = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
		s?.observe(n);
		for (let e of n.children) s?.observe(e);
		let c = new MutationObserver(a);
		return c.observe(n, {
			subtree: !0,
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"aria-current",
				"aria-checked",
				"aria-selected",
				"aria-pressed"
			]
		}), document.fonts?.ready.then(a), () => {
			cancelAnimationFrame(r), cancelAnimationFrame(o), s?.disconnect(), c.disconnect(), delete n.dataset.indicator, delete n.dataset.moving;
		};
	}, [e, t]);
}, ae = {
	ArrowRight: 1,
	ArrowDown: 1,
	ArrowLeft: -1,
	ArrowUp: -1
}, oe = (e) => typeof e == "string" ? {
	value: e,
	label: e
} : e, se = ({ options: e, value: t, onChange: n, size: r = "md", block: i = !1, className: a, "aria-label": o }) => {
	let s = c(null), l = e.map(oe), u = Math.max(0, l.findIndex((e) => e.value === t));
	return q(s, "[aria-checked=\"true\"]"), /* @__PURE__ */ p("div", {
		ref: s,
		role: "radiogroup",
		"aria-label": o,
		onKeyDown: (e) => {
			let t = ae[e.key];
			if (!t || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault();
			let r = (u + t + l.length) % l.length;
			n(l[r].value), s.current?.querySelectorAll("[role=\"radio\"]")[r]?.focus();
		},
		className: h("glass-segmented", r === "sm" && "glass-segmented--sm", i && "glass-segmented--block", a),
		children: [/* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			className: "glass-indicator"
		}), l.map((e, t) => /* @__PURE__ */ f("button", {
			type: "button",
			role: "radio",
			"aria-checked": t === u,
			tabIndex: t === u ? 0 : -1,
			className: "glass-segmented__option",
			onClick: () => n(e.value),
			children: e.label
		}, e.value))]
	});
}, ce = ({ size: e = "sm", className: t, children: n, ref: r, ...i }) => {
	let a = c(null), o = _(a, r);
	return q(a, "[aria-current]:not([aria-current=\"false\"])"), /* @__PURE__ */ p("nav", {
		ref: o,
		className: h("glass-nav", e === "md" && "glass-nav--lg", t),
		...i,
		children: [/* @__PURE__ */ f("span", {
			"aria-hidden": "true",
			className: "glass-indicator"
		}), n]
	});
}, J = (e, { open: t, onClose: n, dismissible: r, initialFocus: a }) => {
	let s = c({
		open: t,
		onClose: n,
		dismissible: r
	});
	i(() => {
		s.current = {
			open: t,
			onClose: n,
			dismissible: r
		};
	});
	let l = c(!1), u = c(!1);
	return o(() => {
		let t = e.current;
		return () => {
			t?.open && t.close();
		};
	}, [e]), o(() => {
		!t && e.current?.open && e.current.close();
	}, [e, t]), i(() => {
		let n = e.current;
		n && t && !n.open && (l.current = !1, n.showModal(), (n.querySelector("[data-autofocus]") ?? n.querySelector(a))?.focus());
	}, [
		e,
		t,
		a
	]), i(() => {
		let t = e.current;
		if (!t) return;
		let n = (e) => {
			e.target === t && (e.preventDefault(), s.current.dismissible && s.current.onClose());
		}, r = (e) => {
			l.current = e.target.method === "dialog";
		}, i = () => {
			t.open || !s.current.open || !t.isConnected || (s.current.dismissible || l.current ? s.current.onClose() : t.showModal());
		};
		return t.addEventListener("cancel", n), t.addEventListener("submit", r), t.addEventListener("close", i), () => {
			t.removeEventListener("cancel", n), t.removeEventListener("submit", r), t.removeEventListener("close", i);
		};
	}, [e]), {
		...!r && { closedby: "none" },
		onPointerDown: (e) => {
			u.current = e.target !== e.currentTarget;
		},
		onClick: (e) => {
			let t = u.current;
			u.current = !1, r && !t && e.target === e.currentTarget && n();
		}
	};
}, le = () => /* @__PURE__ */ f("svg", {
	viewBox: "0 0 20 20",
	fill: "none",
	"aria-hidden": "true",
	children: /* @__PURE__ */ f("path", {
		d: "M5.5 5.5l9 9M14.5 5.5l-9 9",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round"
	})
}), ue = ({ open: e, onClose: t, title: n, description: r, footer: i, size: o = "md", dismissible: s = !0, className: l, children: u }) => {
	let d = c(null), m = a(), g = n == null ? void 0 : `${m}-title`, _ = r == null ? void 0 : `${m}-description`, v = J(d, {
		open: e,
		onClose: t,
		dismissible: s,
		initialFocus: ".glass-dialog__body :is(input, select, textarea):not([disabled], [type=\"hidden\"])"
	});
	return /* @__PURE__ */ f("dialog", {
		ref: d,
		"aria-labelledby": g,
		"aria-describedby": _,
		className: h("glass-dialog", o !== "md" && `glass-dialog--${o}`, l),
		...v,
		children: /* @__PURE__ */ p(k, {
			intensity: "strong",
			padding: "none",
			className: "glass-dialog__panel",
			children: [
				(n != null || s) && /* @__PURE__ */ p("header", {
					className: "glass-dialog__header",
					children: [/* @__PURE__ */ p("div", {
						className: "glass-dialog__heading",
						children: [n != null && /* @__PURE__ */ f("h2", {
							id: g,
							className: "glass-dialog__title",
							children: n
						}), r != null && /* @__PURE__ */ f("p", {
							id: _,
							className: "glass-dialog__description",
							children: r
						})]
					}), s && /* @__PURE__ */ f(R, {
						variant: "ghost",
						size: "sm",
						icon: !0,
						"aria-label": "Close",
						onClick: t,
						children: /* @__PURE__ */ f(le, {})
					})]
				}),
				u != null && /* @__PURE__ */ f("div", {
					className: "glass-dialog__body",
					children: u
				}),
				i != null && /* @__PURE__ */ f("footer", {
					className: "glass-dialog__footer",
					children: i
				})
			]
		})
	});
}, de = () => /* @__PURE__ */ f("svg", {
	viewBox: "0 0 20 20",
	fill: "none",
	"aria-hidden": "true",
	children: /* @__PURE__ */ f("path", {
		d: "M5.5 5.5l9 9M14.5 5.5l-9 9",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round"
	})
}), fe = 110, pe = .55, me = (e, t, n) => {
	let r = c(n);
	i(() => {
		r.current = n;
	}), i(() => {
		let n = e.current, i = n?.querySelector(".glass-drawer__handle");
		if (!n || !i || !t) return;
		let a = null, o = 0, s = (e) => {
			a = {
				y: e.clientY,
				t: e.timeStamp
			}, o = 0, i.setPointerCapture(e.pointerId), n.dataset.pulled = "";
		}, c = (e) => {
			a && (o = Math.max(0, e.clientY - a.y), n.style.setProperty("--_pull", `${o}px`));
		}, l = (e) => {
			if (!a) return;
			let t = o / Math.max(1, e.timeStamp - a.t);
			a = null, delete n.dataset.pulled, n.style.removeProperty("--_pull"), e.type === "pointerup" && (o > fe || o > 24 && t > pe) && r.current();
		};
		return i.addEventListener("pointerdown", s), i.addEventListener("pointermove", c), i.addEventListener("pointerup", l), i.addEventListener("pointercancel", l), () => {
			i.removeEventListener("pointerdown", s), i.removeEventListener("pointermove", c), i.removeEventListener("pointerup", l), i.removeEventListener("pointercancel", l);
		};
	}, [e, t]);
}, he = n(({ onClose: e, title: t, description: n, footer: r, dismissible: i, children: a, titleId: o, descriptionId: s, handle: c }) => /* @__PURE__ */ p(d, { children: [
	c && /* @__PURE__ */ f("div", {
		className: "glass-drawer__handle",
		"aria-hidden": "true"
	}),
	(t != null || i) && /* @__PURE__ */ p("header", {
		className: "glass-dialog__header",
		children: [/* @__PURE__ */ p("div", {
			className: "glass-dialog__heading",
			children: [t != null && /* @__PURE__ */ f("h2", {
				id: o,
				className: "glass-dialog__title",
				children: t
			}), n != null && /* @__PURE__ */ f("p", {
				id: s,
				className: "glass-dialog__description",
				children: n
			})]
		}), i && /* @__PURE__ */ f(R, {
			variant: "ghost",
			size: "sm",
			icon: !0,
			"aria-label": "Close",
			onClick: e,
			children: /* @__PURE__ */ f(de, {})
		})]
	}),
	/* @__PURE__ */ f("div", {
		className: "glass-dialog__body",
		children: a
	}),
	r != null && /* @__PURE__ */ f("footer", {
		className: "glass-dialog__footer",
		children: r
	})
] }), (e, t) => !t.open), ge = ({ open: e, onClose: t, side: n = "right", title: r, description: i, footer: o, size: s = "md", dismissible: l = !0, "aria-label": u, className: d, children: p }) => {
	let m = c(null), g = a(), _ = r == null ? void 0 : `${g}-title`, v = i == null ? void 0 : `${g}-description`, y = n === "bottom" && l, b = J(m, {
		open: e,
		onClose: t,
		dismissible: l,
		initialFocus: "[data-autofocus]"
	});
	return me(m, y, t), /* @__PURE__ */ f("dialog", {
		ref: m,
		"aria-label": u,
		"aria-labelledby": u ? void 0 : _,
		"aria-describedby": v,
		className: h("glass-dialog glass-drawer", n !== "right" && `glass-drawer--${n}`, s !== "md" && `glass-drawer--${s}`, d),
		...b,
		children: /* @__PURE__ */ f(k, {
			intensity: "strong",
			padding: "none",
			className: "glass-dialog__panel",
			children: /* @__PURE__ */ f(he, {
				open: e,
				onClose: t,
				title: r,
				description: i,
				footer: o,
				dismissible: l,
				titleId: _,
				descriptionId: v,
				handle: y,
				children: p
			})
		})
	});
}, Y = (e) => e.split("").map((e) => (e.normalize("NFD")[0] ?? e).toLowerCase()[0] ?? e).join(""), _e = (e) => e !== void 0 && /[\p{L}\p{N}]/u.test(e), ve = (e, t) => {
	let n = e[t - 1], r = e[t];
	return _e(r) ? !_e(n) || /\p{Lu}/u.test(r) && !/\p{Lu}/u.test(n) : !1;
}, ye = (e, t, n) => {
	let r = /* @__PURE__ */ new Set(), i = (a, o) => {
		if (a === e.length) return [];
		if (r.has(`${a} ${o}`)) return null;
		for (let r = o; r < n.length; r++) {
			let s = a > 0 && r === o;
			if (n[r] !== e[a] || !(s || ve(t, r))) continue;
			let c = i(a + 1, r + 1);
			if (c) return [r, ...c];
		}
		return r.add(`${a} ${o}`), null;
	};
	return i(0, 0)?.map((e) => [e, e + 1]) ?? null;
}, be = (e, t, n) => {
	let r = n.indexOf(e), i = r;
	if (r === 0) return {
		score: 4,
		spans: [[0, e.length]]
	};
	for (; r > 0;) {
		if (ve(t, r)) return {
			score: 3,
			spans: [[r, r + e.length]]
		};
		r = n.indexOf(e, r + 1);
	}
	if (i > 0) return {
		score: 2,
		spans: [[i, i + e.length]]
	};
	let a = e.length > 2 ? ye(e, t, n) : null;
	return a && {
		score: 1,
		spans: a
	};
}, xe = (e) => [...e].sort((e, t) => e[0] - t[0]).reduce((e, [t, n]) => {
	let r = e[e.length - 1];
	return r && t <= r[1] ? r[1] = Math.max(r[1], n) : e.push([t, n]), e;
}, []), Se = (e, t, n = []) => {
	let r = Y(e).split(/\s+/).filter(Boolean), i = Y(t), a = n.filter((e) => !!e).map((e) => [e, Y(e)]), o = {
		score: 0,
		spans: []
	};
	for (let e of r) {
		let n = be(e, t, i), r = n ? 0 : Math.max(0, ...a.map(([t, n]) => be(e, t, n)?.score ?? 0));
		if (!n && r < 3) return null;
		o.score += n ? n.score * 2 : r, n && o.spans.push(...n.spans);
	}
	return o.spans.length && (o.score -= Math.min(t.length, 200) / 1e3), o.spans = xe(o.spans), o;
}, Ce = () => /* @__PURE__ */ f("svg", {
	viewBox: "0 0 20 20",
	fill: "none",
	"aria-hidden": "true",
	children: /* @__PURE__ */ f("path", {
		d: "M17 17l-3.6-3.6M9 15A6 6 0 109 3a6 6 0 000 12z",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round"
	})
}), we = (e, t, n) => {
	let r = n && t.trim() ? e.flatMap((e) => {
		let n = Se(t, e.label, [
			e.keywords,
			e.group,
			typeof e.hint == "string" ? e.hint : void 0
		]);
		return n ? [{
			item: e,
			...n
		}] : [];
	}).sort((e, t) => t.score - e.score) : e.map((e) => ({
		item: e,
		spans: []
	})), i = /* @__PURE__ */ new Map();
	for (let e of r) {
		let t = i.get(e.item.group);
		t ? t.push(e) : i.set(e.item.group, [e]);
	}
	return [...i.values()].flat();
}, Te = ({ text: e, spans: t }) => t.length ? /* @__PURE__ */ p("span", {
	className: "glass-command__label",
	"data-matched": "",
	children: [t.map(([n, r], i) => /* @__PURE__ */ p("span", { children: [e.slice(i ? t[i - 1][1] : 0, n), /* @__PURE__ */ f("b", { children: e.slice(n, r) })] }, n)), e.slice(t[t.length - 1][1])]
}) : /* @__PURE__ */ f("span", {
	className: "glass-command__label",
	children: e
}), Ee = 8, De = ({ items: e, onSelect: t, label: n, placeholder: r = n, query: i, onQueryChange: u, filter: m = !0, loading: g = !1, empty: _, limit: v = 50, countLabel: y = (e) => e === 1 ? "1 result" : `${e} results`, footer: b, trailing: x, ref: S, className: C }) => {
	let w = a(), T = c(null), [E, D] = l(""), O = i ?? E, k = s(() => we(e, O, m), [
		e,
		O,
		m
	]), A = k.slice(0, v), [j, M] = l({
		id: null,
		query: O
	}), N = A.filter(({ item: e }) => !e.disabled), P = (j.query === O ? N.find(({ item: e }) => e.id === j.id) : void 0)?.item ?? N[0]?.item, F = P ? A.findIndex(({ item: e }) => e === P) : -1, I = c(!1), L = c(null);
	o(() => {
		let e = T.current;
		if (!e) return;
		let t = e.querySelector("[aria-selected=\"true\"]");
		e.style.setProperty("--cursor-on", t ? "1" : "0"), t && (e.dataset.cursor = L.current === k ? "glide" : "jump", L.current = k, e.style.setProperty("--cursor-y", `${t.offsetTop}px`), e.style.setProperty("--cursor-h", `${t.offsetHeight}px`), I.current && t.scrollIntoView({ block: "nearest" }), I.current = !1);
	}, [
		P?.id,
		k,
		v
	]), o(() => {
		T.current?.scrollTo?.(0, 0);
	}, [O]);
	let R = (e) => {
		i === void 0 && D(e), u?.(e);
	}, z = (e, n) => {
		!e || e.disabled || (e.onSelect?.(n), t?.(e, n));
	}, B = (e) => {
		if (e.nativeEvent.isComposing || e.altKey) return;
		if (e.key === "Enter") {
			if (!N.length) return;
			e.preventDefault(), z(P, e);
			return;
		}
		let t = {
			ArrowDown: 1,
			ArrowUp: -1,
			PageDown: Ee,
			PageUp: -8
		}[e.key];
		if (!t || !N.length) return;
		e.preventDefault();
		let n = N.findIndex(({ item: e }) => e === P), r = N.length - 1, i = Math.abs(t) === 1 ? (n + t + N.length) % N.length : Math.min(r, Math.max(0, n + t));
		I.current = !0, M({
			id: N[i].item.id,
			query: O
		});
	}, V = A.length > 0, H = !V && !g && O.trim() !== "", U = `${w}-list`, G = A.map(({ item: e, spans: t }, n) => /* @__PURE__ */ p("div", {
		id: `${w}-${n}`,
		role: "option",
		"aria-selected": n === F,
		"aria-disabled": e.disabled || void 0,
		className: "glass-command__option",
		onPointerMove: () => !e.disabled && e !== P && M({
			id: e.id,
			query: O
		}),
		onMouseDown: (e) => e.preventDefault(),
		onClick: (t) => z(e, t),
		children: [
			e.icon,
			/* @__PURE__ */ f(Te, {
				text: e.label,
				spans: t
			}),
			e.hint != null && /* @__PURE__ */ f("span", {
				className: "glass-command__hint",
				children: e.hint
			})
		]
	}, e.id)), K = A.reduce((e, { item: t }, n) => {
		let r = e[e.length - 1];
		return r && r.name === t.group ? r.rows.push(G[n]) : e.push({
			name: t.group,
			rows: [G[n]]
		}), e;
	}, []);
	return /* @__PURE__ */ p("div", {
		className: h("glass-command", C),
		children: [
			/* @__PURE__ */ f(W, {
				ref: S,
				size: "lg",
				type: "text",
				role: "combobox",
				"aria-label": n,
				"aria-expanded": V,
				"aria-controls": V ? U : void 0,
				"aria-autocomplete": "list",
				"aria-activedescendant": F < 0 ? void 0 : `${w}-${F}`,
				placeholder: r,
				autoComplete: "off",
				autoCapitalize: "none",
				autoCorrect: "off",
				spellCheck: !1,
				enterKeyHint: "go",
				value: O,
				onChange: (e) => R(e.target.value),
				onKeyDown: B,
				leading: g ? /* @__PURE__ */ f("span", {
					className: "glass-spinner",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ f(Ce, {}),
				trailing: x,
				className: "glass-command__field"
			}),
			/* @__PURE__ */ f("p", {
				role: "status",
				className: "glass-sr-only",
				children: O.trim() && !g && V ? y(k.length) : ""
			}),
			V && /* @__PURE__ */ p("div", {
				ref: T,
				id: U,
				role: "listbox",
				"aria-label": n,
				"aria-busy": g || void 0,
				className: "glass-command__list",
				children: [/* @__PURE__ */ f("span", {
					className: "glass-command__cursor",
					role: "presentation"
				}), K.map((e, t) => e.name ? /* @__PURE__ */ p("div", {
					role: "group",
					"aria-labelledby": `${w}-g${t}`,
					className: "glass-command__group",
					children: [/* @__PURE__ */ f("div", {
						id: `${w}-g${t}`,
						role: "presentation",
						className: "glass-command__heading",
						children: e.name
					}), e.rows]
				}, e.name) : /* @__PURE__ */ f("div", {
					role: "presentation",
					className: "glass-command__group",
					children: e.rows
				}, `rows-${t}`))]
			}),
			k.length > v && /* @__PURE__ */ p("p", {
				className: "glass-command__note",
				children: [
					"The first ",
					v,
					" of ",
					k.length,
					". Keep typing to narrow them down."
				]
			}),
			H && /* @__PURE__ */ f("div", {
				role: "status",
				className: "glass-command__empty",
				children: typeof _ == "function" ? _(O) : _ ?? /* @__PURE__ */ p(d, { children: [
					"Nothing matches “",
					O.trim(),
					"”."
				] })
			}),
			b != null && /* @__PURE__ */ f("div", {
				className: "glass-command__footer",
				children: b
			})
		]
	});
}, Oe = ({ open: e, onClose: t, onOpen: n, onSelect: r, className: a, ...o }) => {
	let s = c(null), l = J(s, {
		open: e,
		onClose: t,
		dismissible: !0,
		initialFocus: ".glass-command__field input"
	}), u = c(void 0);
	i(() => {
		u.current = e ? t : n;
	});
	let d = !!n;
	return i(() => {
		if (!d) return;
		let e = (e) => {
			e.defaultPrevented || e.repeat || e.altKey || e.shiftKey || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k" || (e.preventDefault(), u.current?.());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [d]), /* @__PURE__ */ f("dialog", {
		ref: s,
		"aria-label": o.label,
		className: h("glass-dialog glass-command-dialog", a),
		...l,
		children: /* @__PURE__ */ f(k, {
			intensity: "strong",
			padding: "none",
			className: "glass-dialog__panel",
			children: e && /* @__PURE__ */ f(De, {
				...o,
				onSelect: (e, n) => {
					t(), r?.(e, n);
				},
				trailing: /* @__PURE__ */ p("button", {
					type: "button",
					className: "glass-command__close",
					"aria-label": "Close",
					onClick: t,
					children: [/* @__PURE__ */ f("kbd", {
						className: "glass-kbd",
						children: "Esc"
					}), /* @__PURE__ */ f("svg", {
						viewBox: "0 0 20 20",
						fill: "none",
						"aria-hidden": "true",
						children: /* @__PURE__ */ f("path", {
							d: "M5.5 5.5l9 9M14.5 5.5l-9 9",
							stroke: "currentColor",
							strokeWidth: "1.6",
							strokeLinecap: "round"
						})
					})]
				})
			})
		})
	});
}, X = 8, Z = 8, ke = ({ trigger: t, children: n, placement: r = "bottom-start", padded: o = !1, onOpenChange: s, "aria-label": l, className: u }) => {
	let m = `glass-popover-${a().replace(/[^\w-]/g, "")}`, _ = c(null), v = c(null), y = c(s);
	i(() => {
		y.current = s;
	}), i(() => {
		let e = _.current;
		if (!e) return;
		let [t, n = "center"] = r.split("-"), i = (r = !1) => {
			let i = v.current?.getBoundingClientRect();
			if (!i) return;
			let { clientWidth: a, clientHeight: o } = document.documentElement, s = t === "top" !== r;
			Object.assign(e.style, {
				top: "",
				bottom: "",
				left: "",
				right: "",
				translate: ""
			}), s ? e.style.bottom = `${o - i.top + X}px` : e.style.top = `${i.bottom + X}px`, n === "start" ? e.style.left = `${i.left}px` : n === "end" ? e.style.right = `${a - i.right}px` : (e.style.left = `${i.left + i.width / 2}px`, e.style.translate = "-50% 0");
		}, a = () => {
			i();
			let { clientWidth: n, clientHeight: r } = document.documentElement, a = e.getBoundingClientRect(), o = v.current?.getBoundingClientRect();
			o && (a.bottom > r - Z || a.top < Z) && (t === "top" ? r - o.bottom - X - Z : o.top - X - Z) >= a.height && (i(!0), a = e.getBoundingClientRect()), (a.left < Z || a.right > n - Z) && Object.assign(e.style, {
				right: "",
				translate: "",
				left: `${Math.max(Z, Math.min(a.left, n - Z - a.width))}px`
			});
		}, o = (e) => {
			e.newState === "open" && i();
		}, s = (t) => {
			let n = t.newState === "open";
			y.current?.(n), n ? (a(), e.querySelector("[role=\"menuitem\"]")?.focus({ preventScroll: !0 }), window.addEventListener("scroll", a, {
				passive: !0,
				capture: !0
			}), window.addEventListener("resize", a)) : (window.removeEventListener("scroll", a, { capture: !0 }), window.removeEventListener("resize", a));
		};
		return e.addEventListener("beforetoggle", o), e.addEventListener("toggle", s), () => {
			e.removeEventListener("beforetoggle", o), e.removeEventListener("toggle", s), window.removeEventListener("scroll", a, { capture: !0 }), window.removeEventListener("resize", a);
		};
	}, [r]);
	let b = () => _.current?.hidePopover(), x = t.props;
	return /* @__PURE__ */ p(d, { children: [e(t, {
		popoverTarget: m,
		ref: g(x.ref, v)
	}), /* @__PURE__ */ f(k, {
		ref: _,
		id: m,
		popover: "auto",
		"aria-label": l,
		intensity: "strong",
		padding: "none",
		radius: "card",
		className: h("glass-popover", o && "glass-popover--padded", u),
		children: typeof n == "function" ? n(b) : n
	})] });
}, Ae = "[role=\"menuitem\"]:not([disabled]):not([aria-disabled=\"true\"])", je = ({ className: e, onKeyDown: t, ...n }) => /* @__PURE__ */ f("div", {
	role: "menu",
	className: h("glass-menu", e),
	onKeyDown: (e) => {
		t?.(e);
		let n = [...e.currentTarget.querySelectorAll(Ae)];
		if (!n.length || ![
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) return;
		e.preventDefault();
		let r = n.indexOf(document.activeElement);
		n[{
			ArrowDown: (r + 1) % n.length,
			ArrowUp: r <= 0 ? n.length - 1 : r - 1,
			Home: 0,
			End: n.length - 1
		}[e.key]]?.focus();
	},
	...n
}), Me = ({ as: e, icon: t, hint: n, danger: r = !1, className: i, children: a, ...o }) => {
	let s = e ?? "button";
	return /* @__PURE__ */ p(s, {
		role: "menuitem",
		type: s === "button" ? "button" : void 0,
		className: h("glass-menu__item", r && "glass-menu__item--danger", i),
		...o,
		children: [
			t,
			/* @__PURE__ */ f("span", { children: a }),
			n != null && /* @__PURE__ */ f("span", {
				className: "glass-menu__hint",
				children: n
			})
		]
	});
}, Ne = (e) => e.split(/\s+/).filter(Boolean).slice(0, 2).map((e) => e[0].toUpperCase()).join(""), Pe = (e) => [...e].reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 360, 7), Fe = ({ name: e, src: t, size: n = "md", className: r, style: i, ...a }) => /* @__PURE__ */ f("span", {
	role: t ? void 0 : "img",
	"aria-label": t ? void 0 : e,
	className: h("glass-avatar", n !== "md" && `glass-avatar--${n}`, r),
	style: {
		"--avatar-hue": Pe(e),
		...i
	},
	...a,
	children: t ? /* @__PURE__ */ f("img", {
		src: t,
		alt: e
	}) : Ne(e)
}), Ie = ({ tone: e = "neutral", dot: t = !1, className: n, children: r, ...i }) => /* @__PURE__ */ p("span", {
	className: h("glass-badge", `glass-badge--${e}`, n),
	...i,
	children: [t && /* @__PURE__ */ f("span", {
		"aria-hidden": "true",
		className: "glass-badge__dot"
	}), r]
}), Le = ({ className: e, ...t }) => /* @__PURE__ */ f("kbd", {
	className: h("glass-kbd", e),
	...t
}), Re = ({ label: e, orientation: t = "horizontal", className: n }) => t === "vertical" ? /* @__PURE__ */ f("div", {
	role: "separator",
	"aria-orientation": "vertical",
	className: h("glass-divider glass-divider--vertical", n)
}) : e == null ? /* @__PURE__ */ f("hr", { className: h("glass-divider", n) }) : /* @__PURE__ */ f("div", {
	role: "separator",
	className: h("glass-divider glass-divider--labelled", n),
	children: e
}), Q = (e, t) => e[t], ze = (e) => e == null || e === "" || typeof e == "number" && Number.isNaN(e), Be = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
}), Ve = (e, t) => {
	if (typeof e == "string" && typeof t == "string") return Be.compare(e, t);
	let [n, r] = [e, t].map((e) => e instanceof Date ? e.getTime() : e);
	return n < r ? -1 : +(n > r);
}, He = (e, t, n) => {
	if (!t) return e;
	let r = t.value ?? ((e) => Q(e, t.key)), i = n === "asc" ? 1 : -1;
	return e.map((e) => ({
		row: e,
		value: r(e)
	})).sort((e, t) => {
		let [n, r] = [ze(e.value), ze(t.value)];
		return n || r ? Number(n) - Number(r) : i * Ve(e.value, t.value);
	}).map(({ row: e }) => e);
}, Ue = () => /* @__PURE__ */ f("svg", {
	viewBox: "0 0 12 12",
	fill: "none",
	"aria-hidden": "true",
	className: "glass-table__arrow",
	children: /* @__PURE__ */ f("path", {
		d: "M6 2.5v7M3 6.5l3 3 3-3",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), We = ({ columns: e, rows: t, rowKey: n, caption: r, hideCaption: o = !1, rowHeader: s = e[0]?.key, defaultSort: u, sort: d, onSortChange: m, presorted: g = !1, size: v = "md", maxHeight: y, narrow: b = "scroll", loading: x = !1, empty: S = "Nothing here yet.", rowProps: C, className: w, style: T, ref: E, ...D }) => {
	let O = a(), k = c(null), A = _(k, E), [j, M] = l(u ?? null), N = d === void 0 ? j : d, P = e.find((e) => e.key === N?.key), F = g || !N ? t : He(t, P, N.direction), I = (e) => typeof n == "function" ? n(e) : Q(e, n), L = (e) => {
		let t = e.sortable === "desc" ? "desc" : "asc", n = N?.key === e.key ? N.direction === "asc" ? "desc" : "asc" : t, r = {
			key: e.key,
			direction: n
		};
		d === void 0 && M(r), m?.(r);
	};
	i(() => {
		let e = k.current;
		if (!e) return;
		let t = () => {
			let t = e.scrollWidth - e.clientWidth, n = Math.abs(e.scrollLeft);
			e.dataset.more = t > 1 ? h(n > 1 && "start", n < t - 1 && "end") : "", t > 1 || e.scrollHeight - e.clientHeight > 1 ? e.tabIndex = 0 : e.removeAttribute("tabindex");
		};
		t(), e.addEventListener("scroll", t, { passive: !0 });
		let n = typeof ResizeObserver > "u" ? null : new ResizeObserver(t);
		return n?.observe(e), e.firstElementChild && n?.observe(e.firstElementChild), () => {
			e.removeEventListener("scroll", t), n?.disconnect();
		};
	}, []);
	let R = x ? typeof x == "number" ? x : Math.min(t.length || 5, 10) : 0, z = (e) => e.align && e.align !== "start" ? e.align : void 0;
	return /* @__PURE__ */ f("div", {
		ref: A,
		role: "region",
		"aria-labelledby": `${O}-caption`,
		"aria-busy": x ? !0 : void 0,
		className: h("glass-table-region", y !== void 0 && "glass-table-region--held", b === "stack" && "glass-table-region--stack", w),
		style: {
			...y !== void 0 && { maxHeight: y },
			...T
		},
		...D,
		children: /* @__PURE__ */ p("table", {
			role: "table",
			className: h("glass-table", v === "sm" && "glass-table--sm"),
			children: [
				/* @__PURE__ */ f("caption", {
					id: `${O}-caption`,
					className: o ? "glass-sr-only" : void 0,
					children: r
				}),
				/* @__PURE__ */ f("thead", {
					role: "rowgroup",
					children: /* @__PURE__ */ f("tr", {
						role: "row",
						children: e.map((e) => {
							let t = N?.key === e.key;
							return /* @__PURE__ */ f("th", {
								scope: "col",
								role: "columnheader",
								"data-align": z(e),
								"aria-sort": t ? N.direction === "asc" ? "ascending" : "descending" : void 0,
								style: e.width ? { width: e.width } : void 0,
								children: e.sortable ? /* @__PURE__ */ p("button", {
									type: "button",
									className: "glass-table__sort",
									onClick: () => L(e),
									children: [e.header, /* @__PURE__ */ f(Ue, {})]
								}) : e.header
							}, e.key);
						})
					})
				}),
				/* @__PURE__ */ p("tbody", {
					role: "rowgroup",
					children: [R > 0 ? Array.from({ length: R }, (t, n) => /* @__PURE__ */ f("tr", {
						role: "row",
						"aria-hidden": "true",
						className: "glass-table__placeholder",
						children: e.map((e, t) => /* @__PURE__ */ f("td", {
							role: "cell",
							"data-align": z(e),
							children: /* @__PURE__ */ f("span", { style: { "--_w": `${[
								62,
								78,
								48,
								70,
								55
							][(n * 2 + t) % 5]}%` } })
						}, e.key))
					}, n)) : F.map((t) => /* @__PURE__ */ f("tr", {
						role: "row",
						...C?.(t),
						children: e.map((e) => {
							let n = e.key === s;
							return /* @__PURE__ */ f(n ? "th" : "td", {
								role: n ? "rowheader" : "cell",
								scope: n ? "row" : void 0,
								"data-align": z(e),
								"data-label": typeof e.header == "string" ? e.header : void 0,
								children: e.cell ? e.cell(t) : Q(t, e.key)
							}, e.key);
						})
					}, I(t))), !R && !t.length && /* @__PURE__ */ f("tr", {
						role: "row",
						className: "glass-table__empty",
						children: /* @__PURE__ */ f("td", {
							role: "cell",
							colSpan: e.length,
							children: S
						})
					})]
				})
			]
		})
	});
}, Ge = () => () => {}, Ke = () => u(Ge, () => !0, () => !1), qe = {
	success: "M5 10.5l3.2 3.2L15 7",
	error: "M6.5 6.5l7 7M13.5 6.5l-7 7",
	info: "M10 6v.5M10 9.5V14"
}, Je = ({ open: e, onClose: t, duration: n = 4500, tone: r = "success", action: a, className: o, children: s }) => {
	let u = Ke(), d = c(t);
	i(() => {
		d.current = t;
	});
	let g = !!t, [_, v] = l({
		pointer: !1,
		focus: !1
	});
	!e && (_.pointer || _.focus) && v({
		pointer: !1,
		focus: !1
	});
	let y = _.pointer || _.focus;
	i(() => {
		if (!e || !n || !g || y) return;
		let t = setTimeout(() => d.current?.(), n);
		return () => clearTimeout(t);
	}, [
		e,
		n,
		g,
		y
	]);
	let b = /* @__PURE__ */ p("div", {
		role: r === "error" ? "alert" : "status",
		"aria-live": r === "error" ? "assertive" : "polite",
		"data-open": e,
		onPointerEnter: () => e && v((e) => ({
			...e,
			pointer: !0
		})),
		onPointerLeave: () => e && v((e) => ({
			...e,
			pointer: !1
		})),
		onFocus: () => e && v((e) => ({
			...e,
			focus: !0
		})),
		onBlur: () => e && v((e) => ({
			...e,
			focus: !1
		})),
		className: h("glass-toast", r !== "success" && `glass-toast--${r}`, o),
		children: [
			/* @__PURE__ */ f("span", {
				className: "glass-toast__icon",
				"aria-hidden": "true",
				children: /* @__PURE__ */ f("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 20 20",
					fill: "none",
					children: /* @__PURE__ */ f("path", {
						d: qe[r],
						stroke: "currentColor",
						strokeWidth: "1.8",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}),
			/* @__PURE__ */ f("span", {
				className: "glass-toast__message",
				children: e ? s : null
			}),
			e && a && /* @__PURE__ */ f("span", {
				className: "glass-toast__action",
				children: a
			})
		]
	});
	return u ? m(b, document.body) : null;
}, Ye = (e, t) => `${Math.round(e / t * 100)}%`, Xe = ({ value: e, max: t = 100, label: n, showValue: r = !0, format: i = Ye, size: o = "md", className: s, wrapperClassName: c, style: l, ...u }) => {
	let d = a(), m = e !== void 0, g = Number.isFinite(t) && t > 0 ? t : 100, _ = m ? Math.min(g, Math.max(0, e)) : 0, v = /* @__PURE__ */ f("div", {
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": g,
		"aria-valuenow": m ? _ : void 0,
		"aria-valuetext": m ? i(_, g) : void 0,
		"aria-labelledby": n == null ? void 0 : d,
		className: h("glass-progress", o !== "md" && `glass-progress--${o}`, !m && "glass-progress--indeterminate", s),
		style: {
			"--value": _ / g,
			...l
		},
		...u,
		children: /* @__PURE__ */ f("div", { className: "glass-progress__bar" })
	});
	return n == null ? v : /* @__PURE__ */ p("div", {
		className: h("glass-progress-field", c),
		children: [/* @__PURE__ */ p("div", {
			className: "glass-progress-field__head",
			children: [/* @__PURE__ */ f("span", {
				id: d,
				children: n
			}), r && m && /* @__PURE__ */ f("span", {
				className: "glass-progress-field__value",
				children: i(_, g)
			})]
		}), v]
	});
}, Ze = ({ summary: e, className: t, children: n, ...r }) => /* @__PURE__ */ p("details", {
	className: h("glass-disclosure", t),
	...r,
	children: [/* @__PURE__ */ f("summary", { children: e }), /* @__PURE__ */ f("div", {
		className: "glass-disclosure__body",
		children: n
	})]
}), $ = (e, t, n) => ({
	...e !== void 0 && { "--glass-gap": v(e) },
	...Object.fromEntries(Object.entries(n ?? {}).filter(([, e]) => e !== void 0)),
	...t
}), Qe = ({ as: e, width: t = "default", className: n, ...r }) => /* @__PURE__ */ f(e ?? "div", {
	className: h("glass-container", t !== "default" && `glass-container--${t}`, n),
	...r
}), $e = ({ as: e, gap: t, className: n, style: r, ...i }) => /* @__PURE__ */ f(e ?? "div", {
	className: h("glass-stack", n),
	style: $(t, r),
	...i
}), et = {
	start: void 0,
	center: "center",
	end: "flex-end",
	between: "space-between"
}, tt = ({ as: e, gap: t, justify: n = "start", className: r, style: i, ...a }) => /* @__PURE__ */ f(e ?? "div", {
	className: h("glass-cluster", r),
	style: $(t, {
		justifyContent: et[n],
		...i
	}),
	...a
}), nt = ({ as: e, gap: t, min: n, className: r, style: i, ...a }) => /* @__PURE__ */ f(e ?? "div", {
	className: h("glass-grid", r),
	style: $(t, i, { "--glass-min": n }),
	...a
}), rt = ({ as: e, gap: t, side: n, sideAt: r = "start", className: i, style: a, ...o }) => /* @__PURE__ */ f(e ?? "div", {
	className: h("glass-split", r === "end" && "glass-split--end", i),
	style: $(t, a, { "--glass-side": n }),
	...o
});
//#endregion
export { y as GLASS_DEFAULTS, j as GLASS_MOTIONS, A as GLASS_PALETTES, E as GLASS_REST, N as GLASS_SHAPES, M as GLASS_TEXTURES, Fe as GlassAvatar, L as GlassBackdrop, Ie as GlassBadge, R as GlassButton, te as GlassCheckbox, tt as GlassCluster, De as GlassCommand, Oe as GlassCommandDialog, Qe as GlassContainer, ue as GlassDialog, Ze as GlassDisclosure, Re as GlassDivider, ge as GlassDrawer, H as GlassField, nt as GlassGrid, W as GlassInput, Le as GlassKbd, je as GlassMenu, Me as GlassMenuItem, ce as GlassNav, k as GlassPanel, ke as GlassPopover, Xe as GlassProgress, w as GlassProvider, ne as GlassRadio, se as GlassSegmented, K as GlassSelect, ie as GlassSlider, rt as GlassSplit, $e as GlassStack, re as GlassSwitch, We as GlassTable, G as GlassTextarea, Je as GlassToast, h as cx, C as glassVars, T as useGlass, B as useGlassField, q as useGlassIndicator, D as useGlassPointer, O as useGlassReveal };
