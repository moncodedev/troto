/* Preview color picker. Use ?theme=red|green|blue|violet or click a dot. Delete this file for launch. */
(()=>{const T={cream:'#f6ecd6',pizza:'#c8321f',orange:'#e0893a',red:'#b3122b',green:'#1f7a4a',blue:'#1f6bff',violet:'#8a2be2'};
const set=t=>{t==='orange'?document.documentElement.removeAttribute('data-theme'):document.documentElement.setAttribute('data-theme',t);
 document.querySelectorAll('img.sec-bg').forEach(i=>{const o=i.dataset.o||(i.dataset.o=i.getAttribute('src'));i.src=t==='orange'?o:'img/themes/'+t+'/'+o.split('/').pop().replace(/\.\w+$/,'.webp')});
 document.querySelectorAll('img.home-bg').forEach(i=>{const o=i.dataset.o||(i.dataset.o=i.getAttribute('src'));i.src=t==='cream'?'img/themes/cream/'+o.split('/').pop():o});
 try{localStorage.setItem('troto-theme',t)}catch(e){}
 d.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
const d=document.createElement('div');d.id='thm';
for(const k in T){const b=document.createElement('button');b.dataset.t=k;b.title=k;b.style.background=T[k];b.onclick=()=>set(k);d.appendChild(b)}
document.addEventListener('DOMContentLoaded',()=>{document.body.appendChild(d);
 let t=new URLSearchParams(location.search).get('theme');try{t=t||localStorage.getItem('troto-theme')}catch(e){}
 set(T[t]?t:'cream')});})();
