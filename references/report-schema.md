# Report input and rendering — v0.1

This reference describes the current `scripts/render_report.mjs`, `paginate.js`, and `visuals.mjs`. Input is UTF-8 JSON. Unknown component types fail rendering.

## Run

Use Node.js 20+, the `playwright` package, and an installed Chrome browser. The package includes a `package.json`; install its dependencies if Playwright is not already available. Keep all bundled fonts and brand assets with the skill.

From the skill directory:

```text
node scripts/render_report.mjs examples/short-report.json output/report.pdf --html output/report.html
```

Optional environment variables:

- `INPULSE_NODE_MODULES`: absolute path to an existing `node_modules` directory containing Playwright.
- `INPULSE_BROWSER`: absolute path to a Chromium-compatible browser executable. Without it, Playwright launches the installed `chrome` channel.

Input and output paths are resolved from the working directory. Figure asset paths are resolved from the skill directory. The PDF path must end in `.pdf`. Input, HTML, and PDF paths must differ.

The renderer writes the PDF, a self-contained HTML file, and a sibling `.validation.json` with page count and overflow findings. If `--html` is omitted, the HTML uses the PDF's base filename. Rendering blocks HTTP/HTTPS requests; all assets are local and embedded. A successful overflow check does not replace visual inspection.

## Document object

```json
{
  "title": "Release review",
  "subtitle": "Optional context",
  "author": "Product team",
  "date": "10 December 2026",
  "language": "en",
  "cover": false,
  "demo": false,
  "footer": "inPulse · Release review",
  "blocks": [
    {"type": "paragraph", "text": "The report's opening finding."}
  ]
}
```

`title` and `blocks` are required. `language` is `en` by default or `ar`. `cover` and `demo` default to false; other metadata strings are optional. `demo: true` places a demonstration-data label in page headers. `footer` is repeated on content pages.

With `cover: false`, the renderer automatically starts the first page with the root title, author, date, and subtitle. Do not add another first-page `pageTitle` unless intentionally needed. With `cover: true`, root metadata appears on a separate cover; begin the first content page with a `pageTitle` if needed. A cover counts as page 1 but has no visible page numeral. Content pages display `page / total`.

## Inline text

Text is escaped, not interpreted as HTML. Most prose fields accept either a string, with backticks for inline code, or an array of strings/fragments:

```json
[
  {"text": "Request "},
  {"text": "demo-request-042", "code": true},
  {"text": " uses "},
  {"text": "API", "ltr": true},
  {"text": " validation", "bold": true}
]
```

Use one formatting flag per fragment. Chart/architecture labels, code bodies, cover metadata, metric values, status labels, and figure paths are plain strings rather than rich fragments.

## Components

| `type` | Fields |
|---|---|
| `pageTitle` | `text`; optional `eyebrow`, `subtitle` |
| `heading` | `text`; optional `level: 2` or `3` (default 2) |
| `paragraph` | `text` |
| `list` | `items: [text]`; optional `title`, `ordered: true` |
| `callout` | `title`, `text`; `tone: "note"`, `"warning"`, or `"decision"` (default note) |
| `metrics` | `items: [{label, value, note}]`; use a compact group that remains readable |
| `table` | `columns`, `rows`; optional `title`, `numericColumns`, `caption`, `source` |
| `chart` | `kind`, `labels`, `series`; optional `title`, `unit`, `caption`, `source` |
| `architecture` | `nodes`, `edges`; optional `title`, `caption`, `source` |
| `code` | `text`; optional `title`, `label`, `language`, `caption` |
| `figure` | `src`; optional `title`, `alt`, `caption`, `source` |
| `divider` | No additional fields |
| `pagebreak` | `language: "en"` or `"ar"`; starts the next page in that language |

Always specify the intended language on `pagebreak`; an omitted value resets it to English. Automatic continuation pages retain the current language. Code blocks are LTR and preserve whitespace; `language` supplies a label, not syntax highlighting.

### Tables

```json
{
  "type": "table",
  "columns": [{"label": "Item", "width": 60}, {"label": "State", "width": 40}],
  "rows": [["Invitation flow", {"text": "In review", "status": "review"}]],
  "numericColumns": []
}
```

Columns may be plain label strings or `{label, width}`. Width is a numeric percentage, such as `40`, not `"40%"`; use widths totalling 100 when specifying every column. Each row must have exactly as many cells as there are columns. Cells accept inline text or `{text, status}` with `done`, `review`, `blocked`, or `planned`. `numericColumns` contains zero-based column indices for numerical alignment.

### Charts

```json
{
  "type": "chart",
  "kind": "line",
  "labels": ["8 Dec", "9 Dec", "10 Dec"],
  "series": [{"name": "Open items", "values": [11, null, 6]}],
  "unit": "items"
}
```

Supported kinds are `bar` and `line`. Use 1–16 category labels, each at most 40 characters, and 1–2 series. Each series needs a nonempty name of at most 48 characters and exactly one finite number or `null` per label. At least one value must be known. `null` means missing, never zero. Both kinds retain a zero baseline; negative values are supported. Dense or long labels still require visual review.

### Architecture

Use `nodes: [{id, label, detail?}]` and `edges: [{from, to, label?, dashed?}]`. The compact automatic layout supports 2–6 nodes, at most four sequential layers, and directed acyclic graphs. Every edge must join distinct existing nodes in adjacent layers. Cycles and long cross-layer edges fail; simplify or divide the diagram.

Node IDs must be unique nonempty strings. Labels are limited to 42 characters, details to 72, and edge labels to 24. Card fitting can require shorter details even within those limits. `dashed` changes appearance only: explain its meaning in the caption instead of assuming it always means asynchronous work.

### Figures

Use a local PNG or JPEG, for example `assets/source-references/inpulse_Template_Preview.png`. The renderer preserves aspect ratio and caps displayed image height. Supply meaningful `alt` text and a caption. External image URLs, SVG figure files, and generated raster charts are not part of this component.

## Pagination and limits

The output is portrait US Letter with the fixed inPulse page artwork. The renderer measures content after fonts and images load. It moves whole components to the next page when necessary. An individual non-table component that cannot fit on an empty page fails; shorten it or divide it into smaller components. It does not automatically split prose paragraphs, lists, code, figures, charts, or diagrams.

Tables split at row boundaries and repeat their column headers. A continuation repeats the table title with a continuation label. A row that exceeds an empty page fails. Captions and source notes appear after the final table segment, potentially on the following page if space is exhausted. Inspect that placement.

Headings attempt to stay with the following component. `pageTitle` is an ordinary whole block; keep its following content in mind during visual inspection. Explicit page breaks do not replace automatic overflow handling.

This version does not export DOCX, generate a table of contents, or support landscape pages. It is a review-stage PDF/HTML component system, not a claim of complete report-format coverage.

### Compact charts

`compact: true` reduces the plotting height while keeping label font sizes unchanged. It is useful for two simple charts on one page; check rendered label spacing before delivery.
