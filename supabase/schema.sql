-- Amo Peludinhos Itajaí — banco de dados (modelo conceitual da M2, seção 8)
-- Como usar: Supabase > SQL Editor > New query > colar tudo > Run.

-- ============ TABELAS ============

create sequence if not exists animal_codigo_seq start 1;

-- Usuários autorizados (RF19, RF20). O login em si fica no Supabase Auth.
create table if not exists perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  perfil text not null check (perfil in ('Responsável', 'Colaborador')),
  criado_em timestamptz not null default now()
);

-- RF01, RF02, RF04, RF07: código único gerado automaticamente (AP-0001...)
create table if not exists animais (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique
    default ('AP-' || lpad(nextval('animal_codigo_seq')::text, 4, '0')),
  nome text not null,
  especie text not null check (especie in ('Cão', 'Gato')),
  sexo text not null check (sexo in ('Macho', 'Fêmea')),
  idade text not null,
  porte text not null check (porte in ('Pequeno', 'Médio', 'Grande')),
  caracteristicas text not null default '',
  saude text not null default '',
  situacao text not null default 'Disponível'
    check (situacao in ('Disponível', 'Em processo', 'Adotado')),
  criado_em timestamptz not null default now()
);

-- RF03: um animal tem 0 ou mais fotos
create table if not exists fotos (
  id uuid primary key default gen_random_uuid(),
  animal_id uuid not null references animais(id) on delete cascade,
  caminho text not null,
  descricao text not null default '',
  ordem int not null default 0
);

-- RF11–RF15, RF22, RF23: interesse em adoção (código do animal é opcional)
create table if not exists solicitacoes (
  id uuid primary key default gen_random_uuid(),
  animal_id uuid references animais(id) on delete set null,
  nome text not null check (length(trim(nome)) > 1),
  telefone text not null check (length(trim(telefone)) >= 8),
  email text not null check (email like '%_@_%._%'),
  cidade text not null check (length(trim(cidade)) > 1),
  situacao text not null default 'Pendente' check (situacao in ('Pendente', 'Adotou', 'Não adotou', 'Concluído')), -- 'Concluído' é legado, não é mais usado
  criado_em timestamptz not null default now()
);

-- RF16, RF17, RN01, RN02: no máximo uma adoção por animal
create table if not exists adocoes (
  id uuid primary key default gen_random_uuid(),
  animal_id uuid not null unique references animais(id),
  solicitacao_id uuid references solicitacoes(id) on delete set null,
  concluida_em date not null default current_date,
  observacoes text not null default ''
);

-- ============ SEGURANÇA (RNF03, RNF04, RNF09) ============

create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfis where id = auth.uid());
$$;

create or replace function is_responsavel() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfis where id = auth.uid() and perfil = 'Responsável');
$$;

alter table perfis enable row level security;
alter table animais enable row level security;
alter table fotos enable row level security;
alter table solicitacoes enable row level security;
alter table adocoes enable row level security;

-- Público (sem login): só vê animais disponíveis e as fotos deles (RF08, RF09)
create policy "publico ve disponiveis" on animais
  for select to anon, authenticated using (situacao = 'Disponível' or is_staff());
create policy "publico ve fotos de disponiveis" on fotos
  for select to anon, authenticated using (
    is_staff() or exists (select 1 from animais a where a.id = animal_id and a.situacao = 'Disponível')
  );

-- Equipe autorizada: gerencia animais, fotos, solicitações e adoções
create policy "equipe gerencia animais" on animais
  for all to authenticated using (is_staff()) with check (is_staff());
create policy "equipe gerencia fotos" on fotos
  for all to authenticated using (is_staff()) with check (is_staff());
create policy "equipe gerencia solicitacoes" on solicitacoes
  for all to authenticated using (is_staff()) with check (is_staff());
create policy "equipe gerencia adocoes" on adocoes
  for all to authenticated using (is_staff()) with check (is_staff());

-- Visitante só ENVIA interesse (como Pendente). Nunca consegue ler (RNF04).
create policy "visitante envia interesse" on solicitacoes
  for insert to anon, authenticated with check (situacao = 'Pendente');

-- Perfis: cada um vê o seu; só o Responsável cadastra/edita (RF20)
create policy "ver proprio perfil" on perfis
  for select to authenticated using (id = auth.uid() or is_responsavel());
create policy "responsavel gerencia perfis" on perfis
  for all to authenticated using (is_responsavel()) with check (is_responsavel());

-- ============ FOTOS (armazenamento) ============
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do nothing;

create policy "fotos leitura publica" on storage.objects
  for select using (bucket_id = 'fotos');
create policy "equipe envia fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'fotos' and is_staff());
create policy "equipe troca fotos" on storage.objects
  for update to authenticated using (bucket_id = 'fotos' and is_staff());
create policy "equipe apaga fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'fotos' and is_staff());

-- ============ ANIMAIS FICTÍCIOS (só para demonstração) ============
insert into animais (nome, especie, sexo, idade, porte, caracteristicas, saude, situacao) values
 ('Thor','Cão','Macho','3 anos','Médio','Brincalhão e carinhoso, se dá bem com outros cães. Adora passeios longos e bola.','Vacinado e castrado.','Disponível'),
 ('Mel','Cão','Fêmea','1 ano','Pequeno','Doce e tranquila. Ideal para apartamento e para quem busca companhia.','Vacinada, vermifugada. Castração agendada.','Disponível'),
 ('Luna','Gato','Fêmea','2 anos','Pequeno','Curiosa, gosta de colo e convive bem com crianças.','Vacinada e castrada.','Disponível'),
 ('Pipoca','Gato','Macho','8 meses','Pequeno','Filhote cheio de energia, adora brincar com bolinhas.','Primeira vacina aplicada.','Disponível'),
 ('Bidu','Cão','Macho','5 anos','Grande','Calmo, companheiro e muito obediente. Ótimo com famílias.','Vacinado e castrado.','Disponível'),
 ('Tigre','Gato','Macho','1 ano','Médio','Rajado, independente e carinhoso no tempo dele.','Vacinado e castrado.','Disponível'),
 ('Nina','Cão','Fêmea','4 anos','Médio','Alegre e protetora. Já está em conversa com uma família.','Vacinada e castrada.','Em processo'),
 ('Fred','Gato','Macho','6 anos','Médio','Já encontrou um lar. Aparece só no histórico.','Vacinado e castrado.','Adotado');

insert into fotos (animal_id, caminho)
select a.id, f.caminho from animais a join (values
  ('Thor','/animais/cao1.jpg'), ('Mel','/animais/cao2.jpg'), ('Luna','/animais/gato1.jpg'),
  ('Pipoca','/animais/gato2.jpg'), ('Bidu','/animais/cao3.jpg'), ('Tigre','/animais/gato3.jpg'),
  ('Nina','/animais/cao4.jpg'), ('Fred','/animais/gato4.jpg')
) as f(nome, caminho) on f.nome = a.nome;
