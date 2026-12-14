window.jtReady=1;
/* Arriving after the head's 3 s fallback took the js class off: stay out (the page is complete). */
var jtOn=document.documentElement.classList.contains('js');
/* Job Ticket: the site's one script, loaded with defer. Every page is complete without it. */
/* The call stub: up once the hero's call is above the screen (on a short phone it starts below it) while
   no call in <main> is on screen. Positions are read on scroll because an observer reports nothing when a
   jump takes the hero's call from below the screen to above it. First, so a later part's error cannot
   leave it down. */
(function(){var s=document.querySelector('.stub'),cs=document.querySelectorAll('main .calls'),f;
if(!jtOn||!s)return;
if(!cs.length)return s.classList.add('up');
function on(c){var r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight;}
function check(){f=0;s.classList.toggle('up',cs[0].getBoundingClientRect().bottom<0&&![].some.call(cs,on));}
function go(){f=f||requestAnimationFrame(check);}
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);go();})();
/* The Menu tab (b) opens the phone drawer (n.open); widening past 980px closes it. The Trades tab (g, its
   button t): a press toggles its card (.open, aria-expanded follows); closed by a press or Escape under a
   mouse it stays shut (.shut) until the pointer leaves; Escape, a press anywhere outside or focus leaving
   closes it. In the drawer its rows are always shown, so the tab is only their label there: disabled, no
   aria-expanded. A mouse's hover opens the card too (CSS): sx keeps aria-expanded true while it shows.
   A page without the Trades tab keeps its Menu. */
(function(){var d=document,b=d.querySelector('.navburger'),n=d.getElementById('mainnav'),g=n&&n.querySelector('.nav-trades'),
  t=g&&g.querySelector('button'),m=matchMedia('(max-width:980px)'),hv=matchMedia('(hover:hover)');
if(!jtOn||!b||!n)return;
function on(){return n.classList.contains('open');}
function tr(o){if(!g||on())return;var h=g.matches(':hover');g.classList.toggle('open',o);g.classList.toggle('shut',!o&&h);t.setAttribute('aria-expanded',o);}
function sx(h){var c=g.classList;if(!on()&&!m.matches)t.setAttribute('aria-expanded',c.contains('open')||!!h&&hv.matches&&!c.contains('shut'));}
function nb(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
  if(t){g.classList.remove('open');t.disabled=o;o?t.removeAttribute('aria-expanded'):t.setAttribute('aria-expanded',false);}}
function wide(){if(!m.matches&&on())nb(false);}
b.addEventListener('click',function(){nb(!on());});
m.addEventListener?m.addEventListener('change',wide):m.addListener(wide);
d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;
  if(on()){nb(false);b.focus();}
  else if(g&&(g.classList.contains('open')||g.matches(':hover'))){var f=g.contains(d.activeElement);tr(false);if(f)t.focus();}});
if(!g)return;
t.addEventListener('click',function(){tr(!g.classList.contains('open'));});
g.addEventListener('pointerleave',function(){g.classList.remove('shut');});
g.addEventListener('mouseenter',function(){sx(1);});
g.addEventListener('mouseleave',function(){sx(0);});
g.addEventListener('focusin',function(){sx(g.matches(':hover'));});
g.addEventListener('focusout',function(e){var r=e.relatedTarget;if(r&&!g.contains(r))tr(false);sx(g.matches(':hover'));});
d.addEventListener('pointerdown',function(e){if(!g.contains(e.target))tr(false);});})();

/* Arrivals: each paper object does one thing, once, as it comes into view. jobticket.css holds it at
   its start until this gives it the class "in". An object has data-in, or is a child of
   data-in="each"; "load" arrives with the page. Every waiting object above the middle of one that
   comes into view arrives with it, in page order (--i: its place). Fonts first (2.5 s after navigation
   at most); a hidden tab waits. A throw takes the js class off (safe): every page is at rest. */
(function(){var d=document,each=Array.prototype.forEach,now=new Date(),first=[],waiting=[],started,io;
if(!jtOn)return;
function safe(f){return function(x){try{f(x);}catch(e){d.documentElement.classList.remove('js');}};}
/* Today's date in the slip's DATE field (month/day, the visitor's clock): the one figure not in the
   copy. The built HTML never holds it; with scripts off the field stays blank. */
safe(function(){
each.call(d.querySelectorAll('[data-today]'),function(e){e.textContent=(now.getMonth()+1)+'/'+now.getDate();});
each.call(d.querySelectorAll('[data-in]'),function(e){var how=e.getAttribute('data-in');
  if(how==='each')each.call(e.children,function(c){waiting.push(c);});
  else(how==='load'?first:waiting).push(e);});})();
function arrive(e,i){var pin=e.querySelector('.pin');
  /* a pinned card swings about its pin: --d is how far the pin is above the card's middle */
  if(pin)e.style.setProperty('--d',(e.offsetHeight/2-pin.offsetTop-pin.offsetHeight/2)+'px');
  e.style.setProperty('--i',i);e.classList.add('in');setTimeout(rest,3000,e);}
/* Settled, an object leaves the arrivals (hook and class), so a part a narrower layout hid never
   arrives twice; children of data-in="each" leave with the last. Still moving: asked again later
   (at most 8 times more, then it rests anyway). */
var rest=safe(function(e){var p=e.parentNode;
  if((e.jtTry=(e.jtTry||0)+1)<9&&e.getAnimations&&e.getAnimations({subtree:true}).some(function(a){return a.animationName&&a.playState=='running';}))
    return setTimeout(rest,400,e);
  if(p.getAttribute('data-in')!=='each'){e.removeAttribute('data-in');e.classList.remove('in');return;}
  e.jtRest=1;
  if(Array.prototype.every.call(p.children,function(c){return c.jtRest;})){p.removeAttribute('data-in');
    each.call(p.children,function(c){c.classList.remove('in');});}});
var seen=safe(function(entries){var hit=[],line=-1e9,i=0;
  entries.forEach(function(x){var r=x.boundingClientRect;
    if(x.isIntersecting){hit.push(x.target);line=Math.max(line,r.top+r.height/2);}});
  if(!hit.length)return;
  line=Math.min(line,innerHeight);
  waiting=waiting.filter(function(e){var r=e.getBoundingClientRect();
    if(hit.indexOf(e)<0&&(!(r.top<line&&r.bottom>0)||e.closest('details:not([open])')))return true;
    io.unobserve(e);arrive(e,i++);return false;});});
var start=safe(function(){
  if(started)return;
  if(d.hidden){d.addEventListener('visibilitychange',start,{once:true});return;}
  started=1;
  first.forEach(function(e){arrive(e,0);});
  if(!('IntersectionObserver' in window)){waiting.forEach(function(e){arrive(e,0);});return;}
  io=new IntersectionObserver(seen,{rootMargin:'0px 0px -12% 0px'});
  waiting.forEach(function(e){io.observe(e);});});
d.fonts&&d.fonts.ready?d.fonts.ready.then(start,start):start();
setTimeout(start,Math.max(0,2500-performance.now()));})();

/* Touch (jobticket.css draws it). A mouse over loose paper (data-loose) sets --lean. A press moved 6px
   (by touch, sideways: up and down is the scroll) drags it at most about 60px, turned the way it is
   pulled (--dx --dy --dr); let go, it springs back. Pinned paper (data-pinned) turns at most 4 degrees
   about its pin or clip. A press on a link, button or field keeps its tap; a mouse pressed on words
   selects them (it drags paper only from its margins and drawn parts). The hero's light: --lx --ly
   (0 to 1 across each paper). A changed figure on a receipt prints again. */
(function(){var d=document,M=Math,each=Array.prototype.forEach,on;
if(!jtOn||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
function lim(v,m){return M.max(-m,M.min(m,v));}
function set(p,k,v){p.style.setProperty(k,v);}
function put(p,x,y,r){set(p,'--dx',x+'px');set(p,'--dy',y+'px');set(p,'--dr',r+'deg');}
/* whether a point is on a line of words: the text node nearest it, and the point inside its lines */
function onText(x,y){var c=d.caretPositionFromPoint?d.caretPositionFromPoint(x,y):d.caretRangeFromPoint&&d.caretRangeFromPoint(x,y),
    n=c&&(c.offsetNode||c.startContainer),g=d.createRange();
  if(!n||n.nodeType!=3)return 0;
  g.selectNodeContents(n);
  return [].some.call(g.getClientRects(),function(b){return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom;});}
d.addEventListener('pointerover',function(e){var p=e.target.closest&&e.target.closest('[data-loose]'),m;
  if(p){m=getComputedStyle(p).transform.match(/matrix\(([^,]+),([^,)]+)/);set(p,'--lean',(m?lim(M.atan2(m[2],m[1])*-20,.6):0)+'deg');}});
d.addEventListener('pointerdown',function(e){var t=e.target,p=t.closest('[data-loose],[data-pinned]');
  if(on||!p||e.button||t.closest('a,button,input,label,summary,select,textarea')||p.getAnimations().some(function(a){return a.animationName;})||
    e.pointerType=='mouse'&&!t.closest('[aria-hidden]')&&onText(e.clientX,e.clientY))return;
  var x0=e.clientX,y0=e.clientY,id=e.pointerId,go=0,r=p.getBoundingClientRect(),k=p.hasAttribute('data-pinned')&&p.querySelector('.pin,.clip'),
    q=k?k.getBoundingClientRect():r,px=q.left+q.width/2-r.left-r.width/2,py=q.top+q.height/2-r.top-r.height/2,
    gx=x0-r.left-r.width/2-px,gy=y0-r.top-r.height/2-py,types=['pointermove','pointerup','pointercancel'],
    R=k?gx*gx+gy*gy+1:(r.width*r.width+r.height*r.height)/4;
  on=p;
  function mv(e){if(e.pointerId!=id)return;var x=e.clientX-x0,y=e.clientY-y0,n=M.hypot(x,y),s,turn;
    if(e.pointerType=='mouse'&&!e.buttons)return up();   /* the button came up unseen (a menu, another window) */
    if(!go){if(n<6)return;
      if(e.pointerType!='mouse'&&M.abs(y)>M.abs(x))return up();
      go=1;p.classList.add('held');p.setPointerCapture(id);getSelection().removeAllRanges();}
    s=n?60*M.tanh(n/60)/n:0;x*=s;y*=s;
    /* turn: radians the pull gives, about the pin or, for its size, the middle */
    turn=(gx*y-gy*x)/R;
    /* pinned: turning about its middle would carry the pin by (1-cos, sin) of its offset (px,py);
       moving the paper back by that keeps the pin where it is */
    if(k){turn=lim(turn,.07);put(p,px*(1-M.cos(turn))+py*M.sin(turn),py*(1-M.cos(turn))-px*M.sin(turn),turn*57.3);}
    else put(p,x,y,lim(turn*17,2.5));}
  function up(e){if(e&&e.pointerId!=id)return;on=0;
    types.forEach(function(n,i){d.removeEventListener(n,i?up:mv);});
    if(go){p.classList.replace('held','back');put(p,0,0,0);setTimeout(function(){p.classList.remove('back');},450);}}
  types.forEach(function(n,i){d.addEventListener(n,i?up:mv);});});
var h=d.querySelector('.hero-g'),f,pt;
if(h){h.addEventListener('pointermove',function(e){if(e.pointerType!='mouse')return;pt=e;
  f=f||requestAnimationFrame(function(){f=0;if(!pt)return;h.classList.add('lit');
    var ps=h.querySelectorAll('.top-slip,.tick-wrap'),bs=[].map.call(ps,function(p){return p.getBoundingClientRect();});
    each.call(ps,function(p,i){var b=bs[i];
      set(p,'--lx',((pt.clientX-b.left)/b.width).toFixed(3));set(p,'--ly',((pt.clientY-b.top)/b.height).toFixed(3));});});});
  h.addEventListener('pointerleave',function(){pt=0;h.classList.remove('lit');});}
/* the first change after a quiet 250ms prints at once; the last one prints 250ms after it */
var res=d.querySelector('.results'),vs=res?res.querySelectorAll('.value'):[],quiet=0,tm;
function reprint(v){v.jtp=0;v.classList.remove('pr');void v.offsetWidth;v.classList.add('pr');}
each.call(vs,function(v){v.jtv=v.textContent;});
if(res)new MutationObserver(function(){var t=Date.now(),go=t-quiet>250;quiet=t;clearTimeout(tm);
  each.call(vs,function(v){if(v.jtv!=v.textContent){v.jtv=v.textContent;go?reprint(v):v.jtp=1;}});
  tm=setTimeout(function(){each.call(vs,function(v){if(v.jtp)reprint(v);});},250);}).observe(res,{childList:true,subtree:true,characterData:true});})();

/* The walkthrough request (/walkthrough). The link's subject (a tier's carries its tier) fills the
   hidden subject field. A send posts with fetch: accepted, the fields lock, RECEIVED is stamped and the
   sent line takes focus; else (refused, or no answer in 15 s) the failed line shows and takes focus. One
   at a time; a filled honeypot sends nothing. The preview's form (data-preview) sends nothing and acts
   an answer out. */
(function(){var f=document.querySelector('form.request'),busy;
if(!jtOn||!f)return;
var $=function(s){return f.querySelector(s)},b=$('.send'),fail=$('.fail-l'),
  sub=new URLSearchParams(location.search).get('subject');
if(sub)f.elements.subject.value=sub;
f.addEventListener('submit',function(e){e.preventDefault();
  if(busy||$('.hp input').value)return;
  busy=b.disabled=true;fail.hidden=true;
  var ac=window.AbortController&&new AbortController(),t=ac&&setTimeout(function(){ac.abort();},15000);
  (f.hasAttribute('data-preview')?new Promise(function(r){setTimeout(r,600,{ok:1});}):
    fetch(f.getAttribute('action'),{method:'POST',body:new FormData(f),headers:{Accept:'application/json'},signal:ac&&ac.signal}))
  .then(function(r){clearTimeout(t);if(!r.ok)throw r;
    Array.prototype.forEach.call(f.elements,function(x){x.disabled=true;});
    b.hidden=true;$('.stamp').hidden=false;f.classList.add('sent');
    if($('.prev'))$('.prev').hidden=false;
    var s=$('.sent-l');s.hidden=false;s.focus();
    (window.dataLayer=window.dataLayer||[]).push({event:'walkthrough_form_submit'});})
  .catch(function(){clearTimeout(t);fail.hidden=false;busy=b.disabled=false;fail.focus();});});})();

