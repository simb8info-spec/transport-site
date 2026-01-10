import Link from "next/link";
import { modules, moduleLabels, moduleRoutes, type ModuleKey } from "../config/modules";

export default function Nav() {
  const activeModules = (Object.keys(modules) as ModuleKey[]).filter(
    (key) => modules[key]
  );

  return (
    <header className="border-b">
      <div className="mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <Link href="/" className="font-semibold text-lg">
          Transport Company
        </Link>

        <nav className="flex gap-4 text-sm">
          {activeModules.map((key) => (
            <Link
              key={key}
              href={moduleRoutes[key]}
              className="hover:underline"
            >
              {moduleLabels[key]}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
