document.addEventListener('DOMContentLoaded', () => {
  const choices = [
    ['🧩','The Press Challenge'], ['👥',"Atividade de equipa (KPI's)"],
    ['🎨','Visita Nova Pintura'], ['🏭','Visita Body'], ['💡','ID1'], ['🖨️','Centro de impressão 3D']
  ];
  const options = document.getElementById('options');
  const form = document.getElementById('voteForm');
  const count = document.getElementById('count');
  const submit = document.getElementById('submit');
  const thanks = document.getElementById('thanks');
  let selected = [];

  choices.forEach(([icon,name],i) => {
    const label = document.createElement('label');
    label.className = 'option';
    const input = document.createElement('input');
    input.type = 'checkbox'; input.value = String(i);
    const ico = document.createElement('span'); ico.className='icon'; ico.textContent=icon;
    const txt = document.createElement('span'); txt.textContent=name;
    label.append(input,ico,txt); options.appendChild(label);
    input.addEventListener('change', () => {
      if (input.checked) {
        if (selected.length >= 3) { input.checked = false; return; }
        selected.push(i);
      } else selected = selected.filter(x => x !== i);
      document.querySelectorAll('.option').forEach((el,j)=>el.classList.toggle('selected',selected.includes(j)));
      count.textContent = `${selected.length} de 3 opções selecionadas`;
      submit.disabled = selected.length !== 3;
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (selected.length !== 3) return;
    const testVotes = JSON.parse(localStorage.getItem('voteTestSubmissions') || '[]');
    testVotes.push({choices:[...selected], timestamp:new Date().toISOString()});
    localStorage.setItem('voteTestSubmissions', JSON.stringify(testVotes));
    form.classList.add('hidden');
    thanks.classList.remove('hidden');
  });

  document.getElementById('testAgain').addEventListener('click', () => location.reload());
});
