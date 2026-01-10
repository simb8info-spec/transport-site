"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { vehicles, type Vehicle } from "@/config/fleet";

function RedTruckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M6 18h30v22H6V18Z" fill="#E11D48"/>
      <path d="M36 26h12l8 8v6H36V26Z" fill="#E11D48"/>
      <path d="M10 40h44" stroke="#0F172A" strokeWidth="3" />
      <circle cx="18" cy="46" r="6" fill="#0F172A"/>
      <circle cx="48" cy="46" r="6" fill="#0F172A"/>
      <circle cx="18" cy="46" r="3" fill="#94A3B8"/>
      <circle cx="48" cy="46" r="3" fill="#94A3B8"/>
    </svg>
  );
}

function oilRemainingKm(v: Vehicle) {
  const used = v.odometerKm - v.lastOilChangeOdometerKm;
  return v.oilChangeIntervalKm - used;
}

function nextTechInspectionDate(v: Vehicle) {
  const last = new Date(v.lastTechInspectionDate + "T00:00:00");
  const next = new Date(last.getTime() + v.techInspectionIntervalDays * 24 * 60 * 60 * 1000);
  return next;
}

function daysUntil(d: Date) {
  const today = new Date();
  const a = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const b = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

type Severity = "ok" | "soon" | "overdue";

function sevByDays(daysLeft: number, soonThreshold: number): Severity {
  if (daysLeft < 0) return "overdue";
  if (daysLeft <= soonThreshold) return "soon";
  return "ok";
}

function sevByKm(kmLeft: number, soonThresholdKm: number): Severity {
  if (kmLeft < 0) return "overdue";
  if (kmLeft <= soonThresholdKm) return "soon";
  return "ok";
}

function Pill({ sev, text }: { sev: Severity; text: string }) {
  const cls =
    sev === "ok"
      ? "border text-slate-700"
      : sev === "soon"
        ? "border text-amber-700 bg-amber-50"
        : "border text-red-700 bg-red-50";

  return <span className={`rounded-full px-2 py-0.5 text-xs ${cls}`}>{text}</span>;
}

function insuranceWorst(v: Vehicle) {
  // якщо є хоч один поліс з закінченням — вирахуємо найгірший
  if (!v.insurancePolicies?.length) return { sev: "overdue" as Severity, text: "нема" };

  // беремо найближчу дату закінчення
  const sorted = [...v.insurancePolicies].sort((a, b) => a.validTo.localeCompare(b.validTo));
  const nearest = sorted[0];
  const days = daysUntil(new Date(nearest.validTo + "T00:00:00"));
  const sev = sevByDays(days, 30);
  const text =
    sev === "overdue" ? `простр. ${Math.abs(days)}д` : sev === "soon" ? `до ${days}д` : `до ${days}д`;
  return { sev, text };
}

export default function TrucksClient() {
  const [q, setQ] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const list = useMemo(() => {
    const normalized = q.trim().toLowerCase();
    const filtered = vehicles.filter((v) => {
      if (!normalized) return true;
      return v.plate.toLowerCase().includes(normalized) || v.name.toLowerCase().includes(normalized);
    });

    const sorted = filtered.sort((a, b) => a.plate.localeCompare(b.plate));
    return sortAsc ? sorted : sorted.reverse();
  }, [q, sortAsc]);

  return (
    <section className="space-y-6">
      {/* КНОПКА МОДУЛЯ */}
      <Link
        href="/trucks"
        className="inline-flex items-center gap-3 rounded-2xl border px-5 py-4"
        style={{ backgroundColor: "#D9FBE6" }}
      >
        <RedTruckIcon />
        <div className="leading-tight">
          <div className="text-lg font-semibold">Вантажівки</div>
          <div className="text-sm text-slate-700">Внутрішній облік транспорту</div>
        </div>
      </Link>

      {/* Пошук + сортування */}
      <div className="rounded-xl border p-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-xl">
          <div className="text-sm font-medium">Пошук</div>
          <input
            className="mt-2 w-full rounded-md border px-3 py-2"
            placeholder="Номер або модель (AA1234BB, Sprinter...)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <button
          type="button"
          onClick={() => setSortAsc((v) => !v)}
          className="rounded-md border px-3 py-2 hover:bg-slate-50 text-sm"
        >
          Сортування: {sortAsc ? "A→Z" : "Z→A"}
        </button>
      </div>

      {/* Таблиця */}
      <div className="rounded-xl border overflow-hidden">
        <div className="grid grid-cols-12 gap-2 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600">
          <div className="col-span-2">Номер</div>
          <div className="col-span-3">ТЗ</div>
          <div className="col-span-2">Пробіг</div>
          <div className="col-span-2">Мастило</div>
          <div className="col-span-2">Техогляд</div>
          <div className="col-span-1">Страх.</div>
        </div>

        {list.map((v) => {
          const oilLeft = oilRemainingKm(v);
          const oilSev = sevByKm(oilLeft, 1500);

          const nextTO = nextTechInspectionDate(v);
          const tiDays = daysUntil(nextTO);
          const tiSev = sevByDays(tiDays, 30);

          const ins = insuranceWorst(v);

          return (
            <Link
              key={v.plate}
              href={`/trucks/${encodeURIComponent(v.plate)}`}
              className="grid grid-cols-12 gap-2 px-4 py-3 border-t hover:bg-slate-50 text-sm"
            >
              <div className="col-span-2 font-semibold">{v.plate}</div>
              <div className="col-span-3 text-slate-700">{v.name}</div>
              <div className="col-span-2">{v.odometerKm.toLocaleString()} км</div>

              <div className="col-span-2 flex items-center gap-2">
                <Pill
                  sev={oilSev}
                  text={oilLeft < 0 ? `простр. ${Math.abs(oilLeft).toLocaleString()}км` : `${oilLeft.toLocaleString()}км`}
                />
                {!v.hasLicenseExtractInTruck ? <span title="Немає витягу з ліцензії">⚠️</span> : null}
              </div>

              <div className="col-span-2">
                <Pill
                  sev={tiSev}
                  text={tiDays < 0 ? `простр. ${Math.abs(tiDays)}д` : `до ${tiDays}д`}
                />
              </div>

              <div className="col-span-1">
                <Pill sev={ins.sev} text={ins.text} />
              </div>
            </Link>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        Пороги: масло “скоро” ≤ 1500 км; техогляд “скоро” ≤ 30 днів; страховка “скоро” ≤ 30 днів.
      </p>
    </section>
  );
}
