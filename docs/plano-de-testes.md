# Plano de testes — Amo Peludinhos Itajaí

Sistema testado: https://amo-peludinhos.vercel.app (versão publicada). Data da execução: 03/12/2026.
Legenda de **Situação**: ✅ passou · ⏳ falta executar/anexar evidência · ❌ falhou.
Tipo: **A** = executado por script (resultado copiado da saída do comando) · **M** = executado manualmente no navegador/celular.

## Casos de teste

| ID | Requisito | Objetivo | Pré-condições | Passos / dados de entrada | Resultado esperado | Resultado obtido | Tipo | Situação |
|---|---|---|---|---|---|---|---|---|
| T01 | RF08 | Catálogo público mostra só animais Disponíveis | Banco com 8 animais: 6 Disponíveis, 1 Em processo (Nina), 1 Adotado (Fred) | Abrir `/animais` sem login | 6 cartões (AP-0001 a AP-0006); Nina e Fred não aparecem | 6 cartões AP-0001…AP-0006; “Nina” e “Fred” aparecem 0 vezes | A | ✅ |
| T02 | RF09 | Ficha mostra dados e código do animal | Animal AP-0001 Disponível | Abrir `/animais/AP-0001` | Página 200 com nome e código | 200; contém “Thor” e “AP-0001” | A | ✅ |
| T03 | RF08, RN02 (entrada inválida) | Animal que não está Disponível ou não existe não abre | AP-0007 (Em processo), AP-0008 (Adotado) | Abrir `/animais/AP-0007`, `/AP-0008`, `/AP-9999` | Página não encontrada (404) nas três | 404, 404, 404 | A | ✅ |
| T04 | RF18 | Filtrar por espécie e porte | Mesmos animais do T01 | `/animais?especie=Gato`; depois `?especie=Gato&porte=Grande` | Só gatos (3); combinação sem resultado mostra “Nenhum animal com esses filtros” | Gatos: AP-0003, AP-0004, AP-0006; Gato+Grande: 0 cartões e a mensagem aparece | A | ✅ |
| T05 | RF11–RF13 | Enviar interesse com dados válidos | Visitante sem login | Em “Quero adotar”, preencher nome, telefone com DDD, e-mail e cidade; enviar | Mensagem “Interesse enviado!”; aparece em **Interessados** como Pendente | — | M | ⏳ anexar print do formulário enviado e da lista no painel |
| T06 | RF12, RNF07 (entrada inválida) | Formulário rejeita campos vazios e e-mail inválido | Visitante sem login | (a) enviar tudo vazio; (b) e-mail `semarroba` | Erros claros em vermelho no formulário; o banco também recusa | Banco recusou os dois casos (erro 23514, violação de regra da tabela) | A + M | ✅ banco · ⏳ print dos erros na tela |
| T07 | RNF03 | Área da equipe só abre com login | Sem sessão | Abrir `/admin`, `/admin/animais`, `/admin/solicitacoes`, `/admin/adocoes`, `/admin/equipe`, `/admin/conta` | Redireciona para `/admin/login` | As 6 rotas devolveram 307 para `/admin/login` | A | ✅ |
| T08 | RNF04 | Visitante não lê dados pessoais | Chave pública (visitante) | Tentar ler as tabelas `solicitacoes`, `adocoes`, `perfis` | Acesso negado | Erro 42501 (permissão negada) nas três | A | ✅ |
| T09 | RF19 | Login válido e inválido | Usuário Responsável criado | (a) e-mail e senha corretos; (b) senha errada | (a) abre o painel; (b) “E-mail ou senha inválidos.” | (a) abriu o painel com o perfil “Responsável” (print); (b) — | M | ✅ (a) · ⏳ (b) |
| T10 | RF01, RF02 | Cadastrar animal com código automático | Logado | Animais → Novo animal; preencher e cadastrar | Animal criado com código `AP-000N` | Animal de teste cadastrado e apareceu no site | M | ✅ · ⏳ print |
| T11 | RF03 | Enviar foto do animal | Animal de teste cadastrado | Adicionar foto pela tela do animal | “Foto adicionada!” e foto no cartão do site | — (ainda não confirmado se a foto apareceu no cartão do site) | M | ⏳ |
| T12 | RF07, RF08 | Mudar situação tira o animal do catálogo | Animal de teste Disponível | Mudar para “Em processo” e salvar; abrir `/animais` | Animal some do catálogo | — | M | ⏳ |
| T13 | RF21 | Excluir animal só após confirmação | Animal de teste | Clicar em Excluir e cancelar; depois confirmar | Cancelar não apaga; confirmar apaga | — | M | ⏳ |
| T14 | RF14, RF15, RF23 | Ver, concluir e excluir interessado | Interesse do T05 enviado | Interessados → Marcar como concluído → Excluir | Muda para Concluído; excluir pede confirmação | — | M | ⏳ |
| T15 | RF16, RF17, RN01, RN02 | Registrar adoção | Animal e interessado de teste | Adoções → escolher animal e interessado → Registrar | Animal vira Adotado, sai do catálogo e entra no histórico | — | M | ⏳ |
| T16 | RF20 | Responsável cria voluntário pelo site | Logado como Responsável | Equipe → nome e e-mail → Criar acesso | “Acesso criado!” com e-mail e senha; pessoa aparece na lista | Voluntário criado pelo celular, apareceu a mensagem de sucesso | M | ✅ · ⏳ print |
| T17 | RF20 (acesso restrito) | Voluntário não vê a página Equipe | Voluntário de teste criado | Entrar como voluntário | Menu sem “Equipe”; abrir `/admin/equipe` volta ao início | — | M | ⏳ |
| T18 | RNF02 (desempenho) | Lista pública em até 3 s | Site publicado | Medir o tempo de resposta de `/animais` 5 vezes | ≤ 3 s | 0,29 · 0,33 · 0,31 · 0,31 · 0,31 s (máx. 0,33 s) | A | ✅ |
| T19 | RNF09 / troca de senha | Trocar a própria senha (com conferência da atual) | Voluntário logado | Minha conta → senha atual errada; depois certa e nova | Errada: “senha atual incorreta”; certa: troca e novo login funciona | Troca funcionou e o login com a nova senha deu certo (relato do João) | M | ✅ · ⏳ print |

**Resumo parcial:** 19 casos · 12 passaram (7 totalmente comprovados por script; 5 por relato do João, ainda sem print) · 7 por executar (⏳: T05, T11, T12, T13, T14, T15, T17). Nenhum caso falhou no estado final.
Requisitos não funcionais cobertos: RNF02 (T18), RNF03 (T07), RNF04 (T08), RNF07 (T06), RNF09 (T19).

## Defeitos encontrados durante os testes (e o que foi feito)

| # | Defeito | Causa | Correção | Situação |
|---|---|---|---|---|
| D1 | O site não conseguia ler os animais (“permission denied”) | O banco novo não libera acesso às tabelas por padrão | Criado `supabase/permissoes.sql` com as permissões do visitante e da equipe | Corrigido |
| D2 | Criar voluntário mostrava “Não foi possível salvar a pessoa” | A chave de administrador do servidor não tinha permissão nas tabelas | Acrescentadas as permissões em `supabase/permissoes-admin.sql`; testado de novo no celular | Corrigido |
| D3 | Criar o login e falhar ao salvar o perfil deixaria um acesso “pela metade” | Duas etapas separadas | O sistema apaga o login criado se o perfil falhar; confirmado que sobrou 1 usuário (o do Responsável) | Corrigido |

## Observações
- Testes automatizados com ferramenta própria (Jest, pytest etc.) **não** foram implementados; os casos “A” são scripts de linha de comando e estão descritos acima. Fica como trabalho futuro.
- RNF05 (dados persistem), RNF06 (Chrome e Edge), RNF01 (achar um animal em 30 s) e RNF10 (backup documentado) ainda não têm caso de teste neste plano.
- Quando o João enviar os prints, anexar cada um ao caso correspondente (T05, T09, T10…).
