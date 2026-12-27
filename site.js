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
function get(e){if(e&&e.dataset.src){e.src=e.dataset.src;delete e.dataset.src}}
window.addEventListener('load',function(){im.forEach(get)});
function draw(){get(im[Math.min(n,5)]);get(im[Math.min(n+1,5)]);w.setAttribute('data-s',n);li.forEach(function(e,k){e.className=k===Math.min(n,5)?'now':k<n?'was':''});im.forEach(function(e,k){e.className=k===Math.min(n,5)?'on':''});p3.classList.toggle('on',n===6)}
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
/* toast: one floating note at the bottom; green sent, blue added, red mistake */
var toast=(function(){var el,timer,ICON={ok:'<circle cx="16" cy="16" r="10" fill="#fff"/><path d="M11.500 16.500l3 3 6-6.500" fill="none" stroke="#4FA85E" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>',
info:'<circle cx="16" cy="16" r="10" fill="#fff"/><path d="M16 15v6M16 11.200v.2" fill="none" stroke="#2A68D2" stroke-width="3" stroke-linecap="round"/>',
bad:'<path d="M16 6.500L27 25H5z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M16 13.500v5M16 22.200v.2" fill="none" stroke="#D2533A" stroke-width="2.800" stroke-linecap="round"/>'};
function hide(){clearTimeout(timer);if(el)el.classList.remove('show')}
function show(kind,title,text){if(!el){el=document.createElement('div');el.className='toast';el.innerHTML='<span class="ti"><svg viewBox="0 0 32 32" aria-hidden="true"></svg></span><p><b></b><span></span></p><button type="button" aria-label="Close">&#215;</button>';
el.querySelector('button').onclick=hide;document.body.appendChild(el);document.addEventListener('keydown',function(e){if(e.key==='Escape')hide()});void el.offsetWidth}
el.dataset.kind=kind;el.querySelector('svg').innerHTML=ICON[kind];el.querySelector('b').textContent=title;el.querySelector('p>span').textContent=text||'';
/* mistakes are already read out under the box, so the toast stays quiet for them */
var p=el.querySelector('p');if(kind==='bad'){p.removeAttribute('role');el.setAttribute('aria-hidden','true')}else{p.setAttribute('role','status');el.removeAttribute('aria-hidden')}
el.classList.add('show');clearTimeout(timer);timer=setTimeout(hide,kind==='bad'?7000:5000)}
show.hide=hide;return show})();
/* booking guide: the next box to fill is outlined, finished ones are ticked, mistakes explain themselves */
var company=!g('sum'),KEY='cg-demo-'+(company?'co':'lgu');
function mailIn(v){var m=v.match(/[^\s@<>(),;\/]+@[^\s@<>(),;\/]+\.[A-Za-z]{2,}/);return m?m[0]:''}
function reachOk(v){return !!mailIn(v)||v.replace(/\D/g,'').length>=7}
var SAY={place:'Please choose one.',name:'Please type your name.',office:company?'Please type your company name.':'Please type your office name.'};
var steps=[].slice.call(f.querySelectorAll('[data-step]')).map(function(el){var k=el.dataset.step,box=k==='place'?el.querySelector('input'):el.querySelector('input'),
msg=k==='place'?g('errPlace'):k==='reach'?hi:null;
if(!msg){msg=document.createElement('p');msg.className='err';msg.id='err_'+k;msg.setAttribute('role','alert');msg.hidden=true;msg.textContent=SAY[k];el.appendChild(msg)}
return {k:k,el:el,box:box,msg:msg,done:function(){return k==='place'?!!val('demo_place'):k==='reach'?reachOk(box.value.trim()):!!box.value.trim()}}});
function guide(){var nx=false;steps.forEach(function(s){var d=s.done();s.el.classList.toggle('filled',d);s.el.classList.toggle('upnext',!d&&!nx);if(!d)nx=true;if(d)clear(s)})}
function addedText(){if(company)return '';var r=rows();return [r['for'],r.prob].filter(Boolean).join(' · ')}
function sayAdded(){var t=addedText();if(t)toast('info','Added to your request:',t);else toast.hide()}
function clear(s){s.msg.hidden=true;s.el.classList.remove('miss');s.box.removeAttribute('aria-invalid');s.box.removeAttribute('aria-describedby')}
function wrong(s){steps.forEach(clear);toast('bad',s.msg.textContent);s.msg.hidden=false;s.el.classList.add('miss');s.box.setAttribute('aria-invalid','true');if(s.msg.id)s.box.setAttribute('aria-describedby',s.msg.id);
s.el.scrollIntoView({block:'center'});s.box.focus({preventScroll:true})}
/* answers stay in this tab only, and are erased after sending */
function save(){try{var o={};[].forEach.call(f.elements,function(e){if(!e.name||e.type==='hidden'||e.name==='_gotcha')return;if(e.type==='radio'){if(e.checked)o[e.name]=e.value}else if(e.value)o[e.name]=e.value});
var z=document.querySelector('[name=q_size]:checked');if(z)o.q_size=z.value;var p=[].slice.call(document.querySelectorAll('.plist input:checked')).map(function(x){return x.value});if(p.length)o.plist=p;
sessionStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function restore(){try{var o=JSON.parse(sessionStorage.getItem(KEY)||'{}');Object.keys(o).forEach(function(n){if(n==='plist'){[].forEach.call(document.querySelectorAll('.plist input'),function(x){x.checked=o[n].indexOf(x.value)>-1});return}
if(n==='q_size'){pick(n,o[n]);return}var e=f.elements[n];if(!e)return;if(n==='demo_place'||n==='w_week'||n==='w_time'||n==='f_type'){pick(n,o[n]);if(n==='f_type')pick('q_type',o[n])}else e.value=o[n]})}catch(e){}}
f.noValidate=true;restore();if(!company){quote();sum()}guide();
function changed(){ok.hidden=true;guide();save()}
/* say what was added when it is picked away from the form */
document.addEventListener('change',function(e){var x=e.target;if(x.name==='q_type'||x.name==='q_size'||(x.closest&&x.closest('.plist')))sayAdded()});
var gp=g('getPrice');if(gp)gp.addEventListener('click',sayAdded);
document.addEventListener('change',changed);f.addEventListener('input',changed);window.addEventListener('pageshow',guide);
/* the phone keyboard's Next key moves on instead of sending */
['fullName','agency'].forEach(function(n,i,a){var e=f.elements[n];e.addEventListener('keydown',function(ev){if(ev.key!=='Enter')return;ev.preventDefault();f.elements[a[i+1]||'contact'].focus()})});
f.addEventListener('submit',function(e){e.preventDefault();toast.hide();var miss=steps.filter(function(s){return !s.done()})[0];if(miss){wrong(miss);return}
var v=re.value.trim(),mail=mailIn(v),b=f.querySelector('[type=submit]'),t=b.textContent,d=new FormData(f);['f_type','w_week','w_time'].forEach(function(k){d.delete(k)});d.append(mail?'email':'phone',mail||v);
var lines=steps.map(function(s){var lab=s.k==='place'?'Where':s.el.childNodes[0].textContent.trim();return lab+': '+(s.k==='place'?(val('demo_place')==='Online'?'Online':'At your office'):s.box.value.trim())});
if(addedText())lines.push('Added to your request: '+addedText());
var wn=!company&&rows().when;if(wn)lines.push('When: '+wn);var ch=f.elements.challenge;if(ch&&ch.value.trim())lines.push(ch.value.trim());
g('badMail').href='mailto:contact@civicgrid.dev?subject='+encodeURIComponent('Book a free demo')+'&body='+encodeURIComponent(lines.join('\n'));
b.disabled=true;b.textContent='Sending…';ok.hidden=bad.hidden=true;
fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;try{sessionStorage.removeItem(KEY)}catch(e){}
var said=company?ok.textContent:'Thank you. Your request is sent.';setTimeout(function(){toast('ok',said)},0);
if(dn){var l=g('doneList');l.textContent='';su.querySelectorAll('dl>div').forEach(function(x){var v=x.querySelector('b').textContent;if(!v)return;var w=document.createElement('div'),a=document.createElement('dt'),c=document.createElement('dd');a.textContent=x.firstChild.textContent;c.textContent=v;w.append(a,c);l.append(w)});
f.reset();f.querySelectorAll('.more-q').forEach(function(x){x.open=false});document.querySelectorAll('.ask input,.plist input').forEach(function(x){x.checked=false});quote();sum();guide();f.hidden=true;dn.hidden=false;dn.scrollIntoView({block:'center'});dn.focus({preventScroll:true});return}f.reset();guide();ok.hidden=false;ok.focus()}).catch(function(){bad.hidden=false;bad.scrollIntoView({block:'nearest'});toast('bad','That did not send.','Please email contact@civicgrid.dev instead.')}).then(function(){b.disabled=false;b.textContent=t})});
if(dn)g('againForm').onclick=function(){dn.hidden=true;f.hidden=false;f.scrollIntoView();f.querySelector('input').focus({preventScroll:true})};
document.querySelectorAll('a[href$="#privacy"]').forEach(function(a){a.onclick=function(){document.getElementById('privacy').open=true}});
})();
