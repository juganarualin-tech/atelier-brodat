// Node 18+. Run from any directory. Downloads only the 11 image URLs from the supplied catalog.
const fs=require('node:fs/promises'), path=require('node:path');
const root=__dirname, manifest=require('./assets/catalog-foto/SURSE.json');
const png=b=>b.length>32&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
async function one(id,item){
 const dest=path.join(root,item.file);try{if(png(await fs.readFile(dest))){console.log('LOCAL OK: '+id);return true;}}catch{}
 try{
 const url=new URL(item.url);if(url.protocol!=='https:'||url.hostname!=='atelierbrodat.ro'||!url.pathname.startsWith('/wp-content/uploads/'))throw Error('Sursă nepermisă');
 const r=await fetch(url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':'AtelierBrodat-Catalog-Import/3.4','Accept':'image/png,image/*'},redirect:'follow'});
 if(!r.ok)throw Error('HTTP '+r.status);const end=new URL(r.url);if(end.hostname!==url.hostname)throw Error('Redirecționare externă');
 const b=Buffer.from(await r.arrayBuffer());if(!png(b)||b.length>15*1024*1024)throw Error('Imagine PNG invalidă sau prea mare');
 await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,b);console.log('DESCĂRCAT: '+id);return true;
 }catch(e){console.warn('INDISPONIBIL: '+id+' — '+e.message);return false;}
}
(async()=>{let entries=Object.entries(manifest),results=[];for(let i=0;i<entries.length;i+=4)results.push(...await Promise.all(entries.slice(i,i+4).map(([id,item])=>one(id,item))));let n=results.filter(Boolean).length;console.log(`FOTOGRAFII LOCALE: ${n}/${entries.length}.`);if(n!==entries.length)console.warn('Unele fotografii nu au putut fi importate; interfața încearcă temporar sursa originală și apoi macheta de rezervă.');})();
