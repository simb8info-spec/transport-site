import Link from "next/link";
import { modules } from "@/config/modules";
import { notFound } from "next/navigation";

const services = [
  { title: "Міські та міжміські перевезення", desc: "Доставка по місту та між містами у погоджені строки." },
  { title: "Палетні вантажі", desc: "Палети, коробки, складські відправлення." },
  { title: "Негабарит / спецвантаж", desc: "За погодженням маршруту та умов перевезення." },
  { title: "Експрес-доставка", desc: "Терміновий виїзд — за доступністю транспорту." },
];

const fleet = [
  { title: "Бус 1–2 т", desc: "Маневрений транспорт для міста, швидке завантаження/розвантаження." },
  { title: "Вантажівка 3–5 т", desc: "Оптимально для середніх партій товару та переїздів." },
  { title: "Фура 10–20 т", desc: "Для великих обсягів та міжміських маршрутів." },
];

const steps = [
  { title: "Заявка", desc: "Заповніть форму: звідки/куди, вага, об’єм, дата." },
  { title: "Розрахунок", desc: "Уточнюємо деталі та підтверджуємо вартість і час подачі." },
  { title: "Перевезення", desc: "Подача транспорту, завантаження, доставка, документи." },
];

export default function CargoPage() {
  if (!modules.cargo) return notFound();

  return (
    <section className="space-y-10">
      <div className="rounded-2xl border p-6 md:p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Вантажні перевезення</h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Організуємо перевезення вантажів: по місту та міжміські маршрути. Підбір транспорту під вагу та об’єм.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/request?module=cargo"
              className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
            >
              Розрахувати вартість
            </Link>
            <Link href="/contacts" className="rounded-md border px-4 py-2 hover:bg-slate-50">
              Контакти
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border p-4">
            <div className="text-sm text-slate-600">Час подачі</div>
            <div className="mt-1 font-semibold">від 30–60 хв*</div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-sm text-slate-600">Географія</div>
            <div className="mt-1 font-semibold">Місто / Україна / ЄС*</div>
          </div>
          <div className="rounded-xl border p-4">
            <div className="text-sm text-slate-600">Підтримка</div>
            <div className="mt-1 font-semibold">Пн–Нд, 8:00–20:00*</div>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          * Умови залежать від міста, доступності транспорту та маршруту.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Послуги</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="rounded-xl border p-4">
              <div className="font-semibold">{s.title}</div>
              <div className="mt-2 text-sm text-slate-600">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold">Автопарк</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {fleet.map((f) => (
            <div key={f.title} className="rounded-xl border p-4">
              <div className="font-semibold">{f.title}</div>
              <div className="mt-2 text-sm text-slate-600">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border p-6">
        <h2 className="text-xl font-semibold">Як це працює</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {steps.map((st, idx) => (
            <div key={st.title} className="rounded-xl border p-4">
              <div className="text-xs text-slate-500">Крок {idx + 1}</div>
              <div className="mt-1 font-semibold">{st.title}</div>
              <div className="mt-2 text-sm text-slate-600">{st.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border p-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-lg font-semibold">Готові порахувати перевезення?</div>
          <div className="text-sm text-slate-600">
            Заповніть коротку форму — ми уточнимо деталі й відповімо.
          </div>
        </div>
        <Link href="/request?module=cargo" className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90">
          Залишити заявку
        </Link>
      </div>
    </section>
  );
}
