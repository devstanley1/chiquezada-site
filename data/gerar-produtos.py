import csv, json, re, collections, html
SRC='/home/hatch/workspace/chiquezada/export/produtos-yampi.csv'
OUT='/home/hatch/workspace/chiquezada/site/data/produtos.json'
ANIME={'Attack on Titan':['attack on titan','shingeki','eren','mikasa','levi','titan'],
'Berserk':['berserk','guts','griffith'],'Bleach':['bleach','ichigo','rukia'],
'Boku no Hero':['boku no hero','my hero','deku','bakugo','midoriya','all might','todoroki'],
'Haikyuu':['haikyuu','hinata','kageyama','karasuno','shoyo'],
'HxH':['hunter','kurapika','gon','killua','hisoka','hxh'],
'Jujutsu Kaisen':['jujutsu','gojo','yuji','sukuna','megumi','nobara','itadori'],
'Kimetsu no Yaiba':['kimetsu','demon slayer','tanjiro','nezuko','zenitsu','shinobu','inosuke','rengoku'],
'Solo Leveling':['solo leveling','sung jin','jinwoo'],
'Tokyo Ghoul':['tokyo ghoul','kaneki','ghoul'],
'One Piece':['one piece','luffy','zoro','sanji','nami'],'Naruto':['naruto','sasuke','kakashi','akatsuki','itachi'],
'Dragon Ball':['dragon ball','goku','vegeta'],'Chainsaw Man':['chainsaw','denji','pochita'],
'Spy x Family':['spy x','yor forger','anya'],'Tokyo Revengers':['tokyo revengers','valhalla','toman','mikey','draken']}
rows=list(csv.DictReader(open(SRC,encoding='utf-8-sig')))
groups={}
for r in rows:
 if r['ativo']!='sim': continue
 groups.setdefault(r['slug'],[]).append(r)
prods=[]
for slug,rs in groups.items():
 r=rs[0]
 cats=[c.strip() for c in (r['categorias'] or '').split(';') if c.strip()]
 if r['colecoes'] and r['colecoes'] not in cats: cats.append(r['colecoes'])
 nome=r['nome'].strip()
 low=nome.lower()
 for anime,kws in ANIME.items():
  if any(k in low for k in kws) and anime not in cats: cats.append(anime)
 vars_={}
 imgs=[]
 for x in rs:
  for part in (x['variacoes'] or '').split(';'):
   if ':' in part:
    k,v=part.split(':',1); k=k.strip().title(); v=v.strip()
    if k.lower() in ('pais de envio',): continue
    vars_.setdefault(k,[])
    if v and v not in vars_[k]: vars_[k].append(v)
  for u in (x['link_fotos_sku'] or '').split(';'):
   u=u.strip()
   if u and u not in imgs: imgs.append(u)
 desc=re.sub(r'<[^>]+>',' ',r['descricao'] or '')
 desc=html.unescape(re.sub(r'\s+',' ',desc)).strip()[:1200]
 def f(v):
  try: return float(v)
  except: return 0
 prods.append({'slug':slug,'nome':nome,'cats':cats,'preco':f(r['preco_venda']),
  'promo':f(r['preco_promocional']) or f(r['preco_venda']),'imgs':imgs[:8],
  'vars':vars_,'desc':desc,'skus':len(rs)})
prods.sort(key=lambda p:p['nome'])
json.dump(prods,open(OUT,'w'),ensure_ascii=False,separators=(',',':'))
cats=collections.Counter(c for p in prods for c in p['cats'])
print(len(prods),'produtos'); print(cats.most_common())
import os; print(os.path.getsize(OUT)//1024,'KB')
