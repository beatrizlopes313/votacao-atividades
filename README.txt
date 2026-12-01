VOTACAO COM QR CODE - WEB SERVICE

1. Copia os ficheiros e pastas deste ZIP para a raiz do repositorio GitHub. Mantem a estrutura public/.
2. Faz Commit. O Web Service do Render devera atualizar automaticamente.
3. No computador/projetor abre https://votacao-atividades-new.onrender.com/ (mostra apenas as 6 opcoes e o QR).
4. Cada participante le o QR e abre https://votacao-atividades-new.onrender.com/votar no telemovel para selecionar 3 opcoes e enviar.
5. Ranking: https://votacao-atividades-new.onrender.com/resultados

ATENCAO: o QR aponta para o URL atual do teu Web Service. Se mudares de dominio, gera um novo QR.
O link /votar pode tecnicamente ser aberto num computador; o QR e o ecrã separam a experiencia, mas nao sao autenticacao nem bloqueio rigoroso por dispositivo.
O bloqueio de votos duplicados e basico, dependente de um identificador local do browser.
Os votos continuam num ficheiro do servidor, que pode perder dados apos reinicio/redeploy num Render sem disco persistente. Antes do evento real, configura armazenamento persistente.

CONTADORES EM DIRETO
- O ecrã principal mostra "Entraram pelo QR" e "Já votaram", atualizados de 3 em 3 segundos.
- "Entraram" significa browsers distintos que abriram /votar, identificados por cookie. Não confirma que tenham usado fisicamente a câmara para ler o QR.
- A mesma pessoa em outro browser/dispositivo ou após limpar cookies pode contar de novo.
- Os dados de entradas ficam em data/joins.json, com as mesmas limitações de persistência do ficheiro de votos.

NOVA RONDA / RESET
- Em /resultados, abre Administração e introduz ADMIN_KEY configurada como variável de ambiente no Render.
- Carrega em Reiniciar votação. Apaga votos e entradas e cria um novo ID de ronda.
- Telemóveis com a página aberta detetam a nova ronda em até 5 segundos; ao reabrir o QR, aparece o formulário vazio.
- O identificador local do telemóvel mantém-se para impedir votos duplicados na mesma ronda; o servidor esquece os votos anteriores no reset.
- Atenção: o armazenamento local do Render continua efémero sem disco persistente.
