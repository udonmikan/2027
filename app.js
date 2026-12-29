"use strict";
(() => {
const cards=[...document.querySelectorAll('.card[data-id]')];
const groups=[...document.querySelectorAll('.group')];
const chips=[...document.querySelectorAll('.chip')];
const search=document.getElementById('search'),clear=document.getElementById('clear-search'),count=document.getElementById('count'),empty=document.getElementById('empty');
let filter='all';
const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('ja').replace(/\s+/g,'');
function applyFilter(){
  const words=search.value.normalize('NFKC').toLocaleLowerCase('ja').trim().split(/\s+/).filter(Boolean);
  let shown=0;
  cards.forEach(c=>{
    const fits=filter==='all'||(filter==='feature'&&c.dataset.wave!=='0')||(filter==='other'&&c.dataset.wave==='0'&&c.dataset.kind==='sticker')||c.dataset.kind===filter;
    const hay=normalize(c.dataset.search+' '+c.innerText);
    c.hidden=!(fits&&words.every(w=>hay.includes(normalize(w))));
    if(!c.hidden)shown++;
  });
  for(const g of groups){const n=g.querySelectorAll('.card:not([hidden])').length;g.hidden=n===0;g.querySelector('.group-count').textContent=n+'作品';}
  document.querySelectorAll('.jump a').forEach(a=>{let g=document.querySelector(a.getAttribute('href'));a.hidden=!g||g.hidden;});
  count.textContent=shown+' / '+cards.length+'作品を表示';empty.hidden=shown>0;
  clear.hidden=search.value.length===0;
}
chips.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;chips.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));applyFilter()}));
search.addEventListener('input',applyFilter);clear.addEventListener('click',()=>{search.value='';applyFilter();search.focus()});document.getElementById('reset-filter').addEventListener('click',()=>{search.value='';filter='all';chips.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter==='all')));applyFilter()});
const select=document.getElementById('gacha-kind'),draw=document.getElementById('draw'),machine=document.querySelector('.machine'),result=document.getElementById('gacha-result'),placeholder=document.getElementById('gacha-placeholder');
const fortunes=['笑顔を届ける一枚','今年も福が来ますように','いつものトークに彩りを','あなたの今日のおすすめ','ちょっと楽しい気分転換'];
let last=null, rolling=false;
function pool(){return cards.filter(c=>select.value==='all'||(select.value==='feature'&&c.dataset.wave!=='0')||c.dataset.kind===select.value);}
function reveal(c){const img=c.querySelector('img'),link=c.querySelector('.card-link');document.getElementById('result-img').src=(c.dataset.sample||img.getAttribute('src'));document.getElementById('result-img').alt=c.querySelector('h4').textContent+' の作品イメージ';document.getElementById('result-title').textContent=c.querySelector('h4').textContent;document.getElementById('result-type').textContent=c.querySelector('.type').textContent;document.getElementById('result-fortune').textContent=fortunes[Math.floor(Math.random()*fortunes.length)];document.getElementById('result-link').href=link.href;placeholder.hidden=true;result.hidden=false;draw.textContent='もう一度ガチャを回す';draw.disabled=false;draw.removeAttribute('aria-busy');select.disabled=false;machine.classList.remove('rolling');rolling=false;last=c.dataset.id;}
draw.addEventListener('click',()=>{
 if(rolling)return;
 let p=pool();if(p.length>1)p=p.filter(c=>c.dataset.id!==last);
 if(!p.length)return;
 rolling=true;draw.disabled=true;draw.setAttribute('aria-busy','true');select.disabled=true;draw.textContent='ころころ…';machine.classList.add('rolling');
 const c=p[Math.floor(Math.random()*p.length)];window.setTimeout(()=>reveal(c),matchMedia('(prefers-reduced-motion: reduce)').matches?0:600);
});
applyFilter();
})();
