# Extrae datos de los archivos del Project a datos/*.json, con origen por registro.
import json, re, sys
from pptx import Presentation
PPTX='/mnt/project-files/sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL.pptx'
ORI='sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL.pptx'
p=Presentation(PPTX)
def shapes(sh):
    yield sh
    if sh.shape_type==6:
        for s in sh.shapes: yield from shapes(s)
def table(n):
    for sh in p.slides[n-1].shapes:
        for s in shapes(sh):
            if getattr(s,'has_table',False) and s.has_table:
                rows=[[c.text.strip().replace('\n',' ') for c in r.cells] for r in s.table.rows]
                return rows
def texts(n):
    out=[]
    for sh in p.slides[n-1].shapes:
        for s in shapes(sh):
            if s.has_text_frame and s.text_frame.text.strip(): out.append(s.text_frame.text.strip())
    return out
D='./datos/'
def save(name,obj): json.dump(obj,open(D+name+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
# Casos (láminas 31 y 32) + inventario
inv=open('/mnt/project-files/knowledge/claude/Curso9-Inventario-de-casos.md',encoding='utf-8').read().splitlines()
invd={}
for l in inv:
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if len(c)>=6 and re.match(r'[RS]\d',c[0]): invd[c[0]]=dict(tipo=c[1],inst=c[2],nombre=c[3],fuente=c[4],nota=c[5])
casos=[]
for n in (31,32):
    for r in table(n)[1:]:
        cid=r[0].split(' ')[0]
        sem=r[3]
        casos.append(dict(id=cid,titulo=r[0],tarea=r[1],capa=r[2],semaforo_propuesto=sem,
          tipo=invd[cid]['tipo'],fuente=invd[cid]['fuente'],nota=invd[cid]['nota'],
          origen=[ORI+' · lámina %d'%n,'knowledge/claude/Curso9-Inventario-de-casos.md · fila '+cid]))
save('casos',casos)
usos=[dict(uso=r[0],ejemplo=r[1],semaforo_propuesto=r[2],origen=[ORI+' · lámina 29']) for r in table(29)[1:]]
save('usos_legal',usos)
ctrl=[]
for n in (25,26):
    for r in table(n)[1:]:
        ctrl.append(dict(control=r[0],sitio=r[1],cr=r[2],estado=r[3],origen=[ORI+' · lámina %d'%n]))
save('controles',ctrl)
bp=[dict(campo=r[0],sitio=r[1],decision=r[2],origen=[ORI+' · lámina 33']) for r in table(33)[1:]]
save('blueprint',bp)
arnes=[dict(pieza=r[0],sitio=r[1],pregunta=r[2],origen=[ORI+' · lámina 10']) for r in table(10)[1:]]
save('arnes',arnes)
# Vacíos (lámina 28): pares título/texto
t=texts(28); vac=[]
i=0
body=[x for x in t if not x.startswith(('Fuente:','BLOQUE','VACÍO','Lo que el sitio','ARISOL','‹'))]
for k in range(0,len(body)-1,2): vac.append(dict(tema=body[k],texto=body[k+1],origen=[ORI+' · lámina 28']))
save('vacios',vac)
print(len(casos),len(usos),len(ctrl),len(bp),len(arnes),len(vac))
print(json.dumps(vac,ensure_ascii=False)[:600])
print(json.dumps(casos[0],ensure_ascii=False))
