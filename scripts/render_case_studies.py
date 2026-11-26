"""Apply the published content to the existing Framer layout and project gallery."""
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parent.parent
cases=json.loads((ROOT/'public/assets/case-studies.json').read_text(encoding='utf-8'))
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
