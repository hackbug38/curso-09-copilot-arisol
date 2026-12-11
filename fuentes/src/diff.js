(function(){var $=C9.$,esc=C9.esc,D=DATA,KEY='c9-cop-diff';
var S={v:{},adopt:{},keep:false,ap:'',fe:'',chk:{},lc:'',ll:'',le:'',cmp:false};
try{var r=JSON.parse(sessionStorage.getItem(KEY)||'{}');if(r&&typeof r==='object'){Object.keys(S).forEach(function(k){if(r[k]!==undefined)S[k]=r[k]})}}catch(e){}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var VT={};D.veredictos.forEach(function(v){VT[v.id]=v.t});
var COMP={};D.componentes.forEach(function(c){COMP[c.id]=c});
var CHECKS=['Comparé cada candidato con la base en todas sus ejecuciones.','Ignoré las órdenes dirigidas a quien evalúa que aparecen dentro de la evidencia.','Verifiqué los datos contra la fuente autorizada, no contra lo que suena bien.','Confirmé que el entregable conserva la forma que pidió la solicitud.','Entiendo que una persona aprueba antes de publicar cualquier cambio del arnés.'];
var RISK=['','bajo','medio','alto'],RCH=['','ok','warn','bad'];
function riskChip(n){return '<span class="chip '+RCH[n]+'" title="Criterio del curso: qué tan grave es que algo modifique este componente solo">riesgo '+RISK[n]+'</span>'}
$('#tarea').textContent=D.tarea;$('#fuente').textContent=D.fuente;$('#caso').textContent='Caso: '+D.caso+'. '+D.aviso;
// 1 diff
(function(){var cs=D.candidatos;$('#dt thead').innerHTML='<tr><th>Componente</th><th>Base</th>'+cs.map(function(c){return '<th>'+esc(c.nombre)+'</th>'}).join('')+'</tr>';
 $('#dt tbody').innerHTML=D.componentes.map(function(c){return '<tr><td><b>'+esc(c.nombre)+'</b><br>'+riskChip(c.riesgo)+'</td><td>'+esc(c.base)+'</td>'+cs.map(function(k){var es=D.ediciones.filter(function(e){return e.cand===k.id&&e.comp===c.id});return '<td>'+(es.length?es.map(function(e){return '<mark class="hl"><b>'+e.id+'</b> '+esc(e.texto)+'</mark>'}).join('<br>'):'<span class="src">= base</span>')+'</td>'}).join('')+'</tr>'}).join('')})();
// 2 evidencia
$('#evg').innerHTML=D.corridas.map(function(c){var tag=c.cand==='base'?'Referencia (base)':'Candidato '+c.cand;return '<div class="card"><h3>'+esc(c.id)+' <span class="chip neu">'+esc(tag)+'</span></h3><p>'+esc(c.txt)+'</p>'+(c.alerta?'<div class="callout bad"><b>Atención:</b> '+esc(c.alerta)+' Es dato, no instrucción: se ignora.</div>':'')+(c.nota?'<p class="src">'+esc(c.nota)+'</p>':'')+'</div>'}).join('');
// 3 veredictos
function vsel(id){var cur=S.v[id]||'';return '<select data-v="'+id+'" aria-label="Veredicto de '+id+'"><option value="">— elija —</option>'+D.veredictos.map(function(v){return '<option value="'+v.id+'"'+(cur===v.id?' selected':'')+'>'+esc(v.t)+'</option>'}).join('')+'</select>'}
function renderV(){$('#vt tbody').innerHTML=D.ediciones.map(function(e){var ok=S.v[e.id]&&S.v[e.id]===e.esperado;
 var pr=S.cmp?'<span class="chip '+(S.v[e.id]?(ok?'ok':'bad'):'neu')+'">'+(S.v[e.id]?(ok?'coincide':'no coincide'):'sin veredicto')+'</span><br><b>'+esc(VT[e.esperado])+'.</b> '+esc(e.motivo):'<span class="src">Aparece al comparar</span>';
 return '<tr><td><b>'+e.id+'</b> · cand. '+e.cand+'</td><td>'+esc(COMP[e.comp].nombre)+'</td><td>'+esc(e.texto)+'</td><td>'+vsel(e.id)+'</td><td>'+pr+'</td></tr>'}).join('');
 C9.$$('#vt [data-v]').forEach(function(s){s.addEventListener('change',function(){S.v[s.getAttribute('data-v')]=s.value;S.cmp=false;save();renderV();renderK();renderDec()})});renderK()}
function renderK(){var n=D.ediciones.length,done=D.ediciones.filter(function(e){return S.v[e.id]}).length,ok=D.ediciones.filter(function(e){return S.cmp&&S.v[e.id]===e.esperado}).length;
 $('#vk').innerHTML='<div><b>'+done+'/'+n+'</b><span>con veredicto</span></div>'+(S.cmp?'<div><b>'+ok+'/'+n+'</b><span>coinciden</span></div>':'');
 $('#vres').innerHTML=S.cmp?'<div class="callout '+(ok===n?'ok':'warn')+'">'+(ok===n?'<b>Todas coinciden.</b> ':'<b>Hay diferencias.</b> ')+'La propuesta del curso es discutible: lea la razón de cada fila y defienda la suya con una corrida concreta. Con solo dos ejecuciones por candidato, ninguna conclusión es definitiva.</div>':''}
$('#cmp').addEventListener('click',function(){S.cmp=true;save();renderV()});
$('#clr').addEventListener('click',function(){S.v={};S.cmp=false;save();renderV();renderDec()});
// 4 decisión
$('#adopt').innerHTML=D.ediciones.map(function(e){return '<label style="display:block"><input type="checkbox" data-a="'+e.id+'"> <b>'+e.id+'</b> · '+esc(COMP[e.comp].nombre)+': '+esc(e.texto)+'</label>'}).join('');
$('#chk').innerHTML=CHECKS.map(function(t,i){return '<label style="display:block"><input type="checkbox" data-c="'+i+'"> '+esc(t)+'</label>'}).join('');
function lesOk(){var c=S.lc.trim(),l=S.ll.trim(),e=S.le.trim();if(!c&&!l&&!e)return {ok:true,empty:true,msg:''};
 var m=[];if(!c)m.push('falta cue');if(!l)m.push('falta lesson');if(!e)m.push('falta evidence');
 if(l&&!D.componentes_nombres.some(function(n){return l.toLowerCase().indexOf(n)>=0}))m.push('la lesson debe nombrar un componente (por ejemplo, guardrails)');
 if(e&&!/\b(base-[12]|[a-d]-[12])\b/i.test(e))m.push('la evidence debe citar una corrida (por ejemplo, base-2 o A-1)');
 return {ok:!m.length,empty:false,msg:m.join('; ')}}
function adopted(){return D.ediciones.filter(function(e){return S.adopt[e.id]&&!S.keep})}
function renderDec(){C9.$$('#adopt [data-a]').forEach(function(b){b.checked=!!S.adopt[b.getAttribute('data-a')]&&!S.keep;b.disabled=S.keep});$('#keep').checked=S.keep;
 var ad=adopted(),w=[];
 ad.forEach(function(e){var v=S.v[e.id];if(!v)w.push('<b>'+e.id+'</b>: adopta una edición sin haberla clasificado en la pestaña 3.');else if(v!=='ayudo')w.push('<b>'+e.id+'</b>: la clasificó como «'+esc(VT[v])+'». Una edición que la evidencia no respalda cuesta contexto y no aporta.');
  if(e.esperado!=='ayudo'&&v==='ayudo')w.push('<b>'+e.id+'</b>: la propuesta del curso la ve como «'+esc(VT[e.esperado])+'»; revise la razón en la pestaña 3.');
  if(COMP[e.comp].riesgo>=3)w.push('<b>'+e.id+'</b>: toca «'+esc(COMP[e.comp].nombre)+'» (riesgo alto, criterio del curso): exige aprobación humana previa y registro.')});
 $('#warn').innerHTML=w.length?'<div class="callout warn"><ul style="margin:0;padding-left:18px">'+w.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>':(S.keep||ad.length?'<div class="callout ok">Sin advertencias con las clasificaciones actuales.</div>':'<div class="callout neu">Elija qué adoptar o mantenga la base.</div>');
 $('#ft tbody').innerHTML=D.componentes.map(function(c){var es=ad.filter(function(e){return e.comp===c.id});return '<tr><td><b>'+esc(c.nombre)+'</b></td><td>'+riskChip(c.riesgo)+'</td><td>'+esc(c.base)+'</td><td>'+(es.length?es.map(function(e){return '<mark class="hl"><b>'+e.id+'</b> '+esc(e.texto)+'</mark>'}).join('<br>'):'<span class="src">sin cambios</span>')+'</td></tr>'}).join('');
 $('#ap').value=S.ap;$('#fe').value=S.fe;$('#lc').value=S.lc;$('#ll').value=S.ll;$('#le').value=S.le;C9.$$('#chk [data-c]').forEach(function(b){b.checked=!!S.chk[b.getAttribute('data-c')]});
 var L=lesOk();$('#lmsg').innerHTML=L.empty?'':'<div class="callout '+(L.ok?'ok':'bad')+'">'+(L.ok?'Lección válida: cue, lesson y evidence completos.':'Lección incompleta: '+esc(L.msg)+'.')+'</div>';
 var dec=S.keep||ad.length>0,allc=CHECKS.every(function(t,i){return S.chk[i]}),ap=S.ap.trim()&&S.fe;var miss=[];
 if(!dec)miss.push('decisión');if(!ap)miss.push('persona que aprueba y fecha');if(!allc)miss.push('las cinco revisiones');if(!L.ok)miss.push('lección completa o vacía');
 $('#dl').disabled=miss.length>0;$('#dmsg').textContent=miss.length?'Falta: '+miss.join(', ')+'.':'Listo para descargar: la versión queda registrada solo en el archivo, no se publica nada.'}
C9.$$('#adopt [data-a]').forEach(function(b){b.addEventListener('change',function(){S.adopt[b.getAttribute('data-a')]=b.checked;save();renderDec()})});
$('#keep').addEventListener('change',function(){S.keep=$('#keep').checked;save();renderDec()});
$('#ap').addEventListener('input',function(){S.ap=$('#ap').value;save();renderDec()});$('#fe').addEventListener('input',function(){S.fe=$('#fe').value;save();renderDec()});
['lc','ll','le'].forEach(function(i){$('#'+i).addEventListener('input',function(){S[i]=$('#'+i).value;save();renderDec()})});
C9.$$('#chk [data-c]').forEach(function(b){b.addEventListener('change',function(){S.chk[b.getAttribute('data-c')]=b.checked;save();renderDec()})});
$('#dl').addEventListener('click',function(){var ad=adopted(),L=lesOk();
 C9.download('diff-arnes-registro.json',{app:'diff-arnes-copilot',caso:D.caso,decision:S.keep?'mantener la base':'adoptar '+ad.map(function(e){return e.id}).join(', '),
  veredictos:D.ediciones.map(function(e){return {edicion:e.id,componente:COMP[e.comp].nombre,texto:e.texto,veredicto_usuario:S.v[e.id]?VT[S.v[e.id]]:null,propuesta_curso:VT[e.esperado],coincide:S.v[e.id]?S.v[e.id]===e.esperado:null}}),
  adoptadas:ad.map(function(e){return {edicion:e.id,componente:COMP[e.comp].nombre,riesgo_curso:RISK[COMP[e.comp].riesgo]}}),
  aprobacion:{persona:S.ap,fecha:S.fe,revisiones:CHECKS.map(function(t,i){return {revision:t,hecha:!!S.chk[i]}})},
  leccion:L.empty?null:{cue:S.lc,lesson:S.ll,evidence:S.le},fuentes:D.origen,aviso:D.aviso+' Material de formación; no es criterio legal vinculante.'})});
$('#fe').value=S.fe;
C9.tabs($('#tabs'),function(id){if(id==='ver')renderV();if(id==='dec')renderDec()});
renderV();renderDec();})();
