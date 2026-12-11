# Datos de la app 8 (habilitaciones del agente por caso de uso). Perfiles = casos R/S del inventario y usos jurídicos del sitio.
# Las respuestas precargadas (6 preguntas del semáforo + función + origen del conocimiento) son propuesta del curso (derivado).
import json,re
D='./datos/'
O='sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL-v2.pptx · lámina '
INV='knowledge/claude/Curso9-Inventario-de-casos.md · fila '
inst={}
for l in open('/mnt/project-files/knowledge/claude/Curso9-Inventario-de-casos.md',encoding='utf-8'):
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if len(c)>=6 and re.match(r'[RS]\d',c[0]): inst[c[0]]=c[2]
casos=json.load(open(D+'casos.json',encoding='utf-8')); usos=json.load(open(D+'usos_legal.json',encoding='utf-8'))
# fn: informar | borrador | resumir | alertar | clasificar | decidir ; og: publica | expediente | correo ; resp: decide,salida,datos,fuente,actua,insumo (y/n)
P={'R1':('informar','publica','nnnynn'),'R2':('informar','publica','nnnynn'),'R3':('decidir','publica','ynnyny'),
 'R4':('borrador','expediente','nnynny'),'R5':('informar','expediente','nnnyny'),'R6':('alertar','publica','nnnyyn'),
 'S1':('borrador','correo','nnynnn'),'S2':('borrador','expediente','nnynny'),'S3':('resumir','expediente','nnynnn'),'S4':None,'S5':('clasificar','correo','nnnynn')}
U={'Análisis de contratos':('resumir','expediente','nnynny'),'Investigación jurídica':('informar','publica','nnnnny'),'Revisión de documentos':('resumir','expediente','nnyynn'),
 'Asistencia en litigios':('resumir','expediente','nnyyny'),'Redacción de documentos':('borrador','expediente','nnnnnn'),'Diligencia debida':('resumir','expediente','nnyyny'),
 'Supervisión de cumplimiento':('alertar','expediente','nnyyny'),'Propiedad intelectual':('alertar','publica','nnnynn'),'Admisión de clientes':('clasificar','expediente','nnyyyn')}
perfiles=[]
for c in casos:
    cid=c['id']; ent=inst.get(cid,'')
    ent={'ESPH':'ESPH','BCCR':'BCCR','Ambas':'ESPH y BCCR'}.get(ent,ent)
    p=P[cid]
    perfiles.append(dict(key=cid,grupo='Casos del inventario (R real, S sintético)',entidad=ent,nombre=c['titulo'],tarea=c['tarea'],tipo=c['tipo'],semaforo_propuesto=c['semaforo_propuesto'],
      prueba=(p is None),fn=p[0] if p else None,og=p[1] if p else None,resp=p[2] if p else None,fuente=c['fuente'],nota=c['nota'],
      origen=[O+'31 y 32',INV+cid]))
for u in usos:
    p=U[u['uso']]
    perfiles.append(dict(key=u['uso'],grupo='Usos jurídicos que cita el sitio',entidad='Uso del sitio (no es de ESPH ni del BCCR)',nombre=u['uso'],tarea=u['ejemplo'],tipo='Uso del sitio',semaforo_propuesto=u['semaforo_propuesto'],
      prueba=False,fn=p[0],og=p[1],resp=p[2],fuente='microsoft.com/es/copilot/ai-knowledge/ai-for-legal (consulta 10 dic 2026)',nota='Semáforo y respuestas: propuesta del docente, no clasificación legal.',
      origen=[O+'29']))
cat=[
 ('fuente','Qué puede saber','Fuente de conocimiento','Contexto y memoria','Agent Builder o Studio: conocimiento del agente (láms. 16 y 20)',''),
 ('web','Qué puede saber','Búsqueda en la web abierta','Herramientas y conectores','Chat: más de 100 conectores de búsqueda (lám. 10)',''),
 ('memoria','Qué puede saber','Memoria e instrucciones personales persistentes','Contexto y memoria','Memoria de Copilot, instrucciones personalizadas, Work IQ (láms. 10 y 14)','Qué recuerda y de quién son esos datos: pregunta abierta'),
 ('datos','Qué puede saber','Datos personales o sensibles en el contexto','Contexto y memoria','Contrato y región de datos (lám. 26)','Residencia de datos y contrato de encargado: vacío'),
 ('tipo','Qué puede hacer','Tipo de agente','Bucle y modelo','Preguntas y respuestas, tareas, autónomos (lám. 6)',''),
 ('herramienta','Qué puede hacer','Herramienta de creación','Bucle y modelo','Agent Builder (sencillos) o Copilot Studio (control) (lám. 16)',''),
 ('lectura','Qué puede hacer','Conectores de lectura a sistemas de la entidad','Herramientas y conectores','Studio: más de 1 500 conectores (lám. 17)',''),
 ('escritura','Qué puede hacer','Enviar, escribir o borrar (correo, calendario, sistemas)','Herramientas y conectores','Aprobaciones en ALM (Studio) (lám. 18)','Cómo exigir aprobación por acción: vacío del sitio'),
 ('mcp','Qué puede hacer','Servidores MCP y conectores adicionales','Herramientas y conectores','Studio: servidores MCP; Agent 365: acceso a herramientas y MCP (láms. 17 y 19)',''),
 ('comunicacion','Qué puede hacer','Comunicar a la ciudadanía o a un tercero','Permisos y aprobaciones','Copilot en Outlook y Word (lám. 13)',''),
 ('aprobacion','Quién controla','Aprobación humana','Permisos y aprobaciones','Aprobaciones en ALM; antes de publicar (láms. 18 y 19)','Cómo exigirla por acción: vacío del sitio'),
 ('permisos','Quién controla','Permisos y acceso','Permisos y aprobaciones','Entra ID, privilegios mínimos, acceso condicional (lám. 10)',''),
 ('publicacion','Quién controla','Publicar o compartir el agente','Permisos y aprobaciones','Agent 365: propiedad, inventario, aprobación antes de publicar (lám. 19)',''),
 ('suspension','Quién controla','Criterios de suspensión','Permisos y aprobaciones','Agent 365: bloqueo de agentes inactivos o sin propietario (lám. 19)','Umbrales: los fija el curso, no constan en el sitio'),
 ('registro','Qué queda','Registro de actividad','Registro de actividad','Purview (auditoría); inventario en Agent 365 (lám. 10)','Retención: vacío'),
 ('entorno','Qué queda','Entorno de ejecución','Entorno de ejecución','Grupos de entornos (Studio) (láms. 10 y 18)',''),
 ('pruebas','Qué queda','Banco de pruebas de aceptación','Bucle y modelo','Studio: evaluaciones automatizadas (lám. 17); banco del curso (lám. 34)',''),
]
catalogo=[dict(id=a,grupo=b,nombre=c,pieza=d,sitio=e,vacio=f) for a,b,c,d,e,f in cat]
datos=dict(perfiles=perfiles,catalogo=catalogo,
 preguntas=[['decide','¿La tarea decide, otorga, deniega, sanciona o valora prueba o requisitos con consecuencia jurídica?'],['salida','¿La salida se envía o publica como comunicación oficial sin firma humana?'],['datos','¿Trata datos personales o sensibles (Ley 8968)?'],['fuente','¿Se apoya en una fuente única, autorizada y verificable?'],['actua','¿El agente puede actuar sobre sistemas (enviar, escribir, borrar)?'],['insumo','¿El resultado alimenta una decisión sobre derechos de una persona o entidad?']],
 origen=[O+'10, 14, 16-20, 25-26, 29, 31-32, 34',INV+'R1 a R6 y S1 a S5','Curso 9 · app Semáforo de casos y blueprint (seis preguntas, criterio del curso)','knowledge/claude/Curso9-Normativa-verificada-SINALEVI.md (Ley 8968; citas por confirmar por el docente)'],
 aviso='Propuesta del curso (derivada): es lo que el curso recomienda tener habilitado o apagado, no la configuración real de ninguna institución ni una afirmación de que Copilot ofrezca cada control con ese nombre. La columna «Dónde, según el sitio» recoge lo que el deck leyó el 10 dic 2026; confirme en su inquilino que existe un control equivalente.')
json.dump(datos,open(D+'habilitaciones.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('habilitaciones.json ok',len(perfiles))
