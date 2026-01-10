import { modules } from "@/config/modules";
import { notFound } from "next/navigation";

export default function TradePage() {
  if (!modules.trade) return notFound();

  return (
    <section>
      <h1 className="text-3xl font-bold">Торгівля</h1>
      <p className="mt-4 text-slate-600">Опис напрямку “Торгівля”.</p>
    </section>
  );
}
