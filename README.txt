VOTACAO ATIVIDADES - WEB SERVICE

1. Copia TODOS os ficheiros e pastas deste ZIP para a raiz do repositorio GitHub.
2. No Render, esta versao deve ser um WEB SERVICE, nao um Static Site.
3. Build Command: npm install
4. Start Command: npm start
5. Adiciona uma Environment Variable no Render:
   ADMIN_KEY = escolhe uma palavra-passe forte para reiniciar a votacao.
6. O Render fornece PORT automaticamente; nao cries PORT manualmente.

IMPORTANTE - PERSISTENCIA
Por defeito os votos ficam em data/votes.json no filesystem do Web Service. Em plataformas com filesystem efemero, um redeploy/restart pode apagar os votos. Para um evento real, usa um Persistent Disk do Render e define DATA_DIR para o mount path desse disco, ou usa uma base de dados externa.

PAGINAS
/ = votacao
/resultados ou /resultados.html = ranking

RESULTADOS
A pagina atualiza automaticamente a cada 10 segundos e tem botao Atualizar resultados.

CONTROLO DE DUPLICADOS
O servidor cria um hash do identificador local do dispositivo e impede uma segunda submissao desse identificador. Isto e um controlo pratico para evento informal, nao autenticacao forte: janela privada, limpeza de dados ou outro dispositivo podem contornar o bloqueio.
