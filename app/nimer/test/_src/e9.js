window.QE9=(function(){
  var NEED={cal:['c2','c11'],sport:['c6','c7','c9'],wal:['c1','c4'],trv:['c1','c4'],hom:['c1','c4'],ppl:['c12'],inv:[]};
  var TX={sport:['Works without a watch too','עובד גם בלי שעון'],inv:['Your holdings will join here','האחזקות שלך יצטרפו לכאן'],ppl:['Works without it too','עובד גם בלי'] };
  var GO={cal:['Connect a calendar','חיבור יומן'],sport:['Connect a watch','חיבור שעון'],wal:['Connect email','חיבור מייל'],hom:['Connect email','חיבור מייל'],trv:['Connect email','חיבור מייל'],ppl:['Connect contacts','חיבור אנשי קשר'],inv:['Add to watchlist','הוספה למעקב']};
  var SUB={cal:['Meetings, free time and reminders','פגישות, זמן פנוי ותזכורות']};
  var st=document.createElement('style');
  st.textContent='.card.e9 .bline.e9b{justify-content:flex-start;gap:12px;padding:10px 6px 2px}.e9t{font-size:13.5px;line-height:1.3;color:rgba(20,23,28,.58)}html.blnight .e9t{color:#bac2ce}.e9w{margin-top:4px;border-radius:22px;overflow:hidden}.e9p .nm b{white-space:nowrap}.e9p .hd{align-items:center}.e9rings{display:flex;justify-content:space-around;align-items:center;padding:20px 8px 15px;background:linear-gradient(180deg,#1C2128,#11151A);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.08)}.e9rings>div{display:flex;flex-direction:column;align-items:center;gap:9px}.e9rings svg{display:block;width:60px;height:60px;overflow:visible}.e9rings em{font-style:normal;font-size:12px;font-weight:500;color:#EEF1F5}.e9wal{padding:10px 8px 0;overflow:hidden;border-radius:0 0 22px 22px}.e9wal i{display:block;border-radius:15px;box-shadow:inset 0 0 0 .6px rgba(255,255,255,.6),inset 0 1px 0 rgba(255,255,255,.7)}.e9wal i:first-child{height:60px;margin:0 14px;background:linear-gradient(270deg,#E7847B 0%,#EFB3AC 46%,#F5E4E1 84%,#F7F1EF 100%)}.e9wal i:last-child{position:relative;height:84px;margin-top:-32px;border-radius:15px 15px 0 0;background:linear-gradient(270deg,#7C88DD 0%,#A9B2EA 46%,#DDE1F5 84%,#EEF0F8 100%);box-shadow:inset 0 0 0 .6px rgba(255,255,255,.6),inset 0 1px 0 rgba(255,255,255,.8),0 -8px 16px -9px rgba(30,40,80,.42)}.e9wal i:last-child::after{content:\'\';position:absolute;inset-inline-end:16px;top:22px;width:30px;height:22px;border-radius:6px;box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.75)}.e9line{padding:26px 18px 16px;background:rgba(255,255,255,.72)}.e9line ol{position:relative;display:flex;justify-content:space-between;margin:0;padding:0;list-style:none}.e9line ol::before{content:\'\';position:absolute;left:4px;right:4px;top:3.5px;height:1px;background:rgba(20,23,28,.2)}.e9line li{position:relative;display:flex;flex-direction:column;align-items:center;gap:9px;font-size:11.5px;color:rgba(20,23,28,.5)}.e9line li::before{content:\'\';width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1.2px rgba(20,23,28,.34)}.e9line li:first-child::before{background:#14171C;box-shadow:none}.e9ppl{display:flex;justify-content:space-around;padding:16px 10px 14px}.e9ppl i{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 1.3px rgba(20,23,28,.2);background:rgba(255,255,255,.5)}.e9ppl i::before{content:\'\';width:15px;height:15px;background:linear-gradient(rgba(20,23,28,.42),rgba(20,23,28,.42)) center/100% 1.4px no-repeat,linear-gradient(rgba(20,23,28,.42),rgba(20,23,28,.42)) center/1.4px 100% no-repeat}';
  document.head.appendChild(st);
  document.addEventListener('click',function(e){
    var t=e.target; if(!t||!t.closest)return;
    if(t.closest('[data-bl="watch"]')){ S.e9on=S.e9on||{}; S.e9on.inv=1; return; }
    var ask=t.closest('[data-e9ask]'); if(ask){ e.preventDefault(); e.stopImmediatePropagation(); try{ var key=ask.getAttribute('data-e9ask'), m=window.QE9.meta[key], li=(LANG==='he')?1:0, nm=ask.closest('.part').querySelector('.nm small'); parent.QLensPhone.ask(nm?nm.textContent:'', m&&m[4]?m[4][li]:''); }catch(x){} return; }
  },true);
  return {
    off:function(k){ if(S.e9on&&S.e9on[k])return false; var n=NEED[k]||[], b=null; try{ b=parent.QLensPhone; }catch(e){} if(!b)return true;
      for(var i=0;i<n.length;i++){ try{ if(b.can(n[i]))return false; }catch(e){} } return true; },
    /* an empty account, a chosen circle (Roi, 21 Dec 01:08): every circle has its own function. Its place on the board says what stands there now, how it fills (by hand, through Bond, or by itself), and carries one action that opens a talk with Bond with the sentence already begun. Circles of one kind share one shape */
    meta:{
      'cal.meet':['',['No meetings yet','עוד אין פגישות'],['Bond sets and moves them for you','בונד קובע ומזיז בשבילך'],['Set','לקבוע'],['Set a meeting with ','תקבע לי פגישה עם ']],
      'cal.free':['',['No time kept yet','עוד לא נשמר זמן'],['Bond keeps evenings clear for you','בונד שומר לך ערבים פנויים'],['Keep','לשמור'],['Keep two evenings a week clear for me','תשמור לי שני ערבים פנויים בשבוע']],
      'cal.rem':['',['No reminders','אין תזכורות'],['You tell Bond once. He reminds you on time','אומרים לבונד פעם אחת. הוא מזכיר בזמן'],['Add','להוסיף'],['Remind me to ','תזכיר לי ']],
      'cal.brief':['',['Off','כבוי'],['Every morning, your day in one minute','כל בוקר, היום שלך בדקה'],['Turn on','להפעיל'],['Send me a morning brief at 07:30','תשלח לי בריף בוקר ב־07:30']],
      'sport.yoga':['w',['Nothing set yet','עוד לא נקבע'],['Bond books it and moves it with the studio','בונד קובע ומזיז מול הסטודיו'],['Set','לקבוע'],['Book me a regular yoga class','תקבע לי יוגה קבועה']],
      'sport.pil':['w',['Nothing set yet','עוד לא נקבע'],['Bond books it and moves it with the studio','בונד קובע ומזיז מול הסטודיו'],['Set','לקבוע'],['Book me a regular Pilates class','תקבע לי פילאטיס קבוע']],
      'sport.run':['w',['Nothing set yet','עוד לא נקבע'],['Bond builds the week. You can also report a workout','בונד בונה את השבוע. אפשר גם לדווח על אימון'],['Set','לקבוע'],['Build me a training week','תבנה לי שבוע אימונים']],
      'sport.wt':['',['No weigh-in yet','עוד אין שקילה'],['By hand. You tell Bond the number','ידני. אומרים לבונד את המספר'],['Update','לעדכן'],['My weight today: ','המשקל שלי היום: ']],
      'sport.sleep':['',['No nights yet','עוד אין לילות'],['From a watch. Without one, you tell Bond','מהשעון. בלי שעון, מדווחים לבונד'],['Report','לדווח'],['Last night I slept ','ישנתי הלילה ']],
      'sport.food':['b',['No target yet','עוד אין יעד'],['By hand. You tell Bond what you ate','ידני. מספרים לבונד מה אכלת'],['Report','לדווח'],['I ate ','אכלתי ']],
      'sport.water':['g',['',''],['By hand. Touch a glass','ידני. נוגעים בכוס'],null,null],
      'wal.subs':['',['None found yet','עוד לא נמצאו'],['Bond finds them in your charges','בונד מוצא אותם בחיובים שלך'],['Search','לחפש'],['Find all my subscriptions','תמצא את כל המנויים שלי']],
      'wal.bill':['',['No open bill','אין חשבון פתוח'],['Bond gathers them and pays with your yes','בונד מרכז אותם ומשלם באישור שלך'],['Add','להוסיף'],['Add a bill to pay: ','תוסיף חשבון לתשלום: ']],
      'wal.bud':['b',['Not set yet','עוד לא הוגדר'],['You set the amount. Bond counts the spending','את הסכום קובעים ידנית. את ההוצאות בונד סופר'],['Set','להגדיר'],['My monthly budget is ','התקציב החודשי שלי: ']],
      'wal.save':['',['No goal yet','עוד אין יעד'],['You set the goal. Bond follows the progress','את היעד קובעים ידנית. את ההתקדמות בונד עוקב'],['Set','להגדיר'],['I want to save ','אני רוצה לחסוך ']],
      'inv.hold':['',['No holdings yet','עוד אין אחזקות'],['You add them by hand, or connect an account','מוסיפים ידנית, או מחברים חשבון'],['Add','להוסיף'],['I hold ','יש לי ']],
      'inv.watch':['',['Nothing watched yet','עוד אין מעקב'],['You choose the names. Bond watches them','בוחרים שמות. בונד עוקב אחריהם'],['Add','להוסיף'],['Watch ','תעקוב אחרי ']],
      'inv.alert':['',['No alerts','אין התראות'],['You set a condition. Bond tells you when it happens','קובעים תנאי. בונד מעדכן כשהוא מתקיים'],['Add','להוסיף'],['Tell me if ','תעדכן אותי אם ']],
      'hom.groc':['',['No regular list','אין רשימה קבועה'],['Bond orders by your list','בונד מזמין לפי הרשימה שלך'],['Start','להתחיל'],['My regular shopping list: ','רשימת הקניות הקבועה שלי: ']],
      'hom.rep':['',['No open repair','אין תיקון פתוח'],['Bond finds someone and sets the time','בונד מוצא בעל מקצוע וקובע מועד'],['Order','להזמין'],['I need to fix ','צריך לתקן ']],
      'hom.del':['',['Nothing on the way','אין משלוח בדרך'],['Fills in by itself from what Bond orders','מתמלא לבד ממה שבונד מזמין'],['Follow','לעקוב'],['Follow this delivery: ','תעקוב אחרי המשלוח: ']],
      'hom.car':['',['Nothing set yet','עוד לא נקבע'],['Test, insurance and service. Bond books them','טסט, ביטוח וטיפולים. בונד קובע אותם'],['Add','להוסיף'],['My car test is on ','הטסט של הרכב שלי ב־']],
      'hom.util':['',['No services yet','עוד אין שירותים'],['Electricity, water, internet. Bond follows the bills','חשמל, מים ואינטרנט. בונד עוקב אחרי החשבונות'],['Add','להוסיף'],['My providers are ','הספקים שלי: ']],
      'trv.trip':['',['No trip planned','אין טיול מתוכנן'],['Bond plans and closes the whole trip','בונד מתכנן וסוגר את כל הנסיעה'],['Plan','לתכנן'],['Plan me a trip to ','תתכנן לי טיול ל']],
      'trv.fl':['',['No flight followed','אין טיסה במעקב'],['Bond follows the price and books at the right moment','בונד עוקב אחרי המחיר ומזמין ברגע הנכון'],['Follow','לעקוב'],['Follow flights to ','תעקוב אחרי טיסות ל']],
      'trv.stay':['',['No stay yet','עוד אין לינה'],['Bond searches and books','בונד מחפש ומזמין'],['Search','לחפש'],['Find me a place to stay in ','תמצא לי לינה ב']],
      'trv.docs':['b',['No documents yet','עוד אין מסמכים'],['Passport, insurance, tickets. You add them by hand','דרכון, ביטוח וכרטיסים. מוסיפים ידנית'],['Add','להוסיף'],['Adding a travel document: ','מוסיף מסמך נסיעה: ']],
      'trv.ride':['',['Nothing set yet','עוד לא נקבע'],['Bond orders the ride by your flight','בונד מזמין הסעה לפי הטיסה'],['Order','להזמין'],['Order me a taxi to ','תזמין לי מונית ל']],
      'ppl.bd':['',['No dates yet','עוד אין תאריכים'],['From your contacts, or you tell Bond','מאנשי הקשר, או שאומרים לבונד'],['Add','להוסיף'],['The birthday of ','יום ההולדת של ']],
      'ppl.plans':['',['Nothing set yet','עוד לא נקבע'],['Bond coordinates and books','בונד מתאם וקובע'],['Set','לקבוע'],['Set up a meeting with ','תקבע לי מפגש עם ']],
      'ppl.back':['',['No one is waiting','אף אחד לא מחכה'],['Bond marks who is waiting for your answer','בונד מסמן מי מחכה לתשובה שלך'],['Remind','להזכיר'],['Remind me to get back to ','תזכיר לי לחזור אל ']],
      'ppl.evt':['',['No event coming','אין אירוע קרוב'],['You tell Bond, and he answers and prepares','אומרים לבונד, והוא עונה ומתארגן'],['Add','להוסיף'],['I have an event on ','יש לי אירוע ב־']],
      'ppl.gift':['',['No gifts yet','עוד אין מתנות'],['Bond suggests and orders','בונד מציע ומזמין'],['Ask for an idea','לבקש רעיון'],['Find a gift for ','תמצא מתנה ל']]
    },
    part:function(d,c){ var i=0; try{ i=(LANG==='he')?1:0; }catch(x){ i=1; }
      var key=d.k+'.'+c.k, m=this.meta[key]||['',['Nothing here yet','עוד אין כאן כלום'],['',''],['Talk to Bond','לדבר עם בונד'],['','']], kind=m[0], title=m[1][i], extra='';
      if(kind==='g'){ var n=(S.water&&S.water[c.k]!=null)?S.water[c.k]:0; title=n+[' of ',' מתוך '][i]+c.of+[' glasses',' כוסות'][i]; extra='<div class="gl" style="--c:'+c.c+'">'; for(var j=0;j<c.of;j++)extra+='<button data-g="'+c.k+':'+(j+1)+'" class="'+(j<n?'on':'')+'" aria-label="'+(j+1)+'"></button>'; extra+='</div>'; }
      if(kind==='w'){ var L; try{ L=DL; }catch(x){ L=['S','M','T','W','T','F','S']; } extra='<div class="wk" style="--c:'+c.c+'">'; for(var q=0;q<7;q++)extra+='<span>'+L[q]+'<u></u></span>'; extra+='</div>'; }
      if(kind==='b')extra='<div class="bar" style="--c:'+c.c+'"><i style="width:0%"></i></div>';
      var h='<div class="hd"><span class="ring so" style="--c:'+c.c+'">'+svg(c.ic)+'</span><div class="nm"><small>'+esc(c.n)+'</small><b>'+esc(title)+'</b></div>'+(m[3]?'<span class="pill" role="button" tabindex="0" data-e9ask="'+key+'">'+esc(m[3][i])+'</span>':'')+'</div>'+extra+(m[2][i]?'<p class="sub">'+esc(m[2][i])+'</p>':'');
      return '<div class="part e9p" data-part="'+c.k+'">'+h+'</div>'; },
    bar:function(d){ var i=0; try{ i=(LANG==='he')?1:0; }catch(e){ i=1; } var e=Object.create(d); e.v='—'; e.vs=''; e.sub=['Nothing set yet','עוד לא נקבע כלום'][i]; return bar(e); },
    card:function(d,bare){ var i=0; try{ i=(LANG==='he')?1:0; }catch(e){ i=1; }
      /* an empty account: the card keeps its whole shape. What it shows is what is true for anyone: the market, the week, full rings. No number of the person's own */
      var e=Object.create(d), VS={sport:['Readiness','מוכנות'],wal:['Subscriptions','מנויים'],inv:['Portfolio','תיק'],cal:['',''],hom:['',''],ppl:['','']};
      if(d.k!=='trv'){ e.v='—'; e.vs=(VS[d.k]||['',''])[i]; }
      if(d.k==='cal')e.sub=['Nothing set yet','עוד לא נקבע כלום'][i];
      var w='', DLx; try{ DLx=DL; }catch(x){ DLx=['S','M','T','W','T','F','S']; }
      if(d.k==='sport')w='<div class="e9w e9rings">'+[['#4FC08D',['Recovery','התאוששות']],['#9DBBEA',['Sleep','שינה']],['#E9A94B',['Load','עומס']]].map(function(r){ return '<div><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="none" stroke="'+r[0]+'" stroke-opacity=".28" stroke-width="7"/><circle cx="30" cy="30" r="25" fill="none" stroke="'+r[0]+'" stroke-width="3.4"/><path d="M30 30c-2.6-3.4-4.7-5.1-7.2-5.1a5.1 5.1 0 0 0 0 10.2c2.5 0 4.6-1.7 7.2-5.1zm0 0c2.6 3.4 4.7 5.1 7.2 5.1a5.1 5.1 0 0 0 0-10.2c-2.5 0-4.6 1.7-7.2 5.1z" fill="none" stroke="#F4F6F9" stroke-width="1.7" stroke-linejoin="round"/></svg><em>'+r[1][i]+'</em></div>'; }).join('')+'</div>';
      else if(d.k==='wal')w='<div class="e9w e9wal"><i></i><i></i></div>';
      else if(d.k==='hom'){ var li=''; for(var n=0;n<7;n++)li+='<li>'+DLx[n]+'</li>'; w='<div class="e9w e9line"><ol>'+li+'</ol></div>'; }
      else if(d.k==='ppl')w='<div class="e9w e9ppl"><i></i><i></i><i></i></div>';
      else if(d.k==='inv')w='<div class="st"><div class="tl"><p><b>'+['Markets today','השוק היום'][i]+'</b><i></i></p><div class="g2"><div class="dn">S&amp;P 500<b>−1.5%</b></div><div class="up">'+['Tel Aviv 125','תל אביב 125'][i]+'<b>+0.2%</b></div></div></div></div>';
      else w=winH(d);
      var sel=S.sel[d.k]||[], more=''; if(!bare&&sel.length){ var rows=''; d.c.forEach(function(c){ if(sel.indexOf(c.k)>=0)rows+='<div class="r"><span>'+esc(c.n)+'</span><i>—</i></div>'; }); more='<div class="xp"><div class="xpi m"><div class="mr">'+rows+'</div></div></div>'; }
      return barH(e)+w+more+(TX[d.k]&&!bare?'<div class="bline e9b"><button type="button" data-bl="need:'+d.k+'">'+esc(GO[d.k][i])+'</button><span class="e9t">'+esc(TX[d.k][i])+'</span></div>':''); }
  };
})();
