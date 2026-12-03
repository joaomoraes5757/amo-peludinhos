# Plano de testes — Amo Peludinhos Itajaí

Sistema testado: https://amo-peludinhos.vercel.app (versão publicada). Execução em 03/12/2026.
Situação: ✅ passou · 🟡 passou em parte (falta a outra metade ou o print) · ⏳ falta executar.
Os testes verificam fluxos completos; cada um cobre vários requisitos.

| ID | Requisitos | Objetivo | Pré-condições | Passos / dados de entrada | Resultado esperado | Resultado obtido | Situação |
|---|---|---|---|---|---|---|---|
| T01 | RF08, RF09, RF18 | Catálogo público, filtros e ficha | Banco com 6 animais Disponíveis, 1 Em processo, 1 Adotado | Abrir `/animais`; filtrar `?especie=Gato`; filtrar Gato + Grande; abrir `/animais/AP-0001` | Só os 6 disponíveis; Gato mostra 3; Gato+Grande mostra “Nenhum animal com esses filtros”; ficha mostra nome e código | 6 cartões (AP-0001 a AP-0006), sem Nina nem Fred; gatos AP-0003, 0004, 0006; Gato+Grande: 0 cartões e a mensagem; ficha 200 com “Thor” e “AP-0001” | ✅ |
| T02 | RF08, RN02 (entrada inválida) | Animal não disponível ou inexistente não abre | AP-0007 (Em processo), AP-0008 (Adotado) | Abrir `/animais/AP-0007`, `/AP-0008` e `/AP-9999` | Página não encontrada nas três | 404, 404 e 404 | ✅ |
| T03 | RF11, RF12, RF13, RF14 | Visitante envia interesse e a equipe o vê | Visitante sem login; equipe logada | Em “Quero adotar”: nome, telefone com DDD, e-mail e cidade válidos; enviar; depois abrir **Interessados** no painel | “Interesse enviado!”; o pedido aparece no painel como Pendente | — | ⏳ |
| T04 | RF12, RNF07 (entrada inválida) | Formulário recusa dados inválidos | Visitante sem login | (a) enviar tudo vazio; (b) e-mail `semarroba` | Erros claros em vermelho; nada é gravado | O banco recusou os dois casos (erro 23514, violação de regra da tabela). Falta o print dos erros na tela | 🟡 |
| T05 | RNF03 (segurança de acesso) | Área da equipe só abre com login | Sem sessão | Abrir `/admin`, `/admin/animais`, `/admin/solicitacoes`, `/admin/adocoes`, `/admin/equipe`, `/admin/conta` | Todas redirecionam para `/admin/login` | As 6 rotas devolveram 307 para `/admin/login` | ✅ |
| T06 | RNF04 (LGPD) | Visitante não lê dados pessoais | Chave pública, sem login | Tentar ler as tabelas `solicitacoes`, `adocoes` e `perfis` | Acesso negado | Erro 42501 (permissão negada) nas três | ✅ |
| T07 | RF19 | Login válido e inválido | Usuário Responsável criado | (a) e-mail e senha corretos; (b) senha errada | (a) abre o painel; (b) “E-mail ou senha inválidos.” | (a) abriu o painel como “Responsável” (print). (b) ainda não executado | 🟡 |
| T08 | RF01–RF07, RF21 | Ciclo de um animal no painel | Logado; animal de teste | Cadastrar (código automático) → adicionar foto → mudar para “Em processo” e conferir o catálogo → excluir (cancelar e depois confirmar) | Código `AP-000N`; foto no cartão; animal some do catálogo; excluir só após confirmação | Cadastro feito e o animal apareceu no site. Foto, mudança de situação e exclusão ainda não conferidas | 🟡 |
| T09 | RF14–RF17, RF23, RN01, RN02 | Do interessado à adoção | Interesse do T03 e animal de teste | Interessados → Marcar como concluído; Adoções → registrar adoção; conferir catálogo e histórico | Animal vira Adotado, sai do catálogo e entra no histórico | — | ⏳ |
| T10 | RF20 | Responsável cria voluntário; voluntário não gerencia a equipe | Logado como Responsável | Equipe → nome e e-mail → Criar acesso; entrar com o voluntário | “Acesso criado!” com e-mail e senha; voluntário sem o menu “Equipe” | Voluntário criado pelo celular, com mensagem de sucesso. Falta conferir o menu do voluntário | 🟡 |
| T11 | RNF09 (segurança de senha) | Trocar a própria senha, conferindo a atual | Voluntário logado | Minha conta → senha atual errada; depois certa e nova senha; sair e entrar | Errada: “senha atual incorreta”; certa: troca e o novo login funciona | A troca funcionou e o login com a senha nova deu certo (relato do João). Falta o print | 🟡 |
| T12 | RNF02 (desempenho) | Lista pública em até 3 segundos | Site publicado | Medir o tempo de resposta de `/animais` 5 vezes | Até 3 s | 0,29 · 0,33 · 0,31 · 0,31 · 0,31 s (máximo 0,33 s) | ✅ |

**Resumo:** 12 casos · 5 comprovados por script (T01, T02, T05, T06, T12) · 5 passaram em parte (T04, T07, T08, T10, T11) · 2 por executar (T03, T09). Nenhum falhou no estado final.
Entradas inválidas: T02, T04, T07(b). Requisitos não funcionais: RNF02, RNF03, RNF04, RNF07, RNF09.

## Defeitos encontrados nos testes

| # | Defeito | Causa | O que foi feito | Situação |
|---|---|---|---|---|
| D1 | O site não lia os animais (“permission denied”) | O banco novo não libera acesso às tabelas por padrão | Criado `supabase/permissoes.sql` | Corrigido |
| D2 | Criar voluntário mostrava “Não foi possível salvar a pessoa” | A chave de administrador do servidor não tinha permissão nas tabelas | Permissões em `supabase/permissoes-admin.sql`; refeito no celular | Corrigido |
| D3 | Risco de ficar um login criado sem perfil | Criação em duas etapas | O sistema apaga o login se o perfil falhar; ficou só 1 usuário no banco | Corrigido |

## Observações
- Os casos comprovados por script são comandos de linha; não há testes automatizados com ferramenta própria (Jest, pytest). Fica como trabalho futuro.
- Ainda sem caso de teste: RNF01 (achar um animal em 30 s), RNF05, RNF06 (Chrome e Edge) e RNF10 (backup).
- Para completar: executar T03, T08, T09, T10 e T11 inteiros e anexar os prints, e rodar T04 e T07 pela tela.
