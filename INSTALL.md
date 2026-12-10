# Install inpulse-report

For The Change Cue employees only, under [LICENSE](LICENSE). Keep the complete skill folder and its bundled licenses together. This is the v0.1 review draft.

## Recommended: Skills CLI

Install Node.js **22.20 or later**, then run:

```sh
npx skills add Osamaaaothman/Inpulse-report-skill --skill inpulse-report -a codex -g
```

`-g` installs for use across projects; `-a codex` selects Codex. Omit `-a codex` to choose another supported agent. The skill name remains `inpulse-report`. Installing a skill does not guarantee identical behavior across AI tools.

If the repository requires authentication, the installing employee needs repository access and working GitHub credentials. Access to a repository is separate from the license's permitted use.

To locate or check the global installation:

```sh
npx skills list -g -a codex
```

## Alternative: ask Codex

Paste this into Codex:

```text
Install the inpulse-report skill from:
https://github.com/Osamaaaothman/Inpulse-report-skill

The skill is at the repository root. Preserve the name inpulse-report.
Use an available bundled runtime when possible. Check the PDF renderer's
requirements and render examples/short-report.json to verify the installation.
```

The bundled Codex GitHub installer can install a root-level skill with `--path . --name inpulse-report`. Do not copy only `SKILL.md`; the fonts, artwork, references, and renderer are required.

If a root-level installation uses the bundled installer's Git fallback, verify that `agents`, `assets`, `examples`, `references`, and `scripts` are present. If only root files were copied and the installed directory contains `.git`, complete its checkout before rendering:

```sh
git -C /path/to/installed/inpulse-report sparse-checkout disable
```

This step is only for that incomplete Git checkout; a complete Skills CLI or ZIP installation does not need it.

For a manual Codex installation, place the full folder in `$CODEX_HOME/skills/inpulse-report`, or the personal skills directory used by your Codex installation. The bundled Codex installer defaults to `~/.codex/skills/inpulse-report` when `CODEX_HOME` is unset. Skills CLI may use a shared skills location; use its listing rather than assuming both installers choose the same path.

## Prepare PDF generation

Skill installation and renderer setup are separate. The renderer needs:

- Node.js **20 or later**. Node 22.20+ also satisfies the Skills CLI requirement.
- The **Playwright 1.62.1** package.
- **Chrome installed locally**, or a supported Chromium-compatible executable.

Prefer an existing bundled runtime, such as the one available in Codex, instead of installing duplicate tools. If Playwright is unavailable, run the following inside the installed skill directory:

```sh
npm install
```

Fonts and report artwork are bundled and embedded; no global font installation is needed. If Chrome is absent, install it before rendering or set `INPULSE_BROWSER` to an available Chromium-compatible executable. Set `INPULSE_NODE_MODULES` to an existing directory containing Playwright when using shared packages. See [report-schema.md](references/report-schema.md) for details.

## Verify and use

From the skill directory:

```sh
node scripts/render_report.mjs examples/short-report.json output/report.pdf
```

Open the PDF and check the logo, layout, fonts, and page number. A matching HTML file and `.validation.json` are also generated. Example content is synthetic.

Start your next Codex message with:

```text
Use $inpulse-report to create a concise PDF report from these facts:
[Paste the report content.]
```

For Arabic:

```text
استخدم $inpulse-report لإنشاء تقرير PDF باللغة العربية من المعلومات التالية:
[أضف محتوى التقرير.]
```

English is the default. Short reports start with the title and summary; longer reports may use a cover. Inspect every generated report before sharing it.

## Updates

For an installation managed by Skills CLI:

```sh
npx skills check
npx skills update inpulse-report
```

After an update, render a sample again. If the existing skill was installed manually or through another installer, use that installation method rather than assuming Skills CLI tracks it.

CLI references: [installation options](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) and [runtime requirement](https://github.com/vercel-labs/skills).
