# Plano de testes — Amo Peludinhos Itajaí

Sistema testado: https://amo-peludinhos.vercel.app (versão publicada), no Google Chrome. Execução em 03/12/2026.
Os testes são manuais e funcionais. Cada caso está ligado a requisitos da M2 e inclui entradas válidas e inválidas.
Este plano é o mesmo do relatório de testes e validação (Seção 6).

| ID | Requisitos | Objetivo | Pré-condições | Passos / dados de entrada | Resultado esperado | Resultado obtido | Situação |
|---|---|---|---|---|---|---|---|
| CT01 | RF08 | Exibir no catálogo somente animais “Disponível” | Animais cadastrados com situações diferentes | Abrir `/animais` e comparar com a lista da área da equipe | Somente os disponíveis aparecem | Apareceram só os animais “Disponível” (9 na data do teste, de AP-0001 a AP-0010); Fred, que está “Adotado”, não apareceu | Passou |
| CT02 | RF18 | Filtrar por espécie e porte | Catálogo carregado | Espécie = Gato; Porte = Pequeno | Listar só gatos pequenos disponíveis | Listados Luna e Pipoca | Passou |
| CT03 | RF11, RF12, RF13 | Enviar interesse válido (entrada válida) | Nenhuma | Preencher nome, telefone, e-mail e cidade; enviar | Mensagem de confirmação; solicitação “Pendente” na área da equipe | O interesse de “Teste Amigo” foi enviado e apareceu em Interessados como “Pendente” | Passou |
| CT04 | RF12, RNF07 | Enviar o formulário com campos obrigatórios vazios (entrada inválida) | Nenhuma | Clicar em “Enviar interesse” sem preencher | Bloquear o envio e mostrar uma mensagem por campo | Envio bloqueado, com mensagem de erro para nome, telefone, e-mail e cidade | Passou |
| CT05 | RF12, RNF07 | Enviar dados em formato inválido (entrada inválida) | Nenhuma | Telefone `1234`; e-mail `joana.email.com` | Bloquear o envio e indicar cada erro | Envio bloqueado, com mensagem de erro em cada campo | Passou |
| CT06 | RF19, RNF03, RNF04 | Impedir acesso sem login e com senha incorreta; impedir que visitantes leiam dados pessoais (entrada inválida) | Conta de teste criada; nenhuma sessão ativa | 1) abrir `/admin`; 2) entrar com senha errada; 3) com a chave pública, tentar ler a tabela de interessados | Só a tela de login; senha incorreta recusada; leitura dos interessados negada | 1) `/admin` foi para `/admin/login`; 2) “E-mail ou senha inválidos”; 3) leitura negada pelo banco (erro 42501) | Passou |
| CT07 | RF01–RF04 | Cadastrar animais, com foto e saúde, e verificar códigos únicos | Usuário logado | Cadastrar dois animais com dados completos; em um, adicionar foto e saúde | Códigos diferentes; foto e saúde na ficha | “duke” (AP-0010) e “Teste” (AP-0011), códigos diferentes; a foto aparece na ficha e no catálogo | Passou |
| CT08 | RF16, RF17, RF08, RN01, RN02 | Registrar a adoção a partir de uma solicitação | Solicitação do CT03 | Registrar a adoção do animal da solicitação | Adoção no histórico; animal “Adotado” e fora do catálogo | Adoção de “Teste” (AP-0011) registrada para “Teste Amigo”, presente no histórico; o animal saiu do catálogo | Passou |
| CT09 | RF21, RN02 | Excluir com confirmação e proteger o histórico | Um animal sem adoção e um adotado | 1) excluir e cancelar; 2) excluir e confirmar; 3) tentar excluir o adotado | Cancelar mantém; confirmar remove; adotado preservado | Cancelar manteve o animal; confirmar removeu o animal sem adoção; o adotado não foi excluído e o sistema explicou o motivo | Passou |
| CT10 | RNF02 | Tempo para exibir a lista pública (até 3 s) | Acesso pela internet | Carregar `/animais` e medir com a Performance API (5 medições) | Até 3000 ms | Página em 532 ms; respostas da lista entre 380 e 541 ms | Passou |
| CT11 | RF13, RF14, RNF05 | Verificar que os dados são compartilhados entre aparelhos | Conta de teste; dois aparelhos | Enviar o formulário pelo celular; abrir a área da equipe no computador | A solicitação enviada pelo celular aparece no computador | O formulário enviado pelo celular apareceu na área da equipe aberta no computador | Passou |

**Resumo:** 11 casos executados, 11 passaram. Entradas inválidas: CT04, CT05, CT06 e CT09.

## Defeitos encontrados nos testes

| # | Defeito | Causa | O que foi feito | Situação |
|---|---|---|---|---|
| D1 | O site não lia os animais (“permission denied”) | O banco novo não libera acesso às tabelas por padrão | Criado `supabase/permissoes.sql` | Corrigido |
| D2 | Criar voluntário mostrava “Não foi possível salvar a pessoa” | A chave de administrador do servidor não tinha permissão nas tabelas | Permissões em `supabase/permissoes-admin.sql` | Corrigido |
| D3 | Risco de ficar um login criado sem perfil | Criação em duas etapas | O sistema apaga o login se o perfil falhar | Corrigido |
| D4 | Animal que voltava de “Adotado” para “Disponível” não podia ser excluído | A adoção antiga continuava registrada | Ao excluir um animal que não está “Adotado”, a adoção antiga é apagada junto; o animal “Adotado” continua protegido | Corrigido |
| D5 | O botão “Registrar adoção” do interessado não fazia nada, sem avisar, quando o animal já estava “Adotado” | Falta de mensagem de erro | O sistema mostra um aviso explicando o motivo e remove sobras de adoções antigas antes de registrar | Corrigido |

## Observações
- Não há testes automatizados com ferramenta própria (Jest, Playwright). Fica como trabalho futuro.
- Compatibilidade (RNF06): testado só no Google Chrome. Backup e restauração (RNF10): não testados nesta versão.
