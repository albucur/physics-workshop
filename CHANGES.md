# CHANGES: build-admin (against main 8f33422 + STATUS.md)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`).
Spec: `content-scripts/ADMIN-MODE.md` (book-notes `docs/content-scripts/`).

## What's new: Professor Mode (admin)
- **Entry:** a small dim build label sits at the bottom of the hub (`BUILD V9 · ADMIN`). A **3-second long-press** on it opens a password prompt. A short press does nothing. Wrong password: "Nope.", with a lockout that doubles (2, 4, 8 s, capped at 30 s). The password is checked as a **SHA-256 hash** (`crypto.subtle`) against a constant in `assets/js/admin.js`; the password itself is nowhere in the code.
- **Session:** `sessionStorage` only (ends when the tab closes). A fixed top banner on every page: **PROFESSOR MODE**, `CONSOLE`, `WRITES: OFF/ON`, `EXIT`.
- **Free navigation:** locked chapter tiles are tappable (dashed, tagged ADMIN; chapters III to VIII have no files yet, so they say "not built yet"); every Lab Archive record that has content opens, including sealed ones; the intro is skipped. Lessons and tabs were already open.
- **No progress written:** while WRITES is OFF (default) the store's write functions are no-ops, so playing toys cannot change Avram's progress on the device. WRITES ON (with confirm) allows testing writes.
- **Console (`admin/index.html`):**
  - **Save-code viewer, read-only:** paste a PWS1 code; it is validated with the existing `PW_SAVE.decode` (format, CRC, version) and reported per lesson (done / not done, toy stars, Field Test stars, Expert mission), parts online, archive records unlocked, the saved timestamp (local and ISO UTC) and the Ledger if the code has one (today none does). It never touches `pw.v1`.
  - **Extras, each behind a confirm:** LOAD THIS CODE INTO THIS DEVICE (backup first, UNDO), RESET THIS DEVICE (backup first, UNDO).
  - **Jump list** to every built chapter, lesson and archive record.
- **Honest note:** client-side protection is light. The site and hash are public. Use a long passphrase.
- **sw.js** cache bumped to `pw-v9`; new files precached.

## Changed files (17)
- `index.html` (version label, admin-aware tiles, loads admin.js and admin.css)
- `archive/index.html`, `archive/record.html` (admin bypasses the sealed rule)
- `assets/js/intro.js` (skipped in admin mode)
- `sw.js`
- `chapters/ch1/index.html`, `chapters/ch1/preview.html`, `chapters/ch1/f1..f4/index.html`, `chapters/ch2/index.html`, `chapters/ch2/f1..f4/index.html` (one line each: load `admin.js` after `store.js`)
- `CHANGES.md` (this file), `STATUS.md`, `PATCH-LIST.md`

## Added files (5)
- `assets/js/admin.js`, `assets/js/admin-console.js`, `assets/css/admin.css`
- `admin/index.html`, `admin/admin.css`

## Removed files (0)
- none
