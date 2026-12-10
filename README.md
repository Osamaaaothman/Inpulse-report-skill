<p align="center">
  <img src="assets/brand/image1.png" alt="inPulse" width="160">
</p>

<h1 align="center">inpulse-report</h1>

<p align="center">Consistent inPulse reports for Codex and Claude Code.</p>

![English report, architecture diagram, and Arabic report](assets/report-preview.png)

Create concise, branded PDFs with tables, charts, architecture diagrams, code samples, and numbered pages. English by default; Arabic with RTL support on request.

**For The Change Cue employees only.** [Employee-only license](LICENSE) · v0.1 review draft.

## Install

Requires **Node.js 22.20+**. Choose your tool:

**Codex**

```sh
npx skills add Osamaaaothman/Inpulse-report-skill --skill inpulse-report -a codex -g
```

**Claude Code**

```sh
npx skills add Osamaaaothman/Inpulse-report-skill --skill inpulse-report -a claude-code -g
```

`-g` makes the skill available across projects. PDF rendering also requires Playwright and local Chrome; follow the [setup guide](INSTALL.md).

## Use

```text
Use the inpulse-report skill to create a concise PDF report from these facts:
[Paste your content, evidence, and next actions.]
```

Short reports start with a title and summary; longer reports can include a cover. The renderer produces a PDF and editable HTML. Inspect the pages before sharing.

[Component previews](examples/previews/inpulse-component-review-v01.pdf) · [Editable examples](examples) · [Report schema](references/report-schema.md)

Bundled fonts and adapted design guidance retain their own licenses. See [third-party notices](THIRD_PARTY_NOTICES.md).