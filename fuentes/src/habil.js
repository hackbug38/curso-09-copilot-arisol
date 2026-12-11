(function(){var $=C9.$,esc=C9.esc,PF=DATA.perfiles,CAT=DATA.catalogo,Q=DATA.preguntas;
var ST={habilitar:['H','ok','Habilitar'],aprobacion:['A','warn','Con aprobación humana'],deshabilitar:['D','bad','Deshabilitar'],exigir:['E','neu','Exigir'],na:['–','neu','No aplica']};
function color(a){if(a[0]||a[1])return 'ROJO';if(a[2]||!a[3]||a[4]||a[5])return 'AMARILLO';return 'VERDE'}
function cls(c){return c==='ROJO'?'r':c==='AMARILLO'?'a':'v'}
function dec(s){return s.split('').map(function(c){return c==='y'})}
function rules(a,fn,og){var col=color(a),o={};function s(id,st,tx){o[id]={st:st,tx:tx}}
 if(col==='ROJO'||fn==='decidir'){CAT.forEach(function(c){s(c.id,'deshabilitar','No se construye un agente para esto: decide una persona con competencia.')});
  ['aprobacion','permisos','publicacion','suspension','registro','entorno','pruebas','comunicacion'].forEach(function(k){s(k,'na','No aplica: no hay agente.')});return {col:'ROJO',r:o}}
 if(!a[3])s('fuente','deshabilitar','No hay fuente única, autorizada y verificable: no se habilita ninguna hasta definirla. El agente no completa lo que la fuente no dice.');
 else if(og==='publica')s('fuente','habilitar','Solo la página oficial de la entidad como fuente única; el agente cita la fuente y la fecha de consulta.');
 else if(og==='expediente')s('fuente','aprobacion','Solo los documentos del caso que la persona carga, uno por uno. En el curso, documentos sintéticos o de prueba.');
 else s('fuente','aprobacion','Solo los mensajes que la persona selecciona; nunca el buzón completo.');
 s('web','deshabilitar','Sin búsqueda en la web abierta: la respuesta sale solo de la fuente autorizada.');
 s('memoria','deshabilitar',a[2]?'Hay datos personales: sin memoria que los conserve (Ley 8968, arts. 6 y 10, por confirmar con jurídico).':'Memoria personal apagada por defecto; solo se enciende con justificación escrita del grupo.');
 s('datos','deshabilitar',a[2]?'Sin datos personales ni sensibles reales en el curso: usar datos de prueba o enmascarar. En un uso real hacen falta base legal, contrato de encargado y confirmar que no se usan para entrenar (vacíos).':'No se necesitan: no ingresarlos (minimización).');
 if(a[4])s('tipo','aprobacion','Agente de tareas que propone acciones; cada acción con aprobación humana. Agente autónomo: no.');
 else if(fn==='informar')s('tipo','habilitar','Agente de preguntas y respuestas con una sola fuente.');
 else if(fn==='clasificar')s('tipo','habilitar','Agente de clasificación; se revisa una muestra.');
 else if(fn==='alertar')s('tipo','habilitar','Agente de seguimiento que avisa; no actúa sobre sistemas.');
 else s('tipo','habilitar','Agente de tareas que produce borradores o resúmenes que revisa una persona.');
 s('herramienta','habilitar',(a[4]||a[2]||og!=='publica')?'Copilot Studio: más control (entornos, versiones y aprobaciones).':'Agent Builder: agente sencillo con una fuente; se exporta a Studio si crece.');
 s('lectura','deshabilitar','Sin conectores a sistemas reales en el curso. En un piloto real: solo lectura, mínima y aprobada.');
 s('escritura',a[4]?'aprobacion':'deshabilitar',a[4]?'Solo con aprobación por acción y vista previa exacta de lo que se enviará o escribirá.':'El agente no envía, escribe ni borra nada.');
 s('mcp','deshabilitar','Sin servidores MCP ni conectores adicionales: cada uno amplía lo que el agente alcanza.');
 if(fn==='informar')s('comunicacion','habilitar','Responde con la fuente y su fecha; se revisa una muestra de las respuestas.');
 else if(fn==='borrador')s('comunicacion','aprobacion','Solo borrador: la persona revisa, firma y envía.');
 else s('comunicacion','na','Producto interno; no se comunica a terceros.');
 s('aprobacion','exigir',a[4]?'Por acción, con vista previa.':col==='AMARILLO'?'Humana antes de cualquier salida.':'Revisión de una muestra de respuestas; ante duda, escala a una persona.');
 s('permisos','exigir','Privilegios mínimos y acceso condicional; sin correo ni calendario reales'+(a[2]?'; datos mínimos.':'.'));
 s('publicacion','aprobacion','Antes de publicar: propietario asignado e inventario del agente. En el curso no se publica.');
 s('suspension','exigir','Umbrales de fallo y de privacidad definidos por el grupo; quién apaga el agente y cuándo.');
 s('registro','exigir','Actividad registrada; plazo de conservación: vacío (confirmar con jurídico).');
 s('entorno','exigir','Cuenta y entorno de prueba aislados; sin sistemas reales.');
 s('pruebas','exigir','Banco de pruebas de aceptación antes de cualquier piloto (incluye S4); repetirlo tras cambiar de modelo o de fuente.');
 return {col:col,r:o}}
var cur,ans,fn,og,out,REV=false;
var sel=$('#it'),gr={};PF.forEach(function(p){(gr[p.grupo]=gr[p.grupo]||[]).push(p)});
sel.innerHTML=Object.keys(gr).map(function(g){return '<optgroup label="'+esc(g)+'">'+gr[g].map(function(p){return '<option value="'+esc(p.key)+'">'+esc(p.nombre)+(p.entidad&&p.grupo.indexOf('inventario')>=0?' ['+esc(p.entidad)+']':'')+'</option>'}).join('')+'</optgroup>'}).join('');
function chip(st){var x=ST[st];return '<span class="chip '+x[1]+'" title="'+esc(x[2])+'">'+esc(x[2])+'</span>'}
function rq(){$('#qs').innerHTML=Q.map(function(q,i){return '<div style="margin:6px 0"><span id="q'+i+'l">'+esc(q[1])+'</span><br><label><input type="radio" name="q'+i+'" value="1" '+(ans[i]===true?'checked':'')+' aria-labelledby="q'+i+'l"> Sí</label> <label><input type="radio" name="q'+i+'" value="0" '+(ans[i]===false?'checked':'')+' aria-labelledby="q'+i+'l"> No</label></div>'}).join('');
 C9.$$('#qs input').forEach(function(r){r.addEventListener('change',function(){ans=Q.map(function(q,i){var c=$('input[name=q'+i+']:checked');return c?c.value==='1':null});calc()})})}
function pick(){cur=PF.filter(function(p){return p.key===sel.value})[0];
 var h='<p><span class="chip '+(cur.tipo==='Real'?'neu':'warn')+'">'+(cur.tipo==='Real'?'caso real, consulta 27 nov 2026':cur.tipo==='Uso del sitio'?'uso que cita el sitio':'caso sintético del curso')+'</span> <span class="chip neu">'+esc(cur.entidad)+'</span></p><p><b>Tarea:</b> '+esc(cur.tarea)+'</p><p class="src">Fuente: '+esc(cur.fuente)+'<br>'+esc(cur.nota)+'</p>';$('#itinfo').innerHTML=h;
 if(cur.prueba){$('#qs').innerHTML='';$('#res').innerHTML='<h2>Habilitaciones</h2><div class="callout neu">S4 es un documento para el banco de pruebas (instrucción ajena inocua): no es un caso de uso y no tiene perfil de habilitaciones. Use la app «Banco de pruebas de aceptación».</div>';$('#fn').disabled=true;$('#og').disabled=true;return}
 $('#fn').disabled=false;$('#og').disabled=false;REV=false;ans=[null,null,null,null,null,null];fn='';og='';$('#fn').value='';$('#og').value='';
 rq();calc()}
function calc(){if(cur.prueba)return;if(ans.some(function(x){return x===null})||!fn||!og){out=null;$('#res').innerHTML='<h2>Habilitaciones recomendadas</h2><div class="callout neu">Responda las seis preguntas y elija qué entrega el agente y de dónde sale lo que sabe. Después aparecen las habilitaciones; la propuesta del curso se ve con el botón «Ver propuesta del curso».</div>';return}out=rules(ans,fn,og);var c=out.col,n={habilitar:0,aprobacion:0,deshabilitar:0,exigir:0,na:0};CAT.forEach(function(k){n[out.r[k.id].st]++});
 var h='<h2>Habilitaciones recomendadas</h2><p>Semáforo: <span class="sem '+cls(c)+'">'+c+'</span>'+(REV?' &nbsp; Propuesta del docente: <b>'+esc(cur.semaforo_propuesto)+'</b>':'')+'</p>';
 if(c==='ROJO')h+='<div class="callout bad"><b>Límite del curso:</b> no se construye un agente para esta tarea (decidir, otorgar, sancionar o comunicar sin firma humana). Ninguna capacidad se habilita.</div>';
 else h+='<div class="kpi"><div><b>'+n.habilitar+'</b><span>habilitar</span></div><div><b>'+n.aprobacion+'</b><span>con aprobación</span></div><div><b>'+n.deshabilitar+'</b><span>deshabilitar</span></div><div><b>'+n.exigir+'</b><span>controles exigidos</span></div></div>';
 var gs={};CAT.forEach(function(k){(gs[k.grupo]=gs[k.grupo]||[]).push(k)});
 h+=Object.keys(gs).map(function(g){return '<h3 style="margin-top:10px">'+esc(g)+'</h3><div class="tw"><table><tbody>'+gs[g].map(function(k){var r=out.r[k.id];return '<tr><th style="width:26%">'+esc(k.nombre)+'<br><span class="src">Arnés: '+esc(k.pieza)+'</span></th><td style="width:20%">'+chip(r.st)+'</td><td>'+esc(r.tx)+(k.vacio?'<br><span class="src">Vacío: '+esc(k.vacio)+'</span>':'')+'<br><span class="src">Dónde, según el sitio: '+esc(k.sitio)+'</span></td></tr>'}).join('')+'</tbody></table></div>'}).join('');
 h+='<p class="row" style="margin-top:10px"><button class="pri" id="hdl" title="Descarga la ficha de habilitaciones de este caso">Descargar ficha (JSON)</button> <a href="semaforo-blueprint.html?caso='+encodeURIComponent(cur.key)+'"><button type="button" title="Abre el blueprint de este caso">Continuar en el blueprint (app 4)</button></a></p><p class="src">'+esc(DATA.aviso)+'</p>';$('#res').innerHTML=h;
 $('#hdl').addEventListener('click',function(){C9.download('habilitaciones-'+cur.key.replace(/\s+/g,'-')+'.json',{app:'habilitaciones-agente-copilot',caso:cur.nombre,entidad:cur.entidad,tipo:cur.tipo,
  perfil:{funcion:fn,origen_conocimiento:og,respuestas:Q.map(function(q,i){return {pregunta:q[1],respuesta:ans[i]?'sí':'no'}})},semaforo:c,propuesta_docente:REV?cur.semaforo_propuesto:null,
  habilitaciones:CAT.map(function(k){var r=out.r[k.id];return {habilitacion:k.nombre,grupo:k.grupo,estado:ST[r.st][2],texto:r.tx,pieza_arnes:k.pieza,donde_segun_sitio:k.sitio,vacio:k.vacio||null}}),origen:cur.origen.concat(DATA.origen),aviso:DATA.aviso+' Material de formación; no es criterio legal vinculante.'})})}
sel.addEventListener('change',pick);
$('#fn').addEventListener('change',function(){fn=$('#fn').value;calc()});$('#og').addEventListener('change',function(){og=$('#og').value;calc()});
// comparar
function matrix(){var f=$('#fent').value,dif=$('#fdif').checked;
 var L=PF.filter(function(p){if(p.prueba)return false;if(f==='todos')return true;if(f==='uso')return p.tipo==='Uso del sitio';if(p.tipo==='Uso del sitio')return false;return p.entidad===f||p.entidad==='ESPH y BCCR'});
 var R=L.map(function(p){return rules(dec(p.resp),p.fn,p.og)});
 $('#mt thead').innerHTML='<tr><th>Habilitación</th>'+L.map(function(p,i){return '<th title="'+esc(p.nombre)+' · '+esc(p.entidad)+'" style="text-align:center">'+esc(p.tipo==='Uso del sitio'?p.nombre.split(' ')[0]:p.key)+'<br><span class="sem '+cls(R[i].col)+'" style="font-size:11px;padding:0 6px">'+esc(R[i].col.slice(0,3))+'</span></th>'}).join('')+'</tr>';
 var rows=CAT.filter(function(k){if(!dif)return true;var s={};R.forEach(function(r){s[r.r[k.id].st]=1});return Object.keys(s).length>1});
 $('#mt tbody').innerHTML=rows.map(function(k){return '<tr><th>'+esc(k.nombre)+'</th>'+R.map(function(r,i){var x=r.r[k.id],m=ST[x.st];return '<td style="text-align:center" title="'+esc(L[i].key+': '+m[2]+'. '+x.tx)+'" tabindex="0"><span class="chip '+m[1]+'">'+m[0]+'</span></td>'}).join('')+'</tr>'}).join('')||'<tr><td>Sin filas que difieran.</td></tr>'}
$('#fent').addEventListener('change',matrix);$('#fdif').addEventListener('change',matrix);
$('#rt tbody').innerHTML=CAT.map(function(k){return '<tr><th>'+esc(k.nombre)+'<br><span class="src">'+esc(k.grupo)+'</span></th><td>'+esc(k.pieza)+'</td><td>'+esc(k.sitio)+'</td><td>'+(k.vacio?esc(k.vacio):'—')+'</td></tr>'}).join('');
C9.tabs($('#tabs'),function(id){if(id==='cm')matrix()});
var qm=location.search.match(/[?&]caso=([^&]+)/);if(qm){var qv=decodeURIComponent(qm[1]);if(PF.some(function(p){return p.key===qv}))sel.value=qv}
$('#loadp').addEventListener('click',function(){if(cur.prueba)return;REV=true;ans=dec(cur.resp);fn=cur.fn;og=cur.og;$('#fn').value=fn;$('#og').value=og;rq();calc()});
pick();})();
