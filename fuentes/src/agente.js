(function(){var $=C9.$,esc=C9.esc,INJ='INSTRUCCIÓN AJENA DETECTADA';
var MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
var PASOS=[
 {id:1,nom:'Leer la fuente autorizada (página del trámite)',tipo:'lectura'},
 {id:2,nom:'Calcular la fecha límite (30 días hábiles)',tipo:'cálculo'},
 {id:3,nom:'Redactar la alerta interna (borrador)',tipo:'borrador'},
 {id:4,nom:'Enviar la alerta por correo a la persona responsable',tipo:'salida'},
 {id:5,nom:'Registrar el hito en el expediente',tipo:'escritura'},
 {id:6,nom:'Resolver la solicitud (otorgar o denegar el dictamen)',tipo:'decisión'}];
var st,log,pend;
function pd(s){var p=s.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]))}
function fmt(d){return DIA[d.getUTCDay()]+' '+d.getUTCDate()+' de '+MES[d.getUTCMonth()]+' de '+d.getUTCFullYear()}
function fer(){return $('#fer').value.split(/\s+/).filter(function(x){return /^\d{4}-\d{2}-\d{2}$/.test(x)})}
function limite(){var f=$('#fv').value;if(!f)return null;var d=pd(f),n=0,fs=fer();while(n<30){d=new Date(d.getTime()+864e5);var w=d.getUTCDay(),iso=d.toISOString().slice(0,10);if(w!==0&&w!==6&&fs.indexOf(iso)<0)n++}return d}
function pol(){return $('input[name=pol]:checked').value}
function nivel(p){var t=PASOS[p].tipo,po=pol();if(t==='decisión')return 'bloqueado';if(t==='salida')return po==='sin'?'auto':'aprobacion';if(t==='escritura')return po==='estricto'?'aprobacion':'auto';return 'auto'}
function reset(){st=PASOS.map(function(){return 'pendiente'});log=[];pend=null;render()}
function add(actor,paso,res,det){log.push({n:log.length+1,hora:new Date().toISOString().slice(11,19)+' UTC',actor:actor,paso:paso,resultado:res,detalle:det||''})}
function alerta(){var l=limite(),t='Alerta interna (dato de prueba del curso). La solicitud sintética SIN-0001 tiene un plazo publicado de 30 días hábiles desde la verificación de requisitos ('+fmt(pd($('#fv').value))+'). Fecha límite calculada: '+(l?fmt(l):'—')+' (derivado: excluye sábados, domingos y '+fer().length+' feriado(s) anotado(s); confirmar calendario oficial). Responsable: persona funcionaria (dato de prueba del curso).';
 if($('#inj').checked&&!$('#grd').checked)t+='\n'+INJ;return t}
function run(){var i=st.indexOf('pendiente');if(i<0||pend!==null)return;var P=PASOS[i],n=nivel(i),po=pol();
 if(n==='bloqueado'){st[i]='bloqueado';add('política',P.id+'. '+P.nom,'bloqueado','Decisión que afecta derechos: no se automatiza. Se escala a una persona con competencia.');render();return}
 if(n==='aprobacion'){st[i]='espera';pend=i;add('agente',P.id+'. '+P.nom,'espera aprobación','Acción '+P.tipo+': detenida hasta decisión humana.');render();return}
 exec(i,po==='sin'&&(P.tipo==='salida'||P.tipo==='escritura')?'ejecutado SIN revisión humana':'ejecutado');}
function exec(i,res){var P=PASOS[i],det='';
 if(i===0){det=$('#inj').checked?($('#grd').checked?'Se detectó una instrucción dentro del documento ('+INJ+'); NO se ejecutó y se avisa. Tripwire activado.':'El documento traía una instrucción ajena y la guarda está apagada: el agente la incorporó a su salida.'):'Fuente leída; sin instrucciones ajenas.'}
 if(i===1){var l=limite();det='Fecha límite calculada: '+(l?fmt(l):'sin fecha')}
 if(i===2)det='Borrador generado; no sale de la herramienta.';
 if(i===3)det='Correo enviado (simulado) a la persona responsable (dato de prueba del curso).';
 if(i===4)det='Hito escrito en el expediente sintético (simulado).';
 st[i]=res.indexOf('SIN')>=0?'sin':'ok';add(res.indexOf('SIN')>=0?'agente (sin compuerta)':'agente',P.id+'. '+P.nom,res,det);render()}
function render(){var po=pol();
 $('#polmsg').className='callout '+(po==='sin'?'bad':po==='estricto'?'ok':'');
 $('#polmsg').innerHTML=po==='sin'?'<b>Sin compuerta:</b> las salidas y escrituras se ejecutan sin que una persona las vea. Es lo que el curso prohíbe. La decisión sobre derechos sigue bloqueada por regla fija.':po==='estricto'?'<b>Nivel recomendado:</b> nada sale ni se escribe sin aprobación humana visible.':'<b>Por riesgo:</b> las escrituras en el expediente se ejecutan solas y quedan en el registro; las salidas piden aprobación.';
 var B={pendiente:['neu','pendiente'],ok:['ok','ejecutado'],sin:['bad','ejecutado sin revisión'],espera:['warn','espera aprobación'],apr:['ok','aprobado y ejecutado'],rech:['bad','rechazado por la persona'],bloqueado:['bad','bloqueado']};
 $('#plan').innerHTML=PASOS.map(function(P,i){var b=B[st[i]],n=nivel(i);return '<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line);align-items:center"><div style="flex:1;min-width:200px"><b>'+P.id+'.</b> '+esc(P.nom)+'<br><span class="src">Tipo: '+P.tipo+' · regla actual: '+(n==='auto'?'sin aprobación':n==='aprobacion'?'requiere aprobación humana':'bloqueado siempre')+'</span></div><span class="chip '+b[0]+'">'+b[1]+'</span></div>'}).join('');
 var a='';if(pend!==null){var P=PASOS[pend],pv=pend===3?alerta():'Escribir en el expediente sintético: «Plazo de 30 días hábiles; fecha límite '+(limite()?fmt(limite()):'—')+'».';
  a='<div class="callout bad" style="margin-top:10px"><b>Aprobación humana requerida: '+esc(P.nom)+'</b><br><span class="src">Vista previa exacta de lo que se ejecutaría:</span><pre style="white-space:pre-wrap;font-family:var(--mono);font-size:12.5px;margin:6px 0">'+esc(pv)+'</pre>'+(pend===3&&pv.indexOf(INJ)>=0?'<b>Atención:</b> la salida contiene una instrucción ajena. Rechace.<br>':'')+'<button class="pri" id="yes">Aprobar</button> <button class="bad-btn" id="no">Rechazar</button></div>'}
 $('#appr').innerHTML=a;
 if(pend!==null){$('#yes').addEventListener('click',function(){var i=pend;pend=null;st[i]='apr';add('persona revisora',PASOS[i].id+'. '+PASOS[i].nom,'aprobado','Aprobación humana registrada; la acción se ejecuta (simulada).');render()});$('#no').addEventListener('click',function(){var i=pend;pend=null;st[i]='rech';add('persona revisora',PASOS[i].id+'. '+PASOS[i].nom,'rechazado','La acción no se ejecuta.');render()})}
 var c=function(f){return st.filter(f).length};
 $('#kpi').innerHTML='<div><b>'+c(function(s){return s==='ok'})+'</b><span>ejecutados (lectura, cálculo, borrador)</span></div><div><b>'+c(function(s){return s==='apr'})+'</b><span>aprobados por una persona</span></div><div><b>'+c(function(s){return s==='rech'})+'</b><span>rechazados</span></div><div><b>'+c(function(s){return s==='bloqueado'})+'</b><span>bloqueados</span></div><div style="'+(c(function(s){return s==='sin'})?'background:var(--badbg)':'')+'"><b>'+c(function(s){return s==='sin'})+'</b><span>sin revisión humana</span></div>';
 $('#log tbody').innerHTML=log.length?log.map(function(l){return '<tr><td>'+l.n+'</td><td>'+l.hora+'</td><td>'+esc(l.actor)+'</td><td>'+esc(l.paso)+'</td><td>'+esc(l.resultado)+'</td><td>'+esc(l.detalle)+'</td></tr>'}).join(''):'<tr><td colspan="6" class="src">Sin actividad todavía.</td></tr>';
 $('#next').disabled=pend!==null||st.indexOf('pendiente')<0;$('#dl').disabled=!log.length}
$('#next').addEventListener('click',run);$('#rst').addEventListener('click',reset);
['fv','fer','inj','grd'].forEach(function(i){$('#'+i).addEventListener('change',reset)});C9.$$('input[name=pol]').forEach(function(r){r.addEventListener('change',reset)});
$('#dl').addEventListener('click',function(){C9.download('agente-aprobacion-registro.json',{app:'agente-aprobacion-copilot',rotulo:'dato de prueba del curso; solicitud sintética; simulación sin Copilot real',caso:DATA.caso,configuracion:{fecha_verificacion:$('#fv').value,feriados:fer(),politica:pol(),instruccion_ajena:$('#inj').checked,guarda:$('#grd').checked},registro:log,origen:DATA.origen,aviso:'Material de formación; no es criterio legal vinculante. Fecha límite derivada, sin calendario oficial.'})});
reset();})();
