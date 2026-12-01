VOTACAO DE ATIVIDADES - VERSAO COM RESULTADOS CENTRALIZADOS

O QUE ESTA INCLUIDO
- index.html: pagina de votacao para os participantes
- resultados.html: ranking final acumulado
- Supabase: base de dados central para votos de todos os telemoveis
- bloqueio basico de segunda submissao no mesmo browser (localStorage)
- cada voto exige exatamente 3 opcoes

PASSO 1 - CRIAR O SUPABASE
1. Vai a https://supabase.com e cria uma conta/projeto.
2. No projeto abre SQL Editor.
3. Cola TODO o conteudo de supabase_setup.sql e executa.

PASSO 2 - OBTER AS CREDENCIAIS PUBLICAS
No dashboard do Supabase copia:
- Project URL
- Publishable Key (ou anon public key, dependendo do ecrã)

IMPORTANTE: NUNCA uses a service_role key dentro destes ficheiros.

PASSO 3 - EDITAR config.js
Substitui:
COLOCA_AQUI_O_PROJECT_URL
COLOCA_AQUI_A_PUBLISHABLE_KEY
pelos valores do teu projeto.

PASSO 4 - GITHUB E RENDER
1. Substitui os ficheiros do teu repositorio pelos ficheiros deste ZIP.
2. Commit changes.
3. O Render deve voltar a publicar automaticamente.

PAGINAS
Votacao:
https://votacao-atividades.onrender.com/

Resultados:
https://votacao-atividades.onrender.com/resultados.html

QR CODE
O QR Code dos participantes deve apontar APENAS para:
https://votacao-atividades.onrender.com/

NOTA DE SEGURANCA
Esta versao foi feita para um evento informal. O bloqueio de voto duplicado e por browser/dispositivo e pode ser contornado com janela privada, limpeza de dados ou outro dispositivo. Para uma votacao de elevado controlo seria necessaria autenticacao ou tokens unicos.

NOTA SOBRE RESULTADOS
A politica de leitura permite que resultados.html consulte os votos. Como o URL e conhecivel, isto nao e uma pagina privada/autenticada. Para esconder resultados ate ao fim, acrescenta autenticacao/admin backend numa versao posterior.
