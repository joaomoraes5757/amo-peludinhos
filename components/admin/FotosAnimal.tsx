"use client";

import { createBrowserClient } from "@supabase/ssr";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { excluirFoto, registrarFoto } from "@/app/admin/actions";
import { urlFoto } from "@/lib/supabase";

type Foto = { id: string; caminho: string };

// Reduz a foto do celular (que pode ter vários MB) antes de enviar.
async function reduzir(arquivo: File): Promise<Blob> {
  const bmp = await createImageBitmap(arquivo);
  const escala = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * escala);
  c.height = Math.round(bmp.height * escala);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, falha) =>
    c.toBlob((b) => (b ? ok(b) : falha(new Error("imagem"))), "image/jpeg", 0.85),
  );
}

export default function FotosAnimal({ codigo, fotos }: { codigo: string; fotos: Foto[] }) {
  const router = useRouter();
  const entrada = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [, iniciar] = useTransition();

  async function enviar(lista: FileList | null) {
    if (!lista?.length) return;
    setEnviando(true);
    setMsg(null);
    try {
      const db = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      );
      for (const arquivo of Array.from(lista)) {
        if (!arquivo.type.startsWith("image/")) throw new Error("Escolha só imagens (JPG, PNG…).");
        const blob = await reduzir(arquivo);
        const caminho = `${codigo}/${crypto.randomUUID()}.jpg`;
        const { error } = await db.storage.from("fotos").upload(caminho, blob, { contentType: "image/jpeg" });
        if (error) throw new Error("Não foi possível enviar a foto. Tente de novo.");
        const r = await registrarFoto(codigo, caminho);
        if (!r.ok) throw new Error("A foto subiu, mas não foi registrada. Tente de novo.");
      }
      setMsg({ tipo: "ok", texto: "Foto adicionada!" });
      router.refresh();
    } catch (e) {
      setMsg({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao enviar a foto." });
    } finally {
      setEnviando(false);
      if (entrada.current) entrada.current.value = "";
    }
  }

  return (
    <div className="rounded-3xl border border-borda bg-white shadow-[0_1px_2px_rgba(38,25,31,.04),0_12px_32px_rgba(201,81,138,.07)] p-5 sm:p-7">
      <h2 className="text-2xl font-bold">Fotos</h2>
      <p className="mt-1 text-sm text-sutil">A primeira foto é a que aparece no catálogo.</p>

      {fotos.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {fotos.map((f, i) => (
            <li key={f.id} className="group relative overflow-hidden rounded-2xl bg-rosa-suave">
              <div className="relative aspect-square">
                <Image src={urlFoto(f.caminho)} alt={`Foto ${i + 1}`} fill sizes="200px" className="object-cover" />
              </div>
              {i === 0 && (
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[0.65rem] font-extrabold text-rosa-escuro">
                  Principal
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Remover esta foto?")) iniciar(async () => { await excluirFoto(f.id); router.refresh(); });
                }}
                className="absolute bottom-2 right-2 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-red-700 shadow hover:bg-red-50"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}

      <input
        ref={entrada}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => enviar(e.target.files)}
      />
      <button
        type="button"
        disabled={enviando}
        onClick={() => entrada.current?.click()}
        className="mt-5 rounded-full border-2 border-rosa/40 px-6 py-3 font-bold text-rosa-escuro hover:bg-rosa-suave disabled:opacity-60"
      >
        {enviando ? "Enviando…" : "+ Adicionar fotos"}
      </button>
      {msg && (
        <p role={msg.tipo === "erro" ? "alert" : "status"} className={`mt-3 text-sm font-bold ${msg.tipo === "erro" ? "text-red-700" : "text-green-700"}`}>
          {msg.texto}
        </p>
      )}
    </div>
  );
}
