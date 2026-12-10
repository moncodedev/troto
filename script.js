const P=[
  {n:'Margherita',d:'San Marzano tomato sauce, fresh mozzarella, basil leaves and a drizzle of olive oil.',p:120,i:'pizza-margherita'},
  {n:'Pepperoni',d:'Mozzarella, crispy-edged pepperoni and a little chili heat.',p:145,i:'pizza-pepperoni'},
  {n:'Four Cheese',d:'Mozzarella, cheddar, blue cheese and parmesan, baked golden and stretchy.',p:150,i:'pizza-quattro'},
  {n:'Supreme',d:'Pepperoni, mushrooms, black olives, bell peppers and red onion on loads of cheese.',p:170,i:'pizza-supreme'},
  {n:'BBQ Chicken',d:'Marinated grilled chicken, smoky BBQ sauce, red onion and fresh coriander.',p:160,i:'pizza-bbq'},
  {n:'Mushroom',d:'Sauteed mushrooms, mozzarella, parmesan and fresh thyme.',p:140,i:'pizza-mushroom'}
];
const G={"pizza-margherita":[["basil-2",52,0.34,0.17,-20,0.9],["tomato-1",308,0.34,0.15,25,1.2],["cheese-0",98,0.28,0.13,10,0.8],["basil-4",262,0.28,0.16,15,1],["tomato-0",145,0.2,0.13,-10,1.1],["tomato-0",75,0.38,0.13,20,1.1],["basil-4",120,0.4,0.12,-25,0.9],["cheese-0",162,0.36,0.11,15,1],["tomato-1",215,0.3,0.14,-10,1.2],["basil-2",285,0.38,0.13,30,0.8]],"pizza-pepperoni":[["pepperoni-1",52,0.34,0.16,0,1],["chili-0",308,0.34,0.24,-30,0.9],["pepperoni-3",98,0.28,0.15,0,1.2],["cheese-1",262,0.28,0.13,15,0.8],["pepperoni-5",145,0.2,0.15,0,1],["chili-0",75,0.38,0.15,35,1],["pepperoni-3",120,0.4,0.13,0,0.9],["cheese-1",162,0.36,0.11,-20,1.1],["pepperoni-1",215,0.3,0.14,0,1.2],["pepperoni-5",285,0.38,0.12,0,0.8]],"pizza-quattro":[["cheese-0",52,0.34,0.16,-15,0.9],["cheese-1",308,0.34,0.16,20,1.1],["cheese-2",98,0.28,0.14,-10,0.8],["cheese-1",262,0.28,0.13,30,1],["cheese-2",145,0.2,0.14,12,1.2],["cheese-2",75,0.38,0.13,10,1.1],["cheese-0",120,0.4,0.12,-15,0.9],["cheese-1",162,0.36,0.12,25,1],["cheese-2",215,0.3,0.14,-5,1.2],["basil-4",285,0.38,0.12,30,0.8]],"pizza-supreme":[["pepperoni-1",52,0.34,0.15,0,1],["mushroom-0",308,0.34,0.16,15,1.1],["olive-0",98,0.28,0.11,0,0.9],["pepper-0",262,0.28,0.14,20,1],["onion-0",145,0.2,0.15,-15,1.2],["mushroom-0",75,0.38,0.13,15,1.1],["pepperoni-3",120,0.4,0.12,0,0.9],["olive-0",162,0.36,0.09,20,1],["pepper-1",215,0.3,0.15,-20,1.2],["onion-1",285,0.38,0.13,10,0.8]],"pizza-bbq":[["onion-1",52,0.34,0.16,10,1],["pepper-1",308,0.34,0.14,-15,1.2],["chili-0",98,0.28,0.22,35,0.9],["onion-0",262,0.28,0.14,-20,1],["basil-2",145,0.2,0.15,20,1.1],["onion-0",75,0.38,0.13,10,1.1],["onion-1",120,0.4,0.12,-20,0.9],["chili-0",162,0.36,0.15,25,1],["basil-4",215,0.3,0.12,-10,1.2],["pepper-0",285,0.38,0.13,20,0.8]],"pizza-mushroom":[["mushroom-0",52,0.34,0.16,-20,1],["mushroom-2",308,0.34,0.15,25,1.1],["garlic-0",98,0.28,0.13,-10,0.9],["basil-4",262,0.28,0.16,10,1],["cheese-2",145,0.2,0.12,18,1.2],["mushroom-2",75,0.38,0.13,15,1.1],["cheese-0",120,0.4,0.11,-10,0.9],["mushroom-0",162,0.36,0.12,20,1],["garlic-0",215,0.3,0.12,-25,1.2],["basil-2",285,0.38,0.12,30,0.8]]};   // مكونات كل بيتزا: [صورة, زاوية, بعد, حجم, دوران, سرعة]
/* Other menu categories. Image files go in img/ (IMAGE SLOTS: names in the "i" field, .webp). Missing images show an icon. */
const D=[
  {c:'drinks',n:'Classic Cola',d:'Ice-cold and fizzy, 330 ml.',p:20,i:'drink-cola'},
  {c:'drinks',n:'Lemon Mint',d:'Fresh lemon, mint and ice, blended to order.',p:35,i:'drink-lemon-mint'},
  {c:'drinks',n:'Iced Tea',d:'Peach iced tea, lightly sweet.',p:30,i:'drink-iced-tea'},
  {c:'drinks',n:'Mango Juice',d:'Thick, fresh mango juice.',p:40,i:'drink-mango'},
  {c:'drinks',n:'Sparkling Water',d:'Chilled sparkling water, 330 ml.',p:15,i:'drink-sparkling'},
  {c:'drinks',n:'Mineral Water',d:'Still mineral water, 500 ml.',p:10,i:'drink-water'},
  {c:'sides',n:'Garlic Bread',d:'Oven-toasted bread with garlic butter and herbs.',p:55,i:'side-garlic-bread'},
  {c:'sides',n:'Cheesy Fries',d:'Crispy fries under melted mozzarella and cheddar.',p:60,i:'side-cheesy-fries'},
  {c:'sides',n:'Mozzarella Sticks',d:'Golden, crunchy outside and stretchy inside, with marinara.',p:75,i:'side-mozzarella-sticks'},
  {c:'sides',n:'Caesar Salad',d:'Crisp lettuce, parmesan, croutons and Caesar dressing.',p:70,i:'side-caesar-salad'},
  {c:'desserts',n:'Tiramisu',d:'Coffee-soaked layers with mascarpone cream and cocoa.',p:80,i:'dessert-tiramisu'},
  {c:'desserts',n:'Chocolate Lava Cake',d:'Warm chocolate cake with a molten center.',p:90,i:'dessert-lava-cake'},
  {c:'desserts',n:'Sweet Nutella Calzone',d:'Folded dough baked golden and filled with Nutella.',p:85,i:'dessert-nutella-calzone'}
];
const ALL=[...P.map(p=>({...p,c:'pizza'})),...D];
const isPz=l=>!l.c||l.c==='pizza';
const SZ={S:-25,M:0,L:35};
const K={S:.72,M:.86,L:1};   // حجم البيتزا حسب المقاس
const T=[['Extra cheese',15],['Mushrooms',10],['Black olives',10],['Hot chili',5]];

const $=s=>document.querySelector(s);
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const dur=n=>rm?0:n;
const pings=$('#pings');
const name=$('#name'),desc=$('#desc'),price=$('#price'),img=$('#pimg'),swap=$('#swap'),pz=$('#pz'),tops=$('#tops');
let size='M',busy=false;
const order=[0,1,2,3,4,5];          // order[0] = البيتزا اللي في النص، والباقي حواليها
const sel=new Set();
const cur=()=>P[order[0]];
const src=p=>`img/${p.i}.webp`;

P.forEach(p=>{new Image().src=src(p)});
const total=()=>cur().p+SZ[size]+[...sel].reduce((a,k)=>a+T[k][1],0);

function paint(){
  const p=cur();
  name.textContent=p.n; desc.textContent=p.d;
  img.src=src(p); img.alt=p.n+' pizza';
  price.textContent=total();
}
function renderIngs(){
  pings.innerHTML=(G[cur().i]||[]).map(([f,a,o,s,r,t],n)=>
    `<span class="pi" style="--a:${a}deg;--o:${o};--s:${s};--r:${r}deg;--p:${8+n*4};--t:${(5.5+n*.9).toFixed(1)}s;--i:${n}"><img src="img/ing-${f}.webp" alt=""></span>`).join('');
}
function renderTops(){
  tops.innerHTML=T.map((t,k)=>`<button type="button" aria-pressed="${sel.has(k)}" data-k="${k}">${t[0]} +${t[1]}</button>`).join('');
}

// البيتزات اللي حوالين الدايرة
const slots=[1,2,3,4,5].map(k=>{
  const b=document.createElement('button');
  b.type='button'; b.className='slot';
  b.style.setProperty('--j',k-3); b.style.setProperty('--i',k);
  b.innerHTML='<span class="arch"><img width="300" height="300" alt=""></span><span class="cap"><b></b><small></small></span>';
  b.onclick=()=>pick(k);
  pz.append(b); return b;
});
function renderSlots(){
  slots.forEach((b,x)=>{
    const p=P[order[x+1]];
    b.querySelector('img').src=src(p); b.querySelector('b').textContent=p.n; b.querySelector('small').textContent=p.d; b.setAttribute('aria-label','Choose '+p.n);
  });
}

const nameIn=()=>name.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:dur(400),fill:'forwards'});
function show(dir){
  nameIn();
  return swap.animate([{transform:`rotate(${-dir*130}deg) scale(.8)`,opacity:0},{transform:'rotate(0)',opacity:1}],
    {duration:dur(550),easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'}).finished;
}

// بيتزا بتطير من مكان لمكان
function fly(url,from,to){
  const el=new Image(); el.src=url; el.className='fly mk';
  el.style.cssText=`left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
  document.body.append(el);
  const dx=to.left+to.width/2-from.left-from.width/2, dy=to.top+to.height/2-from.top-from.height/2, s=to.width/from.width;
  el.done=el.animate([{transform:'none'},{transform:`translate(${dx}px,${dy}px) scale(${s}) rotate(200deg)`}],
    {duration:dur(700),easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).finished;
  return el;
}
async function pick(k){
  if(busy)return; busy=true;
  const slot=slots[k-1], sr=slot.querySelector('img').getBoundingClientRect(), br=swap.getBoundingClientRect();
  const f=[fly(src(P[order[k]]),sr,br), fly(src(cur()),br,sr)];
  slot.style.visibility='hidden'; swap.style.visibility='hidden';
  name.animate([{opacity:1},{opacity:0}],{duration:dur(250),fill:'forwards'});
  pings.animate([{opacity:1},{opacity:0}],{duration:dur(300),fill:'forwards'});
  await Promise.all(f.map(e=>e.done));
  [order[0],order[k]]=[order[k],order[0]];
  sel.clear(); renderTops(); paint(); renderSlots(); renderIngs();
  await img.decode().catch(()=>{});
  swap.style.visibility=''; slot.style.visibility='';
  f.forEach(e=>e.remove());
  pings.getAnimations().forEach(a=>a.cancel()); nameIn(); busy=false;
}

// الحجم: السعر بس هو اللي بيتغير
document.querySelectorAll('.sizes button').forEach(b=>b.onclick=()=>{
  size=b.dataset.s;
  pz.style.setProperty('--k',K[size]);
  document.querySelectorAll('.sizes button').forEach(x=>x.setAttribute('aria-checked',x===b));
  price.textContent=total();
});

// الإضافات
$('#tbtn').onclick=()=>{
  const h=tops.hidden=!tops.hidden;
  $('#tbtn').setAttribute('aria-expanded',!h);
};
tops.onclick=e=>{
  const b=e.target.closest('button'); if(!b)return;
  const k=+b.dataset.k;
  sel.has(k)?sel.delete(k):sel.add(k);
  b.setAttribute('aria-pressed',sel.has(k));
  price.textContent=total();
};

// الأسهم في الكيبورد بتختار البيتزا اللي جنب النص
addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')pick(4);
  if(e.key==='ArrowRight')pick(2);
});

// حركة خفيفة للمكونات مع الماوس
if(!rm&&matchMedia('(hover:hover)').matches){
  const ings=$('#pings');
  $('#menu').addEventListener('mousemove',e=>{
    ings.style.setProperty('--mx',((e.clientX/innerWidth-.5)*2).toFixed(3));
    ings.style.setProperty('--my',((e.clientY/innerHeight-.5)*2).toFixed(3));
  });
}

// البداية: البيتزا بتلف وتدخل
pz.style.setProperty('--k',K[size]);
renderTops(); paint(); renderSlots(); renderIngs(); show(-1);

// شرر خفيف طالع في خلفية المنيو
(()=>{
  const cv=$('#embers'); if(!cv||rm)return;
  const x=cv.getContext('2d'), menu=$('#menu');
  let w=0,h=0,on=false,raf=0,dpr=1;
  const N=34, ps=[];
  const mk=(init)=>({x:Math.random(),y:init?Math.random():1.05,r:.8+Math.random()*2,v:.018+Math.random()*.05,s:Math.random()*6.28,a:.25+Math.random()*.6});
  for(let i=0;i<N;i++)ps.push(mk(true));
  function size(){dpr=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
  let last=0;
  function frame(t){
    raf=on?requestAnimationFrame(frame):0;
    const dt=Math.min(.05,(t-last)/1000||.016); last=t;
    x.clearRect(0,0,w,h);
    for(const p of ps){
      p.y-=p.v*dt; p.s+=dt*1.4; if(p.y<-.05){Object.assign(p,mk(false));}
      const px=(p.x+Math.sin(p.s)*.012)*w, py=p.y*h, f=Math.min(1,p.y*2.2,(1.05-p.y)*3);
      const g=x.createRadialGradient(px,py,0,px,py,p.r*5);
      g.addColorStop(0,`rgba(255,170,70,${p.a*f})`); g.addColorStop(.35,`rgba(255,110,30,${p.a*f*.45})`); g.addColorStop(1,'rgba(255,90,20,0)');
      x.fillStyle=g; x.beginPath(); x.arc(px,py,p.r*5,0,6.283); x.fill();
    }
  }
  new IntersectionObserver(e=>{on=e[0].isIntersecting; if(on&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}}).observe(menu);
  addEventListener('resize',size); size();
})();


/* ================= full menu, cart, checkout ================= */
const WA_NUMBER='';                     // ضع رقم الواتساب هنا بالصيغة الدولية، مثال: '201001234567'
const CODES={TROTO10:.10};              // أكواد خصم تجريبية (غيّرها أو احذفها)
const ING={
  'pizza-margherita':['San Marzano tomato sauce','Fresh mozzarella','Basil leaves','Olive oil'],
  'pizza-pepperoni':['Mozzarella','Crispy-edged pepperoni','Chili'],
  'pizza-quattro':['Mozzarella','Cheddar','Blue cheese','Parmesan'],
  'pizza-supreme':['Pepperoni','Mushrooms','Black olives','Bell peppers','Red onion','Extra cheese'],
  'pizza-bbq':['Marinated grilled chicken','Smoky BBQ sauce','Red onion','Fresh coriander'],
  'pizza-mushroom':['Sauteed mushrooms','Mozzarella','Parmesan','Fresh thyme']
};
const money=n=>'EGP '+Math.round(n);
const store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const unit=(p,s,tp)=>p.p+SZ[s]+tp.reduce((a,k)=>a+T[k][1],0);
let lines=store.get('troto-cart',[]).filter(l=>ALL.some(p=>p.i===l.i));
let off=0, mode='delivery', lastFocus=null;
document.querySelectorAll('.cart-art').forEach(a=>{a.innerHTML='<div class="cart-shadow"></div><img class="cart-img" src="img/cart.webp" alt=""><div class="cart-pz"></div>'});

const drawer=$('#drawer'), scrim=$('#scrim'), modal=$('#modal');
const views={cart:$('#vCart'),check:$('#vCheck'),done:$('#vDone')};
const showView=v=>{Object.entries(views).forEach(([k,el])=>el.hidden=k!==v)};
const cartTotal=()=>lines.reduce((a,l)=>a+l.u*l.q,0)*(1-off);

function saveCart(){store.set('troto-cart',lines)}
const lineEls=new Map();
const BX=[[38,25.5,-6],[50,22.5,5],[63,25,-3],[46,28,8],[59,29,-8]];   // [x%, y%, rotation] for each pizza in the cart
function paintBoxes(ids,fresh){
  document.querySelectorAll('.cart-pz').forEach(el=>{
    if(fresh)el.innerHTML='';
    const live=[...el.querySelectorAll('.px:not(.gone)')];
    live.forEach((p,i)=>{
      if(i<ids.length){const s='img/'+ids[i]+'.webp',im=p.firstChild;if(!im.src.endsWith(s))im.src=s}
    });
    for(let i=live.length;i<ids.length;i++){
      const [x,y,r]=BX[i], p=document.createElement('div');
      p.className='px new';
      p.style.cssText=`--cx:${x}%;--cy:${y}%;--r:${r}deg;--z:${i+1};--d:${fresh?700+i*170:0}ms`;
      p.innerHTML='<img alt="" src="img/'+ids[i]+'.webp">';
      p.addEventListener('animationend',e=>{if(e.animationName==='box-in')p.classList.remove('new')});
      el.appendChild(p);
    }
    for(let i=live.length-1;i>=ids.length;i--){const p=live[i];p.classList.add('gone');setTimeout(()=>p.remove(),450)}
  });
}
function renderCart(fresh){
  const n=lines.reduce((a,l)=>a+l.q,0);
  const cnt=$('#count'); cnt.textContent=n; cnt.hidden=!n;
  const ul=$('#lines');
  if(fresh){ul.innerHTML='';lineEls.clear()}
  const keys=new Set(lines.map(l=>l.key));
  lineEls.forEach((el,k)=>{
    if(!keys.has(k)){lineEls.delete(k);el.classList.add('out');setTimeout(()=>el.remove(),350)}
  });
  lines.forEach((l,x)=>{
    let el=lineEls.get(l.key);
    if(!el){
      el=document.createElement('li'); el.className='line new'; el.dataset.k=l.key;
      el.style.setProperty('--n',fresh?x:0);
      el.innerHTML='<div class="q"><button data-a="up" aria-label="More">&#9650;</button><span></span><button data-a="dn" aria-label="Less">&#9660;</button></div><img alt=""><div><h4></h4><p></p></div><button class="rm" data-a="rm">&times;</button>';
      {const im=el.querySelector('img');im.onerror=()=>{im.style.visibility='hidden'};im.src='img/'+l.i+'.webp'}
      el.querySelector('h4').textContent=l.n;
      el.querySelector('.rm').setAttribute('aria-label','Remove '+l.n);
      el.addEventListener('animationend',e=>{if(e.animationName==='rise')el.classList.remove('new')});
      ul.appendChild(el); lineEls.set(l.key,el);
    }
    const q=el.querySelector('.q span');
    if(q.textContent!=l.q){const had=q.textContent!=='';q.textContent=l.q;if(had&&!rm)q.animate([{scale:1.45},{scale:1}],{duration:260,easing:'ease-out'})}
    el.querySelector('p').textContent=money(l.u)+(isPz(l)?' | '+l.s+(l.tp.length?' | +'+l.tp.map(k=>T[k][0]).join(', '):''):'');
  });
  const flat=[];lines.forEach(l=>{if(!isPz(l))return;for(let k=0;k<Math.min(l.q,3);k++)flat.push(l.i)});
  paintBoxes(flat.slice(0,5),fresh);
  document.querySelectorAll('.cart-art').forEach(a=>a.classList.toggle('empty-art',!n));
  $('#empty').hidden=lines.length>0;
  $('#sum').hidden=!lines.length;
  $('#oneClick').disabled=$('#goCheckout').disabled=!lines.length;
  $('#total').textContent=money(cartTotal());
  $('#ckTotal').textContent=money(cartTotal());
}
// البيتزا بتتقذف في قوس لحد أيقونة السلة وبتصغر وهي بتلف
function toCart(r,url,after){
  const t=$('#cart').getBoundingClientRect();
  if(rm||!t.width){bump();after&&after();return}
  const sz=Math.min(r.width,200), sx=r.left+r.width/2, sy=r.top+r.height/2, ex=t.left+t.width/2, ey=t.top+t.height/2;
  const c=new Image(); c.src=url; c.alt='';
  Object.assign(c.style,{background:'radial-gradient(circle,#e0893a,#7a2a0c)',position:'fixed',zIndex:120,left:(sx-sz/2)+'px',top:(sy-sz/2)+'px',width:sz+'px',height:sz+'px',borderRadius:'50%',objectFit:'cover',pointerEvents:'none',filter:'drop-shadow(0 8px 14px rgba(0,0,0,.6)) drop-shadow(0 0 14px rgba(255,140,50,.45))'});
  document.body.appendChild(c);
  const cx=(sx+ex)/2+(ex>sx?-60:60), cy=Math.min(sy,ey)-Math.max(160,Math.abs(ex-sx)*.3), N=20, fr=[];
  for(let i=0;i<=N;i++){
    const u=i/N, v=1-u, x=v*v*sx+2*v*u*cx+u*u*ex-sx, y=v*v*sy+2*v*u*cy+u*u*ey-sy;
    fr.push({transform:`translate(${x}px,${y}px) rotate(${u*600}deg) scale(${1-.82*u*u})`,opacity:u>.92?(1-u)*12:1});
  }
  c.animate(fr,{duration:850,easing:'cubic-bezier(.4,0,.5,1)'}).finished.then(()=>{c.remove();bump();after&&after()},()=>{c.remove();after&&after()});
}
function bump(){const c=$('#cart');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function addLine(p,s,tp,q=1,from,after){
  const key=p.i+'|'+s+'|'+[...tp].sort().join(',');
  const f=lines.find(l=>l.key===key);
  if(f)f.q+=q; else lines.push({key,i:p.i,n:p.n,c:p.c||'pizza',s,tp:[...tp],u:unit(p,s,tp),q});
  saveCart(); renderCart();
  from?toCart(from,'img/'+p.i+'.webp',after):(bump(),after&&after());
}

/* open / close */
function lockScroll(on){document.body.classList.toggle('lock',on)}
function openDrawer(v='cart'){
  renderCart(true);
  lastFocus=document.activeElement; showView(v);
  drawer.classList.add('open'); scrim.classList.add('on'); $('#stage').classList.add('on'); drawer.setAttribute('aria-hidden','false'); lockScroll(true);
  setTimeout(()=>$('#dClose').focus(),50);
}
function closeDrawer(){
  drawer.classList.remove('open'); scrim.classList.remove('on'); $('#stage').classList.remove('on'); drawer.setAttribute('aria-hidden','true');
  if(!modal.classList.contains('open'))lockScroll(false);
  lastFocus&&lastFocus.focus&&lastFocus.focus();
}
$('#cart').onclick=()=>openDrawer('cart');
$('#dClose').onclick=closeDrawer; scrim.onclick=closeDrawer; $('#doneBtn').onclick=()=>{closeDrawer();$('#all').scrollIntoView()};
addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.contains('open')?closeModal():closeDrawer()}});

/* cart actions */
$('#lines').onclick=e=>{
  const b=e.target.closest('button'); if(!b)return; const li=b.closest('.line'), l=li&&lines.find(z=>z.key===li.dataset.k); if(!l)return;
  if(b.dataset.a==='up')l.q++;
  if(b.dataset.a==='dn')l.q=Math.max(1,l.q-1);
  if(b.dataset.a==='rm')lines.splice(lines.indexOf(l),1);
  saveCart(); renderCart();
};
$('#code').oninput=function(){
  const v=this.value.trim().toUpperCase(), m=$('#codeMsg');
  if(!v){off=0;m.textContent='';}
  else if(CODES[v]){off=CODES[v];m.textContent='Code applied: -'+Math.round(off*100)+'%';}
  else{off=0;m.textContent='Code not valid';}
  renderCart();
};

/* checkout */
const saved=store.get('troto-me',{});
$('#fName').value=saved.name||''; $('#fPhone').value=saved.phone||''; $('#fAddr').value=saved.addr||''; mode=saved.mode||'delivery';
function paintMode(){
  document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-checked',b.dataset.m===mode));
  $('#addrWrap').hidden=mode!=='delivery';
}
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;paintMode()});
paintMode();
$('#goCheckout').onclick=()=>{showView('check');$('#fErr').textContent='';$('#fName').focus()};
$('#backCart').onclick=()=>showView('cart');

function orderText(me){
  const rows=lines.map(l=>`${l.q}x ${l.n}${isPz(l)?` (${l.s}${l.tp.length?', +'+l.tp.map(k=>T[k][0]).join(', '):''})`:''} - ${money(l.u*l.q)}`);
  return ['TroTo order','',...rows,'',(off?`Offer: -${Math.round(off*100)}%\n`:'')+'Total: '+money(cartTotal()),'',
    'Name: '+me.name,'Phone: '+me.phone,mode==='delivery'?'Delivery to: '+me.addr:'Pick up'].join('\n');
}
function place(me){
  const text=orderText(me);
  store.set('troto-me',{...me,mode});
  if(WA_NUMBER)window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(text),'_blank','noopener');
  $('#doneT').textContent='Thanks '+me.name+', your order is in. We will call you to confirm.';
  $('#doneS').textContent=text;
  $('#demoNote').textContent=WA_NUMBER?'':'Demo mode: no WhatsApp number is set yet, so this order was not sent anywhere.';
  lines=[]; off=0; $('#code').value=''; $('#codeMsg').textContent=''; saveCart(); renderCart(); showView('done');
}
$('#vCheck').onsubmit=e=>{
  e.preventDefault();
  const me={name:$('#fName').value.trim(),phone:$('#fPhone').value.trim(),addr:$('#fAddr').value.trim()}, err=$('#fErr');
  if(!lines.length){err.textContent='Your cart is empty.';return}
  if(me.name.length<2){err.textContent='Please enter your name.';$('#fName').focus();return}
  if(me.phone.replace(/\D/g,'').length<8){err.textContent='Please enter a valid phone number.';$('#fPhone').focus();return}
  if(mode==='delivery'&&me.addr.length<6){err.textContent='Please enter your full address.';$('#fAddr').focus();return}
  err.textContent=''; place(me);
};
$('#oneClick').onclick=()=>{
  const me=store.get('troto-me',null);
  if(me&&me.name&&me.phone&&(me.mode!=='delivery'||me.addr)){mode=me.mode||'delivery';place(me)}
  else{showView('check');$('#fErr').textContent='First time: please fill your details once, then 1-Click Order will work.'}
};

/* picker "Add to Cart" -> real cart */
$('#add').onclick=function(){
  addLine(cur(),size,[...sel],1,swap.getBoundingClientRect());
  this.textContent='Added!'; setTimeout(()=>{this.textContent='Add to Cart'},1200);
};

/* full menu grid (tabs: Pizza / Drinks / Sides / Desserts) */
const ICON={
  drinks:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10h24l-3 32H15z"/><path d="M13 20h22"/><path d="M26 10l4-6"/></svg>',
  sides:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="26" r="16"/><circle cx="24" cy="26" r="9"/><path d="M24 4v4"/></svg>',
  desserts:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 24h32l-4 18H12z"/><path d="M10 24c0-8 6-12 14-12s14 4 14 12"/><circle cx="24" cy="8" r="2.5"/></svg>'
};
let tab='pizza';
function renderCards(){
  $('#cards').innerHTML=ALL.map((p,x)=>[p,x]).filter(([p])=>p.c===tab).map(([p,x])=>{
    const foot=`<div class="card-row"><span class="pr">EGP <b>${p.p}</b></span><button class="mini" data-x="${x}">+ Add to cart</button></div>`;
    if(p.c==='pizza') return `
  <article class="card">
    <button class="card-open" data-x="${x}" aria-label="${esc(p.n)} details"><span class="pl"><img class="plate" src="img/plate.webp" alt="" aria-hidden="true" width="940" height="907" loading="lazy" decoding="async"><img class="ci pz-img" src="img/${p.i}.webp" alt="${esc(p.n)} pizza" width="600" height="600" loading="lazy" decoding="async"></span><h3>${esc(p.n)}</h3></button>
    ${foot}
  </article>`;
    return `
  <article class="card">
    <div class="card-open np"><span class="np-pic"><img class="ci" src="img/${p.i}.webp" alt="${esc(p.n)}" width="600" height="600" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('miss');this.remove()"><span class="ph" aria-hidden="true">${ICON[p.c]}</span></span><h3>${esc(p.n)}</h3><p class="np-d">${esc(p.d)}</p></div>
    ${foot}
  </article>`;
  }).join('');
}
renderCards();
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
  if(b.dataset.c===tab)return; tab=b.dataset.c;
  document.querySelectorAll('.tabs button').forEach(t=>t.setAttribute('aria-selected',t===b));
  const box=$('#cards'); box.classList.remove('swap-in'); void box.offsetWidth; renderCards(); box.classList.add('swap-in');
});
$('#cards').onclick=e=>{
  const b=e.target.closest('button'); if(!b)return; const p=ALL[+b.dataset.x];
  if(b.classList.contains('mini')){addLine(p,'M',[],1,b.closest('.card').querySelector('.ci').getBoundingClientRect());b.textContent='Added!';setTimeout(()=>{b.textContent='+ Add to cart'},1000)}
  else openModal(p,b.querySelector('.ci'));
};

/* details modal */
let mp=null, ms='M', mq=1;
const mt=new Set();
function renderMTops(){$('#mTops').innerHTML=T.map((t,k)=>`<button type="button" data-k="${k}" aria-pressed="${mt.has(k)}">${t[0]} +${t[1]}</button>`).join('')}
$('#mTops').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;mt.has(k)?mt.delete(k):mt.add(k);b.setAttribute('aria-pressed',mt.has(k));paintModal()};
function paintModal(){
  $('#mPrice').textContent=money(unit(mp,ms,[...mt])*mq);
  $('#mQty').textContent=mq;
  document.querySelectorAll('#mSizes button').forEach(b=>b.setAttribute('aria-checked',b.dataset.s===ms));
}
let fromImg=null;
function fly2(img,a,b,done){
  const c=img.cloneNode();c.removeAttribute('loading');
  Object.assign(c.style,{position:'fixed',zIndex:120,margin:0,pointerEvents:'none',animation:'none',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',maskImage:'none',WebkitMaskImage:'none',visibility:'visible',objectFit:'cover',borderRadius:'50%'});
  document.body.appendChild(c);
  const an=c.animate([{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',rotate:'0deg'},{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',rotate:'360deg'}],{duration:dur(1100),easing:'cubic-bezier(.45,0,.2,1)'});
  an.onfinish=()=>{c.remove();done&&done()};
}
// البيتزا بتطير من الكارت في قوس وهي بتلف لحد مكانها في النافذة
function flyIn(a,pic,card,url){
  const box=modal.querySelector('.m-box'), tf=getComputedStyle(box).transform;
  const m=new DOMMatrix(tf==='none'?undefined:tf), pr=pic.getBoundingClientRect();
  const b={left:pr.left-m.m41,top:pr.top-m.m42,width:pr.width,height:pr.height};   // مكانها النهائي بعد ما النافذة تخلّص حركتها
  pic.classList.add('fl'); card.style.visibility='hidden';
  const c=new Image(); c.src=url; c.alt=''; c.className='mk';
  Object.assign(c.style,{position:'fixed',zIndex:120,left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'cover',pointerEvents:'none',filter:'drop-shadow(0 18px 24px rgba(0,0,0,.6))'});
  document.body.appendChild(c);
  const sx=a.left+a.width/2, sy=a.top+a.height/2, ex=b.left+b.width/2, ey=b.top+b.height/2;
  const cx=(sx+ex)/2, cy=Math.min(sy,ey)-Math.abs(ex-sx)*.22-90, s1=b.width/a.width, N=24, fr=[];
  for(let i=0;i<=N;i++){
    const u=i/N, v=1-u, x=v*v*sx+2*v*u*cx+u*u*ex-sx, y=v*v*sy+2*v*u*cy+u*u*ey-sy;
    fr.push({transform:`translate(${x}px,${y}px) rotate(${u*720}deg) scale(${1+(s1-1)*u})`});
  }
  const done=()=>{
    const mi=$('#mImg'); mi.style.animation='none'; void mi.offsetWidth; mi.style.animation='';
    pic.classList.remove('fl'); card.style.visibility=''; c.remove();
  };
  c.animate(fr,{duration:1000,easing:'cubic-bezier(.3,.7,.25,1)'}).finished.then(done,done);
}
function openModal(p,img){
  fromImg=img||null;
  const a=img&&!rm?img.getBoundingClientRect():null;
  mp=p; ms='M'; mq=1; mt.clear(); renderMTops(); lastFocus=document.activeElement;
  $('#mImg').src='img/'+p.i+'.webp'; $('#mImg').alt=p.n+' pizza';
  $('#mName').textContent=p.n; $('#mDesc').textContent=p.d;
  $('#mIng').innerHTML=(ING[p.i]||[]).map(t=>'<li>'+esc(t)+'</li>').join('');
  paintModal(); modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); lockScroll(true);
  const pic=modal.querySelector('.m-pic');
  if(a)flyIn(a,pic,img,'img/'+p.i+'.webp'); else pic.classList.remove('fl');
  setTimeout(()=>$('#mClose').focus(),50);
}
function closeModal(){
  const mi=$('#mImg'); if(fromImg)fromImg.style.visibility='';
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
  if(!drawer.classList.contains('open'))lockScroll(false);
  lastFocus&&lastFocus.focus&&lastFocus.focus();
}
$('#mClose').onclick=closeModal;
modal.onclick=e=>{if(e.target===modal)closeModal()};
document.querySelectorAll('#mSizes button').forEach(b=>b.onclick=()=>{ms=b.dataset.s;paintModal()});
$('#mMinus').onclick=()=>{mq=Math.max(1,mq-1);paintModal()};
$('#mPlus').onclick=()=>{mq=Math.min(20,mq+1);paintModal()};
$('#mAdd').onclick=()=>{
  const r=$('#mImg').getBoundingClientRect();
  addLine(mp,ms,[...mt],mq,r,()=>openDrawer('cart'));
  closeModal();
};

renderCart();

/* anatomy: scroll-driven explode
   Perf notes: the old version set CSS variables (--p/--e) on the section every frame, which forced a style
   recalculation of every descendant + a repaint of the glow gradient / blurred background / blend layer.
   Now only transform + opacity are written, directly on ~10 elements (compositor-only, no repaint),
   scroll position is cached (no getBoundingClientRect per frame) and nothing runs while the section is off-screen. */
(()=>{
  const sec=document.getElementById('anatomy'); if(!sec) return;
  const rmq=matchMedia('(prefers-reduced-motion: reduce)');
  const q=s=>sec.querySelector(s), qa=s=>[...sec.querySelectorAll(s)];
  const stage=q('.an-stage'), hero=q('.an-hero'), leaves=q('.an-leaves'), glow=q('.an-glow'),
        intro=q('.an-intro'), hint=q('.an-hint'), bg=q('.an-bg');
  const cos=qa('.an-co'), layers=qa('.an-l');
  const ts=cos.map(c=>parseFloat(c.style.getPropertyValue('--t'))||0);
  const ds=layers.map(l=>parseFloat(l.style.getPropertyValue('--d'))||0);
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const state=new WeakMap();                         // last written opacity per element
  const op=(el,o)=>{ if(!el) return; o=Math.round(clamp(o)*500)/500; if(state.get(el)===o) return; state.set(el,o);
    el.style.opacity=o; el.style.visibility=o>0?'visible':'hidden'; };
  let top=0, range=1, sh=0, lastP=-1, lastCur=-2, ticking=false, live=false;

  function measure(){
    top=sec.getBoundingClientRect().top+scrollY;
    range=Math.max(1,sec.offsetHeight-innerHeight);
    sh=stage?stage.offsetHeight:0;
    lastP=-1;
  }
  function update(){
    ticking=false;
    if(rmq.matches){cos.forEach(c=>c.classList.add('on'));cos.at(-1)&&cos.at(-1).classList.add('cur');return}
    const p=clamp((scrollY-top)/range);
    if(p===lastP) return; lastP=p;
    const e=ease(clamp((p-.04)/.34));
    op(hero,1-e*5);
    const lo=clamp(e*6), vis=lo>0;
    layers.forEach((l,i)=>{ op(l,lo); if(vis) l.style.transform=`translate3d(0,${((1-e)*ds[i]*sh).toFixed(1)}px,0)`; });
    if(leaves){ op(leaves,e); leaves.style.transform=`scale(${(.88+e*.12).toFixed(4)})`; }
    if(glow) op(glow,(.05+e*.16)/.21);
    if(intro) op(intro,1-p*7);
    if(hint) op(hint,1-p*10);
    if(bg){ op(bg,.5+e*.2); bg.style.transform=`translate3d(0,${((p-.5)*-5).toFixed(3)}%,0) scale(1.04)`; }
    let cur=-1;
    for(let i=0;i<ts.length;i++) if(p>=ts[i]) cur=i;
    if(cur!==lastCur){
      lastCur=cur;
      cos.forEach((c,i)=>{c.classList.toggle('on',i<=cur&&p>=ts[i]);c.classList.toggle('cur',i===cur)});
    }
  }
  const req=()=>{ if(live&&!ticking){ticking=true;requestAnimationFrame(update)} };

  // promote layers + listen to scroll only while the section is near the viewport
  new IntersectionObserver(es=>{
    live=es[0].isIntersecting; sec.classList.toggle('live',live);
    if(live){ measure(); ticking=false; req(); }
  },{rootMargin:'100% 0px 100% 0px'}).observe(sec);

  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',()=>{measure();req()});
  addEventListener('load',()=>{measure();req()});
  addEventListener('preloaded',()=>{measure();req()});
  if('ResizeObserver' in window) new ResizeObserver(()=>{measure();req()}).observe(document.body);
  rmq.addEventListener?.('change',()=>{lastP=-1;req()});
  measure(); live=true; update(); live=false;
})();

/* pause endless CSS animations (spinning pizzas, floating toppings) while their section is off-screen */
(()=>{
  if(!('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-off',!e.isIntersecting)),{rootMargin:'120px 0px'});
  ['menu','all'].forEach(id=>{const el=document.getElementById(id); if(el){el.classList.add('is-off'); io.observe(el)}});
})();

/* nav background once scrolled */
(()=>{const n=document.querySelector('.nav');if(!n)return;const f=()=>n.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',f,{passive:true});f()})();

/* stats: reveal + count up */
(()=>{
  const sec=document.getElementById('stats'); if(!sec) return;
  const ns=[...sec.querySelectorAll('.st-n')], fmt=n=>n.toLocaleString('en-US');
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set=(el,v)=>{el.textContent=fmt(v)+(el.dataset.suf||'')};
  const run=()=>{
    sec.classList.add('in');
    ns.forEach(el=>{
      const to=+el.dataset.to; if(rm){set(el,to);return}
      const t0=performance.now(), d=1800;
      (function f(now){const p=Math.min(1,(now-t0)/d), e=1-Math.pow(1-p,3);set(el,Math.round(to*e));if(p<1)requestAnimationFrame(f)})(t0);
    });
  };
  if(!('IntersectionObserver' in window)){run();return}
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();run()}},{threshold:.35});
  io.observe(sec);
})();

/* nav: highlight current section */
(()=>{
  const n=document.querySelector('.nav'); if(!n) return;
  const links=[...n.querySelectorAll('nav a')], map=new Map();
  links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)map.set(t,a)});
  if(!('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){links.forEach(a=>a.classList.remove('act'));map.get(e.target)?.classList.add('act')}
  }),{rootMargin:'-45% 0px -50% 0px'});
  map.forEach((a,t)=>io.observe(t));
})();

/* stats: click / tap / Enter toggles the diamond */
(()=>{
  const items=[...document.querySelectorAll('.st')];
  items.forEach(el=>{
    const tg=()=>{const was=el.classList.contains('on');items.forEach(o=>o.classList.remove('on'));if(!was)el.classList.add('on')};
    el.addEventListener('click',tg);
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});
  });
})();
