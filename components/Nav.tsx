import Link from "next/link";
import { modules, moduleLabels, moduleRoutes, type ModuleKey } from "../config/modules";

export default function Nav() {
  const activeModules = (Object.keys(modules) as ModuleKey[]).filter(
    (key) => modules[key]
  );

  return (
    <header className="border-b">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          Transport Company
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-sm">
          {activeModules.map((key) => (
            <Link
              key={key}
              href={moduleRoutes[key]}
              className="rounded-md px-3 py-1 hover:bg-slate-100"
            >
              {moduleLabels[key]}
            </Link>
          ))}

          <span className="mx-1 h-5 w-px bg-slate-200" />

          <Link href="/request" className="rounded-md px-3 py-1 hover:bg-slate-100">
            Заявка
          </Link>

          <Link href="/contacts" className="rounded-md px-3 py-1 hover:bg-slate-100">
            Контакти
          </Link>
        </nav>
      </div>
    </header>
  );
}
