{
/* ---- Shop settings: fill these in ---- */
const SHOP={currency:'Rs',
  whatsapp:'923405336301',     // digits only, with country code
  normal5:800,                 // normal price of 5 Gram: savings are measured against this
  /* paste each page's web address between the quotes; until then its icon says "coming soon" */
  social:{Facebook:'',Instagram:'',TikTok:'',YouTube:''}};
/* id, weight in g, name, price, picture height in the card */
const PACKS=[['5s',5,'Sachet',650,160],['10',10,'Small jar',1500,128],['20',20,'Medium jar',2800,158],['50',50,'Large jar',6500,178],['100',100,'Extra large jar',12000,200],['250',250,'Heavy Reserve',27500,218],['400',400,'Master Reserve',41500,238]]
  .map(([id,g,name,price,h])=>({id,g,name,price,h,full:g/5*SHOP.normal5}));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=i=>document.getElementById(i), money=n=>SHOP.currency+' '+n.toLocaleString('en');
const icon={
 peak:'<path d="M4 42 18 18l7 11 7-15 16 28zM22 24l-4 5M32 14l3 12"/>',
 drop:'<path d="M26 6c8 11 13 17 13 25a13 13 0 0 1-26 0c0-8 5-14 13-25zM19 32a7 7 0 0 0 7 7"/>',
 gem:'<path d="m8 20 8-10h20l8 10-18 24zM8 20h36M20 20l6 24 6-24-6-10z"/>',
 leaf:'<path d="M10 42c0-22 12-32 32-32 0 20-10 30-28 28M10 42l20-20"/>',
 arm:'<path d="M12 20v12M7 23v6M40 20v12M45 23v6M12 26h28"/>',
 weave:'<path d="M8 16c12 0 24 20 36 20M8 36c12 0 24-20 36-20M8 26h36"/>'};
const li=([i,h,p])=>`<li><svg viewBox="0 0 52 52" aria-hidden="true">${icon[i]}</svg><h3>${h}</h3><p>${p}</p></li>`;
const put=(id,h)=>{const e=$(id);if(e)e.innerHTML=h};
put('b1',[['peak','From high mountains','We collect it at 16,000 ft in Gilgit-Baltistan.'],['drop','Made by nature','Plants and rock slowly turn into resin over hundreds of years.'],['gem','Natural minerals','It carries small amounts of minerals from the rock.']].map(li).join(''));
put('b2',[['leaf','Trusted for generations','People in South Asia have taken shilajit for hundreds of years.'],['arm','For strength','In an 8-week study, men who took it stayed stronger after hard exercise.'],['weave','For skin','Collagen keeps skin firm. In a small study, shilajit helped the body make more.']].map(li).join(''));

const pics=[['lineup','All seven packs, 5 Gram to 400 Gram'],['master','400 Gram Master Reserve jar in the mountains'],['reserve','400 Gram Master Reserve jar with gold seal'],['jar','Jar with brass spoon and raw rock'],['slab','Resin spread on slate in the mountains'],['box','Black and gold gift box'],['sunset','Jar at sunset above a glacier'],['harvest','Basket of raw shilajit and a scraping tool'],['compass','Jar beside a brass compass'],['bowl','Resin in a wooden bowl'],['pour','Resin pouring from a wooden spoon'],['foil','Gold logo on black card']];
put('gal',pics.map(([f,a])=>`<button data-f="${f}" aria-label="Enlarge: ${a}"><img src="img/${f}.jpg" alt="${a}" loading="lazy"></button>`).join(''));
if($('gal'))$('gal').onclick=e=>{const b=e.target.closest('button');if(b){$('zimg').src=`img/${b.dataset.f}.jpg`;$('zimg').alt=b.querySelector('img').alt;$('zoom').showModal()}};
for(const c of document.querySelectorAll('.cards'))c.innerHTML=PACKS.map(p=>{const off=Math.floor((1-p.price/p.full)*100);return `<article class="card">${off?`<span class="off">Save ${off}%</span>`:''}<div class="pic"><img src="img/p${p.id}.png" alt="Karakoram Resin pure shilajit, ${p.g} Gram ${p.name}" style="height:${p.h}px" loading="lazy"></div><div class="tx"><h3>${p.name}</h3><p class="nm">${p.g} Gram</p><p class="pr"><b>${money(p.price)}</b>${off?`<s aria-label="instead of ${money(p.full)}">${money(p.full)}</s>`:''}</p><button class="btn" data-add="${p.id}" aria-label="Add ${p.g} Gram ${p.name} to cart">Add to cart</button></div></article>`}).join('');

/* group, question, answer, where else it shows */
const FAQ=[
['About shilajit','What is shilajit?','Shilajit is a thick, dark resin that comes out of rocks in high mountains. It forms from old plants over hundreds of years. In Pakistan many people call it salajeet. Both words mean the same thing.','home'],
['About shilajit','Where does your shilajit come from?','It comes from Gilgit-Baltistan, in the north of Pakistan. It is collected by hand at about 16,000 ft in the Karakoram mountains.',''],
['About shilajit','How can I tell if shilajit is real?','Good resin gets soft in a warm hand and melts in warm water without leaving sand behind. But a home test cannot prove it is pure. Only a lab test can.',''],
['About shilajit','Can I ask for a lab report?','Yes. Ask us on WhatsApp for the report of your batch before you buy.',''],
['How to take it','How do I take shilajit?','Take the amount written on your pack with a clean, dry spoon. Stir it into warm water, milk or tea until it melts, then drink it.','home'],
['How to take it','What does it taste like?','It tastes strong, a little smoky and a little bitter. Honey or milk makes it easier.',''],
['How to take it','Can women take shilajit?','Yes, adult women can take it, and some studies were done with women. Do not take it if you are pregnant or breastfeeding unless your doctor says it is fine.',''],
['How to take it','Who should not take it?','Ask your doctor first if you take medicine every day, have a hormone problem, are ill, or have too much iron in your blood. Keep it away from children.','shop'],
['How to take it','Can I eat raw shilajit from the rock?','No. Raw shilajit can contain harmful metals, such as lead, and germs. It must be cleaned first.',''],
['How to take it','How should I store it?','Close the lid and keep it in a cool, dry place. It gets hard in cold weather and soft in hot weather. That is normal. If it is too hard, stand the closed jar in warm water for a few minutes.',''],
['Price and payment','What is the price of shilajit in Pakistan?','Our prices are '+PACKS.map(p=>money(p.price)+' for '+p.g+' Gram').join(', ')+'. Delivery is extra.','home shop'],
['Price and payment','How can I pay?','You can pay with Easypaisa, JazzCash or cash on delivery. For Easypaisa and JazzCash, we send you the account number from our WhatsApp, 0340 5336301.','home shop'],
['Price and payment','Do you offer cash on delivery?','Yes. You pay in cash when the parcel reaches you. Delivery charges are added to your bill.',''],
['Orders and delivery','How do I order?','Add the packs you want to the cart, choose how you want to pay, and press "Order on WhatsApp". Your order is already written. Add your name and address, then send it.','shop'],
['Orders and delivery','How much is delivery?','Delivery charges depend on your city and the weight of your order. We tell you the amount on WhatsApp before you confirm.','home shop'],
['Orders and delivery','How long does delivery take?','It depends on your city. We tell you the expected day when we confirm your order on WhatsApp.',''],
['Orders and delivery','Can I change or cancel my order?','Yes, if we have not sent it yet. Send us a WhatsApp message as soon as you can.',''],
['Orders and delivery','Do you send orders outside Pakistan?','Please ask us on WhatsApp before you order. Rules for shilajit are different in every country.',''],
['Problems','What if my parcel is broken or wrong?','Do not open the pack. Send us a photo and your order details on WhatsApp, and we will help you.',''],
['Problems','Can I return my order?','We tell you how returns and refunds work before you pay. Your legal rights as a customer always apply.','']];
const qa=(f,i)=>`<details${i?'':' open'}><summary>${f[1]}</summary><p>${f[2]}</p></details>`;
put('faqall',[...new Set(FAQ.map(f=>f[0]))].map(g=>`<section class="fgp"><h2>${g}</h2><div>${FAQ.filter(f=>f[0]===g).map(qa).join('')}</div></section>`).join(''));
for(const e of document.querySelectorAll('.faqs'))e.innerHTML=FAQ.filter(f=>f[3].includes(e.dataset.top)).map(qa).join('');

/* social icons */
const G={Facebook:'<path fill="currentColor" d="M13.6 21v-7.600h2.700l.5-3.200h-3.200V8.100c0-1 .4-1.700 1.800-1.700h1.500V3.600c-.4-.1-1.300-.2-2.300-.2-2.600 0-4.200 1.500-4.200 4.300v2.500H7.700v3.200h2.700V21z"/>',
Instagram:'<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17" cy="7" r="1.300" fill="currentColor"/>',
TikTok:'<path fill="currentColor" d="M16.200 3h-3.200v12.400a2.500 2.500 0 1 1-2.500-2.500c.3 0 .5 0 .8.100V9.700a5.800 5.800 0 1 0 4.900 5.700V9.100a7.300 7.300 0 0 0 4.100 1.300V7.200A4.200 4.200 0 0 1 16.200 3z"/>',
YouTube:'<path fill="currentColor" fill-rule="evenodd" d="M5 5.500h14A2.500 2.500 0 0 1 21.500 8v8a2.500 2.500 0 0 1-2.500 2.500H5A2.500 2.500 0 0 1 2.500 16V8A2.500 2.500 0 0 1 5 5.500zM10 8.700v6.600l5.600-3.300z"/>'};
for(const e of document.querySelectorAll('.soc')){e.innerHTML=Object.entries(SHOP.social).map(([n,u])=>{const s=`<svg viewBox="0 0 24 24" aria-hidden="true">${G[n]}</svg>`;return u?`<a href="${u}" target="_blank" rel="noopener me" aria-label="Karakoram Resin on ${n}">${s}</a>`:`<button type="button" data-n="${n}" aria-label="${n}, coming soon">${s}</button>`}).join('');
 e.onclick=x=>{const b=x.target.closest('button');if(b)e.nextElementSibling.textContent=`Our ${b.dataset.n} page is coming soon.`}}

/* topic, type, title, finding, caution, who, dose, weeks, citation, url */
const pm='https://pubmed.ncbi.nlm.nih.gov/',S=[
['Women','Tested against a fake pill','Bones after menopause','Women normally lose bone at this age. Those who took shilajit lost less, and the bigger dose worked better.','This is only one study, and the women already had weak bones.','60 women','250 or 500 mg a day',48,'Pingali and Nutalapati, 2022',pm+'35933897/'],
['Men','Tested against a fake pill','Male hormone (testosterone)','Men who took shilajit had more testosterone after 90 days than men who took a fake pill.','This is only one study, with men of one age group.','Healthy men aged 45 to 55','250 mg, twice a day',13,'Pandit and team, 2016',pm+'26395129/'],
['Strength and energy','Tested against a fake pill','Staying strong when tired','Men who took 500 mg a day stayed stronger after a very hard workout. 250 mg a day made no difference.','Only young, active men took part.','63 active men','250 or 500 mg a day',8,'Keller and team, 2019',pm+'30728074/'],
['Skin','Tested against a fake pill','Making collagen','Collagen keeps skin and joints strong. Blood tests showed the body was making more of it.','It was a blood test. Nobody checked the skin itself. The company that makes the shilajit paid for the study.','35 men who exercise','500 or 1,000 mg a day',8,'Neltner and team, 2024',pm+'36546868/'],
['Women','Tested against a fake pill','Blood flow in the skin','More blood reached the skin in women who took the bigger dose.','The groups were small. The company that makes the shilajit gave the capsules.','45 healthy women','125 or 250 mg, twice a day',14,'Das and team, 2019',pm+'31161927/'],
['Strength and energy','No fake pill to compare','Strength and tiredness','After 28 days, the men had stronger legs and felt less tired than when they started.','Nobody took a fake pill, so we cannot be sure why. The writers all work for the company that sells the resin.','25 healthy men','250 mg, twice a day',4,'Yadav and team, 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC12848467/'],
['Men','No fake pill to compare','Sperm count','After 90 days, the men had a higher sperm count than when they started.','Nobody took a fake pill, so something else may have helped.','28 men with a low sperm count','100 mg, twice a day',13,'Biswas and team, 2010',pm+'20078516/'],
['Strength and energy','Tested on rats','Tiredness','Tired rats became more active after shilajit.','What works in rats often does not work in people.','Rats','',3,'Surapaneni and team, 2012',pm+'22771318/'],
['Brain','Tested in a lab dish','Brain cells','Some parts of shilajit helped brain cells grow in a lab dish.','This was not tested in people, and the shilajit came from Chile.','Rat and mouse cells','',0,'Andrade and team, 2023',pm+'37513872/'],
['Brain','Looks at older studies','Memory','The writers explain why shilajit may be good for memory. They ask for more tests in people.','It is an idea, not proof.','Older studies','',0,'Carrasco-Gallardo and team, 2012',pm+'22482077/'],
['Safety','Looks at older studies','Is it safe?','This paper collects what is known about people taking shilajit and its safety.','The writer works for a company that sells shilajit.','Older studies','',0,'Iqubal, 2025','https://www.ijbcp.com/index.php/ijbcp/article/view/5961']];
const topics=['All',...new Set(S.map(s=>s[0]))];let topic='All';
function studies(){if(!$('studies'))return;
 $('chips').innerHTML=topics.map(t=>`<button aria-pressed="${t===topic}">${t}</button>`).join('');
 $('studies').innerHTML=S.filter(s=>topic==='All'||s[0]===topic).map(([,ty,h,f,c,who,dose,w,cite,u])=>`<article class="st"><div><p class="ty">${ty}</p><p class="m">${who}${dose?'<br>'+dose:''}</p></div><div><h3>${h}</h3><p>${f}</p><p class="cv"><b>But remember:</b> ${c}</p></div><div>${w?`<p class="m">Ran for ${w===13?'90 days':w+' weeks'}</p><div class="tb"><i style="width:${w/48*100}%"></i></div>`:''}<p class="m">${cite}</p><a href="${u}">Read the full study</a></div></article>`).join('')}
if($('chips'))$('chips').onclick=e=>{if(e.target.matches('button')){topic=e.target.textContent;studies();[...$('chips').children].find(b=>b.textContent===topic).focus()}};studies();

const wa=m=>`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(m)}`;
let how='Cash on delivery',bag={};try{const s=JSON.parse(localStorage.getItem('kr-bag')||'{}');for(const p of PACKS){const k=Math.floor(+s[p.id]);if(k>0)bag[p.id]=Math.min(99,k)}}catch{}
const lines=()=>PACKS.filter(p=>bag[p.id]),sum=k=>lines().reduce((a,p)=>a+bag[p.id]*p[k],0);
const orderText=()=>`Hello Karakoram Resin, I want to order:\n${lines().map(p=>`${bag[p.id]} x ${p.g} Gram ${p.name} = ${money(bag[p.id]*p.price)}`).join('\n')}\nTotal: ${money(sum('price'))} (delivery charges extra)\nPayment: ${how}\n\nMy name:\nMy address:`;
function cart(){
 try{localStorage.setItem('kr-bag',JSON.stringify(bag))}catch{}
 $('count').textContent=lines().reduce((a,p)=>a+bag[p.id],0);
 const save=sum('full')-sum('price');
 $('cbody').innerHTML=lines().length?lines().map(p=>`<div class="cl"><img src="img/p${p.id}.png" alt=""><div><h3>${p.g} Gram ${p.name}</h3><p>${money(p.price)} each</p><div class="q"><button data-id="${p.id}" data-d="-1" aria-label="One less ${p.g} Gram ${p.name}">−</button><output>${bag[p.id]}</output><button data-id="${p.id}" data-d="1" aria-label="One more ${p.g} Gram ${p.name}">+</button></div></div><b>${money(bag[p.id]*p.price)}</b></div>`).join('')+`
 <div class="tot"><span>Total</span><b>${money(sum('price'))}</b></div>${save?`<p style="color:#a3211c;font-weight:600">You save ${money(save)}</p>`:''}<p class="small" style="margin:6px 0 16px">Delivery charges are extra. We tell you the amount on WhatsApp before you confirm.</p>
 <fieldset class="how"><legend>How do you want to pay?</legend>${['Cash on delivery','Easypaisa','JazzCash'].map(m=>`<label><input type="radio" name="how" value="${m}"${m===how?' checked':''}>${m}</label>`).join('')}</fieldset>
 <div class="acts"><a class="btn" href="${wa(orderText())}" target="_blank" rel="noopener">Order on WhatsApp</a><button class="btn line" id="empty">Empty cart</button></div>`
 :'<p>Your cart is empty.</p><a class="btn" style="margin-top:22px" href="shop.html">See all packs</a>'}
$('cbody').onchange=e=>{how=e.target.value;$('cbody').querySelector('a.btn').href=wa(orderText())};
$('cbody').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {id,d}=b.dataset;if(b.id==='empty')bag={};else{const k=Math.min(99,(bag[id]||0)+ +d);if(k>0)bag[id]=k;else delete bag[id]}cart();($('cbody').querySelector(`[data-id="${id}"][data-d="${d}"]`)||$('cart').querySelector('.x')).focus()};
document.querySelector('main').addEventListener('click',async e=>{const b=e.target.closest('[data-add]');if(!b||b.disabled)return;b.disabled=true;await fly(b.closest('.card').querySelector('img'));b.disabled=false;const i=b.dataset.add;bag[i]=Math.min(99,(bag[i]||0)+1);cart();$('cart').showModal()});cart();
$('cart-open').onclick=()=>$('cart').showModal();$('menu-open').onclick=()=>$('menu').showModal();
put('reach',`<p style="margin-top:0">WhatsApp: <a href="${wa('')}" target="_blank" rel="noopener" style="color:var(--goldt);font-weight:600">0340 5336301</a><br>From abroad: +92 340 5336301<br>Gilgit-Baltistan, Pakistan</p>`);
$('wa').href=wa('Hello Karakoram Resin, ');
if($('cform')){$('c-send').onclick=e=>{if(!$('cform').reportValidity())e.preventDefault();else e.currentTarget.href=wa(`${$('c-msg').value}\n\n${$('c-name').value}`)};
$('cform').onsubmit=e=>{e.preventDefault();$('c-send').click()};
$('c-note').textContent='WhatsApp will open with your message. Press send there to send it to us.';}
for(const d of document.querySelectorAll('dialog'))d.onclick=e=>{if(e.target===d||e.target.closest('[data-close],a[href$=".html"]'))d.close()};

const vids=document.querySelectorAll('video');
if(still)for(const v of vids){v.removeAttribute('autoplay');v.pause();v.controls=true}
else{const vo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'});vids.forEach(v=>vo.observe(v))}

function go(first){if(document.body.dataset.page){for(const a of document.querySelectorAll('header nav a'))if(a.getAttribute('href')===document.body.dataset.page)a.setAttribute('aria-current','page');if($('cform'))$('wa').style.display='none';return}const h=location.hash.slice(1)||'home',v=document.querySelector(`[data-view="${CSS.escape(h)}"]`)||document.querySelector('[data-view=home]');
 for(const x of document.querySelectorAll('.view'))x.classList.toggle('on',x===v);
 $('wa').style.display=v.dataset.view==='contact'?'none':'';
 for(const a of document.querySelectorAll('header nav a'))a.getAttribute('href')==='#'+v.dataset.view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 if(first!==true)scrollTo(0,0)}
addEventListener('hashchange',go);go(true);

/* ---- Motion ---- */
async function fly(src){
 if(still)return;const a=src.getBoundingClientRect(),b=$('cart-open').getBoundingClientRect(),i=new Image;i.src=src.src;
 i.style.cssText=`position:fixed;z-index:9;height:${a.height}px;left:${a.left}px;top:${a.top}px;pointer-events:none`;document.body.append(i);
 const c=i.getBoundingClientRect(),x=b.left+b.width/2-c.left-a.width/2,y=b.top+b.height/2-c.top-a.height/2;
 await i.animate([{transform:'none'},{transform:`translate(${x*.45}px,${y*.6-90}px) scale(.8) rotate(-10deg)`,offset:.5},{transform:`translate(${x}px,${y}px) scale(.1) rotate(14deg)`,opacity:.4}],{duration:800,easing:'ease-in-out'}).finished.catch(()=>{});i.remove();
 $('count').animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(1)'}],{duration:350})}
if(!still){
 /* headings rise word by word */
 const split=el=>{for(const c of [...el.childNodes])if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const o=document.createElement('span'),i=document.createElement('i');o.className='w';i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1)split(c)};
 for(const h of document.querySelectorAll('main h1,main h2')){split(h);h.querySelectorAll('i').forEach((w,k)=>w.style.setProperty('--d',k*70+'ms'));h.classList.add('words')}
 document.querySelector('.hero h1')?.classList.add('seen');
 /* everything else arrives as you reach it */
 const count=s=>{const [,m,u]=s.textContent.match(/(\d+)(.*)/),t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1300);s.textContent=Math.round(m*(1-(1-Math.max(0,k))**3))+u;if(k<1)requestAnimationFrame(f)})(t0)};
 const ro=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;ro.unobserve(e);e.classList.add('seen');const s=e.matches('.ev li')&&e.querySelector('strong');if(s)count(s);if(e.matches('.rv'))setTimeout(()=>e.classList.remove('rv','seen'),2000)}),{threshold:.12});
 document.querySelectorAll('.words:not(.seen),.stage,.bg li,.steps li').forEach(e=>ro.observe(e));
 document.querySelectorAll('.top p,.in>p,.split>div>p,.split>div>.btn,.split>.vid,.split>img,.bg li,.steps li,.ev li,.in>.btn,.gal button,details,.card,.pay li,.ship,.fgp,.main,.f,#reach,.duo>*,.fg>*').forEach(e=>{if(e.closest('.hero'))return;const k=[...e.parentNode.children].filter(x=>x.tagName===e.tagName).indexOf(e);e.style.setProperty('--d',Math.min(k,7)*110+'ms');e.classList.add('rv');ro.observe(e)});
 /* scroll: gold progress line and depth on the films */
 const hv=document.querySelector('.hero video');let tick=0;
 const move=()=>{tick=0;const y=scrollY,H=innerHeight;$('bar').style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-H)})`;if(hv&&y<H)hv.style.transform=`translateY(${y*.22}px) scale(${1+y/H*.08})`};
 addEventListener('scroll',()=>{tick||=requestAnimationFrame(move)},{passive:true});addEventListener('hashchange',move);move();
 /* the jar turns towards the pointer */
 if($('stage')){const st=$('stage'),tl=st.querySelector('.tilt'),sec=st.closest('section');
 sec.onpointermove=e=>{const r=st.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));tl.style.transform=`rotateY(${c((e.clientX-r.left-r.width/2)/500)*16}deg) rotateX(${c((e.clientY-r.top-r.height/2)/500)*-10}deg)`};sec.onpointerleave=()=>tl.style.transform='';
 st.querySelector('.dust').innerHTML=Array.from({length:12},(_,k)=>`<b style="left:${(k*37+9)%100}%;animation-delay:${-k*.6}s;animation-duration:${5+k%4}s"></b>`).join('')}}
}
