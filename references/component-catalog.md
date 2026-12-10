# Component catalog — v0.1 review

This catalog describes the intended library. [report-schema.md](report-schema.md) is the authority for components implemented by the current renderer. A component listed here is not a promise that its input type exists. Use only supported types for generated reports; extend and verify the renderer before introducing another type.

## First review set

| Component family | Purpose | Content needed |
|---|---|---|
| Compact opening | Start a short report on its first content page | Title, relevant date/period, optional owner, brief summary |
| Optional cover | Introduce a longer or formal report | Title, subtitle when useful, author/team, date |
| Text hierarchy | Explain findings with clear scanning | Section headings, paragraphs, bullets or ordered steps |
| Metrics | Show a small set of meaningful values | Label, value, unit; comparison basis if a change is shown |
| Callout | Emphasize a finding, decision, risk, or next action | Short label and specific text |
| Standard table | Compare structured records | Column labels and rows, units where applicable |
| Status/action table | Make work accountable | Item, actual state, owner/date when supplied |
| Chart | Explain a comparison or trend | Values, labels, units, period, source, concise takeaway |
| Architecture | Explain components and their connections | Named nodes, directed relationships, meaningful edge labels |
| Technical excerpt | Show an API, code, or configuration detail | Language/type, exact excerpt, short context |
| Figure and caption | Explain a screenshot or supplied image | Asset, caption, source where needed |

Use sample content only in the component review document and explicitly label it. In real reports, choose the smallest set of components that communicates the result.

## Component rules

- **Metrics:** avoid decorative sparklines and unexplained percentages. A delta states what it compares with.
- **Callouts:** keep the main message short; do not put whole sections inside a colored box. Include a text label when color carries meaning.
- **Tables:** use headers that fit the data, align numbers consistently, repeat headings after a page break, and keep each row intact when possible. A long row requires deliberate splitting or a different layout.
- **Charts:** use a zero baseline for magnitude bars, honest scales, direct labels or a compact legend, and consistent series colors. Show missing values as missing. No 3D effects or decorative charts.
- **Architecture:** keep labels readable; connectors must show actual relationships. Distinguish existing and proposed parts with labels. Avoid crossed connectors and floating arrows. Break complex systems into overview and detail diagrams.
- **Technical excerpts:** retain exact spelling, punctuation, indentation, and LTR direction. Shorten by selecting a relevant excerpt, not by silently changing the code. Long tokens need safe wrapping or a wider layout.
- **Figures:** preserve aspect ratio. Keep the caption with the figure and make annotations legible at PDF size.

## Later candidates

Add these only when a real report needs them: table of contents, appendix/reference list, comparison matrix, continued dense tables, milestones, sequence diagrams, deployment topology, annotated screenshots, two-up comparisons, test-result summaries, and release notes.

Each new component needs a supported input shape, a central renderer implementation, a representative example, and a visual check including its likely overflow case. Do not grow the library by adding unused variants.
