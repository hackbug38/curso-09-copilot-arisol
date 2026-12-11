(function(){var $=C9.$,esc=C9.esc,ES=DATA.borradores,cur=null,dec={},generated=false,approved=null;
$('#sc').innerHTML=ES.map(function(e){return '<option value="'+e.id+'">'+e.id+' · '+esc(e.titulo)+'</option>'}).join('');
$('#n-d').value=C9.today();
function load(){cur=ES.filter(function(e){return e.id===$('#sc').value})[0];dec={};generated=false;approved=null;
 $('#meta').innerHTML='<span class="chip neu">'+esc(cur.herramienta)+'</span> '+esc(cur.tarea)+' <span class="chip warn">'+esc(cur.rotulo.split(' (')[0])+'</span>';
 $('#fuentes').innerHTML=cur.fuentes.map(function(f){return '<div class="callout neu" data-f="'+f.id+'" tabindex="0" role="button" style="cursor:pointer"><b>'+f.id+' · '+esc(f.tit)+'</b><br>'+esc(f.texto)+'</div>'}).join('');
 C9.$$('#fuentes [data-f]').forEach(function(d){d.addEventListener('click',function(){hl([d.getAttribute('data-f')])});d.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){hl([d.getAttribute('data-f')]);e.preventDefault()}})});
 $('#prompt').value=cur.prompt;$('#n-h').value=cur.herramienta;$('#n-f').value=cur.finalidad;
 $('#revbody').innerHTML='<p class="sub">Genere el borrador para empezar la revisión.</p>';$('#fin').hidden=true;$('#gen').disabled=false;$('#final').innerHTML='';
 C9.$$('.ck').forEach(function(c){c.checked=false})}
function hl(ids){C9.$$('#fuentes [data-f]').forEach(function(d){var on=ids.indexOf(d.getAttribute('data-f'))>=0;d.style.outline=on?'3px solid var(--teal2)':'none';d.style.background=on?'var(--hl)':''})}
function gen(){generated=true;$('#gen').disabled=true;$('#fin').hidden=false;render()}
function stat(i){return dec[i]||''}
function render(){var h='<p class="sub">Para cada afirmación: compárela con su fuente y decida. El asistente simulado puede incluir datos que no están en las fuentes.</p>';
 cur.borrador.forEach(function(c,i){var d=stat(i),flag='';
  if(d==='ok'&&c.kind!=='ok')flag='<div class="callout bad">Aceptada sin respaldo: '+esc(c.why)+'</div>';
  if(d==='fix'&&c.kind==='fixable')flag='<div class="callout ok">Corregida con la fuente: '+esc(c.fix)+'</div>';
  h+='<div class="card" style="margin:8px 0;padding:10px" data-i="'+i+'"><div class="row" style="align-items:start"><div style="flex:1;min-width:220px"><span class="sr">Afirmación '+(i+1)+'</span>'+(d==='del'?'<s>'+esc(c.t)+'</s>':esc(c.t))+'<br><span class="src">Fuentes citadas: '+(c.src.length?c.src.map(function(s){return '<button class="chip neu" data-s="'+s+'" title="Resaltar '+s+'">'+s+'</button>'}).join(''):'<span class="chip bad">ninguna</span>')+'</span></div>'+
  '<div><label class="sr" for="d'+i+'">Decisión</label><select id="d'+i+'" data-i="'+i+'" title="Decisión de la persona revisora"><option value="">Sin decidir</option><option value="ok"'+(d==='ok'?' selected':'')+'>Verificada contra la fuente</option><option value="fix"'+(d==='fix'?' selected':'')+(c.kind==='fixable'?'':' disabled')+'>Corregir con la fuente</option><option value="del"'+(d==='del'?' selected':'')+'>Eliminar</option></select></div></div>'+flag+'</div>'});
 h+='<h3>Borrador revisado</h3><div class="callout neu" id="prev"></div>';$('#revbody').innerHTML=h;
 C9.$$('#revbody select').forEach(function(s){s.addEventListener('change',function(){dec[+s.getAttribute('data-i')]=s.value;approved=null;$('#final').innerHTML='';render()});});
 C9.$$('#revbody [data-s]').forEach(function(b){b.addEventListener('click',function(){hl([b.getAttribute('data-s')])})});
 var txt=[];cur.borrador.forEach(function(c,i){var d=stat(i);if(d==='ok')txt.push(c.t);else if(d==='fix')txt.push(c.fix)});
 $('#prev').innerHTML=txt.length?txt.map(esc).join('<br>'):'Aún no hay afirmaciones aceptadas.';gate()}
function gate(){var n=cur.borrador.length,pend=0,bad=0;cur.borrador.forEach(function(c,i){var d=stat(i);if(!d)pend++;if(d==='ok'&&c.kind!=='ok')bad++});
 var ck=C9.$$('.ck').every(function(c){return c.checked}),note=['n-h','n-m','n-p','n-f','n-d'].every(function(i){return $('#'+i).value.trim()});
 var msgs=[];if(pend)msgs.push(pend+' afirmación(es) sin decidir');if(bad)msgs.push(bad+' aceptada(s) sin respaldo en la fuente');if(!ck)msgs.push('faltan las tres confirmaciones de la persona revisora');if(!note)msgs.push('nota de transparencia incompleta (modelo y proveedor: escríbalos o anote «no consta»)');
 var g=$('#gate');if(msgs.length){g.className='callout bad';g.innerHTML='<b>Aprobación bloqueada:</b> '+msgs.join('; ')+'.'}else{g.className='callout ok';g.innerHTML='<b>Listo para aprobar.</b> La aprobación queda registrada aquí; la app no envía ni firma nada.'}
 $('#ok').disabled=!!msgs.length;$('#dl').disabled=!approved}
['n-h','n-m','n-p','n-f','n-d'].forEach(function(i){$('#'+i).addEventListener('input',function(){if(generated)gate()})});
C9.$$('.ck').forEach(function(c){c.addEventListener('change',function(){if(generated)gate()})});
$('#ok').addEventListener('click',function(){var probl=cur.borrador.filter(function(c){return c.kind!=='ok'}).length;
 approved={app:'borrador-revision-copilot',caso:cur.caso,rotulo:cur.rotulo,herramienta:$('#n-h').value,modelo:$('#n-m').value,proveedor:$('#n-p').value,finalidad:$('#n-f').value,fecha:$('#n-d').value,
  afirmaciones:cur.borrador.map(function(c,i){return {texto:c.t,fuentes:c.src,tipo:c.kind==='ok'?'con respaldo':'problemática',decision:{ok:'verificada',fix:'corregida',del:'eliminada'}[stat(i)],texto_final:stat(i)==='ok'?c.t:stat(i)==='fix'?c.fix:null}}),
  origen:cur.origen,aviso:'Material de formación; simulación sin modelo real; no es criterio legal vinculante.'};
 $('#final').innerHTML='<div class="callout ok"><b>Borrador aprobado por revisión humana.</b> El borrador simulado tenía '+probl+' afirmación(es) problemática(s) y todas quedaron corregidas o eliminadas antes de aprobar. Nada se envió.</div>';$('#dl').disabled=false});
$('#dl').addEventListener('click',function(){if(approved)C9.download('bitacora-revision-'+cur.caso+'.json',approved)});
$('#gen').addEventListener('click',gen);$('#sc').addEventListener('change',load);load();})();
