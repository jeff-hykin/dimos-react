// Alerts, toasts, modals, spinners, progress, empty states. Tokens only (see base.js).
export const FEEDBACK_CSS = /* css */ `
.dr-alert {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid var(--dimos-desktop--line--normal);
    border-left: max(var(--dimos-desktop--control--list-rule, 2px), 1px) solid var(--dr-tone, var(--dimos-desktop--primary--fg--info));
    border-radius: var(--dimos-desktop--effect--radius-md);
    background: color-mix(in srgb, var(--dr-tone, var(--dimos-desktop--primary--fg--info)) 7%, var(--dimos-desktop--primary--bg--panel));
    color: var(--dimos-desktop--primary--fg--normal);
    font-size: 13.5px;
    --dr-tone: var(--dimos-desktop--primary--fg--info);
}
.dr-alert--ok { --dr-tone: var(--dimos-desktop--primary--fg--ok); }
.dr-alert--warn { --dr-tone: var(--dimos-desktop--primary--fg--warn); }
.dr-alert--danger { --dr-tone: var(--dimos-desktop--primary--fg--danger); }
.dr-alert-icon { display: inline-flex; color: var(--dr-tone); padding-top: 1px; }
.dr-alert-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.dr-alert-title { font-weight: 600; }
:root[data-dr-dark] .dr-alert-title { font-weight: 500; letter-spacing: 0.02em; }
.dr-alert-text { color: var(--dimos-desktop--primary--fg--muted); }
.dr-alert-actions { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }

.dr-toasts {
    position: fixed;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: min(420px, calc(100vw - 24px));
    pointer-events: none;
}
.dr-toasts--bottom-right { right: 12px; bottom: calc(12px + var(--dim-inset-bottom, 0px)); }
.dr-toasts--bottom { left: 50%; transform: translateX(-50%); bottom: calc(12px + var(--dim-inset-bottom, 0px)); }
.dr-toasts--top-right { right: 12px; top: calc(12px + var(--dim-inset-top, 0px)); }
.dr-toasts--top { left: 50%; transform: translateX(-50%); top: calc(12px + var(--dim-inset-top, 0px)); }
.dr-toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 8px 12px;
    background: var(--dimos-desktop--primary--bg--raised);
    color: var(--dimos-desktop--primary--fg--normal);
    border: 1px solid var(--dimos-desktop--line--normal);
    border-left: max(var(--dimos-desktop--control--list-rule, 2px), 1px) solid var(--dr-tone, var(--dimos-desktop--primary--fg--info));
    border-radius: var(--dimos-desktop--effect--radius-lg);
    box-shadow: var(--dimos-desktop--effect--shadow-lg);
    backdrop-filter: var(--dimos-desktop--effect--blur);
    font-size: 13.5px;
    animation: dr-rise-in 0.18s ease;
    --dr-tone: var(--dimos-desktop--primary--fg--info);
}
.dr-toast--ok { --dr-tone: var(--dimos-desktop--primary--fg--ok); }
.dr-toast--warn { --dr-tone: var(--dimos-desktop--primary--fg--warn); }
.dr-toast--danger { --dr-tone: var(--dimos-desktop--primary--fg--danger); }
.dr-toast-icon { display: inline-flex; color: var(--dr-tone); }
.dr-toast-body { flex: 1; min-width: 0; }
.dr-toast-title { font-weight: 600; }
.dr-toast-text { color: var(--dimos-desktop--primary--fg--muted); overflow-wrap: anywhere; }
.dr-toast-title + .dr-toast-text { font-size: 12.5px; }

.dr-scrim {
    position: fixed;
    inset: 0;
    z-index: 900;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: var(--dimos-desktop--overlay--scrim);
    animation: dr-fade-in 0.15s ease;
}
.dr-modal {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: calc(100vh - 32px);
    background: var(--dimos-desktop--primary--bg--raised);
    color: var(--dimos-desktop--primary--fg--normal);
    border: 1px solid var(--dimos-desktop--line--normal);
    border-radius: var(--dimos-desktop--effect--radius-xl);
    box-shadow: var(--dimos-desktop--effect--shadow-lg);
    outline: none;
    animation: dr-rise-in 0.18s ease;
}
.dr-modal--sm { max-width: 400px; }
.dr-modal--md { max-width: 560px; }
.dr-modal--lg { max-width: 860px; }
.dr-modal--xl { max-width: 1100px; height: min(720px, calc(100vh - 32px)); }
.dr-modal--xl .dr-modal-body { flex: 1; min-height: 0; }
.dr-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 12px 12px 16px;
    border-bottom: 1px solid var(--dimos-desktop--line--hair);
}
.dr-modal-title { font: 400 20px/1.2 var(--dimos-desktop--font--display); }
:root[data-dr-dark] .dr-modal-title { font-size: 11px; letter-spacing: var(--dimos-desktop--text--label-track); text-transform: var(--dimos-desktop--text--label-case); color: var(--dimos-desktop--primary--fg--muted); }
.dr-modal-body { padding: 16px; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
.dr-modal-foot { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--dimos-desktop--line--hair); }
.dr-modal-message { margin: 0; color: var(--dimos-desktop--primary--fg--muted); }

.dr-spinner {
    display: inline-block;
    flex: none;
    width: 18px;
    height: 18px;
    border: 2px solid var(--dimos-desktop--line--normal);
    border-top-color: var(--dimos-desktop--primary--fg--accent);
    border-radius: 50%;
    animation: dr-edges 1.2s linear infinite;
}
/* it doesn't turn (a square one, in a square skin, wobbled): the highlight walks its edges, top → right → bottom → left */
@keyframes dr-edges {
    0%, 100% { border-color: var(--dimos-desktop--primary--fg--accent) var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal); }
    25% { border-color: var(--dimos-desktop--line--normal) var(--dimos-desktop--primary--fg--accent) var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal); }
    50% { border-color: var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal) var(--dimos-desktop--primary--fg--accent) var(--dimos-desktop--line--normal); }
    75% { border-color: var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal) var(--dimos-desktop--line--normal) var(--dimos-desktop--primary--fg--accent); }
}
@media (prefers-reduced-motion: reduce) {
    .dr-spinner { animation-name: none !important; }
}
.dr-spinner--inline { width: 13px; height: 13px; border-width: 2px; }
.dr-progress { position: relative; height: 4px; width: 100%; overflow: hidden; border-radius: var(--dimos-desktop--effect--radius-pill); background: var(--dimos-desktop--control--track); --dr-tone: var(--dimos-desktop--primary--fg--accent); }
.dr-progress--ok { --dr-tone: var(--dimos-desktop--primary--fg--ok); }
.dr-progress--warn { --dr-tone: var(--dimos-desktop--primary--fg--warn); }
.dr-progress--danger { --dr-tone: var(--dimos-desktop--primary--fg--danger); }
.dr-progress-fill { height: 100%; background: var(--dr-tone); transition: width 0.2s ease; }
:root[data-dr-dark] .dr-progress-fill { box-shadow: var(--dimos-desktop--effect--glow-shadow); }
.dr-progress--indeterminate .dr-progress-fill { width: 35%; position: absolute; animation: dr-progress-slide 1.2s ease-in-out infinite; }
@keyframes dr-progress-slide { from { left: -35%; } to { left: 100%; } }
.dr-ring { position: relative; display: inline-flex; align-items: center; justify-content: center; --dr-tone: var(--dimos-desktop--primary--fg--accent); }
.dr-ring--ok { --dr-tone: var(--dimos-desktop--primary--fg--ok); }
.dr-ring--warn { --dr-tone: var(--dimos-desktop--primary--fg--warn); }
.dr-ring--danger { --dr-tone: var(--dimos-desktop--primary--fg--danger); }
.dr-ring svg { position: absolute; inset: 0; }
.dr-ring-track { stroke: var(--dimos-desktop--control--track); }
.dr-ring-fill { stroke: var(--dr-tone); stroke-linecap: round; transition: stroke-dashoffset 0.2s ease; }
.dr-ring-label { font: 11px var(--dimos-desktop--font--mono); color: var(--dimos-desktop--primary--fg--normal); }
.dr-skeleton {
    display: block;
    border-radius: var(--dimos-desktop--effect--radius-sm);
    background: linear-gradient(90deg, var(--dimos-desktop--state--hover), var(--dimos-desktop--tint--bg--selected), var(--dimos-desktop--state--hover));
    background-size: 200% 100%;
    animation: dr-shimmer 1.4s ease infinite;
}
@keyframes dr-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

.dr-empty { display: flex; align-items: center; justify-content: center; padding: 32px 16px; text-align: center; }
.dr-empty--layer { position: absolute; inset: 0; z-index: 5; pointer-events: none; padding-bottom: calc(32px + var(--dim-inset-bottom, 0px)); }
.dr-empty--layer .dr-empty-inner { pointer-events: auto; background: var(--dimos-desktop--overlay--glass, var(--dimos-desktop--primary--bg--panel)); border: 1px solid var(--dimos-desktop--line--normal); border-radius: var(--dimos-desktop--effect--radius-lg); padding: 20px 24px; backdrop-filter: var(--dimos-desktop--effect--blur); }
.dr-empty-inner { display: flex; flex-direction: column; align-items: center; gap: 8px; max-width: 420px; }
.dr-empty-icon { color: var(--dimos-desktop--primary--fg--muted); display: inline-flex; }
.dr-empty--danger .dr-empty-icon { color: var(--dimos-desktop--primary--fg--danger); }
.dr-empty--warn .dr-empty-icon { color: var(--dimos-desktop--primary--fg--warn); }
.dr-empty-title { font: 400 18px/1.3 var(--dimos-desktop--font--display); color: var(--dimos-desktop--primary--fg--normal); }
:root[data-dr-dark] .dr-empty-title { font-size: 11px; letter-spacing: var(--dimos-desktop--text--label-track); text-transform: var(--dimos-desktop--text--label-case); }
.dr-empty-text { color: var(--dimos-desktop--primary--fg--muted); font-size: 13.5px; }
.dr-empty-actions { display: flex; gap: 8px; margin-top: 6px; flex-wrap: wrap; justify-content: center; }
/* notice: Desktop's first-run card. Research: a hairline card, a display sentence, a mono micro-label in the accent;
   Portal: a square panel with an accent edge, a sans sentence, a display micro-label */
.dr-empty--notice { padding: 16px; }
.dr-empty--notice.dr-empty--layer { display: grid; place-items: center; padding: 16px; }
.dr-empty--notice .dr-empty-inner,
.dr-empty--notice.dr-empty--layer .dr-empty-inner {
    box-sizing: border-box;
    width: min(480px, 100%);
    max-width: none;
    align-items: stretch;
    gap: 10px;
    padding: 22px 24px;
    text-align: left;
    background: var(--dimos-desktop--overlay--card);
    color: var(--dimos-desktop--primary--fg--normal);
    border: 1px solid var(--dimos-desktop--line--normal);
    border-radius: var(--dimos-desktop--effect--radius-lg);
    box-shadow: var(--dimos-desktop--effect--shadow);
    backdrop-filter: none;
}
.dr-empty--notice .dr-empty-label {
    font: 500 10.5px/1.5 var(--dimos-desktop--font--mono);
    letter-spacing: var(--dimos-desktop--text--label-track);
    text-transform: var(--dimos-desktop--text--label-case);
    color: var(--dimos-desktop--primary--fg--accent);
}
.dr-empty--notice .dr-empty-inner--warn .dr-empty-label { color: var(--dimos-desktop--primary--fg--warn); }
.dr-empty--notice .dr-empty-inner--busy .dr-empty-label::after { content: " …"; }
.dr-empty--notice .dr-empty-title { font: 400 24px/1.2 var(--dimos-desktop--font--display); letter-spacing: -0.01em; text-transform: none; }
.dr-empty--notice .dr-empty-text { font: 400 13.5px/1.55 var(--dimos-desktop--font--body); }
.dr-empty--notice .dr-empty-text code { font-size: 12.5px; }
.dr-empty--notice .dr-empty-actions { justify-content: flex-start; }
:root[data-dr-dark] .dr-empty--notice .dr-empty-inner {
    background: var(--dimos-desktop--overlay--panel);
    border: 1px solid var(--dimos-desktop--line--normal);
    border-left: 2px solid var(--dimos-desktop--primary--fg--accent);
    box-shadow: none;
}
:root[data-dr-dark] .dr-empty--notice .dr-empty-inner--warn { border-left-color: var(--dimos-desktop--primary--fg--warn); }
:root[data-dr-dark] .dr-empty--notice .dr-empty-label { font: 400 10px/1.5 var(--dimos-desktop--font--display); color: var(--dimos-desktop--primary--fg--muted); }
:root[data-dr-dark] .dr-empty--notice .dr-empty-title { font: 500 16px/1.4 var(--dimos-desktop--font--body); letter-spacing: 0; text-transform: none; }
`
