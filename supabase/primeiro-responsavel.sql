-- Marca o primeiro usuario como Responsavel (dono do painel).
-- ANTES: crie o usuario em Supabase > Authentication > Users > Add user (marque "Auto Confirm User").
-- Troque o e-mail abaixo pelo e-mail desse usuario.
insert into perfis (id, nome, perfil)
select id, 'Nome do responsavel', 'Responsável'
from auth.users
where email = 'EMAIL_DO_RESPONSAVEL@exemplo.com'
on conflict (id) do update set perfil = 'Responsável';

-- Confere: deve aparecer 1 linha
select p.nome, p.perfil, u.email from perfis p join auth.users u on u.id = p.id;
