
def ins_before(path, marker, text):
    s=open(path,encoding='utf-8').read(); assert s.count(marker)>=1,(path,marker); i=s.index(marker); open(path,'w',encoding='utf-8').write(s[:i]+text+s[i:])
def ins_after_line(path, marker, text):
    s=open(path,encoding='utf-8').read(); assert s.count(marker)==1,(path,marker); i=s.index(marker)+len(marker); open(path,'w',encoding='utf-8').write(s[:i]+text+s[i:])
ins_before('CHANGES.md','## v25 (2026-12-12 ET, local)',"""## v26 (2026-12-12 ET): the teaser becomes the intro
- New: assets/video/build-the-suit-teaser.mp4 (1920x1080, 30 fps, H.264 High + AAC stereo 48 kHz, faststart, 178.7 s, 20.6 MB, about -14 LUFS) and assets/video/teaser-poster.jpg (frame 0 title card, 1920x1080). Re-encoded from the final 2560x1440 teaser with 2-pass 780k video + 128k audio.
- New: assets/js/teaser.js + assets/css/teaser.css = the teaser theater (poster, PLAY INTRO beside SKIP TO WORKSHOP, play/pause, scrub bar, mute, full screen; Esc skips). window.PW_TEASER.open({autoplay,fallback,onclose}).
- Intro gate: now shows the teaser poster; primary button WATCH THE TEASER (its tap is the gesture that starts the video with sound), secondary SKIP TO WORKSHOP. End, skip and Esc fade into the Workshop (PW_INTRO_DONE teaser / teaser-skip / jump). If the MP4 cannot load (offline first visit) the old coded 40 s intro runs as the fallback (intro.js untouched otherwise; PATCH-LIST #17 still open).
- Seen state: pw.ui.v1.teaserSeen set on first play, skip, close or end; a returning visitor goes straight to the Workshop (?intro=on forces the gate). Players who only saw the old intro still get the teaser once.
- Hub: WATCH INTRO button in the header (left of SAVE / RESTORE) opens the theater armed on the poster.
- sw pw-v26: teaser.js, teaser.css and the poster are precached; /video/ (like /audio/) is never intercepted, the MP4 is not precached, so install and offline boot stay light.
- Tests: new tools/test_teaser.py (+ tools/rangeserver.py, a Range-capable static server because python's http.server cannot seek video); test_v22 gate flow now forces ?intro=on and calls PW_INTRO.engage() for the coded intro; version strings pw-v26 / build v26.

""")
ins_before('STATUS.md','## 0. v25 milestone (LOCAL, store archive only)',"""## 0. v26 milestone · Sat 2026-12-12 ET
**v26 = the Build the Suit teaser is the app intro** (owner t67u). Gate poster + WATCH THE TEASER / SKIP TO WORKSHOP, theater with controls, seen state in pw.ui.v1.teaserSeen, hub WATCH INTRO replay, coded 40 s intro kept as the offline fallback, MP4 20.6 MB at 1920x1080 (not precached, SW passes /video/ through). Includes everything from v22 to v25 (Chapters VI-VIII, finale, Ch VI-VIII VERA ASKS), which were local until this publish. Tests: tools/test_teaser.py (all three viewports), full suite results in CHANGES.md v26.

""")
ins_before('PATCH-LIST.md','## v20 (local, 2026-12-12): fixed / added',"""## v26 (2026-12-12 ET)
- **added** (t67u) Teaser video is the app intro: gate poster, WATCH THE TEASER / SKIP TO WORKSHOP, seen state, hub WATCH INTRO replay. Coded 40 s intro stays as offline fallback.
- **open / test on iPad:** teaser starts with sound on the ENGAGE tap (Safari); landscape and portrait controls; full-screen button (iOS uses the native player); scrub bar; the video needs a connection (not cached offline).

""")
s=open('docs/OWNER-RULES-LEDGER.md',encoding='utf-8').read().rstrip('\n')+"""

## v26 (2026-12-12 ET)
- **t67u** Work the final teaser into the app's intro; whatever else is in the app is good as it is; build, publish, usual workflow. Implemented: teaser replaces the gate's ENGAGE intro, seen/skipped is remembered, hub has WATCH INTRO.
"""
open('docs/OWNER-RULES-LEDGER.md','w',encoding='utf-8').write(s)
h=open('docs/HANDOVER.md',encoding='utf-8').read()
a="- Intro audio is deliberately NOT cached (iPad Safari needs real range responses for media), so offline the intro plays silent (PATCH-LIST #4)."
assert h.count(a)==1
h=h.replace(a,a+"\n- v26: the teaser MP4 (assets/video/, 20.6 MB) is likewise never intercepted by the service worker (sw.js skips /audio/ and /video/) and is not precached; teaser.js, teaser.css and the poster are. Offline the gate falls back to the coded intro.")
b="A 40-second, 8-shot in-page overlay on the hub (not a video file)"
assert h.count(b)==1
h=h.replace(b,"**v26: the intro is now the 3-minute teaser video** (assets/video/build-the-suit-teaser.mp4, 1920x1080, 20.6 MB; poster teaser-poster.jpg). The gate (#intro.gated) shows the poster with WATCH THE TEASER (tap = gesture, starts with sound) and SKIP TO WORKSHOP; assets/js/teaser.js is the theater (also opened by the hub's WATCH INTRO button, armed on the poster). Seen/skipped is stored in pw.ui.v1.teaserSeen; returning visitors go straight to the Workshop; ?intro=on forces the gate. The coded 40-second intro described below is kept as the fallback when the MP4 cannot load. Test: tools/test_teaser.py (uses tools/rangeserver.py). Old description follows.\n\n"+b)
open('docs/HANDOVER.md','w',encoding='utf-8').write(h)
