document.addEventListener('DOMContentLoaded',function(){
  async function update(){try{const r=await fetch('/api/participation',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();document.getElementById('enteredCount').textContent=d.entered;document.getElementById('votedCount').textContent=d.voted;document.getElementById('liveStatus').textContent='Em direto · atualização a cada 3 segundos';}catch(e){document.getElementById('liveStatus').textContent='Ligação temporariamente indisponível. A tentar novamente…';}}
  update();setInterval(update,3000);
});
