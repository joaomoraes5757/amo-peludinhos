import { supabasePublico } from "./supabase";

export type Especie = "Cão" | "Gato";
export type Porte = "Pequeno" | "Médio" | "Grande";

export type Animal = {
  codigo: string;
  nome: string;
  especie: Especie;
  sexo: "Macho" | "Fêmea";
  idade: string;
  porte: Porte;
  caracteristicas: string;
  saude: string;
  situacao: "Disponível" | "Em processo" | "Adotado";
  fotos: string[];
};

type Linha = Omit<Animal, "fotos"> & { fotos: { caminho: string; ordem: number }[] };

const COLUNAS =
  "codigo,nome,especie,sexo,idade,porte,caracteristicas,saude,situacao,fotos(caminho,ordem)";

function paraAnimal(l: Linha): Animal {
  return {
    ...l,
    fotos: [...(l.fotos ?? [])].sort((a, b) => a.ordem - b.ordem).map((f) => f.caminho),
  };
}

// RF08: o catálogo público mostra só os disponíveis (o banco também garante isso via RLS).
export async function listarDisponiveis(filtro?: {
  especie?: string;
  porte?: string;
}): Promise<Animal[]> {
  let q = supabasePublico()
    .from("animais")
    .select(COLUNAS)
    .eq("situacao", "Disponível")
    .order("codigo");
  if (filtro?.especie) q = q.eq("especie", filtro.especie);
  if (filtro?.porte) q = q.eq("porte", filtro.porte);
  const { data, error } = await q;
  if (error) throw new Error(`Não foi possível carregar os animais: ${error.message}`);
  return (data as unknown as Linha[]).map(paraAnimal);
}

export async function buscarDisponivel(codigo: string): Promise<Animal | null> {
  const { data, error } = await supabasePublico()
    .from("animais")
    .select(COLUNAS)
    .eq("codigo", codigo.trim().toUpperCase())
    .eq("situacao", "Disponível")
    .maybeSingle();
  if (error) throw new Error(`Não foi possível carregar o animal: ${error.message}`);
  return data ? paraAnimal(data as unknown as Linha) : null;
}
