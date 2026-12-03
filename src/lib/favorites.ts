import { useCallback, useEffect, useState } from "react";
const KEY = "nexus-favorites";
const EVT = "nexus-favorites-change";
export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    const read = () => { try { setFavs(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setFavs([]); } };
    read();
    window.addEventListener(EVT, read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener(EVT, read); window.removeEventListener("storage", read); };
  }, []);
  const toggle = useCallback((id: string) => {
    let cur: string[] = [];
    try { cur = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { /* ignore */ }
    const has = cur.includes(id);
    const next = has ? cur.filter((x) => x !== id) : [...cur, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVT));
    return !has;
  }, []);
  return { favs, toggle };
}
