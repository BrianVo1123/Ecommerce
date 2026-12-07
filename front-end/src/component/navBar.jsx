import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const SHOP_NAME = "Your Shop Name"; // swap in the real name

const pageLinks = [
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/locations", label: "Find us" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0A458]";

// Cup of milk tea with tapioca pearls at the bottom
const CupLogo = () => (
  <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
    <line
      x1="19"
      y1="2"
      x2="16"
      y2="10"
      stroke="#E0A458"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="7" y="9" width="18" height="3" rx="1.5" fill="#F6F0FB" />
    <path
      d="M9 12 L11 28 Q11.2 30 13 30 H19 Q20.8 30 21 28 L23 12 Z"
      fill="#D9C7EE"
    />
    <circle cx="13.5" cy="26.5" r="1.7" fill="#2B1A12" />
    <circle cx="17" cy="27" r="1.7" fill="#2B1A12" />
    <circle cx="19.5" cy="25.2" r="1.7" fill="#2B1A12" />
    <circle cx="15.2" cy="23.6" r="1.7" fill="#2B1A12" />
    <circle cx="18" cy="22.6" r="1.7" fill="#2B1A12" />
  </svg>
);

const NavBar = () => {
  const [isOpen, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the menu on outside click or Escape
  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full bg-[#3A2559]/90 py-2 pl-5 pr-2 shadow-lg shadow-[#3A2559]/30 ring-1 ring-white/10 backdrop-blur"
      >
        {/* Brand */}
        <Link
          to="/"
          className={`flex items-center gap-2 rounded-full ${focusRing}`}
        >
          <CupLogo />
          <span className="text-lg font-semibold tracking-tight text-[#F6F0FB]">
            {SHOP_NAME}
          </span>
        </Link>

        {/* Page links (desktop) */}
        <ul className="hidden items-center gap-1 md:flex">
          {pageLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `relative block rounded-full px-4 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
                    isActive ? "text-white" : "text-[#D9CCEB] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {/* A single tapioca pearl marks the current page */}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#E0A458]" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            to="/menu"
            className={`rounded-full bg-[#E0A458] px-5 py-2 text-sm font-semibold text-[#2B1A12] transition-colors hover:bg-[#EDB56C] motion-reduce:transition-none ${focusRing}`}
          >
            Order now
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#F6F0FB] transition-colors hover:bg-white/20 motion-reduce:transition-none ${focusRing}`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            <div
              role="menu"
              className={`absolute right-0 mt-3 w-56 origin-top-right rounded-2xl bg-[#F6F0FB] p-2 shadow-xl ring-1 ring-[#3A2559]/10 transition duration-150 motion-reduce:transition-none ${
                isOpen
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-95 opacity-0"
              }`}
            >
              {/* Page links collapse into the menu on small screens */}
              <div className="md:hidden">
                {pageLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    role="menuitem"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={closeMenu}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium text-[#3A2559] hover:bg-[#3A2559]/10 ${focusRing}`}
                  >
                    {label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-[#3A2559]/15" />
              </div>

              <Link
                to="/login"
                role="menuitem"
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium text-[#3A2559] hover:bg-[#3A2559]/10 ${focusRing}`}
              >
                Log in
              </Link>
              <Link
                to="/register"
                role="menuitem"
                tabIndex={isOpen ? 0 : -1}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium text-[#3A2559] hover:bg-[#3A2559]/10 ${focusRing}`}
              >
                Create account
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
