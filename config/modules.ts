export type ModuleKey = "trade" | "cargo" | "taxi" | "passenger";

const envOn = (v: string | undefined) =>
  (v ?? "true").toLowerCase() === "true";

export const modules: Record<ModuleKey, boolean> = {
  trade: envOn(process.env.NEXT_PUBLIC_MODULE_TRADE),
  cargo: envOn(process.env.NEXT_PUBLIC_MODULE_CARGO),
  taxi: envOn(process.env.NEXT_PUBLIC_MODULE_TAXI),
  passenger: envOn(process.env.NEXT_PUBLIC_MODULE_PASSENGER),
};

export const moduleLabels: Record<ModuleKey, string> = {
  trade: "Торгівля",
  cargo: "Вантажні перевезення",
  taxi: "Таксі",
  passenger: "Пасажирські перевезення",
};

export const moduleRoutes: Record<ModuleKey, string> = {
  trade: "/trade",
  cargo: "/cargo",
  taxi: "/taxi",
  passenger: "/passenger",
};
