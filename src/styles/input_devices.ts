// Joystick, D-pad, file drop, color swatch, key hints. Tokens only.
export const INPUT_DEVICES_CSS = /* css */ `
/* stick readout */
.dr-stick-indicator { flex: none; }
.dr-stick-indicator__ring { fill: none; stroke: var(--dimos-desktop--line--strong, var(--dimos-desktop--line--normal)); stroke-width: 0.12; }
.dr-stick-indicator__arm { stroke: var(--dimos-desktop--primary--fg--muted); stroke-width: 0.1; }
.dr-stick-indicator__dot { fill: var(--dimos-desktop--primary--fg--muted); }
.dr-stick-indicator--live .dr-stick-indicator__dot { fill: var(--dimos-desktop--primary--fg--accent); }

/* joystick */
.dr-joystick {
    position: relative;
    flex: none;
    border-radius: var(--dimos-desktop--effect--radius-round);
    background: color-mix(in srgb, var(--dimos-desktop--primary--bg--panel) 80%, transparent);
    border: 1px solid var(--dimos-desktop--line--strong);
    box-shadow: var(--dimos-desktop--effect--shadow);
    backdrop-filter: var(--dimos-desktop--effect--blur);
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
}
.dr-joystick--active { cursor: grabbing; border-color: var(--dimos-desktop--primary--fg--accent); }
.dr-joystick--disabled { opacity: 0.45; cursor: not-allowed; }
.dr-joystick__ring {
    position: absolute;
    inset: 18%;
    border: 1px dashed var(--dimos-desktop--line--normal);
    border-radius: var(--dimos-desktop--effect--radius-round);
    pointer-events: none;
}
.dr-joystick__cross {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
        linear-gradient(var(--dimos-desktop--line--hair), var(--dimos-desktop--line--hair)) center / 1px 70% no-repeat,
        linear-gradient(var(--dimos-desktop--line--hair), var(--dimos-desktop--line--hair)) center / 70% 1px no-repeat;
}
.dr-joystick__knob {
    position: absolute;
    left: 50%;
    top: 50%;
    border-radius: var(--dimos-desktop--effect--radius-round);
    background: var(--dimos-desktop--primary--fg--accent);
    border: 2px solid color-mix(in srgb, var(--dimos-desktop--primary--bg--page) 60%, transparent);
    box-shadow: var(--dimos-desktop--effect--shadow-md, none);
    pointer-events: none;
    transition: transform 0.18s ease;
}
:root[data-dr-dark] .dr-joystick__knob {
    background: var(--dimos-desktop--tint--bg--selected);
    border: 1px solid var(--dimos-desktop--primary--fg--accent);
    box-shadow: var(--dimos-desktop--effect--glow-shadow);
}
.dr-joystick--active .dr-joystick__knob { transition: none; }
.dr-joystick__label {
    position: absolute;
    left: 0;
    right: 0;
    bottom: -20px;
    text-align: center;
    font: 500 10px/1.4 var(--dimos-desktop--font--mono);
    letter-spacing: var(--dimos-desktop--text--label-track);
    text-transform: var(--dimos-desktop--text--label-case);
    color: var(--dimos-desktop--primary--fg--muted);
}

/* d-pad */
.dr-dpad {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    grid-template-areas: ". up ." "left center right" ". down .";
    gap: 3px;
    flex: none;
    user-select: none;
    -webkit-user-select: none;
}
.dr-dpad--disabled { opacity: 0.45; }
.dr-dpad__btn,
.dr-dpad__hub {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--dimos-desktop--effect--radius-md);
}
.dr-dpad__btn {
    appearance: none;
    padding: 0;
    color: var(--dimos-desktop--primary--fg--normal);
    background: color-mix(in srgb, var(--dimos-desktop--primary--bg--panel) 85%, transparent);
    border: 1px solid var(--dimos-desktop--line--strong);
    cursor: pointer;
    font: 500 11px var(--dimos-desktop--font--mono);
}
.dr-dpad__btn:hover { background: var(--dimos-desktop--state--hover); border-color: var(--dimos-desktop--primary--fg--accent); }
.dr-dpad__btn:focus-visible { outline: none; box-shadow: var(--dr-focus); }
.dr-dpad__btn[aria-pressed="true"] {
    color: var(--dimos-desktop--solid--fg--normal);
    background: var(--dimos-desktop--primary--fg--accent);
    border-color: var(--dimos-desktop--primary--fg--accent);
}
:root[data-dr-dark] .dr-dpad__btn[aria-pressed="true"] {
    color: var(--dimos-desktop--primary--fg--accent);
    background: var(--dimos-desktop--tint--bg--selected);
    box-shadow: var(--dimos-desktop--effect--glow-shadow);
}
.dr-dpad__btn--up { grid-area: up; }
.dr-dpad__btn--down { grid-area: down; }
.dr-dpad__btn--left { grid-area: left; }
.dr-dpad__btn--right { grid-area: right; }
.dr-dpad__btn--center { grid-area: center; }
.dr-dpad__hub { grid-area: center; background: var(--dimos-desktop--primary--bg--input); border: 1px solid var(--dimos-desktop--line--hair); }

/* file drop */
.dr-filedrop {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 120px;
    padding: 20px;
    text-align: center;
    color: var(--dimos-desktop--primary--fg--muted);
    background: var(--dimos-desktop--primary--bg--input);
    border: 1px dashed var(--dimos-desktop--line--strong);
    border-radius: var(--dimos-desktop--effect--radius-lg);
    cursor: pointer;
    outline: none;
    transition: border-color 0.15s ease, background 0.15s ease;
}
.dr-filedrop:hover { border-color: var(--dimos-desktop--primary--fg--accent); color: var(--dimos-desktop--primary--fg--normal); }
.dr-filedrop:focus-visible { box-shadow: var(--dr-focus); border-color: var(--dimos-desktop--line--focus); }
.dr-filedrop--over {
    border-style: solid;
    border-color: var(--dimos-desktop--primary--fg--accent);
    background: var(--dimos-desktop--tint--bg--selected);
    color: var(--dimos-desktop--primary--fg--accent);
}
.dr-filedrop--disabled { opacity: 0.5; cursor: not-allowed; }
.dr-filedrop__icon { color: var(--dimos-desktop--primary--fg--accent); }
.dr-filedrop__title { font-size: 14px; color: var(--dimos-desktop--primary--fg--normal); }
.dr-filedrop__hint { font-size: 12px; }

/* color swatch */
.dr-swatch { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dr-swatch__pick {
    position: relative;
    display: inline-flex;
    padding: 2px;
    background: var(--dimos-desktop--primary--bg--input);
    border: 1px solid var(--dimos-desktop--compat--input);
    border-radius: var(--dimos-desktop--effect--radius-sm);
    cursor: pointer;
}
.dr-swatch__pick:hover { border-color: var(--dimos-desktop--primary--fg--accent); }
.dr-swatch__pick:focus-within { box-shadow: var(--dr-focus); border-color: var(--dimos-desktop--line--focus); }
.dr-swatch__pick--disabled { opacity: 0.5; cursor: not-allowed; }
.dr-swatch__color {
    width: 36px;
    height: 20px;
    border-radius: var(--dimos-desktop--effect--radius-sm);
    box-shadow: inset 0 0 0 1px var(--dimos-desktop--line--hair);
}
.dr-swatch__preset {
    appearance: none;
    width: 18px;
    height: 18px;
    padding: 0;
    border: 1px solid var(--dimos-desktop--line--normal);
    border-radius: var(--dimos-desktop--effect--radius-round);
    cursor: pointer;
}
.dr-swatch__preset:hover { transform: scale(1.12); }
.dr-swatch__preset[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--dimos-desktop--primary--bg--page), 0 0 0 3px var(--dimos-desktop--primary--fg--accent); }

/* key hints */
.dr-keyhints {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    font-size: 12px;
    color: var(--dimos-desktop--primary--fg--muted);
}
.dr-keyhints--vertical { flex-direction: column; gap: 5px; }
.dr-keyhints__item { display: inline-flex; align-items: center; gap: 3px; }
.dr-keyhints__label { margin-left: 4px; }
`
