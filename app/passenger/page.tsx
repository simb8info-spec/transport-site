import { modules } from "@/config/modules";
import { notFound } from "next/navigation";

export default function PassengerPage() {
  if (!modules.passenger) return notFound();

  return (
    <section>
      <h1 className="text-3xl font-bold">Пасажирські перевезення</h1>
      <p className="mt-4 text-slate-600">Опис напрямку “Пасажирські перевезення”.</p>
    </section>
  );
}
