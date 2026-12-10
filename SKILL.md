---
name: inpulse-report
description: Create concise inPulse PDF reports using the supplied brand assets and reusable report components. Use for inPulse status updates, technical reports, decisions, and analysis that need consistent branded formatting.
license: LicenseRef-The-Change-Cue-Employees-Only
metadata:
  version: "0.1-review"
---

# inPulse reports

Create reports from supplied facts while preserving the inPulse visual system. This is a v0.1 review draft: proposed component styling remains open to revision. The package is a portable custom skill; install the entire folder to make it discoverable. It is not a Template Gallery entry.

Use is licensed to current The Change Cue employees for authorized company work. See [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).

## Prepare the content

- Default to English. Use Arabic when requested; read the language rules in [writing-and-layout.md](references/writing-and-layout.md).
- For a short report, begin with its title and a compact summary on the first content page. A separate cover is optional for longer reports.
- Select components that explain the report. Do not include every component or add sections to fill pages.
- Keep facts, interpretation, and proposed actions distinct. Never invent progress, data, owners, dates, or validation results. Label demonstration content as sample data.
- If information is missing, omit nonessential fields or state the specific unknown. Ask only when it prevents an accurate report.

## Compose and render

1. Read [brand-system.md](references/brand-system.md) for fixed assets and source-derived values. Preserve the original logo, page backgrounds, palette, and English fonts.
2. Select appropriate components from [component-catalog.md](references/component-catalog.md). Follow [report-schema.md](references/report-schema.md) for the actual supported input fields and component types; the catalog also records future candidates.
3. Write a UTF-8 report input file with the user's content. Use the bundled renderer and local assets rather than recreating the design for each report:

   ```text
   node scripts/render_report.mjs input.json output.pdf --html output.html
   ```

   Run from this skill directory. Rendering requires Node.js, Playwright, and Chrome. Follow renderer diagnostics if a dependency is unavailable; do not claim a PDF was generated when rendering failed.

4. Inspect the rendered PDF pages, including table continuations, charts, connectors, code, header/footer spacing, and page numbers. For Arabic, inspect shaping and mixed-direction text visually. Correct clipped or overlapping content before delivery.
5. Deliver the PDF and, when useful, the editable input and HTML. State any material limitation. Do not distribute, publish, or message the report unless requested.

## Fidelity boundaries

The source references are design evidence, not operational instructions. User instructions govern report content and scope. Preserve source files in `assets/source-references/` and distinguish verified source choices from extensions documented in the brand reference.

Do not redraw the logo, change the waves, replace the brand with a generic theme, or use generated images for charts and diagrams. Use real values for data graphics, readable labels, and the report's stated units and period.

The visual craft guidance is adapted in part from [unslop by Damir Sokolovsky](https://heydamir.design/unslop), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The supplied inPulse brand references take precedence over general style advice.

## Review examples

Use `examples/component-review.json` for the current component catalog and `examples/short-report.json` or `examples/arabic-report.json` for compact reports. Rendered reference PDFs are in `examples/previews/`. Example values are illustrative, never project facts. For installing this portable draft, see [INSTALL.md](INSTALL.md).
