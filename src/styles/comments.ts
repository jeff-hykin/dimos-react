// Comments (dimos-react/comments): the composer, a thread, the badge, and the floating card they open in.
export const COMMENTS_CSS = /* css */ `
.dr-comment-card {
    width: min(340px, calc(100vw - 16px));
    max-height: min(70vh, 520px);
    overflow-y: auto;
    padding: 10px 12px;
    color: var(--dimos-desktop--primary--fg--normal);
    background: var(--dimos-desktop--primary--bg--raised);
    border: 1px solid var(--dimos-desktop--line--normal);
    border-radius: var(--dimos-desktop--effect--radius-lg);
    box-shadow: var(--dimos-desktop--effect--shadow-lg);
    backdrop-filter: var(--dimos-desktop--effect--blur);
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.dr-comment-card > .dr-menu { margin: -6px -8px; border: none; box-shadow: none; background: none; padding: 0; }
.dr-comment-composer, .dr-comment-thread, .dr-comment-writer { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dr-comment-thread + .dr-comment-thread { border-top: 1px solid var(--dimos-desktop--line--normal); padding-top: 10px; }
.dr-comment-heading { display: flex; align-items: center; gap: 7px; font: 12.5px var(--dimos-desktop--font--body); color: var(--dimos-desktop--primary--fg--muted); }
.dr-comment-heading b { color: var(--dimos-desktop--primary--fg--normal); font-weight: 600; }
.dr-comment-heading > svg { color: var(--dimos-desktop--primary--fg--accent); flex: none; }
.dr-comment-target { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dimos-desktop--primary--fg--normal); }
.dr-comment-thread--resolved .dr-comment-heading > svg { color: var(--dimos-desktop--primary--fg--ok); }
.dr-comment-thread--resolved .dr-comment-entries { opacity: 0.7; }
.dr-comment-entries { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.dr-comment-entry { padding-left: 9px; border-left: 2px solid var(--dimos-desktop--line--strong); }
.dr-comment-entry--agent { border-left-color: var(--dimos-desktop--primary--fg--accent); }
.dr-comment-meta { display: flex; gap: 8px; align-items: baseline; font: 11.5px var(--dimos-desktop--font--body); color: var(--dimos-desktop--primary--fg--muted); }
.dr-comment-author { font-weight: 600; color: var(--dimos-desktop--primary--fg--normal); }
.dr-comment-entry--agent .dr-comment-author { color: var(--dimos-desktop--primary--fg--accent); }
.dr-comment-text { font: 13px/1.45 var(--dimos-desktop--font--body); white-space: pre-wrap; overflow-wrap: anywhere; }
.dr-comment-writer .dr-textarea { width: 100%; min-height: 0; resize: vertical; font: 13px/1.4 var(--dimos-desktop--font--body); }
.dr-comment-actions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; }
.dr-comment-hint { margin-right: auto; font: 11px var(--dimos-desktop--font--body); color: var(--dimos-desktop--primary--fg--muted); }
.dr-comment-error { font: 12px var(--dimos-desktop--font--body); color: var(--dimos-desktop--primary--fg--danger); }
.dr-comment-badge {
    appearance: none;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 1px 6px 1px 5px;
    font: 600 11px var(--dimos-desktop--font--body);
    color: var(--dimos-desktop--solid--fg--normal);
    background: var(--dimos-desktop--primary--fg--accent);
    border: none;
    border-radius: var(--dimos-desktop--effect--radius-pill);
    cursor: pointer;
}
`
