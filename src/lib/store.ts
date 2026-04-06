import { Collateral } from "./types";

const STORAGE_KEY = "collaterals";

export function getCollaterals(): Collateral[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function getCollateral(id: string): Collateral | undefined {
  return getCollaterals().find((c) => c.id === id);
}

export function saveCollateral(collateral: Collateral): void {
  const all = getCollaterals();
  const index = all.findIndex((c) => c.id === collateral.id);
  if (index >= 0) {
    all[index] = { ...collateral, updatedAt: new Date().toISOString() };
  } else {
    all.push(collateral);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function deleteCollateral(id: string): void {
  const all = getCollaterals().filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
