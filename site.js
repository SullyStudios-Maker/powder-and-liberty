// The same small file that tells the game about updates fills in the version, the download link and the news.
{const all=s=>document.querySelectorAll(s),mb=n=>Math.round(n/1e6)+' MB',day=d=>{const x=new Date(d+'T12:00');return isNaN(x)?'':x.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})};
const text=(s,t)=>all(s).forEach(e=>e.textContent=t),soon=t=>all('[data-soon]').forEach(e=>{e.hidden=false;e.textContent=t});
fetch('latest.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const f=j.setup;
 text('[data-ver]',`Version ${j.version}${f?`, ${mb(f.size)}`:''}.`);
 if(f&&/^https:\/\//.test(f.url)){all('[data-get]').forEach(a=>a.href=f.url);all('[data-sha]').forEach(e=>{e.hidden=false;e.querySelector('code').textContent=f.sha256})}else soon('The download turns on when the site goes online.');
 const n=document.querySelector('[data-news]');if(n&&n.dataset.news!==j.version&&j.notes?.length){const s=document.createElement('section');const h=document.createElement('h2');h.textContent='Version '+j.version;const p=document.createElement('p');p.textContent=day(j.date);const u=document.createElement('ul');u.className='notes';for(const t of j.notes){const li=document.createElement('li');li.textContent=t;u.append(li)}s.append(h,p,u);n.prepend(s)}
}).catch(()=>soon('The download could not be reached. Reload the page to try again.'))}
