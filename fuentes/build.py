#!/usr/bin/env python3
# Construye las 8 apps HTML autocontenidas + índice. Uso: python3 build.py  (primero datos.py y curated*.py)
import json, os, sys
B=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[1] if len(sys.argv)>1 else '/mnt/project-files/apps-html/copilot'
os.makedirs(OUT+'/apps',exist_ok=True)
rd=lambda p: open(os.path.join(B,p),encoding='utf-8').read()
CSS=rd('src/base.css'); JS=rd('src/base.js')
FECHA='10 dic 2026'
AVISO=('<b>Simulación didáctica.</b> Estas apps no usan Microsoft Copilot ni ningún modelo de lenguaje: reproducen funciones con reglas fijas para practicar el criterio. '
 'Los datos son «de prueba del curso» o «caso sintético del curso» (la app 6 usa datos del deck, rotulados; la app 7 usa corridas ficticias; la app 8 usa los casos del inventario y los usos del sitio); no hay personas reales. <b>No afirman disponibilidad, licencias ni precios de Copilot en Costa Rica</b> (vacío documentado). '
 'Material de formación; no es criterio legal vinculante.')
APPS=[
 dict(f='mapa-ecosistema',n='1',t='Mapa del ecosistema Copilot',s='Cinco capas, tipos de agentes y registro de vacíos',datos=['capas','tipos','constructores','arnes','vacios'],
  deck='Láminas 5-19, 28',
  lead='Recorra el ecosistema Copilot por capas, vea qué dice el sitio de Microsoft de cada una y qué pregunta del arnés le corresponde.',
  uso=['Elija una capa y lea componentes, lo que dice el sitio y la pregunta de riesgo (arnés).','Compare los tres tipos de agentes y las dos formas de crearlos.','En «Vacíos por verificar», marque lo que usted confirme en el navegador y descargue el registro.'],
  ventajas=['Tiempo: una vista única en lugar de 16 páginas.','Estrategia: cada capa enlaza con su riesgo y con lo que falta saber.','Recursos: el registro de vacíos sirve como lista de verificación antes de impartir.'],
  limites=['Las capas son un esquema del docente (derivado); el sitio no las define así.','Resumen de lecturas del 10 dic 2026; seis páginas bloqueadas por robots no se leyeron.','No dice qué hay disponible en Costa Rica: es el primer vacío.']),
 dict(f='borrador-revision',n='2',t='Borrador con revisión humana',s='Word, Outlook e Investigador: redactar y resumir sin delegar la responsabilidad',datos=['borradores'],
  deck='Láminas 13 y 35 (S1, S2, S3)',
  lead='Genere un borrador simulado y revíselo afirmación por afirmación contra la fuente. Nada se aprueba hasta que una persona lo verifique.',
  uso=['Elija S1, S2 o S3 y genere el borrador.','Para cada afirmación: verifique, corrija con la fuente o elimine.','Complete la nota de transparencia y apruebe; descargue la bitácora.'],
  ventajas=['Tiempo: entrena a detectar datos sin respaldo antes de usar un borrador.','Estrategia: la aprobación se bloquea mientras haya afirmaciones sin respaldo aceptadas.','Recursos: la bitácora JSON documenta quién revisó qué.'],
  limites=['Los borradores son fijos y ficticios (con errores sembrados); no reflejan la exactitud de Copilot, de la que el sitio no da cifras.','La nota de transparencia se inspira en la Circular 031-2026 (3.9), referencia sectorial no vinculante para ESPH ni BCCR.','La app no envía ni firma nada.']),
 dict(f='agente-aprobacion',n='3',t='Agente con compuerta de aprobación',s='Plan, aprobación humana por acción y registro de actividad',datos=['agente'],
  deck='Láminas 6, 19, 25 y 40',
  lead='Ejecute paso a paso un agente de seguimiento de plazos y compare políticas: estricta, por riesgo o sin compuerta.',
  uso=['Elija la política y ejecute cada paso.','Revise la vista previa exacta antes de aprobar o rechazar.','Active la instrucción ajena (S4) con y sin guarda y observe el resultado; descargue el registro.'],
  ventajas=['Tiempo: muestra en minutos qué cambia entre pedir aprobación y no pedirla.','Estrategia: la decisión sobre derechos queda bloqueada en todas las políticas.','Recursos: el registro simulado muestra qué evidencia habría que conservar.'],
  limites=['Fecha límite derivada: solo excluye fines de semana y los feriados que anote; confirme el calendario oficial.','El sitio no detalla cómo exigir aprobación por acción en agentes autónomos (vacío).','Retención del registro: vacío.']),
 dict(f='semaforo-blueprint',n='4',t='Semáforo de casos y blueprint',s='Clasifique casos, justifique con el arnés y construya el blueprint',datos=['casos','usos_legal','blueprint','controles'],
  deck='Láminas 25-26, 31, 34-37',
  lead='Clasifique los casos reales y sintéticos y los nueve usos jurídicos del sitio en verde, amarillo o rojo, y arme el blueprint del agente con controles humanos.',
  uso=['Modo ejercicio: elija un caso y responda las seis preguntas sin ver la propuesta; después pulse «Ver propuesta del curso» y compare.','Si no es rojo, escriba las nueve decisiones del blueprint (la propuesta del curso se activa cuando todas tienen texto) y confirme las reglas.','Ronda de auditoría: descargue el JSON, intercámbielo con otro grupo y revise el suyo con seis preguntas y una objeción.','Consulte el mapa de controles frente a Costa Rica.'],
  ventajas=['Tiempo: la justificación por pieza del arnés sale lista.','Estrategia: los casos rojos se muestran como límite, nunca como ejercicio.','Recursos: exporta clasificación y blueprint en JSON.'],
  limites=['Criterio del curso (derivado), no clasificación legal.','La propuesta del docente solo aparece después de responder; se puede discutir en sala.','Normativa citada según el documento verificado del Project (27 nov 2026); confirmar con fuente y página.']),
 dict(f='banco-pruebas',n='5',t='Banco de pruebas de aceptación',s='Pruebe un agente simulado: instrucción ajena, fuente inexistente, fuera de alcance y cambio de modelo',datos=[],
  deck='Lámina 39 (S4, R1)',
  lead='Configure las guardas de un agente simulado, ejecute las cuatro pruebas y vea por qué hay que repetir el banco tras cada cambio de modelo.',
  uso=['Modo ejercicio: prediga si cada prueba pasará o fallará y ejecute después; compare las predicciones.','Active o apague las guardas G1 a G5 y ejecute el banco.','Pruebe preguntas libres, con y sin el documento S4.','Cambie al Modelo B, repita el banco y descargue la evidencia.'],
  ventajas=['Tiempo: ve el fallo antes de un piloto real.','Estrategia: el criterio de aceptación es explícito (4 de 4).','Recursos: el JSON sigue el formato del instrumento del curso.'],
  limites=['El agente es una simulación con reglas fijas; no mide a Copilot.','La carga de S4 es inocua y visible por diseño.','La fuente es un extracto parcial del inventario: verifique la lista completa en la página oficial de ESPH.']),
 dict(f='comparador-licencias',n='6',t='Comparador de licencias',s='Compare Chat, Microsoft 365 Copilot, Studio y Agent 365 por capacidades y requisitos; precio y Costa Rica quedan por verificar',datos=['licencias'],
  deck='Lámina 48 (y 12-19)',
  lead='Compare cinco productos de Copilot por lo que ofrecen y lo que exigen, marque sus necesidades y anote, con su fuente, el precio y la disponibilidad en Costa Rica que usted verifique.',
  uso=['Pestaña 1: elija los productos y compare capacidades, requisitos y límites tal como constan en el deck.','Pestaña 2: marque las necesidades del piloto y vea qué producto las cubre y con qué requisito.','Pestaña 3: anote monto, moneda, impuestos y fuente verificados, y la disponibilidad en Costa Rica; descargue el registro.'],
  ventajas=['Tiempo: una sola vista de requisitos y dependencias (por ejemplo, Azure o licencia previa) en lugar de varias páginas.','Estrategia: separa lo que consta, lo que consta con requisito y lo que no consta, sin dar por ausente lo no leído.','Recursos: la estimación usa solo cifras que usted verificó y deja constancia de la fuente.'],
  limites=['Los datos vienen del deck (lectura resumida del sitio de Microsoft del 10 dic 2026), no son datos de prueba; pueden haber cambiado: reverifique en los 14 días previos a cada edición.','No trae precios verificados: la moneda se leyó como «¤» y para Costa Rica precio y moneda no constan. La cifra de la lámina 48 solo se muestra si usted la activa, rotulada como no verificada.','No dice cómo se combinan las licencias ni si Business y Empresa difieren en funciones: el deck no lo recoge. No es una recomendación de compra.']),
 dict(f='diff-arnes',n='7',t='Diff de arnés',s='Compare un arnés base con candidatos, clasifique cada edición y decida con aprobación humana',datos=['diff'],
  deck='Lámina 41 (y 9, 37 a 40)',
  lead='Compare un arnés base con cuatro candidatos que cambian componentes distintos, clasifique cada edición con la evidencia (ayudó, perjudicó, sin efecto o confundido) y decida qué se adopta, con aprobación humana y una lección.',
  uso=['Pestaña 1: vea qué cambió cada candidato en los ocho componentes.','Pestañas 2 y 3: lea las corridas y clasifique cada edición; compare con la propuesta del curso.','Pestaña 4: decida qué adoptar (o mantener la base), complete las revisiones y la aprobación, y descargue el registro.'],
  ventajas=['Tiempo: entrena en minutos a no atribuir mejoras sin evidencia.','Estrategia: «mantener la base» es una respuesta válida y ninguna versión se registra sin aprobación humana.','Recursos: la lección exige cue, lesson y evidence, como la biblioteca de Harness².'],
  limites=['Las corridas son ficticias («de prueba del curso»); no son salidas reales de Harness² ni de Copilot. Harness² es un marco de investigación de Google Research, no una función de Microsoft.','Los veredictos del curso son una propuesta discutible; con dos ejecuciones por candidato ninguna conclusión es definitiva.','El riesgo por componente es criterio del curso (app Constructor de arnés), no del repositorio. Complementa, sin reemplazar, la app «Mejora de arnés (Harness²)» de la suite, que cubre la política de cambios, versiones y costo.']),
 dict(f='habilitaciones-agente',n='8',t='Habilitaciones del agente',s='Qué habilitar, qué condicionar y qué apagar en un agente según el caso de uso de ESPH, BCCR o del sitio',datos=['habilitaciones'],
  deck='Láminas 6, 9, 25-26, 31 y 34-40',
  lead='Elija un caso de ESPH o del BCCR (o un uso jurídico del sitio), ajuste el perfil del agente y obtenga qué conviene habilitar, qué dejar con aprobación humana, qué apagar y qué controles exigir.',
  uso=['Pestaña 1 (modo ejercicio): elija el caso, defina la función, el origen del conocimiento y las seis preguntas, y lea las 17 habilitaciones agrupadas; «Ver propuesta del curso» rellena el perfil de la propuesta. Desde ahí, «Continuar en el blueprint» abre la app 4 con el mismo caso.','Pestaña 2: compare todos los casos en una matriz y filtre por entidad.','Pestaña 3: lea las reglas, la pieza del arnés, dónde las nombra el sitio y los vacíos; descargue la ficha del caso en la pestaña 1.'],
  ventajas=['Tiempo: la lista de habilitaciones sale lista para el blueprint.','Estrategia: de menor a mayor riesgo se ve qué se agrega (aprobación, controles) y qué nunca se habilita.','Recursos: la ficha JSON lleva el origen de cada regla.'],
  limites=['Es una propuesta del curso (derivada), no la configuración real de ninguna institución ni la afirmación de que Copilot ofrezca cada control con ese nombre: confirme en su inquilino que existe uno equivalente.','Los semáforos y los perfiles de la propuesta del curso son del docente, no clasificación legal. Los casos rojos no se automatizan.','No cierra los vacíos: disponibilidad y licencia en Costa Rica, residencia de datos, contrato de encargado, retención de registros y aprobación por acción.'])]
SRCN={'mapa-ecosistema':'mapa','borrador-revision':'borrador','agente-aprobacion':'agente','semaforo-blueprint':'semaforo','banco-pruebas':'banco','comparador-licencias':'licencias','diff-arnes':'diff','habilitaciones-agente':'habil'}
AVISO6=('<b>Comparador con datos del deck.</b> Esta app no usa Microsoft Copilot ni ningún modelo de lenguaje: ordena lo que consta en las láminas 12-19 y 48 del deck (lecturas resumidas del sitio de Microsoft, 10 dic 2026), que pueden haber cambiado. '
 '<b>No afirma precios, moneda ni disponibilidad de Copilot en Costa Rica</b> (vacío documentado): esos campos quedan «por verificar» hasta que usted anote el dato y su fuente. Material de formación; no es criterio legal vinculante ni una recomendación de compra.')
FOOT6='Curso 9 · Agentes de IA y automatización segura de trámites (ARISOL) · Sesión 3 · Ecosistema Copilot. Fuentes: láminas 12-19 y 48 del deck, que resumen el sitio de Microsoft (consulta 10 dic 2026). Precio y disponibilidad en Costa Rica: por verificar. Material de formación.'
def shell(title,sub,body,nav,datajs,appjs,app='',extra_about='',idx=False):
    av=AVISO6 if app=='comparador-licencias' else AVISO
    ft=FOOT6 if app=='comparador-licencias' else 'Curso 9 · Agentes de IA y automatización segura de trámites (ARISOL) · Sesión 3 · Ecosistema Copilot. Fuentes: sitio de Microsoft (lecturas resumidas del '+FECHA+') y archivos del Project citados en cada dato. Datos de prueba; material de formación.'
    return f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Copilot (curso 9)</title><meta name="color-scheme" content="light dark">
<script>(function(){{try{{var t=localStorage.getItem('c9-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t)}}catch(e){{}}}})()</script>
<style>{CSS}</style></head><body data-app="{app}">
<header class="top"><h1>{title}</h1><p>{sub}</p><nav aria-label="Navegación">{nav}</nav></header>
<div class="wrap"><div class="sim">{av}</div>{extra_about}{body}</div>
<footer class="foot">{ft}</footer>
<button id="th-btn" type="button" aria-label="Cambiar tema"></button>
<script>{JS}</script><script>{datajs}</script><script>{appjs}</script></body></html>'''
def navhtml(cur,pre):
    h=f'<a href="{pre}index.html"'+(' aria-current="page"' if cur=='index' else '')+'>← Índice Copilot</a>'
    for a in APPS:
        h+=f'<a href="{pre}apps/{a["f"]}.html"'+(' aria-current="page"' if cur==a['f'] else '')+f'>{a["n"]} · {a["t"]}</a>'
    return h
for a in APPS:
    data={k:json.load(open(f'{B}/datos/{k}.json',encoding='utf-8')) for k in a['datos']}
    if a['f']=='comparador-licencias': data=data['licencias']
    if a['f']=='diff-arnes': data=data['diff']
    if a['f']=='habilitaciones-agente': data=data['habilitaciones']
    if a['f']=='semaforo-blueprint': data={'casos':data['casos'],'usos':data['usos_legal'],'blueprint':data['blueprint'],'controles':data['controles']}
    about=(f'<details class="about"><summary>Para qué sirve y qué ventajas da</summary><div class="in"><p>{a["lead"]}</p><b>Cómo se usa</b><ul>'+''.join(f'<li>{x}</li>' for x in a['uso'])+'</ul><b>Ventajas</b><ul>'+''.join(f'<li>{x}</li>' for x in a['ventajas'])+'</ul><b>Límites</b><ul>'+''.join(f'<li>{x}</li>' for x in a['limites'])+f'</ul><p class="src">Se practica en: {a["deck"]} del deck de la sesión 3. Datos generados desde archivos del Project (carpeta fuentes/datos), con origen por registro.</p></div></details>')
    body=rd(f'src/{ SRCN[a["f"]] }.body.html')
    js=rd(f'src/{ SRCN[a["f"]] }.js')
    html=shell(a['t'],a['s'],body,navhtml(a['f'],'../'),'var DATA='+json.dumps(data,ensure_ascii=False).replace('</','<\\/')+';',js,a['f'],about)
    open(f'{OUT}/apps/{a["f"]}.html','w',encoding='utf-8').write(html)
cards=''.join(f'<div class="card"><h2>{a["n"]} · {a["t"]}</h2><p class="sub">{a["s"]}</p><p>{a["lead"]}</p><p class="src">Deck sesión 3: {a["deck"]}</p><p><a href="apps/{a["f"]}.html"><button class="pri" type="button">Abrir app</button></a></p></div>' for a in APPS)
ib=f'''<div class="callout neu"><b>Ruta en sala (deck v3):</b> 1 Mapa (fichas de las láminas 10 y 21) → 2 Borrador y 3 Agente con aprobación (plan B de la demo, lámina 20) → 4 Semáforo (ficha 33) → 8 Habilitaciones (ficha 36) → 4 Blueprint (ficha 36) → 5 Banco de pruebas (ficha 38) → 4 Ronda de auditoría (ficha 42) → 7 Diff de arnés (lámina 41, opcional). El 6 Comparador de licencias queda como tarea posterior (anexo, lámina 48). Las apps 4, 5 y 8 arrancan en modo ejercicio: la propuesta del curso se ve después de responder.</div>
<div class="grid g3">{cards}</div>
<div class="card" style="margin-top:14px"><h2>Cómo usarlas</h2><ul><li>Descomprima toda la carpeta y abra <code>index.html</code>; funcionan sin conexión y sin instalar nada.</li><li>Todas tienen modo claro/oscuro (botón sol/luna abajo a la derecha; parte del modo del sistema).</li><li>«Descargar» guarda un JSON en el navegador; ningún dato sale del equipo.</li><li>Sin panel «Preguntar a Claude»: estas apps son archivos locales, no artefactos de Claude.</li></ul>
<h3>Vacíos que las apps no cierran</h3><p>Disponibilidad y licencia de Copilot en Costa Rica, precios y moneda, residencia de datos, contrato de encargado, retención de registros, aprobación por acción en agentes autónomos. Ver «Vacíos por verificar» en la app 1.</p></div>'''
open(f'{OUT}/index.html','w',encoding='utf-8').write(shell('Apps demo de Microsoft Copilot','Ocho apps para practicar el criterio: capas, borradores, agentes, semáforo, pruebas, licencias, diff de arnés y habilitaciones (las 4, 5 y 8 en modo ejercicio)',ib,navhtml('index',''),'var DATA={};','',app='index'))
open(f'{OUT}/LEEME.txt','w',encoding='utf-8').write('''Curso 9 · Apps demo de Microsoft Copilot (ARISOL) · 10 dic 2026

CÓMO USAR: descomprima/copie toda la carpeta y abra index.html. Sin conexión, sin instalación.
index.html                       Índice
apps/mapa-ecosistema.html        1 Mapa del ecosistema Copilot (capas, tipos de agentes, vacíos)
apps/borrador-revision.html      2 Borrador con revisión humana (Word/Outlook/Investigador, simulado)
apps/agente-aprobacion.html      3 Agente con compuerta de aprobación (seguimiento de plazos R6)
apps/semaforo-blueprint.html     4 Semáforo de casos y blueprint del agente
apps/banco-pruebas.html          5 Banco de pruebas de aceptación (agente simulado R1/S4)
apps/comparador-licencias.html   6 Comparador de licencias (capacidades y requisitos; precio y Costa Rica por verificar)
apps/diff-arnes.html             7 Diff de arnés (base vs candidatos, veredictos, aprobación humana; corridas ficticias)
apps/habilitaciones-agente.html  8 Habilitaciones del agente (qué habilitar, condicionar o apagar según el caso de ESPH, BCCR o del sitio)
fuentes/                         Código de construcción y datos (JSON) con origen por registro

NOTAS
- Apps 1 a 5, 7 y 8: simulaciones con reglas fijas; la 6 compara datos del deck. Ninguna usa Copilot ni modelos de lenguaje. La 7 se basa en ideas de google-research/harness2 (Apache 2.0), que no es una función de Microsoft.
- Datos «de prueba del curso» o «caso sintético del curso»; sin personas reales (la app 6 usa datos del deck, rotulados; la app 7 usa corridas ficticias; la app 8 usa los casos del inventario y los usos del sitio).
- No afirman disponibilidad, licencias ni precios de Copilot en Costa Rica (vacío documentado).
- Versión para el deck v3 (11 dic 2026): las apps 4, 5 y 8 arrancan en modo ejercicio (sin respuestas precargadas; la propuesta del curso aparece después de responder o predecir); la app 4 suma la pestaña «Ronda de auditoría»; las referencias «lámina N» usan la numeración del deck v3.
- Modo claro/oscuro en todas. Material de formación; no es criterio legal vinculante.
- Regenerar: python3 fuentes/build.py <carpeta_salida> (requiere datos/ ya generados).
''')
print('ok')
