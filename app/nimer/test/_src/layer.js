/* ───────── Bond · additions for review (Dec 20, second pass). Scenes on the app's own screen: the opening, Bond calling,
   the call screen, Bond outside the app, an open document, and a Tasks button beside Search in Messages.
   Bond is never redrawn here: every Bond, large or small, is drawn by the app's own engine. ───────── */
(function(){
 'use strict';
 var MODE=window.QXM||'demo';
 var D=document,W=null,home=null,chip=null,timers=[],ivs=[],raf=0,G=null,TAP=false,BEEP=null,undo=[],LIMK=null;
 function $(s,p){ return (p||D).querySelector(s); }
 function el(t,c,h){ var e=D.createElement(t); if(c)e.className=c; if(h!=null)e.innerHTML=h; return e; }
 function later(f,ms){ var t=setTimeout(f,ms); timers.push(t); return t; }
 function ready(){ W=$('#ch2 .screenwrap'); return W&&$('.qhero')&&$('button[data-act=ccall]')&&$('#footer'); }
 (function wait(){ if(!ready()){ setTimeout(wait,200); return; } setTimeout(boot,700); })();
 /* a small Bond: the engine draws it, alive, at any size */
 function orb(n,c){ return '<div class="fq qe '+(c||'idle')+'" style="width:'+n+'px;height:'+n+'px"><canvas class="qen" aria-hidden="true"></canvas></div>'; }

 function boot(){
  home=el('div',''); home.id='qx-home';
  home.innerHTML='<div class="qx-top"><h1>תוספות</h1><p>על האפליקציה עצמה. כפתור המשימות נמצא בהודעות, ליד החיפוש.</p></div><div class="qx-g"><ul class="qx-w">'
   +[['incall','בונד מתקשר','שיחה נכנסת, עם נושא בלבד'],['call','מסך ההתקשרות','בונד עגול, בלי מילים'],['out','מחוץ לאפליקציה','מסך הנעילה ומסך הבית'],['doc','מסמך פתוח','הקובץ עצמו, עמוד אחרי עמוד'],['net','אין רשת','שום דבר לא הולך לאיבוד'],['limit','החודש בתוכנית נגמר','הרגע בשיחה, והדרך לעמוד המנוי']]
     .map(function(r){ return '<li data-qx="'+r[0]+'">'+orb(26)+'<div><b>'+r[1]+'</b><span>'+r[2]+'</span></div><svg viewBox="0 0 8 14"><path d="M7 1 1 7l6 6"/></svg></li>'; }).join('')
   +'</ul></div><div class="qx-skip" role="button" data-qx="app">לאפליקציה</div>';
  W.appendChild(home);
  chip=el('div','qx-glass'); chip.setAttribute('role','button'); chip.id='qx-chip'; chip.textContent='תוספות'; W.appendChild(chip);
  home.addEventListener('click',function(e){ var r=e.target.closest('[data-qx]'); if(r)show(r.getAttribute('data-qx')); });
  chip.addEventListener('click',goHome);
  if(MODE==='demo')home.classList.add('on'); else { chip.classList.add('on'); chip.textContent='מצבים'; var h1=$('h1',home),pp=$('.qx-top p',home); if(h1)h1.textContent='מצבים'; if(pp)pp.textContent='מה שאי אפשר להגיע אליו בנגיעה: שיחה נכנסת, מחוץ לאפליקציה, אין רשת.'; var sk=$('.qx-skip',home); if(sk)sk.textContent='חזרה לאפליקציה'; }
  if(MODE==='entry'){ var ul=$('.qx-w',home), li=el('li','',orb(26)+'<div><b>כניסה</b><span>מההתחלה</span></div><svg viewBox="0 0 8 14"><path d="M7 1 1 7l6 6"/></svg>'); li.setAttribute('data-qx','entry'); if(ul)ul.insertBefore(li,ul.firstChild); later(function(){ show('entry'); },200); }
  /* day, until the night is designed */
  var day=function(){ try{ if(window.parent&&window.parent.bondTheme)window.parent.bondTheme('day'); }catch(e){} }; day(); setTimeout(day,1200); setTimeout(day,3000);
  tasksBtn(); setInterval(tasksBtn,1500);
  /* a way to open the add-cards page by address, for checking the live examples from a real web address */
  try{ if(/[?&]diag=add/.test(String(window.parent.location.search||''))){ setTimeout(function(){ var t=$('.cnav .qseg.cpro-b')||D.querySelectorAll('.cnav .qseg')[2]; if(t)t.click(); setTimeout(function(){ try{ var f=$('#b2').shadowRoot.querySelector('iframe'); var b=f&&f.contentDocument.querySelector('button.addbtn'); if(b)b.click(); }catch(e){} },2600); },1500); } }catch(e){}
 }

 function voiceTab(){ var b=$('.cnav .qseg[data-m="voice"]'); if(b&&!b.classList.contains('on'))b.click(); }
 function endCall(){ var c=$('.ccall'); if(c){ c.classList.remove('qx-in'); var e=$('.cc-end',c); if(e)e.click(); } }
 function unstyle(){ if(TAP){ D.documentElement.classList.remove('qtap9'); TAP=false; }
  ['.qhero','#footer','.vtopc','.qcap'].forEach(function(s){ var n=$(s); if(!n)return; ['opacity','translate','scale','transition'].forEach(function(p){ n.style.removeProperty(p); }); }); }
 function stop(){ planBack(); ENT=false; aStop(40); timers.forEach(clearTimeout); timers=[]; ivs.forEach(clearInterval); ivs=[]; if(raf){ cancelAnimationFrame(raf); raf=0; } undo.splice(0).forEach(function(f){ try{ f(); }catch(e){} });
  endCall(); [].forEach.call(D.querySelectorAll('.qx-tmp'),function(n){ n.remove(); }); unstyle(); }
 function goHome(){ stop(); home.classList.add('on'); chip.classList.remove('on'); }
 function show(k){ stop(); home.classList.remove('on'); chip.classList.add('on'); var f={open:sOpen,incall:sIn,call:sCall,out:sOut,doc:sDoc,net:sNet,limit:sLimit,entry:sGate}[k]; if(f)f(); }

 /* ═════ 1 · the opening. Two points of light run along the horizon and meet. Where they meet, the screen is pulled in:
    a tunnel of blue lines, and Bond at the far end of it, coming closer until he stands in his place. ═════ */
 function geo(){ var hero=$('.qhero'),c=$('canvas',hero)||hero,sw=W.getBoundingClientRect(),cr=c.getBoundingClientRect(),k=(sw.width/W.offsetWidth)||1;
  var cx=(cr.left-sw.left+cr.width/2)/k,cy=(cr.top-sw.top+cr.height/2)/k,d=cr.width/k,R=d*.385;
  return {cx:cx,cy:cy,R:R,d:d,HZ:cy+R*1.4,w:W.offsetWidth,h:W.offsetHeight}; }
 function sOpen(){
  voiceTab(); chip.classList.remove('on'); if(!D.documentElement.classList.contains('qtap9')){ D.documentElement.classList.add('qtap9'); TAP=true; }
  var hero=$('.qhero'),foot=$('#footer'),top=$('.vtopc'),cap=$('.qcap'),live=$('canvas',hero);
  [foot,top,cap,hero].forEach(function(n){ if(n){ n.style.transition='none'; n.style.opacity='0'; } }); foot.style.translate='0 30px';
  later(function(){
   G=geo(); var dpr=Math.min(3,window.devicePixelRatio||1),cv=el('canvas','qx-tmp qx-cv'); cv.width=G.w*dpr; cv.height=G.h*dpr; W.appendChild(cv);
   var g=cv.getContext('2d'); g.scale(dpr,dpr); g.lineCap='round';
   var T1=1700,TUN=3900,OUT=900,UA=TUN-OUT,t0=performance.now()+450,last=0,shown=false,i,PI2=6.2832;
   var far=Math.hypot(Math.max(G.cx,G.w-G.cx),Math.max(G.cy,G.h-G.cy))+40,RD=G.R*1.5,P=[],RING=[];
   for(i=0;i<420;i++)P.push({a:Math.random()*PI2,z:.04+Math.random()*.96,k:Math.random(),w:.5+Math.random()});
   for(i=0;i<7;i++)RING.push((i+.5)/7);
   function cl(x){ return x<0?0:x>1?1:x; } function ss(a,b,x){ x=cl((x-a)/(b-a)); return x*x*(3-2*x); }
   function frame(now){ var t=now-t0,dt=Math.min(50,now-(last||now)); last=now; g.globalCompositeOperation='source-over'; g.globalAlpha=1; g.clearRect(0,0,G.w,G.h); if(t<0){ raf=requestAnimationFrame(frame); return; }
    if(t<T1){ /* two points of light on the horizon: slow, then rushing at each other */
     var q=Math.pow(t/T1,2.6); [-1,1].forEach(function(kk){ var x0=kk<0?-8:G.w+8,x=x0+(G.cx-x0)*q,tl=30+q*190,gr=g.createLinearGradient(x-kk*tl,0,x,0);
      gr.addColorStop(0,'rgba(28,104,178,0)'); gr.addColorStop(1,'rgba(28,104,178,.95)'); g.strokeStyle=gr; g.lineWidth=1.4; g.beginPath(); g.moveTo(x-kk*tl,G.HZ); g.lineTo(x,G.HZ); g.stroke();
      var rr=9+q*7,rg=g.createRadialGradient(x,G.HZ,0,x,G.HZ,rr); rg.addColorStop(0,'rgba(255,255,255,.98)'); rg.addColorStop(.35,'rgba(110,175,240,.6)'); rg.addColorStop(1,'rgba(110,175,240,0)'); g.fillStyle=rg; g.beginPath(); g.arc(x,G.HZ,rr,0,PI2); g.fill(); });
     raf=requestAnimationFrame(frame); return; }
    var u=t-T1,vy=G.HZ+(G.cy-G.HZ)*ss(0,700,u);
    /* the screen is pulled in: darkness opens from the point where they met */
    var rd0=u*5.4; g.fillStyle='#04070F'; if(rd0<far*1.3){ g.beginPath(); g.arc(G.cx,G.HZ,rd0,0,PI2); g.fill(); g.strokeStyle='rgba(140,200,255,'+((1-rd0/(far*1.3))*.95)+')'; g.lineWidth=3.5; g.stroke(); } else g.fillRect(0,0,G.w,G.h);
    var sp=ss(0,650,u)*(1-.9*ss(UA-900,UA+200,u)),I=ss(0,260,u)*(1-ss(UA,TUN-250,u));
    g.globalCompositeOperation='lighter';
    var gl=g.createRadialGradient(G.cx,vy,0,G.cx,vy,190); gl.addColorStop(0,'rgba(46,139,223,'+(.36*I)+')'); gl.addColorStop(1,'rgba(46,139,223,0)'); g.fillStyle=gl; g.fillRect(0,0,G.w,G.h);
    /* the walls of the tunnel */
    RING.forEach(function(z,ri){ z-=dt/1000*sp*.55*(.25+z); if(z<=.03)z+=.97; RING[ri]=z; var r=26/z; if(r>far)return; g.strokeStyle='rgba(70,150,235,'+(I*.22*cl((1-z)*2.2))+')'; g.lineWidth=.8+(1-z)*2.4; g.beginPath(); g.arc(G.cx,vy,r,0,PI2); g.stroke(); });
    /* light rushing past: slow at the far end, long and fast at the edges */
    P.forEach(function(p){ var dz=dt/1000*sp*.9*(.22+p.z)*p.w,z1=p.z-dz; if(z1<=.02){ p.z=.7+Math.random()*.3; p.a=Math.random()*PI2; return; } p.z=z1;
     var r1=14/z1,r0=14/(z1+dz*(3+9*sp)); if(r0>far||I<=0)return; var al=I*cl((1-z1)*1.6)*(.35+.65*p.k),cs=Math.cos(p.a),sn=Math.sin(p.a);
     g.strokeStyle=(p.k<.68?'rgba(46,139,223,':p.k<.92?'rgba(126,190,255,':'rgba(255,255,255,')+al+')'; g.lineWidth=(.5+(1-z1)*2)*(.6+.5*p.w);
     g.beginPath(); g.moveTo(G.cx+cs*r0,vy+sn*r0); g.lineTo(G.cx+cs*r1,vy+sn*r1); g.stroke(); });
    g.globalCompositeOperation='source-over';
    /* the bang itself */
    if(u<380){ var fa=1-u/380,fr=60+u*3,fg=g.createRadialGradient(G.cx,G.HZ,0,G.cx,G.HZ,fr); fg.addColorStop(0,'rgba(255,255,255,'+fa+')'); fg.addColorStop(.45,'rgba(190,222,255,'+(fa*.7)+')'); fg.addColorStop(1,'rgba(190,222,255,0)'); g.fillStyle=fg; g.beginPath(); g.arc(G.cx,G.HZ,fr,0,PI2); g.fill(); }
    /* the end of the tunnel: daylight, and Bond standing in it. It grows the way something you fly toward grows */
    var rad=1.2*Math.pow(RD/1.2,ss(450,UA,u)),dg;
    if(u<UA){ if(rad>.7){ var hl=g.createRadialGradient(G.cx,vy,rad*.6,G.cx,vy,rad*2.7); hl.addColorStop(0,'rgba(170,215,255,'+(.2+.5*I)+')'); hl.addColorStop(1,'rgba(170,215,255,0)');
       g.globalCompositeOperation='lighter'; g.fillStyle=hl; g.beginPath(); g.arc(G.cx,vy,rad*2.7,0,PI2); g.fill(); g.globalCompositeOperation='source-over';
       dg=g.createRadialGradient(G.cx,vy,0,G.cx,vy,rad); dg.addColorStop(0,'#FFFFFF'); dg.addColorStop(1,'#EDF1F6'); g.fillStyle=dg; g.beginPath(); g.arc(G.cx,vy,rad,0,PI2); g.fill();
       var sz=G.d*rad/RD; if(live&&live.width&&sz>3){ try{ g.drawImage(live,G.cx-sz/2,vy-sz/2,sz,sz); }catch(x){} } } }
    else { /* arriving: the light opens over the whole screen, and what is under it is the app itself */
     if(!shown){ shown=true; hero.style.transition='none'; hero.style.opacity='1'; }
     var k=cl((u-UA)/OUT),hr=RD+(far*1.2-RD)*Math.pow(ss(0,1,k),1.35),hg=g.createRadialGradient(G.cx,vy,Math.max(0,hr-44),G.cx,vy,hr);
     hg.addColorStop(0,'rgba(0,0,0,1)'); hg.addColorStop(1,'rgba(0,0,0,0)'); g.globalCompositeOperation='destination-out'; g.fillStyle=hg; g.beginPath(); g.arc(G.cx,vy,hr,0,PI2); g.fill(); g.globalCompositeOperation='source-over';
     if(k<.25){ g.globalAlpha=1-k*4; dg=g.createRadialGradient(G.cx,vy,0,G.cx,vy,RD); dg.addColorStop(0,'#FFFFFF'); dg.addColorStop(1,'#EDF1F6'); g.fillStyle=dg; g.beginPath(); g.arc(G.cx,vy,RD,0,PI2); g.fill();
      if(live&&live.width){ try{ g.drawImage(live,G.cx-G.d/2,vy-G.d/2,G.d,G.d); }catch(x){} } g.globalAlpha=1; }
     g.strokeStyle='rgba(160,210,255,'+(.55*(1-k))+')'; g.lineWidth=2; g.beginPath(); g.arc(G.cx,vy,hr,0,PI2); g.stroke(); }
    if(u<TUN)raf=requestAnimationFrame(frame); else { raf=0; cv.remove(); later(arrive,350); } }
   raf=requestAnimationFrame(frame);
  },380);
 }
 function say(txt,soft){ var L=$('.qx-line',W); if(!L){ L=el('div','qx-tmp qx-line'); L.style.top=Math.round(G.cy+178)+'px'; W.appendChild(L); }
  var had=L.classList.contains('on'); L.classList.remove('on'); later(function(){ L.textContent=txt; L.classList.toggle('soft',!!soft); if(txt)L.classList.add('on'); },had?400:30); }
 function arrive(){ var foot=$('#footer'),top=$('.vtopc'); [foot,top].forEach(function(n){ if(n){ n.style.transition='opacity 700ms ease, translate 850ms cubic-bezier(.2,.8,.2,1)'; n.style.opacity='1'; n.style.translate='0 0'; } });
  if(MODE==='empty'){ chip.classList.add('on'); later(unstyle,700); return; }
  chip.classList.add('on'); say('Touch Bond',1);
  var hit=el('div','qx-tmp qx-hit'); hit.style.cssText='left:'+(G.cx-G.R-22)+'px;top:'+(G.cy-G.R-22)+'px;width:'+(G.R*2+44)+'px;height:'+(G.R*2+44)+'px'; W.appendChild(hit);
  hit.addEventListener('click',function(){ hit.remove(); say('Oh. There you are.'); later(function(){ say('One person. Mine.'); },2400); later(function(){ say('Hello. I’m Bond.'); },4900); later(function(){ say(''); },8600); }); }

 /* ═════ 2 · Bond calls. Before it is answered the screen says only what it is about, in one word. A call is for the ear:
    once it is answered, and when the person calls Bond, nothing is written on the screen. ═════ */
 function when(on,f){ var n=0; (function w(){ if(!!$('.ccall')===on){ later(f,80); return; } if(++n<60)later(w,50); })(); }
 function dial(f){ voiceTab(); later(function(){ var b=$('button[data-act=ccall]'); if(b)b.click(); when(true,f||function(){}); },260); }
 function sCall(){ dial(); }
 function sIn(){ dial(function(){ var c=$('.ccall'); if(!c)return;
   var ctl=$('.cc-ctl',c), sw=W.getBoundingClientRect(), k=(sw.width/W.offsetWidth)||1, cr=ctl?ctl.getBoundingClientRect():null, y=cr&&cr.height?Math.round((cr.top-sw.top)/k):623;
   c.classList.add('qx-in');
   var top=$('.cc-top',c); if(top)top.appendChild(el('span','qx-tmp qx-sub','מתקשר אליך'));
   c.appendChild(el('div','qx-tmp qx-why','<span class="qx-glass">מנויים</span>'));
   var PH='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
   var row=el('div','qx-tmp qx-ans','<button type="button" class="cc-b qx-yes" aria-label="לענות">'+PH+'<em>לענות</em></button><button type="button" class="cc-b qx-no" aria-label="לא עכשיו">'+PH+'<em>לא עכשיו</em></button>');
   row.style.top=y+'px'; c.appendChild(row);
   $('.qx-no',row).addEventListener('click',goHome);
   $('.qx-yes',row).addEventListener('click',function(){ [].forEach.call(c.querySelectorAll('.qx-tmp'),function(n){ n.remove(); }); endCall(); when(false,function(){ var b=$('button[data-act=ccall]'); if(b)b.click(); }); }); }); }

 /* ═════ 3 · Bond outside the app. On the Lock Screen: a small white Bond among the widgets under the clock, always there;
    the beeper, as it is drawn in Settings, as a Live Activity at the bottom; and a card of ours when something waits for a yes. ═════ */
 function card(text,acts){ return '<div class="qx-n"><div class="qx-pl"><div class="qx-r">'+orb(32)+'<div class="qx-nb"><div class="qx-nh"><b>בונד</b><i>עכשיו</i></div><div class="qx-nt">'+text+'</div></div></div></div>'+(acts?'<div class="qx-acts"><span class="qx-sv" role="button">'+acts[0]+'</span><span class="qx-later" role="button">'+acts[1]+'</span></div>':'')+'</div>'; }
 function sOut(){ var o=el('div','qx-tmp qx-out lk'),tiles='',i; for(i=0;i<16;i++)tiles+=i===5?'<div class="qx-t me">'+orb(46)+'</div>':'<div class="qx-t"></div>';
  o.innerHTML='<div class="qx-pane qx-lock on"><div class="qx-date">יום ראשון, 20 בדצמבר</div><div class="qx-time">9:41</div>'
   +'<div class="qx-wg"><div class="qx-wc">'+orb(40)+'</div><div class="qx-wr"><b>בונד</b><span>אחד מחכה לאישור שלך</span></div></div>'
   +'<div class="qx-stack">'+card('שני מנויים לא נפתחו מאז אוגוסט. לבטל את שניהם?',['לבטל את שניהם','לא עכשיו'])+'</div>'
   +'<div class="qx-beep"></div></div>'
   +'<div class="qx-pane qx-hs"><div class="qx-grid">'+tiles+'</div><div class="qx-dock"><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div></div>'
   +'<div class="qx-ban"><div class="qx-ios"><div class="qx-ic">'+orb(30)+'</div><div class="qx-ib"><div class="qx-ih"><b>בונד</b><i>עכשיו</i></div><p>הטיסה לאתונה ירדה ל־412 ₪. מחכה לאישור שלך.</p></div></div></div></div>'
   +'<div class="qx-seg qx-glass"><i class="on" data-p="lock">מסך נעילה</i><i data-p="hs">מסך הבית</i><i data-p="x">סגירה</i></div>';
  W.appendChild(o); chip.classList.remove('on'); requestAnimationFrame(function(){ o.classList.add('on'); });
  later(function(){ var b=$('.qx-n',o); if(b)b.classList.add('in'); },600);
  o.addEventListener('click',function(e){ var a=e.target.closest('.qx-n .qx-sv,.qx-n .qx-later'); if(!a)return; var n=a.closest('.qx-n'), acts=$('.qx-acts',n);
   if(a.classList.contains('qx-later')){ n.classList.remove('in'); return; }
   acts.innerHTML='<span class="qx-fid"><i><u></u></i><span>Face ID</span></span>';
   try{ $('.qx-fid i',acts).animate([{transform:'scale(1)'},{transform:'scale(.84)'}],{duration:550,iterations:2,direction:'alternate',easing:'ease-in-out'}); }catch(x){}
   later(function(){ acts.remove(); var t=$('.qx-nt',n); if(t)t.textContent='ביטלתי את שניהם.'; var w=$('.qx-wr span',o); if(w)w.textContent='הכול מטופל'; },1180); });
  $('.qx-seg',o).addEventListener('click',function(e){ var b=e.target.closest('[data-p]'); if(!b)return; if(b.getAttribute('data-p')==='x'){ goHome(); return; } var hs=b.getAttribute('data-p')==='hs';
   [].forEach.call(b.parentNode.children,function(x){ x.classList.toggle('on',x===b); });
   $('.qx-lock',o).classList.toggle('on',!hs); $('.qx-hs',o).classList.toggle('on',hs); o.classList.toggle('lk',!hs);
   var ban=$('.qx-ban',o); ban.classList.remove('in'); if(hs)later(function(){ ban.classList.add('in'); },650); });
  beeper($('.qx-beep',o));
 }
 /* the beeper is not redrawn: it is taken, with its own styles, from the Lock Screen row of Settings */
 function beeper(host){ function put(){ if(!BEEP||!host.isConnected)return; var sr=host.attachShadow({mode:'open'}),h='<style>'+BEEP.css+'*::before,*::after{content:none!important;display:none!important}</style>',close='';
   BEEP.chain.forEach(function(c){ h+='<'+c[0]+(c[1]?' id="'+c[1]+'"':'')+(c[2]?' class="'+c[2]+'"':'')+' data-qxr>'; close='</'+c[0]+'>'+close; }); sr.innerHTML=h+BEEP.html+close;
   var RS=['position:static','display:block','background:none','box-shadow:none','border:0','padding:0','margin:0','width:auto','height:auto','min-height:0','max-height:none','overflow:visible','transform:none','opacity:1','inset:auto','backdrop-filter:none','-webkit-backdrop-filter:none','mask:none','-webkit-mask:none','mask-image:none','-webkit-mask-image:none','filter:none','clip-path:none'];
   [].forEach.call(sr.querySelectorAll('[data-qxr],.lkp,.lps'),function(n){ RS.forEach(function(r){ var kv=r.split(':'); n.style.setProperty(kv[0],kv[1],'important'); }); });
   [].forEach.call(sr.querySelectorAll('.lt,.ld,.tap'),function(n){ n.style.setProperty('display','none','important'); });
   var b=$('.bpm',sr),tx=b&&$('b',b); if(!b)return; b.style.setProperty('position','static','important'); b.style.setProperty('margin','0 auto','important'); host.classList.add('on');
   var rest=tx?tx.textContent:'',tell=function(s,ms){ if(!tx)return; tx.textContent=s; later(function(){ tx.textContent=rest; },ms); };
   b.addEventListener('click',function(e){ var k=e.target.closest('.bs span'); if(!k)return; if(k.classList.contains('c')){ show('call'); } else if(k.classList.contains('t'))tell('מקשיב…',2600); else tell('נעצר.',1700); }); }
  if(BEEP){ put(); return; }
  var tab=$('.cnav .qseg.cpro-b')||D.querySelectorAll('.cnav .qseg')[2]; if(tab)tab.click();
  later(function(){ try{ if(window.bdPrefs)window.bdPrefs('settings'); }catch(e){}
   later(function(){ try{ var hostB=$('#b2'),sr=hostB&&hostB.shadowRoot,li=sr&&sr.querySelector('li.lkp'); if(li){ var chain=[],p=li.parentElement; while(p&&p.nodeType===1){ chain.unshift([p.tagName.toLowerCase(),p.id||'',typeof p.className==='string'?p.className:'']); p=p.parentElement; }
      BEEP={css:[].map.call(sr.querySelectorAll('style'),function(s){ return s.textContent; }).join('\n'),chain:chain,html:li.outerHTML}; var bk=sr.querySelector('#st .bk'); if(bk)bk.click(); } }catch(e){}
    voiceTab(); put(); },900); },900);
 }

 /* ═════ 4 · an open document is the file itself: its own pages, one after the other, as they were written.
    Bond's part is only around it: which page you are on, and the bar to ask, share and more. ═════ */
 function sDoc(){ var C=[['מהות ההסכם','המשכיר משכיר בזה לשוכר, והשוכר שוכר בזה מהמשכיר, את הדירה שברחוב דיזנגוף בתל אביב, בשכירות בלתי מוגנת, לתקופה ובתנאים המפורטים בהסכם זה.'],['תקופת השכירות','תקופת השכירות היא שנים עשר חודשים, מיום 1 בינואר 2026 ועד יום 31 בדצמבר 2026.'],['דמי השכירות','דמי השכירות החודשיים יהיו 4,800 ₪, וישולמו בראשון לכל חודש, מראש, בהעברה בנקאית לחשבון המשכיר.'],['מטרת השכירות','השוכר מתחייב להשתמש בדירה למטרת מגורים בלבד, ולשמור עליה במצב טוב ותקין במשך כל תקופת השכירות.'],['הארכת ההסכם','השוכר רשאי לבקש את הארכת ההסכם לתקופה נוספת, בהודעה בכתב שתימסר למשכיר עד יום 1 בנובמבר 2026.'],['פיקדון','להבטחת התחייבויותיו יפקיד השוכר פיקדון בגובה שלושה חודשי שכירות. הפיקדון יוחזר בתוך 30 יום מתום התקופה.'],['תיקונים','תיקונים הנובעים מבלאי סביר יחולו על המשכיר. תיקונים הנובעים משימוש יחולו על השוכר.'],['תשלומים שוטפים','השוכר יישא בתשלומי ארנונה, חשמל, מים, גז וועד בית במשך כל תקופת השכירות.'],['החזרת הדירה','בתום התקופה יחזיר השוכר את הדירה כשהיא פנויה מכל אדם וחפץ, ובמצב שבו קיבל אותה.']];
  function cl(a,b){ var h='',i; for(i=a;i<b;i++)h+='<h4>'+(i+1)+'. '+C[i][0]+'</h4><p>'+C[i][1]+'</p>'; return h; }
  var pages=['<h3>הסכם שכירות בלתי מוגנת</h3><p class="c">שנערך ונחתם בתל אביב ביום 2 בינואר 2026</p><p><b>בין:</b> יעקב שטרן, ת״ז ‎•••‎, להלן ״המשכיר״<br><b>לבין:</b> דני לוי, ת״ז ‎•••‎, להלן ״השוכר״</p>'+cl(0,3),cl(3,6),cl(6,9),
   '<h4>10. חתימות</h4><p>ולראיה באו הצדדים על החתום:</p><div class="sg"><div><svg viewBox="0 0 120 40"><path d="M6 28c10-18 16-20 20-8s8 6 14-4 10-8 14 2 12 10 22-6 14-6 20 8 12 2 18-2"/></svg><span>המשכיר</span></div><div><svg viewBox="0 0 120 40"><path d="M8 24c8-14 18-18 22-6s-6 16 4 10 12-20 20-10 6 12 16 4 14-12 20-2 10 6 20-2"/></svg><span>השוכר</span></div></div>'];
  var d=el('div','qx-tmp qx-pdf'); d.innerHTML='<div class="qx-ph"><b>חוזה שכירות</b><span>קובץ · 4 עמודים · תיקיית בית</span></div>'
   +'<div class="qx-dfr"><div class="qx-sc">'+pages.map(function(p,i){ return '<div class="qx-pg">'+p+'<i>'+(i+1)+'</i></div>'; }).join('')+'</div><div class="qx-pn">1 / 4</div></div>'
   +'<div class="qx-bar qx-glass"><div class="ask">'+orb(24)+'<span>לשאול את בונד על המסמך</span></div><b aria-label="שיתוף"><svg viewBox="0 0 24 24"><path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5v7.5h12v-7.5"/></svg></b><b aria-label="עוד"><svg viewBox="0 0 24 24"><path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/></svg></b></div>';
  W.appendChild(d); requestAnimationFrame(function(){ d.classList.add('on'); });
  var sc=$('.qx-sc',d),pn=$('.qx-pn',d); sc.addEventListener('scroll',function(){ var ps=sc.querySelectorAll('.qx-pg'),mid=sc.scrollTop+sc.clientHeight*.4,n=1; [].forEach.call(ps,function(p,i){ if(p.offsetTop<=mid)n=i+1; }); pn.textContent=n+' / '+ps.length; }); }

 /* ═════ 5 · Tasks, beside Search in Messages. It opens the Tasks window the app already has, and adds the one group
    that was missing there: what Bond does again and again. ═════ */
 function tasksBtn(){ var lens=$('#tc-lens'),sb=lens&&$('.tc-icon',lens); var dt9=$('#qx-tk .qx-dot'); if(dt9)dt9.style.display=(window.QXFL||MODE==='empty')?'none':''; if(lens){ var open=lens.getBoundingClientRect().width>120, tk=$('#qx-tk'); lens.classList.toggle('qx-pair',!!tk&&!open); if(tk){ tk.style.display=open?'none':''; tk.style.left='48px';
    var bg=$('#qx-pbg',lens); if(!bg){ bg=el('i',''); bg.id='qx-pbg'; bg.style.cssText='position:absolute;top:0;left:0;width:92px;height:42px;border-radius:21px;pointer-events:none;background:rgba(255,255,255,.07);-webkit-backdrop-filter:blur(10px) saturate(1.3);backdrop-filter:blur(10px) saturate(1.3);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.65),inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(255,255,255,.45),inset 0 -12px 16px -14px rgba(24,21,15,.1),0 8px 18px -12px rgba(20,30,50,.35)'; bg.innerHTML='<u style="position:absolute;top:11px;left:46px;width:.5px;height:20px;background:rgba(24,21,15,.18)"></u>'; lens.insertBefore(bg,lens.firstChild); }
    bg.style.display=open?'none':''; } } if(!sb||$('#qx-tk'))return; if(getComputedStyle(lens).position==='static')lens.style.position='relative';
  var b=D.createElement('button'); b.type='button'; b.id='qx-tk'; b.className='tc-icon'; b.setAttribute('aria-label','משימות');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 7H19M10.5 12H19M10.5 17H19"/><path d="m4.6 7 1.3 1.3L8 6.2M4.6 12l1.3 1.3L8 11.2"/><circle cx="6.2" cy="17" r="1.2"/></svg><i class="qx-dot"></i>';
  b.style.position='absolute'; b.style.top='0px'; b.style.left='50px'; lens.appendChild(b);
  b.addEventListener('click',function(e){ e.stopPropagation(); e.preventDefault(); tasks(); }); }
 function tasks(){ if($('.qx-tasks'))return; var empty=(MODE==='empty'), t=el('div','qx-tmp qx-tasks');
    var row=function(x){ return '<li><div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'+(x[2]?'<em class="qx-st'+(x[3]?' '+x[3]:'')+'">'+x[2]+'</em>':'')+'</li>'; };
    var list=function(rows){ return '<ul class="qx-w">'+rows.map(row).join('')+'</ul>'; };
    var grp=function(n,inner){ return '<p class="qx-gl">'+n+'</p><div class="qx-g">'+inner+'</div>'; };
    var head='<div class="qx-bk" role="button" aria-label="חזרה"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg></div><div class="qx-top"><h1>משימות</h1></div>';
    if(empty){ t.innerHTML=head+'<p class="qx-none">עוד אין משימות. כל מה שתבקש מבונד יופיע כאן.</p>'; }
    else {
      var need=window.QXFL?'':grp('מחכה לך','<div class="qx-w qx-need"><div class="qx-nr"><b>הטיסה לאתונה</b><span>חמישי 06:40 · ₪412</span></div></div><div class="qx-acts"><span class="qx-sv" role="button" data-qa="ok">לאשר</span><span class="qx-later" role="button" data-qa="no">לא עכשיו</span></div>');
      var hold=[['מקום בטיסה לליסבון','שמור עד הערב','בטיפול','go'],['מחיר הטיסה לליסבון','אעדכן כשיירד מתחת ל־₪1,000','עוקב'],['ת״א 125','אעדכן אם יירד ב־3%','עוקב'],['קניות שבועיות','כל חמישי 17:00 · עד ₪600','קבוע'],['בריף בוקר','ראשון עד חמישי 07:30','קבוע']];
      if(window.QXFL)hold.unshift(['הטיסה לאתונה','מזמין עכשיו','בטיפול','go']);
      var done=[['תור לרופא שיניים','נקבע לחמישי 16:30'],['השיחה של 14:00','עברה למחר'],['הפרחים לנועה','הוזמנו, יגיעו בשישי עד 11:00']];
      var hist=[['אתמול',[['חשבון החשמל','שולם · ₪418'],['היוגה של שלישי','עברה לרביעי'],['אינסטלטור','נקבע לרביעי 10:00']]],['השבוע',[['4 חשבונות','שולמו בזמן · ₪1,240'],['2 תורים','הוזזו בלי עמלות'],['הקניות הקבועות','הוזמנו לחמישי']]]];
      t.innerHTML=head+need+grp('בונד מחזיק',list(hold))+grp('בוצע היום',list(done))
        +'<p class="qx-gl"></p><div class="qx-g"><ul class="qx-w"><li class="qx-all" role="button" aria-expanded="false"><div><b>כל מה שבונד עשה</b></div><svg viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg></li></ul><div class="qx-hist" hidden>'+hist.map(function(h){ return '<p class="qx-hd">'+h[0]+'</p><ul class="qx-w">'+h[1].map(row).join('')+'</ul>'; }).join('')+'</div></div>';
    }
    W.appendChild(t); requestAnimationFrame(function(){ t.classList.add('on'); });
    $('.qx-bk',t).addEventListener('click',function(){ t.remove(); });
    t.addEventListener('click',function(e){ var a=e.target.closest('[data-qa]'), all=e.target.closest('.qx-all');
      if(all){ var h=$('.qx-hist',t), open=h.hasAttribute('hidden'); if(open)h.removeAttribute('hidden'); else h.setAttribute('hidden',''); all.setAttribute('aria-expanded',open?'true':'false'); all.classList.toggle('open',open); if(open)setTimeout(function(){ try{ t.scrollTo({top:t.scrollHeight,behavior:'smooth'}); }catch(x){} },60); return; }
      if(!a)return; var g=a.closest('.qx-g'), acts=$('.qx-acts',g);
      if(a.getAttribute('data-qa')==='no'){ var l=g.previousElementSibling; g.remove(); if(l)l.remove(); return; }
      acts.innerHTML='<span class="qx-fid"><i><u></u></i><span>Face ID</span></span>';
      try{ $('.qx-fid i',acts).animate([{transform:'scale(1)'},{transform:'scale(.84)'}],{duration:550,iterations:2,direction:'alternate',easing:'ease-in-out'}); }catch(x){}
      setTimeout(function(){ window.QXFL=1; t.remove(); tasks(); tasksBtn(); },1180); }); }

  /* no network: this is Bond's place. He stands still, without his colour, and the line under him says it. A touch brings the network back. */
 function sNet(){ voiceTab();
  later(function(){ var hero=$('.qhero'), fq=hero&&$('.fq',hero), live=fq&&$('canvas',fq), cap=$('.qcap'), H=D.documentElement; if(!fq||!live)return;
   G=geo(); if(cap)cap.style.opacity='0'; fq.classList.remove('coff');
   H.classList.add('qxnet'); fq.classList.add('qx-offl');
   var still=null, back=function(){ if(still){ still.remove(); still=null; } live.style.visibility=''; fq.classList.remove('qx-offl'); H.classList.remove('qxnet'); if(cap)cap.style.opacity=''; };
   undo.push(back);
   later(function(){ try{ still=D.createElement('canvas'); still.className='qx-still'; still.width=live.width; still.height=live.height; still.getContext('2d').drawImage(live,0,0); fq.appendChild(still); live.style.visibility='hidden'; }catch(e){ still=null; } },950);
   var hit=el('div','qx-tmp qx-hit'); hit.style.cssText='left:'+(G.cx-G.d/2)+'px;top:'+(G.cy-G.d/2)+'px;width:'+G.d+'px;height:'+G.d+'px'; W.appendChild(hit);
   hit.addEventListener('click',function(){ hit.remove(); back(); });
  },320); }

 /* the month's use is done: Bond says it in the conversation, and the plan page shows it. What "ended" means is still to be decided */
 function sLimit(){ var tb=$('.cnav .qseg[data-m="text"]'); if(tb&&!tb.classList.contains('on'))tb.click();
  later(function(){ var log=null; [].forEach.call(D.querySelectorAll('.chatlog'),function(l){ if(l.getBoundingClientRect().height>40)log=l; }); if(!log)return;
   var m=el('div','cmr qrtl qx-tmp qx-chat','<span class="cmo">'+orb(24)+'</span><div class="cb q">החודש בתוכנית נגמר. מה שכבר רץ מסתיים כרגיל.<div class="qx-acts qx-lim"><span class="qx-sv" role="button">לראות את המנוי</span></div></div>');
   var put=function(){ var lg=null; [].forEach.call(D.querySelectorAll('.chatlog'),function(l){ if(l.getBoundingClientRect().height>40)lg=l; }); if(!lg)return; if(m.parentNode===lg&&!m.nextElementSibling)return; lg.appendChild(m); try{ var bd=$('#c2body'); if(bd)bd.scrollTop=bd.scrollHeight; m.scrollIntoView({block:'end'}); }catch(e){} };
   put(); ivs.push(setInterval(put,250)); /* the conversation redraws itself while it plays: Bond's line stays the last one */
   $('.qx-sv',m).addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation();
    try{ if(window.QXPLAN&&!LIMK){ LIMK={keep:window.QXPLAN(),seen:false}; window.QXPLAN({tier:'bond',use:1,seenEnd:1}); } }catch(x){}
    var tab=$('.cnav .qseg.cpro-b')||D.querySelectorAll('.cnav .qseg')[2]; if(tab)tab.click();
    later(function(){ try{ window.bdPrefs('settings'); }catch(x){} later(function(){ try{ var r=$('#b2').shadowRoot.querySelector('#st li[data-si=plan]'); if(r)r.click(); }catch(x){} },700); },900); });
  },900); }
 function planBack(){ if(!LIMK)return; try{ window.QXPLAN(LIMK.keep); }catch(x){} LIMK=null; }

 /* ═════ the entry (a file of its own). The phone's Home Screen; a touch on Bond's icon opens the app.
    The Voice screen's own background stays for the whole of it. Two points of light run along the horizon and meet.
    Where they meet everything is pulled in: thin blue lines, and with them the noise of a life handled alone, line after line,
    thicker and thicker. Then nothing. Bond is there. He looks left, right, up, and at you. "Sorry I'm late." ═════ */
 var ENT=false, AC=null, AOUT=null, ANODES=[];
 var NOISE=['שיחתך חשובה לנו','אנא המתן','מיקומך בתור: 14','כל הנציגים עסוקים כעת','להמשך הקש 1','הסיסמה שגויה','נסה שוב מאוחר יותר','קוד אימות נשלח אליך','אשר שאינך רובוט','החיבור פג. התחבר מחדש','המנוי חודש אוטומטית','יש לעדכן את פרטי האשראי','התור הפנוי הבא: בעוד 3 שבועות','לחזרה לתפריט הקש כוכבית','הטופס לא נשלח','נציג יחזור אליך בהקדם','תנאי השימוש עודכנו','לא ניתן להשלים את הפעולה','זמן המתנה משוער: 41 דקות'];
 function aStart(){ try{ var Ctx=window.AudioContext||window.webkitAudioContext; if(!Ctx)return; AC=AC||new Ctx(); if(AC.state==='suspended')AC.resume(); var comp=AC.createDynamicsCompressor(); AOUT=AC.createGain(); AOUT.gain.value=.5; AOUT.connect(comp); comp.connect(AC.destination); }catch(e){ AC=null; AOUT=null; } }
 function aStop(ms){ if(!AC||!AOUT)return; try{ var t=AC.currentTime, o=AOUT; o.gain.cancelScheduledValues(t); o.gain.setValueAtTime(o.gain.value,t); o.gain.linearRampToValueAtTime(0,t+(ms||60)/1000); var ns=ANODES.splice(0); setTimeout(function(){ ns.forEach(function(n){ try{ n.stop(); }catch(e){} }); try{ o.disconnect(); }catch(e){} },(ms||60)+90); AOUT=null; }catch(e){} }
 function aTone(f,at,dur,vol,type,f2,dest){ if(!AC||!AOUT)return; try{ var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at; o.type=type||'sine'; o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.03,dur*.25)); g.gain.exponentialRampToValueAtTime(.0001,t+dur); o.connect(g); g.connect(dest||AOUT); o.start(t); o.stop(t+dur+.05); ANODES.push(o); }catch(e){} }
 function aNoise(at,dur,v0,v1,f0,f1){ if(!AC||!AOUT)return; try{ var len=Math.max(1,Math.floor(AC.sampleRate*dur)),buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0),i; for(i=0;i<len;i++)d[i]=Math.random()*2-1; var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+at; s.buffer=buf; fl.type='bandpass'; fl.Q.value=.7; fl.frequency.setValueAtTime(f0,t); fl.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(Math.max(.0001,v0),t); g.gain.exponentialRampToValueAtTime(Math.max(.0001,v1),t+dur*.92); g.gain.exponentialRampToValueAtTime(.0001,t+dur); s.connect(fl); fl.connect(g); g.connect(AOUT); s.start(t); ANODES.push(s); }catch(e){} }
 /* what Bond heard from far away: two notes drawing near, the meeting, and then the line that never answers */
 function aScore(dots,tun){ if(!AC||!AOUT)return; try{ var tb=dots, i, t;
   aTone(196,.05,dots,.05,'sine',294); aTone(392,.05,dots,.05,'sine',294);
   aTone(120,tb,1.2,.5,'sine',36); aNoise(tb,.7,.3,.01,420,90);
   aNoise(tb+.15,tun-.2,.012,.2,180,2600);
   var ph=AC.createBiquadFilter(), pg=AC.createGain(), t0=AC.currentTime+tb; ph.type='bandpass'; ph.frequency.value=1100; ph.Q.value=.85; pg.gain.setValueAtTime(.0001,t0); pg.gain.exponentialRampToValueAtTime(.9,t0+tun*.8); ph.connect(pg); pg.connect(AOUT);
   var CH=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[293.7,349.2,440,523.3],[196,246.9,293.7,349.2]], st=.288, n=Math.floor((tun-1)/st);
   for(i=0;i<n;i++){ var c=CH[Math.floor(i/8)%4]; aTone(c[i%4]*(i%8>3?2:1),tb+.9+i*st,.5,.16,'triangle',0,ph); }
   var DT=[[697,1209],[770,1336],[852,1477],[941,1336],[697,1477],[770,1209]];
   for(i=0,t=tb+2.2;t<tb+tun-.3;i++){ var p=DT[i%6]; aTone(p[0],t,.09,.07,'sine',0,ph); aTone(p[1],t,.09,.07,'sine',0,ph); t+=Math.max(.16,1.25-(t-tb)/tun*1.2); }
   for(t=tb+tun*.45;t<tb+tun-.3;t+=1){ aTone(400,t,.5,.07,'sine',0,ph); }
   for(i=0,t=tb+tun*.4;t<tb+tun-.2;i++){ aTone([1318,1568,1760,2093][i%4],t,.14,.05,'sine'); t+=Math.max(.11,.8-(t-tb)/tun*.75); }
   [tun*.55,tun*.55+.3,tun*.8,tun*.8+.3].forEach(function(x){ aTone(160,tb+x,.22,.08,'square'); });
  }catch(e){} }

 function sGate(){ ENT=true; voiceTab(); chip.classList.remove('on');
  var tiles='',i; for(i=0;i<16;i++)tiles+=i===5?'<div class="qx-t me" role="button" aria-label="בונד">'+orb(46)+'</div>':'<div class="qx-t"></div>';
  var o=el('div','qx-tmp qx-gate','<div class="qx-grid">'+tiles+'</div><div class="qx-dock"><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div></div>');
  W.appendChild(o);
  $('.qx-t.me',o).addEventListener('click',function(){ if(o.classList.contains('go'))return; aStart(); o.classList.add('go'); later(function(){ o.remove(); },620); sEntry(); }); }

 function sEntry(){ ENT=true; voiceTab(); chip.classList.remove('on'); if(!D.documentElement.classList.contains('qtap9')){ D.documentElement.classList.add('qtap9'); TAP=true; }
  var hero=$('.qhero'),foot=$('#footer'),top=$('.vtopc'),cap=$('.qcap'),fq=$('.fq',hero),live=$('canvas',hero);
  [foot,top,cap,hero].forEach(function(n){ if(n){ n.style.transition='none'; n.style.opacity='0'; } }); foot.style.translate='0 30px';
  ivs.push(setInterval(function(){ if(fq)fq.classList.remove('coff'); },150));
  later(function(){
   G=geo(); var dpr=Math.min(3,window.devicePixelRatio||1),cv=el('canvas','qx-tmp qx-cv qx-ecv'); cv.width=G.w*dpr; cv.height=G.h*dpr; W.appendChild(cv);
   cv.setAttribute('dir','rtl'); var g=cv.getContext('2d'); g.scale(dpr,dpr); g.lineCap='round';
   var T1=2700,TUN=12400,OUT=650,UA=TUN-OUT,t0=performance.now()+350,last=0,shown=false,i,PI2=6.2832;
   var far=Math.hypot(Math.max(G.cx,G.w-G.cx),Math.max(G.cy,G.h-G.cy))+40,RD=G.R*1.5,P=[],RING=[],TX=[],nextTx=900,nTx=0;
   for(i=0;i<170;i++)P.push({a:Math.random()*PI2,z:.04+Math.random()*.96,k:Math.random(),w:.5+Math.random()});
   for(i=0;i<6;i++)RING.push((i+.5)/6);
   aScore(.35+T1/1000,UA/1000);
   function cl(x){ return x<0?0:x>1?1:x; } function ss(a,b,x){ x=cl((x-a)/(b-a)); return x*x*(3-2*x); }
   cv.style.pointerEvents='auto'; cv.addEventListener('click',function(){ var now=performance.now(); if(now-t0<T1+UA-200){ t0=now-(T1+UA-200); aStop(60); } });
   function frame(now){ var t=now-t0,dt=Math.min(50,now-(last||now)); last=now; g.setTransform(dpr,0,0,dpr,0,0); g.globalAlpha=1; g.clearRect(0,0,G.w,G.h); if(t<0){ raf=requestAnimationFrame(frame); return; }
    if(t<T1){ /* two points of light on the horizon: slow, then rushing at each other */
     var q=Math.pow(t/T1,2.6); [-1,1].forEach(function(kk){ var x0=kk<0?-8:G.w+8,x=x0+(G.cx-x0)*q,tl=30+q*190,gr=g.createLinearGradient(x-kk*tl,0,x,0);
      gr.addColorStop(0,'rgba(28,104,178,0)'); gr.addColorStop(1,'rgba(28,104,178,.95)'); g.strokeStyle=gr; g.lineWidth=1.5; g.beginPath(); g.moveTo(x-kk*tl,G.HZ); g.lineTo(x,G.HZ); g.stroke();
      var rr=10+q*8,rg=g.createRadialGradient(x,G.HZ,0,x,G.HZ,rr); rg.addColorStop(0,'rgba(255,255,255,1)'); rg.addColorStop(.3,'rgba(46,139,223,.75)'); rg.addColorStop(1,'rgba(46,139,223,0)'); g.fillStyle=rg; g.beginPath(); g.arc(x,G.HZ,rr,0,PI2); g.fill(); });
     raf=requestAnimationFrame(frame); return; }
    var u=t-T1,vy=G.HZ+(G.cy-G.HZ)*ss(0,800,u),prog=cl(u/UA);
    if(u<320){ var sh=(1-u/320)*5; g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh); }
    var sp=(.25+1.05*ss(0,UA*.75,u))*(1-.96*ss(UA-1300,UA,u)),I=ss(0,300,u)*(1-ss(UA-500,UA,u));
    /* the meeting itself: light, and a ring that runs to the edges */
    var rad=1.2*Math.pow(RD/1.2,ss(500,UA,u)),rin=Math.max(30,rad*1.2);
    if(u<600){ var fa=1-u/600,fr=26+u*.8,fg=g.createRadialGradient(G.cx,G.HZ,0,G.cx,G.HZ,fr); fg.addColorStop(0,'rgba(255,255,255,'+fa+')'); fg.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=fg; g.beginPath(); g.arc(G.cx,G.HZ,fr,0,PI2); g.fill();
     g.strokeStyle='rgba(30,111,184,'+(fa*.7)+')'; g.lineWidth=.5+fa*2.2; g.beginPath(); g.arc(G.cx,G.HZ,u*1.9,0,PI2); g.stroke(); }
    /* the pull: thin lines of his own blue, slow far away, long and fast at the edges */
    RING.forEach(function(z,ri){ z-=dt/1000*sp*.5*(.25+z); if(z<=.03)z+=.97; RING[ri]=z; var r=24/z; if(r>far||r<rin)return; g.strokeStyle='rgba(30,111,184,'+(I*.16*cl((1-z)*2.2))+')'; g.lineWidth=.5+(1-z)*1.2; g.beginPath(); g.arc(G.cx,vy,r,0,PI2); g.stroke(); });
    P.forEach(function(p){ var dz=dt/1000*sp*.85*(.22+p.z)*p.w,z1=p.z-dz; if(z1<=.02){ p.z=.7+Math.random()*.3; p.a=Math.random()*PI2; return; } p.z=z1;
     var r1=14/z1,r0=14/(z1+dz*(3+9*sp)); if(r0>far||I<=0||r1<rin)return; if(r0<rin)r0=rin; var al=I*cl((1-z1)*1.6)*(.2+.38*p.k),cs=Math.cos(p.a),sn=Math.sin(p.a);
     g.strokeStyle=(p.k<.7?'rgba(28,104,178,':'rgba(96,160,228,')+al+')'; g.lineWidth=(.4+(1-z1)*1.15)*(.6+.5*p.w);
     g.beginPath(); g.moveTo(G.cx+cs*r0,vy+sn*r0); g.lineTo(G.cx+cs*r1,vy+sn*r1); g.stroke(); });
    /* the noise of a life handled alone: it comes at you line by line, thicker and thicker, and then all of it is gone at once */
    if(u>nextTx&&u<UA-250){ TX.push({s:NOISE[nTx%NOISE.length],up:nTx%2?1:-1,x:((nTx*37)%130)-65,t:u,life:2500-1350*prog}); nTx++; nextTx=u+150+850*Math.pow(1-prog,1.7); }
    if(u<UA){ g.textAlign='center'; g.textBaseline='middle'; try{ g.direction='rtl'; }catch(x){}
     for(i=TX.length-1;i>=0;i--){ var k=TX[i],e=(u-k.t)/k.life; if(e>=1){ TX.splice(i,1); continue; } var ty=vy+k.up*(rin+330*Math.pow(e,2)),al2=(e<.15?e/.15:1)*(1-ss(.6,1,e))*.56*cl((Math.min(ty,G.h-ty)-12)/60);
      if(al2<=.004)continue; g.font='500 '+(8+15*Math.pow(e,1.25)).toFixed(1)+'px QHeb,-apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif'; g.fillStyle='rgba(24,21,15,'+al2.toFixed(3)+')'; g.fillText(k.s,G.cx+k.x*(.25+.75*e),ty); } }
    /* Bond at the far end, growing the way something you fly toward grows */
    if(u<UA){ var sz=G.d*rad/RD; if(live&&live.width&&sz>2.5){ g.globalAlpha=cl((sz-2.5)/6); try{ g.drawImage(live,G.cx-sz/2,vy-sz/2,sz,sz); }catch(x){} g.globalAlpha=1; } }
    else { if(!shown){ shown=true; aStop(60); hero.style.transition='opacity .5s ease'; hero.style.opacity='1'; }
     var ko=cl((u-UA)/OUT); g.globalAlpha=1-ko; if(live&&live.width){ try{ g.drawImage(live,G.cx-G.d/2,vy-G.d/2,G.d,G.d); }catch(x){} } g.globalAlpha=1; }
    if(u<TUN)raf=requestAnimationFrame(frame); else { raf=0; cv.remove(); later(arriveEntry,500); } }
   raf=requestAnimationFrame(frame);
  },380); }

 function arriveEntry(){ var hero=$('.qhero'),fq=$('.fq',hero),foot=$('#footer'),top=$('.vtopc');
  var speak=function(ms){ if(!fq)return; fq.classList.add('speak'); later(function(){ fq.classList.remove('speak'); },ms||1100); };
  var look=function(at,tr,sc){ later(function(){ hero.style.translate=tr; hero.style.scale=sc||'1'; },at); };
  hero.style.transition='translate .5s cubic-bezier(.3,.1,.2,1), scale .9s cubic-bezier(.3,.1,.2,1), opacity .5s ease';
  /* where am I: left, right, up. And then: you */
  look(500,'-30px 0'); look(1500,'30px 0'); look(2500,'0 -18px'); look(3350,'0 0','1.06');
  later(function(){ say('Sorry I’m late.'); speak(1000); },4900);
  later(function(){ say('What did I miss?'); speak(1000); hero.style.scale='1';
   [foot,top].forEach(function(n){ if(n){ n.style.transition='opacity 700ms ease, translate 850ms cubic-bezier(.2,.8,.2,1)'; n.style.opacity='1'; n.style.translate='0 0'; } });
   var b=el('div','qx-tmp qx-sv qx-go','Take a look'); b.setAttribute('role','button'); b.style.top=Math.round(G.cy+232)+'px'; W.appendChild(b); later(function(){ b.classList.add('on'); },700);
   b.addEventListener('click',function(){ b.classList.remove('on'); later(function(){ b.remove(); },450); say(''); if(fq)fq.classList.add('think');
    var BEAT=[['41 minutes on hold. Last March.','You have an agent now.'],['A subscription from 2023. Still charging.','Say the word.'],['212 passwords. All in your head.','Hand them over.']], at=1900;
    later(function(){ if(fq)fq.classList.remove('think'); },1800);
    BEAT.forEach(function(x){ later(function(){ say(x[0],1); },at); later(function(){ say(x[1]); speak(900); },at+1900); later(function(){ say(''); },at+4300); at+=4900; });
    later(function(){ say('Go live your life.'); speak(1000); },at);
    later(function(){ say('I’ve got it from here.'); speak(1100); },at+2400);
    later(function(){ say(''); },at+5400);
    later(function(){ ENT=false; unstyle(); hero.style.removeProperty('scale'); chip.classList.add('on'); },at+6000); });
  },7900); }

/* qx-chip-watch: the modes button shows only on the Voice screen or while one of its scenes is open, never over a call; the payment ceiling field grows with its number; the plan returns to what it was once its page is left; files are chosen from the small menu itself */
  function menu9(){ try{ if(window.QFCX)return; var m=D.getElementById('bcm'); if(!m)return; var d=m.querySelector('button[data-at="doc"]:not([data-src9])'); if(!d)return;
    d.setAttribute('data-src9','lib'); var sp=d.querySelector('span'); if(sp){ sp.removeAttribute('data-he'); sp.textContent='המסמכים של בונד'; }
    var n=d.cloneNode(true); n.setAttribute('data-src9','dev'); var ic=n.querySelector('i'); if(ic){ ic.className='fc-file'; ic.style.setProperty('--c','#5142AD'); ic.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3.5" width="10" height="17" rx="2.6"></rect><path d="M10.8 17.4h2.4"></path></svg>'; } var ns=n.querySelector('span'); if(ns)ns.textContent='קבצים מהמכשיר';
    d.parentNode.insertBefore(n,d); }catch(x){} }
  window.addEventListener('click',function(e){ try{ if(e.target&&e.target.closest&&e.target.closest('.qplus'))setTimeout(menu9,0); }catch(x){} },true);
  setInterval(function(){ try{ menu9();
    if(MODE!=='demo'&&chip){ var sc=!!D.querySelector('.qx-tmp:not(.qx-tasks):not(.qx-chat)')&&!D.querySelector('.qx-tasks'), e=D.elementFromPoint(innerWidth/2,innerHeight*0.42), v=!!(e&&e.closest&&e.closest('.qhero')), call=!!D.querySelector('.ccall'); chip.style.display=(!call&&(sc||v||home.classList.contains('on')))?'':'none'; }
    var b9=D.getElementById('b2'), sr=b9&&b9.shadowRoot; if(sr)[].forEach.call(sr.querySelectorAll('[data-vcapi]'),function(n){ n.style.width=(String(n.value||'').length+0.5)+'ch'; });
    if(LIMK){ var on=!!(sr&&sr.querySelector('#pl.on')); if(on)LIMK.seen=true; else if(LIMK.seen)planBack(); } }catch(x){} },400);
  setInterval(function(){ try{ var bx=D.getElementById('bxp'), bs=bx&&bx.shadowRoot; if(!bs)return; if(!bs.getElementById('qx-bx')){ var st=D.createElement('style'); st.id='qx-bx'; st.textContent='.sh{background:rgba(84,92,106,.28)!important;-webkit-backdrop-filter:blur(30px) saturate(170%)!important;backdrop-filter:blur(30px) saturate(170%)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.72),inset 0 0 0 1px rgba(255,255,255,.32),0 1px 2px rgba(20,30,50,.05),0 16px 36px -24px rgba(20,30,50,.3)!important}.sh>.ac{display:flex!important;align-items:center;gap:6px;margin:0!important;padding:10px 6px 2px!important;border:0!important}.ac em[role=button]{background:linear-gradient(156deg,rgba(255,255,255,.9),rgba(255,255,255,.44) 56%,rgba(248,251,255,.7))!important;color:#19212C!important;box-shadow:inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)!important;-webkit-backdrop-filter:blur(18px) saturate(135%);backdrop-filter:blur(18px) saturate(135%);border:0!important;border-radius:32px!important;height:41px!important;min-height:41px!important;line-height:1!important;padding:0 24px!important;font-size:15px!important;font-weight:500!important;font-style:normal!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap;text-shadow:none!important;box-sizing:border-box!important}.ac em.red{color:#B3382C!important}'; bs.appendChild(st); }
    [].forEach.call(bs.querySelectorAll('.sh'),function(sh){ var sb=sh.querySelector('.sb'), ac=sb&&sb.querySelector('.ac'); if(ac)sh.appendChild(ac); }); }catch(x){} },250);
/* qx-tap-watch: remember the control that was touched (the iPhone gives no focus to a tapped button), keep the page from sliding when a field takes focus, soften what scrolls under the clock, and a few fixes inside the Bond pages */
  D.addEventListener('pointerdown',function(e){ try{ var s9=e.target&&e.target.closest&&e.target.closest('#bcm [data-src9]'); window.QSRC9=s9?s9.getAttribute('data-src9'):null; }catch(x){} try{ var p=e.composedPath?e.composedPath():[e.target]; for(var i=0;i<p.length&&i<9;i++){ var n=p[i]; if(n&&n.nodeType===1&&n.matches&&n.matches('button,[role="button"],[role="switch"],.pb,[data-bdp],[data-dg],[data-pl],[data-b],li[tabindex]')){ window.QTAP9={el:n,t:Date.now()}; break; } } }catch(x){} },true);
  try{ var pd=window.parent.document, pr=pd.createElement('div'); pr.style.cssText='position:fixed;top:0;left:0;height:0;padding-top:env(safe-area-inset-top)'; pd.body.appendChild(pr); var sat=parseFloat(window.parent.getComputedStyle(pr).paddingTop)||0; pr.remove();
    if(sat>20){ var mk=D.createElement('div'); mk.id='qx-sb'; mk.style.cssText='position:fixed;top:0;left:0;right:0;height:'+sat+'px;z-index:2147480000;pointer-events:none;-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)'; D.body.appendChild(mk); } }catch(x){}
  setInterval(function(){ try{ var b8=D.getElementById('b2'), s8=b8&&b8.shadowRoot; if(s8&&!s8.getElementById('qx-sr')){ var st=D.createElement('style'); st.id='qx-sr'; st.textContent='.times4 input[type=time]{min-width:122px!important;width:122px!important;max-width:none!important;text-align:center!important;justify-content:center;box-sizing:border-box}.times4 input::-webkit-date-and-time-value{text-align:center;min-width:0;margin:0 auto}.x-sh:has(.plx){margin-bottom:20px}#pl::after{content:"";display:block;height:120px}.vlf9{margin-top:22px;border-radius:32px;padding:8px;background:rgba(84,92,106,.28);-webkit-backdrop-filter:blur(30px) saturate(170%);backdrop-filter:blur(30px) saturate(170%);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.72),inset 0 0 0 1px rgba(255,255,255,.32),0 1px 2px rgba(20,30,50,.05),0 16px 36px -24px rgba(20,30,50,.3)}.vlf9 .vst.lk{margin:0!important;border-radius:24px;overflow:hidden}.vlf9 .vfr{left:0!important;right:0!important;top:0!important;bottom:0!important;border-radius:24px!important}.vlf9 .vop{display:flex;justify-content:flex-start;align-items:center;padding:10px 6px 2px;min-height:41px}.vlf9 .vop .pb{margin-top:0}#vt .vf-modal .vcb9 .pri,#vt #vs2 .vcb9 em.pri{background:linear-gradient(156deg,rgba(255,255,255,.9),rgba(255,255,255,.44) 56%,rgba(248,251,255,.7))!important;color:#19212C!important;box-shadow:inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)!important}#vt .vf-modal [data-vdo=cancel]{background:none!important;box-shadow:none!important;color:rgba(24,21,15,.62)!important}#w#w#w#w#w#w#w .dgc{background:rgba(84,92,106,.28)!important;-webkit-backdrop-filter:blur(30px) saturate(170%)!important;backdrop-filter:blur(30px) saturate(170%)!important;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.72),inset 0 0 0 1px rgba(255,255,255,.32),0 1px 2px rgba(20,30,50,.05),0 16px 36px -24px rgba(20,30,50,.3)!important}#w#w#w#w#w#w#w .dga em,#w#w#w#w#w#w#w .bdConnect{background:linear-gradient(156deg,rgba(255,255,255,.9),rgba(255,255,255,.44) 56%,rgba(248,251,255,.7))!important;color:#19212C!important;box-shadow:inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)!important;-webkit-backdrop-filter:blur(18px) saturate(135%);backdrop-filter:blur(18px) saturate(135%);border:0!important;border-radius:32px!important;height:41px!important;min-height:41px!important;line-height:1!important;padding:0 24px!important;font-size:15px!important;font-weight:500!important;font-style:normal!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;white-space:nowrap;text-shadow:none!important;box-sizing:border-box!important}#w#w#w#w#w#w#w .dga{padding:10px 6px 2px!important}#w#w#w#w#w#w#w .bdConnect{background:linear-gradient(156deg,#F8F9F9,#D9DCE0 56%,#E6E9EF)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#w#w#w#w#w#w#w .bdConnect{height:34px!important;min-height:34px!important;padding:0 16px!important;font-size:14px!important;border-radius:17px!important}#w#w#w#w#w#w#w li.lkp{margin-inline:-13px!important}'; s8.appendChild(st); } }catch(x){} },700);
})();
