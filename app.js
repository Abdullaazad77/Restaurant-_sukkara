const items=[
[0,1,4000,'فراولة وفانيلا','Berry vanilla','آيس كريم الفراولة والفانيلا في بسكويت مقرمش','Strawberry and vanilla ice cream in a crisp cone'],
[6,2,3500,'دونات سكّرة','Sukkara donut','دونات بصوص الشوكولاتة وحبيبات السكر الملوّنة','Chocolate-glazed donut with rainbow sprinkles'],
[9,3,6500,'ميلك شيك كوكيز','Cookie shake','حليب وآيس كريم شوكولاتة وقطع بسكويت الكاكاو','Chocolate ice cream, milk and cocoa cookie pieces'],
[7,2,5500,'ماكرون ملوّن','Macarons','ثلاث حبات ماكرون بلوز مطحون وحشوات متنوعة','Three almond macarons with assorted fillings'],
[2,1,4500,'مانجو','Mango','سكوبان بنكهة المانجو الناضجة وقوام كريمي','Two creamy scoops of ripe mango'],
[1,1,7000,'شوكولاتة','Chocolate','آيس كريم شوكولاتة مع فتات البسكويت وصوص الكاكاو','Chocolate ice cream with cookie crumbs and cocoa sauce'],
[17,2,3000,'كب كيك','Cupcake','كيك فانيلا صغير بكريمة ملوّنة ورشّة سكّر','Vanilla sponge with colorful frosting and sprinkles'],
[10,3,5500,'فروت كوكتيل','Fruit cooler','فاكهة موسمية مع ثلج وعصرة ليمون','Seasonal fruit, crushed ice and lemon'],
[5,1,7500,'براوني كراميل','Caramel brownie','آيس كريم فانيلا فوق براوني دافئ مع صوص الكراميل','Vanilla ice cream over a warm brownie with caramel sauce'],
[8,2,8000,'كيكة الماكرون','Macaron cake','شريحة كيك بطبقات الكريمة والماكرون','A slice of layered cream cake with macarons'],
[3,1,6000,'حديقة النكهات','Flavor garden','مخروط بسكويت بنكهات الفاكهة وزينة موسمية','Fruit ice cream in a waffle cone with seasonal toppings'],
[12,2,5000,'كاسات الفراولة','Berry cups','كريمة فانيلا باردة مع قطع فراولة طازجة','Chilled vanilla cream topped with fresh strawberries'],
[13,2,3000,'كوكيز','Cookies','كوكيز الزبدة مع قطع الشوكولاتة الداكنة','Butter cookies with dark chocolate chunks'],
[14,2,7000,'كيك التوت','Blackberry cake','شريحة كيك بكريمة الفانيلا والتوت الأسود','Vanilla cream cake with blackberries'],
[15,2,9000,'علبة ترافل','Truffle box','تشكيلة شوكولاتة بحشوات المكسرات والغاناش','Assorted chocolate truffles filled with nuts and ganache']
]
const $=s=>document.querySelector(s), modal=$('dialog')
const t=(ar,eng)=>en?eng:ar
const nameOf=d=>d[en?4:3],price=d=>d[2].toLocaleString('en-US')+t(' د.ع',' IQD')
const byId=id=>items.find(d=>d[0]===id)
const icon=s=>`<svg aria-hidden="true"><use href="#${s}"/></svg>`
const flavors=[[0,'#ffa6c5','#afe4f7'],[2,'#ffbe52','#ffdfed'],[1,'#d99a75','#bbefdd']]
let en=false,cat=0,saved=false,flavor=0,likes=new Set()
try{likes=new Set(JSON.parse(localStorage.getItem('sukkara.likes')||'[]'))}catch{}
function choose(index,animate=true){
 flavor=(index+flavors.length)%flavors.length
 const [id,scoop,background]=flavors[flavor],d=byId(id)
 $('.hero').style.backgroundColor=background
 $('#scoop').style.setProperty('--scoop',scoop)
 if(animate){
  $('#scoop').classList.remove('change')
  void $('#scoop').getBoundingClientRect()
  $('#scoop').classList.add('change')
 }
 $('h1').textContent=nameOf(d)
 $('#detail').textContent=price(d)+t('   ←','   →')
 $('#detail').onclick=()=>details(id)
 document.querySelectorAll('#flavors button').forEach((b,i)=>b.setAttribute('aria-pressed',flavor===i))
}
let start
$('.art').onpointerdown=e=>{start=e.clientX;$('.art').setPointerCapture(e.pointerId)}
$('.art').onpointerup=e=>{
 const dx=e.clientX-start
 choose(flavor+(Math.abs(dx)<25?1:Math.sign(dx)*(en?-1:1)))
}
function render(){
 document.documentElement.dir=t('rtl','ltr')
 document.documentElement.lang=t('ar','en')
 $('#lang').textContent=t('EN','عربي')
 $('#label').textContent=t('✦ اختار نكهتك ✦','✦ Pick your flavor ✦')
 $('#flavors').innerHTML=flavors.map(([id,c],i)=>`<button aria-label="${nameOf(byId(id))}" style="--c:${c}" onclick="choose(${i})"></button>`).join('')
 choose(flavor,false)
 $('#about').textContent=t('عن سكّرة','About us')
 renderMenu()
}
function renderMenu(){
 $('#saved').setAttribute('aria-pressed',saved)
 $('h2').textContent=saved?t('مفضلاتي','Favorites'):t('منيو سكّرة','Our menu')
 const labels=t(['الكل','آيس كريم','حلويات','مشروبات'],['All','Ice cream','Sweets','Drinks'])
 $('nav').innerHTML=labels.map((label,i)=>`<button aria-pressed="${!saved&&i===cat}" onclick="filterBy(${i})">${icon(['all','ice','cake','cup'][i])}${label}</button>`).join('')
 const visible=items.filter(d=>saved?likes.has(d[0]):cat===0||cat===d[1])
 $('#count').textContent=visible.length
 $('#grid').innerHTML=visible.map((d,i)=>`<article style="--card:${['#ffdaea','#ffedac','#c8f4e7','#dedbfe'][i%4]};--d:${Math.min(i,6)*45}ms">
 <button class="item" onclick="details(${d[0]})"><span class="pic"><img src="${d[0]}.jpg" alt=""></span><b>${nameOf(d)}</b><span class="bottom">${price(d)}<span class="arrow">${t('↖','↗')}</span></span></button>
 <button class="round like" aria-label="${t('مفضلة','Favorite')} ${nameOf(d)}" aria-pressed="${likes.has(d[0])}" onclick="like(${d[0]},this)">${icon('heart')}</button></article>`).join('')||`<p class="empty">${t('اضغط على القلب لحفظ النكهات اللي تحبها هنا.','Tap a heart to save your favorites here.')}</p>`
}
function filterBy(i){
 const pinned=$('nav').getBoundingClientRect().top<=1
 cat=i;saved=false;renderMenu()
 if(pinned)window.scrollTo(0,$('#grid').offsetTop-$('nav').offsetHeight)
}
function like(id,b){
 likes.has(id)?likes.delete(id):likes.add(id)
 try{localStorage.setItem('sukkara.likes',JSON.stringify([...likes]))}catch{}
 b.setAttribute('aria-pressed',likes.has(id))
 if(saved)renderMenu()
}
$('#lang').onclick=()=>{en=!en;render()}
$('#saved').onclick=()=>{saved=!saved;cat=0;renderMenu();$('main').scrollIntoView()}
function show(content){
 $('#panel').innerHTML=content
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function details(id){
 const d=byId(id)
 show(`<img class="cover" src="${id}.jpg" alt=""><div class="pad"><h2>${nameOf(d)}</h2><p>${d[en?6:5]}</p><div class="bottom"><strong>${price(d)}</strong><button class="primary" onclick="modal.close()">${t('رجوع للمنيو','Back to menu')}</button></div></div>`)
}
$('#brand').onclick=$('#about').onclick=()=>show(`<div class="pad intro"><h2>${t('سكّرة · بغداد','Sukkara · Baghdad')}</h2><p>${t('آيس كريم وحلويات ومشروبات باردة، كل يوم من ١١ صباحًا إلى منتصف الليل.','Ice cream, sweets and cool drinks, daily from 11 am to midnight.')}</p><p>${t('محل افتراضي لأغراض العرض','Fictional shop · Portfolio demo')}</p></div>`)
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const norm=s=>s.toLowerCase().replace(/[ً-ْ]/g,'').replace(/[أآإ]/g,'ا').replace(/ة/g,'ه').trim()
$('#find').onclick=()=>{
 show(`<div class="pad intro"><input type="search" placeholder="${t('ابحث عن نكهة أو مكوّن','Search flavors or ingredients')}"><div id="results"></div></div>`)
 const input=$('input')
 input.oninput=()=>$('#results').innerHTML=items.filter(d=>norm(d.slice(3).join(' ')).includes(norm(input.value))).map(d=>`<button class="result" onclick="details(${d[0]})"><img src="${d[0]}.jpg" alt="">${nameOf(d)}<strong>${price(d)}</strong></button>`).join('')||`<p>${t('ما لقينا نتيجة','No matches')}</p>`
 input.focus();input.oninput()
}
render()
