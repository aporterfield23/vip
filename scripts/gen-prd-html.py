# Regenerates web/prd.html from docs/PRD-VIP-Photographer-App.md. Needs: pip install markdown. Run: python3 scripts/gen-prd-html.py
import re,markdown,html,sys
import os
repo=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
old=open(repo+'web/prd.html').read()
md=open(repo+'docs/PRD-VIP-Photographer-App.md').read()
head=old[:old.index('<body>')+6]
related=old[old.index('<h2 id="related-resources">'):old.index('</main>')]
btn=old[old.index('<button type="button" class="pdfbtn"'):old.index('</button>')+9]
# markdown
lines=md.split('\n')
assert lines[0].startswith('# ')
title=lines[0][2:].strip()
body='\n'.join(lines[1:])
body=re.sub(r'~~(.+?)~~',r'<del>\1</del>',body)
for ph in ['name','role','number','time','date']: body=body.replace('<'+ph+'>','&lt;'+ph+'&gt;')
def slug(t):
    t=re.sub(r'<[^>]+>','',html.unescape(t)).lower()
    t=re.sub(r'[^\w\s-]','',t)
    return re.sub(r'[\s]+','-',t.strip())
h=markdown.markdown(body,extensions=['tables','sane_lists','nl2br'])
toc=[]
used=set()
def hrepl(m):
    lvl,inner=m.group(1),m.group(2)
    s=slug(inner);b=s;n=2
    while s in used: s=f'{b}-{n}';n+=1
    used.add(s)
    if lvl in('2','3'): toc.append((lvl,s,inner))
    return f'<h{lvl} id="{s}">{inner}</h{lvl}>'
h=re.sub(r'<h([2-4])>(.*?)</h\1>',hrepl,h)
h=re.sub(r'<table>',r'<div class="tw"><table>',h); h=h.replace('</table>','</table></div>')
nav='<nav class="toc" aria-label="Contents"><h2>Contents</h2><ul>'+''.join(f'<li class="l{l}"><a href="#{s}">{t}</a></li>' for l,s,t in toc)+'<li class="l2"><a href="#related-resources">Related resources</a></li></ul></nav>'
note='<p class="note">A copy of the PRD, regenerated December 17, 2026 from docs/PRD-VIP-Photographer-App.md (decisions 87 to 123, Section 14, Development). It is the written spec behind the <a href="https://vip-eta-six.vercel.app/">demo</a>; see the <a href="design-decisions.html">design decisions</a> and the <a href="heuristic-evaluation.html">heuristic evaluation</a> for the rationale. If this page and the Markdown disagree, the Markdown wins.</p>'
out=head+'<div class="wrap">\n'+nav+'\n<main id="top">'+note+'\n<div class="titlerow"><h1>'+html.escape(title)+'</h1>'+btn+'</div>\n'+h+'\n'+related+'</main></div><a class="top" href="#top">&uarr; Top</a></body></html>\n'
open(repo+'web/prd.html','w').write(out)
print(len(out),len(toc))
