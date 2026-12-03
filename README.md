# Amo Peludinhos Itajaí — Sistema de Gerenciamento de Animais e Adoções

Site com área pública e área administrativa para a protetora independente **Amo Peludinhos Itajaí** (Itajaí–SC).
Projeto de extensão da disciplina de Engenharia de Software (Univali).

**Problema:** as informações dos animais ficavam espalhadas entre Instagram, plataforma de adoção e WhatsApp, sem controle de quem já foi adotado.
**Solução:** um único lugar com os animais disponíveis (atualizado pela equipe) e um formulário de interesse que chega direto para a equipe.

## O que o sistema faz

**Área pública (sem login)**
- Catálogo só com animais **Disponíveis**, com filtro por espécie e porte
- Ficha do animal: fotos, dados, saúde, código e botão de WhatsApp
- Formulário “Quero adotar” com validação (nome, telefone, e-mail, cidade; código do animal opcional)

**Área da equipe (`/admin`, exige login)**
- Cadastro, edição e exclusão (com confirmação) de animais; código automático (`AP-0001`…)
- Envio e remoção de fotos
- Situação do animal: Disponível · Em processo · Adotado
- Lista de interessados: Pendente/Concluído, editar, excluir
- Registro de adoção (o animal passa a “Adotado” e sai do catálogo) e histórico
- Equipe (somente o perfil Responsável)

## Tecnologias

| Parte | Tecnologia | Por quê |
|---|---|---|
| Interface e lógica | Next.js 16 (App Router), React 19, TypeScript | páginas rápidas, rotas protegidas e ações no servidor num só projeto |
| Estilo | Tailwind CSS 4 | consistência visual e celular primeiro |
| Banco de dados | Supabase (PostgreSQL) | banco relacional gerenciado, com regras de segurança por linha (RLS) |
| Login | Supabase Auth (e-mail e senha, senha com hash) | RNF03 e RNF09 |
| Fotos | Supabase Storage | armazenamento de imagens |
| Hospedagem | Vercel | publicação simples do Next.js |

## Como instalar e executar

Pré-requisitos: Node.js 20+ e uma conta gratuita no [Supabase](https://supabase.com).

1. Instalar as dependências
   ```bash
   npm install
   ```
2. No Supabase, criar um projeto e, em **SQL Editor**, rodar nesta ordem os arquivos:
   1. `supabase/schema.sql` (tabelas, regras de segurança, pasta de fotos e animais fictícios de exemplo)
   2. `supabase/permissoes.sql` (permissões de acesso)
3. Criar o primeiro usuário em **Authentication → Users → Add user** (marcar *Auto Confirm User*) e, no SQL Editor, rodar `supabase/primeiro-responsavel.sql` com o e-mail dele.
4. Criar o arquivo `.env.local` na raiz:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-publica-anon
   ```
   (Project Settings → API Keys. Use só a chave **pública**; nunca a `service_role`.)
5. Rodar
   ```bash
   npm run dev      # desenvolvimento em http://localhost:3000
   # ou
   npm run build && npm start
   ```
6. Área da equipe: `http://localhost:3000/admin` (login criado no passo 3).

### Usuário de teste
Informado à professora na entrega (e-mail e senha não ficam no repositório).

## Configurações úteis
- `lib/config.ts`: número de WhatsApp (somente dígitos, com 55 + DDD) e link do Instagram.
- Os animais e fotos do exemplo são **fictícios**, só para demonstração.

## Estrutura

```
app/(site)/        páginas públicas (início, animais, ficha, quero adotar)
app/admin/         login e painel da equipe
components/        componentes visuais (admin/ para o painel)
lib/               acesso ao Supabase e configurações
supabase/          scripts SQL do banco
proxy.ts           bloqueia /admin para quem não está logado
```

## Segurança (resumo)
- `/admin` só abre com login; sem login, redireciona para a tela de entrada.
- O banco usa RLS: o visitante só **lê** animais Disponíveis (e suas fotos) e só **envia** interesse; nunca lê as solicitações (dados pessoais).
- Senhas guardadas com hash pelo Supabase Auth.

## Créditos das imagens
Fotos de exemplo de bancos de imagens gratuitos (Pexels, placedog.net, cataas.com). A logo é da própria Amo Peludinhos Itajaí (Instagram `@amopeludinhos_itajai`).
