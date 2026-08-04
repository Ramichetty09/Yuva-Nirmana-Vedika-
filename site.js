/* ==========================================================================
   Yuva Nirmana Vedika — Citizen Operating System
   Design tokens follow the brand brief in the YNV PRD.
   ========================================================================== */

:root {
  /* Brand palette (locked by the PRD) */
  --indigo:      #312E81;
  --indigo-deep: #1E1B4B;
  --indigo-soft: #4F46B8;
  --purple:      #6D28D9;
  --teal:        #0891B2;
  --slate:       #334155;
  --white:       #FFFFFF;

  /* Derived surface tones */
  --canvas:   #F6F6FB;
  --surface:  #FFFFFF;
  --line:     #E4E3F1;
  --line-2:   #CFCDE6;
  --muted:    #63637E;

  /* Type */
  --display: "Bricolage Grotesque", "Trebuchet MS", "Segoe UI", sans-serif;
  --body: "Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Rhythm */
  --gutter: clamp(1.25rem, 5vw, 4.5rem);
  --section-y: clamp(4rem, 9vw, 7.5rem);
  --maxw: 1180px;
  --radius: 14px;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; scroll-padding-top: 86px; }

body {
  margin: 0;
  background: var(--canvas);
  color: var(--slate);
  font-family: var(--body);
  font-size: 17px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

img, svg { max-width: 100%; }

h1, h2, h3, h4 {
  font-family: var(--display);
  color: var(--indigo-deep);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0 0 0.5em;
  font-weight: 700;
}

h2 { font-size: clamp(1.9rem, 3.6vw, 2.85rem); }
h3 { font-size: clamp(1.15rem, 1.7vw, 1.35rem); letter-spacing: -0.01em; }

p { margin: 0 0 1.1em; }
a { color: var(--purple); }

.wrap { width: 100%; max-width: var(--maxw); margin-inline: auto; padding-inline: var(--gutter); }

/* Module eyebrow — the OS metaphor made structural, not decorative.
   Each site section is a module of the citizen operating system. */
.eyebrow {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--teal);
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
}
.eyebrow::before {
  content: "";
  width: 26px;
  height: 1px;
  background: var(--line-2);
}

.lede { font-size: clamp(1.05rem, 1.5vw, 1.2rem); color: var(--muted); max-width: 62ch; }

/* --------------------------------------------------------------- nav ---- */
.nav {
  position: sticky;
  top: 0;
  z-index: 60;
  background: rgba(246, 246, 251, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}
.nav__inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 68px;
}
.brand { display: flex; align-items: center; gap: 0.7rem; text-decoration: none; margin-right: auto; }
.brand img { width: 34px; height: 34px; }
.brand__name { font-family: var(--display); font-weight: 700; color: var(--indigo-deep); font-size: 1.02rem; line-height: 1.1; letter-spacing: -0.01em; }
.brand__tag { font-family: var(--mono); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--teal); }

.nav__links { display: flex; gap: 1.35rem; align-items: center; }
.nav__links a:not(.btn) {
  text-decoration: none;
  color: var(--slate);
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.3rem 0;
  border-bottom: 2px solid transparent;
}
.nav__links a:not(.btn):hover, .nav__links a:not(.btn):focus-visible { color: var(--indigo); border-bottom-color: var(--teal); }

.nav__toggle { display: none; background: none; border: 1px solid var(--line-2); border-radius: 9px; padding: 0.45rem 0.7rem; font-family: var(--mono); font-size: 0.75rem; color: var(--indigo); cursor: pointer; }

/* -------------------------------------------------------------- button -- */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--body);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0.78rem 1.35rem;
  border-radius: 10px;
  border: 1px solid transparent;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}
.btn:hover { transform: translateY(-1px); }
.btn--primary { background: var(--purple); color: #fff; }
.btn--primary:hover { background: #5B21B6; }
.btn--ghost { background: transparent; color: var(--indigo); border-color: var(--line-2); }
.btn--ghost:hover { border-color: var(--indigo); }
.btn--onDark { background: #fff; color: var(--indigo-deep); }
.btn--onDarkGhost { background: transparent; color: #fff; border-color: rgba(255,255,255,0.35); }
.btn--onDarkGhost:hover { border-color: #fff; }
.btn--wide { width: 100%; justify-content: center; padding-block: 0.95rem; }

/* ---------------------------------------------------------------- hero -- */
.hero {
  background:
    radial-gradient(1000px 520px at 78% 8%, rgba(109, 40, 217, 0.42), transparent 62%),
    radial-gradient(760px 460px at 8% 92%, rgba(8, 145, 178, 0.34), transparent 60%),
    var(--indigo-deep);
  color: #fff;
  padding-block: clamp(3.5rem, 7vw, 5.5rem) clamp(3.5rem, 7vw, 5rem);
  overflow: hidden;
}
.hero__grid {
  display: grid;
  grid-template-columns: 1.02fr 1fr;
  gap: clamp(2.5rem, 5vw, 4.5rem);
  align-items: center;
}
.hero h1 {
  color: #fff;
  font-size: clamp(2.4rem, 5.4vw, 4.05rem);
  letter-spacing: -0.035em;
  margin-bottom: 1.1rem;
}
.hero h1 em { font-style: normal; color: #A5F3FC; }
.hero__lede { color: rgba(255,255,255,0.82); font-size: clamp(1.05rem, 1.5vw, 1.18rem); max-width: 52ch; }
.hero .eyebrow { color: #A5F3FC; }
.hero .eyebrow::before { background: rgba(255,255,255,0.3); }
.hero__cta { display: flex; flex-wrap: wrap; gap: 0.85rem; margin-top: 1.9rem; }
.hero__note { font-family: var(--mono); font-size: 0.76rem; color: rgba(255,255,255,0.6); margin-top: 1.5rem; letter-spacing: 0.02em; }

/* Signature: the bridge diagram. Citizens and government as two banks,
   YNV as the span between them, evidence moving in both directions. */
.bridge { width: 100%; height: auto; display: block; }
.bridge__plate { fill: rgba(255,255,255,0.06); stroke: rgba(255,255,255,0.22); }
.bridge__kernel { fill: rgba(165,243,252,0.1); stroke: #A5F3FC; }
.bridge__label { font-family: var(--mono); font-size: 8.5px; letter-spacing: 0.12em; fill: rgba(255,255,255,0.72); text-transform: uppercase; }
.bridge__title { font-family: var(--display); font-size: 13px; font-weight: 700; fill: #fff; }
.bridge__sub { font-family: var(--body); font-size: 8.5px; fill: rgba(255,255,255,0.6); }
.bridge__wire { stroke: rgba(255,255,255,0.28); stroke-width: 1.2; fill: none; }
.bridge__flow { stroke: #A5F3FC; stroke-width: 1.8; fill: none; stroke-dasharray: 7 13; animation: flow 2.6s linear infinite; }
.bridge__flow--rev { stroke: #C4B5FD; animation-direction: reverse; animation-duration: 3.2s; }
.bridge__node { fill: #A5F3FC; }
@keyframes flow { to { stroke-dashoffset: -40; } }

/* ------------------------------------------------------------ sections -- */
.section { padding-block: var(--section-y); }
.section--tight { padding-block: clamp(3rem, 6vw, 4.5rem); }
.section--alt { background: var(--surface); border-block: 1px solid var(--line); }
.section__head { max-width: 68ch; margin-bottom: clamp(2rem, 4vw, 3rem); }

/* Kernel band — the core principles */
.kernel { background: var(--indigo); color: #fff; }
.kernel h2 { color: #fff; }
.kernel .eyebrow { color: #A5F3FC; }
.kernel .eyebrow::before { background: rgba(255,255,255,0.3); }
.kernel__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.16); border-radius: var(--radius); overflow: hidden; }
.kernel__item { background: var(--indigo); padding: 1.3rem 1.4rem; }
.kernel__item span { font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.14em; color: rgba(165,243,252,0.85); display: block; margin-bottom: 0.5rem; }
.kernel__item strong { display: block; font-family: var(--display); font-size: 1.05rem; font-weight: 600; color: #fff; letter-spacing: -0.01em; }

/* Card grids */
.grid { display: grid; gap: 1.15rem; }
.grid--2 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
.grid--3 { grid-template-columns: repeat(auto-fit, minmax(268px, 1fr)); }

.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.6rem 1.55rem;
}
.section--alt .card { background: var(--canvas); }
.card__id { font-family: var(--mono); font-size: 0.68rem; letter-spacing: 0.14em; color: var(--teal); display: block; margin-bottom: 0.75rem; }
.card p:last-child { margin-bottom: 0; }
.card--accent { border-left: 3px solid var(--purple); }

/* Positioning statement */
.stance {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
}
.stance div { background: var(--surface); padding: 1.4rem 1.5rem; }
.section--alt .stance div { background: var(--canvas); }
.stance b { display: block; font-family: var(--display); color: var(--indigo-deep); font-size: 1.05rem; margin-bottom: 0.35rem; }
.stance small { color: var(--muted); font-size: 0.92rem; line-height: 1.55; display: block; }
.stance .no b { color: #9B1C4B; }

/* Question list */
.qlist { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.qlist li { border-bottom: 1px solid var(--line); padding: 1.1rem 0; display: grid; grid-template-columns: 96px 1fr; gap: 1.2rem; align-items: baseline; }
.qlist span { font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.1em; color: var(--teal); text-transform: uppercase; }
.qlist strong { font-weight: 600; color: var(--indigo-deep); }
.qlist p { margin: 0.25rem 0 0; color: var(--muted); font-size: 0.95rem; }

/* Dashboard shell */
.dash { border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--surface); }
.dash__bar { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; padding: 0.85rem 1.2rem; background: var(--indigo-deep); color: #fff; font-family: var(--mono); font-size: 0.74rem; letter-spacing: 0.08em; }
.dash__bar .dot { width: 8px; height: 8px; border-radius: 50%; background: #FBBF24; box-shadow: 0 0 0 3px rgba(251,191,36,0.2); }
.dash__bar .spacer { margin-left: auto; color: rgba(255,255,255,0.55); }
.dash__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(214px, 1fr)); gap: 1px; background: var(--line); }
.tile { background: var(--surface); padding: 1.25rem 1.3rem; }
.tile h4 { font-family: var(--body); font-size: 0.85rem; font-weight: 600; color: var(--muted); margin: 0 0 0.55rem; letter-spacing: 0; }
.tile .val { font-family: var(--display); font-size: 1.7rem; font-weight: 700; color: var(--line-2); letter-spacing: -0.02em; }
.tile .status { font-family: var(--mono); font-size: 0.66rem; letter-spacing: 0.1em; color: var(--muted); text-transform: uppercase; margin-top: 0.4rem; display: block; }
.dash__foot { padding: 0.9rem 1.2rem; border-top: 1px solid var(--line); background: var(--canvas); font-size: 0.87rem; color: var(--muted); }

/* --------------------------------------------------------------- join --- */
.join { background: var(--indigo-deep); color: #fff; }
.join h2, .join h3 { color: #fff; }
.join .eyebrow { color: #A5F3FC; }
.join .eyebrow::before { background: rgba(255,255,255,0.3); }
.join__lede { color: rgba(255,255,255,0.8); }
.join__grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: clamp(2rem, 4vw, 3.5rem); align-items: start; }

.fee { border: 1px solid rgba(255,255,255,0.2); border-radius: var(--radius); padding: 1.6rem; background: rgba(255,255,255,0.05); }
.fee__amount { display: flex; align-items: baseline; gap: 0.6rem; }
.fee__amount b { font-family: var(--display); font-size: 2.9rem; font-weight: 700; color: #A5F3FC; letter-spacing: -0.04em; line-height: 1; }
.fee__amount span { font-family: var(--mono); font-size: 0.75rem; letter-spacing: 0.12em; color: rgba(255,255,255,0.7); text-transform: uppercase; }

/* Membership panel notes */
.calc__note { font-size: 0.82rem; color: rgba(255,255,255,0.55); margin: 0.9rem 0 0; }

.fee__use { list-style: none; margin: 1.5rem 0 0; padding: 0; }
.fee__use li { display: grid; grid-template-columns: 52px 1fr; gap: 0.9rem; padding: 0.55rem 0; border-top: 1px solid rgba(255,255,255,0.12); font-size: 0.92rem; color: rgba(255,255,255,0.78); }
.fee__use b { font-family: var(--mono); font-size: 0.8rem; color: #A5F3FC; }

/* Form */
.form { background: #fff; border-radius: var(--radius); padding: 1.7rem; }
.form h3 { margin-bottom: 0.3rem; }
.form__sub { color: var(--muted); font-size: 0.92rem; margin-bottom: 1.4rem; }
.field { margin-bottom: 1rem; }
.field label { display: block; font-size: 0.83rem; font-weight: 600; color: var(--slate); margin-bottom: 0.35rem; }
.field label .req { color: var(--purple); }
.field input, .field select, .field textarea {
  width: 100%;
  font-family: var(--body);
  font-size: 0.95rem;
  color: var(--slate);
  padding: 0.68rem 0.8rem;
  border: 1px solid var(--line-2);
  border-radius: 9px;
  background: var(--canvas);
}
.field input:focus, .field select:focus, .field textarea:focus { outline: 2px solid var(--teal); outline-offset: 1px; border-color: transparent; }
.field textarea { min-height: 88px; resize: vertical; }
.field--row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem; }
.check { display: grid; grid-template-columns: 20px 1fr; gap: 0.65rem; align-items: start; font-size: 0.86rem; color: var(--muted); margin-bottom: 1.2rem; }
.check input { width: 18px; height: 18px; margin-top: 2px; accent-color: var(--purple); }
.form__status { font-size: 0.88rem; margin-top: 0.9rem; padding: 0.75rem 0.9rem; border-radius: 9px; display: none; }
.form__status.is-ok { display: block; background: #ECFDF5; color: #065F46; border: 1px solid #A7F3D0; }
.form__status.is-err { display: block; background: #FEF2F2; color: #991B1B; border: 1px solid #FECACA; }

/* ------------------------------------------------------------- founder -- */
.founder { display: grid; grid-template-columns: 250px 1fr; gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
.founder__card { border: 1px solid var(--line); border-radius: var(--radius); padding: 1.5rem; background: var(--canvas); }
.founder__initials { width: 68px; height: 68px; border-radius: 16px; background: var(--indigo); color: #fff; display: grid; place-items: center; font-family: var(--display); font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; }
.founder__card b { display: block; font-family: var(--display); font-size: 1.15rem; color: var(--indigo-deep); }
.founder__card span { font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--teal); }
.quote { font-family: var(--display); font-size: clamp(1.3rem, 2.4vw, 1.75rem); line-height: 1.4; color: var(--indigo-deep); letter-spacing: -0.02em; border-left: 3px solid var(--teal); padding-left: 1.4rem; margin: 0 0 1.5rem; }

/* ------------------------------------------------------------- contact -- */
.contact__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.15rem; }
.contact__item b { display: block; font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--teal); margin-bottom: 0.45rem; }
.contact__item a { color: var(--indigo-deep); text-decoration: none; font-weight: 600; word-break: break-word; }
.contact__item a:hover { color: var(--purple); }

/* -------------------------------------------------------------- footer -- */
.footer { background: var(--indigo-deep); color: rgba(255,255,255,0.65); padding-block: 2.8rem 2rem; font-size: 0.88rem; }
.footer__top { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: center; justify-content: space-between; padding-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.14); }
.footer .brand__name { color: #fff; }
.footer__links { display: flex; flex-wrap: wrap; gap: 1.2rem; }
.footer__links a { color: rgba(255,255,255,0.72); text-decoration: none; }
.footer__links a:hover { color: #fff; }
.footer__bottom { padding-top: 1.4rem; display: flex; flex-wrap: wrap; gap: 0.8rem; justify-content: space-between; font-size: 0.82rem; color: rgba(255,255,255,0.5); }

/* ---------------------------------------------------------- responsive -- */
@media (max-width: 900px) {
  .hero__grid, .join__grid, .founder { grid-template-columns: 1fr; }
  .founder__card { max-width: 320px; }
  .nav__links {
    display: none;
    position: absolute;
    top: 68px; left: 0; right: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
    padding: 0.5rem var(--gutter) 1rem;
  }
  .nav__links.is-open { display: flex; }
  .nav__links a:not(.btn) { width: 100%; padding: 0.7rem 0; border-bottom: 1px solid var(--line); }
  .nav__links .btn { margin-top: 0.9rem; width: 100%; justify-content: center; }
  .nav__toggle { display: block; }
}
@media (max-width: 560px) {
  body { font-size: 16px; }
  .qlist li { grid-template-columns: 1fr; gap: 0.3rem; }
  .field--row { grid-template-columns: 1fr; }
  .fee__amount b { font-size: 2.8rem; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
}

:focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; border-radius: 4px; }

.skip {
  position: absolute; left: -9999px; top: 0;
  background: var(--purple); color: #fff; padding: 0.7rem 1.1rem; z-index: 100; border-radius: 0 0 8px 0;
}
.skip:focus { left: 0; }

/* Scroll reveal */
.reveal { opacity: 0; transform: translateY(14px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; } }

/* Form sits on a white card inside the dark join section — restore dark type. */
.join .form h3 { color: var(--indigo-deep); }
