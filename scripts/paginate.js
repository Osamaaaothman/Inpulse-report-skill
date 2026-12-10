// Measured pagination runs after fonts and images finish loading.
async function paginate(){
 await document.fonts.ready;
 await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
 const pages=document.querySelector('#pages');let sheet,content,lang=cfg.lang;
 const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const header=()=>'<header class="page-header"><img class="logo" src="'+cfg.logo+'" alt="inPulse"><div class="header-context">'+escapeText(cfg.demo?(lang==='ar'?'عينة تصميم · بيانات توضيحية':'Design review · Demonstration data'):cfg.title)+'</div></header>';
 const newPage=()=>{sheet=document.createElement('section');sheet.className='sheet';sheet.lang=lang;sheet.dir=lang==='ar'?'rtl':'ltr';sheet.innerHTML=header()+'<main class="content"></main><footer class="page-footer"><span class="footer-label">'+escapeText(cfg.footer)+'</span><span class="page-number"></span></footer>';pages.append(sheet);content=sheet.querySelector('.content');};
 if(cfg.cover){const c=document.createElement('section');c.className='sheet cover';c.lang=lang;c.dir=lang==='ar'?'rtl':'ltr';c.innerHTML=header()+'<div class="cover-content"><h1>'+escapeText(cfg.title)+'</h1><p class="cover-subtitle">'+escapeText(cfg.subtitle)+'</p><div class="cover-meta">'+escapeText(cfg.author)+'<br>'+escapeText(cfg.date)+'</div></div>';pages.append(c);}
 newPage();const items=[...document.querySelector('#source').children];
 const fits=()=>content.scrollHeight<=content.clientHeight+1;
 const empty=()=>content.children.length===0;
 for(let index=0;index<items.length;index++){
  const el=items[index];
  if(el.dataset.break!==undefined){lang=el.dataset.break;if(empty())sheet.remove();newPage();continue;}
  if(el.dataset.keep && items[index+1] && items[index+1].dataset.break===undefined){
   const probe=items[index+1].cloneNode(true);if(probe.dataset.split==='table'){const rows=[...probe.querySelector('tbody').children];rows.slice(2).forEach(r=>r.remove());probe.querySelectorAll('.caption,.source').forEach(n=>n.remove());}content.append(el,probe);if(!fits()){probe.remove();el.remove();if(!empty())newPage();content.append(el);}else probe.remove();continue;
  }
  content.append(el);if(fits())continue;el.remove();
  if(el.dataset.split==='table'){
   const rows=[...el.querySelector('tbody').children];let start=0,part=0;
   while(start<rows.length){
    const chunk=el.cloneNode(true),body=chunk.querySelector('tbody');body.replaceChildren();
    if(part){const t=chunk.querySelector('h2');if(t)t.textContent+=lang==='ar'?' (تابع)':' (continued)';}
    const notes=[...chunk.querySelectorAll('.caption,.source')];notes.forEach(n=>n.remove());
    content.append(chunk);let added=0;
    while(start<rows.length){const r=rows[start].cloneNode(true);body.append(r);if(!fits()){r.remove();break;}start++;added++;}
    if(!added){chunk.remove();if(empty())throw new Error('A table row exceeds a page; shorten it or move details to prose.');newPage();continue;}
    if(start===rows.length){for(const n of notes){chunk.append(n);if(!fits()){n.remove();newPage();content.append(n);}}}
    part++;if(start<rows.length)newPage();
   }
  }else{
   if(!empty())newPage();content.append(el);if(!fits())throw new Error('Component exceeds a page: '+el.textContent.slice(0,100));
  }
 }
 if(empty())sheet.remove();
 const all=[...pages.children];all.forEach((p,i)=>{const n=p.querySelector('.page-number');if(n)n.textContent=(i+1)+' / '+all.length;});
 document.querySelector('#source').remove();
 const issues=[];all.forEach((p,i)=>{const c=p.querySelector('.content');if(c && c.scrollHeight>c.clientHeight+1)issues.push('Vertical overflow on page '+(i+1));p.querySelectorAll('main,table,pre,td,th,.header-context,.cover-content').forEach(e=>{if(e.scrollWidth>e.clientWidth+2)issues.push('Horizontal overflow on page '+(i+1));});});
 window.reportResult={pages:all.length,issues};if(issues.length)throw new Error(issues.join('; '));return window.reportResult;
}
window.reportReady=paginate();
