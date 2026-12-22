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

# ---- Face ID, one way everywhere (Roi, 20 Dec, again at 21:35): as on the approval card. The row of actions gives its place to a small
#      glyph and the words Face ID, in the middle of the row; no dialog. The Vault opens from its own button, never by itself.
sub(r"function ask\(opts\)\{\s*if\(blocked\(\)\|\|document\.hidden\)return false;", """function ask(opts){ if(blocked()||document.hidden)return false;
  if(opts&&opts.kind!=='app'){
    let t=null; const q9=window.QTAP9; if(q9&&Date.now()-q9.t<4000&&q9.el&&q9.el.isConnected)t=q9.el;
    if(!t){ t=document.activeElement; while(t&&t.shadowRoot&&t.shadowRoot.activeElement)t=t.shadowRoot.activeElement; if(t===document.body)t=null; }
    if(opts.key==='vault.open'&&!(t&&t.matches&&t.matches('.pb')))return false;
    active=opts; const n9=++ticket;
    let box=null; try{ box=t&&t.closest?t.closest('.td-act,.vop,.dga,.oxa,.qx-acts,.cbopts'):null; }catch(e9){}
    if(!box&&t){ try{ const p9=t.parentElement, pr9=p9&&p9.getBoundingClientRect(); if(p9&&pr9.height<=88&&pr9.height>=28&&p9.children.length<=4)box=p9; }catch(e9){} }
    if(!box&&t){ try{ if(t.getBoundingClientRect().width>40)box=t; }catch(e9){} }
    let r9=null; try{ if(box&&box.isConnected){ r9=box.getBoundingClientRect(); if(r9.width<8||r9.height<8)r9=null; } }catch(e9){}
    const big9=!!(r9&&r9.height>96);
    const f9=document.createElement('div'), cx9=r9?r9.left+r9.width/2:innerWidth/2, cy9=r9?(big9?r9.bottom-34:r9.top+r9.height/2):innerHeight*0.6;
    f9.style.cssText='position:fixed;z-index:2147483000;left:'+cx9+'px;top:'+cy9+'px;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;gap:10px;font:500 15px/1 -apple-system,"SF Pro Text",system-ui,sans-serif;color:#18150F;pointer-events:none;white-space:nowrap;direction:ltr'+(big9?';height:41px;padding:0 20px;border-radius:32px;background:rgba(255,255,255,.86);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.9),0 5px 16px -6px rgba(50,69,94,.3)':'');
    f9.innerHTML='<i style="display:block;flex:none;width:26px;height:26px;border-radius:8px;box-shadow:inset 0 0 0 2px #18150F;box-sizing:border-box"><u style="display:block;width:8px;height:4px;margin:10px auto 0;border:2px solid #18150F;border-top:0;border-radius:0 0 6px 6px;box-sizing:content-box;text-decoration:none"></u></i><span>Face ID</span>';
    document.body.appendChild(f9); let v9=null; if(box&&r9&&!big9){ v9=box.style.visibility; box.style.visibility='hidden'; }
    try{ f9.querySelector('i').animate([{transform:'scale(1)'},{transform:'scale(.84)'}],{duration:550,iterations:2,direction:'alternate',easing:'ease-in-out'}); }catch(e9){}
    setTimeout(()=>{ f9.remove(); if(box&&v9!=null&&box.isConnected)box.style.visibility=v9; if(n9!==ticket||active!==opts)return; active=null; ticket++; if(opts.accept)opts.accept(); },1180);
    return true; }""",1)


# ---- headlines never show an error: the last good ones stay, with their time; a first load that fails keeps trying quietly
rep("v.at=Date.now()}LIVE[o.k]=v;if(o.k==='nw')renderNews5(); };","v.at=Date.now();try{localStorage.setItem('qx_nw',JSON.stringify({items:v.items,at:v.at}))}catch(e9){}}LIVE[o.k]=v;if(o.k==='nw')renderNews5(); };",1)
rep("function liveGo(o){ if(!o||!o.feed||","try{ var z9=JSON.parse(localStorage.getItem('qx_nw')||'null'); if(z9&&z9.items&&z9.items.length&&!LIVE.nw)LIVE.nw={st:'ok',items:z9.items,at:z9.at,stale:true}; }catch(e9){}\nfunction liveGo(o){ if(!o||!o.feed||",1)
rep("tr((!error||progress)?'Getting headlines…':'Headlines unavailable')+(error&&!progress?retry:'')","tr('Getting headlines…')",1)

# ---- personal examples in our language (Roi, 20 Dec 16:33): no live broadcast, no camera, no newspaper, no button out. Two examples: sport with the source's own photos and mark, waves with Bond's watch line
# the Alaska camera is unreachable: not suggested, not matched from typed words
rep("EX=[own('sky').say,own('wv').say,own('nw').say];","own('sky').raw=1; EX=[own('wv').say,own('nw').say];",1)
rep("/aurora|northern lights|זוהר/i.test(v)?'sky':","",1)
rep("['sky',/^(?:(?:מצלמת )?","['sky',/^(?!)(?:(?:מצלמת )?",1)
rep("HE['Sky cameras, waves, headlines']='למשל, הזוהר הצפוני באלסקה';","HE['Sky cameras, waves, headlines']='למשל, הגלים בתל אביב';HE['Tell me when the waves in Tel Aviv pass one metre']='תגיד לי כשהגלים בתל אביב עוברים מטר';",1)
rep("own('wv').say='Show me the wave forecast in Tel Aviv';","own('wv').say='Tell me when the waves in Tel Aviv pass one metre';",1)
rep("own('wv').url='open-meteo.com';","own('wv').url='open-meteo.com';own('wv').src9=['Open-Meteo · sea forecast','Open-Meteo · תחזית ים'];own('nw').src9=['ynet Sport','ynet ספורט'];",1)
# the head of the card: the source's own mark and name
rep(r"""return '<span dir="auto">'+esc(label)+'</span>';""", r"""const o9=own(k); return (o9&&o9.src9?'<img alt="" src="'+fav(o9.url)+'" onerror="this.remove()">':'')+'<span dir="auto">'+esc(o9&&o9.src9?L(o9.src9[0],o9.src9[1]):label)+'</span>';""",1)
# sport: each story keeps its own photo; the first story leads
rep(r"""return [o.raw?'':guessTh(t+' '+l),t,hhmm(x.pubDate)||host(x.link),l,'L',x.link||''];""", r"""return [o.raw?'':guessTh(t+' '+l),t,hhmm(x.pubDate)||host(x.link),l,'L',x.link||'',pic9(x)];""",1)
rep("function nwRow(x,fresh,href){", r"""function pic9(x){ try{ var m=String(x.description||x.content||'').match(/<img[^>]+src=["']([^"']+)["']/i), u=(m&&m[1])||x.thumbnail||(x.enclosure&&x.enclosure.link)||''; u=String(u).replace(/&amp;/g,'&').replace(/^http:/,'https:'); return /^https:\/\//.test(u)?u:''; }catch(e){ return ''; } }
function hero9(x,fresh,href){ return '<li class="nh9"'+(href?' data-href="'+esc(href)+'"':'')+'><span class="nh9p"><img alt="" referrerpolicy="no-referrer" src="'+esc(x[6])+'" onerror="var l=this.parentNode.parentNode;l.className=\'\';this.parentNode.remove()"></span><div class="nt2" dir="'+(/[\u0590-\u05FF]/.test(x[1])?'rtl':'ltr')+'"><b dir="auto">'+esc(x[1])+'</b><i><u>'+esc(x[2])+'</u></i></div></li>'; }
(function(){ var z=document.createElement('style'); z.textContent='.nws .th{position:relative}.nws .th .ph9{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.nws li.nh9{position:relative;display:block;padding:0;margin:4px 0 2px;border-top:0;border-radius:14px;overflow:hidden;background:rgba(20,28,40,.06)}.nws li.nh9 .nh9p{display:block;aspect-ratio:16/9}.nws li.nh9 .nh9p img{display:block;width:100%;height:100%;object-fit:cover}.nws li.nh9 .nt2{position:absolute;inset:auto 0 0 0;padding:36px 12px 10px;background:linear-gradient(rgba(8,12,20,0),rgba(8,12,20,.8));color:#fff}.nws li.nh9 .nt2 b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#fff;font-size:15.5px;line-height:1.27;font-weight:600;letter-spacing:-.01em}.nws li.nh9 .nt2 i{display:none}.nws li.nh9+li{border-top:0}.news8{font-size:12px;color:rgba(20,23,28,.5)}.ocs .bb2,.pw-card .bb2{justify-content:flex-start;direction:inherit;background:none;height:28px;margin:11px 14px 0;padding:0;gap:8px;font-size:13.5px;font-weight:600;color:#14171C;letter-spacing:-.01em}.ocs .bb2 img,.pw-card .bb2 img{width:20px;height:20px;border-radius:6px;box-shadow:0 0 0 .5px rgba(20,28,40,.14)}.ocs[data-oc="wv"] .ocw::after{opacity:0}.wl9{display:flex;gap:9px;align-items:flex-start;margin:12px 2px 0;font-size:13.5px;line-height:1.36;color:#14171C;letter-spacing:-.005em}.wl9 i{flex:none;width:7px;height:7px;margin-top:6px;border-radius:50%;background:#2E8BDF;box-shadow:0 0 0 4px rgba(46,139,223,.15)}'; document.head.appendChild(z); })();
function nwRow(x,fresh,href){""",1)
rep(r"""(x[0]?'<span class="th">'+(TH[x[0]]||TH.fb)+'</span>':'')""", r"""(x[0]?'<span class="th">'+(TH[x[0]]||TH.fb)+(x[6]?'<img class="ph9" alt="" loading="lazy" referrerpolicy="no-referrer" src="'+esc(x[6])+'" onerror="this.remove()">':'')+'</span>':'')""",1)
rep(".map(x=>nwRow(x,false,x[5]||'https://www.ynet.co.il/sport'))",".map((x,i9)=>(i9===0&&x[6]?hero9:nwRow)(x,false,x[5]||'https://www.ynet.co.il/sport'))",1)
# waves: three days ahead, the last good reading stays, and Bond's watch line under the chart
rep("forecast_days=3'","forecast_days=4'",1)
rep("let marine=null,fetching=false,nextMarine=0;","let marine=null,fetching=false,nextMarine=0; try{const m9=JSON.parse(localStorage.getItem('qx_wv')||'null');if(m9&&Array.isArray(m9.levels)&&m9.levels.length===13&&Date.now()-m9.at<43200000)marine=m9}catch(e9){}",1)
rep("marine={levels,times,v:current.wave_height,atHour:current.time.slice(11,16),at:now};","const all9=hourly.wave_height.slice(start,start+73),tt9=hourly.time.slice(start,start+73);let f9=null;for(let i9=1;i9<all9.length;i9++){if(Number.isFinite(all9[i9])&&all9[i9]>=1){f9={t:tt9[i9],v:all9[i9]};break}}\n  marine={levels,times,v:current.wave_height,atHour:current.time.slice(11,16),at:now,first:f9,span:all9.length};try{localStorage.setItem('qx_wv',JSON.stringify(marine))}catch(e9){}",1)
sub(r"if\(!marine\|\|now-marine\.at>=1800000\)\{\s*r\.empty=true;r\.retry=!!nextMarine&&!fetching;\s*r\.text=r\.retry\?L\('Forecast unavailable','התחזית לא זמינה'\):L\('Checking the forecast…','בודק את התחזית…'\);", "if(!marine||now-marine.at>=43200000){\n  r.empty=true;r.retry=false;\n  r.text=L('Checking the forecast…','בודק את התחזית…');",1)
rep("r.value=metres(v);r.unit=atHour;", r"""r.value=metres(v);r.unit=atHour;
 if(marine.span>=60){ const d9=t=>new Intl.DateTimeFormat(L('en-GB','he-IL'),{weekday:'long',timeZone:'UTC'}).format(new Date(t+':00Z')), f=marine.first;
  r.watch=v>=1?L('Over one metre right now.','הגלים מעל מטר עכשיו.'):f?L('Passing one metre on '+d9(f.t)+', around\u00A0'+f.t.slice(11,16)+'. I will tell you before.','עוברים מטר ב'+d9(f.t)+', בסביבות\u00A0\u2068'+f.t.slice(11,16)+'\u2069. אעדכן אותך לפני.'):L('Staying under one metre for the next three days. I keep checking.','נשארים מתחת למטר בשלושת הימים הקרובים. אני ממשיך לבדוק.'); }""",1)
rep("const stamp=wave?L('Wave forecast','תחזית גובה הגלים'):src.unit;","const stamp=wave?L('Wave height now','גובה הגלים עכשיו'):src.unit;",1)
rep(r"""+pulseGraphic(k,src)+
 ('<ul class="bs2">'+src.rows.map""", r"""+pulseGraphic(k,src)+(wave&&src.watch?'<p class="wl9" dir="auto"><i></i><span>'+esc(src.watch)+'</span></p>':'')+
 (wave&&preview?'':'<ul class="bs2">'+src.rows.map""",1)


# ---- Roi, 20 Dec 16:46: no graphs of ours. The card is a window of Bond's own browser on the source itself. Surfline's forecast for Hilton Beach, and a science site. Our wave graph leaves the examples
SURF=open('/home/claude/work/qx/surfline_b64.txt').read().strip()
OLDST=__import__('json').dumps(__import__('json').load(open('/home/claude/work/qx/wv_old.json',encoding='utf8'))['st'],ensure_ascii=False)
rep("var OC=['nw','wv']","var OC=['nw','sf','sci']",1)
rep("own('sky').raw=1; EX=[own('wv').say,own('nw').say];","own('sky').raw=1; own('wv').raw=1; EX=[own('nw').say];",1)
rep("/wave|surf|גלים|תחזית הים/i.test(v)?'wv':","/wave|surf|גלים|תחזית הים/i.test(v)?'sf':/science|מדע/i.test(v)?'sci':",1)
rep("['wv',/^(?:","['wv',/^(?!)(?:",1)
rep("own('wv').src9=['Open-Meteo · sea forecast','Open-Meteo · תחזית ים'];own('nw').src9=['ynet Sport','ynet ספורט'];", "own('nw').src9=['ynet Sport','ynet ספורט'];own('nw').name9='ynet';own('nw').go='https://www.ynet.co.il/sport';\n OWN.push({k:'sf',say:'Show me the waves in Tel Aviv, from Surfline',title:'Surfline, Tel Aviv',ic:'sea',tpl:'wv',url:'surfline.com',name9:'Surfline',src9:['Surfline','Surfline'],go:'https://www.surfline.com/surf-report/hilton-beach/584204204e65fad6a770913b',st:"+OLDST+"},{k:'sci',say:'What is new in science today',title:'Science news',ic:'news',tpl:'feed9',feed:'https://scitechdaily.com/feed/',url:'scitechdaily.com',name9:'SciTechDaily',src9:['SciTechDaily','SciTechDaily'],go:'https://scitechdaily.com/',st:[{}]});\n HE['Show me the waves in Tel Aviv, from Surfline']='תראה לי את הגלים בתל אביב, מסרפליין';HE['Surfline, Tel Aviv']='סרפליין, תל אביב';HE['What is new in science today']='מה חדש במדע היום';HE['Science news']='חדשות המדע';\n EX=[own('nw').say,own('sf').say,own('sci').say];",1)
rep("function winIn(o,r){ if(o.tpl==='live')return live9(o);", r"""function shot9(o){ return '<div class="wb9 sh9"><img alt="" src="'+o.img+'"></div>'; }
function site9(o){ return '<div class="wb9 st9"><iframe src="'+esc(o.page)+'" title="" scrolling="no" tabindex="-1" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin"></iframe></div>'; }
function fit9(){ try{ app.querySelectorAll('.wb9.st9').forEach(function(e){ var w=e.clientWidth; if(w)e.style.setProperty('--s',(w/390).toFixed(4)); }); }catch(e){} }
(function(){ var z=document.createElement('style'); z.textContent='.bi2:has(.wb9){padding:0}.bi2:has(.wb9) .news8{padding:0 14px;margin:6px 0 6px}.wb9{position:relative;overflow:hidden;direction:ltr;background:#f2f4f7}.wb9.sh9 img{display:block;width:100%;height:auto}.wb9.st9{height:620px}.wb9.st9 iframe{position:absolute;inset:calc(var(--s,.68) * -66px) auto auto 0;width:390px;height:1100px;border:0;transform-origin:0 0;transform:scale(var(--s,.68));pointer-events:none;background:#fff}'; document.head.appendChild(z);
  try{ new MutationObserver(function(){ clearTimeout(fit9.t); fit9.t=setTimeout(fit9,40); }).observe(app,{childList:true,subtree:true}); window.addEventListener('resize',fit9); }catch(e){} })();
function winIn(o,r){ if(o.tpl==='shot')return shot9(o); if(o.tpl==='site')return site9(o); if(o.tpl==='feed9')return sci9(o); if(o.tpl==='live')return live9(o);""",1)


# ---- Roi, 20 Dec 17:02: nothing cut in the examples; science as a lead story with its picture; one clear way to open, close and go to the source
rep("function fit9(){", r"""var SC9={items:null,at:0,busy:0};
function sci9(o){ var it=SC9.items; if(!it){ try{ it=JSON.parse(localStorage.getItem('qx_sci')||'null'); }catch(e){} } if(!it||!it.length)return '<div class="pw-off4" role="status">'+esc(LANG==='he'?'טוען כתבות…':'Getting stories…')+'</div>'; return '<ul class="nws">'+it.map(function(x,i){ return (i===0&&x[6]?hero9:nwRow)(x,false,x[5]||o.go); }).join('')+'</ul>'; }
function sciDraw(){ try{ app.querySelectorAll('[data-oc="sci"] .bi2,[data-own="sci"] .bi2').forEach(function(t){ var c=sci9(own('sci'))+(t.closest('[data-own]')?bar9(own('sci')):''); if(t.innerHTML!==c){ t.innerHTML=c; var el=t.closest('[data-own]'); if(el)fitOwn(el); } }); }catch(e){} }
function sciLoad(){ if(SC9.busy||Date.now()-SC9.at<600000)return; SC9.busy=1;
  fetch('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(own('sci').feed)).then(function(r){ return r.json(); }).then(function(j){ if(j&&j.status==='ok'&&j.items&&j.items.length){ var a=j.items.slice(0,6).map(function(x){ return ['',txt(x.title),hhmm(x.pubDate)||'',txt(x.description).slice(0,120),'L',x.link||'',pic9(x)]; }), h=-1, i; for(i=0;i<a.length;i++)if(a[i][6]){ h=i; break; } if(h>0)a.unshift(a.splice(h,1)[0]); SC9.items=a; SC9.at=Date.now(); try{ localStorage.setItem('qx_sci',JSON.stringify(a)); }catch(e){} sciDraw(); } }).catch(function(){}).then(function(){ SC9.busy=0; }); }
setInterval(function(){ try{ if(!document.hidden&&(S.scr==='add'||S.own.indexOf('sci')>=0))sciLoad(); }catch(e){} },3000);
function bar9(o){ return o&&o.go?'<div class="go9" role="link" data-href="'+esc(o.go)+'"><span>'+esc((LANG==='he'?'לפתוח ב־':'Open in ')+(o.name9||o.url))+'</span><i>↗</i></div>':''; }
(function(){ var z=document.createElement('style'); z.textContent='.ocs .ocw{height:auto}.ocs .ocw::after{opacity:0}.oca{align-items:stretch}.ocs{display:flex;flex-direction:column}.ocs .bw2{flex:1}.ocs .nws li:nth-child(n+3){display:none}.ocs .nws li .nt2 em{display:none}.ocs .nws li:not(.nh9) .nt2 b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ocs .nws li.nh9 .nh9p{aspect-ratio:2/1}.ocs .nws li:not(.nh9){padding:8px 0}.ocs .nws .th{width:44px;height:44px;border-radius:10px}.bb2 .at9{margin-inline-start:auto;font-style:normal;font-size:12px;font-weight:500;color:rgba(20,23,28,.5);font-variant-numeric:tabular-nums;white-space:nowrap}.bb2 .at9+.cv9{margin-inline-start:10px}.ocs .sh9{aspect-ratio:659/545}.ocs .sh9 img{position:absolute;inset:0 auto auto 0;width:100%}.nws .th{background:rgba(20,28,40,.06)}.go9{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0 2px;padding:13px 14px;border-radius:14px;background:rgba(20,28,40,.05);font-size:14.5px;font-weight:600;color:#14171C;letter-spacing:-.01em;cursor:pointer}.bi2:has(.wb9) .go9{margin:10px 12px 12px}.go9 i{font-style:normal;opacity:.5}.bb2 .cv9{flex:none;margin-inline-start:auto;margin-inline-end:5px;width:8px;height:8px;border-inline-end:1.8px solid #14171C;border-bottom:1.8px solid #14171C;transform:rotate(45deg);opacity:.38;transition:transform .3s ease}.ex .bb2 .cv9{transform:translateY(4px) rotate(-135deg)}'; document.head.appendChild(z); })();
function fit9(){""",1)
rep(r"""(x[0]?'<span class="th">'+(TH[x[0]]||TH.fb)+(x[6]?""", r"""(x[0]||x[6]?'<span class="th">'+(x[0]?(TH[x[0]]||TH.fb):'')+(x[6]?""",1)
rep(r"""'"><div class="bi2">'+content+'</div></div></div>';""", r"""'"><div class="bi2">'+content+(preview?'':bar9(own(k)))+'</div></div></div>';""",1)
rep(r"""+'<span dir="auto">'+esc(o9&&o9.src9?L(o9.src9[0],o9.src9[1]):label)+'</span>';""", r"""+'<span dir="auto">'+esc(o9&&o9.src9?L(o9.src9[0],o9.src9[1]):label)+'</span>'+(o9&&o9.at9?'<em class="at9">'+esc(L('Checked ','נבדק ')+o9.at9)+'</em>':'')+(preview?'':'<i class="cv9"></i>');""",1)
rep("hr?hr.getAttribute('data-href'):(oo.go||('https://www.'+oo.url)); goWeb(u); return; }","hr?hr.getAttribute('data-href'):''; if(u){ goWeb(u); return; } }",1)


# ---- Roi, 20 Dec 17:28: the identifier stays and is marked soon; after "not now" no further offer card comes up (in the demo: until the page is reloaded)
rep("else { y.dg.no[o[0]]=1; y.dg.nn=y.dg.nn||{};","else { window.QDGQ=1; y.dg.no[o[0]]=1; y.dg.nn=y.dg.nn||{};",1)
rep("function dgCard(){ if(!QFL.dg)return '';","function dgCard(){ if(!QFL.dg||window.QDGQ)return '';",1)


# ---- Roi, 20 Dec 17:50
# profile: the switch is marked soon (the card stays as it was); the name is fixed
rep(r"""nxSw(on),'role="switch" tabindex="0" class="tg" data-bdp="idtoggle" aria-checked="'+on+'"'))""", r"""'<em style="font-style:normal;font-size:13px;font-weight:600;color:rgba(20,23,28,.55);padding:6px 12px;border-radius:999px;background:rgba(20,28,40,.07);white-space:nowrap">'+T('Soon','בקרוב')+'</em>','class="tg" aria-disabled="true"'))""",1)
sub(r"function ownerField\(\)\{\s*var value=sset\(\)\.name\|\|sset\(\)\.call\|\|'';\s*return '<label class=\"bdp-id-owner\">", """function ownerField(){ var value=sset().name||sset().call||''; return '<b dir="auto" style="font-weight:600">'+E(value)+'</b>'; return '<label class="bdp-id-owner">""",1)
# the card form asks for the name on the card; sample cards carry the holder's name
rep("T('Card name','שם הכרטיס')","T('Name on card','שם בעל הכרטיס')",1)
rep("T('For example, Travel','למשל, נסיעות')","T('As printed on the card','כמו שמודפס על הכרטיס')",1)
rep("['v1','Visa','Everyday card',0,'4417'],['v2','Mastercard','Travel',8,'0932']","['v1','Visa','DANI LEVI',0,'4417'],['v2','Mastercard','DANI LEVI',8,'0932']",1)
rep(r"<u>Everyday card<\/u>", r"<u>DANI LEVI<\/u>")
rep(r"<b>Mastercard<\/b><u>Travel<\/u>", r"<b>Mastercard<\/b><u>DANI LEVI<\/u>")
rep('"Everyday card, from your Vault": "כרטיס יומיומי, מהכספת שלך"','"Everyday card, from your Vault": "מהכספת שלך"')
# WhatsApp and Instagram are open to everyone for now
rep("if(t9!='adv'&&t9!='pro'){bdPlanInfo(o[0]);return;}","",1)
rep("if((id==='z1'||id==='z2')&&!['adv','pro'].includes(pln().tier)){bdPlanInfo(id);return;}","",1)
rep("return (r[0]=='z1'||r[0]=='z2')&&t9!='adv'&&t9!='pro'; };","return false; };",1)
rep(" It comes with the Advanced plan.","")
rep(" זה חלק מהמנוי המתקדם.","")
rep("'See Advanced'","'Connect it'")
rep('"See Advanced": "לראות את המתקדם"','"See Advanced": "לראות את המתקדם", "Connect it": "לחבר"')
# the keyboard: the app keeps to the visible part of the screen instead of sliding away under it
rep('<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">','<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">',1)
# arranging: in the long-press mode a card dragged up or down moves to that place
rep("var LPT=0, LP=null;", """function reord9(c,ty){ try{ var ko=c.getAttribute('data-own'), k=c.getAttribute('data-card'), arr=ko?S.own:S.added, key=ko||k, attr=ko?'data-own':'data-card';
  var els=[].slice.call(app.querySelectorAll('['+attr+']')).filter(function(e){ return arr.indexOf(e.getAttribute(attr))>=0; }), r=c.getBoundingClientRect(), mid=r.top+r.height/2+ty, to=0;
  els.forEach(function(e){ if(e===c)return; var q=e.getBoundingClientRect(); if(mid>q.top+q.height/2)to++; });
  var from=arr.indexOf(key); if(from<0||from===to)return; arr.splice(from,1); arr.splice(Math.min(to,arr.length),0,key); window.QORD9=1; render(true); }catch(x){} }
(function(){ var z=document.createElement('style'); z.textContent='.scr.ed [data-card],.scr.ed [data-own]{touch-action:none}'; document.head.appendChild(z); })();
var LPT=0, LP=null;""",1)
rep("if(!LP.drag){ if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return; LP.drag=true;", """if(!LP.drag&&!LP.v&&Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){ LP.v=true; LP.sy=window.scrollY; LP.c.classList.add('drg'); LP.c.style.position='relative'; LP.c.style.zIndex='6'; try{ LP.c.setPointerCapture(LP.id); }catch(x){} }
  if(LP.v){ if(e.clientY<130)window.scrollBy(0,-10); else if(e.clientY>innerHeight-170)window.scrollBy(0,10); LP.dy=(e.clientY-LP.y)+(window.scrollY-LP.sy); LP.c.style.transform='translateY('+LP.dy.toFixed(1)+'px) scale(1.02)'; try{ e.preventDefault(); }catch(x){} return; }
  if(!LP.drag){ if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return; LP.drag=true;""",1)
rep("var c=LP.c, dx=LP.dx, drag=LP.drag; LP=null; if(!drag)return;","var c=LP.c, dx=LP.dx, drag=LP.drag, v9=LP.v, ty9=LP.dy||0; LP=null; if(v9){ LPT=Date.now(); c.classList.remove('drg'); c.style.transform=''; c.style.zIndex=''; reord9(c,ty9); return; } if(!drag)return;",1)
rep("tr(on?'Slide a card to the side to take it off.':leadT())","tr(on?'Drag a card to move it. Slide it to the side to take it off.':leadT())",1)
sub(r'"Slide a card to the side to take it off\.": "([^"]*)"', r'"Slide a card to the side to take it off.": "\1", "Drag a card to move it. Slide it to the side to take it off.": "גוררים כרטיס כדי להזיז אותו. מחליקים הצידה כדי להסיר."',1)


# ---- Roi, 20 Dec 20:09: the independence meter in the message bar is short and exact
rep("function mdLabel(){return MODES[choice8()][2]+(pendingLevel8?levelText8(' · once',' · הפעם'):'')}","function mdLabel(){return MODES[choice8()][2]}",1)
rep("'<div class=\"onceNote8\">'+levelText8('For this request only','לבקשה הזאת בלבד')+' · '+levelText8('Default','ברירת המחדל')+' '+MODES[mode()][2]+'</div>'","'<div class=\"onceNote8\">'+levelText8('This task only. The default is in Settings.','רק למשימה הזאת. הקבוע בהגדרות.')+'</div>'",1)
rep("'</b><span>'+MODES[k][1]+'</span><i></i></button>'; }).join('');", "'</b><span>'+levelText8({adv:'The last press is yours.',ask:'Then does it.',act:'Tells you right after.'}[k],{adv:'הלחיצה האחרונה שלך.',ask:'ואז מבצע.',act:'ומעדכן מיד אחרי.'}[k])+'</span><i></i></button>'; }).join('');",1)


# ---- Roi, 20 Dec 20:25: plain words in the calendar
rep('"Standup, 20 min": "סטנדאפ, 20 דק׳"','"Standup, 20 min": "פגישת צוות, 20 דקות"')
rep('"Standup": "סטנדאפ"','"Standup": "פגישת צוות"')
rep('"in 20 min": "בעוד 20 דק׳"','"in 20 min": "בעוד 20 דקות"')
rep("הסטנדאפ ב09:00","פגישת הצוות ב09:00")
rep("הבא: סטנדאפ, 09:00","הבא: פגישת צוות, 09:00")
rep("לסטנדאפ צריך לצאת עד 08:35","לפגישת הצוות צריך לצאת עד 08:35")

# ---- Roi, 20 Dec 21:35. One button everywhere, changed where the app itself defines it; one Face ID everywhere; the Vault opens
#      from its own button; the names on the cards are the person's; files are chosen from the same small menu.
SILVER9="background:linear-gradient(156deg,rgba(255,255,255,.9),rgba(255,255,255,.44) 56%,rgba(248,251,255,.7))!important;color:#19212C!important;box-shadow:inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)!important"
rep("var BTN='background:#14171C!important;color:#fff!important;box-shadow:none!important';","var BTN='"+SILVER9+"';",1)
rep(".pb{margin-top:30px;display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 24px 0 20px;border-radius:25px;background:#18150F;color:#F3F1EB;font-style:normal;font-size:16px;font-weight:500;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    ".pb{margin-top:30px;display:inline-flex;align-items:center;justify-content:center;gap:10px;height:41px;padding:0 24px;border-radius:32px;"+SILVER9+";-webkit-backdrop-filter:blur(18px) saturate(1.35);backdrop-filter:blur(18px) saturate(1.35);font-style:normal;font-size:15px;font-weight:500;cursor:pointer;-webkit-tap-highlight-color:transparent}",1)
rep(".cwl i{font-style:normal;flex:none;height:30px;padding:0 13px;border-radius:15px;display:grid;place-items:center;font-size:13px;font-weight:590;background:#14171C;color:#F4F2EC}",
    ".cwl i{font-style:normal;flex:none;height:32px;padding:0 15px;border-radius:16px;display:grid;place-items:center;font-size:13.5px;font-weight:500;"+SILVER9+"}",1)
# the Vault, locked: a card with a frame like the rest, and one button in its row of actions
sub(r"""\+'<div class="vst lk" aria-hidden="true" style="height:226px"><div class="vsi"><div class="vc fr" style="--vf:var\(--pz\)"><i class="vcf"></i></div></div><i class="vfr"></i><i class="vlk2">'\+yg\('vt',1\.5\)\+'</i></div>'\s*\+'<div class="vop"><em class="pb" role="button" tabindex="0" data-v="open">'\+yg\('face',1\.6\)\+bxT\('Open with Face ID','פתיחה עם Face ID'\)\+'</em></div>';""",
    """+'<div class="vlf9"><div class="vst lk" aria-hidden="true" style="height:226px"><div class="vsi"><div class="vc fr" style="--vf:var(--pz)"><i class="vcf"></i></div></div><i class="vfr"></i><i class="vlk2">'+yg('vt',1.5)+'</i></div>'
      +'<div class="vop"><em class="pb" role="button" tabindex="0" data-v="open">'+bxT('Open','פתיחה')+'</em></div></div>';""",1)
# the name printed on a card is the person's name
rep("i?bxT('Travel','נסיעות'):bxT('Everyday','יומיומי')","'DANI LEVI'",1)
# the month that ended can be shown on the plan page
rep("function capacity8(p){return 1+(p.packs8||0)/5}","function capacity8(p){return 1+(p.packs8||0)/5}  window.QXPLAN=function(o){ var p=pln(); if(o===undefined){ var c={}; Object.keys(p).forEach(function(k){ c[k]=p[k]; }); return c; } Object.keys(p).forEach(function(k){ delete p[k]; }); Object.keys(o).forEach(function(k){ p[k]=o[k]; }); };",1)
# files (Roi, 22 Dec): the plus menu and the files sheet are the app's own again: one 'Files' entry, then the sheet with its two tiles, then the list with its way back. Only the tiles' size changes, in layer.css
rep('"Electricity, October": "חשמל, אוקטובר"','"Electricity, October": "חשמל, אוקטובר", "Water, Sep–Oct": "מים, ספטמבר ואוקטובר"')

# the profile: the name is plain text, and the note about the demo leaves the page
rep("""return '<b dir="auto" style="font-weight:600">'+E(value)+'</b>';""","""return '<b dir="auto" style="font-weight:600;user-select:none;-webkit-user-select:none;cursor:default">'+E(value)+'</b>';""",1)
sub(r"h\+=foot\(T\('Use sample details\. Edits last until the page reloads\.','[^']*'\)\)\+\s*group\(","h+=group(",1)

# ---- Roi, 20 Dec 22:34: the plans carry no description for now; nothing of the name editing is left in the code
sub(r"var details=q\[0\]==='bond'\?T\('For personal use','[^']*'\):q\[0\]==='adv'\?T\('Includes business connections','[^']*'\):T\('Business connections and 10× the base usage','[^']*'\);","var details='';",1)
sub(r"""(return '<b dir="auto" style="font-weight:600;user-select:none;-webkit-user-select:none;cursor:default">'\+E\(value\)\+'</b>';)\s*return '<label class="bdp-id-owner">.*?</svg></label>'""", r"\1",1)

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
    # an empty account, inside a card: the same card as on the page, no sample brief, an empty calendar, and a source offered only where it is the card's own
    rep("""'<div class="fr">'+bar(d)+monthH()+timeSaved4()+briefH(d)+'</div><div class="fr"><div class="plate dy" id="dy">'+dayH()+'</div></div>':'<div class="fr">'+card(d,true)+briefH(d)+'</div>';""",
        """'<div class="fr">'+(window.QE9&&QE9.off('cal')?QE9.bar(d):bar(d))+monthH()+timeSaved4()+'</div><div class="fr"><div class="plate dy" id="dy">'+dayH()+'</div></div>':'<div class="fr'+(window.QE9&&QE9.off(d.k)?' card e9in':'')+'">'+(window.QE9&&QE9.off(d.k)?QE9.card(d,1):card(d,true)+briefH(d))+'</div>';""",1)
    rep("const calendarTemplate=Object.fromEntries(","Object.keys(CAL).forEach(function(k){ delete CAL[k]; });\nconst calendarTemplate=Object.fromEntries(",1)
    rep("function sourceLink(k){\n const label=","function sourceLink(k){\n if(k==='wal'||k==='trv'||k==='hom')return '';\n const label=",1)
    # one rule (Roi, 21 Dec 00:36): a card with no data and no active circle has nothing to spread open, so one tap goes in. From the first active circle or the first data: one tap opens it, the second goes in
    rep("if((el=t.closest('[data-card]'))){ if(el.classList.contains('ex')){","if((el=t.closest('[data-card]'))){ if(el.classList.contains('ex')||(el.classList.contains('e9')&&!((S.sel[el.getAttribute('data-card')]||[]).length))){",1)
    # an empty account: a chosen circle shows its place on the board without sample content, and no sample line from Bond under the board
    rep("function part(d,c){ var hd=","function part(d,c){ if(window.QE9&&QE9.off(d.k))return QE9.part(d,c); var hd=",1)
    rep("if(s.length>1)h+='<div class=\"part\"><div class=\"bond\">","if(s.length>1&&!(window.QE9&&QE9.off(d.k)))h+='<div class=\"part\"><div class=\"bond\">",1)
    # an empty account has no past conversation: after sign-in Messages holds only Bond's first lines
    rep("function homeSeed(){ if(S.hv!==2&&!S.th&&!S.wm){ S.h=null; S.hv=2; } if(S.h)return; S.h=[","function homeSeed(){ if(S.hv!==2&&!S.th&&!S.wm){ S.h=null; S.hv=2; } if(S.h)return; if(!S.th&&!S.wm){ S.h=[]; return; } S.h=[",1)
    rep("const goals=[","const goals=window.QE9G=[",1)
    sub(r"window\.render=function\(keep\)\{\s*if\(S\.scr==='lens'\)return;","window.render=function(keep){ if(window.QE9G&&!window.QE9Gd){window.QE9Gd=1;window.QE9G.length=0} if(S.scr==='lens')return;",1)
# ---- final pass, 21 Dec: one line on the home page was left in English
rep('"Morning brief": "בריף בוקר",','"Morning brief": "בריף בוקר", "₪2,140 of ₪2,800 this month": "₪2,140 מתוך ₪2,800 החודש",')
# ---- Roi, 21 Dec 01:08: circles of one kind share one shape. Yoga had the days of the week; Pilates and training now have them too
rep('"when": "Fri 08:30", "act": "Confirm",','"when": "Fri 08:30", "act": "Confirm", "week": [0, 0, 0, 0, 0, 2, 0],',1)
rep('"when": "Sun 06:30", "act": "Move",','"when": "Sun 06:30", "act": "Move", "week": [2, 0, 0, 0, 0, 0, 0],',1)
# ---- Roi, 20 Dec 23:26: a number where everything is connected; the ceiling line without commas and a full stop; one silver button inside the cards too
if MODE!='empty':
    rep("const duration=LANG==='he'?'טרם נמדד':'Not measured yet';","const duration=LANG==='he'?'3 שעות ו־40 דקות':'3 h 40 min';",1)
rep("T('Up to these limits, at “Act alone”, Bond pays and tells you right after.','עד התקרה, ברמת ״תפעל לבד״, בונד משלם ומעדכן מיד אחרי.')","T('Up to these limits Bond pays on his own and tells you right after','עד התקרה בונד משלם לבד ומעדכן מיד אחרי')",1)
rep('"Today, 14:00–15:00": "היום, בין 14:00 ל15:00"','"Today, 14:00–15:00": "היום, 14:00 עד 15:00"',1)
rep('"Today, 14:00–15:00": "היום, 14:00–15:00"','"Today, 14:00–15:00": "היום, 14:00 עד 15:00"',1)
SIL9=open('silver.txt').read()
rep(".ci[data-c=\"pens\"],.ci[data-toggle4=\"pens\"]{opacity:.42;pointer-events:none}'",".ci[data-c=\"pens\"],.ci[data-toggle4=\"pens\"]{opacity:.42;pointer-events:none}html body .scr .pill,html body .scr .bline button,html body .bline button,html body .done button{"+SIL9+"}html body .scr .pill{background:linear-gradient(156deg,#F8F9F9,#D9DCE0 56%,#E6E9EF)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;height:34px!important;min-height:34px!important;padding:0 16px!important;font-size:14px!important;border-radius:17px!important}html body .done button{background:linear-gradient(156deg,#F8F9F9,#D9DCE0 56%,#E6E9EF)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html body .blgo{background:linear-gradient(156deg,#F8F9F9,#D9DCE0 56%,#E6E9EF)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#19212C!important;border:0!important;border-radius:32px!important;box-shadow:inset 0 1px .6px #fff,inset 0 0 0 .6px rgba(255,255,255,.867),0 5px 16px -6px rgba(50,69,94,.26),0 1px 3px rgba(50,69,94,.055)!important}'",1)
# ---- the layer: states that cannot be reached by touch, the tasks button, the round Bond on the call screen
css=open('layer.css',encoding='utf8').read(); js=open('layer.js',encoding='utf8').read()
ins='<style id="qx-css">'+css+'</style><bond-script>window.QXM="'+MODE+'";</bond-script><bond-script id="qx-js">'+js+'</bond-script>'
i=s.rfind('</bond-script>')+len('</bond-script>'); s=s[:i]+ins+s[i:]
s=re.sub(r"<title>[^<]*</title>","<title>Bond · "+("כניסה" if MODE=='entry' else "8.3 · ריק" if MODE=='empty' else "8.3 · מלא")+"</title>",s,count=1)
import time
BID=time.strftime('%m%d%H%M%S')
VER='<script>(function(){var B="'+BID+'";if(location.protocol.indexOf("http")!==0)return;try{fetch("version-'+MODE+'.txt?"+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(v){v=(v||"").trim();if(!v||v===B)return;var m=/[?&]b=([^&]+)/.exec(location.search);if(m&&m[1]===v)return;location.replace(location.pathname+"?b="+encodeURIComponent(v));}).catch(function(){});}catch(e){}})();</script>'
hi=s.find('<head>'); assert hi>=0
s=s[:hi+6]+VER+s[hi+6:]
open('/home/claude/work/run/version-'+MODE+'.txt','w').write(BID)
out='/home/claude/work/run/bond82_'+MODE+'.html'
open(out,'w',encoding='utf8').write(s)
print(MODE,'written',len(s),'| mismatches:',len(bad))
for b in bad: print('   !!',b)
