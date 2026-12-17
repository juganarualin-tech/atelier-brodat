'use strict';
(() => {
const q=new URLSearchParams(location.search);
const apparel=['XS','S','M','L','XL','2XL','3XL','4XL','Altă mărime / la cerere'];
const configs={
 tee:[['Bumbac','Bumbac / poliester','Poliester','Recomandare atelier'],apparel,['Piept – central','Piept – stânga','Spate','Mânecă']],
 polo:[['Piqué 65% bumbac / 35% poliester','Recomandare atelier'],apparel.slice(1),['Piept – stânga','Piept – central','Spate','Mânecă']],
 hoodiew:[['French terry 65% bumbac / 35% poliester','Recomandare atelier'],apparel,['Piept – central','Piept – stânga','Spate','Mânecă']],hoodie:[['Bumbac','Bumbac / poliester','Fleece','Recomandare atelier'],apparel,['Piept – central','Piept – stânga','Spate','Mânecă']],
 shirtw:[['Poplin 100% bumbac','Recomandare atelier'],['XS','S','M','L','XL','2XL'],['Piept – stânga','Piept – central','Spate','Mânecă']],shirt:[['Bumbac','Bumbac / poliester','Poplin','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate','Mânecă']],
 sweater:[['Bumbac','Bumbac / poliester','Fleece','Recomandare atelier'],apparel,['Piept – central','Piept – stânga','Spate','Mânecă']],
 jacketw:[['Fleece 100% poliester','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate','Mânecă']],jacket:[['Softshell','Poliester','Bumbac / poliester','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate','Mânecă']],
 vestm:[['Softshell 96% poliester / 4% elastan','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate']],vestw:[['Softshell 96% poliester / 4% elastan','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate']],
 caprap:[['Twill 100% bumbac','Recomandare atelier'],['Universală'],['Față – central','Lateral','Spate']],capkid:[['Twill periat 100% bumbac','Recomandare atelier'],['Universală'],['Față – central','Lateral','Spate']],cap:[['Bumbac','Poliester','Bumbac / poliester','Recomandare atelier'],['Reglabilă','S/M','L/XL','La cerere'],['Față – central','Lateral','Spate']],
 patch:[['Twill','Fetru','Poliester','Recomandare atelier'],['5 cm','7 cm','10 cm','Dimensiune la cerere'],['Centru']],
 carry:[['Bumbac 100%','Recomandare atelier'],['43 x 43 x 12 cm'],['Centru','Față – central']],handy:[['Bumbac 100%','Recomandare atelier'],['42 x 38 cm'],['Centru','Față – central']],bag:[['Bumbac','Poliester','Recomandare atelier'],['Mică','Medie','Mare','La cerere'],['Față – central','Verso']],
 towel:[['Bumbac','Frotir','Microfibră','Recomandare atelier'],['30 × 50 cm','50 × 100 cm','70 × 140 cm','La cerere'],['Centru','Colț']],
 schoolpatch:[['Twill','Fetru','Poliester','Recomandare atelier'],['5 cm','7 cm','10 cm','Dimensiune la cerere'],['Centru']],
 tunic:[['Bumbac / poliester','Poliester','Recomandare atelier'],apparel,['Piept – stânga','Piept – central','Spate','Mânecă']],
 beanie:[['Acril','Bumbac / acril','Recomandare atelier'],['Universală','La cerere'],['Față – central']]
};
const setOptions=(node,values)=>node.replaceChildren(...values.map(v=>new Option(v,v)));
// IndexedDB stores the optional file locally during the transition to the quote page.
function dbAction(mode,fn){return new Promise((resolve,reject)=>{const r=indexedDB.open('ab-studio-local',1);r.onupgradeneeded=()=>r.result.createObjectStore('draft');r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result;const tx=db.transaction('draft',mode),req=fn(tx.objectStore('draft'));tx.oncomplete=()=>{db.close();resolve(req.result)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)}};});}
const putFile=f=>dbAction('readwrite',s=>f?s.put(f,'logo'):s.delete('logo'));
const getFile=()=>dbAction('readonly',s=>s.get('logo'));
let attachment=null;
const valid=f=>f&&f.size<=5*1024*1024&&(['image/png','image/jpeg','image/webp','application/pdf'].includes(f.type)||(!f.type&&/\.(png|jpe?g|webp|pdf)$/i.test(f.name)));
if($('#mockProduct')){
 const product=$('#mockProduct');
 const updateFields=()=>{const [m,s,p]=configs[product.value];setOptions($('#mockMaterial'),m);setOptions($('#mockSize'),s);const preferredSize={cap:'Reglabilă',patch:'7 cm',bag:'Medie',towel:'50 × 100 cm'}[product.value]||'M';if(s.includes(preferredSize))$('#mockSize').value=preferredSize;setOptions($('#mockPosition'),p);const tech=$('#mockTechnique');const previous=tech.value;setOptions(tech,categories.find(c=>c.id===product.value).only?['Broderie','Am nevoie de recomandare']:['Broderie','Termotransfer','Am nevoie de recomandare']);if([...tech.options].some(o=>o.value===previous))tech.value=previous;mock()};
 if(configs[q.get('model')])product.value=q.get('model');updateFields();if([...$('#mockTechnique').options].some(o=>o.value===q.get('tehnica')))$('#mockTechnique').value=q.get('tehnica');product.addEventListener('change',updateFields);
 window.positionArtwork=()=>{const t=product.value,p=$('#mockPosition').value;let x=180,y=160,w=74,h=62,fs=13;
 if(t==='cap'){y=143;w=55;h=40;fs=10;}else if(t==='patch'){y=162;w=66;h=54;}else if(t==='bag'){y=195;}else if(t==='towel'){y=165;}else if(t==='beanie'){y=205;w=70;h=36;fs=11;}
 if(p==='Piept – stânga'){x=215;y=128;w=42;h=36;fs=9;}else if(p==='Mânecă'){x=263;y=130;w=35;h=30;fs=8;}else if(p==='Colț'){x=228;y=242;w=36;h=32;fs=9;}else if(p==='Lateral'){x=235;w=42;h=32;}
 const img=$('#logoPreview'),txt=$('#textPreview');img.setAttribute('x',x-w/2);img.setAttribute('y',y-h/2-(logoData&&$('#customText').value?10:0));img.setAttribute('width',w);img.setAttribute('height',h);txt.setAttribute('x',x);txt.setAttribute('y',logoData?y+h/2+8:y+4);txt.setAttribute('font-size',fs);const label=$('#positionHint');if(label)label.textContent=['Spate','Verso'].includes(p)?'Poziție: '+p+' (aplicat pe spatele produsului)':'Poziție: '+p;};
 const hint=document.createElement('small');hint.id='positionHint';$('.preview').append(hint);$('#mockPosition').addEventListener('change',mock);$('#customGarmentColor')?.addEventListener('input',e=>{color=e.target.value;mock()});$('#swatches').addEventListener('click',()=>{$('#customGarmentColor').value=color});
 $('#clearLogo').addEventListener('click',()=>{$('#logoFile').value='';logoData='';$('#logoStatus').textContent='Logo eliminat.';mock()});mock();
 $('#useMock').addEventListener('click',async e=>{e.preventDefault();if(!$('#mockQuantity').reportValidity())return;const file=$('#logoFile').files[0];const colorName=(colors.find(c=>c[1].toLowerCase()===String(color).toLowerCase())||[])[0];const textColorValue=$('#textColor').value;const textColorName=(colors.find(c=>c[1].toLowerCase()===String(textColorValue).toLowerCase())||[])[0];const isPatchProduct=['patch','schoolpatch'].includes(product.value);const note=[`Model: ${product.selectedOptions[0].text}`,...(isPatchProduct?[]:[`Culoare: ${colorName||'Personalizată ('+color+')'}`]),`Material: ${$('#mockMaterial').value}`,`Mărime: ${$('#mockSize').value}`,`Poziție: ${$('#mockPosition').value}`,...(product.value==='schoolpatch'?[`Formă ecuson: ${$('#patchShape')?.value||'Rotundă'}`]:[]),...(product.value==='schoolpatch'?[]:[`Text: ${$('#customText').value||'–'}`,`Culoare text: ${product.value==='patch'?'Alb (standard)':(textColorName||'Personalizată ('+textColorValue+')')}`]),`Logo: ${logoData&&file?file.name:'–'}`].join('\n');
 try{sessionStorage.setItem('ab-mock-note',note);sessionStorage.setItem('ab-studio-qty',$('#mockQuantity').value)}catch{};
 try{await putFile(logoData&&valid(file)?file:null);sessionStorage.setItem('ab-studio-attachment',logoData&&valid(file)?'1':'0')}catch{$('#logoStatus').textContent='Atașamentul nu poate fi transferat local; selectează-l din nou în formular.';try{sessionStorage.removeItem('ab-studio-attachment')}catch{}}
 window.goQuote(product.value,'',$('#mockTechnique').value);
 });
}
if($('#quoteForm')){
 const form=$('#quoteForm'),input=$('#quoteLogo'),status=$('#quoteLogoStatus');
 function display(){status.textContent=attachment?`Atașament pregătit: ${attachment.name} (${Math.ceil(attachment.size/1024)} KB). Nu a fost trimis.`:'Niciun fișier atașat. PNG, JPG, WebP sau PDF, max. 5 MB.';}
 try{const n=sessionStorage.getItem('ab-studio-qty');if(n){form.elements.quantity.value=n;sessionStorage.removeItem('ab-studio-qty')}if(sessionStorage.getItem('ab-studio-attachment')==='1'){getFile().then(f=>{if(!input.files.length&&!attachment&&sessionStorage.getItem('ab-studio-attachment')==='1'){attachment=valid(f)?f:null;display()}}).catch(()=>{status.textContent='Selectează logo-ul din nou.'});}}catch{}
 input.addEventListener('change',()=>{attachment=valid(input.files[0])?input.files[0]:null;try{sessionStorage.removeItem('ab-studio-attachment')}catch{};putFile(null).catch(()=>{});if(input.files.length&&!attachment){input.value='';status.textContent='Format neacceptat sau fișier mai mare de 5 MB.';return;}display()});
 $('#removeQuoteLogo').addEventListener('click',()=>{attachment=null;input.value='';try{sessionStorage.removeItem('ab-studio-attachment')}catch{};putFile(null).catch(()=>{});display()});
 const b64=bytes=>{let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(str).match(/.{1,76}/g)?.join('\r\n')||''};
 $('#downloadRequest').addEventListener('click',async()=>{if(!form.reportValidity())return;try{const boundary='AB-'+crypto.randomUUID();const utf=new TextEncoder();const body=quoteText();let eml=`To: contact@atelierbrodat.ro\r\nSubject: Cerere oferta Atelier Brodat\r\nMIME-Version: 1.0\r\nX-Unsent: 1\r\nContent-Type: multipart/mixed; boundary="${boundary}"\r\n\r\n--${boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64(utf.encode(body))}\r\n`;
 if(attachment){const name=(attachment.name||'logo').replace(/[^a-zA-Z0-9._-]/g,'_').slice(-100);const type=['image/png','image/jpeg','image/webp','application/pdf'].includes(attachment.type)?attachment.type:'application/octet-stream';eml+=`--${boundary}\r\nContent-Type: ${type}\r\nContent-Disposition: attachment; filename="${name}"\r\nContent-Transfer-Encoding: base64\r\n\r\n${b64(new Uint8Array(await attachment.arrayBuffer()))}\r\n`;}
 eml+=`--${boundary}--\r\n`;const url=URL.createObjectURL(new Blob([eml],{type:'message/rfc822'}));const a=document.createElement('a');a.href=url;a.download='cerere-oferta-atelier-brodat.eml';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);$('#quoteStatus').textContent='Cerere descărcată. Deschide fișierul în clientul de e-mail compatibil și trimite-l, sau folosește e-mailul cu atașare manuală.';}catch{$('#quoteStatus').textContent='Descărcarea nu a reușit. Folosește e-mailul și atașează fișierul manual.'}});
}
})();
