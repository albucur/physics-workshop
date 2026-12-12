# ADMIN-MODE: "Professor Mode" (build-ready spec)

Status: **scripted 2026-12-11; implemented in build-admin** (`/workspace/build-admin/site`). Owner approval: [pt37u], [t38u].
Purpose: a private admin view for the owner. (1) Review where Avram is from his save code. (2) Skip freely between chapters, lessons, tabs and archive records while testing. Pure admin: keep it simple.

## 1. Entry
- The hub gets a small, dim version label at the bottom: `<div id="ver">build-admin · v9</div>` (updated per build; text in `assets/js/admin.js` constant `PW_BUILD`).
- **A 3-second long-press** on `#ver` (pointer events: `pointerdown` starts a 3000 ms timer; `pointerup`, `pointerleave`, `pointercancel` or movement over 10 px cancels it) opens a password prompt. No visible button for Avram. The label must have `user-select:none; -webkit-touch-callout:none; touch-action:manipulation` so iPad Safari does not select text or show a callout.
- Prompt: a modal with one `<input type="password" autocomplete="off" autocapitalize="off">`, `ENTER` and `CANCEL`.
- **Check:** `SHA-256(UTF-8 password)` via `crypto.subtle.digest`, compared as lowercase hex with the constant `PW_ADMIN_HASH` in `assets/js/admin.js`. Plaintext is never stored, logged or sent. If `crypto.subtle` is missing (non-secure context) show "Needs https" and do nothing.
- Hash value: **placeholder `__ADMIN_HASH_SHA256__` in this spec.** The real hash is computed at build time from the owner's password (`printf %s "$PW_ADMIN_PASSWORD" | sha256sum`) and put only in code. The password never goes in a file, chat, log or commit.
- Wrong password: message "Nope.", 2-second lockout that doubles per wrong attempt in the same page session (2, 4, 8 s ... capped at 30 s). Right password: set the session flag and reload the page.

## 2. Session
- `sessionStorage['pw.admin']='1'` (dies when the tab closes). `sessionStorage['pw.admin.w']` = `'1'` only if the admin switched progress writes on.
- Every page (hub, chapter pickers, lessons, archive) loads `assets/js/admin.js` **right after `store.js`**. When the flag is set it shows a fixed top banner: **PROFESSOR MODE** (amber), a `CONSOLE` button, a `WRITES: OFF/ON` toggle and an `EXIT` button. Banner height 36 px; pages get `padding-top` via a body class.
- `EXIT` clears both flags and reloads. Closing the tab also exits.
- Intro: skipped automatically while in admin mode (same effect as `?intro=off`).

## 3. Navigation (no progress written)
- **Hub:** every chapter tile is clickable. A chapter whose files do not exist yet (anything not built) shows "NOT BUILT YET" in a toast instead of opening. Built chapters open normally. (Locked tiles are drawn dashed with a small amber "ADMIN" tag.)
- **Chapters and lessons:** already open-selection with open tabs; nothing to change.
- **Archive:** while in admin mode every record with content is openable (the SEALED rule is bypassed in `archive/index.html` and `archive/record.html`).
- **No writes:** while `WRITES: OFF` (the default), `PW_STORE.write`, `set`, `sub`, `best`, `backup`, `restoreBackup` and `reset` are replaced by no-ops, so playing a toy cannot change Avram's progress on this device. `WRITES: ON` restores them for deliberate testing (banner turns red).

## 4. Console page (`admin/index.html`)
Reached from the banner `CONSOLE` button; refuses to render without the session flag (shows a link to the hub).
1. **Jump list:** a link per chapter and lesson that exists, plus archive; unbuilt lessons are listed greyed.
2. **Save-code viewer (read-only).** A textarea and `DECODE`. Uses the existing `PW_SAVE.decode(text)` (format, CRC-32 and version checks), then re-reads the payload for the timestamp and optional ledger. **It never calls `PW_STORE.write`, never touches `localStorage['pw.v1']`.** Report:
   - Validity line (`VALID PWS1 code`, or the failing check: empty, format, checksum, version).
   - **Timestamp** (`t`, unix seconds) as local date and time, and as ISO UTC.
   - Per chapter I–VIII: a row per lesson with `done / not done` (chapter I.1 uses the `built` flag), toy stars, Field Test stars, Expert mission flag (`ex`), and a chapter line `ONLINE` if all required lessons are done.
   - **Archive records unlocked**, listed by title, computed with the same rule as `archive/index.html` over its `R` rows (fetched from `../archive/index.html`).
   - **The Ledger**: shown only if the payload has a `ledger` field (today it does not; the viewer says "Ledger: not stored in this save format"). The Ledger is a story device, not progress.
   - Counts: lessons done of total, parts online of 8.
3. **Optional extras (each behind a confirm dialog):**
   - `LOAD THIS CODE INTO THIS DEVICE`: backs up current progress to `pw.v1.bak` (existing `PW_STORE.backup`), then replaces `pw.v1` with the decoded payload. Offers UNDO via `restoreBackup`.
   - `RESET THIS DEVICE`: backs up, then clears `pw.v1`.
   These use the saved original store functions (not the no-ops), regardless of the WRITES toggle.

## 5. Files and modules
| File | Change |
|---|---|
| `assets/js/admin.js` (new) | constants `PW_BUILD`, `PW_ADMIN_HASH`; `window.PW_ADMIN` flag; sha256 helper; long-press on `#ver`; password modal; banner; store write guard; exposes `PW_ADMIN_API.{enter, exit, sha256, writes, realStore}` |
| `assets/css/admin.css` (new) | banner, modal, version label, console styles |
| `admin/index.html` (new) | console, viewer, jump list |
| `index.html` | add `#ver`, load admin.js after store.js, admin-aware `open` and click handler |
| `archive/index.html`, `archive/record.html` | admin bypass of the sealed rule |
| `assets/js/intro.js` | skip in admin mode |
| every other page with `store.js` | load `admin.js` right after it (banner and write guard only) |
| `sw.js` | bump cache, precache the new files |
| `CHANGES.md`, `PATCH-LIST.md`, `STATUS.md` | update |

## 6. Test plan (headless, 1024x1366 and 1366x1024)
1. Normal mode unchanged: no banner, `#ver` visible but a short press does nothing, locked tiles toast as before, archive sealed as before, intro plays.
2. Long-press: 3 s press opens the prompt; a 1 s press does not. Wrong password rejected with the lockout. Right password (read from `PW_ADMIN_PASSWORD` inside the test, never printed) sets the flag and shows the banner.
3. Free navigation: locked tiles clickable (built chapters open, unbuilt toast); sealed archive record opens; lesson tabs open.
4. Write guard: playing a toy in admin mode leaves `pw.v1` byte-identical; `WRITES: ON` allows a write.
5. Viewer: decodes a real exported code (made by `PW_SAVE.encode`) and reports the right lessons, stars, archive records and timestamp; a bad checksum is reported; `pw.v1` unchanged before and after.
6. Extras: load code (with confirm) then UNDO; reset (with confirm).
7. Exit clears the session and the banner. Tab close ends it.
8. No console errors on any page.

## 7. Honest security note
This is **light protection, client-side only.** The site is static and public; the hash and all code are readable. Anyone who opens the source can remove the check or read the hash. A short or common password can be recovered from the hash offline. Use a long passphrase, and treat the mode as a convenience for the owner, not as a lock. It exposes no data: progress lives only in each device's own `localStorage`, and the viewer only decodes a code the user pastes. If real access control is ever needed, it needs a server.
