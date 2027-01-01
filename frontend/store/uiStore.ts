import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type AppMode = 'student' | 'professional';
type AppLanguage = 'en' | 'fr' | 'zh'; // 🌍 Tus 3 idiomas actuales
type UserTier = 'free' | 'pro' | 'executive';

interface UIState {
  // Lógica del Modo de la App
  mode: AppMode;
  toggleMode: () => void;
  setMode: (mode: AppMode) => void;
  
  // 🔥 Lógica del Idioma Activo
  activeLanguage: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;

  // 🔥 NUEVO: Tier de suscripción del usuario
  userTier: UserTier;
  setUserTier: (tier: UserTier) => void;

  // 🔥 NUEVA LÓGICA DE ENERGÍA Y LÍMITES DIARIOS PARA EL PLAN FREE
  energy: number;
  lastActiveDate: string;
  lastEnergyUpdateTimestamp: number;
  vocabLessonsToday: number;
  chessPuzzlesToday: number;
  
  setEnergy: (energy: number) => void;
  regenerateEnergy: () => void;
  consumeEnergy: (amount: number) => boolean;
  addVocabLesson: () => void;
  addChessPuzzle: () => void;
  refillEnergy: () => void;
  checkAndResetDailyLimits: () => void;

  // Utilidades
  resetUI: () => void;
}

const getLocalDateKey = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const clampEnergy = (val: unknown): number => {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return 100;
  return Math.max(0, Math.min(100, Math.round(num)));
};

const clampCount = (val: unknown): number => {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.floor(num));
};

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // 1. Estado inicial del Modo
      mode: 'student', 
      toggleMode: () => set((state) => ({ 
        mode: state.mode === 'student' ? 'professional' : 'student' 
      })),
      setMode: (mode) => set({ mode }),

      // 🔥 2. Estado inicial del Idioma (Inglés por defecto)
      activeLanguage: 'en',
      setLanguage: (lang) => set({ activeLanguage: lang }),

      // 🔥 3. Estado inicial del Tier de suscripción
      userTier: 'free',
      setUserTier: (tier) => set({ userTier: tier }),

      // 🔥 4. Lógica de Energía y Límites Diarios (Plan Free)
      energy: 100,
      lastActiveDate: '',
      lastEnergyUpdateTimestamp: Date.now(),
      vocabLessonsToday: 0,
      chessPuzzlesToday: 0,

      setEnergy: (energy) => set({ 
        energy: clampEnergy(energy),
        lastEnergyUpdateTimestamp: Date.now()
      }),
      
      regenerateEnergy: () => {
        get().checkAndResetDailyLimits();
        const now = Date.now();
        const rawTs = get().lastEnergyUpdateTimestamp;
        const lastUpdate = Number.isFinite(rawTs) && rawTs > 0 && rawTs <= now ? rawTs : now;
        const currentEnergy = clampEnergy(get().energy);

        if (lastUpdate !== rawTs || currentEnergy !== get().energy) {
          set({ energy: currentEnergy, lastEnergyUpdateTimestamp: lastUpdate });
        }

        const elapsed = Math.max(0, now - lastUpdate);
        const minutesPassed = Math.floor(elapsed / 60000);

        if (minutesPassed > 0) {
          if (currentEnergy < 100) {
            const newEnergy = clampEnergy(currentEnergy + minutesPassed);
            set({
              energy: newEnergy,
              lastEnergyUpdateTimestamp: newEnergy >= 100 ? now : lastUpdate + (minutesPassed * 60000),
            });
          } else {
            set({ energy: 100, lastEnergyUpdateTimestamp: now });
          }
        }
      },
      
      consumeEnergy: (amount) => {
        if (get().userTier !== 'free') {
          return true; // No consume energía si es Premium (Pro o Executive)
        }
        if (!Number.isFinite(amount) || amount <= 0) {
          return true;
        }
        
        get().regenerateEnergy(); // Garantiza reinicio diario y minutos acumulados antes de descontar

        const currentEnergy = clampEnergy(get().energy);
        const cost = Math.round(amount);
        
        if (currentEnergy >= cost) {
          set({ 
            energy: clampEnergy(currentEnergy - cost),
            lastEnergyUpdateTimestamp: Date.now()
          });
          return true;
        }
        return false;
      },

      addVocabLesson: () => {
        get().checkAndResetDailyLimits();
        set((state) => ({
          vocabLessonsToday: clampCount(state.vocabLessonsToday) + 1
        }));
      },

      addChessPuzzle: () => {
        get().checkAndResetDailyLimits();
        set((state) => ({
          chessPuzzlesToday: clampCount(state.chessPuzzlesToday) + 1
        }));
      },

      refillEnergy: () => set({ energy: 100, lastEnergyUpdateTimestamp: Date.now() }),

      checkAndResetDailyLimits: () => {
        const today = getLocalDateKey();
        if (get().lastActiveDate !== today) {
          set({
            lastActiveDate: today,
            vocabLessonsToday: 0,
            chessPuzzlesToday: 0,
            energy: 100, // Se recarga a 100 al iniciar un nuevo día local
            lastEnergyUpdateTimestamp: Date.now()
          });
        }
      },

      // 5. Función de limpieza (Al hacer Logout)
      resetUI: () => {
        set({ 
          mode: 'student',
          activeLanguage: 'en', 
          userTier: 'free',
          energy: 100,
          lastActiveDate: getLocalDateKey(),
          lastEnergyUpdateTimestamp: Date.now(),
          vocabLessonsToday: 0,
          chessPuzzlesToday: 0
        }); 
      }
    }),
    {
      name: 'onixlingo-ui-prefs', // 💾 Se guarda en localStorage automáticamente
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        state.energy = clampEnergy(state.energy);
        state.vocabLessonsToday = clampCount(state.vocabLessonsToday);
        state.chessPuzzlesToday = clampCount(state.chessPuzzlesToday);
        if (typeof state.regenerateEnergy === 'function') {
          state.regenerateEnergy();
        }
      },
    }
  )
);