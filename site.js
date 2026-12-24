(function(){
var s=[].slice.call(document.querySelectorAll('.step'));
function show(i,f){s.forEach(function(e,k){var b=e.querySelector('h3 button');if(k===i){e.setAttribute('data-on',k+1);b.setAttribute('aria-expanded','true')}else{e.removeAttribute('data-on');b.setAttribute('aria-expanded','false')}});if(f){s[i].querySelector('h3 button').focus({preventScroll:true});var t=s[i].getBoundingClientRect().top;if(t<90||t>innerHeight*.5)s[i].scrollIntoView({block:'start'})}}
s.forEach(function(e,i){e.querySelector('h3 button').onclick=function(){show(i)};(e.querySelector('.again')||e.querySelector('.go')).onclick=function(){show((i+1)%s.length,true)}});if(s.length)show(0);
/* show the following button only when no other gold button is on screen */
var seen=new Set(),fm=document.querySelector('.book form'),io=new IntersectionObserver(function(x){x.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});document.documentElement.classList.toggle('follow',!seen.size);document.documentElement.classList.toggle('atform',seen.has(fm))},{rootMargin:'-80px 0px 0px 0px'});
document.querySelectorAll('main .gold,.book form').forEach(function(e){io.observe(e)});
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
/* where the demo happens: tap in the first screen or in the form */
var ml=[].slice.call(document.querySelectorAll('[data-meet]')),mr=[].slice.call(document.querySelectorAll('[name=demo_place]'));
function meet(){ml.forEach(function(a){a.classList.toggle('on',!!(document.getElementById('m-'+a.dataset.meet)||{}).checked)});marks()}
ml.forEach(function(a){a.addEventListener('click',function(){document.getElementById('m-'+a.dataset.meet).checked=true;meet()})});mr.forEach(function(x){x.onchange=meet});
/* price: their two taps fill the quote and travel to the form */
var pt={q_type:'qType',q_size:'qSize'},pv={};
var lr=document.getElementById('lguRow'),lo=false;
function carry(){var t=[pv.q_type,pv.q_size&&pv.q_size+' offices'].filter(Boolean).join(', '),c=document.getElementById('carry');document.getElementById('priceFor').value=t;document.getElementById('carryText').textContent=t;
/* form: show the short type row if they skipped the price, or tapped Change; else one summary line */
var open=lo||!pv.q_type;c.hidden=!t||open;lr.hidden=!open;document.querySelectorAll('[name=f_type]').forEach(function(x){x.checked=x.value===pv.q_type});marks()}
function setType(v){pv.q_type=v;var d=document.getElementById('qType');d.textContent=v;d.className='set';document.querySelectorAll('[name=q_type]').forEach(function(x){x.checked=x.value===v})}
document.querySelectorAll('[name=f_type]').forEach(function(x){x.onchange=function(){lo=true;setType(x.value);carry()}});
lr&&(document.getElementById('carryChange').onclick=function(){lo=true;carry();(lr.querySelector('input:checked')||lr.querySelector('input')).focus()});
Object.keys(pt).forEach(function(k){document.querySelectorAll('[name='+k+']').forEach(function(x){x.checked=false;x.onchange=function(){lo=false;pv[k]=x.value;var d=document.getElementById(pt[k]);d.textContent=x.value;d.className='';void d.offsetWidth;d.className='set';carry()}})});meet();
/* six checks: counts only on this screen */
var sc=document.getElementById('score'),cb=[].slice.call(document.querySelectorAll('.check input'));
cb.forEach(function(c){c.onchange=function(){var k=cb.filter(function(x){return x.checked}).length;sc.textContent=!k?'With CivicGrid, your office gets all six, plus setup and training.':k===6?'Your system does all six. See how ours compares in a demo.':'Your system does '+k+' of 6. CivicGrid does all six, plus setup and training.'}});
/* form: Formspree to contact@civicgrid.dev */
var f=document.getElementById('contactForm'),ok=document.getElementById('formOk'),bad=document.getElementById('formBad'),re=document.getElementById('reach'),hi=document.getElementById('reachHint');
re.oninput=function(){hi.hidden=true;re.removeAttribute('aria-invalid')};
f.addEventListener('input',function(){ok.hidden=true});f.addEventListener('change',function(){ok.hidden=true});
f.addEventListener('submit',function(e){e.preventDefault();var v=re.value.trim(),mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),num=/^[+()\d\s.-]+$/.test(v)&&v.replace(/\D/g,'').length>=7;
if(!mail&&!num){hi.hidden=false;re.setAttribute('aria-invalid','true');re.focus();return}
var b=f.querySelector('[type=submit]'),t=b.textContent,d=new FormData(f);d.delete('f_type');d.append(mail?'email':'phone',v);b.disabled=true;b.textContent='Sending…';ok.hidden=bad.hidden=true;
fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();document.getElementById('priceFor')&&(pv={},lo=false,carry(),Object.keys(pt).forEach(function(k){var d=document.getElementById(pt[k]);d.className='empty';d.textContent=k=='q_type'?'Tap your LGU type':'Tap how many'}),document.querySelectorAll('.opts input').forEach(function(x){x.checked=false}));meet();ok.hidden=false;ok.focus()}).catch(function(){bad.hidden=false}).then(function(){b.disabled=false;b.textContent=t})});
document.querySelectorAll('a[href$="#privacy"]').forEach(function(a){a.onclick=function(){document.getElementById('privacy').open=true}});
})();
