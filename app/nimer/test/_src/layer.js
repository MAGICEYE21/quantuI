/* ───────── Bond · additions for review (Dec 20, second pass). Scenes on the app's own screen: the opening, Bond calling,
   the call screen, Bond outside the app, an open document, and a Tasks button beside Search in Messages.
   Bond is never redrawn here: every Bond, large or small, is drawn by the app's own engine. ───────── */
(function(){
 'use strict';
 var MODE=window.QXM||'demo';
 var D=document,W=null,home=null,chip=null,timers=[],ivs=[],raf=0,G=null,TAP=false,BEEP=null;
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
   +[['open','פתיחה','המפץ, המנהרה, ובונד בקצה שלה'],['incall','בונד מתקשר','שיחה נכנסת, עם נושא בלבד'],['call','מסך ההתקשרות','בונד עגול, בלי מילים'],['out','מחוץ לאפליקציה','מסך הנעילה ומסך הבית'],['doc','מסמך פתוח','הקובץ עצמו, עמוד אחרי עמוד'],['net','אין רשת','שום דבר לא הולך לאיבוד'],['limit','החודש בתוכנית נגמר','הרגע בשיחה, והדרך לעמוד המנוי']]
     .map(function(r){ return '<li data-qx="'+r[0]+'">'+orb(26)+'<div><b>'+r[1]+'</b><span>'+r[2]+'</span></div><svg viewBox="0 0 8 14"><path d="M7 1 1 7l6 6"/></svg></li>'; }).join('')
   +'</ul></div><div class="qx-skip" role="button" data-qx="app">לאפליקציה</div>';
  W.appendChild(home);
  chip=el('div','qx-glass'); chip.setAttribute('role','button'); chip.id='qx-chip'; chip.textContent='תוספות'; W.appendChild(chip);
  home.addEventListener('click',function(e){ var r=e.target.closest('[data-qx]'); if(r)show(r.getAttribute('data-qx')); });
  chip.addEventListener('click',goHome);
  if(MODE==='demo')home.classList.add('on'); else { chip.classList.add('on'); chip.textContent='מצבים'; var h1=$('h1',home),pp=$('.qx-top p',home); if(h1)h1.textContent='מצבים'; if(pp)pp.textContent='מה שאי אפשר להגיע אליו בנגיעה: שיחה נכנסת, מחוץ לאפליקציה, אין רשת.'; var sk=$('.qx-skip',home); if(sk)sk.textContent='חזרה לאפליקציה'; }
  if(MODE==='empty')later(function(){ show('open'); },250);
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
 function stop(){ timers.forEach(clearTimeout); timers=[]; ivs.forEach(clearInterval); ivs=[]; if(raf){ cancelAnimationFrame(raf); raf=0; }
  endCall(); [].forEach.call(D.querySelectorAll('.qx-tmp'),function(n){ n.remove(); }); unstyle(); }
 function goHome(){ stop(); home.classList.add('on'); chip.classList.remove('on'); }
 function show(k){ stop(); home.classList.remove('on'); chip.classList.add('on'); var f={open:sOpen,incall:sIn,call:sCall,out:sOut,doc:sDoc,net:sNet,limit:sLimit}[k]; if(f)f(); }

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
 function sIn(){ dial(function(){ var c=$('.ccall'); if(!c)return; c.classList.add('qx-in');
   var top=$('.cc-top',c); if(top)top.appendChild(el('span','qx-tmp qx-sub','מתקשר אליך'));
   c.appendChild(el('div','qx-tmp qx-why','<span class="qx-glass">מנויים</span>'));
   var end=$('.cc-end',c),dialB=$('button[data-act=ccall]');
   var row=el('div','qx-tmp qx-ans','<div class="qb qx-yes" role="button" aria-label="לענות">'+(dialB?dialB.innerHTML:'')+'<em>לענות</em></div><div class="qb qx-no" role="button" aria-label="לא עכשיו">'+(end?end.innerHTML:'')+'<em>לא עכשיו</em></div>');
   c.appendChild(row); $('.qx-no',row).addEventListener('click',goHome);
   $('.qx-yes',row).addEventListener('click',function(){ [].forEach.call(c.querySelectorAll('.qx-tmp'),function(n){ n.remove(); }); endCall(); when(false,function(){ var b=$('button[data-act=ccall]'); if(b)b.click(); }); }); }); }

 /* ═════ 3 · Bond outside the app. On the Lock Screen: a small white Bond among the widgets under the clock, always there;
    the beeper, as it is drawn in Settings, as a Live Activity at the bottom; and a card of ours when something waits for a yes. ═════ */
 function card(title,when,text,acts){ return '<div class="qx-n"><div class="qx-pl"><div class="qx-r">'+orb(34)+'<div class="qx-nb"><div class="qx-nh"><b>'+title+'</b><i>'+when+'</i></div><div class="qx-nt">'+text+'</div></div></div>'+(acts?'<div class="qx-act"><s class="k">'+acts[0]+'</s><s>'+acts[1]+'</s></div>':'')+'</div></div>'; }
 function sOut(){ var o=el('div','qx-tmp qx-out lk'),tiles='',i; for(i=0;i<16;i++)tiles+=i===5?'<div class="qx-t me">'+orb(46)+'</div>':'<div class="qx-t"></div>';
  o.innerHTML='<div class="qx-pane qx-lock on"><div class="qx-date">יום ראשון, 20 בדצמבר</div><div class="qx-time">9:41</div>'
   +'<div class="qx-wg"><div class="qx-wc">'+orb(40)+'</div><div class="qx-wr"><b>בונד</b><span>שניים מחכים לאישור שלך</span></div></div>'
   +'<div class="qx-stack">'+card('בונד','עכשיו','שני מנויים לא נפתחו מאז אוגוסט. לבטל את שניהם?',['לבטל את שניהם','לא עכשיו'])+'</div>'
   +'<div class="qx-beep"></div></div>'
   +'<div class="qx-pane qx-hs"><div class="qx-grid">'+tiles+'</div><div class="qx-dock"><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div><div class="qx-t"></div></div>'
   +'<div class="qx-ban"><div class="qx-ios"><div class="qx-ic">'+orb(30)+'</div><div class="qx-ib"><div class="qx-ih"><b>בונד</b><i>עכשיו</i></div><p>הטיסה לאתונה ירדה ל־412 ₪. מחכה לאישור שלך.</p></div></div></div></div>'
   +'<div class="qx-seg qx-glass"><i class="on" data-p="lock">מסך נעילה</i><i data-p="hs">מסך הבית</i><i data-p="x">סגירה</i></div>';
  W.appendChild(o); chip.classList.remove('on'); requestAnimationFrame(function(){ o.classList.add('on'); });
  later(function(){ var b=$('.qx-n',o); if(b)b.classList.add('in'); },600);
  $('.qx-seg',o).addEventListener('click',function(e){ var b=e.target.closest('[data-p]'); if(!b)return; if(b.getAttribute('data-p')==='x'){ goHome(); return; } var hs=b.getAttribute('data-p')==='hs';
   [].forEach.call(b.parentNode.children,function(x){ x.classList.toggle('on',x===b); });
   $('.qx-lock',o).classList.toggle('on',!hs); $('.qx-hs',o).classList.toggle('on',hs); o.classList.toggle('lk',!hs);
   var ban=$('.qx-ban',o); ban.classList.remove('in'); if(hs)later(function(){ ban.classList.add('in'); },650); });
  beeper($('.qx-beep',o));
 }
 /* the beeper is not redrawn: it is taken, with its own styles, from the Lock Screen row of Settings */
 function beeper(host){ function put(){ if(!BEEP||!host.isConnected)return; var sr=host.attachShadow({mode:'open'}),h='<style>'+BEEP.css+'</style>',close='';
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
  var d=el('div','qx-tmp qx-pdf'); d.innerHTML='<div class="qx-ph"><b>חוזה שכירות</b><span>קובץ · 4 עמודים · תיקיית בית</span></div><div class="qx-sc">'+pages.map(function(p,i){ return '<div class="qx-pg">'+p+'<i>'+(i+1)+'</i></div>'; }).join('')+'</div>'
   +'<div class="qx-pn qx-glass">1 / 4</div>'
   +'<div class="qx-bar qx-glass"><div class="ask">'+orb(24)+'<span>לשאול את בונד על המסמך</span></div><b aria-label="שיתוף"><svg viewBox="0 0 24 24"><path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5v7.5h12v-7.5"/></svg></b><b aria-label="עוד"><svg viewBox="0 0 24 24"><path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/></svg></b></div>';
  W.appendChild(d); requestAnimationFrame(function(){ d.classList.add('on'); });
  var sc=$('.qx-sc',d),pn=$('.qx-pn',d); var fr=el('div','qx-dfr'); while(sc.firstChild)fr.appendChild(sc.firstChild); sc.appendChild(fr); sc.addEventListener('scroll',function(){ var ps=sc.querySelectorAll('.qx-pg'),mid=sc.scrollTop+sc.clientHeight*.4,n=1; [].forEach.call(ps,function(p,i){ if(p.offsetTop<=mid)n=i+1; }); pn.textContent=n+' / '+ps.length; }); }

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
    var head='<div class="qx-bk qx-glass" role="button" aria-label="חזרה"><svg viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg></div><div class="qx-top"><h1>משימות</h1></div>';
    if(empty){ t.innerHTML=head+'<p class="qx-none">עוד אין משימות. כל מה שתבקש מבונד יופיע כאן.</p>'; }
    else {
      var need=window.QXFL?'':grp('מחכה לך','<div class="qx-w qx-need"><div class="qx-nr"><b>הטיסה לאתונה</b><span>חמישי 06:40 · ₪412</span></div><div class="qx-acts"><span class="qx-sv" role="button" data-qa="ok">לאשר</span><span class="qx-later" role="button" data-qa="no">לא עכשיו</span></div></div>');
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
      if(!a)return; var box=a.closest('.qx-need'), acts=$('.qx-acts',box);
      if(a.getAttribute('data-qa')==='no'){ var g=box.closest('.qx-g'), l=g.previousElementSibling; g.remove(); if(l)l.remove(); return; }
      acts.innerHTML='<span class="qx-fid"><i><u></u></i><span>Face ID</span></span>';
      try{ $('.qx-fid i',acts).animate([{transform:'scale(1)'},{transform:'scale(.84)'}],{duration:550,iterations:2,direction:'alternate',easing:'ease-in-out'}); }catch(x){}
      setTimeout(function(){ window.QXFL=1; t.remove(); tasks(); tasksBtn(); },1180); }); }

  /* no network: nothing is lost. One capsule, one line from Bond. */
 function sNet(){ voiceTab(); if(!D.documentElement.classList.contains('qtap9')){ D.documentElement.classList.add('qtap9'); TAP=true; }
  later(function(){ G=geo(); var cap=$('.qcap'); if(cap)cap.style.opacity='0';
   var p=el('div','qx-tmp qx-net qx-glass','<i></i><span>אין רשת</span>'); W.appendChild(p); requestAnimationFrame(function(){ p.classList.add('on'); });
   var line=function(t){ say(t,1); var l=$('.qx-line',W); if(l)l.classList.add('he'); };
   line('אין לי רשת כרגע. מה שתגיד לי יחכה, וייצא כשאחזור.');
   var hit=el('div','qx-tmp qx-hit'); hit.style.cssText='left:'+(G.cx-G.d/2)+'px;top:'+(G.cy-G.d/2)+'px;width:'+G.d+'px;height:'+G.d+'px'; W.appendChild(hit);
   var back=function(){ if(hit.parentNode)hit.remove(); p.classList.add('ok'); $('span',p).textContent='הרשת חזרה'; line('חזרתי. ממשיך מאיפה שעצרנו.'); later(function(){ p.classList.remove('on'); },2600); later(function(){ line(''); },5600); };
   var t=later(back,9000);
   hit.addEventListener('click',function(){ hit.remove(); clearTimeout(t); line('שמרתי. זה יוצא ברגע שהרשת חוזרת.'); later(back,4200); });
  },320); }

 /* the month's use is done: Bond says it in the conversation, the way he raises anything else */
 function sLimit(){ var tb=$('.cnav .qseg[data-m="text"]'); if(tb&&!tb.classList.contains('on'))tb.click();
  later(function(){ var log=$('.chatlog'); if(!log)return;
   var put=function(n){ log.appendChild(n); try{ n.scrollIntoView({block:'end',behavior:'smooth'}); }catch(e){} return n; };
   var bond=function(txt,opts){ return put(el('div','cmr qrtl qx-tmp','<span class="cmo">'+orb(24)+'</span><div class="cb q">'+txt+(opts?'<div class="cbopts">'+opts.map(function(o){ return '<button type="button" data-qxl="'+o[0]+'">'+o[1]+'</button>'; }).join('')+'</div>':'')+'</div>')); };
   var me=function(txt){ var u=el('div','cb a qrtl qx-tmp'); u.textContent=txt; return put(u); };
   var m=bond('החודש בתוכנית נגמר. מה שכבר רץ מסתיים כרגיל. משימות חדשות יחכו ל־1 בינואר, או שנוסיף מקום במנוי.',[['room','לראות את המנוי'],['wait','לחכות ל־1 בינואר']]);
   m.addEventListener('click',function(e){ var b=e.target.closest('[data-qxl]'); if(!b)return; e.preventDefault(); e.stopPropagation(); var k=b.getAttribute('data-qxl'),o=$('.cbopts',m); me(b.textContent); if(o)o.remove();
    if(k==='wait'){ later(function(){ bond('סגור. מה שרץ ממשיך, ואזכיר לך ב־1 בינואר.'); },700); return; }
    later(function(){ var tab=$('.cnav .qseg.cpro-b')||D.querySelectorAll('.cnav .qseg')[2]; if(tab)tab.click();
     later(function(){ try{ window.bdPrefs('settings'); }catch(x){} later(function(){ try{ var r=$('#b2').shadowRoot.querySelector('#st li[data-si=plan]'); if(r)r.click(); }catch(x){} },700); },900); },600);
   },true);
  },900); }
/* qx-chip-watch: the modes button shows only on the Voice screen or while one of its scenes is open; the payment ceiling field grows with its number */
  setInterval(function(){ try{ if(MODE!=='demo'&&chip){ var sc=!!D.querySelector('.qx-tmp:not(.qx-tasks)')&&!D.querySelector('.qx-tasks'), e=D.elementFromPoint(innerWidth/2,innerHeight*0.42), v=!!(e&&e.closest&&e.closest('.qhero')); chip.style.display=(sc||v||home.classList.contains('on'))?'':'none'; }
    [].forEach.call(D.querySelectorAll('#td .td-b.ok'),function(n){ if(n.__sv)return; n.__sv=1; var z=n.style; z.setProperty('background','linear-gradient(156deg,rgba(255,255,255,.9),rgba(255,255,255,.44) 56%,rgba(248,251,255,.7))','important'); z.setProperty('color','rgb(25,33,44)','important'); z.setProperty('box-shadow','inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)','important'); z.setProperty('border-radius','32px','important'); });
    [].forEach.call(D.querySelectorAll('.cwl i'),function(n){ if(n.__sv)return; var k=getComputedStyle(n).backgroundColor.match(/[\d.]+/g); if(k&&k.length>=3&&(+k[0]+ +k[1]+ +k[2])/3<70&&(k[3]===undefined||+k[3]>.5)&&n.textContent.trim()){ n.__sv=1; n.classList.add('qx-svs'); } });
    var b9=D.getElementById('b2'), sr=b9&&b9.shadowRoot; if(sr)[].forEach.call(sr.querySelectorAll('[data-vcapi]'),function(n){ n.style.width=(String(n.value||'').length+0.5)+'ch'; }); }catch(x){} },400);
/* qx-tap-watch: remember the control that was touched (the iPhone gives no focus to a tapped button), keep the page from sliding when a field takes focus, soften what scrolls under the clock, and a few fixes inside the Bond pages */
  D.addEventListener('pointerdown',function(e){ try{ var p=e.composedPath?e.composedPath():[e.target]; for(var i=0;i<p.length&&i<9;i++){ var n=p[i]; if(n&&n.nodeType===1&&n.matches&&n.matches('button,[role="button"],[role="switch"],.pb,[data-bdp],[data-dg],[data-pl],[data-b],li[tabindex]')){ window.QTAP9={el:n,t:Date.now()}; break; } } }catch(x){} },true);
  try{ var pd=window.parent.document, pr=pd.createElement('div'); pr.style.cssText='position:fixed;top:0;left:0;height:0;padding-top:env(safe-area-inset-top)'; pd.body.appendChild(pr); var sat=parseFloat(window.parent.getComputedStyle(pr).paddingTop)||0; pr.remove();
    if(sat>20){ var mk=D.createElement('div'); mk.id='qx-sb'; mk.style.cssText='position:fixed;top:0;left:0;right:0;height:'+sat+'px;z-index:2147480000;pointer-events:none;-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)'; D.body.appendChild(mk); } }catch(x){}
  setInterval(function(){ try{ var b8=D.getElementById('b2'), s8=b8&&b8.shadowRoot; if(s8&&!s8.getElementById('qx-sr')){ var st=D.createElement('style'); st.id='qx-sr'; st.textContent='.times4 input[type=time]{min-width:122px!important;width:122px!important;max-width:none!important;text-align:center!important;justify-content:center;box-sizing:border-box}.times4 input::-webkit-date-and-time-value{text-align:center;min-width:0;margin:0 auto}.x-sh:has(.plx){margin-bottom:20px}#pl::after{content:"";display:block;height:120px}'; s8.appendChild(st); } }catch(x){} },700);
})();
