import {
  Link
} from "./chunk-c93s5nvc.js";
import {
  PageTransition_default
} from "./chunk-5ydy95gs.js";
import {
  FileQuestionMark,
  MoveLeft,
  __toESM,
  require_jsx_dev_runtime
} from "./chunk-b44tegmk.js";

// src/client/pages/NotFound.tsx
var jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
var NotFound = () => {
  return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(PageTransition_default, {
    children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
      className: "container-custom flex flex-col items-center justify-center py-32 text-center",
      children: [
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
          className: "bg-surface p-8 rounded-full mb-8 ring-4 ring-brand/20",
          children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV(FileQuestionMark, {
            className: "w-20 h-20 text-brand animate-pulse"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h1", {
          className: "text-8xl font-black text-brand mb-4",
          children: "404"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h2", {
          className: "text-3xl font-bold mb-6",
          children: "Oops! Page not found"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("p", {
          className: "text-text-dim max-w-md mx-auto mb-10 leading-relaxed",
          children: "The page you're looking for doesn't exist or has been moved. Don't worry, even the fastest runtimes lose a packet sometimes."
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV(Link, {
          to: "/",
          className: "btn-primary flex items-center gap-2 px-8 py-3",
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV(MoveLeft, {
              className: "w-5 h-5"
            }, undefined, false, undefined, this),
            "Back to Safety"
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
};
var NotFound_default = NotFound;
export {
  NotFound_default as default
};
