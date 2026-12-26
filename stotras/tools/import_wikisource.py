#!/usr/bin/env python3
"""Import stotras from kn.wikisource.org (text is CC BY-SA 4.0) into the Bhakthi app.
Run from the repo root on your own computer (needs internet, Python 3.8+, no extra packages).

  1) one page:     python tools/import_wikisource.py --title "ನಾರಾಯಣ ಸ್ತೋತ್ರಂ" --deity vishnu --type s
  2) many pages:   python tools/import_wikisource.py --list titles.txt
       titles.txt lines:  Page title | deity id | s or b      (s = shloka, b = bhajan)
  3) whole category: python tools/import_wikisource.py --category "ವರ್ಗ:ಸ್ತೋತ್ರಗಳು" --deity sahasranama --type s

It writes stotras/<deity>/<shlokagalu|bhakthigeethegalu>/ws-*.json and adds lines to stotras/index.json.
Each file carries "src" and "srcurl" so the app shows the Wikisource credit under the text."""
import argparse,json,os,re,sys,time,urllib.parse,urllib.request
from html.parser import HTMLParser
API='https://kn.wikisource.org/w/api.php'
SKIP=('mw-editsection','ws-noexport','noprint','mw-empty-elt','reference','catlinks','toc','navbox','metadata')
def get(params):
    url=API+'?'+urllib.parse.urlencode(dict(params,format='json',formatversion='2'))
    req=urllib.request.Request(url,headers={'User-Agent':'BhakthiApp/1.0 (supermania.gamez@gmail.com)'})
    return json.load(urllib.request.urlopen(req,timeout=40))
class P(HTMLParser):
    def __init__(s):super().__init__();s.out=[];s.stack=[]
    def handle_starttag(s,t,a):
        c=dict(a).get('class','') or ''
        s.stack.append(t in('style','script','table','sup') or any(k in c for k in SKIP))
        if t in('br','p','div','li','dd','dt','tr','h1','h2','h3','h4'):s.out.append('\n')
    def handle_startendtag(s,t,a):
        if t=='br':s.out.append('\n')
    def handle_endtag(s,t):
        if s.stack:s.stack.pop()
        if t in('p','div','li','dd','dt','tr'):s.out.append('\n')
    def handle_data(s,d):
        if not any(s.stack):s.out.append(d)
def clean_html(h):
    p=P();p.feed(h);t=''.join(p.out).replace('\xa0',' ')
    L=[re.sub(r'[ \t]+',' ',x).strip() for x in t.split('\n')]
    L=[x for x in L if not re.match(r'^(ವರ್ಗ|Category)\s*:',x)]
    return '\n'.join(L).strip()
def split_verses(text):
    out,buf=[],[]
    for l in text.split('\n'):
        if not l.strip():
            if buf:out.append(buf);buf=[]
            continue
        buf.append(l)
        if re.search(r'(॥|\|\|)\s*[0-9೦-೯०-९]*\s*(॥|\|\|)?\s*$',l) and len(buf)>=2:out.append(buf);buf=[]
    if buf:out.append(buf)
    return ['\n'.join(v) for v in out]
def lang(t):
    k=len(re.findall('[\u0C80-\u0CFF]',t));d=len(re.findall('[\u0900-\u097F]',t))
    return 'kn' if k>=d else 'dv'
def fetch(title):
    r=get({'action':'parse','page':title,'prop':'text','redirects':'1'})
    return clean_html(r['parse']['text'])
def slug(deity,n):return f'ws-{deity}-{n:03d}'
def add(title,deity,typ,idxp,root):
    txt=fetch(title);vs=split_verses(txt)
    if not vs:print('  empty:',title);return
    sub='shlokagalu' if typ=='s' else 'bhakthigeethegalu'
    d=json.load(open(idxp,encoding='utf8'))
    if not any(x['id']==deity for x in d['deities']):print('  WARNING: deity not in index.json:',deity)
    n=1+sum(1 for x in d['stotras'] if x['id'].startswith(f'ws-{deity}-'));sid=slug(deity,n)
    rel=f'{deity}/{sub}/{sid}.json';os.makedirs(os.path.join(root,deity,sub),exist_ok=True)
    url='https://kn.wikisource.org/wiki/'+urllib.parse.quote(title.replace(' ','_'))
    doc={'title':title,'src':'ವಿಕಿಸೋರ್ಸ್ (CC BY-SA 4.0)','srcurl':url,'verses':[{'t':v} for v in vs]}
    if lang(txt)=='kn':doc['lang']='kn'
    json.dump(doc,open(os.path.join(root,rel),'w',encoding='utf8'),ensure_ascii=False,indent=0)
    d['stotras'].append({'id':sid,'kn':title,'deity':deity,'type':typ,'file':rel})
    json.dump(d,open(idxp,'w',encoding='utf8'),ensure_ascii=False,indent=0);print('  added',title,len(vs),'verses')
def main():
    a=argparse.ArgumentParser();a.add_argument('--title');a.add_argument('--list');a.add_argument('--category')
    a.add_argument('--deity');a.add_argument('--type',default='s');a.add_argument('--root',default='stotras');a=a.parse_args()
    idxp=os.path.join(a.root,'index.json');jobs=[]
    if a.title:jobs.append((a.title,a.deity,a.type))
    if a.list:
        for l in open(a.list,encoding='utf8'):
            p=[x.strip() for x in l.split('|')]
            if len(p)>=3 and p[0]:jobs.append((p[0],p[1],p[2]))
    if a.category:
        r=get({'action':'query','list':'categorymembers','cmtitle':a.category,'cmlimit':'500','cmnamespace':'0'})
        jobs+= [(m['title'],a.deity,a.type) for m in r['query']['categorymembers']]
    for t,d,ty in jobs:
        try:add(t,d,ty,idxp,a.root)
        except Exception as e:print('  failed',t,e)
        time.sleep(0.6)
if __name__=='__main__':main()
