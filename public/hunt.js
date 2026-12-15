import { readSetting } from "./storage.js";

const PAGES = 6;

export async function huntKeys(onStep) {
  const token = readSetting("localStorage", "github-token");
  for (let page = 1; page <= PAGES; page += 1) {
    onStep({ state: "search", page });
    const response = await fetch("/api/hunt?page=" + page, {
      headers: token ? { "x-github-token": token } : {},
      cache: "no-store"
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.error || "La recherche a échoué (" + response.status + ").");
    onStep({ state: "test", page, tested: data.tested || 0, files: data.files || 0 });
    if (data.found) return data;
  }
  return null;
}
