const drinks = [
 {name:"珍珠鮮奶茶",category:"奶茶",price:65,emoji:"🧋",desc:"香濃奶茶搭配 Q 彈珍珠，經典又療癒。",mood:["療癒","濃郁"],tags:["經典人氣","奶香茶韻"],pearl:true},
 {name:"芒果綠茶",category:"水果茶",price:65,emoji:"🥭",desc:"果香與清爽茶底交織，喝得到滿滿夏日活力。",mood:["清爽","驚喜"],tags:["果香清爽","酸甜風味"]},
 {name:"四季春青茶",category:"純茶",price:35,emoji:"🍵",desc:"清香回甘、簡單耐喝，適合想來點純粹茶香的日子。",mood:["清爽"],tags:["清香回甘","無奶茶感"]},
 {name:"紅茶拿鐵",category:"鮮奶茶",price:60,emoji:"🥛",desc:"紅茶香氣融合鮮奶的溫潤口感，濃郁又順口。",mood:["濃郁","療癒"],tags:["鮮奶茶","滑順口感"]},
 {name:"百香雙響炮",category:"水果茶",price:60,emoji:"🍋",desc:"百香果的酸甜搭配豐富配料，每一口都有驚喜。",mood:["清爽","驚喜"],tags:["酸甜果香","豐富口感"],pearl:true},
 {name:"黑糖珍珠鮮奶",category:"鮮奶茶",price:75,emoji:"🤎",desc:"黑糖香氣與鮮奶交織，甜香濃郁、幸福感滿滿。",mood:["療癒","濃郁"],tags:["黑糖香氣","奶香濃郁"],pearl:true},
 {name:"冬瓜檸檬",category:"特調",price:50,emoji:"🍋",desc:"冬瓜的清甜加上檸檬酸香，清新又解渴。",mood:["清爽"],tags:["清新酸甜","清爽解渴"]},
 {name:"抹茶拿鐵",category:"鮮奶茶",price:70,emoji:"🍵",desc:"抹茶的淡雅茶香與奶香融合，適合換個口味。",mood:["濃郁","驚喜"],tags:["抹茶香","奶香順口"]},
 {name:"蜂蜜檸檬",category:"水果茶",price:55,emoji:"🍯",desc:"蜂蜜的香甜與檸檬的清爽酸香，簡單又舒服。",mood:["清爽","療癒"],tags:["蜂蜜香","酸甜清新"]},
 {name:"仙草奶凍",category:"奶茶",price:60,emoji:"🍮",desc:"滑順仙草搭配奶香，口感豐富又有層次。",mood:["療癒","濃郁"],tags:["滑順口感","奶香"],pearl:false}
];
let mood="療癒", topping="都可以", currentPool=[], currentIndex=0;
document.querySelectorAll('[data-group="mood"] .choice').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-group="mood"] .choice').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');mood=btn.dataset.value;
}));
document.querySelectorAll('[data-group="topping"] .pill').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-group="topping"] .pill').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');topping=btn.dataset.value;
}));
function getPool(){
 const category=document.getElementById('category').value, budget=Number(document.getElementById('budget').value);
 let pool=drinks.filter(d=>d.price<=budget&&(category==="全部"||d.category===category));
 if(mood!=="驚喜") {const match=pool.filter(d=>d.mood.includes(mood));if(match.length)pool=match;}
 if(topping==="珍珠控"){const match=pool.filter(d=>d.pearl);if(match.length)pool=match;}
 if(topping==="不加料"){const match=pool.filter(d=>!d.pearl);if(match.length)pool=match;}
 if(!pool.length)pool=drinks.filter(d=>d.price<=budget);
 return pool;
}
function showDrink(){
 const d=currentPool[currentIndex%currentPool.length];
 document.getElementById('resultEmoji').textContent=d.emoji;
 document.getElementById('drinkName').textContent=d.name;
 document.getElementById('drinkDesc').textContent=d.desc;
 document.getElementById('drinkPrice').textContent=`NT$${d.price}`;
 document.getElementById('drinkTags').innerHTML=d.tags.map(t=>`<span class="tag">${t}</span>`).join('');
 document.getElementById('orderSummary').innerHTML=`<b>你的客製化設定</b><br>甜度：${document.getElementById('sugar').value}　｜　冰塊：${document.getElementById('ice').value}<br>配料偏好：${topping}<br>預算：NT$${document.getElementById('budget').value} 以下`;
 const section=document.getElementById('resultSection');section.classList.remove('hidden');section.scrollIntoView({behavior:'smooth',block:'start'});
}
document.getElementById('recommendBtn').addEventListener('click',()=>{currentPool=getPool();currentIndex=0;showDrink();});
document.getElementById('againBtn').addEventListener('click',()=>{if(currentPool.length>1)currentIndex=(currentIndex+1)%currentPool.length;else currentPool=getPool();showDrink();});


// 品牌情報站：分類篩選與即時搜尋
let activeBrandFilter = "all";
const brandCards = [...document.querySelectorAll(".brand-card")];
function filterBrands(){
 const keyword=(document.getElementById("brandSearch").value||"").trim().toLowerCase();
 let visible=0;
 brandCards.forEach(card=>{
  const matchesCategory=activeBrandFilter==="all"||card.dataset.category===activeBrandFilter;
  const matchesName=(card.dataset.name||"").toLowerCase().includes(keyword)||card.textContent.toLowerCase().includes(keyword);
  card.hidden=!(matchesCategory&&matchesName); if(!card.hidden)visible++;
 });
 let empty=document.getElementById("brandEmpty");
 if(!visible){if(!empty){empty=document.createElement("p");empty.id="brandEmpty";empty.className="brand-empty";empty.textContent="找不到符合條件的品牌，試試其他關鍵字吧！";document.getElementById("brandGrid").appendChild(empty);}}
 else if(empty)empty.remove();
}
document.querySelectorAll(".brand-filter").forEach(button=>button.addEventListener("click",()=>{
 document.querySelectorAll(".brand-filter").forEach(item=>item.classList.remove("active"));button.classList.add("active");activeBrandFilter=button.dataset.filter;filterBrands();
}));
document.getElementById("brandSearch").addEventListener("input",filterBrands);
