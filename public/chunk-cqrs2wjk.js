import {
  Link
} from "./chunk-c93s5nvc.js";
import {
  PageTransition_default
} from "./chunk-5ydy95gs.js";
import {
  PanelsTopLeft,
  Rocket,
  Shield,
  Zap,
  __toESM,
  require_jsx_dev_runtime
} from "./chunk-b44tegmk.js";

// src/client/pages/dashboard/Home.tsx
var jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
var Home = () => {
  return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(PageTransition_default, {
    children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
      className: "container-custom py-20",
      children: [
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("section", {
          className: "text-center mb-20",
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h1", {
              className: "text-6xl font-black mb-6 tracking-tight leading-tight",
              children: [
                "Modern Fullstack ",
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("br", {}, undefined, false, undefined, this),
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("span", {
                  className: "text-brand",
                  children: "Powered by Bun"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("p", {
              className: "text-xl text-text-dim max-w-2xl mx-auto mb-10",
              children: "A high-performance boilerplate with Elysia, React, Drizzle, and Tailwind v4. Ready for scale, out of the box."
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
              className: "flex justify-center gap-4",
              children: [
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV(Link, {
                  to: "/users",
                  className: "btn-primary text-lg px-8 py-3",
                  children: "Explore Demo"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("a", {
                  href: "https://bun.sh",
                  target: "_blank",
                  className: "bg-surface hover:bg-slate-700 border border-slate-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-200",
                  children: "Learn More"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
          className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6",
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV(FeatureCard, {
              icon: /* @__PURE__ */ jsx_dev_runtime.jsxDEV(Zap, {
                className: "text-yellow-400"
              }, undefined, false, undefined, this),
              title: "Fast",
              desc: "Bun native runtime and bundler for sub-second builds."
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV(FeatureCard, {
              icon: /* @__PURE__ */ jsx_dev_runtime.jsxDEV(Rocket, {
                className: "text-brand"
              }, undefined, false, undefined, this),
              title: "Modern",
              desc: "Tailwind v4, React Router, and ElysiaJS."
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV(FeatureCard, {
              icon: /* @__PURE__ */ jsx_dev_runtime.jsxDEV(Shield, {
                className: "text-indigo-400"
              }, undefined, false, undefined, this),
              title: "Type Safe",
              desc: "End-to-end type safety with TypeScript and Drizzle."
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV(FeatureCard, {
              icon: /* @__PURE__ */ jsx_dev_runtime.jsxDEV(PanelsTopLeft, {
                className: "text-emerald-400"
              }, undefined, false, undefined, this),
              title: "Scalable",
              desc: "Optimized for growth with clean architecture."
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
};
var FeatureCard = ({
  icon,
  title,
  desc
}) => /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
  className: "card-custom hover:border-brand/50 transition-colors group cursor-default",
  children: [
    /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
      className: "mb-4 text-3xl group-hover:scale-110 transition-transform duration-300",
      children: icon
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h3", {
      className: "text-xl font-bold mb-2",
      children: title
    }, undefined, false, undefined, this),
    /* @__PURE__ */ jsx_dev_runtime.jsxDEV("p", {
      className: "text-text-dim text-sm leading-relaxed",
      children: desc
    }, undefined, false, undefined, this)
  ]
}, undefined, true, undefined, this);
var Home_default = Home;
export {
  Home_default as default
};
