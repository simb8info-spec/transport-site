import { modules } from "@/config/modules";
import { notFound } from "next/navigation";

export default function CargoPage() {
  if (!modules.cargo) return notFound();

  return (
    <section>
      <h1 className="text-3xl font-bold">Вантажні перевезення</h1>
      <p className="mt-4 text-slate-600">Опис напрямку “Вантажні перевезення”.</p>
    </section>
  );
}
