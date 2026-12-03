-- Permissoes da chave de administrador (service_role), usada so no servidor
-- para o Responsavel criar e remover acessos da equipe.
grant usage on schema public to service_role;
grant select, insert, update, delete on perfis, animais, fotos, solicitacoes, adocoes to service_role;
