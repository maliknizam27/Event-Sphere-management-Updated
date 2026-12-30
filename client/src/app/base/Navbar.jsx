import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Dashboard", to: "/portal" },
  { label: "Login", to: "/login" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const getLinkClass = ({ isActive }, mobile = false) =>
    `group/nav relative inline-flex items-center py-2 text-[15px] font-semibold transition-colors duration-300 ${
      mobile ? "px-0 w-fit" : "px-3.5"
    } ${
      isActive
        ? "text-[#6b1d2f] dark:text-[#d97757]"
        : "text-zinc-900 dark:text-[#ecebe4] hover:text-[#6b1d2f] dark:hover:text-[#d97757]"
    }`;

  const getUnderlineClass = (isActive, mobile = false) =>
    `pointer-events-none absolute bottom-1 h-[2px] rounded-full bg-[#6b1d2f] dark:bg-[#d97757] transition-transform duration-300 origin-left ${
      mobile ? "left-0 right-0" : "left-3.5 right-3.5"
    } ${
      isActive
        ? "scale-x-100"
        : "scale-x-0 group-hover/nav:scale-x-100"
    }`;

  return (
    <>
      {/* Frosted Glass Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-black/10 dark:border-white/15 bg-white/35 dark:bg-[#191919]/40 backdrop-blur-lg backdrop-saturate-150 shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4]"
          >
            EventSphere
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={(state) => getLinkClass(state, false)}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span className={getUnderlineClass(isActive, false)} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Hamburger & Theme Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitcher inline />
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="p-2 rounded-lg text-zinc-900 dark:text-[#ecebe4] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Mobile Frosted Glass Side Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-screen w-64 border-l border-white/40 dark:border-white/15 bg-white/45 dark:bg-[#191919]/45 backdrop-blur-xl backdrop-saturate-150 p-5 flex flex-col space-y-2 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/15 pb-3 mb-2">
          <span className="text-lg font-bold text-zinc-900 dark:text-[#ecebe4]">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="p-1.5 rounded-lg text-zinc-900 dark:text-[#ecebe4] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={() => setMenuOpen(false)}
            className={(state) => getLinkClass(state, true)}
          >
            {({ isActive }) => (
              <>
                <span>{item.label}</span>
                <span className={getUnderlineClass(isActive, true)} />
              </>
            )}
          </NavLink>
        ))}
      </aside>
    </>
  );
};

export default Navbar;
