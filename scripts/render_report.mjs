import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {renderChart,renderArchitecture,renderIcon} from './visuals.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=v=>{
 if(Array.isArray(v))return v.map(x=>typeof x==='string'?inline(x):x.code?`<code dir="ltr">${esc(x.text)}</code>`:x.ltr?`<bdi dir="ltr">${esc(x.text)}</bdi>`:x.bold?`<strong>${esc(x.text)}</strong>`:esc(x.text)).join('');
 return esc(v).replace(/`([^`]+)`/g,'<code dir="ltr">$1</code>');
};
async function dataAsset(p){
 const abs=path.resolve(root,p),ext=path.extname(abs).toLowerCase();
 const mime={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ttf':'font/ttf'}[ext];
 if(!mime)throw new Error(`Unsupported asset extension: ${ext}`);
 return `data:${mime};base64,${(await fs.readFile(abs)).toString('base64')}`;
}
function badge(v){
 if(typeof v!=='object'||Array.isArray(v)||v===null)return inline(v);
 const kind=['done','review','blocked','planned'].includes(v.status)?v.status:'planned';
 return v.status?`<span class="status ${kind}">${esc(v.text)}</span>`:inline([v]);
}
async function block(b){
 const title=b.title?`<h2>${inline(b.title)}</h2>`:'';
 const caption=b.caption?`<div class="caption">${inline(b.caption)}</div>`:'';
 const source=b.source?`<div class="source">${inline(b.source)}</div>`:'';
 switch(b.type){
 case 'pagebreak':return `<div data-break="${b.language==='ar'?'ar':'en'}"></div>`;
 case 'pageTitle':return `<div class="block page-title">${b.eyebrow?`<div class="eyebrow">${inline(b.eyebrow)}</div>`:''}<h1>${inline(b.text)}</h1>${b.subtitle?`<p class="intro">${inline(b.subtitle)}</p>`:''}</div>`;
 case 'heading':return `<div class="block heading" data-keep="true"><h${b.level===3?3:2}>${inline(b.text)}</h${b.level===3?3:2}></div>`;
 case 'paragraph':return `<div class="block paragraph"><p>${inline(b.text)}</p></div>`;
 case 'list':return `<div class="block">${title}<${b.ordered?'ol':'ul'}>${b.items.map(x=>`<li>${inline(x)}</li>`).join('')}</${b.ordered?'ol':'ul'}></div>`;
 case 'callout':{
  const tone=['note','decision','warning'].includes(b.tone)?b.tone:'note';
  return `<aside class="block callout ${tone}"><div class="callout-label">${renderIcon(tone==='warning'?'alert':tone==='decision'?'check':'document')}${inline(b.title)}</div><p>${inline(b.text)}</p></aside>`;
 }
 case 'metrics':return `<div class="block metrics">${b.items.map(x=>`<div class="metric"><div class="metric-label">${inline(x.label)}</div><div class="metric-value"><bdi dir="ltr">${esc(x.value)}</bdi></div><div class="metric-note">${inline(x.note)}</div></div>`).join('')}</div>`;
 case 'table':{
  if(!b.columns?.length||b.rows.some(r=>r.length!==b.columns.length))throw new Error('Table columns and rows must have equal lengths');
  return `<div class="block table-block" data-split="table">${title}<table><colgroup>${b.columns.map(c=>`<col${typeof c==='object'&&c.width?` style="width:${Number(c.width)}%"`:''}>`).join('')}</colgroup><thead><tr>${b.columns.map(c=>`<th>${inline(typeof c==='object'?c.label:c)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>`<td${b.numericColumns?.includes(i)?' class="numeric"':''}>${badge(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${caption}${source}</div>`;
 }
 case 'chart':return `<figure class="block figure">${title}${renderChart(b)}${caption}${source}</figure>`;
 case 'architecture':return `<figure class="block figure architecture">${title}${renderArchitecture(b)}${caption}${source}</figure>`;
 case 'code':return `<div class="block code-block">${title}<div class="code-label" dir="ltr">${esc(b.label||b.language||'Code')}</div><pre dir="ltr"><code>${esc(b.text)}</code></pre>${caption}</div>`;
 case 'figure':return `<figure class="block figure">${title}<img class="figure-image" src="${await dataAsset(b.src)}" alt="${esc(b.alt||'')}">${caption}${source}</figure>`;
 case 'divider':return '<div class="block divider"></div>';
 default:throw new Error(`Unknown component: ${b.type}`);
 }
}
async function makeHTML(report){
 if(!report.title||!Array.isArray(report.blocks))throw new Error('Report requires title and blocks');
 const assets=await Promise.all(['brand/image1.png','brand/image2.png','brand/image3.png','fonts/DM_Sans_Regular.ttf','fonts/DM_Sans_Bold.ttf','fonts/Playfair_Display_Regular.ttf','fonts/Playfair_Display_Bold.ttf','fonts/IBMPlexSansArabic-Regular.ttf','fonts/IBMPlexSansArabic-Bold.ttf'].map(p=>dataAsset('assets/'+p)));
 const [logo,cover,bg,dm,dmb,pf,pfb,ar,arb]=assets;
 const fonts=`@font-face{font-family:'DM Sans';src:url('${dm}');font-weight:400}@font-face{font-family:'DM Sans';src:url('${dmb}');font-weight:700}@font-face{font-family:Playfair;src:url('${pf}');font-weight:400}@font-face{font-family:Playfair;src:url('${pfb}');font-weight:700}@font-face{font-family:'IBM Plex Sans Arabic';src:url('${ar}');font-weight:400}@font-face{font-family:'IBM Plex Sans Arabic';src:url('${arb}');font-weight:700}:root{--page-bg:url('${bg}');--cover-bg:url('${cover}')}`;
 const lang=report.language==='ar'?'ar':'en';
 const blocks=(await Promise.all(report.blocks.map(block))).join('');
 const initial=report.cover?'':`<div class="block page-title"><h1>${inline(report.title)}</h1><div class="metadata">${[report.author,report.date].filter(Boolean).map(esc).join(' <span>·</span> ')}</div>${report.subtitle?`<p class="intro">${inline(report.subtitle)}</p>`:''}</div>`;
 const config=JSON.stringify({lang,cover:!!report.cover,title:report.title,subtitle:report.subtitle||'',author:report.author||'',date:report.date||'',footer:report.footer||'',demo:!!report.demo,logo}).replace(/</g,'\\u003c');
 const css=await fs.readFile(path.join(root,'scripts/report.css'),'utf8'),js=await fs.readFile(path.join(root,'scripts/paginate.js'),'utf8');
 return `<!doctype html><html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}"><head><meta charset="utf-8"><title>${esc(report.title)}</title><style>${fonts}${css}</style></head><body><div id="pages"></div><div id="source">${initial}${blocks}</div><script>const cfg=${config};${js}</script></body></html>`;
}
async function resolvePlaywright(){
 if(process.env.INPULSE_NODE_MODULES)return createRequire(path.join(path.resolve(process.env.INPULSE_NODE_MODULES),'__resolver.cjs'))('playwright');
 try{return createRequire(import.meta.url)('playwright');}catch{
  try{return createRequire(path.join(path.dirname(process.execPath),'..','__resolver.cjs'))('playwright');}catch{throw new Error('Playwright not found. Install package dependencies or set INPULSE_NODE_MODULES to a bundled node_modules directory.');}
 }
}
async function main(){
 const args=process.argv.slice(2);if(args.length<2)throw new Error('Usage: node scripts/render_report.mjs input.json output.pdf [--html output.html]');
 const input=path.resolve(args[0]),output=path.resolve(args[1]);
 if(path.extname(output).toLowerCase()!=='.pdf')throw new Error('Output must end in .pdf');
 const htmlPath=path.resolve(args.includes('--html')?args[args.indexOf('--html')+1]:output.replace(/\.pdf$/i,'.html'));
 if(output===htmlPath||output===input||htmlPath===input)throw new Error('Input, PDF, HTML paths must differ');
 const report=JSON.parse((await fs.readFile(input,'utf8')).replace(/^\uFEFF/,'')),html=await makeHTML(report);
 await fs.mkdir(path.dirname(htmlPath),{recursive:true});await fs.mkdir(path.dirname(output),{recursive:true});
 const {chromium}=await resolvePlaywright(),opts={headless:true};
 if(process.env.INPULSE_BROWSER)opts.executablePath=process.env.INPULSE_BROWSER;else opts.channel='chrome';
 const browser=await chromium.launch(opts);
 try{
  const page=await browser.newPage({viewport:{width:1000,height:1200},deviceScaleFactor:1});
  await page.route('http://**',r=>r.abort());await page.route('https://**',r=>r.abort());
  await page.setContent(html,{waitUntil:'load'});const result=await page.evaluate(()=>window.reportReady);
  await page.pdf({path:output,printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
  await fs.writeFile(htmlPath,html,'utf8');
  await fs.writeFile(output.replace(/\.pdf$/i,'.validation.json'),JSON.stringify({...result,language:report.language||'en',demo:!!report.demo},null,2));
  console.log(JSON.stringify({pdf:output,html:htmlPath,...result}));
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
