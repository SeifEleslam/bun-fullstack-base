import React, { type ReactNode, useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  Equal,
  Home,
  LayoutGrid,
  Store,
  Users,
  Settings,
  Search,
  ChevronDown,
  UserCircle,
  Bell,
  LogOut,
  Heart,
} from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const el = dropdownRef.current;
      const target = e.target as Node | null;
      if (el && target && !el.contains(target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const iconClass = "inline-block size-6 group-hover:scale-110 group-active:scale-100";
  const tooltipClass =
    "pointer-events-none absolute -end-2 hidden scale-90 -rotate-12 rounded-md bg-zinc-700/90 px-2 py-1 text-xs text-nowrap text-white opacity-0 backdrop-blur-sm transition duration-150 ease-out group-hover:translate-x-full group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 sm:block rtl:group-hover:-translate-x-full";

  return (
    <div>
      <div
        id="page-container"
        className="mx-auto flex min-h-screen w-full min-w-80 flex-col bg-zinc-900 pb-24 sm:ps-24 sm:pb-0"
      >
        {/* Sidebar */}
        <nav
          id="page-sidebar"
          className="fixed start-0 end-0 top-auto bottom-0 z-50 flex items-center border-t border-zinc-800/75 bg-[#141417] sm:end-auto sm:top-0 sm:w-24 sm:flex-col sm:border-e sm:border-t-0 sm:pt-4"
          aria-label="Main Sidebar Navigation"
        >
          <NavLink
            to="/"
            className="group hidden size-10 items-center justify-center rounded-full text-teal-500 hover:bg-zinc-800/50 hover:text-teal-300 sm:flex sm:size-14"
          >
            <Equal className={iconClass} aria-hidden />
          </NavLink>

          <div className="flex grow flex-row items-center justify-center gap-3 p-4 sm:flex-col">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `group relative flex size-10 items-center justify-center rounded-full sm:size-14 ${
                  isActive ? "bg-teal-500 text-white" : "text-zinc-400 hover:bg-zinc-800/75 hover:text-white"
                }`
              }
            >
              <span className={tooltipClass}>Home</span>
              <Home className={iconClass} aria-hidden />
            </NavLink>
            <a
              href="#"
              className="group relative flex size-10 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-800/75 hover:text-white sm:size-14"
              onClick={(e) => e.preventDefault()}
            >
              <span className={tooltipClass}>Library</span>
              <LayoutGrid className={iconClass} aria-hidden />
            </a>
            <a
              href="#"
              className="group relative flex size-10 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-800/75 hover:text-white sm:size-14"
              onClick={(e) => e.preventDefault()}
            >
              <span className={tooltipClass}>Store</span>
              <Store className={iconClass} aria-hidden />
            </a>
            <a
              href="#"
              className="group relative flex size-10 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-800/75 hover:text-white sm:size-14"
              onClick={(e) => e.preventDefault()}
            >
              <span className={tooltipClass}>Community</span>
              <Users className={iconClass} aria-hidden />
            </a>
            <a
              href="#"
              className="group relative flex size-10 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-800/75 hover:text-white sm:size-14"
              onClick={(e) => e.preventDefault()}
            >
              <span className={tooltipClass}>Settings</span>
              <Settings className={iconClass} aria-hidden />
            </a>
          </div>
        </nav>

        {/* Header */}
        <header id="page-header" className="z-1 flex flex-none items-center">
          <div className="container mx-auto px-4 lg:px-8 xl:max-w-7xl">
            <div className="flex justify-between py-10">
              <div className="flex items-center gap-2 lg:gap-6">
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="w-48 sm:w-72 lg:w-96"
                >
                  <div className="relative">
                    <div className="absolute start-0 top-0 bottom-0 flex w-14 items-center justify-center">
                      <Search className="size-5 text-zinc-500" aria-hidden />
                    </div>
                    <input
                      type="text"
                      className="block w-full rounded-full border-transparent bg-zinc-800 py-3 ps-12 pe-5 text-sm leading-5 text-zinc-200 placeholder:text-zinc-400 hover:border-transparent focus:border-transparent focus:ring-3 focus:ring-zinc-500/50"
                      id="search"
                      name="search"
                      placeholder="Search..."
                    />
                  </div>
                </form>
              </div>

              <div className="flex items-center gap-2 lg:gap-4">
                <div className="relative inline-block" ref={dropdownRef}>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-zinc-500/10 px-3 py-2 text-sm leading-5 font-medium text-zinc-200 hover:bg-zinc-500/25 hover:text-white focus:ring-3 focus:ring-zinc-500/50 focus:outline-none"
                    id="dropdown-user"
                    aria-haspopup="true"
                    aria-expanded={userDropdownOpen}
                    onClick={() => setUserDropdownOpen((o) => !o)}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=160&h=160&auto=format&fit=crop"
                      alt="User Avatar"
                      className="inline-block size-8 rounded-full ring-2 ring-zinc-600"
                    />
                    <ChevronDown className="inline-block size-5 text-zinc-600" aria-hidden />
                  </button>

                  {userDropdownOpen && (
                    <div
                      role="menu"
                      aria-labelledby="dropdown-user"
                      className="absolute end-0 z-50 mt-2 w-48 origin-top-right rounded-sm shadow-xl"
                    >
                      <div className="flex flex-col gap-2 rounded-2xl bg-zinc-800/90 px-3 py-4 ring-1 ring-black/5 backdrop-blur-sm">
                        <a
                          role="menuitem"
                          href="#"
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200"
                          onClick={(e) => e.preventDefault()}
                        >
                          <UserCircle className="inline-block size-5 text-zinc-600" aria-hidden />
                          <span>Profile</span>
                        </a>
                        <a
                          role="menuitem"
                          href="#"
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Bell className="inline-block size-5 text-zinc-600" aria-hidden />
                          <span>Notifications</span>
                        </a>
                        <a
                          role="menuitem"
                          href="#"
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Settings className="inline-block size-5 text-zinc-600" aria-hidden />
                          <span>Settings</span>
                        </a>
                        <button
                          type="button"
                          role="menuitem"
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-start text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200"
                        >
                          <LogOut className="inline-block size-5 text-zinc-600" aria-hidden />
                          <span>Log out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main nav */}
        <div className="container mx-auto px-4 lg:px-8 xl:max-w-7xl">
          <nav className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800/50 bg-zinc-800/25 p-5 lg:gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center md:text-lg ${
                  isActive
                    ? "text-white underline decoration-teal-400 decoration-2 underline-offset-8"
                    : "text-zinc-400 decoration-teal-800 decoration-2 underline-offset-8 hover:text-white hover:underline"
                }`
              }
            >
              Home
            </NavLink>
            <a
              href="#"
              className="flex items-center text-zinc-400 decoration-teal-800 decoration-2 underline-offset-8 hover:text-white hover:underline md:text-lg"
              onClick={(e) => e.preventDefault()}
            >
              Store
            </a>
            <a
              href="#"
              className="flex items-center text-zinc-400 decoration-teal-800 decoration-2 underline-offset-8 hover:text-white hover:underline md:text-lg"
              onClick={(e) => e.preventDefault()}
            >
              Library
            </a>
            <a
              href="#"
              className="flex items-center text-zinc-400 decoration-teal-800 decoration-2 underline-offset-8 hover:text-white hover:underline md:text-lg"
              onClick={(e) => e.preventDefault()}
            >
              Community
            </a>
          </nav>
        </div>

        {/* Page content */}
        <main id="page-content" className="flex max-w-full flex-auto flex-col">
          <div className="container mx-auto space-y-10 px-4 py-8 lg:space-y-16 lg:px-8 lg:py-16 xl:max-w-7xl">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer id="page-footer" className="flex grow-0 items-center border-t border-zinc-800">
          <div className="container mx-auto flex flex-col gap-2 px-4 py-10 text-center text-sm font-medium text-zinc-500 md:flex-row md:justify-between md:gap-0 md:text-start lg:px-8 xl:max-w-7xl">
            <div>© <span className="font-semibold">TailGame</span></div>
            <div className="inline-flex items-center justify-center">
              <span>Crafted with</span>
              <Heart className="mx-1 size-4 text-red-600" aria-hidden />
              <span>by{" "}
                <a
                  className="font-medium text-teal-400 transition hover:text-teal-500"
                  href="https://pixelcave.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  pixelcave
                </a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
