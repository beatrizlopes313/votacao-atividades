VOTACAO + NUVEM DE PALAVRAS

1. Substitui os ficheiros do repositório GitHub pelos ficheiros deste ZIP, mantendo as pastas.
2. Faz Commit. O Web Service Render executa npm install e npm start.
3. Ecrã projetado: https://votacao-atividades-new.onrender.com/
4. QR Code abre: https://votacao-atividades-new.onrender.com/votar
5. Ranking e reset: https://votacao-atividades-new.onrender.com/resultados

FUNCIONAMENTO
- Participante escolhe 3 opções, envia voto, escreve duas palavras e envia.
- Cada palavra aparece uma única vez na nuvem, com tamanho proporcional à frequência.
- Nuvem atualiza a cada 3 segundos.
- Reset por ADMIN_KEY limpa votos, entradas e palavras e cria nova ronda.
- O ecrã principal mostra APENAS QR Code e nuvem, sem cartões de voto.
- O QR já aponta para o domínio votacao-atividades-new.onrender.com.

ATENÇÃO
- O Render gratuito usa disco efémero. Reinícios/redeploys podem apagar os dados. Para o evento real, configura disco persistente ou armazenamento externo e DATA_DIR.
- Um browser com cookies bloqueados pode não manter identidade e impedir a conclusão do processo. Não é um sistema de autenticação forte.
- A nuvem não tem moderação de conteúdo: os participantes podem inserir palavras inadequadas. Recomenda-se acompanhamento durante o evento.

NOVO FLUXO
/ mostra QR Code e botão para painel.
/painel.html mostra ranking e nuvem atualizados a cada 3 segundos.
Botões Guardar imagem PNG e Exportar dados CSV disponíveis no painel.
/votar continua a votação por telemóvel.
/resultados continua a administração e reset.
