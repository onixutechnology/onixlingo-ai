"use client";

import { useEffect } from "react";
import { useUIStore } from "@/store/uiStore";

export function EnergyRegenerator() {
  const regenerateEnergy = useUIStore((state) => state.regenerateEnergy);

  useEffect(() => {
    regenerateEnergy();

    const interval = setInterval(() => {
      regenerateEnergy();
    }, 15000);

    const handleWakeup = () => {
      if (typeof document === "undefined" || document.visibilityState === "visible") {
        regenerateEnergy();
      }
    };

    const handleStorageSync = (e: StorageEvent) => {
      if (e.key === "onixlingo-ui-prefs") {
        void Promise.resolve(useUIStore.persist.rehydrate()).then(() => {
          useUIStore.getState().regenerateEnergy();
        });
      }
    };

    window.addEventListener("focus", handleWakeup);
    window.addEventListener("storage", handleStorageSync);
    document.addEventListener("visibilitychange", handleWakeup);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleWakeup);
      window.removeEventListener("storage", handleStorageSync);
      document.removeEventListener("visibilitychange", handleWakeup);
    };
  }, [regenerateEnergy]);

  return null;
}

export default EnergyRegenerator;
