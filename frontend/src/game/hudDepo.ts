// TAKILMA (2026-12-10): inişte skor ve "Tam isabet!" yazısı tüm Game bileşenini yeniden çizmesin diye
// küçük abone deposu; yalnız ona bağlı küçük bileşenler güncellenir.
import { useSyncExternalStore } from "react";

export type Depo<T> = { get: () => T; set: (v: T) => void; sub: (f: () => void) => () => void };

export function depo<T>(ilk: T): Depo<T> {
  let v = ilk;
  const dinleyen = new Set<() => void>();
  return {
    get: () => v,
    set: (n: T) => {
      if (Object.is(n, v)) return;
      v = n;
      dinleyen.forEach((f) => f());
    },
    sub: (f: () => void) => {
      dinleyen.add(f);
      return () => { dinleyen.delete(f); };
    },
  };
}

export function useDepo<T>(d: Depo<T>): T {
  return useSyncExternalStore(d.sub, d.get, d.get);
}
