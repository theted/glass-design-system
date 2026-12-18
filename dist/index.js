import { cloneElement as e, createContext as t, useContext as n, useEffect as r, useId as i, useLayoutEffect as a, useMemo as o, useRef as s, useState as c, useSyncExternalStore as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import { createPortal as p } from "react-dom";
//#region src/utils.ts
var m = (...e) => e.filter(Boolean).join(" "), h = (...e) => (t) => {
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
}, g = (...e) => o(() => h(...e), e), _ = (e) => `var(--space-${e})`, v = {
	blur: 40,
	opacity: .66,
	glint: .6,
	sheen: .12,
	hue: 218,
	lightHue: 52,
	roundness: 1
}, y = t(v), b = {
	blur: (e) => ["--glass-blur", `${e}px`],
	opacity: (e) => ["--glass-opacity", String(e)],
	glint: (e) => ["--glass-glint", String(e)],
	sheen: (e) => ["--glass-sheen", String(e)],
	hue: (e) => ["--glass-hue", String(e)],
	lightHue: (e) => ["--light-hue", String(e)],
	roundness: (e) => ["--glass-roundness", String(e)]
}, x = (e) => Object.fromEntries(Object.keys(b).filter((t) => e[t] !== void 0).map((t) => b[t](e[t]))), ee = ({ children: e, className: t, style: r, ...i }) => {
	let a = n(y), { blur: s, opacity: c, glint: l, sheen: u, hue: f, lightHue: p, roundness: h } = i, g = o(() => ({
		blur: s ?? a.blur,
		opacity: c ?? a.opacity,
		glint: l ?? a.glint,
		sheen: u ?? a.sheen,
		hue: f ?? a.hue,
		lightHue: p ?? a.lightHue,
		roundness: h ?? a.roundness
	}), [
		s,
		c,
		l,
		u,
		f,
		p,
		h,
		a
	]);
	return /* @__PURE__ */ d(y.Provider, {
		value: g,
		children: /* @__PURE__ */ d("div", {
			className: m("glass-scope", t),
			style: {
				...x(i),
				...r
			},
			children: e
		})
	});
}, te = () => n(y), S = {
	x: .72,
	y: .18,
	angle: 45
}, C = (e, t = !0) => {
	r(() => {
		let n = e.current;
		if (!n || !t) return;
		let r = 0, i = S.angle, a = null, o = (e) => {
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
			a = null, s(S.x, S.y), o(S.angle);
		};
		return n.addEventListener("pointermove", l), n.addEventListener("pointerleave", u), () => {
			cancelAnimationFrame(r), n.removeEventListener("pointermove", l), n.removeEventListener("pointerleave", u);
		};
	}, [e, t]);
}, w = (e, t = !0) => {
	a(() => {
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
}, T = ({ as: e, intensity: t = "medium", padding: n = "md", radius: r, glow: i = !1, prism: a = !1, refract: o = !1, tilt: c = !1, reveal: l = !1, pointerLight: u = !0, className: f, ref: p, ...h }) => {
	let _ = e ?? "div", v = s(null), y = g(v, p);
	return C(v, u), w(v, l), /* @__PURE__ */ d(_, {
		ref: y,
		className: m("glass", t !== "medium" && `glass--${t}`, n !== "none" && `glass--pad-${n}`, r && `glass--radius-${r}`, i && "glass--glow", a && "glass--prism", o && "glass--refract", c && "glass--tilt", l && "glass--reveal", f),
		...h
	});
}, ne = [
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
], re = [
	"drift",
	"swirl",
	"breathe",
	"flow",
	"sway"
], E = [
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
], D = [
	"none",
	"orbs",
	"halos",
	"beams",
	"shards"
], O = (e) => {
	if (e === !1) return "glass-backdrop--still";
	if (!(e === !0 || e === "drift")) return `glass-backdrop--${e}`;
}, ie = ({ palette: e = "tide", motion: t = !0, speed: n, strength: r, texture: i = "none", shape: a = "none", fixed: o = !1, className: s, style: c }) => {
	let l = (typeof i == "string" ? [i] : i).filter((e) => e !== "none");
	return /* @__PURE__ */ f("div", {
		"aria-hidden": "true",
		className: m("glass-backdrop", e !== "tide" && `glass-backdrop--${e}`, O(t), ...l.map((e) => `glass-backdrop--${e}`), a !== "none" && `glass-backdrop--shape-${a}`, o && "glass-backdrop--fixed", s),
		style: {
			...n !== void 0 && { "--backdrop-speed": `${n}s` },
			...r !== void 0 && { "--backdrop-strength": r },
			...c
		},
		children: [Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ d("span", { className: "glass-backdrop__orb" }, t)), a !== "none" && Array.from({ length: 5 }, (e, t) => /* @__PURE__ */ d("i", { className: "glass-backdrop__shape" }, t))]
	});
}, k = ({ as: e, variant: t = "secondary", size: n = "md", pressed: r, loading: i = !1, icon: a = !1, block: o = !1, className: c, children: l, ref: p, ...h }) => {
	let _ = e ?? "button", v = _ === "button", y = s(null), b = g(y, p);
	return C(y), /* @__PURE__ */ d(_, {
		ref: b,
		type: v ? "button" : void 0,
		"aria-pressed": r,
		"aria-busy": i || void 0,
		className: m("glass-button", t !== "secondary" && `glass-button--${t}`, n !== "md" && `glass-button--${n}`, a && "glass-button--icon", o && "glass-button--block", c),
		...h,
		children: i ? /* @__PURE__ */ f(u, { children: [/* @__PURE__ */ d("span", {
			className: "glass-button__label",
			children: l
		}), /* @__PURE__ */ d("span", {
			className: "glass-spinner",
			"aria-hidden": "true"
		})] }) : l
	});
}, A = t(null), j = () => n(A), M = (e) => {
	let t = j(), n = e.invalid ?? t?.invalid;
	return {
		id: t?.id ?? e.id,
		required: e.required ?? t?.required,
		"aria-invalid": n || void 0,
		"aria-describedby": m(t?.describedBy, e["aria-describedby"]) || void 0
	};
}, N = ({ label: e, hint: t, error: n, required: r, optional: a, id: o, className: s, children: c }) => {
	let l = i(), u = o ?? `field-${l}`, p = t ? `${u}-hint` : void 0, h = n ? `${u}-error` : void 0;
	return /* @__PURE__ */ d(A.Provider, {
		value: {
			id: u,
			describedBy: m(p, h) || void 0,
			invalid: !!n,
			required: r
		},
		children: /* @__PURE__ */ f("div", {
			className: m("glass-field", s),
			children: [
				/* @__PURE__ */ f("label", {
					className: "glass-field__label",
					htmlFor: u,
					children: [e, a && /* @__PURE__ */ d("span", {
						className: "glass-field__optional",
						children: "Optional"
					})]
				}),
				c,
				t && /* @__PURE__ */ d("p", {
					id: p,
					className: "glass-field__hint",
					children: t
				}),
				n && /* @__PURE__ */ d("p", {
					id: h,
					className: "glass-field__error",
					children: n
				})
			]
		})
	});
}, P = (e, t) => t !== "md" && `${e}--${t}`, F = ({ size: e = "md", invalid: t, leading: n, trailing: r, className: i, style: a, ref: o, id: c, required: l, "aria-describedby": u, ...p }) => {
	let h = s(null), _ = g(h, o), v = M({
		id: c,
		invalid: t,
		required: l,
		"aria-describedby": u
	}), y = n != null || r != null, b = /* @__PURE__ */ d("input", {
		ref: _,
		className: m("glass-input", !y && P("glass-input", e), !y && i),
		style: y ? void 0 : a,
		...v,
		...p
	});
	return y ? /* @__PURE__ */ f("div", {
		className: m("glass-input-group", P("glass-input-group", e), i),
		style: a,
		onMouseDown: (e) => {
			e.target === h.current || e.target.closest("button, a, input, select, textarea") || (e.preventDefault(), h.current?.focus());
		},
		children: [
			n,
			b,
			r
		]
	}) : b;
}, I = ({ invalid: e, autoGrow: t = !1, className: n, id: r, required: i, "aria-describedby": a, ...o }) => {
	let s = M({
		id: r,
		invalid: e,
		required: i,
		"aria-describedby": a
	});
	return /* @__PURE__ */ d("textarea", {
		className: m("glass-input", t && "glass-input--auto", n),
		...s,
		...o
	});
}, L = ({ size: e = "md", invalid: t, className: n, id: r, required: i, "aria-describedby": a, ...o }) => {
	let s = M({
		id: r,
		invalid: t,
		required: i,
		"aria-describedby": a
	});
	return /* @__PURE__ */ d("select", {
		className: m("glass-input", P("glass-input", e), n),
		...s,
		...o
	});
}, R = (e, { label: t, description: n, wrapperClassName: r }) => t == null ? e : /* @__PURE__ */ f("label", {
	className: m("glass-check", r),
	children: [e, /* @__PURE__ */ f("span", {
		className: "glass-check__text",
		children: [/* @__PURE__ */ d("span", { children: t }), n != null && /* @__PURE__ */ d("span", {
			className: "glass-check__description",
			children: n
		})]
	})]
}), z = ({ label: e, description: t, invalid: n, wrapperClassName: r, indeterminate: i = !1, className: o, ref: c, ...l }) => {
	let u = s(null), f = g(u, c);
	return a(() => {
		u.current && (u.current.indeterminate = i);
	}, [i]), R(/* @__PURE__ */ d("input", {
		ref: f,
		type: "checkbox",
		"aria-invalid": n || void 0,
		className: m("glass-checkbox", o),
		...l
	}), {
		label: e,
		description: t,
		wrapperClassName: r
	});
}, B = ({ label: e, description: t, invalid: n, wrapperClassName: r, className: i, ...a }) => R(/* @__PURE__ */ d("input", {
	type: "radio",
	"aria-invalid": n || void 0,
	className: m("glass-checkbox", i),
	...a
}), {
	label: e,
	description: t,
	wrapperClassName: r
}), V = ({ checked: e, defaultChecked: t = !1, onChange: n, children: r, size: i = "md", block: a = !1, className: o, wrapperClassName: s, onClick: l, ...u }) => {
	let [p, h] = c(t), g = e ?? p, _ = /* @__PURE__ */ d("button", {
		type: "button",
		role: "switch",
		"aria-checked": g,
		className: m("glass-switch", i === "sm" && "glass-switch--sm", o),
		onClick: (t) => {
			l?.(t), !t.defaultPrevented && (e === void 0 && h(!g), n?.(!g));
		},
		...u,
		children: /* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			className: "glass-switch__thumb"
		})
	});
	return r == null ? _ : /* @__PURE__ */ f("label", {
		className: m("glass-switch-row", a && "glass-switch-row--block", s),
		children: [/* @__PURE__ */ d("span", { children: r }), _]
	});
}, H = ({ value: e, defaultValue: t, onChange: n, min: r = 0, max: i = 100, step: a = 1, label: o, showValue: s = !0, format: l = String, className: u, wrapperClassName: p, style: h, ...g }) => {
	let [_, v] = c(t ?? r), y = e ?? _, b = i === r ? 0 : (y - r) / (i - r) * 100, x = /* @__PURE__ */ d("input", {
		type: "range",
		min: r,
		max: i,
		step: a,
		value: y,
		onChange: (t) => {
			let r = Number(t.target.value);
			e === void 0 && v(r), n?.(r);
		},
		className: m("glass-slider", u),
		style: {
			"--fill": `${b}%`,
			...h
		},
		...g
	});
	return o == null ? x : /* @__PURE__ */ f("label", {
		className: m("glass-slider-field", p),
		children: [/* @__PURE__ */ f("span", {
			className: "glass-slider-field__head",
			children: [/* @__PURE__ */ d("span", { children: o }), s && /* @__PURE__ */ d("span", {
				className: "glass-slider-field__value",
				children: l(y)
			})]
		}), x]
	});
}, U = (e, t) => {
	a(() => {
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
}, W = {
	ArrowRight: 1,
	ArrowDown: 1,
	ArrowLeft: -1,
	ArrowUp: -1
}, G = (e) => typeof e == "string" ? {
	value: e,
	label: e
} : e, K = ({ options: e, value: t, onChange: n, size: r = "md", block: i = !1, className: a, "aria-label": o }) => {
	let c = s(null), l = e.map(G), u = Math.max(0, l.findIndex((e) => e.value === t));
	U(c, "[aria-checked=\"true\"]");
	let p = (e) => {
		let t = W[e.key];
		if (!t) return;
		e.preventDefault();
		let r = (u + t + l.length) % l.length;
		n(l[r].value), c.current?.querySelectorAll("[role=\"radio\"]")[r]?.focus();
	};
	return /* @__PURE__ */ f("div", {
		ref: c,
		role: "radiogroup",
		"aria-label": o,
		onKeyDown: p,
		className: m("glass-segmented", r === "sm" && "glass-segmented--sm", i && "glass-segmented--block", a),
		children: [/* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			className: "glass-indicator"
		}), l.map((e, t) => /* @__PURE__ */ d("button", {
			type: "button",
			role: "radio",
			"aria-checked": t === u,
			tabIndex: t === u ? 0 : -1,
			className: "glass-segmented__option",
			onClick: () => n(e.value),
			children: e.label
		}, e.value))]
	});
}, q = ({ size: e = "sm", className: t, children: n, ref: r, ...i }) => {
	let a = s(null), o = g(a, r);
	return U(a, "[aria-current]:not([aria-current=\"false\"])"), /* @__PURE__ */ f("nav", {
		ref: o,
		className: m("glass-nav", e === "md" && "glass-nav--lg", t),
		...i,
		children: [/* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			className: "glass-indicator"
		}), n]
	});
}, J = () => /* @__PURE__ */ d("svg", {
	viewBox: "0 0 20 20",
	fill: "none",
	"aria-hidden": "true",
	children: /* @__PURE__ */ d("path", {
		d: "M5.5 5.5l9 9M14.5 5.5l-9 9",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round"
	})
}), Y = ({ open: e, onClose: t, title: n, description: a, footer: o, size: c = "md", dismissible: l = !0, className: u, children: p }) => {
	let h = s(null), g = i(), _ = n == null ? void 0 : `${g}-title`, v = a == null ? void 0 : `${g}-description`;
	return r(() => {
		let t = h.current;
		t && (e && !t.open && (t.showModal(), t.querySelector("[data-autofocus], .glass-dialog__body :is(input, select, textarea):not([disabled], [type=\"hidden\"])")?.focus()), !e && t.open && t.close());
	}, [e]), r(() => {
		let e = h.current;
		if (!e) return;
		let n = (e) => {
			e.preventDefault(), l && t();
		};
		return e.addEventListener("cancel", n), () => e.removeEventListener("cancel", n);
	}, [l, t]), /* @__PURE__ */ d("dialog", {
		ref: h,
		"aria-labelledby": _,
		"aria-describedby": v,
		className: m("glass-dialog", c !== "md" && `glass-dialog--${c}`, u),
		onClick: (e) => {
			l && e.target === e.currentTarget && t();
		},
		children: /* @__PURE__ */ f(T, {
			intensity: "strong",
			padding: "none",
			className: "glass-dialog__panel",
			children: [
				(n != null || l) && /* @__PURE__ */ f("header", {
					className: "glass-dialog__header",
					children: [/* @__PURE__ */ f("div", {
						className: "glass-dialog__heading",
						children: [n != null && /* @__PURE__ */ d("h2", {
							id: _,
							className: "glass-dialog__title",
							children: n
						}), a != null && /* @__PURE__ */ d("p", {
							id: v,
							className: "glass-dialog__description",
							children: a
						})]
					}), l && /* @__PURE__ */ d(k, {
						variant: "ghost",
						size: "sm",
						icon: !0,
						"aria-label": "Close",
						onClick: t,
						children: /* @__PURE__ */ d(J, {})
					})]
				}),
				p != null && /* @__PURE__ */ d("div", {
					className: "glass-dialog__body",
					children: p
				}),
				o != null && /* @__PURE__ */ d("footer", {
					className: "glass-dialog__footer",
					children: o
				})
			]
		})
	});
}, X = 8, Z = 8, ae = ({ trigger: t, children: n, placement: a = "bottom-start", padded: o = !1, onOpenChange: c, "aria-label": l, className: p }) => {
	let g = `glass-popover-${i().replace(/[^\w-]/g, "")}`, _ = s(null), v = s(null), y = s(c);
	r(() => {
		y.current = c;
	}), r(() => {
		let e = _.current;
		if (!e) return;
		let [t, n = "center"] = a.split("-"), r = (r = !1) => {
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
		}, i = () => {
			r();
			let { clientWidth: n, clientHeight: i } = document.documentElement, a = e.getBoundingClientRect(), o = v.current?.getBoundingClientRect();
			o && (a.bottom > i - Z || a.top < Z) && (t === "top" ? i - o.bottom - X - Z : o.top - X - Z) >= a.height && (r(!0), a = e.getBoundingClientRect()), (a.left < Z || a.right > n - Z) && Object.assign(e.style, {
				right: "",
				translate: "",
				left: `${Math.max(Z, Math.min(a.left, n - Z - a.width))}px`
			});
		}, o = (e) => {
			e.newState === "open" && r();
		}, s = (t) => {
			let n = t.newState === "open";
			y.current?.(n), n ? (i(), e.querySelector("[role=\"menuitem\"]")?.focus({ preventScroll: !0 }), window.addEventListener("scroll", i, {
				passive: !0,
				capture: !0
			}), window.addEventListener("resize", i)) : (window.removeEventListener("scroll", i, { capture: !0 }), window.removeEventListener("resize", i));
		};
		return e.addEventListener("beforetoggle", o), e.addEventListener("toggle", s), () => {
			e.removeEventListener("beforetoggle", o), e.removeEventListener("toggle", s), window.removeEventListener("scroll", i, { capture: !0 }), window.removeEventListener("resize", i);
		};
	}, [a]);
	let b = () => _.current?.hidePopover(), x = t.props;
	return /* @__PURE__ */ f(u, { children: [e(t, {
		popoverTarget: g,
		ref: h(x.ref, v)
	}), /* @__PURE__ */ d(T, {
		ref: _,
		id: g,
		popover: "auto",
		"aria-label": l,
		intensity: "strong",
		padding: "none",
		radius: "card",
		className: m("glass-popover", o && "glass-popover--padded", p),
		children: typeof n == "function" ? n(b) : n
	})] });
}, oe = "[role=\"menuitem\"]:not([disabled]):not([aria-disabled=\"true\"])", se = ({ className: e, onKeyDown: t, ...n }) => /* @__PURE__ */ d("div", {
	role: "menu",
	className: m("glass-menu", e),
	onKeyDown: (e) => {
		t?.(e);
		let n = [...e.currentTarget.querySelectorAll(oe)];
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
			ArrowUp: (r - 1 + n.length) % n.length,
			Home: 0,
			End: n.length - 1
		}[e.key]]?.focus();
	},
	...n
}), ce = ({ as: e, icon: t, hint: n, danger: r = !1, className: i, children: a, ...o }) => {
	let s = e ?? "button";
	return /* @__PURE__ */ f(s, {
		role: "menuitem",
		type: s === "button" ? "button" : void 0,
		className: m("glass-menu__item", r && "glass-menu__item--danger", i),
		...o,
		children: [
			t,
			/* @__PURE__ */ d("span", { children: a }),
			n != null && /* @__PURE__ */ d("span", {
				className: "glass-menu__hint",
				children: n
			})
		]
	});
}, le = (e) => e.split(/\s+/).filter(Boolean).slice(0, 2).map((e) => e[0].toUpperCase()).join(""), ue = (e) => [...e].reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 360, 7), de = ({ name: e, src: t, size: n = "md", className: r, style: i, ...a }) => /* @__PURE__ */ d("span", {
	role: t ? void 0 : "img",
	"aria-label": t ? void 0 : e,
	className: m("glass-avatar", n !== "md" && `glass-avatar--${n}`, r),
	style: {
		"--avatar-hue": ue(e),
		...i
	},
	...a,
	children: t ? /* @__PURE__ */ d("img", {
		src: t,
		alt: e
	}) : le(e)
}), fe = ({ tone: e = "neutral", dot: t = !1, className: n, children: r, ...i }) => /* @__PURE__ */ f("span", {
	className: m("glass-badge", `glass-badge--${e}`, n),
	...i,
	children: [t && /* @__PURE__ */ d("span", {
		"aria-hidden": "true",
		className: "glass-badge__dot"
	}), r]
}), pe = ({ className: e, ...t }) => /* @__PURE__ */ d("kbd", {
	className: m("glass-kbd", e),
	...t
}), me = ({ label: e, orientation: t = "horizontal", className: n }) => t === "vertical" ? /* @__PURE__ */ d("div", {
	role: "separator",
	"aria-orientation": "vertical",
	className: m("glass-divider glass-divider--vertical", n)
}) : e == null ? /* @__PURE__ */ d("hr", { className: m("glass-divider", n) }) : /* @__PURE__ */ d("div", {
	role: "separator",
	className: m("glass-divider glass-divider--labelled", n),
	children: e
}), he = () => () => {}, ge = () => l(he, () => !0, () => !1), _e = {
	success: "M5 10.5l3.2 3.2L15 7",
	error: "M6.5 6.5l7 7M13.5 6.5l-7 7",
	info: "M10 6v.5M10 9.5V14"
}, ve = ({ open: e, onClose: t, duration: n = 4500, tone: i = "success", action: a, className: o, children: c }) => {
	let l = ge(), u = s(t);
	r(() => {
		u.current = t;
	});
	let h = !!t;
	r(() => {
		if (!e || !n || !h) return;
		let t = setTimeout(() => u.current?.(), n);
		return () => clearTimeout(t);
	}, [
		e,
		n,
		h
	]);
	let g = /* @__PURE__ */ f("div", {
		role: i === "error" ? "alert" : "status",
		"aria-live": i === "error" ? "assertive" : "polite",
		"data-open": e,
		className: m("glass-toast", i !== "success" && `glass-toast--${i}`, o),
		children: [
			/* @__PURE__ */ d("span", {
				className: "glass-toast__icon",
				"aria-hidden": "true",
				children: /* @__PURE__ */ d("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 20 20",
					fill: "none",
					children: /* @__PURE__ */ d("path", {
						d: _e[i],
						stroke: "currentColor",
						strokeWidth: "1.8",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}),
			/* @__PURE__ */ d("span", {
				className: "glass-toast__message",
				children: e ? c : null
			}),
			e && a && /* @__PURE__ */ d("span", {
				className: "glass-toast__action",
				children: a
			})
		]
	});
	return l ? p(g, document.body) : null;
}, ye = (e, t) => `${Math.round(e / t * 100)}%`, be = ({ value: e, max: t = 100, label: n, showValue: r = !0, format: a = ye, size: o = "md", className: s, wrapperClassName: c, style: l, ...u }) => {
	let p = i(), h = e !== void 0, g = Number.isFinite(t) && t > 0 ? t : 100, _ = h ? Math.min(g, Math.max(0, e)) : 0, v = /* @__PURE__ */ d("div", {
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": g,
		"aria-valuenow": h ? _ : void 0,
		"aria-valuetext": h ? a(_, g) : void 0,
		"aria-labelledby": n == null ? void 0 : p,
		className: m("glass-progress", o !== "md" && `glass-progress--${o}`, !h && "glass-progress--indeterminate", s),
		style: {
			"--value": _ / g,
			...l
		},
		...u,
		children: /* @__PURE__ */ d("div", { className: "glass-progress__bar" })
	});
	return n == null ? v : /* @__PURE__ */ f("div", {
		className: m("glass-progress-field", c),
		children: [/* @__PURE__ */ f("div", {
			className: "glass-progress-field__head",
			children: [/* @__PURE__ */ d("span", {
				id: p,
				children: n
			}), r && h && /* @__PURE__ */ d("span", {
				className: "glass-progress-field__value",
				children: a(_, g)
			})]
		}), v]
	});
}, xe = ({ summary: e, className: t, children: n, ...r }) => /* @__PURE__ */ f("details", {
	className: m("glass-disclosure", t),
	...r,
	children: [/* @__PURE__ */ d("summary", { children: e }), /* @__PURE__ */ d("div", {
		className: "glass-disclosure__body",
		children: n
	})]
}), Q = (e, t, n) => ({
	...e !== void 0 && { "--glass-gap": _(e) },
	...Object.fromEntries(Object.entries(n ?? {}).filter(([, e]) => e !== void 0)),
	...t
}), Se = ({ as: e, width: t = "default", className: n, ...r }) => /* @__PURE__ */ d(e ?? "div", {
	className: m("glass-container", t !== "default" && `glass-container--${t}`, n),
	...r
}), Ce = ({ as: e, gap: t, className: n, style: r, ...i }) => /* @__PURE__ */ d(e ?? "div", {
	className: m("glass-stack", n),
	style: Q(t, r),
	...i
}), $ = {
	start: void 0,
	center: "center",
	end: "flex-end",
	between: "space-between"
}, we = ({ as: e, gap: t, justify: n = "start", className: r, style: i, ...a }) => /* @__PURE__ */ d(e ?? "div", {
	className: m("glass-cluster", r),
	style: Q(t, {
		justifyContent: $[n],
		...i
	}),
	...a
}), Te = ({ as: e, gap: t, min: n, className: r, style: i, ...a }) => /* @__PURE__ */ d(e ?? "div", {
	className: m("glass-grid", r),
	style: Q(t, i, { "--glass-min": n }),
	...a
}), Ee = ({ as: e, gap: t, side: n, sideAt: r = "start", className: i, style: a, ...o }) => /* @__PURE__ */ d(e ?? "div", {
	className: m("glass-split", r === "end" && "glass-split--end", i),
	style: Q(t, a, { "--glass-side": n }),
	...o
});
//#endregion
export { v as GLASS_DEFAULTS, re as GLASS_MOTIONS, ne as GLASS_PALETTES, S as GLASS_REST, D as GLASS_SHAPES, E as GLASS_TEXTURES, de as GlassAvatar, ie as GlassBackdrop, fe as GlassBadge, k as GlassButton, z as GlassCheckbox, we as GlassCluster, Se as GlassContainer, Y as GlassDialog, xe as GlassDisclosure, me as GlassDivider, N as GlassField, Te as GlassGrid, F as GlassInput, pe as GlassKbd, se as GlassMenu, ce as GlassMenuItem, q as GlassNav, T as GlassPanel, ae as GlassPopover, be as GlassProgress, ee as GlassProvider, B as GlassRadio, K as GlassSegmented, L as GlassSelect, H as GlassSlider, Ee as GlassSplit, Ce as GlassStack, V as GlassSwitch, I as GlassTextarea, ve as GlassToast, m as cx, x as glassVars, te as useGlass, j as useGlassField, U as useGlassIndicator, C as useGlassPointer, w as useGlassReveal };
