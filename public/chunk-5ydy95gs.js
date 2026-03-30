import {
  __toESM,
  motion,
  require_jsx_dev_runtime
} from "./chunk-b44tegmk.js";

// src/client/components/shared/PageTransition.tsx
var jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
var PageTransition = ({ children }) => {
  return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(motion.div, {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 },
    transition: { duration: 0.3, ease: "easeOut" },
    children
  }, undefined, false, undefined, this);
};
var PageTransition_default = PageTransition;

export { PageTransition_default };
