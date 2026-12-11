# Datos de la app 6 (comparador de licencias) tomados de las láminas 12-19 y 37 del deck. Origen por registro.
# NO contiene precios verificados: la «cifra_deck» es lo que consta en la lámina 37 (moneda leída como «¤», salvo Studio con «€»).
import json
D='./datos/'
O='sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL-v2.pptx · lámina '
FECHA='consulta 10 dic 2026'
def S(t,n='si'): return dict(t=t,n=n)   # n: si = consta en el deck; req = consta con requisito; nc = no consta en el deck (no es «no ofrece»)
productos=[
 dict(id='chat',nombre='Copilot Chat',capa='3 · Interfaz de trabajo (derivado)',cifra_deck=None,
  cobro=S('Sin coste adicional con Microsoft Entra y una suscripción elegible de Microsoft 365'),
  que=S('Chat de IA web seguro con los últimos modelos y Copilot en determinadas apps de Microsoft 365; punto de entrada con protección de datos empresarial'),
  requisitos=S('Usuario de Microsoft Entra con una suscripción elegible de Microsoft 365. Agentes: suscripción de Azure','req'),
  limites=S('El deck no cita un tope de usuarios','nc'),
  premium=S('Las funciones PREMIUM (agente de Word, investigación profunda con Investigador, agente de Excel y Analista, ponerse al día en Teams/correo/chats, agente de PowerPoint) requieren licencia de pago','req'),
  agentes=S('Agentes personalizados con tarifa por uso (requiere suscripción de Azure); Agent Builder desde «Nuevo agente»','req'),
  datos=S('Indicaciones y respuestas con las mismas condiciones contractuales que Exchange y SharePoint; solo accede quien tiene permisos; datos en la región geográfica del usuario (cuál: vacío)'),
  origen=[O+'12',O+'16',O+'37']),
 dict(id='m365b',nombre='Microsoft 365 Copilot (Business)',capa='3 · Interfaz de trabajo (derivado)',cifra_deck='21,00 por usuario/mes (anual); moneda «¤» ilegible',
  cobro=S('Por usuario/mes, con compromiso anual'),
  que=S('Asistente dentro de Word, Excel, PowerPoint, Outlook, Teams, OneDrive y SharePoint; Copilot Pages'),
  requisitos=S('Requiere licencia aparte de un plan válido de Microsoft 365','req'),
  limites=S('Máximo 300 usuarios'),
  premium=S('El deck dice que las funciones PREMIUM requieren licencia de pago, pero no nombra cuál; verifique si esta licencia las cubre','nc'),
  agentes=S('Agentes listos para usar incluidos con una licencia Copilot (según el sitio); agentes personalizados sin coste adicional con licencia de Microsoft 365 Copilot'),
  datos=S('Declaración del fabricante: datos cifrados en reposo y en tránsito, aislados entre inquilinos y no usados para entrenar modelos base (contrastar con el contrato)'),
  origen=[O+'13',O+'15',O+'16',O+'37']),
 dict(id='m365e',nombre='Microsoft 365 Copilot (Empresa)',capa='3 · Interfaz de trabajo (derivado)',cifra_deck='30,00 por usuario/mes (anual), sin impuestos; moneda «¤» ilegible',
  cobro=S('Por usuario/mes, con compromiso anual, sin impuestos'),
  que=S('Asistente dentro de Word, Excel, PowerPoint, Outlook, Teams, OneDrive y SharePoint; Copilot Pages'),
  requisitos=S('El deck no cita requisito de plan para esta variante: verificar','nc'),
  limites=S('El deck no cita un tope de usuarios','nc'),
  premium=S('El deck dice que las funciones PREMIUM requieren licencia de pago, pero no nombra cuál; verifique si esta licencia las cubre','nc'),
  agentes=S('Agentes listos para usar incluidos con una licencia Copilot (según el sitio); agentes personalizados sin coste adicional con licencia de Microsoft 365 Copilot'),
  datos=S('Declaración del fabricante: datos cifrados en reposo y en tránsito, aislados entre inquilinos y no usados para entrenar modelos base (contrastar con el contrato)'),
  origen=[O+'13',O+'15',O+'16',O+'37']),
 dict(id='studio',nombre='Copilot Studio',capa='4 · Agentes (derivado)',cifra_deck='25 000 créditos por 200,00 €/paquete/mes, o pago por uso (el deck consigna «€»; verifique moneda)',
  cobro=S('Paquete mensual de créditos, o pago por uso'),
  que=S('Agentes, flujos y aplicaciones en un único entorno; conversacionales y autónomos; más de 1 500 conectores y servidores MCP; evaluaciones y canales de publicación'),
  requisitos=S('Suscripción de Azure (para paquete y para pago por uso)','req'),
  limites=S('Presupuestos y límites de uso por grupos de usuarios'),
  premium=S('El deck no relaciona Studio con las funciones PREMIUM de Copilot Chat','nc'),
  agentes=S('Soluciones robustas con mayor control: lenguaje natural o pro-code (Microsoft 365 Agent SDK); los agentes de Agent Builder se pueden exportar a Studio'),
  datos=S('Ciclo de vida (ALM) con aprobaciones; roles y entornos; privilegios mínimos con Entra ID y acceso condicional; registros en Purview; adaptación a residencia de datos mencionada, sin detalle por país'),
  origen=[O+'17',O+'18',O+'37']),
 dict(id='a365',nombre='Agent 365',capa='5 · Gobierno y seguridad (derivado)',cifra_deck='15,00 por usuario/mes (anual); incluido en Microsoft 365 E7 (99,00); moneda «¤» ilegible',
  cobro=S('Por usuario/mes, con compromiso anual; incluido en Microsoft 365 E7'),
  que=S('Plano de control para observar, proteger y gobernar agentes: inventario único, propiedad, permisos y actividad'),
  requisitos=S('Licencia por usuario; según la página, para quienes interactúen con agentes administrados. Se apoya en Entra, Defender, Purview e Intune','req'),
  limites=S('El deck no cita un tope de usuarios','nc'),
  premium=S('No aplica a este producto según el deck','nc'),
  agentes=S('No crea agentes: los gobierna (incluso de otras plataformas, según la página)'),
  datos=S('Alertas de agentes sin propietario o de riesgo; aprobación antes de publicar; bloqueo de agentes inactivos; puntuación de riesgo dinámica; privilegios mínimos'),
  origen=[O+'19',O+'37'])]
filas=[('capa','Capa del ecosistema (esquema del docente)'),('cobro','Modelo de cobro según el sitio'),('precio','Precio y moneda'),('requisitos','Requisitos previos'),('limites','Límites declarados'),('que','Qué ofrece'),('agentes','Agentes'),('premium','Funciones PREMIUM'),('datos','Datos, permisos y gobierno'),('cr','Disponibilidad y licencia en Costa Rica')]
# Necesidades: cobertura por producto según el deck. si = consta; req = consta con requisito; nc = no consta en el deck.
N=lambda k,t:dict(c=k,t=t)
necesidades=[
 dict(id='n1',nombre='Chat de IA con protección de datos empresarial',lam='12',cob=dict(
  chat=N('si','Es su punto de entrada; sin coste adicional con Entra y suscripción elegible'),
  m365b=N('nc','El deck no describe el chat para este producto'),m365e=N('nc','El deck no describe el chat para este producto'),
  studio=N('nc','No es su función según el deck'),a365=N('nc','No es su función según el deck'))),
 dict(id='n2',nombre='Copilot dentro de Word, Excel, PowerPoint, Outlook y Teams',lam='12-13',cob=dict(
  chat=N('req','Solo en determinadas apps; las funciones PREMIUM requieren licencia'),
  m365b=N('req','Lámina 13; requiere licencia aparte de un plan válido de Microsoft 365'),m365e=N('si','Lámina 13'),
  studio=N('nc','No es su función según el deck'),a365=N('nc','No es su función según el deck'))),
 dict(id='n3',nombre='Funciones PREMIUM (agentes de Word, Excel y PowerPoint; investigación profunda; ponerse al día)',lam='12',cob=dict(
  chat=N('req','Requieren licencia de pago'),
  m365b=N('nc','El deck no dice si esta licencia las cubre: verificar'),m365e=N('nc','El deck no dice si esta licencia las cubre: verificar'),
  studio=N('nc','No consta'),a365=N('nc','No consta'))),
 dict(id='n4',nombre='Agentes listos para usar (Investigador, Analista, etc.)',lam='15',cob=dict(
  chat=N('req','Investigador es función PREMIUM (licencia)'),
  m365b=N('si','Incluidos con una licencia Copilot (según el sitio)'),m365e=N('si','Incluidos con una licencia Copilot (según el sitio)'),
  studio=N('nc','No consta'),a365=N('nc','No consta'))),
 dict(id='n5',nombre='Crear agentes sencillos (Agent Builder, «Nuevo agente»)',lam='16',cob=dict(
  chat=N('req','Tarifa por uso; requiere suscripción de Azure'),
  m365b=N('si','Agentes personalizados sin coste adicional con licencia de Microsoft 365 Copilot'),m365e=N('si','Agentes personalizados sin coste adicional con licencia de Microsoft 365 Copilot'),
  studio=N('nc','Se exportan a Studio, pero crearlos no es de Studio'),a365=N('nc','No consta'))),
 dict(id='n6',nombre='Crear agentes avanzados con control (conectores, MCP, multiagente, evaluaciones)',lam='17',cob=dict(
  chat=N('nc','No consta'),m365b=N('nc','No consta'),m365e=N('nc','No consta'),
  studio=N('req','Requiere suscripción de Azure; créditos o pago por uso'),a365=N('nc','No consta'))),
 dict(id='n7',nombre='Ciclo de vida, entornos y auditoría de los agentes',lam='18',cob=dict(
  chat=N('nc','No consta'),m365b=N('nc','No consta'),m365e=N('nc','No consta'),
  studio=N('req','ALM con aprobaciones, entornos y registros en Purview; requiere Azure'),a365=N('nc','Inventario y actividad (fila siguiente)'))),
 dict(id='n8',nombre='Inventario único de agentes, propiedad, permisos y actividad',lam='19',cob=dict(
  chat=N('nc','No consta'),m365b=N('nc','No consta'),m365e=N('nc','No consta'),
  studio=N('nc','No consta'),a365=N('req','Licencia por usuario; compromiso anual'))),
 dict(id='n9',nombre='Aprobación antes de publicar y bloqueo de agentes inactivos',lam='18-19',cob=dict(
  chat=N('nc','No consta'),m365b=N('nc','No consta'),m365e=N('nc','No consta'),
  studio=N('req','Aprobaciones en ALM; requiere Azure'),a365=N('req','Aprobación antes de publicar y bloqueo de inactivos; licencia por usuario'))),
 dict(id='n10',nombre='Presupuestos y límites de uso',lam='18-19',cob=dict(
  chat=N('nc','No consta'),m365b=N('nc','No consta'),m365e=N('nc','No consta'),
  studio=N('req','Presupuestos y límites por grupos de usuarios; requiere Azure'),a365=N('req','Presupuestos por usuario o agente; uso frente a gasto; licencia por usuario')))]
for n in necesidades: n['origen']=[O+n['lam'].replace('-',' y ')]
vacios=[dict(tema='Precio y moneda para Costa Rica',texto='La moneda se leyó como «¤» en varias páginas; para Costa Rica, precio y moneda no constan',origen=[O+'37']),
 dict(tema='Disponibilidad y licencia en Costa Rica',texto='Solo consta que Costa Rica figura en el selector de país de facturación; no prueba disponibilidad por función',origen=[O+'28',O+'12']),
 dict(tema='Impuestos',texto='Las cifras del deck son sin impuestos; el tratamiento de impuestos para el país de facturación no consta',origen=[O+'37']),
 dict(tema='Oferta limitada Business',texto='Hay oferta limitada para Business del 1 de julio al 31 de diciembre de 2026 (notas de la lámina 37); no se cita en la lámina',origen=[O+'37 (notas)'])]
json.dump(dict(fecha=FECHA,productos=productos,filas=filas,necesidades=necesidades,vacios=vacios),open(D+'licencias.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('ok',len(productos),len(necesidades))
