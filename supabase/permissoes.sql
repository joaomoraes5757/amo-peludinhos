-- Permissoes de acesso. As regras de linha (RLS) ja criadas continuam valendo:
-- o visitante so enxerga animais Disponiveis e nunca le solicitacoes.
grant usage on schema public to anon, authenticated;

-- Visitante (sem login): ler animais/fotos e ENVIAR interesse
grant select on animais, fotos to anon;
grant insert on solicitacoes to anon;

-- Equipe (com login)
grant select, insert, update, delete on animais, fotos, solicitacoes, adocoes, perfis to authenticated;
grant usage, select on sequence animal_codigo_seq to authenticated;

-- Permissoes da chave de administrador (service_role), usada so no servidor
-- para o Responsavel criar e remover acessos da equipe.
grant usage on schema public to service_role;
grant select, insert, update, delete on perfis, animais, fotos, solicitacoes, adocoes to service_role;
