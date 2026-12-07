from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse,unquote
import subprocess,json,re,hashlib
base='https://dev.interface-atlas-9po.pages.dev'
local=Path('out/cloudflare-release');out=Path('qa-evidence/atlas-dev-20261108/online');out.mkdir(exist_ok=True)
slugs=list(json.loads(Path('/tmp/atlas-approved-map.json').read_text()))
def get(path,name):
 dest=out/name
 r=subprocess.run(['curl','--silent','--show-error','--fail-with-body','--compressed','--connect-timeout','10','--max-time','40','--retry','1','--output',str(dest),'--write-out','%{http_code}',base+path],capture_output=True,text=True)
 if r.returncode or r.stdout!='200':raise RuntimeError((path,r.returncode,r.stdout,r.stderr[:200]))
 return dest.read_bytes()
def page(item):
 slug,locale=item;path=f'/{"en/" if locale=="en" else ""}styles/{slug}/';b=get(path,f'{slug}-{locale}.html');expected=(local/path.lstrip('/')/'index.html').read_bytes()
 assert b'data-atlas-root' in b,(slug,locale)
 refs=set(re.findall(rb'(?:src|href)="(/_astro/[^"#]+)"',b));expected_refs=set(re.findall(rb'(?:src|href)="(/_astro/[^"#]+)"',expected));assert refs==expected_refs,(slug,locale,'asset references differ')
 return {'path':path,'status':200,'exactHtml':b==expected},[r.decode() for r in refs]
with ThreadPoolExecutor(max_workers=4) as pool: result=list(pool.map(page,[(s,l) for s in slugs for l in ['zh','en']]))
assets=sorted({p for _,refs in result for p in refs if urlparse(p).path.endswith(('.js','.css'))})
def asset(path):
 p=unquote(urlparse(path).path);b=get(path,'asset-'+Path(p).name);expected=(local/p.lstrip('/')).read_bytes();assert b==expected,p
 return {'path':p,'sha256':hashlib.sha256(b).hexdigest()}
with ThreadPoolExecutor(max_workers=4) as pool:checked=list(pool.map(asset,assets))
report={'url':base,'pages':[r for r,_ in result],'assets':checked};(out/'http-check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({'pages200':len(result),'exactHtml':sum(r['exactHtml'] for r,_ in result),'exactJsCss':len(checked)}))
