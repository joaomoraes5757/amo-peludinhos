import Image from "next/image";
import FormInteresse from "./FormInteresse";

export const metadata = { title: "Quero adotar · Amo Peludinhos Itajaí" };

export default async function QueroAdotar({
  searchParams,
}: {
  searchParams: Promise<{ animal?: string }>;
}) {
  const { animal } = await searchParams;
  const codigo = /^AP-\d{4}$/i.test(animal ?? "") ? (animal as string).toUpperCase() : "";

  return (
    <div className="pontilhado">
      <div className="mx-auto w-[min(680px,100%-32px)] py-12 sm:py-16">
        <div className="flex items-center gap-4">
          <Image
            src="/ong/perfil.jpg"
            alt=""
            width={72}
            height={72}
            className="size-16 shrink-0 rounded-full shadow-lg sm:size-[4.5rem]"
          />
          <h1 className="text-4xl font-extrabold sm:text-5xl">Quero adotar</h1>
        </div>
        <p className="mb-8 mt-4 text-sutil">
          Deixe seus dados e a equipe entra em contato. Campos com{" "}
          <span className="font-bold text-rosa">*</span> são obrigatórios.
        </p>
        <FormInteresse codigoInicial={codigo} />
      </div>
    </div>
  );
}
