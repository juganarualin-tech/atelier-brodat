// Node 18+. Run from any directory. Downloads only the 11 image URLs from the supplied catalog.
const fs=require('node:fs/promises'), path=require('node:path');
const root=__dirname;
// Lista este incorporată: nu este necesar fișierul SURSE.json.
const manifest={
  "tee": {
    "label": "Tricou clasic",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/09/d6630269-b504-4276-830a-96d3d7edb97e_removalai_preview.png",
    "file": "assets/catalog-foto/tee.png"
  },
  "polo": {
    "label": "Tricou polo",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/09/ea01fad9-5242-49dd-911a-068b26114786_removalai_preview.png",
    "file": "assets/catalog-foto/polo.png"
  },
  "hoodie": {
    "label": "Hanorac",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/10/55cae55f-18d4-4bec-ba3a-bd3e5403de98_removalai_preview.png",
    "file": "assets/catalog-foto/hoodie.png"
  },
  "shirt": {
    "label": "Cămașă",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/07/style-1.png",
    "file": "assets/catalog-foto/shirt.png"
  },
  "sweater": {
    "label": "Pulover",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/10/dfa048a5-326a-4457-95e2-277fd05bc942_removalai_preview.png",
    "file": "assets/catalog-foto/sweater.png"
  },
  "jacket": {
    "label": "Jachetă",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/11/7310bf07-3cda-4fdf-9085-f2eedd815024_removalai_preview.png",
    "file": "assets/catalog-foto/jacket.png"
  },
  "vest": {
    "label": "Vestă",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/11/8d8d2f94-3681-449e-a1e8-588c2fe2c66b_removalai_preview.png",
    "file": "assets/catalog-foto/vest.png"
  },
  "cap": {
    "label": "Șapcă",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-7-1.png",
    "file": "assets/catalog-foto/cap.png"
  },
  "patch": {
    "label": "Ecuson",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-1-3.png",
    "file": "assets/catalog-foto/patch.png"
  },
  "bag": {
    "label": "Sacoșă",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/07/carry-1.png",
    "file": "assets/catalog-foto/bag.png"
  },
  "towel": {
    "label": "Prosop",
    "url": "https://atelierbrodat.ro/wp-content/uploads/2026/07/New-Project-2-4.png",
    "file": "assets/catalog-foto/towel.png"
  }
};
const png=b=>b.length>32&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
const imagineValida=b=>b.length>1024&&(png(b)||(b[0]===255&&b[1]===216&&b[2]===255)||(b.subarray(0,4).toString()==='RIFF'&&b.subarray(8,12).toString()==='WEBP')||b.subarray(0,6).toString().startsWith('GIF8'));
async function one(id,item){
 const dest=path.join(root,item.file);try{if(png(await fs.readFile(dest))){console.log('LOCAL OK: '+id);return true;}}catch{}
 try{
 const url=new URL(item.url);if(url.protocol!=='https:'||url.hostname!=='atelierbrodat.ro'||!url.pathname.startsWith('/wp-content/uploads/'))throw Error('Sursă nepermisă');
 const attempts=[
  {'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36','Accept':'image/avif,image/webp,image/png,image/*;q=0.8','Referer':'https://atelierbrodat.ro/'},
  {'User-Agent':'AtelierBrodat-Catalog-Import/3.4.1','Accept':'*/*','Referer':'https://atelierbrodat.ro/'},
  {'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15','Accept':'image/png,image/*;q=0.8','Referer':'https://atelierbrodat.ro/'}
 ];
 let r=null,lastError=null;
 for(let i=0;i<attempts.length*2;i++){
  try{
   const candidate=await fetch(url,{signal:AbortSignal.timeout(30000),headers:attempts[i%attempts.length],redirect:'follow'});
   if(candidate.ok){r=candidate;break;}
   lastError=Error('HTTP '+candidate.status);
   try{await candidate.body?.cancel();}catch{}
  }catch(e){lastError=e;}
  if(i<attempts.length*2-1)await new Promise(resolve=>setTimeout(resolve,2000*(i+1)));
 }
 if(!r)throw lastError||Error('Descărcare eșuată');
 const end=new URL(r.url);if(end.hostname!==url.hostname)throw Error('Redirecționare externă');
 const b=Buffer.from(await r.arrayBuffer());if(!imagineValida(b)||b.length>15*1024*1024)throw Error('Imagine invalidă sau prea mare ('+(r.headers.get('content-type')||'tip necunoscut')+', '+b.length+' octeți)');
 await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,b);console.log('DESCĂRCAT: '+id);return true;
 }catch(e){console.warn('INDISPONIBIL: '+id+' — '+e.message);return false;}
}
(async()=>{let entries=Object.entries(manifest),results=[];for(const [id,item] of entries)results.push(await one(id,item));let n=results.filter(Boolean).length;console.log(`FOTOGRAFII LOCALE: ${n}/${entries.length}.`);if(n!==entries.length)console.warn('Unele fotografii nu au putut fi importate; interfața încearcă temporar sursa originală și apoi macheta de rezervă.');})();
