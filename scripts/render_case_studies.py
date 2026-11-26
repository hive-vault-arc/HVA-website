"""Apply the published content to the existing Framer layout and project gallery."""
from pathlib import Path
import json,re
from struct import pack
ROOT=Path(__file__).resolve().parent.parent
cases=json.loads((ROOT/'public/assets/case-studies.json').read_text(encoding='utf-8'))

def cms_string(value):
    encoded = value.encode('utf-8')
    return pack('>I', len(encoded)) + encoded


def cms_record(project, previous_slug, next_slug):
    hero = project['hero']
    fields = {
        'id': project['slug'],
        'RZZRO2HiO': project['slug'],
        'lDnnZwYtc': project['client'] or project['title'],
        'jTEw_8Fhj': project['summary'],
        'QcwNKNQdS': project['status'],
        'H7Fdg56_d': project['industry'],
        'FVkR_G1E4': project['challenge'],
        'lY5nsFlww': project['solution'],
        'ni9bPned2': ', '.join(project['modules']),
        'VenL8OWL5': {
            'src': hero['path'], 'pixelWidth': hero['width'],
            'pixelHeight': hero['height'], 'alt': hero['alt'],
        },
        'nextItemId': next_slug,
        'previousItemId': previous_slug,
    }
    # Framer stores fields as a name, a type byte, and a length-prefixed value.
    encoded = []
    for name, value in fields.items():
        if isinstance(value, str):
            encoded.append(cms_string(name) + bytes([12]) + cms_string(value))
        else:
            image = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
            encoded.append(cms_string(name) + bytes([10]) + cms_string(image))
    return pack('>H', len(fields)) + b''.join(encoded)


records = [
    cms_record(project, cases[index - 1]['slug'], cases[(index + 1) % len(cases)]['slug'])
    for index, project in enumerate(cases)
]
(ROOT / 'public/assets/animate/published-cases.framercms').write_bytes(
    pack('>I', len(records)) + b''.join(records)
)

p=ROOT/'public/assets/js/brand-theme.js';s=p.read_text(encoding='utf-8')
s=re.sub(r'/\* Published case content start \*/.*?/\* Published case content end \*/','',s,flags=re.S).replace('applyPublishedCaseContent(r);','')
helper=(ROOT/'scripts/published_case_content.js').read_text(encoding='utf-8')
block='/* Published case content start */const PUBLISHED_CASES='+json.dumps(cases,ensure_ascii=False)+';'+helper+'/* Published case content end */'
s=s.replace('function apply(r){',block+'function apply(r){',1).replace('applyImmoworldStack();','applyImmoworldStack();applyPublishedCaseContent(r);',1);p.write_text(s,encoding='utf-8')
short=["A custom CRM connecting lead intake, sales pipelines, team workflows and reporting.","One digital academy for course delivery, assessments and learner progress.","A shared workspace for property projects, clients, opportunities and visits.","A synthetic demonstration of appointment intake, reminders and staff handoff.","An illustrative multilingual workflow for lead qualification and visit handoff."]
items=[{'image':c.get('galleryImage',c['hero']['path']),'title':c['client'] or c['title'],'description':short[i],'link':'/cases/'+c['slug']+'.html'} for i,c in enumerate(cases)]
for item,c in zip(items,cases):
 if c.get('logo'):
  item['logo']=c['logo']['path'];item['logoSurface']='dark' if c['client']=='ImmoWorld' else 'light'
  item['logoShape']='square' if c['logo']['width']/c['logo']['height']<1.5 else 'wide'
p=ROOT/'scripts/gallery/project-gallery.jsx';s=p.read_text(encoding='utf-8');s=re.sub(r'const items = .*?;\nfunction ProjectGallery','const items = '+json.dumps(items,ensure_ascii=False)+';\nfunction ProjectGallery',s,count=1,flags=re.S);p.write_text(s,encoding='utf-8')
print('Updated the existing case components and gallery content; no layouts replaced.')
