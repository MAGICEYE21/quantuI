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
