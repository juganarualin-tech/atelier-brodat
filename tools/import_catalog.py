"""Convert a public WooCommerce product CSV export to the static carousel feed."""
import csv, json, sys, unicodedata
from pathlib import Path
from urllib.parse import urlparse

def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn').strip()
def secure(url, store=False):
    try:
        u=urlparse(url)
        return url if u.scheme=='https' and u.hostname and not u.username and not u.password and (not store or u.hostname in ('atelierbrodat.ro','www.atelierbrodat.ro')) else ''
    except ValueError:return ''
MAP={'tricouri clasice':'tee','tricouri polo':'polo','hanorace':'hoodie','camasi':'shirt','pulovere':'sweater','jachete':'jacket','veste':'vest','sepci':'cap','ecusoane':'patch','sacose':'bag','prosoape':'towel'}
def convert(path):
    result={}
    with open(path,encoding='utf-8-sig',newline='') as f:
        sample=f.read(4096);f.seek(0)
        try: dialect=csv.Sniffer().sniff(sample,delimiters=',;\t')
        except csv.Error:dialect=csv.excel
        for raw in csv.DictReader(f,dialect=dialect):
            r={norm(k):(v or '').strip() for k,v in raw.items() if k}
            def pick(*keys):return next((r.get(k,'') for k in keys if r.get(k,'')),'')
            if pick('published','publicat')!='1':continue
            if norm(pick('type','tip')) in ('variation','variatie'):continue
            if norm(pick('visibility in catalog','vizibilitate in catalog'))=='hidden':continue
            name=pick('name','nume');pid=pick('id');url=secure(pick('permalink','url','legatura permanenta'),True)
            if not url and pid.isdecimal():url='https://atelierbrodat.ro/?post_type=product&p='+pid
            image=secure(pick('images','imagini').split(',')[0].strip())
            cats={norm(part) for group in pick('categories','categorii').split(',') for part in group.split('>')}
            if not name or not url:continue
            for label,key in MAP.items():
                if label in cats:result.setdefault(key,[]).append({'name':name,'url':url,'image':image})
    return result
if __name__=='__main__':
    if len(sys.argv)!=2:sys.exit('Utilizare: python tools/import_catalog.py export.csv')
    data=convert(sys.argv[1]);count=sum(map(len,data.values()))
    if not count:sys.exit('Niciun produs publicat identificat; verifică anteturile, categoriile și coloana Published/Publicat (1). Fișierul existent nu a fost modificat.')
    target=Path(__file__).resolve().parents[1]/'public/assets/products.json'
    target.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'{count} intrări în {len(data)} categorii. Verifică JSON înainte de publicare.')
