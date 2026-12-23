body = """#!/usr/bin/env -S node /Users/kodi/s/ked/js/kode/kode.js
g=[
%
]
s=@
d=[-1 0 1]
q=(r)->'    '+JSON.stringify(r)
n=String.fromCharCode 10
at=(y,x)->g[(y+8)%8][(x+8)%8]=='■'
near=(y,x)->d.flatMap((i)->d.map((j)->at(y+i,x+j))).filter((c)->c).length
cell=(y,x)->near(y,x)==3 or (near(y,x)==4 and at(y,x))
next=g.map((r,y)->Array.from(r).map((c,x)->cell(y,x) ? '■' : '·').join(''))
t=s.split(String.fromCharCode(126)).join(n).replace('%' next.map(q).join(n)).replace('@' JSON.stringify(s))
setTimeout((=> c=@eval(t);console.clear();log c) 99) if process.stdout.isTTY
t"""
rows = ['·■······','··■·····','■■■·····'] + ['········']*5
s = body.replace('\n','~')
q = lambda t: '"'+t+'"'
assert '"' not in s and '\\' not in s
open('life.kode','w').write(body.replace('%','\n'.join('    '+q(r) for r in rows),1).replace('@',q(s),1)+'\n')
