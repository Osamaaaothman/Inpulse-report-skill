# Writing and layout

## Content

Begin with the result or the question the report answers. Use short, specific paragraphs and headings that describe their content. Include enough evidence for the reader to act; remove repetition, generic introductions, and conclusions that merely repeat the opening.

Use supplied facts. Separate observations from recommendations. Preserve the distinction between implementation, verification, merge, deployment, and production behavior. A completed code change does not establish that it is deployed or working in production.

Use explicit periods and units for metrics. Cite or identify the underlying source when it is available and relevant. Do not manufacture precision, missing values, owners, deadlines, or success claims. Label illustrative values and hypothetical architecture as such.

For actions, state what needs to happen and include an owner or due date only when known. For a blocker, identify the blocked outcome and actual prerequisite. Avoid describing every dependency as a confirmed blocker.

## Language

English is the default. Produce Arabic when requested; do not create a bilingual document merely because the user discussed the task in Arabic. If the user requests both languages, select a deliberate paired or separate-section structure appropriate to the content.

For Arabic output:

- Apply RTL direction to prose, headings, lists, and reading order.
- Preserve LTR code, URLs, paths, identifiers, version numbers, and technical fragments with bidirectional isolation.
- Use an Arabic-capable embedded font and visually inspect connected glyphs, punctuation, line breaks, and mixed-direction table cells.
- Keep the logo and background artwork unchanged. Do not mirror either.
- Follow the requested numeral and date format consistently; avoid changing supplied technical identifiers.

Arabic typography is an extension to the supplied English template. Check the current renderer and installed/bundled font support before claiming an Arabic report is ready.

## Page behavior

Short reports use a compact opening without a separate cover. Longer reports may use a cover when it helps the reader. Do not force a fixed number of pages, add blank sections, or insert content to fill space.

Keep page chrome, logo placement, content boundaries, and footer placement consistent. Content must stay clear of the fixed header and wave/footer area. Render actual page numbers; inspect the PDF to confirm their sequence and alignment.

Keep headings with the start of their content. Keep figure captions with figures. Split a long table at row boundaries and repeat its headers. Avoid isolated one-line fragments at page edges. When a block exceeds a page, shorten or divide it meaningfully instead of shrinking all text.

Use one-column prose by default. Reserve columns for direct comparison or genuinely parallel information. Dense technical material may require a dedicated page; do not allow diagrams, charts, or code to become unreadable to fit beside prose.

## Delivery check

Confirm that facts and labels match the supplied input; all pages retain the intended brand; no text, table, or diagram is clipped; page breaks preserve meaning; and charts show the intended data. Inspect every output page, including the final page and any continuation pages. Report an unresolved rendering limitation explicitly.
