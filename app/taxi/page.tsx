import { modules } from "@/config/modules";
import { notFound } from "next/navigation";

export default function TaxiPage() {
  if (!modules.taxi) return notFound();

  return (
    <section>
      <h1 className="text-3xl font-bold">Таксі</h1>
      <p className="mt-4 text-slate-600">Опис напрямку “Таксі”.</p>
    </section>
  );
}
