// Page basics and typography. Conventions for every styles/*.js file:
// - classes are `dr-<component>` (modifiers `dr-<component>--<modifier>` or state attributes like [aria-pressed])
// - colors, radii, shadows and fonts come only from Desktop's tokens: var(--dimos-desktop--primary--fg--normal), var(--dimos-desktop--primary--fg--accent), color-mix() of
//   tokens; never a hex/rgb/hsl literal
// - light skins get the base rules; dark skins add `:root[data-dr-dark]` rules (the provider sets that attribute
//   from the skin's color-scheme), the way Desktop's own Research (light) and Portal (dark) docs differ
export const BASE_CSS = /* css */ `
.dr-body {
    margin: 0;
    color: var(--dimos-desktop--primary--fg--normal);
    background: var(--dimos-desktop--primary--bg--page);
    font: 14px/1.55 var(--dimos-desktop--font--body);
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.2s ease, color 0.2s ease;
}
:root {
    --dr-focus: 0 0 0 3px var(--dimos-desktop--state--ring);
    --dr-gap: 8px;
    --dr-control-h: 34px;
    --dr-control-h-sm: 26px;
}
:root[data-dr-dark] {
    --dr-focus: 0 0 0 1px var(--dimos-desktop--primary--fg--accent), 0 0 14px var(--dimos-desktop--state--ring);
}
.dr-root,
.dr-root *,
[class^="dr-"],
[class*=" dr-"],
[class^="dr-"]::before,
[class*=" dr-"]::after {
    box-sizing: border-box;
}
.dr-body ::selection {
    background: var(--dimos-desktop--tint--bg--selected);
}
.dr-body :where(button, input, select, textarea, option) {
    font-family: var(--dimos-desktop--font--body);
}
.dr-body :where(input, textarea)::placeholder {
    color: var(--dimos-desktop--primary--fg--placeholder);
}
.dr-body :where(input[type="checkbox"], input[type="radio"], input[type="range"], progress) {
    accent-color: var(--dimos-desktop--primary--fg--accent);
}
.dr-scroll {
    overflow: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--dimos-desktop--line--strong) transparent;
}

/* typography */
.dr-h1, .dr-h2, .dr-h3, .dr-title {
    margin: 0;
    color: var(--dimos-desktop--primary--fg--normal);
}
.dr-h1 {
    font: 400 30px/1.1 var(--dimos-desktop--font--display);
    letter-spacing: -0.01em;
}
:root[data-dr-dark] .dr-h1 {
    font: 400 18px/1.3 var(--dimos-desktop--font--display);
    letter-spacing: var(--dimos-desktop--text--label-track);
    text-transform: var(--dimos-desktop--text--label-case);
}
.dr-title {
    font: 400 var(--dimos-desktop--heading--title-size, 13px)/1.2 var(--dimos-desktop--heading--title-font, var(--dimos-desktop--font--display));
    letter-spacing: var(--dimos-desktop--heading--title-track, 0.1em);
    text-transform: var(--dimos-desktop--heading--title-case, none);
    white-space: nowrap;
}
.dr-h2 {
    font: 500 10.5px/1.5 var(--dimos-desktop--font--mono);
    letter-spacing: var(--dimos-desktop--text--label-track);
    text-transform: var(--dimos-desktop--text--label-case);
    color: var(--dimos-desktop--heading--color, var(--dimos-desktop--primary--fg--accent));
    display: flex;
    align-items: center;
    gap: 8px;
}
:root[data-dr-dark] .dr-h2 {
    font: 400 12px/1.5 var(--dimos-desktop--heading--font, var(--dimos-desktop--font--display));
    text-shadow: var(--dimos-desktop--heading--shadow, none);
}
.dr-h3,
.dr-label {
    font: 500 10.5px/1.5 var(--dimos-desktop--font--mono);
    letter-spacing: var(--dimos-desktop--text--label-track);
    text-transform: var(--dimos-desktop--text--label-case);
    color: var(--dimos-desktop--primary--fg--muted);
}
:root[data-dr-dark] .dr-h3,
:root[data-dr-dark] .dr-label {
    font: 400 10px/1.5 var(--dimos-desktop--font--display);
}
.dr-text { color: var(--dimos-desktop--primary--fg--normal); }
.dr-muted { color: var(--dimos-desktop--primary--fg--muted); }
.dr-mono { font-family: var(--dimos-desktop--font--mono); }
.dr-small { font-size: 12px; }
.dr-ok { color: var(--dimos-desktop--primary--fg--ok); }
.dr-warn { color: var(--dimos-desktop--primary--fg--warn); }
.dr-danger { color: var(--dimos-desktop--primary--fg--danger); }
.dr-link {
    color: var(--dimos-desktop--primary--fg--accent);
    text-decoration: none;
    font-weight: 500;
    border-bottom: 1px solid var(--dimos-desktop--tint--bg--accent);
    cursor: pointer;
}
.dr-link:hover { border-color: var(--dimos-desktop--primary--fg--accent); }
.dr-code-inline {
    font: 12.5px var(--dimos-desktop--font--mono);
    color: var(--dimos-desktop--primary--fg--info);
}
.dr-kbd {
    display: inline-block;
    font: 11px/1.6 var(--dimos-desktop--font--mono);
    padding: 0 5px;
    min-width: 18px;
    text-align: center;
    border: 1px solid var(--dimos-desktop--line--normal);
    border-bottom-width: 2px;
    border-radius: var(--dimos-desktop--effect--radius-sm);
    background: var(--dimos-desktop--primary--bg--input);
    color: var(--dimos-desktop--primary--fg--muted);
}
.dr-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}
@keyframes dr-spin { to { transform: rotate(360deg); } }
@keyframes dr-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes dr-rise-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
    [class^="dr-"], [class*=" dr-"] { animation-duration: 0.01ms !important; transition: none !important; }
}
`
