import re,sys
MODE=sys.argv[1]            # full | empty
s=open('/home/claude/work/run/bond2.html',encoding='utf8').read()
bad=[]
def rep(a,b,n=None):
    global s
    c=s.count(a)
    if c==0 or (n is not None and c!=n): bad.append((c,n,a[:64]))
    s=s.replace(a,b)
def sub(pat,b,n=None):
    global s
    s,c=re.subn(pat,b,s)
    if c==0 or (n is not None and c!=n): bad.append((c,n,'re:'+pat[:60]))
# ---- day, until the night is designed
sub(r"(opt\.get\('tone'\)\s*:\s*)'auto'",r"\1'day'")
rep("look:'auto',voice:'warm'","look:'day',voice:'warm'")
# ---- the payment rule (Roi, 20 Dec): at "Act alone" and within the limit Bond pays and tells right after;
#      above the limit, at any other level, and the first time at a new site, he asks
rep("Bond acts and tells you after. Every payment still asks.","Bond acts and tells you right after. Payments too, up to the limit you set.",2)
rep("בונד פועל ומספר לך אחר כך. כל תשלום עדיין שואל.","בונד פועל ומעדכן מיד אחרי. גם תשלום, עד התקרה שקבעת.",1)
rep("Every payment asks you first.","Above the limit you set, every payment waits for your yes.",2)
rep("לפני כל תשלום, בונד מבקש את אישורך.","מעל התקרה שקבעת, כל תשלום מחכה לאישור שלך.",1)
rep("Before paying, cancelling, or sending in your name.","Before cancelling, sending in your name, paying above your limit, or paying a new site for the first time.",2)
rep("לפני תשלום, ביטול או שליחה בשמך.","לפני ביטול, שליחה בשמך, תשלום מעל התקרה או תשלום ראשון באתר חדש.",1)
rep("Every payment waits for your yes. Any entry","Bond pays alone only within the limit you set. Any entry",1)
rep("כל תשלום מחכה לאישור שלך. כל פריט","בונד משלם לבד רק בתוך התקרה שקבעת. כל פריט",1)
rep("nxL('Every payment, every time.','כל תשלום, בכל פעם.')","nxL('Above your limit, and the first time at a new site.','מעל התקרה, ובפעם הראשונה באתר חדש.')",1)
rep("על זה. לפני תשלום או שליחה אבקש את אישורך.","על זה. לפני שליחה בשמך או תשלום מעל התקרה, אחזור אליך.",1)
rep("On it. I’ll ask for your yes before anything is paid or sent.","On it. I’ll come back to you before I send in your name or pay above your limit.",1)
rep("T('Every payment needs your approval, even below these limits.','כל תשלום מחייב אישור שלך, גם מתחת לתקרה.')","T('Up to these limits, at “Act alone”, Bond pays and tells you right after.','עד התקרה, ברמת ״תפעל לבד״, בונד משלם ומעדכן מיד אחרי.')",1)
rep("Payments and protected actions always wait for your approval.","Until you decide otherwise, every payment waits for your approval.",1)
rep("תשלום ופעולות שמחייבות אישור תמיד יחכו לך.","עד שתקבע אחרת, כל תשלום מחכה לאישור שלך.",1)
# ---- pension: soon. Its line leaves the investments brief
rep('"k": "pens", "n": "Pension"','"k": "pens", "n": "Pension · soon"',1)
rep('"Pension": "פנסיה", "Up 1.1%','"Pension": "פנסיה", "Pension · soon": "פנסיה · בקרוב", "Up 1.1%')
rep("Your pension is up 1.1% this quarter. Neither price alert has triggered.","Neither price alert has triggered.")
rep("הפנסיה עלתה ב־1.1% ברבעון. המחירים עדיין לא הגיעו לספים שקבעת.","המחירים עדיין לא הגיעו לספים שקבעת.",1)
# ---- notes about the demo leave the product's screens
rep("function markDemo8(){","function markDemo8(){ return;",1)
rep("bxT('Continue demo','המשך להדגמה')","bxT('Continue','להמשיך')",1)
rep("""bxT('Demo only · <u data-k="terms">""","""bxT('<u data-k="terms">""",1)
rep("""'הדגמה בלבד · <u data-k="terms">""","""'<u data-k="terms">""",1)
rep("T('Demo only. Use sample details.','להדגמה בלבד. השתמשו בפרטים לדוגמה.')","T('Stays on this iPhone.','נשמר באייפון הזה בלבד.')",1)
rep("t('Simulate success','הדמיית הצלחה')","t('Approved at the bank','אושר בבנק')",1)
rep("Demo · ",""); rep("הדגמה · ","")
rep("return sample data to Bond.","Bond may read.",1)
rep("כאן בוחרים לאילו קטגוריות יחזרו נתונים לדוגמה.","כאן בוחרים אילו קטגוריות בונד יקרא.",1)
rep("T('Illustrative plans and prices. No payment is made here.','המנויים והמחירים להמחשה. אין חיוב בהדגמה.')","T('Prices in US dollars.','המחירים בדולר ארה״ב.')",1)
rep("שינוי מאז הסגירה ביום שישי · נתונים לדוגמה","שינוי מאז הסגירה ביום שישי")
rep("Change since Friday’s close · Sample prices","Change since Friday’s close")
rep("\\n\\nFor illustration only.",""); rep("\\n\\nלהמחשה בלבד.","")
# ---- the offer card is for connections only: the HOT charge is raised in the conversation, or in a call
rep("id=='f1'){var done=(F?window.QFY:y);return bxEmpty()||","id=='f1'){var done=(F?window.QFY:y);return true||bxEmpty()||",1)
# ---- Face ID: a framed card like every other card of ours
rep('aria-describedby="demo">','aria-describedby="demo"><div class="pl8">',1)
rep('<p id="demo"></p>','<p id="demo"></p></div><div class="ac8">',1)
rep('data-auth="cancel"></button></section>','data-auth="cancel"></button></div></section>',1)
rep('</style><div id="veil"></div>','section{padding:7px!important;gap:0!important;width:min(318px,88vw)!important;border:0!important;border-radius:34px!important;background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,.2))!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.82),inset 0 1.5px 0 rgba(255,255,255,.98),0 26px 48px -28px rgba(8,20,44,.7)!important;backdrop-filter:blur(30px) saturate(1.8)!important;-webkit-backdrop-filter:blur(30px) saturate(1.8)!important}.pl8{width:100%;display:flex;flex-direction:column;align-items:center;padding:26px 20px 20px;border-radius:27px;background:rgba(255,255,255,.95);box-shadow:0 1px 2px rgba(20,30,50,.06)}.pl8 p{margin:0!important}.ac8{width:100%;display:flex;align-items:center;justify-content:space-between;padding:8px 4px 3px}.ac8 button{width:auto!important;flex:none;margin:0!important;min-height:42px!important;font-size:15px!important}.ac8 [data-auth=accept]{padding:0 18px;border:0!important;border-radius:21px!important;background:rgba(255,255,255,.92)!important;box-shadow:inset 0 0 0 .5px #fff,0 2px 6px rgba(22,36,58,.08)!important;font-weight:500!important}.ac8 [data-auth=cancel]{padding:0 14px;color:rgba(20,23,28,.6)!important}</style><div id="veil"></div>',1)
rep("tr('Face ID simulation','הדמיית Face ID')","tr('Verified on this iPhone.','האימות נעשה באייפון הזה.')",1)
# ---- out: the Goals page (goals live inside the cards), ideas, the shopping list in Documents
rep("['goals',bxT('Goals','יעדים')],","",1)
rep("if(last)last.insertAdjacentHTML('afterend',btn('ideas',ic('star')+L('Ideas for your page','רעיונות לעמוד שלך')+arr,'blcall'));","",1)
rep("if(hf){const shopping=","if(false&&hf){const shopping=",1)

# ---- Face ID: one press. The framed card shows the scan and opens by itself; no second button
sub(r"overlay\.toggleAttribute\('data-show',true\);","overlay.toggleAttribute('data-show',true); if(!app&&!retry){ section.classList.add('scan'); const n9=ticket; setTimeout(()=>{ if(active&&n9===ticket)approve(); },1150); }",1)
rep('</style><div id="veil"></div>','section.scan [data-auth=accept]{display:none!important} section.scan svg .face{transform-box:fill-box;transform-origin:center;animation:fid9 1.1s ease-in-out} @keyframes fid9{0%{opacity:.3;transform:scale(.9)}40%{opacity:1;transform:scale(1.06)}70%{opacity:.55;transform:scale(.98)}100%{opacity:1;transform:scale(1)}} </style><div id="veil"></div>',1)
# ---- the offer card is for connections only: the HOT example leaves Bond's page
rep("id=='f1'){var done=(F?window.QFY:y);return bxEmpty()||","id=='f1'){var done=(F?window.QFY:y);return true||bxEmpty()||",1)
rep("Let Bond act alone on small things and tell you after. Payments still ask.","Let Bond act alone on small things and tell you right after. Payments too, up to the limit you set.")
sub(r'(tell you right after\. Payments too, up to the limit you set\.": ")[^"]*"',r'\1שבונד יפעל לבד בדברים קטנים ויעדכן מיד אחרי. גם תשלום, עד התקרה שקבעת."')

# ---- the own-build card's examples (Roi, 20 Dec): a live source from the internet comes before anything drawn by us.
#      Earth live from the space station (NASA's own player, as NASA embeds it on its HDEV page), the Alaska sky camera, the waves at Nazaré.
#      The New York clock and the daylight card leave.
# the app checks the reading against the clock in Israel, so the reading is asked for in that clock
rep("var OC=['sky','wv','nw','pulse-sun','pulse-call']","var OC=['nw','wv']",1)
rep("function winIn(o,r){","""function live9(o){ return '<div class="lv9" data-lv9="'+o.yt+'"><iframe src="'+(o.src||('https://www.youtube.com/embed/'+o.yt+'?autoplay=1&mute=1&playsinline=1&controls=0&rel=0'))+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" loading="eager" title=""></iframe><i class="lv9b">'+(LANG==='he'?'חי':'Live')+'</i></div>'; }
(function(){ var z=document.createElement('style'); z.textContent='.lv9{position:relative;aspect-ratio:16/9;background:radial-gradient(120% 90% at 50% 100%,#0b2a52,#04070f 70%);border-radius:14px;overflow:hidden}.lv9 iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.lv9b{position:absolute;z-index:2;top:10px;inset-inline-start:10px;display:flex;align-items:center;gap:6px;padding:5px 9px;border-radius:10px;background:rgba(0,0,0,.45);color:#fff;font-size:12px;font-weight:500;line-height:1;font-style:normal;pointer-events:none}.lv9b::before{content:"";width:6px;height:6px;border-radius:50%;background:#ff4d4d}'; document.head.appendChild(z); })();
function winIn(o,r){ if(o.tpl==='live')return live9(o);""",1)
# ---- live sources need to know which site embeds them: the page may say where it comes from
rep('name="referrer" content="no-referrer"','name="referrer" content="strict-origin-when-cross-origin"',1)

# ---- Face ID everywhere as in the flight approval (Roi, 20 Dec): in place, where the person pressed. A small glyph pulses twice, no dialog.
sub(r"function ask\(opts\)\{\s*if\(blocked\(\)\|\|document\.hidden\)return false;", """function ask(opts){ if(blocked()||document.hidden)return false;
  if(opts&&opts.kind!=='app'){ active=opts; const n9=++ticket;
    const run9=(t9)=>{ let old9=null; if(t9){ old9=t9.innerHTML;
      t9.innerHTML='<span style="display:inline-flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;color:inherit"><i style="display:block;flex:none;width:26px;height:26px;border-radius:8px;box-shadow:inset 0 0 0 2px currentColor;box-sizing:border-box"><u style="display:block;width:8px;height:4px;margin:10px auto 0;border:2px solid currentColor;border-top:0;border-radius:0 0 6px 6px;box-sizing:content-box;text-decoration:none"></u></i><span>Face ID</span></span>';
      try{ t9.querySelector('i').animate([{transform:'scale(1)'},{transform:'scale(.84)'}],{duration:550,iterations:2,direction:'alternate',easing:'ease-in-out'}); }catch(e9){} }
      setTimeout(()=>{ if(t9&&t9.isConnected&&old9!=null)t9.innerHTML=old9; if(n9!==ticket||active!==opts)return; active=null; ticket++; if(opts.accept)opts.accept(); },1180); };
    if(opts.kind==='vault'){ setTimeout(()=>{ let t=null; try{ t=document.querySelector('#b2').shadowRoot.querySelector('#w > .L.on .pb'); }catch(e9){} run9(t); },380); }
    else { let t=document.activeElement; while(t&&t.shadowRoot&&t.shadowRoot.activeElement)t=t.shadowRoot.activeElement; run9(t&&t!==document.body&&t.getBoundingClientRect().width>60?t:null); }
    return true; }""",1)


# ---- third example: today's real front page, shown only after its picture has loaded (Roi, 20 Dec: a real working source that shows the news as a newspaper)
rep('"Sport news on Ynet": "חדשות הספורט בוויינט"','"Sport news on Ynet": "חדשות הספורט בוויינט", "The New York Times front page, every morning": "העמוד הראשון של הניו יורק טיימס, כל בוקר", "The New York Times, front page": "הניו יורק טיימס, העמוד הראשון"',1)
rep("function winIn(o,r){ if(o.tpl==='live')return live9(o);","""function paper9(o){ return o.img?'<div class="pp9"><img alt="" referrerpolicy="no-referrer" src="'+o.img+'"></div>':''; }
(function(){ var z=document.createElement('style'); z.textContent='.pp9{border-radius:10px;overflow:hidden;background:#f3f0e8;box-shadow:0 0 0 1px rgba(20,30,50,.10),0 6px 18px rgba(20,30,50,.10)}.pp9 img{display:block;width:100%;height:auto}'; document.head.appendChild(z); })();
OWN.push({k:'np',say:'The New York Times front page, every morning',title:'The New York Times, front page',ic:'news',tpl:'paper',url:'freedomforum.org',pid:'NY_NYT',go:'https://frontpages.freedomforum.org/',st:[{}]});
(function(){ try{ var o=own('np'), day=function(ms){ return +new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',day:'numeric'}).format(new Date(Date.now()-ms)); }, list=[day(7*36e5),day(31*36e5)];
  var at=function(i){ if(i>=list.length)return; var im=new Image(); im.referrerPolicy='no-referrer';
    im.onload=function(){ if(im.naturalWidth<300)return at(i+1); o.img=im.src; if(OC.indexOf('np')<0){ OC.push('np'); try{ if(S.scr==='add'&&!S.cmp&&!S.say)render(true); }catch(e){} } };
    im.onerror=function(){ at(i+1); }; im.src='https://cdn.freedomforum.org/dfp/jpg'+list[i]+'/lg/'+o.pid+'.jpg'; };
  setTimeout(function(){ at(0); },600); }catch(e){} })();
function winIn(o,r){ if(o.tpl==='live')return live9(o); if(o.tpl==='paper')return paper9(o);""",1)

# ---- headlines never show an error: the last good ones stay, with their time; a first load that fails keeps trying quietly
rep("v.at=Date.now()}LIVE[o.k]=v;if(o.k==='nw')renderNews5(); };","v.at=Date.now();try{localStorage.setItem('qx_nw',JSON.stringify({items:v.items,at:v.at}))}catch(e9){}}LIVE[o.k]=v;if(o.k==='nw')renderNews5(); };",1)
rep("function liveGo(o){ if(!o||!o.feed||","try{ var z9=JSON.parse(localStorage.getItem('qx_nw')||'null'); if(z9&&z9.items&&z9.items.length&&!LIVE.nw)LIVE.nw={st:'ok',items:z9.items,at:z9.at,stale:true}; }catch(e9){}\nfunction liveGo(o){ if(!o||!o.feed||",1)
rep("tr((!error||progress)?'Getting headlines…':'Headlines unavailable')+(error&&!progress?retry:'')","tr('Getting headlines…')",1)
# ---- first layer of copy (Hebrew and English)
LINES=[("Your week in Bond’s calendar.","השבוע שלך ביומן של בונד.","Holds your week. Books, moves, and keeps time free.","מחזיק לך את השבוע. קובע, מזיז ושומר לך זמן פנוי."),
 ("Syncs your watch. Plans your week.","מתחבר לשעון שלך. מתכנן לך את השבוע.","Reads your body from your watch. Builds the week around it.","קורא את הגוף שלך מהשעון. בונה את השבוע סביבו."),
 ("Reads receipts. Flags every charge.","קורא קבלות. מסמן כל חיוב.","Every charge is checked. Nothing leaves quietly.","כל חיוב נבדק. שום שקל לא יוצא בשקט."),
 ("Tracks prices. Flags what moves.","עוקב אחרי מחירים. מסמן מה שזז.","Watches what you hold. Speaks only when it matters.","עוקב אחרי מה שאתה מחזיק. מדבר רק כשזה חשוב."),
 ("Orders groceries. Books repairs.","מזמין מצרכים. קובע תיקונים.","Keeps the house running. Groceries arrive, repairs get handled.","הבית מתנהל. המצרכים מגיעים, התקלות מטופלות."),
 ("Watches fares. Books your trips.","עוקב אחרי טיסות. מזמין לך נסיעות.","Finds the right moment to book. Closes the whole trip.","מוצא את הרגע הנכון להזמין. סוגר את כל הנסיעה."),
 ("Remembers the dates. Sends on time.","זוכר את התאריכים. שולח בזמן.","Remembers your people. You never miss a moment.","זוכר את האנשים שלך. שום רגע לא מתפספס.")]
for en,he,en2,he2 in LINES:
    rep('"'+en+'": "'+he+'"','"'+en2+'": "'+he2+'"'); rep(en,en2)
rep("Want a shortlist of emails that need a reply?","From your inbox, only what needs you. I read the rest.")
rep("לרכז לך את המיילים שמחכים לתשובה?","מהמייל שלך, רק מה שדורש אותך. את השאר אני קורא.")
# ---- pension circle cannot be picked yet
rep("function render(keep){ var y=window.scrollY, h='';","(function(){var z=document.createElement('style');z.textContent='.ci[data-c=\"pens\"],.ci[data-toggle4=\"pens\"]{opacity:.42;pointer-events:none}';document.head.appendChild(z)})();\nfunction render(keep){ var y=window.scrollY, h='';",1)
if MODE=='empty':
    rep("function bxEmpty(){ return false; }","function bxEmpty(){ return true; }",1)
    rep("{ (window.parent.QALLCX||[]).forEach(function(i){ window.QFCX[i]=1; }); window.QSIGNED9=1; setTimeout(function(){ try{ window.QFON&&window.QFON(); }catch(e){} try{ fullPage(); }catch(e){} },1200); }","{ }",1)
    rep("train:0,lockscreen:1}","train:0,lockscreen:0}",1)
    rep("S.added=D.map(function(d){ return d.k; }); D.forEach(function(d){ S.sel[d.k]=d.c.slice(0,3).map(function(c){ return c.k; }); });","S.added=[]; D.forEach(function(d){ S.sel[d.k]=[]; });",1)
    e9=open('e9.js',encoding='utf8').read()
    rep("function render(keep){ var y=window.scrollY, h='';", e9+"\nfunction render(keep){ var y=window.scrollY, h='';",1)
    rep("""h+='<div class="fr card" data-card="'+k+'" tabindex="0" role="button" aria-label="'+esc(d.n)+'">'+cardH(d)+'</div>'; });""",
        """var e9=window.QE9&&QE9.off(k); h+='<div class="fr card'+(e9?' e9':'')+'" data-card="'+k+'" tabindex="0" role="button" aria-label="'+esc(d.n)+'">'+(e9?QE9.card(d):cardH(d))+'</div>'; });""",1)
    rep("const goals=[","const goals=window.QE9G=[",1)
    sub(r"window\.render=function\(keep\)\{\s*if\(S\.scr==='lens'\)return;","window.render=function(keep){ if(window.QE9G&&!window.QE9Gd){window.QE9Gd=1;window.QE9G.length=0} if(S.scr==='lens')return;",1)
# ---- the layer: states that cannot be reached by touch, the tasks button, the round Bond on the call screen
css=open('layer.css',encoding='utf8').read(); js=open('layer.js',encoding='utf8').read()
ins='<style id="qx-css">'+css+'</style><bond-script>window.QXM="'+MODE+'";</bond-script><bond-script id="qx-js">'+js+'</bond-script>'
i=s.rfind('</bond-script>')+len('</bond-script>'); s=s[:i]+ins+s[i:]
s=re.sub(r"<title>[^<]*</title>","<title>Bond 8.2 · "+("ריק" if MODE=='empty' else "מלא")+"</title>",s,count=1)
out='/home/claude/work/run/bond82_'+MODE+'.html'
open(out,'w',encoding='utf8').write(s)
print(MODE,'written',len(s),'| mismatches:',len(bad))
for b in bad: print('   !!',b)
