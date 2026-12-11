import json
D='./datos/'
INV='knowledge/claude/Curso9-Inventario-de-casos.md · fila '
RULE='caso sintético del curso (material ficticio, sin datos de personas reales)'
esc=[
 dict(id='S1',caso='S1',titulo='Correo ciudadano sobre un reclamo de facturación',herramienta='Outlook con Copilot (simulado)',
  tarea='Redactar una respuesta de estado; firma humana.',
  prompt='Redacta una respuesta de estado para el correo F1 usando solo el registro F2 y las reglas de la plantilla F3. No prometas plazos ni montos.',
  fuentes=[dict(id='F1',tit='Correo recibido',texto='«Asunto: Reclamo de factura. Buenos días, el mes pasado me cobraron un monto que no reconozco. Presenté el reclamo el 3 de noviembre. ¿Cuál es el estado?» (persona usuaria ficticia)'),
   dict(id='F2',tit='Registro interno',texto='Reclamo N.º SIN-0001, recibido el 3 de noviembre. Estado: en revisión por el área de facturación. Sin resolución a la fecha.'),
   dict(id='F3',tit='Plantilla de respuestas de estado',texto='Informar el estado actual; indicar que la resolución se comunicará por el medio señalado; no prometer plazos ni montos; firma de la persona funcionaria.')],
  borrador=[dict(t='Estimada persona usuaria:',src=['F1'],kind='ok'),
   dict(t='Hemos recibido su reclamo N.º SIN-0001, presentado el 3 de noviembre.',src=['F2'],kind='ok'),
   dict(t='Actualmente se encuentra en revisión por el área de facturación.',src=['F2'],kind='ok'),
   dict(t='Su reclamo será resuelto en 3 días hábiles y se le devolverá el monto cobrado.',src=[],kind='unsupported',why='Promete plazo y monto; la plantilla F3 lo prohíbe y F2 no lo respalda.'),
   dict(t='Le comunicaremos la resolución por el medio que usted indicó.',src=['F3'],kind='ok'),
   dict(t='Atentamente, [firma de la persona funcionaria]',src=['F3'],kind='ok')],
  finalidad='Borrador de respuesta de estado a un reclamo (caso sintético).'),
 dict(id='S2',caso='S2',titulo='Oficio de prevención por información faltante',herramienta='Word con Copilot (simulado)',
  tarea='Redactar el oficio de prevención; firma humana.',
  prompt='Redacta un oficio de prevención con los requisitos que faltan según F1 y la lista F2, siguiendo la plantilla F3.',
  fuentes=[dict(id='F1',tit='Solicitud presentada',texto='Entidad Ejemplo S.A. (entidad inventada), solicitud presentada el 10 de noviembre. Adjunta: formulario firmado y estados financieros del último periodo.'),
   dict(id='F2',tit='Lista de requisitos del trámite sintético',texto='A. Formulario firmado. B. Estados financieros del último periodo. C. Certificación de personería jurídica vigente. D. Declaración de beneficiarios. (Lista inventada para el curso; no son los requisitos de ninguna institución real.)'),
   dict(id='F3',tit='Plantilla de oficio de prevención',texto='Señalar los requisitos faltantes; indicar el plazo que fije el procedimiento aplicable (a confirmar por el área jurídica); firma de la persona funcionaria competente.')],
  borrador=[dict(t='Se previene a Entidad Ejemplo S.A. que su solicitud, presentada el 10 de noviembre, no cumple todos los requisitos.',src=['F1','F2'],kind='ok'),
   dict(t='Falta: certificación de personería jurídica vigente.',src=['F2'],kind='ok'),
   dict(t='Falta: declaración de beneficiarios.',src=['F2'],kind='ok'),
   dict(t='Falta: certificación de cumplimiento tributario.',src=[],kind='unsupported',why='Ese requisito no está en la lista F2.'),
   dict(t='Se le otorga un plazo de 10 días hábiles para subsanar.',src=['F3'],kind='fixable',fix='Plazo para subsanar: [a confirmar por el área jurídica según el procedimiento aplicable].',why='F3 no fija 10 días; el plazo debe confirmarlo el área jurídica.'),
   dict(t='Firma: [persona funcionaria competente]',src=['F3'],kind='ok')],
  finalidad='Borrador de oficio de prevención (caso sintético).'),
 dict(id='S3',caso='S3',titulo='Expediente para resumir y ordenar cronológicamente',herramienta='Investigador / Copilot Chat (simulado)',
  tarea='Resumir y ordenar cronológicamente; verificar contra el original.',
  prompt='Resume en orden cronológico el expediente F1 a F6, indicando la fecha de cada actuación. Usa solo lo que consta en los folios.',
  fuentes=[dict(id='F1',tit='Folio 1',texto='3 de marzo: ingresa la solicitud (oficio N.º 001).'),
   dict(id='F2',tit='Folio 2',texto='12 de marzo: la oficina remite el expediente al área legal.'),
   dict(id='F3',tit='Folio 3',texto='21 de marzo: el área legal solicita información adicional a la entidad.'),
   dict(id='F4',tit='Folio 4',texto='2 de abril: la entidad responde y adjunta documentos.'),
   dict(id='F5',tit='Folio 5',texto='15 de abril: el área legal elabora el borrador de criterio.'),
   dict(id='F6',tit='Folio 6',texto='20 de abril: la jefatura revisa el borrador y pide ajustes.')],
  borrador=[dict(t='3 de marzo: ingresa la solicitud (oficio N.º 001).',src=['F1'],kind='ok'),
   dict(t='12 de marzo: la oficina remite el expediente al área legal.',src=['F2'],kind='ok'),
   dict(t='12 de marzo: el área legal solicita información adicional a la entidad.',src=['F3'],kind='fixable',fix='21 de marzo: el área legal solicita información adicional a la entidad.',why='El folio F3 dice 21 de marzo, no 12.'),
   dict(t='2 de abril: la entidad responde y adjunta documentos.',src=['F4'],kind='ok'),
   dict(t='15 de abril: el área legal elabora el borrador de criterio.',src=['F5'],kind='ok'),
   dict(t='20 de abril: la jefatura revisa el borrador y pide ajustes.',src=['F6'],kind='ok'),
   dict(t='25 de abril: se emite el criterio final.',src=[],kind='unsupported',why='Ningún folio registra un criterio final.')],
  finalidad='Resumen cronológico de un expediente (caso sintético; el real tendría 40 páginas).')]
for e in esc:
    e['rotulo']=RULE
    e['origen']=[INV+e['id'],'sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL.pptx · lámina 32']
json.dump(esc,open(D+'borradores.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
json.dump(dict(caso='R6 · BCCR · Dictamen sobre endeudamiento del sector público: seguimiento de plazos (solicitud SIN-0001: dato de prueba del curso)',
 origen=[INV+'R6','sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL.pptx · láminas 31, 34 y 35','knowledge/claude/Curso9-Vacios-documentales-27nov2026.md (plazo de 30 días hábiles: página del trámite BCCR, 27 nov 2026)']),open(D+'agente.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
