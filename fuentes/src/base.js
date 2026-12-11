(function(){
var root=document.documentElement;
function sv(){try{return localStorage.getItem('c9-theme')}catch(e){return null}}
function sysd(){try{return window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){return 'light'}}
var btn=document.getElementById('th-btn');
function paint(){var d=root.getAttribute('data-theme')==='dark';if(btn){btn.textContent=d?'☀':'☾';btn.setAttribute('aria-label',d?'Cambiar a modo claro':'Cambiar a modo oscuro');btn.title=d?'Modo claro':'Modo oscuro'}}
root.setAttribute('data-theme',sv()||sysd());paint();
if(btn)btn.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('c9-theme',n)}catch(e){}paint()});
var ab=document.querySelector('details.about');
if(ab){var k='c9-about-'+(document.body.getAttribute('data-app')||'');try{if(localStorage.getItem(k)==='1')ab.open=true}catch(e){}ab.addEventListener('toggle',function(){try{localStorage.setItem(k,ab.open?'1':'0')}catch(e){}})}
window.C9={
 esc:function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})},
 $:function(s,r){return (r||document).querySelector(s)},$$:function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},
 download:function(name,obj){var b=new Blob([JSON.stringify(obj,null,2)],{type:'application/json;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000)},
 tabs:function(container,onchange){var bs=C9.$$('[role=tab]',container);function sel(id){bs.forEach(function(b){var on=b.getAttribute('data-tab')===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.hidden=!on});if(onchange)onchange(id)}
  bs.forEach(function(b,i){b.addEventListener('click',function(){sel(b.getAttribute('data-tab'))});b.addEventListener('keydown',function(e){var j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-1;if(j>=0&&bs[j]){bs[j].focus();sel(bs[j].getAttribute('data-tab'));e.preventDefault()}})});
  sel(bs[0].getAttribute('data-tab'))},
 today:function(){return new Date().toISOString().slice(0,10)}
};
})();
