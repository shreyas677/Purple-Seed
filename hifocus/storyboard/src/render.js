// node render.js frames|board
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const out=path.join(__dirname,'..');
if(process.argv[2]!=='board'){const p=await b.newPage({viewport:{width:4600,height:2000}});await p.goto('file://'+path.join(__dirname,'frames.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');
 console.log('headline font General Sans:',await p.evaluate(()=>[...document.fonts].some(f=>f.family.includes('General')&&f.status==='loaded')));
 // text must stay between 14% and 65% of the height
 console.log('outside safe area:',await p.evaluate(()=>[...document.querySelectorAll('.f')].flatMap(f=>{const t=f.getBoundingClientRect().top;return [...f.querySelectorAll('h2,.sub,.num,.spec,.btn')].filter(e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return q.top-t<269||q.bottom-t>1248||q.right-f.getBoundingClientRect().left>1015}).map(e=>f.id+': '+e.textContent)})));
 for(const f of await p.$$('.f')){const id=(await f.getAttribute('id')).slice(2);await f.screenshot({path:path.join(out,'frames',id+'.png')})}}
if(process.argv[2]!=='frames'&&fs.existsSync(path.join(__dirname,'board.html'))){const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+path.join(__dirname,'board.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');
 console.log('overflow:',await p.evaluate(()=>[...document.querySelectorAll('.pg')].filter(e=>e.scrollHeight>1080||e.scrollWidth>1920).map(e=>e.dataset.n)));
 await p.pdf({path:path.join(out,'hi-focus_storyboard_v1.pdf'),width:'1920px',height:'1080px',printBackground:true})}
await b.close()})();
