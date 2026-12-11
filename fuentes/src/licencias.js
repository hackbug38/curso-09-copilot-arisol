(function(){var $=C9.$,esc=C9.esc,P=DATA.productos,F=DATA.filas,NE=DATA.necesidades;
var KEY='c9-cop-lic',S={v:{},cr:{},u:50};
try{var r=JSON.parse(sessionStorage.getItem(KEY)||'{}');if(r&&typeof r==='object'){S.v=r.v||{};S.cr=r.cr||{};S.u=r.u||50}}catch(e){}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var sel=P.map(function(p){return p.id}),needs=[];
function gv(id){return S.v[id]||(S.v[id]={monto:'',moneda:'',per:'',imp:'',fuente:'',estado:'por verificar'})}
function gc(id){return S.cr[id]||(S.cr[id]={e:'por verificar',fuente:'',nota:''})}
function isVer(id){var v=gv(id);return v.estado==='verificado'&&!!v.monto.trim()&&!!v.moneda&&!!v.fuente.trim()}
function crOk(id){var c=gc(id);return c.e!=='por verificar'&&!!c.fuente.trim()}
function chip(n){return n==='si'?'<span class="chip ok">Consta</span>':n==='req'?'<span class="chip warn">Con requisito</span>':'<span class="chip neu">No consta en el deck</span>'}
function num(s){s=String(s||'').trim().replace(/\s/g,'');if(!/^\d+([.,]\d+)?$/.test(s))return null;return parseFloat(s.replace(',','.'))}
function priceCell(p){var v=gv(p.id),deck=$('#deck').checked,h;
 if(isVer(p.id)){h='<span class="chip ok">Verificado por usted</span><br><b>'+esc(v.monto)+' '+esc(v.moneda)+'</b>'+(v.per?' · '+esc(v.per):'')+(v.imp?' · impuestos: '+esc(v.imp):'')+'<br><span class="src">Fuente: '+esc(v.fuente)+'</span>'}
 else{h='<span class="chip warn">Por verificar</span>';if(v.monto||v.fuente)h+='<br><span class="src">Anotación incompleta: falta monto, moneda, fuente o marcar «Verificado».</span>'}
 if(deck)h+='<br><span class="src">'+(p.cifra_deck?'Cifra leída en la lámina 48 (no es precio verificado ni para Costa Rica): '+esc(p.cifra_deck):'La lámina 48 no cita cifra: dice «sin coste adicional» con requisitos.')+'</span>';return h}
function crCell(p){var c=gc(p.id);
 if(crOk(p.id))return '<span class="chip '+(c.e==='no disponible'?'bad':c.e==='disponible'?'ok':'warn')+'">Anotado por usted: '+esc(c.e)+'</span><br><span class="src">Fuente: '+esc(c.fuente)+'</span>';
 return '<span class="chip warn">Por verificar</span>'+(c.e!=='por verificar'?'<br><span class="src">Falta la fuente para tomar su anotación como verificada.</span>':'')}
function cell(p,k){if(k==='capa')return esc(p.capa);if(k==='precio')return priceCell(p);if(k==='cr')return crCell(p);var o=p[k];return chip(o.n)+' '+esc(o.t)}
function sig(p,k){if(k==='capa')return p.capa;if(k==='precio')return null;if(k==='cr')return null;return p[k].n+'|'+p[k].t}
function cmp(){var ps=P.filter(function(p){return sel.indexOf(p.id)>=0}),dif=$('#dif').checked;
 if(!ps.length){$('#ct thead').innerHTML='';$('#ct tbody').innerHTML='<tr><td>Marque al menos un producto.</td></tr>';return}
 $('#ct thead').innerHTML='<tr><th>Aspecto</th>'+ps.map(function(p){return '<th>'+esc(p.nombre)+'</th>'}).join('')+'</tr>';
 var rows=F.filter(function(f){var k=f[0];if(!dif||k==='precio'||k==='cr')return true;var s=ps.map(function(p){return sig(p,k)});return s.some(function(x){return x!==s[0]})});
 $('#ct tbody').innerHTML=rows.map(function(f){var fix=f[0]==='precio'||f[0]==='cr';return '<tr'+(fix?' style="background:var(--warnbg)"':'')+'><th scope="row">'+esc(f[1])+'</th>'+ps.map(function(p){return '<td>'+cell(p,f[0])+'</td>'}).join('')+'</tr>'}).join('');
 $('#cmpsrc').innerHTML='Origen: '+ps.map(function(p){return esc(p.nombre)+' ('+p.origen.map(function(o){return esc(o.replace(/^.*· /,''))}).join(', ')+')'}).join(' · ')+'. Archivo: sesion3-copilot/Curso9-Sesion3-Ecosistema-Copilot-machote-ARISOL-v3.pptx. Filas en amarillo: campos por verificar (suyos).'}
function psel(){$('#psel').innerHTML=P.map(function(p){return '<label><input type="checkbox" data-p="'+p.id+'"'+(sel.indexOf(p.id)>=0?' checked':'')+'> '+esc(p.nombre)+'</label>'}).join('');
 C9.$$('#psel [data-p]').forEach(function(c){c.addEventListener('change',function(){var id=c.getAttribute('data-p');sel=sel.filter(function(x){return x!==id});if(c.checked)sel=P.filter(function(p){return sel.indexOf(p.id)>=0||p.id===id}).map(function(p){return p.id});cmp()})})}
function nec(){$('#nl').innerHTML=NE.map(function(n){return '<label style="display:block;margin:0 0 8px;break-inside:avoid"><input type="checkbox" data-n="'+n.id+'"'+(needs.indexOf(n.id)>=0?' checked':'')+'> '+esc(n.nombre)+' <span class="src">(lám. '+esc(n.lam)+')</span></label>'}).join('');
 C9.$$('#nl [data-n]').forEach(function(c){c.addEventListener('change',function(){var id=c.getAttribute('data-n');needs=needs.filter(function(x){return x!==id});if(c.checked)needs.push(id);nres()})});nres()}
function nres(){var ns=NE.filter(function(n){return needs.indexOf(n.id)>=0}),el=$('#nres');
 if(!ns.length){el.innerHTML='<p class="sub">Marque una o más necesidades para ver la cobertura.</p>';return}
 var h='<div class="tw"><table><thead><tr><th>Necesidad</th>'+P.map(function(p){return '<th>'+esc(p.nombre)+'</th>'}).join('')+'</tr></thead><tbody>'+ns.map(function(n){return '<tr><th scope="row">'+esc(n.nombre)+'</th>'+P.map(function(p){var c=n.cob[p.id];return '<td>'+chip(c.c)+'<br><span class="src">'+esc(c.t)+'</span></td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
 var full=P.filter(function(p){return ns.every(function(n){return n.cob[p.id].c!=='nc'})});
 h+='<h3 style="margin-top:12px">Resumen por producto</h3><div class="kpi">'+P.map(function(p){var a=0,b=0,c=0;ns.forEach(function(n){var k=n.cob[p.id].c;if(k==='si')a++;else if(k==='req')b++;else c++});return '<div><b>'+(a+b)+'/'+ns.length+'</b><span>'+esc(p.nombre)+'<br>'+a+' consta · '+b+' con requisito · '+c+' no consta</span></div>'}).join('')+'</div>';
 h+=full.length?'<div class="callout neu"><b>Cubren todo lo marcado según el deck:</b> '+full.map(function(p){return esc(p.nombre)}).join(', ')+'. Revise los requisitos de cada uno en la pestaña 1; el deck no dice si sus licencias se combinan.</div>':'<div class="callout"><b>Ningún producto cubre todo lo marcado según el deck.</b> Puede ser una ausencia de la lectura del sitio o una combinación de productos: el deck no dice cómo se combinan las licencias (verifique con Microsoft).</div>';
 h+='<p class="src">Origen: '+ns.map(function(n){return esc(n.nombre.split(' (')[0])+' → '+n.origen.map(function(o){return esc(o.replace(/^.*· /,''))}).join(', ')}).join(' · ')+'.</p>';el.innerHTML=h}
var MON=['','USD','EUR','CRC','Otra'],PER=['','usuario/mes','paquete/mes','pago por uso','Otra'],IMP=['','incluidos','no incluidos','no indicados'],CRE=['por verificar','disponible','con restricciones','no disponible'];
function opts(a,v){return a.map(function(x){return '<option value="'+esc(x)+'"'+(x===v?' selected':'')+'>'+esc(x||'—')+'</option>'}).join('')}
function ver(){$('#vt tbody').innerHTML=P.map(function(p){var v=gv(p.id),id=p.id;
 return '<tr><th scope="row">'+esc(p.nombre)+'</th><td><input type="text" data-v="'+id+'" data-k="monto" value="'+esc(v.monto)+'" size="9" aria-label="Monto de '+esc(p.nombre)+'" placeholder="monto"></td><td><select data-v="'+id+'" data-k="moneda" aria-label="Moneda de '+esc(p.nombre)+'">'+opts(MON,v.moneda)+'</select></td><td><select data-v="'+id+'" data-k="per" aria-label="Unidad de cobro de '+esc(p.nombre)+'">'+opts(PER,v.per)+'</select></td><td><select data-v="'+id+'" data-k="imp" aria-label="Impuestos de '+esc(p.nombre)+'">'+opts(IMP,v.imp)+'</select></td><td><input type="text" data-v="'+id+'" data-k="fuente" value="'+esc(v.fuente)+'" placeholder="URL o documento, y fecha" aria-label="Fuente del precio de '+esc(p.nombre)+'" style="width:100%"></td><td><select data-v="'+id+'" data-k="estado" aria-label="Estado de '+esc(p.nombre)+'"><option value="por verificar"'+(v.estado==='por verificar'?' selected':'')+'>Por verificar</option><option value="verificado"'+(v.estado==='verificado'?' selected':'')+'>Verificado</option></select></td></tr>'}).join('');
 $('#crt tbody').innerHTML=P.map(function(p){var c=gc(p.id),id=p.id;
 return '<tr><th scope="row">'+esc(p.nombre)+'</th><td><select data-c="'+id+'" data-k="e" aria-label="Disponibilidad en Costa Rica de '+esc(p.nombre)+'">'+opts(CRE,c.e)+'</select></td><td><input type="text" data-c="'+id+'" data-k="fuente" value="'+esc(c.fuente)+'" placeholder="URL o documento, y fecha" aria-label="Fuente de disponibilidad de '+esc(p.nombre)+'" style="width:100%"></td><td><input type="text" data-c="'+id+'" data-k="nota" value="'+esc(c.nota)+'" aria-label="Nota de '+esc(p.nombre)+'" style="width:100%"></td></tr>'}).join('');
 C9.$$('[data-v],[data-c]').forEach(function(el){var o=el.hasAttribute('data-v')?gv(el.getAttribute('data-v')):gc(el.getAttribute('data-c')),k=el.getAttribute('data-k');
  el.addEventListener('input',function(){o[k]=el.value;save()});el.addEventListener('change',function(){o[k]=el.value;save();upd()})});
 $('#vac').innerHTML=DATA.vacios.map(function(v){return '<li><b>'+esc(v.tema)+'.</b> '+esc(v.texto)+' <span class="src">('+v.origen.map(function(o){return esc(o.replace(/^.*· /,''))}).join(', ')+')</span></li>'}).join('')}
function est(){var u=Math.floor(+$('#usr').value),h='';
 if(!(u>=1)){$('#est').innerHTML='<p class="sub">Indique un número de usuarios (1 o más).</p>';return}
 var rows=P.filter(function(p){return p.id==='m365b'||p.id==='m365e'||p.id==='a365'}).map(function(p){var v=gv(p.id),n=num(v.monto);
  if(!isVer(p.id)||v.per!=='usuario/mes'||n===null)return '<tr><th scope="row">'+esc(p.nombre)+'</th><td colspan="2"><span class="chip warn">Sin cifra verificada por usuario/mes: no se calcula</span></td></tr>';
  var w=p.id==='m365b'&&u>300?'<br><span class="chip bad">El deck cita un máximo de 300 usuarios para Business</span>':'';
  return '<tr><th scope="row">'+esc(p.nombre)+'</th><td>'+u+' × '+esc(v.monto)+' '+esc(v.moneda)+'</td><td><b>'+(u*n).toFixed(2)+' '+esc(v.moneda)+'/mes</b> <span class="src">(impuestos '+esc(v.imp||'no indicados')+'; fuente suya: '+esc(v.fuente)+')</span>'+w+'</td></tr>'});
 $('#est').innerHTML='<div class="tw"><table><thead><tr><th>Producto</th><th>Cálculo</th><th>Resultado mensual</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div><p class="src">Copilot Chat y Copilot Studio no se estiman aquí: su cobro no es por usuario/mes (sin coste adicional con requisitos; paquete o pago por uso). Cálculo aritmético con sus cifras; no es una cotización.</p>'}
function kpi(){var a=P.filter(function(p){return isVer(p.id)}).length,b=P.filter(function(p){return crOk(p.id)}).length;
 $('#vk').innerHTML='<div><b>'+a+'/'+P.length+'</b><span>precios verificados por usted</span></div><div><b>'+b+'/'+P.length+'</b><span>disponibilidades en CR anotadas con fuente</span></div><div><b>'+(P.length-a)+'</b><span>precios por verificar</span></div>'}
function upd(){kpi();est();cmp()}
$('#usr').value=S.u;$('#usr').addEventListener('input',function(){S.u=+$('#usr').value||1;save();est()});
$('#dif').addEventListener('change',cmp);$('#deck').addEventListener('change',cmp);
$('#dl').addEventListener('click',function(){C9.download('copilot-licencias-verificacion.json',{app:'comparador-licencias-copilot',generado:C9.today(),nota:'Verificación hecha por la persona usuaria; la app no consulta ninguna fuente. Las cifras del deck (lámina 48) no son precios verificados ni para Costa Rica.',productos:P.map(function(p){var v=gv(p.id),c=gc(p.id);return {producto:p.nombre,precio:{monto:v.monto,moneda:v.moneda,unidad:v.per,impuestos:v.imp,fuente_verificada:v.fuente,estado:isVer(p.id)?'verificado':'por verificar'},disponibilidad_costa_rica:{resultado:c.e,fuente_verificada:c.fuente,nota:c.nota,estado:crOk(p.id)?'anotado con fuente':'por verificar'},origen_deck:p.origen}}),vacios:DATA.vacios})});
C9.tabs($('#tabs'));psel();nec();ver();upd();})();
