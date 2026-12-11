// JsonView (a JSON value for people) and JsonLine (one colored line). Tokens only.
export const JSON_VIEW_CSS = /* css */ `
/* JsonView: no braces or quotes */
.dr-json {
    font-size: 12px;
    color: var(--dimos-desktop--primary--fg--normal);
    min-width: 0;
}
.dr-json-str {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}
.dr-json-num {
    font-family: var(--dimos-desktop--font--mono);
    color: var(--dimos-desktop--code--number, var(--dimos-desktop--primary--fg--warn));
}
.dr-json-true { color: var(--dimos-desktop--primary--fg--ok); }
.dr-json-false { color: var(--dimos-desktop--primary--fg--danger); }
.dr-json-empty {
    color: var(--dimos-desktop--primary--fg--muted);
    font-style: italic;
}
.dr-json-table {
    display: inline-grid;
    grid-template-columns: max-content minmax(0, auto);
    gap: 2px 12px;
    text-align: left;
    align-items: baseline;
    max-width: 100%;
}
.dr-json-key {
    color: var(--dimos-desktop--primary--fg--muted);
    font-size: 10.5px;
}
.dr-json-value { min-width: 0; }
.dr-json-value > .dr-json-table {
    padding-left: 8px;
    border-left: 1px solid var(--dimos-desktop--line--hair);
}
.dr-json-list {
    margin: 0;
    padding: 0;
    list-style: none;
    max-width: 100%;
}
/* fits on one line: items side by side, each in a soft chip */
.dr-json-inline {
    display: inline-flex;
    flex-wrap: nowrap;
    gap: 4px;
    overflow: hidden;
    vertical-align: top;
}
.dr-json-inline > .dr-json-item {
    flex: none;
    padding: 0 6px;
    border-radius: var(--dimos-desktop--effect--radius-sm);
    background: var(--dimos-desktop--state--hover);
}
/* too wide: one item per line, numbered */
.dr-json-column {
    display: inline-flex;
    flex-direction: column;
    text-align: left;
    counter-reset: dr-json;
}
.dr-json-column > .dr-json-item {
    display: grid;
    grid-template-columns: 20px minmax(0, auto);
    counter-increment: dr-json;
}
.dr-json-column > .dr-json-item::before {
    content: counter(dr-json);
    color: var(--dimos-desktop--primary--fg--muted);
    font-family: var(--dimos-desktop--font--mono);
    font-size: 10px;
}

/* JsonLine */
.dr-json-line {
    font-family: var(--dimos-desktop--font--mono);
    white-space: nowrap;
}
.dr-jl-key { color: var(--dimos-desktop--code--location, var(--dimos-desktop--primary--fg--info)); }
.dr-jl-str { color: var(--dimos-desktop--code--string); }
.dr-jl-num { color: var(--dimos-desktop--code--number); }
.dr-jl-bool { color: var(--dimos-desktop--code--keyword); }
.dr-jl-null {
    color: var(--dimos-desktop--code--comment, var(--dimos-desktop--primary--fg--muted));
    font-style: italic;
}
.dr-jl-punct { color: var(--dimos-desktop--primary--fg--muted); }
`
