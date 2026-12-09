const PRESETS = {
  404: {
    title: "We can't find that page",
    message:
      "The link may be broken, or the page may have been moved or deleted.",
  },
  403: {
    title: "You don't have access to this page",
    message:
      "Sign in with an account that has permission, or ask the owner to share it with you.",
  },
  500: {
    title: "Something went wrong on our end",
    message:
      "Your request did not go through. Try again in a minute. If it keeps happening, contact support.",
  },
};

const FALLBACK = {
  title: "Something went wrong",
  message: "Try again, or return to the home page.",
};

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');

.err {
    --err-bg: #e9edf7;
    --err-ink: #14192b;
    --err-muted: #4a5170;
    --err-signal: #2a4bff;
    --err-signal-ink: #ffffff;

    min-height: 100vh;
    min-height: 100dvh;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    padding: clamp(1.5rem, 6vw, 5rem);
    background: var(--err-bg);
    color: var(--err-ink);
    font-family: 'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif;
}

.err *,
.err *::before,
.err *::after {
    box-sizing: border-box;
}

.err__inner {
    width: 100%;
    max-width: 62rem;
    margin: 0 auto;
}

.err__code {
    margin: 0 0 clamp(1.5rem, 4vw, 2.5rem);
    font-size: clamp(7rem, 27vw, 16rem);
    font-weight: 800;
    line-height: 0.85;
    letter-spacing: -0.04em;
    font-variation-settings: 'opsz' 96;
    display: flex;
    align-items: flex-end;
}

.err__ring {
    display: inline-block;
    width: 0.56em;
    height: 0.72em;
    margin: 0 0.04em;
    overflow: visible;
}

.err__ring ellipse {
    fill: none;
    stroke: var(--err-signal);
    stroke-width: 17;
    stroke-linecap: round;
    stroke-dasharray: 86 100;
    stroke-dashoffset: 0;
    animation: err-draw 900ms cubic-bezier(0.65, 0, 0.35, 1) 150ms both;
}

@keyframes err-draw {
    from { stroke-dashoffset: 86; }
    to   { stroke-dashoffset: 0; }
}

.err__title {
    margin: 0 0 0.75rem;
    max-width: 22ch;
    font-size: clamp(1.75rem, 4.5vw, 2.75rem);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
}

.err__message {
    margin: 0 0 1.5rem;
    max-width: 52ch;
    font-size: clamp(1rem, 2vw, 1.15rem);
    line-height: 1.55;
    color: var(--err-muted);
}

.err__path {
    display: inline-block;
    max-width: 100%;
    margin: 0 0 2rem;
    padding: 0.5rem 0.75rem;
    border-left: 3px solid var(--err-signal);
    background: rgba(42, 75, 255, 0.08);
    font-size: 0.95rem;
    color: var(--err-ink);
    overflow-wrap: anywhere;
}

.err__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.err__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 3rem;
    padding: 0 1.4rem;
    border: 2px solid var(--err-ink);
    border-radius: 0.5rem;
    font: inherit;
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}

.err__btn--primary {
    background: var(--err-signal);
    border-color: var(--err-signal);
    color: var(--err-signal-ink);
}

.err__btn--primary:hover {
    background: var(--err-ink);
    border-color: var(--err-ink);
}

.err__btn--secondary {
    background: transparent;
    color: var(--err-ink);
}

.err__btn--secondary:hover {
    background: var(--err-ink);
    color: var(--err-bg);
}

.err__btn:focus-visible {
    outline: 3px solid var(--err-ink);
    outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
    .err__ring ellipse { animation: none; }
    .err__btn { transition: none; }
}
`;

const BrokenRing = () => (
  <svg
    className="err__ring"
    viewBox="0 0 100 130"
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
    />
  </svg>
);

const ErrorPage = ({
  status = 404,
  title,
  message,
  homeHref = "/",
  homeLabel = "Go to home page",
  showPath = true,
}) => {
  const preset = PRESETS[status] || FALLBACK;
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const canGoBack = typeof window !== "undefined" && window.history.length > 1;

  return (
    <main className="err" role="main">
      <style>{styles}</style>

      <div className="err__inner">
        <p className="err__code" aria-label={`Error ${status}`}>
          {String(status)
            .split("")
            .map((char, i) =>
              char === "0" ? (
                <BrokenRing key={i} />
              ) : (
                <span key={i} aria-hidden="true">
                  {char}
                </span>
              ),
            )}
        </p>

        <h1 className="err__title">{title || preset.title}</h1>
        <p className="err__message">{message || preset.message}</p>

        {showPath && status === 404 && path && (
          <p className="err__path">
            <code>{path}</code>
          </p>
        )}

        <div className="err__actions">
          <a className="err__btn err__btn--primary" href={homeHref}>
            {homeLabel}
          </a>
          {canGoBack && (
            <button
              type="button"
              className="err__btn err__btn--secondary"
              onClick={() => window.history.back()}
            >
              Go back
            </button>
          )}
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
