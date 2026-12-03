-- Interessados: "Concluido" vira "Adotou" ou "Nao adotou".
-- 1) libera os valores novos (mantem "Concluido" como legado para nao quebrar nada durante a troca)
alter table solicitacoes drop constraint if exists solicitacoes_situacao_check;
alter table solicitacoes add constraint solicitacoes_situacao_check
  check (situacao in ('Pendente', 'Adotou', 'Não adotou', 'Concluído'));

-- 2) converte os que ja estavam concluidos: se existe adocao ligada, "Adotou"; senao, "Nao adotou"
update solicitacoes s
set situacao = case
  when exists (select 1 from adocoes a where a.solicitacao_id = s.id) then 'Adotou'
  else 'Não adotou'
end
where s.situacao = 'Concluído';

-- Confere
select situacao, count(*) from solicitacoes group by situacao order by situacao;
