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
# files: the two sources sit in the small menu itself, so the sheet with the two large tiles is never needed
sub(r"function sources\(\)\{\s*const el=pl\(lang\('Files','קבצים'\),","function sources(){ const s9=window.QSRC9;window.QSRC9=null;if(s9==='dev'){local('',cb);return}if(s9==='lib'){library();return}\n     const el=pl(lang('Files','קבצים'),",1)
rep("""lang('From this device','בחירה מהמכשיר')+'</button>',sources);""","""lang('From this device','בחירה מהמכשיר')+'</button>',null);""",1)
rep('"Electricity, October": "חשמל, אוקטובר"','"Electricity, October": "חשמל, אוקטובר", "Water, Sep–Oct": "מים, ספטמבר ואוקטובר"')
