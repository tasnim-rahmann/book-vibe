import { Link } from "react-router";

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#14192b]";

const primaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-[#2a4bff] bg-[#2a4bff] px-6 text-base font-semibold text-white transition-colors hover:border-[#14192b] hover:bg-[#14192b] " +
  FOCUS;

const secondaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-[#14192b] bg-transparent px-6 text-base font-semibold text-[#14192b] transition-colors hover:bg-[#14192b] hover:text-[#e9edf7] " +
  FOCUS;

const spines = [
  {
    title: "Frankenstein",
    pages: 280,
    height: 78,
    bg: "#14192b",
    fg: "#e9edf7",
  },
  { title: "Dracula", pages: 418, height: 92, bg: "#2a4bff", fg: "#ffffff" },
  { title: "Jane Eyre", pages: 507, height: 100, bg: "#c9d3f5", fg: "#14192b" },
  { title: "Walden", pages: 352, height: 70, bg: "#14192b", fg: "#e9edf7" },
  { title: "Moby-Dick", pages: 635, height: 96, bg: "#8fa0ee", fg: "#14192b" },
  { title: "Emma", pages: 474, height: 84, bg: "#2a4bff", fg: "#ffffff" },
  { title: "Persuasion", pages: 249, height: 66, bg: "#ffffff", fg: "#14192b" },
];

const sections = [
  {
    title: "Listed Books",
    text: "Browse every book on the list. Open a book to see its details and decide what to read next.",
    to: "/books",
    cta: "Browse listed books",
  },
  {
    title: "Pages to Read",
    text: "See how many pages are left across your reading list, so you can pick a book that fits the time you have.",
    to: "/pagetoread",
    cta: "See pages to read",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');

@keyframes bv-rise {
  from { opacity: 0; transform: translateY(48px); }
  to   { opacity: 1; transform: none; }
}

.bv-spine {
  animation: bv-rise 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@media (prefers-reduced-motion: reduce) {
  .bv-spine { animation: none; }
}
`;

const HomePage = () => {
  return (
    <div
      className="bg-[#e9edf7] text-[#14192b]"
      style={{
        fontFamily: "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <style>{styles}</style>

      {/* Hero */}
      <section className="container mx-auto grid items-end gap-12 px-4 py-14 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div>
          <h1 className="max-w-[14ch] text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Every book you've read. Every page still waiting.
          </h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-[#4a5170]">
            Book Vibe keeps your reading list in one place. See the books you've
            listed and how many pages you have left to read.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/books" className={primaryBtn}>
              Browse listed books
            </Link>
            <Link to="/pagetoread" className={secondaryBtn}>
              See pages to read
            </Link>
          </div>
        </div>

        {/* Shelf */}
        <div>
          <div
            aria-hidden="true"
            className="flex h-72 items-end gap-1 border-b-8 border-[#14192b] [--u:0.1px] sm:h-96 sm:[--u:0.14px] lg:[--u:0.13px] xl:[--u:0.16px]"
          >
            {spines.map((s, i) => (
              <div
                key={s.title}
                className="bv-spine flex shrink-0 items-start justify-center overflow-hidden rounded-t-sm border-2 border-[#14192b] pt-3"
                style={{
                  width: `calc(${s.pages} * var(--u))`,
                  height: `${s.height}%`,
                  background: s.bg,
                  color: s.fg,
                  animationDelay: `${150 + i * 90}ms`,
                }}
              >
                <span className="rotate-180 whitespace-nowrap text-xs font-semibold [writing-mode:vertical-rl] sm:text-sm">
                  {s.title}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#4a5170]">
            Wider spines have more pages.
          </p>
        </div>
      </section>

      {/* What you can do */}
      <section className="container mx-auto px-4 pb-16 lg:pb-24">
        {sections.map(({ title, text, to, cta }) => (
          <div
            key={to}
            className="grid gap-4 border-t-2 border-[#14192b] py-8 last:border-b-2 md:grid-cols-[1fr_2fr] md:gap-8 md:py-10"
          >
            <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
            <div>
              <p className="max-w-[52ch] text-lg leading-relaxed text-[#4a5170]">
                {text}
              </p>
              <Link
                to={to}
                className={`mt-4 inline-block border-b-[3px] border-[#2a4bff] pb-0.5 text-base font-semibold ${FOCUS}`}
              >
                {cta}
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
