import {
  PageTransition_default
} from "./chunk-5ydy95gs.js";
import {
  LoaderCircle,
  UserPlus,
  __toESM,
  require_jsx_dev_runtime,
  require_react
} from "./chunk-b44tegmk.js";

// src/client/pages/dashboard/UserList.tsx
var import_react = __toESM(require_react(), 1);
var jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
var UserList = () => {
  const [users, setUsers] = import_react.useState([]);
  const [loading, setLoading] = import_react.useState(true);
  import_react.useEffect(() => {
    fetch("/api/users").then((res) => res.json()).then((data) => {
      setUsers(data);
      setLoading(false);
    }).catch((err) => {
      console.error("Error fetching users:", err);
      setLoading(false);
    });
  }, []);
  return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(PageTransition_default, {
    children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
      className: "container-custom",
      children: [
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("header", {
          className: "mb-8 flex justify-between items-center",
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
              children: [
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h1", {
                  className: "text-4xl font-bold mb-2",
                  children: "User Management"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("p", {
                  className: "text-text-dim",
                  children: "Manage your application users effortlessly."
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("button", {
              className: "btn-primary flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV(UserPlus, {
                  className: "w-5 h-5"
                }, undefined, false, undefined, this),
                "Add User"
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("section", {
          className: "card-custom",
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("h2", {
              className: "text-2xl font-semibold mb-6",
              children: "Database Records"
            }, undefined, false, undefined, this),
            loading ? /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
              className: "flex items-center justify-center py-12 gap-2 text-text-dim",
              children: [
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV(LoaderCircle, {
                  className: "w-6 h-6 animate-spin text-brand"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsx_dev_runtime.jsxDEV("span", {
                  children: "Retrieving users..."
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsx_dev_runtime.jsxDEV("div", {
              className: "overflow-hidden",
              children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("table", {
                className: "w-full text-left",
                children: [
                  /* @__PURE__ */ jsx_dev_runtime.jsxDEV("thead", {
                    children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("tr", {
                      className: "border-b border-slate-700/50 text-text-dim text-sm",
                      children: [
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("th", {
                          className: "pb-3 px-2",
                          children: "ID"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("th", {
                          className: "pb-3 px-2",
                          children: "NAME"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("th", {
                          className: "pb-3 px-2",
                          children: "EMAIL"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsx_dev_runtime.jsxDEV("tbody", {
                    className: "divide-y divide-slate-700/50",
                    children: users.length > 0 ? users.map((user) => /* @__PURE__ */ jsx_dev_runtime.jsxDEV("tr", {
                      className: "hover:bg-slate-700/20 transition-colors",
                      children: [
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("td", {
                          className: "py-4 px-2 font-mono text-brand",
                          children: [
                            "#",
                            user.id
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("td", {
                          className: "py-4 px-2 font-medium",
                          children: user.name
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsx_dev_runtime.jsxDEV("td", {
                          className: "py-4 px-2 text-text-dim",
                          children: user.email
                        }, undefined, false, undefined, this)
                      ]
                    }, user.id, true, undefined, this)) : /* @__PURE__ */ jsx_dev_runtime.jsxDEV("tr", {
                      children: /* @__PURE__ */ jsx_dev_runtime.jsxDEV("td", {
                        colSpan: 3,
                        className: "py-12 text-center text-text-dim italic",
                        children: "No users found. Add some records to get started."
                      }, undefined, false, undefined, this)
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this)
  }, undefined, false, undefined, this);
};
var UserList_default = UserList;
export {
  UserList_default as default
};
