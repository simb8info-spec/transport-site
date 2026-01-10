export type ModuleKey = "trade" | "cargo" | "taxi" | "passenger";

export const modules: Record<ModuleKey, boolean> = {
  trade: true,      // Торгівля
  cargo: true,      // Вантажні перевезення
  taxi: true,       // Таксі
  passenger: true,  // Пасажирські перевезення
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
