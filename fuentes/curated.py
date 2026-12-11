# Datos curados desde láminas del deck (con origen por registro). Las capas son un esquema del docente (derivado).
import json
D='./datos/'
O='sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL.pptx · lámina '
def save(n,o): json.dump(o,open(D+n+'.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
capas=[
 dict(n=5,nombre='Gobierno y seguridad',resumen='Piezas para observar, proteger y gobernar agentes.',
  componentes=['Agent 365','Microsoft Entra','Defender','Purview','Intune'],
  sitio=['Agent 365: inventario único de agentes; propiedad, permisos y actividad; alertas de agentes sin propietario o de riesgo.','Gobernanza: acceso a herramientas y servidores MCP, plantillas de políticas, aprobación antes de publicar y bloqueo de agentes inactivos.','Seguridad: puntuación de riesgo dinámica, privilegios mínimos y detección de actividad sospechosa.','En Microsoft 365 Copilot (declaración del fabricante): datos cifrados, aislados entre inquilinos y no usados para entrenar modelos base.'],
  arnes=['Permisos y aprobaciones','Registro de actividad'],
  vacios=['Retención de registros','Aprobación por acción','Riesgos agénticos'],
  origen=[O+'19',O+'22',O+'10']),
 dict(n=4,nombre='Agentes',resumen='Agentes listos para usar y dos formas de crear los propios.',
  componentes=['Agentes listos para usar','Agent Builder','Copilot Studio','Dynamics 365'],
  sitio=['Listos para usar: 7 de productividad (Investigador, Analista, Agente de Personas, App Builder, Agente de flujos de trabajo, Información sobre personal, Aprendizaje) y 6 de agilidad operativa en Dynamics 365.','Agent Builder: agentes rápidos y sencillos; se inicia con «Nuevo agente»; se pueden exportar a Copilot Studio.','Copilot Studio: soluciones con mayor control; lenguaje natural o pro-code; más de 1 500 conectores y servidores MCP; evaluaciones automatizadas; entornos, versiones y aprobaciones (ALM).','Cifras del fabricante, no verificadas de forma independiente.','Vacío para el curso: ningún agente del sitio es específico de trámites públicos costarricenses ni de ESPH o BCCR.'],
  arnes=['Bucle y modelo','Herramientas y conectores','Entorno de ejecución'],
  vacios=['Costa Rica','Aprobación por acción'],
  origen=[O+'15',O+'16',O+'17',O+'18']),
 dict(n=3,nombre='Interfaz de trabajo',resumen='Donde la persona usa Copilot a diario.',
  componentes=['Copilot Chat','Word','Excel','PowerPoint','Outlook','Teams','OneDrive','SharePoint','Copilot Pages'],
  sitio=['Copilot Chat: punto de entrada con protección de datos empresarial; solo accede al contenido quien tiene permisos.','Word: redactar y revisar. Outlook: resumir hilos y redactar con el tono elegido. Teams: resumen de reuniones, notas y elementos de acción. OneDrive: comparar archivos sin abrirlos.','Copilot Pages: respuestas de IA como contenido editable y compartible.','Lectura docente (derivado): para trámites, lo relevante es resumir, comparar y redactar borradores; no sustituyen la revisión humana ni la verificación contra la fuente original.'],
  arnes=['Permisos y aprobaciones'],
  vacios=['Exactitud','Contrato de encargado','Residencia de datos'],
  origen=[O+'12',O+'13']),
 dict(n=2,nombre='Contexto',resumen='De dónde saca información Copilot para responder.',
  componentes=['Work IQ','Microsoft Graph','Correo, chats, reuniones y archivos','La web'],
  sitio=['Work IQ: comprensión semántica de datos y relaciones entre personas, contenidos, proyectos y decisiones; trabaja con los datos sin extraerlos ni duplicarlos.','Cada respuesta respeta permisos, identidad del usuario, sensibilidad y directivas de cumplimiento (declaración del fabricante).','La página no describe requisitos de licencia ni una función de memoria con ese nombre.'],
  arnes=['Contexto y memoria'],
  vacios=['Residencia de datos','Contrato de encargado'],
  origen=[O+'14',O+'10']),
 dict(n=1,nombre='Otros Copilot del sitio',resumen='Productos con el nombre Copilot fuera del trabajo de oficina.',
  componentes=['Security Copilot','Copilot in Azure','GitHub Copilot','Power Apps'],
  sitio=['Nombrados en los menús del sitio como productos relacionados; sin detalle leído en esta sesión.','Solo nombrados, sin descripción leída: Cowork, Autopilot, Copilot Managed Runtime, Programa Frontier.'],
  arnes=[],vacios=[],origen=[O+'11'])]
save('capas',capas)
tipos=[
 dict(nombre='Preguntas y respuestas',desc='Procesan la entrada del usuario y generan una respuesta. Chatbots, asistentes virtuales y sistemas empresariales.',caso='Servicio de atención al cliente (enlaza a Copilot Studio).',curso='Encaja con R1 y R2 (informar con una sola fuente oficial).',origen=[O+'6']),
 dict(nombre='Tareas («cognitivos»)',desc='Aprendizaje automático y lenguaje natural para adaptarse al comportamiento del usuario. La página los titula «de tareas» pero describe agentes cognitivos.',caso='Ejemplos del sitio: Siri y Alexa; recomendaciones personalizadas con datos de clientes.',curso='Encaja con borradores y resúmenes revisados por una persona (S1 a S3).',origen=[O+'6']),
 dict(nombre='Autónomos',desc='Funcionan de forma independiente y pueden colaborar con otros agentes.',caso='Ejemplos del sitio: logística, inventario, ciudades inteligentes.',curso='Mayor riesgo: exigen aprobación por acción, registro y criterios de suspensión (compuertas del curso).',origen=[O+'6',O+'35'])]
save('tipos',tipos)
constr=[
 dict(nombre='Agent Builder',desc='Agentes rápidos y sencillos. Se inicia con «Nuevo agente» en el panel izquierdo de Microsoft Copilot. Se pueden exportar a Copilot Studio.',origen=[O+'16']),
 dict(nombre='Copilot Studio',desc='Soluciones robustas con mayor control: lenguaje natural o pro-code (Microsoft 365 Agent SDK); fundamentar en datos, integrar acciones, flujos para temas críticos, probar y mejorar.',origen=[O+'16',O+'17'])]
save('constructores',constr)
