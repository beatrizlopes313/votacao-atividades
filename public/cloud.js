document.addEventListener('DOMContentLoaded',()=>{
const area=document.getElementById('cloud'),status=document.getElementById('cloudStatus');let signature='';
function place(words){area.replaceChildren();if(!words.length){const p=document.createElement('p');p.className='empty';p.textContent='As palavras vão aparecer aqui em direto.';area.append(p);return}
const rect=area.getBoundingClientRect(),W=Math.max(260,rect.width),H=Math.max(280,rect.height),used=[];
const max=Math.max(...words.map(w=>w.count));const sorted=[...words].sort((a,b)=>b.count-a.count);
for(const item of sorted.slice(0,110)){const size=Math.round(19+Math.sqrt(item.count/max)*49);const el=document.createElement('span');el.className='word';el.textContent=item.word;el.style.fontSize=size+'px';el.style.color=['#057f88','#07354a','#1d9a79','#446d9b','#815fa3'][used.length%5];area.append(el);
const width=el.offsetWidth,height=el.offsetHeight;let best=null;
for(let i=0;i<250;i++){const x=Math.random()*Math.max(1,W-width-12)+6,y=Math.random()*Math.max(1,H-height-12)+6;const overlap=used.some(r=>x<r.x+r.w+9&&x+width+9>r.x&&y<r.y+r.h+7&&y+height+7>r.y);if(!overlap){best={x,y,w:width,h:height};break}}
if(best){used.push(best);el.style.left=best.x+'px';el.style.top=best.y+'px'}else el.remove();}}
async function update(){try{const r=await fetch('/api/cloud',{cache:'no-store'});if(!r.ok)throw Error('Erro');const d=await r.json();const next=JSON.stringify([d.round,d.words]);if(next!==signature){signature=next;place(d.words)}status.textContent='Nuvem em direto · atualizada a cada 3 segundos'}catch(e){status.textContent='A tentar restabelecer ligação…'}}
update();setInterval(update,3000);window.addEventListener('resize',()=>{signature='';update()});
});
