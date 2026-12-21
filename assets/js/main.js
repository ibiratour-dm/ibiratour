document.getElementById('go').addEventListener('click',function(){
var g=function(i){return document.getElementById(i).value.trim()};
var m='Olá! Vim pelo site da Ibirá Tour.\nServiço: '+g('s');
if(g('d'))m+='\nDestino/interesse: '+g('d');
if(g('t'))m+='\nData: '+g('t');
if(g('n'))m+='\nPassageiros: '+g('n');
window.open('https://api.whatsapp.com/send?phone=5517982255090&text='+encodeURIComponent(m),'_blank','noopener');
});

(function(){
var home=document.getElementById('inicio'),tp=document.getElementById('termas'),T0=document.title,T1='Ibirá Termas Day | Passeio de um dia nas Termas de Ibirá-SP';
document.querySelectorAll('img[data-from]').forEach(function(i){var s=document.querySelector(i.getAttribute('data-from'));if(s)i.src=s.src;});
function route(){
var h='';try{h=decodeURIComponent(location.hash.slice(1));}catch(e){}
var el=h?document.getElementById(h):null;
if(h==='ibira-termas-day'||(el&&tp.contains(el))){home.hidden=true;tp.hidden=false;document.title=T1;if(el&&el!==tp){el.scrollIntoView();}else{window.scrollTo(0,0);}return;}
var was=home.hidden;home.hidden=false;tp.hidden=true;document.title=T0;
if(el){el.scrollIntoView();}else if(was){window.scrollTo(0,0);}
}
window.addEventListener('hashchange',route);route();
var rb=document.getElementById('rgo');
document.querySelectorAll('.mnav a').forEach(function(l){l.addEventListener('click',function(){l.closest('details').open=false;});});
if(rb)rb.addEventListener('click',function(){
var g=function(i){return document.getElementById(i).value.trim();};
var m='Olá! Quero reservar o Ibirá Termas Day.';
if(g('rn'))m+='\nNome: '+g('rn');
var d=g('rd');if(d){var p=d.split('-');m+='\nData desejada: '+p[2]+'/'+p[1]+'/'+p[0];}
if(g('rp'))m+='\nNúmero de pessoas: '+g('rp');
if(g('ro'))m+='\nObservações: '+g('ro');
window.open('https://api.whatsapp.com/send?phone=5517982255090&text='+encodeURIComponent(m),'_blank','noopener');
});
})();

/* ===== animações conforme a navegação ===== */
(function(){
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasIO='IntersectionObserver' in window;
/* 1) revelar elementos ao rolar */
if(!reduce&&hasIO){
var sel='.hero .wrap>div,.head,.svc,.promo,.about>*,.th-grid>*,.inc li,.xp,.zone .wrap>*,.contact>*,.resv>*,.faqw>*,.faqw details,.f-grid>*,.f-bottom';
var els=document.querySelectorAll(sel);
els.forEach(function(el){
var sibs=Array.prototype.filter.call(el.parentNode.children,function(c){return c.matches(sel);});
el.style.setProperty('--d',Math.min(sibs.indexOf(el),5)*90+'ms');
el.classList.add('rv');
});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el);});
}
/* 2) barra de progresso e sombra do cabeçalho */
var bar=document.createElement('div');bar.className='prog';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
var hd=document.querySelector('header'),tick=false;
function onScroll(){tick=false;var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
bar.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0)+')';
if(hd)hd.classList.toggle('scrolled',window.scrollY>8);}
window.addEventListener('scroll',function(){if(!tick){tick=true;window.requestAnimationFrame(onScroll);}},{passive:true});
window.addEventListener('hashchange',onScroll);onScroll();
/* 3) menu: destaca a seção visível */
var links={};
document.querySelectorAll('nav a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
function mark(a){Object.keys(links).forEach(function(k){links[k].removeAttribute('aria-current');});if(a)a.setAttribute('aria-current','true');}
if(hasIO){
var so=new IntersectionObserver(function(es){es.forEach(function(e){var a=links[e.target.id];if(!a)return;
if(e.isIntersecting){mark(a);}else if(a.getAttribute('aria-current')){a.removeAttribute('aria-current');}});},{rootMargin:'-45% 0px -50% 0px'});
['servicos','regiao','origens','contato'].forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s);});
}
function page(){if(location.hash==='#ibira-termas-day'){mark(links['ibira-termas-day']);}else if(links['ibira-termas-day']&&links['ibira-termas-day'].getAttribute('aria-current')){mark(null);}}
window.addEventListener('hashchange',page);page();
})();

/* ===== Rota em Tracejado: SVG path desenhado conforme a rolagem ===== */
(function(){
var NS='http://www.w3.org/2000/svg';
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var uid=0,STEP=3;
function mk(n,a,p){var e=document.createElementNS(NS,n);for(var k in a){e.setAttribute(k,a[k]);}if(p){p.appendChild(e);}return e;}
function Route(main){this.main=main;this.svg=mk('svg',{'class':'rt','aria-hidden':'true','focusable':'false'});main.appendChild(this.svg);this.L=0;}
Route.prototype.build=function(){
var m=this.main;if(m.hidden||!m.offsetHeight){return;}
var sy=window.pageYOffset,mr=m.getBoundingClientRect(),mTop=mr.top+sy,W=m.clientWidth,H=m.offsetHeight;
var wr=m.querySelector('.wrap');if(!wr){return;}
var g=Math.max(10,wr.getBoundingClientRect().left-mr.left);
var w=g>=100?9:Math.max(4.5,4.5+(g-24)/76*4.5);
var a=Math.max(0,Math.min(g/2-w*2.2,100)),xl=g/2,xr=W-g/2;
var secs=[].filter.call(m.children,function(c){return !c.classList.contains('rt')&&c.offsetHeight>0;}).map(function(c){
var r=c.getBoundingClientRect(),cs=getComputedStyle(c),t=r.top+sy-mTop,b=r.bottom+sy-mTop;
return{el:c,top:t,bot:b,ct:t+(parseFloat(cs.paddingTop)||0),cb:b-(parseFloat(cs.paddingBottom)||0)};});
var n=secs.length;if(!n){return;}
var o=m.querySelector('.route circle'),P=[],crosses=[],i0=0,ox,oy,sc=1;
function side(i){return ((i+(o?0:1))%2===1)?xl:xr;}
if(o){
var cr=o.getBoundingClientRect(),sr=o.ownerSVGElement.getBoundingClientRect();
ox=cr.left+cr.width/2-mr.left;oy=cr.top+cr.height/2+sy-mTop;sc=sr.width/520;
P.push([ox,oy]);P.push([ox-18*sc,oy+48*sc]);
var ex=Math.max(xl,Math.min(ox-34*sc,xr));
P.push([ex,Math.max(secs[0].cb,oy+70*sc)+6]);
secs[0].cb=Math.max(secs[0].cb,oy+70*sc);
i0=1;
}
function wob(s,sx){
var y0=s.ct+36,y1=s.cb-36;
if(y1<=y0){P.push([sx,(s.ct+s.cb)/2]);return;}
var k,c=Math.max(1,Math.round((y1-y0)/230));
for(k=0;k<=c;k++){P.push([sx+(k%2?a:-a),y0+(y1-y0)*k/c]);}
}
var i,s,sx;
for(i=i0;i<n;i++){
s=secs[i];sx=side(i);
if(o||i>i0){
var top=(i>0?secs[i-1].cb:0)+6,bot=s.ct-6,mid=(top+Math.max(top,bot))/2;
P.push([W/2,mid]);crosses.push(mid);P.push([sx,Math.max(bot,mid+4)]);
}else{P.push([sx,s.top+24]);}
wob(s,sx);
if(i<n-1){P.push([sx,s.cb+6]);}
}
var last=P[P.length-1];P.push([last[0],secs[n-1].cb-8]);
/* Catmull-Rom -> Bezier */
var d='M'+P[0][0].toFixed(1)+' '+P[0][1].toFixed(1),k,p0,p1,p2,p3;
for(k=0;k<P.length-1;k++){
p0=P[Math.max(0,k-1)];p1=P[k];p2=P[k+1];p3=P[Math.min(P.length-1,k+2)];
var ya=Math.min(p1[1],p2[1]),yb=Math.max(p1[1],p2[1]),c1y=Math.max(ya,Math.min(yb,p1[1]+(p2[1]-p0[1])/6)),c2y=Math.max(ya,Math.min(yb,p2[1]-(p3[1]-p1[1])/6));
d+=' C'+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+' '+c1y.toFixed(1)+','+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+' '+c2y.toFixed(1)+','+p2[0].toFixed(1)+' '+p2[1].toFixed(1);
}
var svg=this.svg;while(svg.firstChild){svg.removeChild(svg.firstChild);}
var id='rt'+(++uid);
svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox','0 0 '+W+' '+H);
var defs=mk('defs',{},svg);
var probe=mk('path',{d:d,fill:'none'},svg);var L=probe.getTotalLength();
var ys=new Float32Array(Math.ceil(L/STEP)+2),mx=-1e9,j,pt;
for(j=0;j<ys.length;j++){pt=probe.getPointAtLength(Math.min(L,j*STEP));mx=Math.max(mx,pt.y);ys[j]=mx;}
svg.removeChild(probe);
var mask=mk('mask',{id:id+'m',maskUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H},defs);
this.mp=mk('path',{d:d,fill:'none',stroke:'#fff','stroke-width':w*6,'stroke-dasharray':L+' '+L,'stroke-dashoffset':L},mask);
var zone=null;secs.forEach(function(q){if(q.el.classList.contains('zone')){zone=q;}});
var da=(w*2.2).toFixed(1)+' '+(w*2).toFixed(1);
var grp=mk('g',{mask:'url(#'+id+'m)'},svg);
if(zone){
var cb=mk('clipPath',{id:id+'b'},defs);
mk('rect',{x:0,y:0,width:W,height:Math.max(0,zone.top)},cb);mk('rect',{x:0,y:zone.bot,width:W,height:Math.max(0,H-zone.bot)},cb);
var cw=mk('clipPath',{id:id+'w'},defs);mk('rect',{x:0,y:zone.top,width:W,height:zone.bot-zone.top},cw);
mk('path',{d:d,'class':'d b','stroke-width':w,'stroke-dasharray':da,'clip-path':'url(#'+id+'b)'},grp);
mk('path',{d:d,'class':'d w','stroke-width':w,'stroke-dasharray':da,'clip-path':'url(#'+id+'w)'},grp);
}else{mk('path',{d:d,'class':'d b','stroke-width':w,'stroke-dasharray':da},grp);}
function lenAt(y){var lo=0,hi=ys.length-1;while(lo<hi){var md=(lo+hi)>>1;if(ys[md]>=y){hi=md;}else{lo=md+1;}}return Math.min(L,lo*STEP);}
this.wps=crosses.map(function(y){return{len:lenAt(y),el:mk('circle',{cx:W/2,cy:y,r:w*1.7,'class':'wp'},svg)};});
var ep=last=P[P.length-1];
this.ring=mk('circle',{cx:ep[0],cy:ep[1],r:Math.min(w*3.2,g/2-1),'class':'ring'},svg);
this.en=mk('circle',{cx:ep[0],cy:ep[1],r:Math.min(w*1.9,g/2-2),'class':'en'},svg);
this.tip=mk('circle',{r:w*1.35,'class':'tip',cx:-50,cy:-50,visibility:'hidden'},svg);
this.path=mk('path',{d:d,fill:'none',stroke:'none'},svg);
this.L=L;this.ys=ys;this.W=W;this.cur=null;this.target=0;
this.update();
};
Route.prototype.calc=function(){
var L=this.L,ys=this.ys;
if(reduce){return L;}
var r=this.main.getBoundingClientRect(),tipY=window.innerHeight*0.7-r.top;
if(window.innerHeight+window.pageYOffset>=document.documentElement.scrollHeight-4){return L;}
if(tipY<=ys[0]){return 0;}
var lo=0,hi=ys.length-1,md;
while(lo<hi){md=(lo+hi)>>1;if(ys[md]>=tipY){hi=md;}else{lo=md+1;}}
if(ys[lo]<tipY){return L;}
var i0=Math.max(0,lo-1),y0=ys[i0],y1=ys[lo],t=y1>y0?(tipY-y0)/(y1-y0):1;
return Math.min(L,(i0+t)*STEP);
};
Route.prototype.apply=function(drawn){
var L=this.L;
this.mp.setAttribute('stroke-dashoffset',(L-drawn).toFixed(2));
this.wps.forEach(function(q){q.el.classList.toggle('on',drawn>=q.len);});
var done=drawn>=L-2;
this.en.classList.toggle('on',done);this.ring.classList.toggle('on',done);
if(reduce||drawn<=1||done){this.tip.setAttribute('visibility','hidden');}
else{var p=this.path.getPointAtLength(drawn);this.tip.setAttribute('cx',p.x.toFixed(1));this.tip.setAttribute('cy',p.y.toFixed(1));this.tip.setAttribute('visibility','visible');}
};
Route.prototype.update=function(){
if(!this.L||this.main.hidden){return;}
var t=this.calc(),me=this;
if(reduce||this.cur===null){this.cur=t;this.target=t;this.apply(t);return;}
this.target=t;
if(!this.raf){
this.raf=window.requestAnimationFrame(function s(){
if(me.cur===null){me.raf=0;return;}
var df=me.target-me.cur;
if(Math.abs(df)<0.35){me.cur=me.target;me.raf=0;me.apply(me.cur);return;}
me.cur+=df*0.5;me.apply(me.cur);me.raf=window.requestAnimationFrame(s);
});
}
};
var routes=[];
['inicio','termas'].forEach(function(id){var m=document.getElementById(id);if(m){routes.push(new Route(m));}});
function buildAll(){routes.forEach(function(r){r.build();});}
function updateAll(){routes.forEach(function(r){r.update();});}
var tm=null;
function later(ms){window.clearTimeout(tm);tm=window.setTimeout(buildAll,ms);}
var tk=false;
window.addEventListener('scroll',function(){if(!tk){tk=true;window.requestAnimationFrame(function(){tk=false;updateAll();});}},{passive:true});
window.addEventListener('resize',function(){later(150);});
window.addEventListener('hashchange',function(){later(80);});
window.addEventListener('load',buildAll);
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(buildAll);}
if('ResizeObserver' in window){var ro=new ResizeObserver(function(){later(120);});routes.forEach(function(r){ro.observe(r.main);});}
buildAll();
})();
