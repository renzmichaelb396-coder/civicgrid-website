(function(){
/* try it: every step sits in the same place, so the button never moves */
var pl=document.getElementById('play');if(pl)(function(){
var ra=[].slice.call(pl.querySelectorAll('.rail li')),pa=[].slice.call(pl.querySelectorAll('.pan'));
function show(i,f){pa.forEach(function(e,k){e.classList.toggle('on',k===i)});ra.forEach(function(e,k){e.className=k<i?'was':k===i?'now':'';var b=e.firstChild;k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
if(f){pa[i].querySelector('.do .btn').focus({preventScroll:true})}}
ra.forEach(function(e,i){e.firstChild.onclick=function(){show(i)}});
/* keep the words above the button the same height, so the button never moves */
var hd=pa.map(function(p){return p.querySelector('.head')});
function fit(){pa.forEach(function(p){p.style.display='flex'});hd.forEach(function(h){h.style.minHeight=''});var m=Math.max.apply(null,hd.map(function(h){return h.offsetHeight}));hd.forEach(function(h){h.style.minHeight=m+'px'});pa.forEach(function(p){p.style.display=''})}
window.addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);fit();
pa.forEach(function(e,i){var b=e.querySelector('.nxt,.again');b.onclick=function(){show((i+1)%pa.length,true)}});show(0)})();
/* show the following button only when no other gold button is on screen */
var seen=new Set(),fm=document.querySelector('.book'),io=new IntersectionObserver(function(x){x.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});document.documentElement.classList.toggle('follow',!seen.size);document.documentElement.classList.toggle('atform',seen.has(fm))},{rootMargin:'-80px 0px 0px 0px'});
document.querySelectorAll('main .hero .gold,main .price .gold,.pend .gold,.pans,.book').forEach(function(e){io.observe(e)});
/* once scrolled, the floating menu pills become one solid bar */
function past(){document.documentElement.classList.toggle('past',window.scrollY>24)}window.addEventListener('scroll',past,{passive:true});past();
var m=document.querySelector('.menu'),sh=document.getElementById('sheet');m.onclick=function(){m.setAttribute('aria-expanded',sh.classList.toggle('open'))};sh.onclick=function(){sh.classList.remove('open');m.setAttribute('aria-expanded',false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('open')){sh.classList.remove('open');m.setAttribute('aria-expanded',false);m.focus()}});
var w=document.getElementById('wall');if(w)(function(){/* the wall plays one emergency once, then rests on the finished record */
var li=[].slice.call(w.querySelectorAll('.stages li')),im=[].slice.call(w.querySelectorAll('.stack img')),p3=w.querySelector('.p3'),pb=document.getElementById('pause'),n=6,t=0;
function draw(){w.setAttribute('data-s',n);li.forEach(function(e,k){e.className=k===Math.min(n,5)?'now':k<n?'was':''});im.forEach(function(e,k){e.className=k===Math.min(n,5)?'on':''});p3.classList.toggle('on',n===6)}
function stop(l){clearInterval(t);t=0;pb.textContent=l}
function tick(){n++;draw();if(n>=6)stop('Replay')}
function play(){if(n>=6)n=0;draw();t=setInterval(tick,2200);pb.textContent='Pause'}
w.classList.add('live');pb.hidden=false;pb.onclick=function(){t?stop('Play'):play()};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){draw();stop('Play')}else play();
})();
/* mark the picked choice (works on older phones too) */
function marks(){document.querySelectorAll('.pick input,.opts input').forEach(function(x){x.parentNode.classList.toggle('on',x.checked)})}
document.addEventListener('change',marks);document.addEventListener('keydown',function(){document.documentElement.classList.add('kb')});document.addEventListener('pointerdown',function(){document.documentElement.classList.remove('kb')});
/* form: one overview of everything they picked, shown before they send */
var g=function(i){return document.getElementById(i)},f=g('contactForm'),su=g('sum'),re=g('reach'),pt={q_type:'qType',q_size:'qSize'};
function val(n){var x=document.querySelector('[name='+n+']:checked');return x?x.value:''}
function pick(n,v){document.querySelectorAll('[name='+n+']').forEach(function(x){x.checked=x.value===v})}
var EX={City:'City DRRM Office',Municipality:'Municipal DRRM Office',Province:'Provincial DRRM Office',Barangay:'Barangay DRRM Committee'};
var pb=[].slice.call(document.querySelectorAll('.plist input'));
function rows(){var z=val('q_size'),w=val('w_week'),t=val('w_time').toLowerCase();return {place:val('demo_place')==='Online'?'Online':val('demo_place')?'At your office':'',
when:w&&t?w+', '+t:w||(t&&t.charAt(0).toUpperCase()+t.slice(1)),'for':[val('q_type'),z&&z+' offices'].filter(Boolean).join(', '),prob:pb.filter(function(x){return x.checked}).map(function(x){return x.value}).join(', '),name:f.fullName.value.trim(),office:f.agency.value.trim(),reach:re.value.trim()}}
function sum(){if(!su)return;var r=rows(),n=pb.filter(function(x){return x.checked}).length;g('probs').value=r.prob;g('pcount').textContent=!n?'Tap any problem you know well.':n===1?'1 problem picked. It is now in your request.':n+' problems picked. They are now in your request.';pb.forEach(function(x){x.parentNode.classList.toggle('on',x.checked)});g('priceFor').value=r['for'];g('demoWhen').value=r.when;
f.agency.placeholder=EX[val('q_type')]||'City DRRM Office';
su.querySelectorAll('button').forEach(function(b){var v=r[b.dataset.k],must=/name|office|reach/.test(b.dataset.k);b.firstChild.textContent=v;b.lastChild.textContent=v?'Change':must?'Add':'Pick (optional)';b.classList.toggle('empty',!v);b.closest('dl>div').hidden=!v});su.hidden=!su.querySelector('dl>div:not([hidden])');marks()}
function quote(){Object.keys(pt).forEach(function(k){var d=g(pt[k]),v=val(k),t=v||(k==='q_type'?'Tap your LGU type':'Tap how many');if(d.textContent===t)return;d.textContent=t;d.className='';void d.offsetWidth;d.className=v?'set':'empty'})}
if(su){document.querySelectorAll('.ask input,.plist input,.book form [type=radio]').forEach(function(x){x.checked=false});
document.addEventListener('change',function(e){if(e.target.name==='f_type')pick('q_type',e.target.value);if(e.target.name==='q_type')pick('f_type',e.target.value);quote();sum()});
f.addEventListener('input',sum);window.addEventListener('pageshow',sum);
var go={place:'[name=demo_place]',when:'[name=w_week]','for':'[name=f_type]',name:'[name=fullName]',office:'[name=agency]',reach:'#reach'};
su.querySelectorAll('button').forEach(function(b){b.onclick=function(){if(b.dataset.k==='prob'){g('problems').scrollIntoView();pb[0].focus({preventScroll:true});return}var q=go[b.dataset.k],x=f.querySelector(q+':checked')||f.querySelector(q),o=x.closest('details');if(o)o.open=true;(x.closest('fieldset')||x.closest('label')).scrollIntoView({block:'center'});x.focus({preventScroll:true})}});sum()}
/* send this page to someone else */
var sb=g('share');if(sb)sb.onclick=function(){var u='https://www.civicgrid.dev/',o=g('shared'),d={title:'CivicGrid',text:'CivicGrid: the emergency operations software Mandaluyong City uses every day.',url:u};
function copy(){(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){o.textContent='Link copied. Paste it in Viber, Messenger or email.'},function(){o.textContent='Copy this link: www.civicgrid.dev'})}
if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share(d).catch(function(e){if(e.name!=='AbortError')copy()});else copy()};
/* form: Formspree to contact@civicgrid.dev */
var ok=g('formOk'),bad=g('formBad'),hi=g('reachHint'),dn=g('done');
re.addEventListener('input',function(){hi.hidden=true;re.removeAttribute('aria-invalid')});
f.addEventListener('input',function(){ok.hidden=true});f.addEventListener('change',function(){ok.hidden=true});
f.addEventListener('submit',function(e){e.preventDefault();var v=re.value.trim(),mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),num=/^[+()\d\s.-]+$/.test(v)&&v.replace(/\D/g,'').length>=7;
if(!mail&&!num){hi.hidden=false;re.setAttribute('aria-invalid','true');re.focus();return}
var b=f.querySelector('[type=submit]'),t=b.textContent,d=new FormData(f);['f_type','w_week','w_time'].forEach(function(k){d.delete(k)});d.append(mail?'email':'phone',v);b.disabled=true;b.textContent='Sending…';ok.hidden=bad.hidden=true;
fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;if(dn){var l=g('doneList');l.textContent='';su.querySelectorAll('dl>div').forEach(function(x){var v=x.querySelector('b').textContent;if(!v)return;var w=document.createElement('div'),a=document.createElement('dt'),c=document.createElement('dd');a.textContent=x.firstChild.textContent;c.textContent=v;w.append(a,c);l.append(w)});
f.reset();f.querySelectorAll('.more-q').forEach(function(x){x.open=false});document.querySelectorAll('.ask input,.plist input').forEach(function(x){x.checked=false});quote();sum();f.hidden=true;dn.hidden=false;dn.scrollIntoView({block:'center'});dn.focus({preventScroll:true});return}f.reset();ok.hidden=false;ok.focus()}).catch(function(){bad.hidden=false}).then(function(){b.disabled=false;b.textContent=t})});
if(dn)g('againForm').onclick=function(){dn.hidden=true;f.hidden=false;f.scrollIntoView();f.querySelector('input').focus({preventScroll:true})};
document.querySelectorAll('a[href$="#privacy"]').forEach(function(a){a.onclick=function(){document.getElementById('privacy').open=true}});
})();
