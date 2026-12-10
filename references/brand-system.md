# Brand system — v0.1 review

The values and assets below were extracted from the supplied inPulse references and the editable DOCX embedded in the template kit. Preserve them. New report components extend this foundation; they are not original brand specifications.

## Source-derived foundation

| Token | Value | Intended role |
|---|---|---|
| Teal | `#0D4940` | Main text, headings, strong rules |
| Berry | `#833454` | Restrained emphasis |
| Coral | `#FF746A` | Accent and selected data series |
| Lavender | `#C2A5C1` | Soft visual emphasis and secondary series |
| Keylime | `#DADB80` | Occasional highlighted data |
| Cloud | `#F2F2E9` | Page/background family |
| Clay | `#A5918B` | Secondary neutral |

Use dark teal for readable text on pale colors. Do not assume every palette pair has sufficient contrast. Color must not be the only way to distinguish a status or data series.

| Property | Source value |
|---|---|
| Page | US Letter, 612 × 792 pt |
| Side margins | 57.6 pt |
| Logo width | 104.4 pt, aspect ratio preserved |
| Logo top position | 36 pt |
| Title top position | 108 pt |
| English headings | Playfair Display |
| English body | DM Sans |

## Canonical local assets

- `assets/brand/image1.png`: original transparent logo, 1718 × 719 px.
- `assets/brand/image2.png`: original cover background, 1275 × 1650 px.
- `assets/brand/image3.png`: original content-page background, 1275 × 1650 px.
- `assets/fonts/DM_Sans_Regular.ttf` and `DM_Sans_Bold.ttf`.
- `assets/fonts/Playfair_Display_Regular.ttf` and `Playfair_Display_Bold.ttf`.
- Font license files are retained beside the fonts. Preserve them when sharing the package.

Assets and paths are relative to the skill directory. Place each full-page background at its original page aspect ratio without cropping or changing its colors. Preserve the logo's transparency and proportions. Do not reconstruct the waves with approximate curves or replace the logo with typed text.

The retained source PDFs and editable template in `assets/source-references/` are the visual comparison baseline. Placeholder wording in them is not required report content.

## Proposed extensions for review

The component library introduces table layouts, metrics, callouts, charts, architecture blocks, technical content, and pagination behavior. Their detailed spacing, font sizes, semantic treatments, and connector rules are proposed additions rather than extracted brand rules. Keep these styles centralized in the renderer so one revision updates all future reports.

Use flat surfaces, modest borders, generous enough spacing for print, and limited accents. Reserve strong color for information that needs attention. Keep repeated components consistent; do not decorate every heading or paragraph with an icon.

Arabic is an on-request extension. IBM Plex Sans Arabic is the proposed Arabic face, subject to font availability, license retention, and visual validation. Do not describe it as part of the supplied English brand specification. Maintain LTR technical fragments and preserve the logo and backgrounds without mirroring.

Reference guidance adapted from [unslop by Damir Sokolovsky](https://heydamir.design/unslop), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Brand fidelity takes precedence over general style recommendations.

## Source map

- Palette and color roles: Brand Guidelines Part 1, page 8.
- English font roles: Part 1, pages 9-10; report sizes verified against embedded DOCX styles.
- Logo and waves: original DOCX word/media files from the attached document kit.
- Geometry: DOCX section and header XML; original PDF pages 1-3.
- Arabic font source: [Google Fonts / IBM Plex Sans Arabic](https://github.com/google/fonts/tree/main/ofl/ibmplexsansarabic). The OFL license is bundled.
- Exact file hashes: [asset-manifest.json](asset-manifest.json).
