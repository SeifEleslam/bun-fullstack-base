import React, { useState, ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  LayoutGrid, 
  Store, 
  Users, 
  Settings, 
  Search, 
  ChevronDown, 
  UserCircle, 
  Bell, 
  Lock, 
  Equal,
  Heart
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <div id="page-container" className="mx-auto flex min-h-screen w-full min-w-80 flex-col bg-zinc-900 pb-24 sm:ps-24 sm:pb-0">
      
      {/* Page Sidebar */}
      <nav id="page-sidebar" className="fixed start-0 end-0 top-auto bottom-0 z-50 flex items-center border-t border-zinc-800/75 bg-[#141417] sm:end-auto sm:top-0 sm:w-24 sm:flex-col sm:border-e sm:border-t-0 sm:pt-4" aria-label="Main Sidebar Navigation">
        {/* Brand */}
        <a href="/" className="group hidden size-10 items-center justify-center rounded-full text-teal-500 hover:bg-zinc-800/50 hover:text-teal-300 sm:flex sm:size-14">
          <Equal className="inline-block size-6 group-hover:scale-110 group-active:scale-100 transition-transform" />
        </a>

        {/* Navigation */}
        <div className="flex grow flex-row items-center justify-center gap-3 p-4 sm:flex-col">
          <NavItem to="/" icon={<Home className="size-6" />} label="Home" />
          <NavItem to="/library" icon={<LayoutGrid className="size-6" />} label="Library" />
          <NavItem to="/store" icon={<Store className="size-6" />} label="Store" />
          <NavItem to="/community" icon={<Users className="size-6" />} label="Community" />
          <NavItem to="/settings" icon={<Settings className="size-6" />} label="Settings" />
        </div>
      </nav>

      {/* Page Header */}
      <header id="page-header" className="z-1 flex flex-none items-center">
        <div className="container mx-auto px-4 lg:px-8 xl:max-w-7xl">
          <div className="flex justify-between py-10">
            {/* Left Section - Search */}
            <div className="flex items-center gap-2 lg:gap-6">
              <form onBlur={(e) => e.preventDefault()} className="w-48 sm:w-72 lg:w-96">
                <div className="relative">
                  <div className="absolute start-0 top-0 bottom-0 flex w-14 items-center justify-center">
                    <Search className="size-5 text-zinc-500" />
                  </div>
                  <input 
                    type="text"
                    className="block w-full rounded-full border-transparent bg-zinc-800 py-3 ps-12 pe-5 text-sm leading-5 text-zinc-200 placeholder:text-zinc-400 hover:border-transparent focus:border-transparent focus:ring-3 focus:ring-zinc-500/50 outline-none"
                    placeholder="Search all games.." 
                  />
                </div>
              </form>
            </div>

            {/* Right Section - User Dropdown */}
            <div className="flex items-center gap-2 lg:gap-4">
              <div className="relative inline-block">
                <button 
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-zinc-500/10 px-3 py-2 text-sm leading-5 font-medium text-zinc-200 hover:bg-zinc-500/25 hover:text-white focus:ring-3 focus:ring-zinc-500/50 focus:outline-none"
                >
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=160&h=160&auto=format&fit=crop"
                    alt="User Avatar" 
                    className="inline-block size-8 rounded-full ring-2 ring-zinc-600" 
                  />
                  <ChevronDown className={`inline-block size-5 text-zinc-600 transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      className="absolute end-0 z-50 mt-2 w-48 origin-top-right rounded-sm shadow-xl"
                    >
                      <div className="flex flex-col gap-2 rounded-2xl bg-zinc-800/90 px-3 py-4 ring-1 ring-black/5 backdrop-blur-sm">
                        <DropdownItem icon={<UserCircle className="size-5" />} label="Profile" />
                        <DropdownItem icon={<Bell className="size-5" />} label="Notifications" />
                        <DropdownItem icon={<Settings className="size-5" />} label="Settings" />
                        <form onSubmit={(e) => e.preventDefault()}>
                          <button type="submit" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-start text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200">
                            <Lock className="size-5 text-zinc-600" />
                            <span>Log out</span>
                          </button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 lg:px-8 xl:max-w-7xl">
        <nav className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800/50 bg-zinc-800/25 p-5 lg:gap-8">
          <SubNavLink to="/" label="Home" />
          <SubNavLink to="/store" label="Store" />
          <SubNavLink to="/library" label="Library" />
          <SubNavLink to="/community" label="Community" />
        </nav>
      </div>

      {/* Page Content */}
      <main id="page-content" className="flex max-w-full flex-auto flex-col">
        {children}
      </main>

      {/* Footer */}
      <footer id="page-footer" className="flex grow-0 items-center border-t border-zinc-800">
        <div className="container mx-auto flex flex-col gap-2 px-4 py-10 text-center text-sm font-medium text-zinc-500 md:flex-row md:justify-between md:gap-0 md:text-start lg:px-8 xl:max-w-7xl">
          <div>© <span className="font-semibold">TailGame</span></div>
          <div className="inline-flex items-center justify-center">
            <span>Crafted with</span>
            <Heart className="mx-1 size-4 text-red-600 fill-current" />
            <span>by <a className="font-medium text-teal-400 transition hover:text-teal-500" href="https://pixelcave.com" target="_blank">pixelcave</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
  <NavLink 
    to={to}
    className={({ isActive }) => 
      `group relative flex size-10 items-center justify-center rounded-full transition-all duration-150 sm:size-14 ${isActive ? 'bg-teal-500 text-white' : 'text-zinc-400 hover:bg-zinc-800/75 hover:text-white'}`
    }
  >
    <span className="pointer-events-none absolute -end-2 hidden scale-90 -rotate-12 rounded-md bg-zinc-700/90 px-2 py-1 text-xs text-nowrap text-white opacity-0 backdrop-blur-sm transition duration-150 ease-out group-hover:translate-x-full group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 sm:block rtl:group-hover:-translate-x-full">{label}</span>
    <div className="group-hover:scale-110 group-active:scale-100 transition-transform">
      {icon}
    </div>
  </NavLink>
);

const SubNavLink = ({ to, label }: { to: string, label: string }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex items-center text-base underline-offset-8 decoration-2 md:text-lg transition-all ${isActive ? 'text-white underline decoration-teal-400' : 'text-zinc-400 decoration-teal-800 hover:text-white hover:underline active:decoration-teal-400'}`
    }
  >
    {label}
  </NavLink>
);

const DropdownItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900/50 hover:text-zinc-200 transition-colors">
    <span className="text-zinc-600">{icon}</span>
    <span>{label}</span>
  </a>
);

export default Layout;
