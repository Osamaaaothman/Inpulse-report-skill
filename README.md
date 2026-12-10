<p align="center">
  <img src="assets/brand/image1.png" alt="inPulse" width="160">
</p>

<h1 align="center">inpulse-report</h1>

<p align="center">Clear reports. One inPulse identity.</p>

<p align="center">
  <a href="examples/previews/inpulse-component-review-v01.pdf">Explore the component library</a> ·
  <a href="INSTALL.md">Installation guide</a> ·
  <a href="SHARE_MESSAGE_AR.txt">رسالة التثبيت للفريق</a>
</p>

![English report, architecture diagram, and Arabic report using the inPulse identity](assets/report-preview.png)

A reusable skill for concise inPulse PDF reports. It combines the original logo, page backgrounds, and English typefaces with a shared library of report components. The AI supplies the content; the bundled renderer keeps the presentation consistent.

**For The Change Cue employees only.** See [LICENSE](LICENSE) for the permitted use. This is the **v0.1 review draft**; component styling remains open to refinement.

## Install

With Node.js **22.20 or later**, install for Codex:

```sh
npx skills add Osamaaaothman/Inpulse-report-skill --skill inpulse-report -a codex -g
```

The skill's name is **`inpulse-report`** in every installation. Omit `-a codex` to choose another supported agent interactively. Behavior and execution support vary by agent.

Installing the skill copies its instructions and assets. PDF generation also needs **Node.js 20+**, **Playwright 1.62.1**, and **local Chrome**. Prefer an available bundled runtime. Otherwise, run `npm install` inside the installed skill directory and ensure Chrome is installed. Fonts are included; no global font installation is needed. See [the full installation guide](INSTALL.md).

## Create a report

Give the skill your findings, supporting evidence, and next actions:

```text
Use $inpulse-report to create a concise PDF report from these facts:
[Paste the report content.]
```

English is the default. To request Arabic:

```text
استخدم $inpulse-report لإنشاء تقرير PDF باللغة العربية من المعلومات التالية:
[أضف محتوى التقرير والأدلة والخطوات التالية.]
```

Short reports begin with the title and summary. Longer reports may use a separate cover. The skill selects useful components and avoids adding sections just to fill pages.

## Inside the library

| Content | Components |
| --- | --- |
| Report structure | Optional cover, compact opening, headings, fixed header/footer, page numbering |
| Narrative | Paragraphs, lists, notes, decisions, warnings |
| Delivery and analysis | Metrics, status tables, comparison tables, bar and line charts |
| Software | Connected architecture blocks, code/config samples, figures and captions |
| Arabic | RTL layout, embedded Arabic fonts, isolated LTR technical fragments |

Tables continue across pages with repeated column headings. Charts and architecture diagrams use vector graphics. Rendering produces a **PDF**, a **self-contained HTML file**, and a **layout-validation JSON**.

| Preview | Editable input |
| --- | --- |
| [Component library · 8 pages](examples/previews/inpulse-component-review-v01.pdf) | [component-review.json](examples/component-review.json) |
| [Compact English report](examples/previews/inpulse-short-report-v01.pdf) | [short-report.json](examples/short-report.json) |
| [Compact Arabic report](examples/previews/inpulse-arabic-report-v01.pdf) | [arabic-report.json](examples/arabic-report.json) |

All example data is illustrative, not current project status.

## Render directly

From the skill directory, after preparing the runtime:

```sh
node scripts/render_report.mjs examples/short-report.json output/report.pdf
```

For input fields and supported layouts, read the [report schema](references/report-schema.md). The [brand system](references/brand-system.md) distinguishes original brand choices from proposed report extensions.

The draft has been checked with English and Arabic samples, a 55-row table, and oversized-content rejection. Always inspect the rendered pages before delivery. Current limits include small DAG architecture diagrams and whole-block pagination outside tables; DOCX export, landscape pages, and automatic contents pages are not implemented.

## Use and attribution

Use of this package is restricted to The Change Cue employees under [LICENSE](LICENSE). Repository visibility and installation do not verify a user's employment or grant additional rights.

Bundled fonts retain their own SIL Open Font License files in [assets/fonts](assets/fonts). Visual craft guidance adapted from [unslop by Damir Sokolovsky](https://heydamir.design/unslop) retains its [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) attribution. These third-party terms remain separate from the employee-only package license.
