:root {
  /* Palette: warm bone paper, deep ink, eucalyptus green + terracotta */
  --bone: #f7f3ec;
  --bone-deep: #efe8da;
  --paper: #fffdf8;
  --ink: #16140f;
  --ink-soft: #4a463d;
  --muted: #837c6e;
  --line: #e6dfd2;
  --green: #2e5e4e;
  --green-deep: #234a3e;
  --terra: #c25b36;
  --terra-soft: #f4e3d8;
  --danger: #b23b2e;
  --ok: #2e5e4e;

  --radius: 14px;
  --radius-sm: 10px;
  --shadow-sm: 0 1px 2px rgba(22, 20, 15, 0.06);
  --shadow-md: 0 18px 50px rgba(22, 20, 15, 0.12),
    0 6px 18px rgba(22, 20, 15, 0.06);

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Manrope", "Segoe UI", sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  min-height: 100%;
}

body {
  font-family: var(--font-body);
  color: var(--ink);
  background-color: var(--bone);
  /* layered atmosphere: warm radial wash + faint topographic feel */
  background-image: radial-gradient(
      1200px 600px at 85% -10%,
      rgba(46, 94, 78, 0.08),
      transparent 60%
    ),
    radial-gradient(
      900px 500px at -10% 110%,
      rgba(194, 91, 54, 0.07),
      transparent 60%
    );
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* fine grain overlay */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.04;
  z-index: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.app-shell {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Top bar */
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px clamp(20px, 5vw, 64px);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(6px);
}

.brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.brand .mark {
  font-size: 1.35rem;
  color: var(--ink);
}

.brand .pin {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--terra);
  transform: translateY(-2px);
}

.topbar .who {
  font-size: 0.82rem;
  color: var(--muted);
}

/* Layout */
.stage {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(24px, 6vw, 72px) 20px 64px;
}

.panel {
  width: 100%;
  max-width: 560px;
  animation: rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  padding: clamp(28px, 5vw, 44px);
  position: relative;
  overflow: hidden;
}

.card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--green), var(--terra));
}

/* Typography */
.eyebrow {
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--terra);
  font-weight: 700;
  margin-bottom: 12px;
}

h1.display {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2rem, 5vw, 2.7rem);
  line-height: 1.04;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
}

h2.display {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.5rem, 4vw, 1.9rem);
  letter-spacing: -0.015em;
  margin-bottom: 8px;
}

.lede {
  color: var(--ink-soft);
  font-size: 0.98rem;
  line-height: 1.5;
  margin-bottom: 28px;
}

/* Forms */
.field {
  margin-bottom: 18px;
  text-align: left;
}

.field label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--ink-soft);
  margin-bottom: 7px;
}

.field input,
.field select {
  width: 100%;
  padding: 13px 15px;
  font-family: var(--font-body);
  font-size: 0.98rem;
  color: var(--ink);
  background: var(--bone);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-sm);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.field input::placeholder {
  color: #b1aa9b;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--green);
  background: var(--paper);
  box-shadow: 0 0 0 4px rgba(46, 94, 78, 0.12);
}

.field select {
  appearance: none;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%234a463d' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 15px center;
  padding-right: 38px;
}

/* Buttons */
.btn {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.95rem;
  border: none;
  border-radius: var(--radius-sm);
  padding: 13px 22px;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease,
    color 0.2s ease;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  width: 100%;
  background: var(--green);
  color: #f7f3ec;
  box-shadow: var(--shadow-sm);
  margin-top: 6px;
}

.btn-primary:not(:disabled):hover {
  background: var(--green-deep);
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(35, 74, 62, 0.28);
}

.btn-ghost {
  width: 100%;
  background: transparent;
  color: var(--ink-soft);
  border: 1.5px solid var(--line);
  margin-top: 10px;
}

.btn-ghost:hover {
  border-color: var(--ink-soft);
  color: var(--ink);
}

.btn-link {
  background: none;
  border: none;
  color: var(--green);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 0;
}

/* Home tiles */
.tiles {
  display: grid;
  gap: 14px;
  margin: 26px 0 8px;
}

.tile {
  display: flex;
  align-items: center;
  gap: 16px;
  text-align: left;
  width: 100%;
  background: var(--bone);
  border: 1.5px solid var(--line);
  border-radius: var(--radius);
  padding: 20px;
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.2s ease,
    box-shadow 0.2s ease, background 0.2s ease;
}

.tile:hover {
  transform: translateY(-2px);
  border-color: var(--green);
  background: var(--paper);
  box-shadow: var(--shadow-md);
}

.tile .glyph {
  flex: none;
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: var(--terra-soft);
  color: var(--terra);
  font-size: 1.3rem;
}

.tile .tile-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.1rem;
}

.tile .tile-sub {
  font-size: 0.84rem;
  color: var(--muted);
}

/* Error / hint */
.error {
  color: var(--danger);
  font-size: 0.85rem;
  font-weight: 500;
  margin-top: 14px;
  padding: 10px 14px;
  background: #fbeeec;
  border-left: 3px solid var(--danger);
  border-radius: 8px;
}

.switch-line {
  margin-top: 22px;
  font-size: 0.88rem;
  color: var(--muted);
  text-align: center;
}

/* Property results */
.results {
  margin-top: 26px;
  text-align: left;
}

.results-head {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  padding-top: 18px;
  margin-bottom: 14px;
  border-top: 1px solid var(--line);
}

.property {
  background: var(--bone);
  border: 1px solid var(--line);
  border-left: 3px solid var(--green);
  border-radius: 12px;
  padding: 16px 18px;
  margin-bottom: 12px;
  transition: transform 0.18s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.property:hover {
  transform: translateX(3px);
  background: var(--paper);
  box-shadow: var(--shadow-sm);
}

.property h4 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.05rem;
  margin-bottom: 4px;
}

.property p {
  font-size: 0.88rem;
  color: var(--ink-soft);
  margin: 3px 0;
  line-height: 1.4;
}

.property .rent {
  color: var(--green);
  font-weight: 700;
  font-size: 1.1rem;
  margin-top: 8px;
}

.empty {
  text-align: center;
  padding: 22px;
  border: 1px dashed var(--line);
  border-radius: 12px;
  color: var(--muted);
  background: var(--bone);
}

/* Confirmation */
.seal {
  width: 76px;
  height: 76px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--green);
  color: #f7f3ec;
  font-size: 2.1rem;
  animation: pop 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.2);
}

@keyframes pop {
  0% {
    transform: scale(0.4);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.center {
  text-align: center;
}

/* Toast */
.toast-wrap {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 60;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-left: 4px solid var(--muted);
  border-radius: 12px;
  padding: 13px 18px;
  box-shadow: var(--shadow-md);
  max-width: 340px;
  font-size: 0.9rem;
  animation: slideIn 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.toast.success {
  border-left-color: var(--ok);
}
.toast.error {
  border-left-color: var(--danger);
}
.toast.info {
  border-left-color: var(--terra);
}

@keyframes slideIn {
  from {
    transform: translateX(120%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Loading / app boot */
.boot {
  min-height: 100vh;
  display: grid;
  place-items: center;
  color: var(--muted);
  font-family: var(--font-display);
  letter-spacing: 0.04em;
}

*:focus-visible {
  outline: 3px solid var(--green);
  outline-offset: 2px;
}

@media (max-width: 560px) {
  .topbar {
    padding: 16px 18px;
  }
  .card {
    padding: 26px 20px;
  }
}
