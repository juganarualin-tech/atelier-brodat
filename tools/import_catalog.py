"""Import WooCommerce public catalog CSV and locally available WordPress uploads.
Usage: python tools/import_catalog.py export.csv /path/to/wp-content/uploads
Optional: pip install Pillow (required for importing images).
No requests to the old site, no private customer/order information.
"""
import csv, hashlib, json, re, sys, unicodedata
from pathlib import Path
from urllib.parse import urlparse, unquote
from html.parser import HTMLParser

def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn').strip()
MAP={'tricouri clasice':'tee','tricouri polo':'polo','hanorace':'hoodie','camasi':'shirt','pulovere':'sweater','jachete':'jacket','veste':'vest','sepci':'cap','ecusoane':'patch','sacose':'bag','prosoape':'towel'}
class Plain(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.parts=[]
    def handle_data(self,d):self.parts.append(d)
    def handle_starttag(self,tag,attrs):
        if tag in ('p','br','li','div'):self.parts.append('\n')
def plain(s):
    p=Plain();p.feed(s);return '\n'.join(x.strip() for x in ''.join(p.parts).splitlines() if x.strip())[:5000]
def import_catalog(csv_path,uploads,target):
    target=Path(target);root=Path(uploads).resolve() if uploads else None
    if root and not root.is_dir():raise ValueError('Folder uploads inexistent')
    if root:from PIL import Image,ImageOps
    media=target/'catalog';result={};missing=set();copied={};skipped=[]
    def photo(src):
        if src in copied:return copied[src]
        if not root:return ''
        path=unquote(urlparse(src).path);marker='/wp-content/uploads/'
        rel=path.split(marker,1)[-1] if marker in path else path.lstrip('/')
        source=(root/rel).resolve()
        if not source.is_relative_to(root) or not source.is_file():missing.add(src);return ''
        try:
            with Image.open(source) as im:
                if im.width*im.height>45_000_000:raise ValueError('Image too large')
                im=ImageOps.exif_transpose(im);im.thumbnail((1500,1500));im=im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
                name=hashlib.sha256(src.encode()).hexdigest()[:24]+'.webp';media.mkdir(parents=True,exist_ok=True);im.save(media/name,'WEBP',quality=88)
            copied[src]='assets/catalog/'+name;return copied[src]
        except Exception as exc:missing.add(src);print('Imagine neimportată:',source.name,str(exc),file=sys.stderr);return ''
    with open(csv_path,encoding='utf-8-sig',newline='') as f:
        sample=f.read(8192);f.seek(0)
        try:dialect=csv.Sniffer().sniff(sample,delimiters=',;\t')
        except csv.Error:dialect=csv.excel
        for raw in csv.DictReader(f,dialect=dialect):
            r={norm(k):(v or '').strip() for k,v in raw.items() if k and isinstance(v,str)}
            def pick(*keys):return next((r.get(k,'') for k in keys if r.get(k,'')),'')
            if pick('published','publicat')!='1' or norm(pick('type','tip')) in ('variation','variatie','variatie produs') or norm(pick('visibility in catalog','vizibilitate in catalog')) in ('hidden','ascuns'):continue
            name=pick('name','nume');pid=pick('id');sku=pick('sku','cod produs');cats={norm(part) for group in pick('categories','categorii').split(',') for part in group.split('>')}
            keys={key for label,key in MAP.items() if label in cats or any(c.startswith(label+' ') or c.startswith(label+'-') for c in cats)}
            if not name:continue
            if not keys:skipped.append(name);continue
            srcs=[x.strip() for x in pick('images','imagini').split(',') if x.strip()];images=list(dict.fromkeys(x for x in map(photo,srcs) if x))
            product={'id':pid or hashlib.sha256(name.encode()).hexdigest()[:16],'name':name,'sku':sku,'description':plain(pick('short description','descriere scurta','description','descriere')),'images':images}
            for k in sorted(keys):result.setdefault(k,[]).append(product)
    if not result:raise ValueError('Niciun produs publicat mapat. Catalogul existent nu a fost modificat.')
    target.mkdir(parents=True,exist_ok=True);(target/'products.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'{sum(map(len,result.values()))} intrări în {len(result)} categorii; {len(copied)} imagini locale; {len(missing)} surse foto lipsă; {len(skipped)} produse nemapate.')
    if skipped:print('Categorii de verificat:',', '.join(skipped[:20]))
    return result
if __name__=='__main__':
    if len(sys.argv) not in (2,3):sys.exit('Utilizare: python tools/import_catalog.py export.csv [folder-uploads]')
    try:import_catalog(sys.argv[1],sys.argv[2] if len(sys.argv)==3 else None,Path(__file__).resolve().parents[1]/'public/assets')
    except (ValueError,OSError) as exc:sys.exit(str(exc))
