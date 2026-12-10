# assets/art/

Intentionally empty for now. All images in the pilot are **CSS placeholders** (`.art-placeholder` in `assets/css/shared.css`).
Reason: the owner wants to approve a visual style swatch for the workshop before more art is generated.

When art is approved: generate 2x2 sheets, crop with `tools/crop_sheet.py` into `assets/art/hub/` and `assets/art/ch1/` (480 to 720 px wide JPEG q80), then wire it in (see docs/HANDOVER.md, "Swapping placeholders for art").
Draft, unapproved exploration sheets are in `tools/sheets/draft-unapproved/`.
