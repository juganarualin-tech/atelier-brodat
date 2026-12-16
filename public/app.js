'use strict';
const categories=[
{id:'tee',name:'Tricou clasic',desc:'Textile versatile pentru echipe, evenimente și cadouri.',color:'#f7f0df',fabric:'#b9b1a2'},
{id:'polo',name:'Tricou polo',desc:'Un aspect îngrijit pentru uniforme și reprezentare.',color:'#f5e9cf',fabric:'#b28636'},
{id:'hoodie',name:'Hanorac',desc:'Confort pentru echipe și proiecte personalizate.',color:'#f7e5d7',fabric:'#3f4146'},
{id:'shirtw',name:'Cămașă damă',desc:'Cămașă STYLE, croială cambrată.',color:'#f3eddf',fabric:'#d6b985'},{id:'shirt',name:'Cămașă bărbat',desc:'Pentru ținute corporate și identitate vizuală.',color:'#f3eddf',fabric:'#d6b985'},
{id:'sweater',name:'Pulover',desc:'Textile pentru un stil relaxat sau profesional.',color:'#f8e9d2',fabric:'#8c6841'},
{id:'jacket',name:'Jachetă',desc:'Articole exterioare pentru echipe și activități.',color:'#eee5d8',fabric:'#302b25'},
{id:'vest',name:'Vestă',desc:'Echipamente ușor de personalizat pentru firme.',color:'#f3ecd9',fabric:'#24784e'},
{id:'caprap',name:'Șapcă RAP',desc:'Șapcă snapback cu cozoroc plat.',color:'#f3eddf',fabric:'#d6b985'},{id:'capkid',name:'Șapcă copil',desc:'Șapcă reglabilă pentru copii.',color:'#f3eddf',fabric:'#d6b985'},{id:'cap',name:'Șapcă',desc:'Accesorii pentru evenimente, branduri și echipe.',color:'#f7e8d0',fabric:'#db7443'},
{id:'patch',name:'Ecuson',desc:'Identitate vizuală pentru uniforme și accesorii.',color:'#f2e7d0',fabric:'#614723',only:true},
{id:'bag',name:'Sacoșă',desc:'Textile promoționale pentru proiecte de zi cu zi.',color:'#f1e7d7',fabric:'#b39a69'},
{id:'towel',name:'Prosop',desc:'Accesorii textile cu nume sau logo brodat.',color:'#f6efe0',fabric:'#e2ded6',only:true},
{id:'schoolpatch',name:'Ecusoane școlare',desc:'Ecusoane brodate pentru școli și colegii.',color:'#f2e7d0',fabric:'#614723',only:true},
{id:'tunic',name:'Tunică',desc:'Tunici de bucătar cu logo brodat.',color:'#f3eddf',fabric:'#3a3a3a'},
{id:'beanie',name:'Căciulă',desc:'Căciuli tricotate cu logo brodat.',color:'#f6efe0',fabric:'#e8e4da',only:true}
];
const catalogPhotos={"tee":{"label":"Tricou clasic","url":"https://atelierbrodat.ro/wp-content/uploads/2026/09/d6630269-b504-4276-830a-96d3d7edb97e_removalai_preview.png","file":"assets/studio-real/tee-catalog.svg"},"polo":{"label":"Tricou polo","url":"","file":"assets/studio-real/polo-catalog.svg"},"hoodie":{"label":"Hanorac","url":"https://atelierbrodat.ro/wp-content/uploads/2026/10/55cae55f-18d4-4bec-ba3a-bd3e5403de98_removalai_preview.png","file":"assets/studio-real/hoodie-catalog.svg"},"shirtw":{"label":"Cămașă damă","url":"","file":"assets/studio-real/shirtw-catalog.svg"},"shirt":{"label":"Cămașă bărbat","url":"https://atelierbrodat.ro/wp-content/uploads/2026/07/style-1.png","file":"assets/catalog-foto/shirt.png"},"sweater":{"label":"Pulover","url":"https://atelierbrodat.ro/wp-content/uploads/2026/10/dfa048a5-326a-4457-95e2-277fd05bc942_removalai_preview.png","file":"assets/catalog-foto/sweater.png"},"jacket":{"label":"Jachetă","url":"","file":"assets/studio-real/jacket-catalog.svg"},"vest":{"label":"Vestă","url":"https://atelierbrodat.ro/wp-content/uploads/2026/11/8d8d2f94-3681-449e-a1e8-588c2fe2c66b_removalai_preview.png","file":"assets/studio-real/vest-catalog.svg"},"caprap":{"label":"Șapcă RAP","url":"","file":"assets/studio-real/caprap-catalog.svg"},"capkid":{"label":"Șapcă copil","url":"","file":"assets/studio-real/capkid-catalog.svg"},"cap":{"label":"Șapcă","url":"https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-7-1.png","file":"assets/studio-real/cap-catalog.svg"},"patch":{"label":"Ecuson","url":"https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-1-3.png","file":"assets/catalog-foto/patch.png"},"bag":{"label":"Sacoșă","url":"https://atelierbrodat.ro/wp-content/uploads/2026/07/carry-1.png","file":"assets/catalog-foto/bag.png"},"towel":{"label":"Prosop","url":"https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-2-4.png","file":"assets/catalog-foto/towel.png"},"schoolpatch":{"label":"Ecusoane școlare","url":"","file":"assets/atelier/ecusoane-scolare-toate.svg"},"tunic":{"label":"Tunică","url":"","file":"assets/studio-real/tunic-catalog.svg"},"beanie":{"label":"Căciulă","url":"","file":"assets/studio-real/beanie-catalog.svg"}};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function shape(type,c){const outline='stroke="#1d2926" stroke-opacity=".35" stroke-width="1.5" stroke-linejoin="round"'; const p=(d,f=c,extra='')=>`<path d="${d}" fill="${f}" ${outline} ${extra}/>`;const line=(d)=>`<path d="${d}" fill="none" stroke="#1d2926" stroke-opacity=".26" stroke-width="1.5"/>`;let a='';
if(type==='bag'){a=p('M96 105H264L252 281H108Z')+`<path d="M137 108V76Q137 30 180 30T223 76V108" stroke="${c}" stroke-width="17" fill="none"/>`+line('M115 263H245 M112 118H248');}
else if(type==='cap'){a=p('M72 187Q61 75 174 60Q279 51 292 175L257 210Z')+p('M128 187Q227 169 292 175Q349 187 319 217Q260 249 104 212Z')+line('M174 60Q150 128 165 186 M250 84Q280 134 272 177');}
else if(type==='patch'){a=p('M180 48 277 83 263 215Q239 260 180 282Q121 260 97 215L83 83Z')+`<path d="M180 65 260 95 247 208Q223 248 180 264Q137 248 113 208L100 95Z" fill="none" stroke="#f4ce69" stroke-width="3" stroke-dasharray="3 4"/>`;}
else if(type==='towel'){a=p('M96 42H264V287H96Z')+p('M105 51H255V278H105Z','none')+line('M105 75H255 M105 85H255 M105 244H255 M105 254H255');}
else {let long=['hoodie','shirt','sweater','jacket'].includes(type),vest=type==='vest';const d=long?'M128 58 76 81 39 254 85 266 111 157V291H249V157L275 266 321 254 284 81 232 58 212 43H148Z':vest?'M131 58 105 67 113 125Q125 157 105 169V291H255V169Q235 157 247 125L255 67 229 58 212 43H148Z':'M128 58 73 77 32 149 88 177 111 137V291H249V137L272 177 328 149 287 77 232 58 212 43H148Z';a=p(d)+line('M111 279H249');if(type==='hoodie'){a+=p('M142 62Q132 5 180 5T218 62L180 94Z')+line('M180 94 170 142 M180 94 190 142')+p('M145 218H215L230 260H130Z');}else if(type==='polo'||type==='shirt'){a+=p('M148 43 180 69 212 43 227 60 201 95 180 72 159 95 133 60Z')+line(type==='shirt'?'M180 72V291':'M180 72V127H192V81');}else{a+=p('M148 43Q180 80 212 43L218 53Q180 96 142 53Z');}if(type==='jacket'||type==='vest')a+=line('M180 70V291 M127 207 159 192 M233 207 201 192');}
return a;}
let favorites=new Set();try{const f=JSON.parse(localStorage.getItem('ab-favorites')||'[]');if(Array.isArray(f))favorites=new Set(f.filter(x=>categories.some(c=>c.id===x)));}catch{}let filter=document.body.dataset.page==='favorite'?'Favorite':document.body.dataset.page==='broderie'?'Broderie':document.body.dataset.page==='serigrafie'?'Serigrafie':(['Broderie','Serigrafie'].includes(new URLSearchParams(location.search).get('tehnica'))?new URLSearchParams(location.search).get('tehnica'):'Toate');
function updateFavCount(){const badge=$('#favCount');if(!badge)return;badge.textContent=favorites.size;badge.hidden=favorites.size===0;const link=badge.closest('a');if(link)link.setAttribute('aria-label','Favorite: '+favorites.size);}
function selectFilter(v){filter=v;$$('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===v);b.setAttribute('aria-pressed',String(b.dataset.filter===v))});render();}
function hydrateCatalogPhotos(root){
 root.querySelectorAll('[data-photo]').forEach((media,index)=>{
  const item=catalogPhotos[media.dataset.photo]; if(!item||media.querySelector('img'))return;
  const img=document.createElement('img');img.className='catalog-photo';img.alt='Fotografie reprezentativă: '+item.label;
  img.loading=index<4?'eager':'lazy';if(index<4)img.fetchPriority='high';img.decoding='async';img.referrerPolicy='no-referrer';
  let remote=false;
  img.addEventListener('load',()=>{media.classList.add('photo-loaded');const caption=media.querySelector('.model-caption');if(caption)caption.textContent='Fotografie reprezentativă';});
  img.addEventListener('error',()=>{if(!remote){remote=true;img.src=item.url;}else{img.remove();media.classList.remove('photo-loaded');const caption=media.querySelector('.model-caption');if(caption)caption.textContent='Machetă orientativă';}});
  media.prepend(img);img.src=item.file;
 });
}
function render(){
 const root=$('#products');if(!root)return;
 const q=normalize($('#search')?.value.trim()||'');
 const list=categories.filter(c=>(filter!=='Favorite'||favorites.has(c.id))&&(filter!=='Serigrafie'||!c.only)&&normalize(c.name+' '+c.desc).includes(q));
 if($('#count'))$('#count').textContent=`${list.length} ${list.length===1?'tip de produs':'tipuri de produse'} · personalizare la comandă`;
 root.innerHTML=list.length?list.map(c=>{
 const params=new URLSearchParams({model:c.id});if(['Broderie','Serigrafie'].includes(filter))params.set('tehnica',filter);
 return `<article class="real-card studio-model single-model" data-model="${c.id}"><a class="model-link" href="personalizare.html?${params}" aria-label="Personalizează: ${c.name}"><div class="real-media generic-model photo-model" data-photo="${c.id}"><svg viewBox="0 0 360 330" aria-hidden="true"><ellipse cx="180" cy="306" rx="103" ry="10" fill="#241c12" opacity=".08"/>${shape(c.id,c.fabric)}</svg><small class="model-caption">Machetă orientativă</small></div><div class="real-card-body"><span class="tags">${c.only?'BRODERIE':'BRODERIE · SERIGRAFIE'}</span><h3>${c.name}</h3><span class="model-cta">Personalizează →</span></div></a><button type="button" class="fav" data-fav="${c.id}" aria-label="Favorite: ${c.name}" aria-pressed="${favorites.has(c.id)}">${favorites.has(c.id)?'♥':'♡'}</button></article>`;
 }).join(''):'<p class="empty">Niciun produs nu corespunde căutării.</p>';
 hydrateCatalogPhotos(root);
}
$$('.filter').forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.filter)));$('#search')?.addEventListener('input',render);$$('[data-nav]').forEach(a=>a.addEventListener('click',()=>{selectFilter(a.dataset.nav);$('#search').value='';render();}));
if($('#quoteProduct'))$('#quoteProduct').innerHTML='<option value="">Alege produsul</option>'+categories.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')+'<option value="other">Alt produs / mai multe produse</option>';
$('#products')?.addEventListener('click',e=>{const f=e.target.closest('[data-fav]');if(f){const id=f.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);try{localStorage.setItem('ab-favorites',JSON.stringify([...favorites]))}catch{}updateFavCount();render();return;}const cat=e.target.closest('[data-category]');if(cat){window.openCatalog?.(cat.dataset.category);return;}const b=e.target.closest('[data-quote]');if(b){window.goQuote(b.dataset.quote,'',filter);}});
let color='#d5a038',logoData='';const caprapColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['05','#1a4a94'],['07','#b92025'],['25','#8b8f90'],['40','#d24273']];const capkidColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['05','#1a4a94'],['07','#b92025'],['11','#d04727'],['30','#fbccd6'],['15','#7da1b1'],['92','#46b147'],['62','#cacc07'],['69','#38483d'],['04','#face13']];const shirtwColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['07','#b92025'],['15','#7da1b1']];const jacketColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['05','#1a4a94'],['07','#b92025'],['94','#363636'],['36','#515151'],['23','#9b1c31'],['11','#d04727'],['14','#6298be'],['93','#015474'],['95','#75c7b0'],['16','#049359'],['62','#c9cb08'],['06','#255430'],['69','#38483d']];const poloColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['05','#1a4a94'],['07','#b92025'],['12','#8b8f90'],['94','#363636'],['20','#2c3033'],['67','#575e57'],['36','#515151'],['03','#c6c7c9'],['21','#f0e3d2'],['08','#c0a184'],['27','#483838'],['86','#681235'],['11','#d04727'],['A2','#f38c16'],['40','#d24273'],['64','#864e99'],['D1','#d3b0d0'],['15','#7da1b1'],['14','#6298be'],['70','#0065ad'],['87','#1c365b'],['59','#02718c'],['44','#00a7cb'],['95','#75c7b0'],['A7','#d4ecdf'],['C9','#acc1ae'],['39','#8eb86e'],['16','#029255'],['92','#4eb34b'],['06','#275632'],['D3','#164b37'],['69','#38483d'],['09','#6d7357'],['04','#fdd116'],['96','#fdfd2d']];const teeColors=[['00','#ffffff'],['01','#0c0c0e'],['02','#1d2e3e'],['05','#1a4a94'],['07','#b92025'],['12','#8b8f90'],['94','#363636'],['67','#575e57'],['36','#515151'],['03','#c3c4c6'],['51','#cdc6be'],['21','#f0e3d2'],['08','#c0a184'],['38','#6b3c2a'],['27','#483838'],['86','#681235'],['23','#9b1c31'],['13','#a2302f'],['11','#d04727'],['A2','#f38c16'],['A1','#f18a85'],['30','#fbccd6'],['49','#a9376b'],['43','#6d2e41'],['64','#864e99'],['D1','#d2afcf'],['15','#7da1b1'],['14','#6298be'],['70','#0065ad'],['87','#1c365b'],['60','#465c71'],['93','#005171'],['44','#00a7cb'],['19','#019096'],['95','#75c7b0'],['A7','#d4ecdf'],['C9','#adc2af'],['39','#8ab669'],['16','#008e54'],['92','#46b147'],['62','#cacc07'],['06','#275632'],['69','#38483d'],['09','#6c7256'],['29','#423932'],['28','#797260'],['04','#face13'],['96','#fdfd2d']];const colors=[['Auriu','#d5a038'],['Alb','#ffffff'],['Negru','#262a2e'],['Bleumarin','#233950'],['Roșu','#c32c3f'],['Verde','#27704c'],['Gri','#a3a3a3'],['Bej','#c5a577'],['Albastru regal','#2454b5'],['Albastru deschis','#79bce8'],['Galben','#f6d32d'],['Portocaliu','#ef7c25'],['Roz','#ee91bb'],['Mov','#8050a0'],['Bordo','#7a263e'],['Maro','#795548']];
// Studio foto: reuse the existing catalog sources. No new external services.
const studioPhotoCache=new Map();
const studioOriginalColors={tee:'#ffffff',polo:'#ffffff',hoodie:'#d8d8d8',shirt:'#ffffff',sweater:'#27704c',jacket:'#ffffff',vest:'#d8d8d8',cap:'#d8d8d8',towel:'#d8d8d8',beanie:'#f2f2f2',tunic:'#3a3a3a'};
let studioLastProduct='',studioOriginalColor='',studioPhotoKey='';
const studioNS='http://www.w3.org/2000/svg';
function studioLoadImage(url,cors=false){return new Promise((resolve,reject)=>{const img=new Image();if(cors)img.crossOrigin='anonymous';img.referrerPolicy='no-referrer';img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});}
function studioPhotoPixels(img){
 const c=document.createElement('canvas'),s=Math.min(1,640/Math.max(img.naturalWidth,img.naturalHeight));c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0,c.width,c.height);const data=ctx.getImageData(0,0,c.width,c.height),p=data.data,w=c.width,h=c.height;
 // Transparent product cutouts can be recolored. For opaque images remove only nearly white edge-connected background.
 let transparent=0;for(let i=3;i<p.length;i+=4)if(p[i]<32)transparent++;
 if(transparent< w*h*.015){const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let a=0,b=0;const add=n=>{if(n<0||n>=seen.length||seen[n])return;seen[n]=1;const i=n*4;if(p[i]>=248&&p[i+1]>=248&&p[i+2]>=248&&p[i+3]>=240)queue[b++]=n;};for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}while(a<b){const n=queue[a++],x=n%w;p[n*4+3]=0;if(x>0)add(n-1);if(x<w-1)add(n+1);add(n-w);add(n+w);}transparent+=b;}
 let l=w,r=-1,t=h,b=-1;const hist=new Uint32Array(256);let count=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(p[i+3]>24){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}if(p[i+3]>180){hist[Math.round(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])]++;count++;}}
 if(!count||r<l||b<t)throw Error('Imagine fără produs');
 let median=0,total=0;while(median<255&&(total+=hist[median])<count/2)median++;
 ctx.putImageData(data,0,0);const crop=document.createElement('canvas');crop.width=r-l+1;crop.height=b-t+1;crop.getContext('2d').drawImage(c,l,t,crop.width,crop.height,0,0,crop.width,crop.height);
 return {canvas:crop,original:crop.toDataURL('image/png'),median,tintable:transparent>w*h*.015,rendered:new Map()};
}
function studioGetPhoto(id){if(studioPhotoCache.has(id))return studioPhotoCache.get(id);const item=catalogPhotos[id];const entry={status:'loading'};studioPhotoCache.set(id,entry);(async()=>{if(!item){entry.status='failed';return;}const realFile=['hoodie','tee','cap','vest','towel','beanie','tunic','polo','jacket','shirtw','capkid','caprap'].includes(id)?'assets/studio-real/'+id+'-real'+(id==='polo'?'6':id==='tee'?'2':id==='jacket'?'2':id==='shirtw'?'2':'')+'.svg':null;for(const [url,cors] of realFile?[[realFile,false]]:[[item.file,false],[item.url,true],[item.url,false]]){try{const img=await studioLoadImage(url,cors);try{Object.assign(entry,studioPhotoPixels(img),{status:'ready'});}catch{entry.status='remote';entry.url=img.src;}return;}catch{}}entry.status='failed';})().finally(()=>{if($('#mockProduct')?.value===id)mock();});return entry;}
function studioTint(entry,hex){if(entry.rendered.has(hex))return entry.rendered.get(hex);const c=document.createElement('canvas');c.width=entry.canvas.width;c.height=entry.canvas.height;const ctx=c.getContext('2d');ctx.drawImage(entry.canvas,0,0);const d=ctx.getImageData(0,0,c.width,c.height),p=d.data;const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));const mid=Math.max(18,Math.min(237,entry.median));for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const lum=.2126*p[i]+.7152*p[i+1]+.0722*p[i+2];const f=Math.pow(Math.min(3,lum/mid),.9);for(let j=0;j<3;j++)p[i+j]=Math.min(255,rgb[j]*f);}ctx.putImageData(d,0,0);const url=c.toDataURL('image/png');if(entry.rendered.size>=5)entry.rendered.delete(entry.rendered.keys().next().value);entry.rendered.set(hex,url);return url;}
function studioPhotoNotice(text){const note=$('.preview-note');if(note)note.hidden=true;let n=$('#studioPhotoNotice');if(!n){n=document.createElement('small');n.id='studioPhotoNotice';n.setAttribute('aria-live','polite');n.style.cssText='max-width:42ch;text-align:center;margin:8px 0;color:#685329;';$('.preview')?.append(n);}n.textContent=text;}
function studioPhotoGarment(id){const g=$('#garment');if(studioLastProduct!==id){studioLastProduct=id;studioOriginalColor=studioOriginalColors[id]||color;color=studioOriginalColor;const input=$('#customGarmentColor');if(input)input.value=color;studioPhotoKey='';}
 const entry=studioGetPhoto(id),original=color.toLowerCase()===studioOriginalColor.toLowerCase();const rear=['Spate','Verso'].includes($('#mockPosition')?.value);const key=[id,color,entry.status,rear].join('|');
 if(entry.status==='failed'||entry.status==='loading'){if(studioPhotoKey!==key)g.innerHTML=shape(id,color);studioPhotoKey=key;studioPhotoNotice(rear?'Poziție spate: logo-ul/textul se aplică pe spatele produsului; previzualizarea rămâne pe fotografia produsului.':entry.status==='loading'?'Se încarcă fotografia din catalog…':'Fotografia nu este disponibilă; se afișează macheta de rezervă.');return;}
 if(studioPhotoKey!==key){const img=document.createElementNS(studioNS,'image');img.setAttribute('id','studioProductPhoto');img.setAttribute('x','25');img.setAttribute('y','15');img.setAttribute('width','310');img.setAttribute('height','290');img.setAttribute('preserveAspectRatio','xMidYMid meet');img.setAttribute('href',(id==='patch'&&window.ecusonStudioIndex>0?ecusonImages[window.ecusonStudioIndex-1]:id==='schoolpatch'?(window.ecusonStudioIndex%4===0?'assets/atelier/ecusoane-scolare-toate.svg':ecusonImages[window.ecusonStudioIndex%4]):entry.status==='remote'?entry.url:(!original&&entry.tintable&&id!=='beanie'?studioTint(entry,color):entry.original)));img.addEventListener('error',()=>{if(g.contains(img)){g.innerHTML=shape(id,color);studioPhotoNotice('Fotografia nu a putut fi afișată; se folosește macheta de rezervă.');}});g.replaceChildren(img);studioPhotoKey=key;}
 studioPhotoNotice(id==='beanie'&&!original?'Fotografia rămâne albă; culoarea selectată se transmite în ofertă.':original?'Fotografie reprezentativă din catalog. Personalizarea este orientativă.':entry.status==='ready'&&entry.tintable?'Fotografie recolorată digital. Nuanța și poziția sunt orientative.':'Fotografie originală; culoarea selectată se transmite în ofertă, dar nu poate fi simulată pentru această imagine.');
}

function mock(){const psb=$('#patchShapeBlock');if(psb)psb.style.display=$('#mockProduct')?.value==='schoolpatch'?'':'none';const ctb=$('#customTextBlock');if(ctb)ctb.style.display=$('#mockProduct')?.value==='schoolpatch'?'none':'';if($('#mockProduct')?.value==='schoolpatch'){const ct=$('#customText');if(ct)ct.value='';}const gcb=$('#garmentColorBlock');if(gcb)gcb.style.display=['patch','schoolpatch'].includes($('#mockProduct')?.value)?'none':'';const tcb=$('#textColorBlock');const isPatch=['patch','schoolpatch'].includes($('#mockProduct')?.value);if(tcb)tcb.style.display=isPatch?'none':'';if(isPatch){const tc=$('#textColor');if(tc)tc.value='#ffffff';}if(!$('#mockProduct'))return;const t=$('#mockProduct').value;studioPhotoGarment(t);$('#textPreview').textContent=$('#customText').value;$('#textPreview').setAttribute('fill',$('#textColor').value);$('#logoPreview').setAttribute('visibility',logoData?'visible':'hidden');if(logoData)$('#logoPreview').setAttribute('href',logoData);else $('#logoPreview').removeAttribute('href');if(window.positionArtwork)window.positionArtwork();const sw=$('#swatches');if(sw){const list=t==='tee'?teeColors:t==='polo'?poloColors:t==='jacket'?jacketColors:t==='shirtw'?shirtwColors:t==='capkid'?capkidColors:t==='caprap'?caprapColors:colors;const html=list.map(([n,c])=>`<button type="button" title="${['tee','polo','jacket','shirtw','capkid','caprap'].includes(t)?'Culoare '+n:n}" aria-label="${n}" data-color="${c}" style="background:${c}" aria-pressed="false"></button>`).join('');if(sw.innerHTML!==html)sw.innerHTML=html;}const cc=document.querySelector('.custom-color');if(cc)cc.style.setProperty('display',['tee','polo','jacket','shirtw','capkid','caprap'].includes(t)?'none':'','important');const tn=$('#teeNote');if(tn)tn.style.display=t==='tee'?'':'none';const pn=$('#poloNote');if(pn)pn.style.display=t==='polo'?'':'none';const jn=$('#jacketNote');if(jn)jn.style.display=t==='jacket'?'':'none';const sn=$('#shirtwNote');if(sn)sn.style.display=t==='shirtw'?'':'none';const cn=$('#capkidNote');if(cn)cn.style.display=t==='capkid'?'':'none';const rn=$('#caprapNote');if(rn)rn.style.display=t==='caprap'?'':'none';const mb=$('#mockMaterial')?.closest('label');if(mb)mb.style.display=['tee','polo','jacket','shirtw','capkid','caprap'].includes(t)?'none':'';const prices={tee:'25 lei',polo:'48 lei',shirt:'83 lei',shirtw:'83 lei'};const pb=$('#priceBadge');if(pb){pb.style.display=prices[t]?'':'none';const pv=$('#priceValue');if(pv&&prices[t])pv.textContent=prices[t];}const sb=$('#mockSize')?.closest('label');if(sb)sb.style.display=['capkid','caprap'].includes(t)?'none':'';$$('#swatches button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===color)));}
if($('#swatches'))$('#swatches').innerHTML=colors.map(([n,c])=>`<button type="button" title="${n}" aria-label="${n}" data-color="${c}" style="background:${c}" aria-pressed="false"></button>`).join('');$('#swatches')?.addEventListener('click',e=>{if(e.target.dataset.color){color=e.target.dataset.color;mock();}});['mockProduct','customText','textColor'].forEach(id=>$('#'+id)?.addEventListener('input',mock));
$('#logoFile')?.addEventListener('change',()=>{const f=$('#logoFile').files[0];logoData='';mock();if(!f){$('#logoStatus').textContent='Logo-ul rămâne local pentru previzualizare.';return;}if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>5*1024*1024){$('#logoStatus').textContent='Alege un fișier PNG, JPG sau WebP sub 5 MB.';$('#logoFile').value='';return;}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{if($('#logoFile').files[0]!==f)return;logoData=String(reader.result);$('#logoStatus').textContent='Logo încărcat local. Poți continua la ofertă cu acest fișier.';mock();};im.onerror=()=>{$('#logoStatus').textContent='Imaginea nu poate fi deschisă.'};im.src=String(reader.result);};reader.onerror=()=>{$('#logoStatus').textContent='Fișierul nu poate fi citit.'};reader.readAsDataURL(f);});
$('#downloadMock')?.addEventListener('click',()=>{const svg=$('#mockup').cloneNode(true);const photo=svg.querySelector('#studioProductPhoto');if(photo&&!photo.getAttribute('href').startsWith('data:')){svg.querySelector('#garment').innerHTML=shape($('#mockProduct').value,color);studioPhotoNotice('Fotografia este externă; fișierul SVG descărcat folosește macheta de rezervă.');}svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width','720');svg.setAttribute('height','660');const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x','180');t.setAttribute('y','321');t.setAttribute('text-anchor','middle');t.setAttribute('font-size','8');t.textContent='ATELIER BRODAT · MACHETĂ ORIENTATIVĂ';svg.append(t);const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='atelier-brodat-macheta.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
window.goQuote=(category='',model='',technique='')=>{const q=new URLSearchParams();if(categories.some(c=>c.id===category))q.set('categorie',category);if(model)q.set('model',model.slice(0,200));if(['Broderie','Serigrafie'].includes(technique))q.set('tehnica',technique);location.href='oferta.html'+(q.size?'?'+q:'');};
$('[data-business]')?.addEventListener('click',e=>{e.preventDefault();try{sessionStorage.setItem('ab-mock-note','Proiect pentru firmă / echipă.')}catch{}window.goQuote();});
if($('#quoteForm')){const q=new URLSearchParams(location.search);const c=q.get('categorie'),t=q.get('tehnica'),m=q.get('model');if(categories.some(x=>x.id===c))$('#quoteProduct').value=c;if(['Broderie','Serigrafie'].includes(t))$('#quoteForm').elements.technique.value=t;let note='';try{const saved=sessionStorage.getItem('ab-mock-note');if(saved){note+=(note?'\n':'')+saved;sessionStorage.removeItem('ab-mock-note')}}catch{}$('#quoteDetails').value=note.slice(0,1500);}
function quoteText(){const f=$('#quoteForm'),d=new FormData(f);return ['Bună ziua,','Doresc o ofertă pentru personalizare textile.','',`Nume / companie: ${d.get('name')}`,`E-mail: ${d.get('email')}`,`Telefon: ${d.get('phone')||'–'}`,`Produs: ${f.elements.product.selectedOptions[0].text}`,`Tehnică: ${d.get('technique')}`,`Cantitate: ${d.get('quantity')}`,`Detalii: ${d.get('details')||'–'}`,'','Mulțumesc!'].join('\n');}
$('#quoteForm')?.addEventListener('submit',e=>{e.preventDefault();const url='mailto:contact@atelierbrodat.ro?subject='+encodeURIComponent('Cerere ofertă Atelier Brodat')+'&body='+encodeURIComponent(quoteText());$('#quoteStatus').textContent='Cerere pregătită. Trimite mesajul din aplicația ta de e-mail; nu a fost trimis automat.';location.href=url;});$('#copyQuote')?.addEventListener('click',async()=>{if(!$('#quoteForm').reportValidity())return;try{await navigator.clipboard.writeText(quoteText());$('#quoteStatus').textContent='Cererea a fost copiată. O poți lipi într-un e-mail.';}catch{$('#quoteStatus').textContent='Copiere indisponibilă. Folosește butonul de e-mail.';}});
$('#menu').addEventListener('click',()=>{const open=$('#navlinks').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));});$$('#navlinks a').forEach(a=>a.addEventListener('click',()=>{$('#navlinks').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}));$$('.service-image img').forEach(img=>{const hide=()=>{img.style.display='none';img.parentElement.setAttribute('aria-label','Imagine indisponibilă');};img.addEventListener('error',hide);if(img.complete&&!img.naturalWidth)hide();});$('#year').textContent=new Date().getFullYear();updateFavCount();selectFilter(filter);mock();

// Play automatically only for users who have not requested reduced motion. Controls remain available.
const atelierVideo=document.getElementById('atelierVideo');
if(atelierVideo){atelierVideo.muted=true;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){atelierVideo.play().catch(()=>{});}}

/* Animații la scroll cu ață de broderie */
(function(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const thread=document.createElement('div');thread.className='stitch-thread';thread.setAttribute('aria-hidden','true');
 thread.innerHTML='<span class="stitch-needle"></span>';document.body.appendChild(thread);
 const onScroll=()=>{const h=document.documentElement;const p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);
  thread.style.setProperty('--p',p.toFixed(4));};
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 const els=document.querySelectorAll('main section, .product, .service, .steps article, #faq details, .atelier-gallery figure');
 els.forEach(e=>e.classList.add('reveal'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 els.forEach(e=>io.observe(e));
})();

/* Trimitere automată a cererii de ofertă pe e-mail, cu logo atașat */
(function(){
 const form=document.getElementById('quoteForm');if(!form)return;
 const status=document.getElementById('quoteStatus');
 const getStored=()=>new Promise(res=>{try{const r=indexedDB.open('ab-studio-local',1);
  r.onerror=()=>res(null);r.onsuccess=()=>{const db=r.result;
   const req=db.transaction('draft','readonly').objectStore('draft').get('logo');
   req.onsuccess=()=>{db.close();res(req.result||null);};req.onerror=()=>{db.close();res(null);};};}catch{res(null);}});
 form.addEventListener('submit',async e=>{
  e.preventDefault();e.stopImmediatePropagation();
  if(!form.reportValidity())return;
  const btn=form.querySelector('button[type=submit]');const old=btn.textContent;
  btn.disabled=true;btn.textContent='Se trimite…';status.textContent='Trimitem cererea…';
  try{
   const d=new FormData(form);
   const data=new FormData();
   data.append('Nume / companie',d.get('name'));data.append('E-mail',d.get('email'));
   data.append('Telefon',d.get('phone')||'–');
   data.append('Produs',form.elements.product.selectedOptions[0]?.textContent||d.get('product'));
   data.append('Tehnică',d.get('technique'));data.append('Cantitate',d.get('quantity'));
   data.append('Detalii',d.get('details')||'–');
   data.append('_subject','Cerere ofertă Atelier Brodat');data.append('_template','table');
   data.append('_replyto',d.get('email'));
   let file=document.getElementById('quoteLogo')?.files[0]||await getStored();
   if(file&&file.size<=5*1024*1024)data.append('attachment',file,file.name||'logo');
   const r=await fetch('https://formsubmit.co/ajax/contact@atelierbrodat.ro',{method:'POST',body:data,headers:{Accept:'application/json'}});
   const j=await r.json().catch(()=>({}));
   if(r.ok&&(j.success==='true'||j.success===true)){
    status.textContent='Cererea a fost trimisă! Te contactăm în cel mai scurt timp cu oferta.';
    form.reset();
   }else throw new Error(j.message||'send failed');
  }catch(err){
   status.textContent='Trimiterea automată nu a reușit. Folosește butonul „Descarcă cererea cu atașament (.eml)” sau scrie-ne la contact@atelierbrodat.ro.';
  }finally{btn.disabled=false;btn.textContent=old;}
 },true);
})();

// Carusel ecusoane (galerie + Studio)
const ecusonImages=['assets/atelier/ecuson-backstreet.svg','assets/atelier/ecuson-scoala-1.svg','assets/atelier/ecuson-scoala-2.svg','assets/atelier/ecuson-scoala-3.svg'];
let ecusonIndex=0;
document.querySelectorAll('[data-ecuson]').forEach(b=>b.addEventListener('click',()=>{ecusonIndex=(ecusonIndex+Number(b.dataset.ecuson)+ecusonImages.length)%ecusonImages.length;const img=document.querySelector('#ecusonImg');if(img)img.src=ecusonImages[ecusonIndex];}));

// Săgeți ecusoane în Studio
window.ecusonStudioIndex=0;
(function(){const prev=document.querySelector('.preview');const sel=document.querySelector('#mockProduct');if(!prev||!sel)return;
const mk=(dir,cls,label)=>{const b=document.createElement('button');b.type='button';b.className='ecuson-arrow '+cls;b.textContent=dir<0?'‹':'›';b.setAttribute('aria-label',label);b.style.display='none';
b.addEventListener('click',()=>{window.ecusonStudioIndex=(window.ecusonStudioIndex+dir+ecusonImages.length+1)%(ecusonImages.length+1);studioPhotoKey='';mock();});prev.append(b);return b;};
const arrows=[mk(-1,'ecuson-prev','Ecusonul anterior'),mk(1,'ecuson-next','Ecusonul următor')];
const sync=()=>arrows.forEach(b=>b.style.display=['patch','schoolpatch'].includes(sel.value)?'flex':'none');
sel.addEventListener('change',sync);sync();setInterval(sync,800);})();
