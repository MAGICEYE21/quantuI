window.QE9=(function(){
  var NEED={cal:['c2','c11'],sport:['c6','c7','c9'],wal:['c1','c4'],trv:['c1','c4'],hom:['c1','c4'],ppl:['c12'],inv:[]};
  var TX={cal:['This is how it looks with your calendar.','כך זה ייראה עם היומן שלך.'],sport:['This is how it looks with your watch.','כך זה ייראה עם השעון שלך.'],wal:['This is how it looks with your mail.','כך זה ייראה עם המייל שלך.'],inv:['This is how it looks with your holdings.','כך זה ייראה עם האחזקות שלך.'],hom:['This is how it looks with your mail.','כך זה ייראה עם המייל שלך.'],trv:['This is how it looks with your mail.','כך זה ייראה עם המייל שלך.'],ppl:['This is how it looks with your people.','כך זה ייראה עם האנשים שלך.']};
  var GO={cal:['Connect a calendar','חיבור יומן'],sport:['Connect a watch','חיבור שעון'],wal:['Connect email','חיבור מייל'],hom:['Connect email','חיבור מייל'],trv:['Connect email','חיבור מייל'],ppl:['Connect contacts','חיבור אנשי קשר'],inv:['Add to watchlist','הוספה למעקב']};
  var SUB={cal:['Meetings, free time and reminders','פגישות, זמן פנוי ותזכורות']};
  var st=document.createElement('style');
  st.textContent='.card.e9{cursor:pointer}.card.e9 .bline.e9b{justify-content:flex-start;gap:12px;padding:8px 4px 2px}.e9t{font-size:13.5px;line-height:1.3;color:rgba(20,23,28,.58)}html.blnight .e9t{color:#bac2ce}';
  document.head.appendChild(st);
  document.addEventListener('click',function(e){
    var t=e.target; if(!t||!t.closest)return;
    if(t.closest('[data-bl="watch"]')){ S.e9on=S.e9on||{}; S.e9on.inv=1; return; }
    var c=t.closest('.card.e9'); if(!c||t.closest('[data-bl]'))return;
    e.preventDefault(); e.stopImmediatePropagation();
    var b=c.querySelector('[data-bl]'); if(b)b.click();
  },true);
  return {
    off:function(k){ if(S.e9on&&S.e9on[k])return false; var n=NEED[k]||[], b=null; try{ b=parent.QLensPhone; }catch(e){} if(!b)return true;
      for(var i=0;i<n.length;i++){ try{ if(b.can(n[i]))return false; }catch(e){} } return true; },
    card:function(d){ var i=0; try{ i=(LANG==='he')?1:0; }catch(e){ i=1; } var s=S.sel[d.k]||[], ch='';
      d.c.forEach(function(c){ if(s.indexOf(c.k)>=0)ch+='<span class="e9k"><u style="--c:'+c.c+'"></u>'+esc(c.n)+'</span>'; });
      return cardH(d)+'<div class="bline e9b"><button type="button" data-bl="need:'+d.k+'">'+esc(GO[d.k][i])+'</button><span class="e9t">'+esc(TX[d.k][i])+'</span></div>'; }
  };
})();
