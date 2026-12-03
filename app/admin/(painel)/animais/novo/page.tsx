import Link from "next/link";
import FormAnimal from "@/components/admin/FormAnimal";
import { Titulo } from "@/components/admin/ui";

export default function NovoAnimal() {
  return (
    <>
      <Link href="/admin/animais" className="text-sm font-bold text-rosa-escuro hover:underline">← Voltar</Link>
      <div className="mt-4">
        <Titulo sub="O código (AP-0001…) é criado sozinho. As fotos você adiciona na próxima tela.">Novo animal</Titulo>
      </div>
      <div className="max-w-2xl">
        <FormAnimal inicial={{}} />
      </div>
    </>
  );
}
