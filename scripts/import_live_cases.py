"""Import the public HVA case-study collection and its image assets. No publishing."""
from pathlib import Path
from html.parser import HTMLParser
import re, json, urllib.request, urllib.parse, concurrent.futures
ROOT = Path(__file__).resolve().parent.parent
class Node:
 def __init__(self, tag='', attrs=()): self.tag=tag; self.attrs=dict(attrs); self.children=[]
 def text(self): return ' '.join(' '.join(c.text() if isinstance(c,Node) else c for c in self.children).split())
 def all(self,tag=None,cls=None):
  out=[]
  for c in self.children:
   if isinstance(c,Node):
    if (not tag or c.tag==tag) and (not cls or cls in c.attrs.get('class','').split()): out.append(c)
    out+=c.all(tag,cls)
  return out
 def one(self,tag=None,cls=None): return next(iter(self.all(tag,cls)),Node())
class Tree(HTMLParser):
 def __init__(self): super().__init__(); self.root=Node(); self.stack=[self.root]
 def handle_starttag(self,t,a):
  n=Node(t,a);self.stack[-1].children.append(n)
  if t not in ['img','input','meta','link','br','hr','source','area','wbr','embed']:self.stack.append(n)
 def handle_endtag(self,t):
  for i in range(len(self.stack)-1,0,-1):
   if self.stack[i].tag==t:self.stack=self.stack[:i];break
 def handle_data(self,d): self.stack[-1].children.append(d)
def fetch(url): return urllib.request.urlopen(url,timeout=45).read()
def parse(slug):
 url='https://hivevaultarc.com/case-studies/'+slug
 tree=Tree();tree.feed(fetch(url).decode());node=tree.root.one(cls='case-study-template')
 assert node.one('h1').text(),url
 hero=node.one(cls='case-study-template__hero'); imgs=node.all('img')
 def image(n):return {'source':n.attrs.get('src',''),'alt':n.attrs.get('alt','')}
 facts={n.one('dt').text():n.one('dd').text() for n in node.one(cls='case-study-template__facts').all('div') if n.one('dt').text()}
 d={'slug':slug,'source':url,'title':node.one('h1').text(),'summary':node.one(cls='case-study-template__summary').text(),'client':node.one(cls='case-study-template__client').one('strong').text(), 'industry':facts.get('Industry',''),'status':facts.get('Status',''),'hero':image(hero.one('img')),'images':[],'modules':[],'integrations':[],'metrics':[]}
 if not d['status'] and slug=='multilingual-whatsapp-ai-agent':d['status']='Illustrative workflow reconstruction'
 for n in node.all(cls='case-study-template__narrative-panel'):
  key='challenge' if 'challenge' in n.one('h2').text().lower() else 'solution';d[key]=' '.join(x.text() for x in n.all('p') if 'kicker' not in x.attrs.get('class',''))
 for key,cls in [('modules','case-study-template__modules'),('integrations','case-study-template__integrations')]:
  d[key]=[re.sub(r'^\d{2}\s*','',n.text()) for n in node.one(cls=cls).all('li')]
 for n in node.one(cls='case-study-template__headline-metrics-grid').all('article'):
  spans=n.all('span');d['metrics'].append({'value':n.one('strong').text(),'title':n.one('h3').text(),'description':n.one('p').text(),'label':spans[-1].text() if spans else ''})
 quote=node.one(cls='case-study-template__quote');d['quote']=quote.one('blockquote').text();d['attribution']=quote.one('figcaption').text()
 logo=hero.one(cls='case-study-template__client-logo').one('img')
 if logo.attrs:d['logo']=image(logo)
 media=node.one(cls='case-study-project-media')
 for im in media.all('img'):
  if im.attrs.get('src') and im.attrs.get('src') not in [x['source'] for x in d['images']]:d['images'].append(image(im))
 if not d['images']:d['images']=[d['hero'].copy()]
 for a in node.all('a'):
  if a.text().startswith('Open testimonial'):d['testimonial']=a.attrs['href']
 return d
slugs=['top-tier-crm-transformation-program-real-estate-operations','premium-advice-training-keepzen-digital-academy','tarik-rami-immobilier','healthcare-ai-receptionist-crm','multilingual-whatsapp-ai-agent']
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool: data=list(pool.map(parse,slugs))
assets=ROOT/'public/assets/images/case-studies';assets.mkdir(exist_ok=True)
from PIL import Image
from io import BytesIO
for case in data:
 for i,im in enumerate([case['hero'],*case['images'],*([case['logo']] if 'logo' in case else [])]):
  raw=Image.open(BytesIO(fetch(im['source']))).convert('RGBA' if 'logo' in im['alt'].lower() else 'RGB');raw.thumbnail((1600,1600));file=assets/(case['slug']+'-'+str(i)+'.webp');raw.save(file,'WEBP',quality=84,method=6);im['path']='/assets/images/case-studies/'+file.name;im['width'],im['height']=raw.size
 print(case['client'],len(case['images']),'screens',len(case['metrics']),'metrics')
# Store identical image bytes only once, including hero/gallery duplicates.
import hashlib
seen={}
for case in data:
 for im in [case['hero'],*case['images'],*([case['logo']] if 'logo' in case else [])]:
  file=ROOT/'public'/im['path'].lstrip('/');digest=hashlib.sha256(file.read_bytes()).hexdigest()
  if digest in seen:
   previous=seen[digest]
   if im['path']!=previous:file.unlink();im['path']=previous
  else:seen[digest]=im['path']
# Smaller gallery textures avoid decoding the full detail images in the WebGL menu.
for case in data:
 source=ROOT/'public'/case['hero']['path'].lstrip('/')
 file=assets/(case['slug']+'-gallery.webp')
 image=Image.open(source);image.thumbnail((1024,768));image.save(file,'WEBP',quality=82,method=6)
 case['galleryImage']='/assets/images/case-studies/'+file.name
(ROOT/'public/assets/case-studies.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
