import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/books", label: "Listed Books" },
  { to: "/pagetoread", label: "Pages to Read" },
];

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#14192b]";

const linkClass = ({ isActive }) =>
  [
    "block border-b-[3px] px-1 py-1.5 text-base transition-colors",
    FOCUS,
    isActive
      ? "border-[#2a4bff] font-semibold text-[#14192b]"
      : "border-transparent font-medium text-[#4a5170] hover:text-[#14192b]",
  ].join(" ");

const mobileLinkClass = ({ isActive }) =>
  [
    "block border-l-[3px] px-3 py-3 text-lg transition-colors",
    FOCUS,
    isActive
      ? "border-[#2a4bff] bg-[#2a4bff]/10 font-semibold text-[#14192b]"
      : "border-transparent font-medium text-[#4a5170] hover:text-[#14192b]",
  ].join(" ");

const primaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#2a4bff] bg-[#2a4bff] px-5 text-base font-semibold text-white transition-colors hover:border-[#14192b] hover:bg-[#14192b] " +
  FOCUS;

const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#14192b] bg-transparent px-5 text-base font-semibold text-[#14192b] transition-colors hover:bg-[#14192b] hover:text-[#e9edf7] " +
  FOCUS;

const Mark = () => (
  <svg
    viewBox="0 0 100 130"
    className="h-7 w-[1.35rem]"
    aria-hidden="true"
    focusable="false"
  >
    <ellipse
      cx="50"
      cy="65"
      rx="38"
      ry="52"
      pathLength="100"
      transform="rotate(-70 50 65)"
      fill="none"
      stroke="#2a4bff"
      strokeWidth="17"
      strokeLinecap="round"
      strokeDasharray="86 100"
    />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 bg-[#e9edf7]/90 backdrop-blur"
      style={{
        fontFamily: "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');`}</style>

      <nav
        aria-label="Main"
        className="container mx-auto flex items-center justify-between px-4 py-3"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={close}
          className={`flex items-center gap-2 text-2xl font-extrabold tracking-tight text-[#14192b] ${FOCUS}`}
        >
          <Mark />
          Book Vibe
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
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
          <Link to="/signin" className={secondaryBtn}>
            Sign In
          </Link>
          <Link to="/signup" className={primaryBtn}>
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
          className={`rounded-lg border-2 border-[#14192b] p-2 text-[#14192b] transition-colors hover:bg-[#14192b] hover:text-[#e9edf7] lg:hidden ${FOCUS}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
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
          className="border-t-2 border-[#14192b] bg-[#e9edf7] px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} onClick={close} className={mobileLinkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              to="/signin"
              onClick={close}
              className={`${secondaryBtn} flex-1`}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              onClick={close}
              className={`${primaryBtn} flex-1`}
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
