/** Proposed inPulse report extensions v0.1. Source branding remains in assets/brand. */
const C = { teal: '#0D4940', berry: '#833454', coral: '#FF746A', lavender: '#C2A5C1', cloud: '#F2F2E9', clay: '#A5918B', grid: '#D7DCD4' };
const FONT = "'DM Sans', 'IBM Plex Sans Arabic', sans-serif";
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const number = (value) => Number(value.toFixed(4));
const arabic = value => /[\u0600-\u06ff]/.test(String(value));
function text(x, y, value, { size = 12, fill = C.teal, anchor = 'start', weight = 400 } = {}) {
  return `<text x="${number(x)}" y="${number(y)}" fill="${fill}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${arabic(value) ? ' direction="rtl" unicode-bidi="plaintext"' : ''}>${esc(value)}</text>`;
}
function lines(value, maxChars = 22) {
  const words = String(value ?? '').split(/\s+/), out = []; let current = '';
  for (let word of words) {
    while (word.length > maxChars) {
      if (current) { out.push(current); current = ''; }
      out.push(word.slice(0, maxChars)); word = word.slice(maxChars);
    }
    if (current && current.length + word.length + 1 > maxChars) { out.push(current); current = word; }
    else current += `${current ? ' ' : ''}${word}`;
  }
  if (current) out.push(current);
  return out;
}
function multiline(x, y, value, maxChars, options = {}, lineHeight = 15) {
  return lines(value, maxChars).map((line, index) => text(x, y + index * lineHeight, line, options)).join('');
}
function niceStep(raw) {
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const scaled = raw / magnitude;
  return (scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10) * magnitude;
}
function tickLabel(value, step) {
  const decimals = step >= 1 ? (step % 1 ? 1 : 0) : Math.min(6, Math.ceil(-Math.log10(step)) + 1);
  return Number(value.toFixed(decimals)).toLocaleString('en-US', { maximumFractionDigits: decimals });
}

/**
 * {kind:'bar'|'line', labels:string[], series:[{name:string,values:(number|null)[]}], unit?:string, title?:string, compact?:boolean}
 * A null is a missing value, never zero. Both chart types retain a zero baseline.
 * Caption/source/takeaway are rendered by the report, outside this SVG.
 */
export function renderChart(block) {
  if (!['bar', 'line'].includes(block.kind)) throw new Error('Chart kind must be bar or line.');
  if (!Array.isArray(block.labels) || block.labels.length < 1 || block.labels.length > 16) throw new Error('Charts require 1–16 category labels; split denser charts.');
  if (block.labels.some(label => typeof label !== 'string' || label.length > 40)) throw new Error('Chart labels must be strings of at most 40 characters.');
  if (!Array.isArray(block.series) || block.series.length < 1 || block.series.length > 2) throw new Error('Charts support one or two series.');
  for (const series of block.series) {
    if (typeof series.name !== 'string' || !series.name.trim() || series.name.length > 48) throw new Error('Each series needs a short descriptive name.');
    if (!Array.isArray(series.values) || series.values.length !== block.labels.length || series.values.some(v => v !== null && (typeof v !== 'number' || !Number.isFinite(v)))) throw new Error('Chart values must match the labels and be finite numbers or null.');
  }
  const values = block.series.flatMap(series => series.values).filter(value => value !== null);
  if (!values.length) throw new Error('A chart with no known values is not a chart; use a missing-data note.');
  const W = 680, left = 64, right = 22, top = 58, plotW = W - left - right, plotH = block.compact === true ? 100 : 211;
  const band = plotW / block.labels.length;
  const labelChars = Math.max(6, Math.floor(band / 6));
  const labelLines = Math.max(...block.labels.map(label => lines(label, labelChars).length));
  const hasMissing = block.series.some(series => series.values.includes(null));
  const bottom = Math.max(66, 26 + labelLines * 13 + (hasMissing ? 18 : 0));
  const H = top + plotH + bottom;
  let lo = Math.min(0, ...values), hi = Math.max(0, ...values);
  if (lo === hi) hi = 1;
  const step = niceStep((hi - lo) / 4);
  lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
  const y = value => top + (hi - value) / (hi - lo) * plotH;
  const x = index => left + band * (index + 0.5);
  const colors = [C.teal, C.berry];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(block.title || `${block.kind} chart`)}"><title>${esc(block.title || `${block.kind} chart`)}</title>`;
  out += text(left, 19, block.unit || 'Value', { size: 11, weight: 600 });
  block.series.forEach((series, index) => {
    const lx = left + index * 265;
    out += `<line x1="${lx}" y1="36" x2="${lx + 18}" y2="36" stroke="${colors[index]}" stroke-width="${block.kind === 'line' ? 2.5 : 8}" stroke-linecap="round"/>`;
    out += text(lx + 25, 40, series.name, { size: 11 });
  });
  for (let value = lo; value <= hi + step / 1000; value += step) {
    const py = y(value), isZero = Math.abs(value) < step / 1000;
    out += `<line x1="${left}" y1="${number(py)}" x2="${W - right}" y2="${number(py)}" stroke="${isZero ? C.clay : C.grid}" stroke-width="${isZero ? 1.1 : 0.7}"/>`;
    out += text(left - 10, py + 4, tickLabel(value, step), { size: 11, anchor: 'end' });
  }
  block.labels.forEach((label, index) => {
    out += multiline(x(index), H - bottom + 20, label, labelChars, { size: 10.5, anchor: 'middle' }, 13);
  });
  block.series.forEach((series, si) => {
    if (block.kind === 'bar') {
      const barW = Math.min(40, band * 0.62 / block.series.length);
      series.values.forEach((value, index) => {
        const px = x(index) + (si - (block.series.length - 1) / 2) * (barW + 3) - barW / 2;
        if (value === null) { out += text(px + barW / 2, y(0) - 8, '—', { anchor: 'middle', size: 12, fill: C.clay }); return; }
        const py = Math.min(y(value), y(0)), height = Math.abs(y(value) - y(0));
        if (height > 0) out += `<rect x="${number(px)}" y="${number(py)}" width="${number(barW)}" height="${number(height)}" rx="2" fill="${colors[si]}"/>`;
        if (block.labels.length <= 8) out += text(px + barW / 2, value >= 0 ? py - 6 : py + height + 13, tickLabel(value, step / 10), { anchor: 'middle', size: 10.5 });
      });
    } else {
      let segment = [];
      const flush = () => {
        if (segment.length > 1) out += `<polyline points="${segment.join(' ')}" fill="none" stroke="${colors[si]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${si ? ' stroke-dasharray="6 4"' : ''}/>`;
        segment = [];
      };
      series.values.forEach((value, index) => { if (value === null) flush(); else segment.push(`${number(x(index))},${number(y(value))}`); }); flush();
      series.values.forEach((value, index) => { if (value !== null) out += `<circle cx="${number(x(index))}" cy="${number(y(value))}" r="3" fill="${colors[si]}" stroke="${C.cloud}" stroke-width="1.3"/>`; });
    }
  });
  if (hasMissing) out += text(left, H - 5, 'Missing values are shown as gaps.', { size: 10, fill: C.berry });
  return `${out}</svg>`;
}

/**
 * {nodes:[{id,label,detail?}],edges:[{from,to,label?,dashed?}],title?:string}
 * A compact DAG (2–6 nodes, at most 4 sequential layers). Layout is automatic.
 * Edge labels are optional and must be short. Dashed arrows indicate async only
 * when that semantic is supplied by the report author; the renderer never infers it.
 */
export function renderArchitecture(block) {
  const { nodes, edges } = block;
  if (!Array.isArray(nodes) || nodes.length < 2 || nodes.length > 6 || !Array.isArray(edges)) throw new Error('Architecture diagrams require 2–6 nodes and an edges array.');
  const byId = new Map();
  for (const node of nodes) {
    if (typeof node.id !== 'string' || !node.id || byId.has(node.id)) throw new Error('Architecture node IDs must be unique strings.');
    if (typeof node.label !== 'string' || !node.label.trim() || node.label.length > 42 || (node.detail != null && (typeof node.detail !== 'string' || node.detail.length > 72))) throw new Error('Use concise node labels (42 characters) and details (72 characters).');
    byId.set(node.id, node);
  }
  const incoming = new Map(nodes.map(node => [node.id, 0]));
  const outgoing = new Map(nodes.map(node => [node.id, []]));
  for (const edge of edges) {
    if (!byId.has(edge.from) || !byId.has(edge.to) || edge.from === edge.to) throw new Error('Every architecture edge must link distinct existing nodes.');
    if (edge.label != null && (typeof edge.label !== 'string' || edge.label.length > 24)) throw new Error('Architecture edge labels must be 24 characters or shorter.');
    incoming.set(edge.to, incoming.get(edge.to) + 1); outgoing.get(edge.from).push(edge.to);
  }
  const queue = nodes.filter(node => incoming.get(node.id) === 0).map(node => node.id);
  const depth = new Map(nodes.map(node => [node.id, 0])); let visited = 0;
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i]; visited++;
    for (const target of outgoing.get(id)) {
      depth.set(target, Math.max(depth.get(target), depth.get(id) + 1));
      incoming.set(target, incoming.get(target) - 1);
      if (incoming.get(target) === 0) queue.push(target);
    }
  }
  if (visited !== nodes.length) throw new Error('This compact architecture component accepts DAGs only; use a sequence diagram for cycles.');
  const layerCount = Math.max(...depth.values()) + 1;
  if (layerCount > 4) throw new Error('Split architectures with more than four sequential layers into smaller diagrams.');
  const layers = Array.from({ length: layerCount }, (_, i) => nodes.filter(node => depth.get(node.id) === i));
  const W = 680, outer = 12, gap = layerCount === 4 ? 44 : 72;
  const nodeW = (W - 2 * outer - (layerCount - 1) * gap) / layerCount;
  const nodeH = 100, rowGap = 56, maxRows = Math.max(...layers.map(layer => layer.length));
  const H = 32 + maxRows * nodeH + (maxRows - 1) * rowGap;
  const layout = new Map();
  layers.forEach((layer, ci) => layer.forEach((node, ri) => layout.set(node.id, { x: outer + ci * (nodeW + gap), y: 16 + (H - 32 - (layer.length * nodeH + (layer.length - 1) * rowGap)) / 2 + ri * (nodeH + rowGap) })));
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(block.title || 'Architecture diagram')}"><title>${esc(block.title || 'Architecture diagram')}</title>`;
  for (const edge of edges) {
    const a = layout.get(edge.from), b = layout.get(edge.to);
    const x1 = a.x + nodeW, y1 = a.y + nodeH / 2, x2 = b.x, y2 = b.y + nodeH / 2;
    if (depth.get(edge.to) - depth.get(edge.from) > 1) throw new Error('This compact layout supports adjacent-layer edges. Split or simplify long cross-layer links.');
    const mid = (x1 + x2) / 2;
    out += `<path d="M${number(x1)} ${number(y1)} H${number(mid)} V${number(y2)} H${number(x2 - 6)}" fill="none" stroke="${edge.dashed ? C.berry : C.teal}" stroke-width="1.5" stroke-linejoin="round"${edge.dashed ? ' stroke-dasharray="5 4"' : ''}/>`;
    out += `<path d="M${number(x2 - 7)} ${number(y2 - 3.5)} L${number(x2)} ${number(y2)} L${number(x2 - 7)} ${number(y2 + 3.5)}" fill="none" stroke="${edge.dashed ? C.berry : C.teal}" stroke-width="1.5" stroke-linejoin="round"/>`;
    if (edge.label) {
      const labelLines = lines(edge.label, Math.max(5, Math.floor(gap / 6)));
      const labelY = y1 === y2 ? y1 - 10 - (labelLines.length - 1) * 12 : y2 - 10 - (labelLines.length - 1) * 12;
      const labelW = Math.min(gap - 2, Math.max(...labelLines.map(line => line.length)) * 5.6 + 8);
      out += `<rect x="${number(mid - labelW / 2)}" y="${number(labelY - 10)}" width="${number(labelW)}" height="${labelLines.length * 12 + 2}" rx="2" fill="${C.cloud}"/>`;
      labelLines.forEach((line, i) => { out += text(mid, labelY + i * 12, line, { size: 9.5, anchor: 'middle', fill: edge.dashed ? C.berry : C.teal }); });
    }
  }
  for (const node of nodes) {
    const { x, y } = layout.get(node.id), labelLines = lines(node.label, Math.floor((nodeW - 24) / 6.5));
    out += `<rect x="${number(x)}" y="${number(y)}" width="${number(nodeW)}" height="${nodeH}" rx="7" fill="${C.cloud}" stroke="${C.teal}" stroke-width="1.1"/>`;
    out += `<rect x="${number(x + 13)}" y="${number(y + 13)}" width="20" height="3" rx="1.5" fill="${C.lavender}"/>`;
    labelLines.forEach((line, i) => { out += text(x + 13, y + 37 + i * 15, line, { size: 12.5, weight: 600 }); });
    if (node.detail) {
      const detailLines = lines(node.detail, Math.floor((nodeW - 24) / 5.5));
      const remaining = 100 - (37 + labelLines.length * 15) - 8;
      if (detailLines.length * 12 > remaining) throw new Error(`Node ${node.id} has too much text for its diagram card; shorten the detail.`);
      detailLines.forEach((line, i) => { out += text(x + 13, y + 37 + labelLines.length * 15 + 5 + i * 12, line, { size: 10.5 }); });
    }
  }
  return `${out}</svg>`;
}

const ICONS = {
  check: '<path d="m5 12 4 4L19 6"/>',
  alert: '<path d="M10.3 4.5 2.5 18a1.5 1.5 0 0 0 1.3 2.3h16.4a1.5 1.5 0 0 0 1.3-2.3L13.7 4.5a2 2 0 0 0-3.4 0Z"/><path d="M12 9v5m0 3h.01"/>',
  document: '<path d="M14 3H5v18h14V8Z"/><path d="M14 3v5h5M8 12h8m-8 4h6"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
};
export function renderIcon(name) {
  if (!Object.hasOwn(ICONS, name)) throw new Error(`Unknown report icon: ${name}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}
