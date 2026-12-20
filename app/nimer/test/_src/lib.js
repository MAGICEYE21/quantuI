const { chromium } = require('/opt/npm-tools/node_modules/playwright');
exports.open = async function(opts={}){
  const browser = await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const ctx = await browser.newContext({viewport:{width:393,height:852},deviceScaleFactor:opts.dsf||1,isMobile:true,hasTouch:true,colorScheme:opts.dark?'dark':'light',userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'});
  await ctx.route(/^https?:\/\//, r=>r.abort());
  const page = await ctx.newPage();
  const logs=[];
  page.on('console',m=>{ if(m.type()==='error' && !/ERR_|Failed to load resource/.test(m.text())) logs.push('console.error: '+m.text().slice(0,300)); });
  page.on('pageerror',e=>logs.push('PAGEERROR: '+String(e&&e.stack||e).slice(0,500)));
  await page.goto('file:///home/claude/work/run/'+(opts.file||'bond.html'),{waitUntil:'load',timeout:120000});
  await page.waitForTimeout(opts.wait||4500);
  const app = page.frames().find(f=>f.name()==='app');
  return {browser,ctx,page,app,logs};
};
// list visible interactive elements in a frame
exports.inter = async function(frame){
  return await frame.evaluate(()=>{
    const out=[]; const seen=new Set();
    const W=innerWidth,H=innerHeight;
    function vis(e){ const r=e.getBoundingClientRect(); if(r.width<6||r.height<6) return null; if(r.bottom<0||r.top>H||r.right<0||r.left>W) return null; const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05||cs.pointerEvents==='none') return null;
      const cx=Math.min(W-1,Math.max(0,r.left+r.width/2)), cy=Math.min(H-1,Math.max(0,r.top+r.height/2)); const t=document.elementFromPoint(cx,cy); if(!t||!(e===t||e.contains(t)||t.contains(e))) return null; return r; }
    for(const e of document.querySelectorAll('*')){
      const tn=e.tagName; if(['SCRIPT','STYLE','HTML','BODY'].includes(tn)) continue;
      const cs=getComputedStyle(e);
      const clickable = tn==='BUTTON'||tn==='A'||tn==='INPUT'||tn==='TEXTAREA'||tn==='SELECT'||e.onclick||e.getAttribute('role')==='button'||e.hasAttribute('data-go')||e.hasAttribute('data-act')||e.hasAttribute('data-k')||cs.cursor==='pointer';
      if(!clickable) continue;
      // skip if an ancestor already clickable with cursor pointer & same text (keep the outermost)
      let p=e.parentElement, dup=false; while(p&&p!==document.body){ if(seen.has(p)&&getComputedStyle(p).cursor==='pointer'&&cs.cursor==='pointer'&&!(tn==='BUTTON'||e.onclick)){dup=true;break;} p=p.parentElement; }
      if(dup) continue;
      const r=vis(e); if(!r) continue; seen.add(e);
      const txt=(e.getAttribute('aria-label')||e.innerText||e.value||e.placeholder||e.title||'').replace(/\s+/g,' ').trim().slice(0,70);
      out.push(`${tn.toLowerCase()}${e.id?'#'+e.id:''}${typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):''} [${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}] "${txt}"`);
    }
    return out;
  });
};
exports.text = async function(frame){
  return await frame.evaluate(()=>{
    const W=innerWidth,H=innerHeight; const out=[]; const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n; while(n=tw.nextNode()){ const s=n.nodeValue.replace(/\s+/g,' ').trim(); if(!s) continue; const p=n.parentElement; if(!p||['SCRIPT','STYLE'].includes(p.tagName)) continue; const r=p.getBoundingClientRect(); if(r.width<2||r.height<2||r.bottom<0||r.top>H||r.right<0||r.left>W) continue; const cs=getComputedStyle(p); if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05) continue;
      let q=p,hid=false; while(q&&q!==document.body){ const c=getComputedStyle(q); if(c.display==='none'||c.visibility==='hidden'||+c.opacity<0.05){hid=true;break;} q=q.parentElement; } if(hid) continue;
      const cx=Math.min(W-1,Math.max(0,r.left+r.width/2)), cy=Math.min(H-1,Math.max(0,r.top+Math.min(r.height/2,10))); const t=document.elementFromPoint(cx,cy); if(t&&!(p===t||p.contains(t)||t.contains(p))) { /* covered */ continue; }
      out.push(s); }
    return out.join(' · ');
  });
};

// deep (shadow-piercing) visible text + interactive listing
exports.deep = async function(frame, opts={}){
  return await frame.evaluate((opts)=>{
    const W=innerWidth,H=innerHeight;
    function deepFromPoint(x,y){ let e=document.elementFromPoint(x,y); while(e&&e.shadowRoot){ const n=e.shadowRoot.elementFromPoint(x,y); if(!n||n===e) break; e=n; } return e; }
    function comp(a,b){ // is b inside a (crossing shadow)
      while(b){ if(b===a) return true; b=b.parentNode||b.host; if(b&&b.nodeType===11) b=b.host; } return false; }
    const texts=[], inter=[], roots=[];
    function hiddenChain(e){ while(e&&e.nodeType===1){ const c=getComputedStyle(e); if(c.display==='none'||c.visibility==='hidden'||+c.opacity<0.05) return true; e=e.parentNode; if(e&&e.nodeType===11) e=e.host; } return false; }
    function walk(node){
      for(const c of node.childNodes){
        if(c.nodeType===3){ const s=c.nodeValue.replace(/\s+/g,' ').trim(); if(!s) continue; const p=c.parentElement; if(!p||['SCRIPT','STYLE'].includes(p.tagName)) continue; const r=p.getBoundingClientRect(); if(r.width<2||r.height<2) continue; if(!opts.all&&(r.bottom<0||r.top>H||r.right<0||r.left>W)) continue; if(hiddenChain(p)) continue;
          if(!opts.all){ const cx=Math.min(W-1,Math.max(0,r.left+r.width/2)), cy=Math.min(H-1,Math.max(0,r.top+Math.min(r.height/2,9))); const t=deepFromPoint(cx,cy); if(t&&!(comp(p,t)||comp(t,p))) continue; }
          texts.push(s); }
        else if(c.nodeType===1){ if(['SCRIPT','STYLE'].includes(c.tagName)) continue;
          const cs=getComputedStyle(c); if(cs.display==='none') continue;
          const tn=c.tagName; const clickable=tn==='BUTTON'||tn==='A'||tn==='INPUT'||tn==='TEXTAREA'||tn==='SELECT'||c.onclick||c.getAttribute('role')==='button'||cs.cursor==='pointer'||[...c.attributes].some(a=>/^data-(go|act|k|a|bd|v|to|open|x|id|c|p|s|t)$/.test(a.name));
          if(clickable && !(['svg','path','rect','circle','B','SPAN','I','U','SMALL','EM','CANVAS','line','g','P','IMG'].includes(tn) && ![...c.attributes].some(a=>a.name.startsWith('data-')) && !c.onclick)){ const r=c.getBoundingClientRect(); if(r.width>=6&&r.height>=6&&r.bottom>0&&r.top<H&&r.right>0&&r.left<W&&cs.visibility!=='hidden'&&cs.pointerEvents!=='none'&&!hiddenChain(c)){ const cx=Math.min(W-1,Math.max(0,r.left+r.width/2)), cy=Math.min(H-1,Math.max(0,r.top+r.height/2)); const t=deepFromPoint(cx,cy); if(t&&(comp(c,t)||comp(t,c))){ const txt=(c.getAttribute('aria-label')||c.innerText||c.value||c.placeholder||c.title||'').replace(/\s+/g,' ').trim().slice(0,60); const da=[...c.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name.slice(5)+'='+a.value.slice(0,20)).join(','); inter.push(`${tn.toLowerCase()}${c.id?'#'+c.id:''}${typeof c.className==='string'&&c.className?'.'+c.className.trim().split(/\s+/).slice(0,2).join('.'):''}${da?'{'+da+'}':''} [${Math.round(cx)},${Math.round(cy)}] "${txt}"`); } } }
          if(c.shadowRoot){ roots.push(c.tagName+'#'+c.id); walk(c.shadowRoot); }
          walk(c); }
      }
    }
    walk(document.body);
    return {text:texts.join(' · '), inter, roots};
  },opts);
};
