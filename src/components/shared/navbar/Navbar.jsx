import { useState } from "react";
import { NavLink, Link } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/books", label: "Listed Books" },
  { to: "/pagetoread", label: "Pages to Read" },
];

const linkClass = ({ isActive }) =>
  [
    "block rounded-sm border px-4 py-2 text-md transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23BE0A]",
    isActive
      ? "border-[#23BE0A] font-semibold text-[#23BE0A]"
      : "border-transparent text-gray-700 hover:text-[#23BE0A]",
  ].join(" ");

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="container mx-auto flex items-center justify-between px-4 py-4"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={close}
          className="text-2xl font-bold text-gray-900"
        >
          Book Vibe
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-4 lg:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/signin"
            className="rounded-lg bg-[#23BE0A] px-5 py-2.5 text-md font-semibold text-white transition-colors hover:bg-[#1da308]"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="rounded-lg bg-[#59C6D2] px-5 py-2.5 text-md font-semibold text-white transition-colors hover:bg-[#45b0bc]"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-gray-800 hover:bg-gray-100 lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} onClick={close} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              to="/signin"
              onClick={close}
              className="flex-1 rounded-lg bg-[#23BE0A] px-5 py-2.5 text-center text-lg font-semibold text-white"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={close}
              className="flex-1 rounded-lg bg-[#59C6D2] px-5 py-2.5 text-center text-lg font-semibold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
