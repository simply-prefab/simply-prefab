"""Crawls every sitemap page and fails on SEO, link or wording problems.

Usage: python3 scripts/seo_check.py [http://localhost:3111 | https://www.simplyprefab.com]
"""
import re,html,json,subprocess
import sys
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3111'
L='https://www.simplyprefab.com'
def g(u):
    r=subprocess.run(['curl','-s','-m','40','-w','\n@@%{http_code} %{redirect_url}',u],capture_output=True).stdout.decode('utf8','replace');b,_,t=r.rpartition('\n@@');return b,t
urls=[u.replace(L,'') or '/' for u in re.findall('<loc>(.*?)</loc>',g(B+'/sitemap.xml')[0])]
print(len(urls));links=set();T={};D={}
fails=0
for u in urls:
    b,c=g(B+u);t=html.unescape(re.search('<title>(.*?)</title>',b)[1]);d=html.unescape(re.search('name="description" content="(.*?)"',b)[1])
    can=re.search('rel="canonical" href="(.*?)"',b)[1].replace(L,'') or '/';og=re.search('og:url" content="(.*?)"',b)[1].replace(L,'') or '/'
    x=re.sub(r'<(script|style)\b.*?</\1>','',b,flags=re.S);tx=html.unescape(re.sub(r'\s+',' ',re.sub('<[^>]+>','|',x)))
    keys=re.findall(r'\|\s*([a-z]\w*(?:\.\w+){1,6})\s*\|',tx);keys=[k for k in keys if '@' not in k]
    ld=[json.loads(j) for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',b,re.S)]
    bad=re.findall(r".{25}(?:500\+|1000\+|5,000|₹8 Cr|LGSF|[Ff]ree [Cc]onsult|81796|No Advance|[Mm]oney-back|[Ee]scrow|24/7|\b9\d%|India's first|100% (?:S|C|E|s)|penalty|\b20[ -][Yy]ear|IGBC|BEE |lifetime).{30}",tx)
    p=[]
    if not c.startswith('200'):p.append(c)
    if can!=u or og!=u:p.append(('can',can,og))
    if t in T:p.append('dup title');
    if d in D:p.append('dup desc')
    if len(t)>62 or len(d)>162:p.append(('len',len(t),len(d)))
    if keys:p.append(('keys',keys[:4]))
    if len(re.findall('<h1',b))!=1:p.append('h1')
    if bad:p.append(bad[:6])
    T[t]=D[d]=1
    if u=='/privacy-policy':p=[x for x in p if not(isinstance(x,list) and len(x)==1 and '100% secure' in x[0])]
    if p:print('FAIL',u,p);fails+=1
    for h in re.findall(r'<a\b[^>]*href="(/[^"#]*)"',b):links.add(h)
broken=[h for h in links if not g(B+h)[1].startswith('200')]
unlinked=[u for u in urls if u not in links]
print('BROKEN',broken);print('UNLINKED',unlinked)
if fails or broken or unlinked:sys.exit(1)
print('ALL CHECKS PASSED')
