'use strict';
(() => {
const params=new URLSearchParams(location.search);
const labels={tee:'Tricou clasic',polo:'Tricou polo',hoodie:'Hanorac',shirt:'Cămașă',sweater:'Pulover',jacket:'Jachetă',vest:'Vestă',cap:'Șapcă',patch:'Ecuson',bag:'Sacoșă',towel:'Prosop'};
const studioURL=(id,tech)=>'personalizare.html?'+new URLSearchParams({model:id,...(tech?{tehnica:tech}:{})});
window.catalogCover=()=>'';
window.openCatalog=id=>{if(categories.some(c=>c.id===id))location.href=studioURL(id,params.get('tehnica'));};
// Old deep links remain usable, but no named product data is needed.
const old=document.getElementById('categoryPage')||document.getElementById('productPage');
if(old){const id=params.get('categorie')||params.get('id'); if(categories.some(c=>c.id===id))location.replace(studioURL(id,params.get('tehnica')));else location.replace('produse.html');return;}
const rows=document.getElementById('realRows');if(!rows)return;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const track=el('div','real-track'),row=el('section','real-row'),head=el('div','real-row-head'),heading=el('div'),controls=el('div','real-controls');heading.append(el('h3','','Modele de bază'),el('p','muted','Alege un model pentru a-l configura.'));
const prev=el('button','real-arrow','‹'),next=el('button','real-arrow','›');prev.type=next.type='button';prev.setAttribute('aria-label','Modele anterioare');next.setAttribute('aria-label','Modele următoare');const update=()=>{prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2};prev.onclick=()=>track.scrollBy({left:-track.clientWidth*.9,behavior:'smooth'});next.onclick=()=>track.scrollBy({left:track.clientWidth*.9,behavior:'smooth'});controls.append(prev,next);head.append(heading,controls);track.tabIndex=0;track.setAttribute('aria-label','Modele de textile');
const palette=['#b53642','#e3ded5','#32353d','#60717a','#b59c72','#444449','#32704d','#a96b36','#5c4131','#ccb58c','#e5e0d6'];
categories.filter(c=>params.get('tehnica')!=='Serigrafie'||!c.only).forEach(c=>{const a=el('a','real-card studio-model');a.href=studioURL(c.id,params.get('tehnica'));const m=el('div','real-media generic-model');m.innerHTML=`<svg viewBox="0 0 360 330" aria-hidden="true"><ellipse cx="180" cy="306" rx="103" ry="10" fill="#241c12" opacity=".08"/>${shape(c.id,palette[categories.indexOf(c)])}</svg>`;m.append(el('small','model-caption','Machetă orientativă'));const b=el('div','real-card-body');b.append(el('span','tags','PERSONALIZABIL'),el('h3','',labels[c.id]),el('span','real-view','Configurează →'));a.append(m,b);track.append(a)});
row.append(head,track);rows.append(row);track.addEventListener('scroll',update,{passive:true});if(window.ResizeObserver)new ResizeObserver(update).observe(track);update();
})();
