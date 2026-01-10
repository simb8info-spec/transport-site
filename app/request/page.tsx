"use client";

import { useMemo, useState } from "react";
import { modules, moduleLabels, type ModuleKey } from "@/config/modules";

type FormState = {
  name: string;
  phone: string;
  message: string;
  from: string;
  to: string;
  date: string;
  passengers: string;
  cargoWeight: string;
};

export default function RequestPage() {
  const activeModules = useMemo(
    () => (Object.keys(modules) as ModuleKey[]).filter((k) => modules[k]),
    []
  );

  const [moduleKey, setModuleKey] = useState<ModuleKey>(activeModules[0] ?? "cargo");
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    message: "",
    from: "",
    to: "",
    date: "",
    passengers: "1",
    cargoWeight: "",
  });

  const showRoute = moduleKey !== "trade";
  const showDate = moduleKey !== "trade";
  const showPassengers = moduleKey === "taxi" || moduleKey === "passenger";
  const showCargo = moduleKey === "cargo";

  function set<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((p) => ({ ...p, [key]: val }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(
      "Заявка відправлена (демо).\\n" +
        JSON.stringify({ module: moduleKey, ...form }, null, 2)
    );
  }

  return (
    <section className="max-w-2xl">
      <h1 className="text-3xl font-bold">Заявка</h1>
      <p className="mt-2 text-slate-600">
        Обери напрямок і заповни форму. (Поки що демо — далі підключимо відправку на email/CRM.)
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-xl border p-5">
        <label className="block">
          <div className="text-sm font-medium">Напрямок</div>
          <select
            className="mt-1 w-full rounded-md border px-3 py-2"
            value={moduleKey}
            onChange={(e) => setModuleKey(e.target.value as ModuleKey)}
          >
            {activeModules.map((k) => (
              <option key={k} value={k}>
                {moduleLabels[k]}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <div className="text-sm font-medium">Імʼя</div>
            <input
              className="mt-1 w-full rounded-md border px-3 py-2"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              required
            />
          </label>

          <label className="block">
            <div className="text-sm font-medium">Телефон</div>
            <input
              className="mt-1 w-full rounded-md border px-3 py-2"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              required
            />
          </label>
        </div>

        {showRoute && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <div className="text-sm font-medium">Звідки</div>
              <input
                className="mt-1 w-full rounded-md border px-3 py-2"
                value={form.from}
                onChange={(e) => set("from", e.target.value)}
              />
            </label>

            <label className="block">
              <div className="text-sm font-medium">Куди</div>
              <input
                className="mt-1 w-full rounded-md border px-3 py-2"
                value={form.to}
                onChange={(e) => set("to", e.target.value)}
              />
            </label>
          </div>
        )}

        {showDate && (
          <label className="block">
            <div className="text-sm font-medium">Дата/час</div>
            <input
              type="datetime-local"
              className="mt-1 w-full rounded-md border px-3 py-2"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </label>
        )}

        {showPassengers && (
          <label className="block">
            <div className="text-sm font-medium">Кількість пасажирів</div>
            <input
              type="number"
              min={1}
              className="mt-1 w-full rounded-md border px-3 py-2"
              value={form.passengers}
              onChange={(e) => set("passengers", e.target.value)}
            />
          </label>
        )}

        {showCargo && (
          <label className="block">
            <div className="text-sm font-medium">Вага вантажу (кг)</div>
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-md border px-3 py-2"
              value={form.cargoWeight}
              onChange={(e) => set("cargoWeight", e.target.value)}
            />
          </label>
        )}

        <label className="block">
          <div className="text-sm font-medium">Коментар</div>
          <textarea
            className="mt-1 w-full rounded-md border px-3 py-2"
            rows={4}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90"
        >
          Відправити заявку
        </button>
      </form>
    </section>
  );
}
