(function(){
var d=document,root=d.documentElement;root.classList.add('js');
// old #anchor links (from before each page had its own address)
var OLD={venue:'/garden',decoration:'/decoration',packages:'/packages',gallery:'/gallery',reviews:'/reviews',contact:'/contact'};
var oh=location.hash.slice(1);if(OLD[oh]&&location.pathname.replace(/\/$/,'')===''){location.replace(OLD[oh]);return}
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Launch switches. Set DRAFT to false to hide the draft banner. NUM is the WhatsApp number (country code, no plus sign).
var DRAFT=true,NUM='260974048815';
if(!DRAFT){var dn=d.getElementById('draftNote');if(dn)dn.remove()}
function wa(t){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(t)}
var waMsg={home:'Hello Bright Light Events, I would like to check a date.',venue:'Hello Bright Light Events, I would like to book a viewing of the garden.',decoration:'Hello Bright Light Events, I would like a decoration quote.',packages:'Hello Bright Light Events, please send me a quote.',gallery:'Hello Bright Light Events, I loved your photos and would like to check a date.',reviews:'Hello Bright Light Events, I would like to check a date.',contact:'Hello Bright Light Events, I would like to check a date.'};
var mnav=d.getElementById('mnav'),mb=d.getElementById('mb');
function closeMenu(){mnav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.querySelector('b').textContent='Menu';d.body.style.overflow='';d.body.classList.remove('mo')}
mb.addEventListener('click',function(){var o=mnav.classList.toggle('open');if(o){scrollTo(0,0);mnav.style.paddingTop=(d.getElementById('hdr').getBoundingClientRect().bottom+14)+'px'}mb.setAttribute('aria-expanded',o);mb.querySelector('b').textContent=o?'Close':'Menu';d.body.style.overflow=o?'hidden':'';d.body.classList.toggle('mo',o)});
addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
matchMedia('(min-width:1001px)').addEventListener('change',function(e){if(e.matches)closeMenu()});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
function observe(pg){pg.querySelectorAll('.rv').forEach(function(el){if(!el.classList.contains('in'))io.observe(el)})}
function show(){
 var h=d.body.dataset.pg||'home';
 d.querySelectorAll('a.wa').forEach(function(a){a.href=wa(a.dataset.msg||waMsg[h]);a.target='_blank';a.rel='noopener'});
 observe(d);
 setTimeout(function(){d.querySelectorAll('.rv').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight*1.1)el.classList.add('in')})},1800);
 onScroll();
}

// scroll effects
var dock=d.getElementById('dock'),fab=d.getElementById('fab'),pars=[].slice.call(d.querySelectorAll('.par')),p2=d.querySelector('.par2'),tick=false;
function onScroll(){var y=scrollY;var s=y>500;dock.classList.toggle('show',s);fab.classList.toggle('show',s);
 if(!reduce){pars.forEach(function(im){var r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.transform='scale(1.1) translateY('+(p*-24).toFixed(1)+'px)'});
  if(p2){var b=p2.parentNode.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)p2.style.transform='translateY('+(((b.top+b.height/2-innerHeight/2)/innerHeight)*-60).toFixed(0)+'px)'}}
 tick=false}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
// index hover preview
var rows=d.getElementById('rows'),pv=d.getElementById('pv'),pvi=d.getElementById('pvi');
if(rows)rows.querySelectorAll('.row').forEach(function(r){r.addEventListener('mouseenter',function(){pvi.src=r.dataset.img;pv.style.top=(r.offsetTop+r.offsetHeight/2)+'px'})});
// rail
var rail=d.getElementById('rail');if(rail){d.getElementById('pr').onclick=function(){rail.scrollBy({left:-400,behavior:'smooth'})};d.getElementById('nx').onclick=function(){rail.scrollBy({left:400,behavior:'smooth'})}}
// check a date
var chk=d.getElementById('chk');if(chk)chk.addEventListener('submit',function(e){e.preventDefault();
 var ev=d.getElementById('cEv').value,dt=d.getElementById('cDt').value,gu=d.getElementById('cGu').value,ds='';
 if(dt){var p=dt.split('-');ds=p[2]+'/'+p[1]+'/'+p[0]}
 window.open(wa('Hello Bright Light Events, I would like to check availability for a '+ev.toLowerCase()+(ds?' on '+ds:'')+(gu?' for about '+gu+' guests':'')+'.'),'_blank')});
// enquiry form
var note=d.getElementById('enqNote'),enq=d.getElementById('enq'),sendBtn=d.getElementById('sendBtn');
if(enq){
// Contact form email via Web3Forms (free). Paste the access key from web3forms.com below.
var W3KEY='YOUR_WEB3FORMS_ACCESS_KEY';
function fv(i){return d.getElementById(i).value.trim()}
function waText(){return 'Hello Bright Light Events, my name is '+fv('name')+'. I am planning a '+fv('type').toLowerCase()+(fv('guests')?' for about '+fv('guests')+' guests':'')+(fv('date')?' on '+fv('date'):'')+'.'+(fv('msg')?' '+fv('msg'):'')}
function say(h,ok){note.hidden=false;note.style.color=ok?'#0b6b3a':'#a00020';note.innerHTML=h}
d.getElementById('waBtn').addEventListener('click',function(){if(!enq.reportValidity())return;var u=wa(waText());say('Opening WhatsApp. If nothing opens, <a href="'+u+'" target="_blank" rel="noopener" style="color:var(--pk)">tap here to send your message</a>.',true);window.open(u,'_blank')});
enq.addEventListener('submit',function(e){e.preventDefault();
 if(d.getElementById('botcheck').checked)return;
 var u=wa(waText());
 if(W3KEY.indexOf('YOUR_')===0){say('Email sending is not switched on yet. <a href="'+u+'" target="_blank" rel="noopener" style="color:var(--pk)">Tap here to send this on WhatsApp</a>.',false);return}
 sendBtn.disabled=true;sendBtn.firstChild.textContent='Sending... ';
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3KEY,subject:'New enquiry from the Bright Light website',from_name:'Bright Light website',name:fv('name'),event:fv('type'),guests:fv('guests'),preferred_date:fv('date'),reply_to_phone_or_email:fv('contactby'),message:fv('msg'),botcheck:''})})
 .then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error(j.message||'failed');enq.reset();say('Thank you, '+'we have your enquiry and will reply soon.',true)})
 .catch(function(){say('Sorry, that did not send. Please <a href="'+u+'" target="_blank" rel="noopener" style="color:var(--pk)">send it on WhatsApp</a> or call 0974048815.',false)})
 .finally(function(){sendBtn.disabled=false;sendBtn.firstChild.textContent='Send enquiry '})});
}
// videos
d.querySelectorAll('.vplay').forEach(function(b){var v=d.getElementById(b.dataset.for);if(!v)return;b.addEventListener('click',function(){if(v.paused){v.play().catch(function(){});b.textContent='Pause'}else{v.pause();b.textContent='Play'}})});
// gallery
var G=[['m1','garden','Frame tent over round tables on the lawn'],['m4','decor','Head table with gold oval chairs and hoop backdrop'],['8645','garden','Garden wedding with draped backdrop among tall trees'],['8632','decor','Draped head-table backdrop with red aisle'],['6046','decor','Pink sofa and floral backdrop'],['8630','tables','Gold centrepiece and place settings'],['8650','garden','Red aisle through the garden'],['m3','garden','Red aisle under the tent'],['8634','decor','Head table with terracotta and gold drapes'],['6070','tables','Floral centrepiece with raspberry napkins'],['8637','tables','Wedding cakes with gold initials'],['m2','garden','Tent and round tables with white loop chairs'],['8651','garden','Round table with white loop chairs'],['8655','decor','Gold hoop arch with draped fabric'],['m5','tables','Overhead view of a table with gold chargers'],['6069','garden','Round tables on the lawn under palm trees'],['8653','tables','Table setting with a draped backdrop behind'],['m6','decor','Floral arch on the paved area'],['8646','decor','Floral arch with a bench'],['6075','garden','Red aisle runner across the lawn'],['t1','garden','White stretch tent over the garden'],['6065','decor','Backdrop with roses and floral stands'],['6071','tables','Table set with charger plates and roses'],['6073','garden','Tables and white chairs with palms behind'],['t2','tables','Tent over round tables with a gold centrepiece'],['6047','decor','Bridal shower backdrop on a white rug'],['6074','garden','Garden set-up under a blue sky'],['t3','tables','Table with terracotta napkins under the tent'],['6066','decor','Draped backdrop with sofa'],['6072','tables','Place settings with raspberry napkins'],['t4','tables','Gold centrepiece and terracotta napkins'],['5992','elsewhere','Hilltop terrace ceremony arch overlooking the valley'],['5970','elsewhere','Floral arch with white and navy drapes'],['5974','elsewhere','Ceremony arch and dressed chairs on a white rug'],['5932','elsewhere','Indoor ceremony aisle with floral stands and arch'],['5995','elsewhere','Terrace ceremony set-up with valley view']];
var gal=d.getElementById('gal');
if(gal){
G.forEach(function(g,i){var b=d.createElement('button');b.dataset.c=g[1];b.dataset.i=i;b.setAttribute('aria-label','View photo: '+g[2]);var im=d.createElement('img');im.loading='lazy';im.src='/img/'+g[0]+'.jpg';im.alt=g[2];b.appendChild(im);gal.appendChild(b)});
var vis=G.map(function(_,i){return i}),cur=0,LIM=12,lim=LIM,flt='all',more=d.getElementById('more');
function render(){vis=[];var n=0;[].forEach.call(gal.children,function(c,i){var ok=flt==='all'||c.dataset.c===flt;if(ok)vis.push(i);c.hidden=!(ok&&n<lim);if(ok&&n<lim)n++});more.hidden=n>=vis.length}
d.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){d.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});flt=b.dataset.f;lim=LIM;render()})});
more.addEventListener('click',function(){lim+=LIM;render()});render();
var lb=d.getElementById('lb'),li=d.getElementById('lbImg');
function openLb(i){cur=vis.indexOf(+i);if(cur<0)cur=0;upd();if(!lb.open)lb.showModal()}
function upd(){var g=G[vis[cur]];li.src='/img/'+g[0]+'.jpg';li.alt=g[2];d.getElementById('lbCap').textContent=g[2]+(g[1]==='elsewhere'?' (decoration at another venue)':'');d.getElementById('lbCount').textContent=(cur+1)+' / '+vis.length}
function step(n){cur=(cur+n+vis.length)%vis.length;upd()}
gal.addEventListener('click',function(e){var b=e.target.closest('button');if(b)openLb(b.dataset.i)});
d.getElementById('lbClose').onclick=function(){lb.close()};d.getElementById('lbPrev').onclick=function(){step(-1)};d.getElementById('lbNext').onclick=function(){step(1)};
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
}
// retry any photo that fails to load (patchy mobile data)
d.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'){var n=+(t.dataset.retry||0);if(n<3){t.dataset.retry=n+1;setTimeout(function(){var u=t.getAttribute('src').split('?')[0];t.src=u+'?r='+(n+1)},1200*(n+1))}}},true);
// phone opening photo stack
(function(){var st=d.getElementById('stack');if(!st)return;
var P=[['8645','The garden','A garden wedding set-up with a draped head-table backdrop'],['6046','The shower','Pink sofa and floral backdrop for a bridal shower'],['8632','The wedding table','Draped head-table backdrop with a red aisle runner'],['6069','The lawn','Round tables with white chairs on the lawn under palm trees'],['8650','The aisle','Red aisle through the garden to a draped backdrop']];
P.forEach(function(p,i){var c=d.createElement('div');c.className='sc';c.innerHTML='<img src="/img/'+p[0]+'.jpg" alt="'+p[2]+'" draggable="false"'+(i<2?'':' loading="lazy"')+'><span class="t">'+p[1]+'</span>';st.appendChild(c)});
var cards=[].slice.call(st.children),order=P.map(function(_,i){return i}),tilt=[0,3,-4,5,-3];
function layout(){order.forEach(function(ci,pos){var c=cards[ci];if(c.dataset.fly)return;c.style.zIndex=10-pos;c.style.opacity=pos>3?0:1;c.style.transform='translate('+(pos*7)+'px,'+(pos*9)+'px) rotate('+(pos?tilt[pos]:0)+'deg) scale('+(1-pos*.04)+')'})}
function next(dir){var ci=order.shift(),c=cards[ci];c.dataset.fly=1;c.style.transform='translate('+(dir*340)+'px,-30px) rotate('+(dir*18)+'deg)';c.style.opacity=0;order.push(ci);layout();setTimeout(function(){delete c.dataset.fly;c.style.transition='none';layout();void c.offsetWidth;c.style.transition=''},650)}
layout();var sx=null,paused=false;
st.addEventListener('pointerdown',function(e){sx=e.clientX;paused=true});
st.addEventListener('pointerup',function(e){if(sx===null)return;var dx=e.clientX-sx;sx=null;next(dx<-30?-1:1);setTimeout(function(){paused=false},3000)});
st.addEventListener('pointercancel',function(){sx=null;paused=false});
if(!reduce)setInterval(function(){if(!paused&&scrollY<400&&!d.hidden&&d.body.dataset.pg==='home'&&innerWidth<=900)next(1)},4200);
})();
show();
})();
