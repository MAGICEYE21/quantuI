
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
   var g=cv.getContext('2d'); g.scale(dpr,dpr); g.lineCap='round';
   var T1=2700,TUN=12400,OUT=650,UA=TUN-OUT,t0=performance.now()+350,last=0,shown=false,i,PI2=6.2832;
   var far=Math.hypot(Math.max(G.cx,G.w-G.cx),Math.max(G.cy,G.h-G.cy))+40,RD=G.R*1.5,P=[],RING=[],TX=[],nextTx=900,nTx=0;
   for(i=0;i<300;i++)P.push({a:Math.random()*PI2,z:.04+Math.random()*.96,k:Math.random(),w:.5+Math.random()});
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
    if(u<700){ var fa=1-u/700,fr=40+u*1.5,fg=g.createRadialGradient(G.cx,G.HZ,0,G.cx,G.HZ,fr); fg.addColorStop(0,'rgba(255,255,255,'+fa+')'); fg.addColorStop(.5,'rgba(150,200,250,'+(fa*.5)+')'); fg.addColorStop(1,'rgba(150,200,250,0)'); g.fillStyle=fg; g.beginPath(); g.arc(G.cx,G.HZ,fr,0,PI2); g.fill();
     g.strokeStyle='rgba(30,111,184,'+(fa*.8)+')'; g.lineWidth=.6+fa*2.6; g.beginPath(); g.arc(G.cx,G.HZ,u*1.9,0,PI2); g.stroke(); }
    /* the pull: thin lines of his own blue, slow far away, long and fast at the edges */
    RING.forEach(function(z,ri){ z-=dt/1000*sp*.5*(.25+z); if(z<=.03)z+=.97; RING[ri]=z; var r=24/z; if(r>far)return; g.strokeStyle='rgba(30,111,184,'+(I*.2*cl((1-z)*2.2))+')'; g.lineWidth=.6+(1-z)*1.5; g.beginPath(); g.arc(G.cx,vy,r,0,PI2); g.stroke(); });
    P.forEach(function(p){ var dz=dt/1000*sp*.85*(.22+p.z)*p.w,z1=p.z-dz; if(z1<=.02){ p.z=.7+Math.random()*.3; p.a=Math.random()*PI2; return; } p.z=z1;
     var r1=14/z1,r0=14/(z1+dz*(3+9*sp)); if(r0>far||I<=0)return; var al=I*cl((1-z1)*1.6)*(.3+.5*p.k),cs=Math.cos(p.a),sn=Math.sin(p.a);
     g.strokeStyle=(p.k<.7?'rgba(28,104,178,':'rgba(96,160,228,')+al+')'; g.lineWidth=(.45+(1-z1)*1.5)*(.6+.5*p.w);
     g.beginPath(); g.moveTo(G.cx+cs*r0,vy+sn*r0); g.lineTo(G.cx+cs*r1,vy+sn*r1); g.stroke(); });
    /* the noise of a life handled alone: it comes at you line by line, thicker and thicker, and then all of it is gone at once */
    if(u>nextTx&&u<UA-1500){ TX.push({s:NOISE[nTx%NOISE.length],a:nTx*2.399963+.6,t:u,life:2700-1500*prog}); nTx++; nextTx=u+140+860*Math.pow(1-prog,1.7); }
    if(u<UA-60){ g.textAlign='center'; g.textBaseline='middle'; try{ g.direction='rtl'; }catch(x){}
     for(i=TX.length-1;i>=0;i--){ var k=TX[i],e=(u-k.t)/k.life; if(e>=1){ TX.splice(i,1); continue; } var rr2=16+far*.92*Math.pow(e,2.3),al2=(e<.14?e/.14:1)*(1-ss(.72,1,e))*.56;
      g.font='500 '+(7+31*Math.pow(e,1.5)).toFixed(1)+'px QHeb,-apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif'; g.fillStyle='rgba(24,21,15,'+al2.toFixed(3)+')'; g.fillText(k.s,G.cx+Math.cos(k.a)*rr2,vy+Math.sin(k.a)*rr2*.92); } }
    /* Bond at the far end, growing the way something you fly toward grows */
    var rad=1.2*Math.pow(RD/1.2,ss(500,UA,u));
    if(u<UA){ var sz=G.d*rad/RD; if(live&&live.width&&sz>2.5){ g.globalAlpha=cl((sz-2.5)/6); try{ g.drawImage(live,G.cx-sz/2,vy-sz/2,sz,sz); }catch(x){} g.globalAlpha=1; } }
    else { if(!shown){ shown=true; aStop(60); hero.style.transition='opacity .5s ease'; hero.style.opacity='1'; }
     var ko=cl((u-UA)/OUT); g.globalAlpha=1-ko; if(live&&live.width){ try{ g.drawImage(live,G.cx-G.d/2,vy-G.d/2,G.d,G.d); }catch(x){} } g.globalAlpha=1; }
    if(u<TUN)raf=requestAnimationFrame(frame); else { raf=0; cv.remove(); later(arriveEntry,500); } }
   raf=requestAnimationFrame(frame);
  },380); }

 function eLine(cls,txt){ var L=$('.'+cls,W); if(!L){ L=el('div','qx-tmp qx-line '+cls); L.style.top=Math.round(G.cy+(cls==='qx-l1'?148:180))+'px'; if(cls==='qx-l1')L.classList.add('soft'); W.appendChild(L); }
  var had=L.classList.contains('on'); L.classList.remove('on'); later(function(){ L.textContent=txt; if(txt)L.classList.add('on'); },had?380:30); }
 function arriveEntry(){ var hero=$('.qhero'),fq=$('.fq',hero),foot=$('#footer'),top=$('.vtopc');
  var speak=function(ms){ if(!fq)return; fq.classList.add('speak'); later(function(){ fq.classList.remove('speak'); },ms||1100); };
  var look=function(at,tr,sc){ later(function(){ hero.style.translate=tr; hero.style.scale=sc||'1'; },at); };
  hero.style.transition='translate .5s cubic-bezier(.3,.1,.2,1), scale .9s cubic-bezier(.3,.1,.2,1), opacity .5s ease';
  /* where am I: left, right, up. And then: you */
  look(500,'-20px 0'); look(1500,'20px 0'); look(2500,'0 -13px'); look(3350,'0 0','1.06');
  later(function(){ eLine('qx-l2','Sorry I’m late.'); speak(1000); },4900);
  later(function(){ eLine('qx-l2','What did I miss?'); speak(1000); hero.style.scale='1';
   [foot,top].forEach(function(n){ if(n){ n.style.transition='opacity 700ms ease, translate 850ms cubic-bezier(.2,.8,.2,1)'; n.style.opacity='1'; n.style.translate='0 0'; } });
   var b=el('div','qx-tmp qx-sv qx-go','Take a look'); b.setAttribute('role','button'); b.style.top=Math.round(G.cy+232)+'px'; W.appendChild(b); later(function(){ b.classList.add('on'); },700);
   b.addEventListener('click',function(){ b.classList.remove('on'); later(function(){ b.remove(); },450); eLine('qx-l2',''); if(fq)fq.classList.add('think');
    var BEAT=[['41 minutes on hold. Last March.','You have an agent now.'],['A subscription from 2023. Still charging.','Say the word.'],['212 passwords. All in your head.','Hand them over.']], at=1900;
    later(function(){ if(fq)fq.classList.remove('think'); },1800);
    BEAT.forEach(function(x){ later(function(){ eLine('qx-l1',x[0]); },at); later(function(){ eLine('qx-l2',x[1]); speak(900); },at+1500); later(function(){ eLine('qx-l1',''); eLine('qx-l2',''); },at+4000); at+=4500; });
    later(function(){ eLine('qx-l2','Go live your life.'); speak(1000); },at);
    later(function(){ eLine('qx-l2','I’ve got it from here.'); speak(1100); },at+2400);
    later(function(){ eLine('qx-l2',''); },at+5400);
    later(function(){ ENT=false; unstyle(); hero.style.removeProperty('scale'); chip.classList.add('on'); },at+6000); });
  },7900); }
