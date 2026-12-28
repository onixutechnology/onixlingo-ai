(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/providers/PaddleProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PaddleProvider",
    ()=>PaddleProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function PaddleProvider({ children }) {
    _s();
    const [paddleInfo, setPaddleInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PaddleProvider.useEffect": ()=>{
            // Evitamos inicializar dos veces o en el cascarón externo del simulador móvil
            if (paddleInfo) return;
            const isOuterPwaShell = ("TURBOPACK compile-time value", "object") !== 'undefined' && window.location.port === '2999' && window.innerWidth > 520 && window.self === window.top && !window.matchMedia('(display-mode: standalone)').matches;
            if (isOuterPwaShell) return;
            let cancelled = false;
            const init = {
                "PaddleProvider.useEffect.init": async ()=>{
                    try {
                        const { initializePaddle } = await __turbopack_context__.A("[project]/node_modules/@paddle/paddle-js/dist/index.esm.js [app-client] (ecmascript, async loader)");
                        if (cancelled) return;
                        const paddleInstance = await initializePaddle({
                            environment: ("TURBOPACK compile-time value", "production") || 'sandbox',
                            token: ("TURBOPACK compile-time value", "live_9b9be42c264c7d567a7a03ba85c") || '',
                            checkout: {
                                settings: {
                                    displayMode: 'overlay',
                                    theme: 'light',
                                    locale: 'es'
                                }
                            },
                            eventCallback: {
                                "PaddleProvider.useEffect.init": (event)=>{
                                    if (event.name === 'checkout.completed') {
                                        // Recarga la página automáticamente para que el frontend 
                                        // descargue el nuevo estado (PRO/EXECUTIVE) de la base de datos
                                        window.location.href = '/dashboard?payment=success';
                                    }
                                }
                            }["PaddleProvider.useEffect.init"]
                        });
                        if (paddleInstance) {
                            setPaddleInfo(paddleInstance);
                            window.Paddle = paddleInstance;
                        } else {
                            throw new Error('Paddle instance is undefined');
                        }
                    } catch (err) {
                        setError('No se pudo cargar el sistema de pagos. Por favor, desactiva tu AdBlocker e intenta de nuevo.');
                    }
                }
            }["PaddleProvider.useEffect.init"];
            const timer = window.setTimeout(init, 900);
            return ({
                "PaddleProvider.useEffect": ()=>{
                    cancelled = true;
                    window.clearTimeout(timer);
                }
            })["PaddleProvider.useEffect"];
        }
    }["PaddleProvider.useEffect"], [
        paddleInfo
    ]);
    // Si hay un error crítico (ej. AdBlocker bloqueando el script), podríamos mostrar una alerta sutil
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-4 right-4 z-[9999] bg-[#D4AF37]/10 border border-[#D4AF37]/30 p-4 rounded-none shadow-2xl max-w-sm animate-in slide-in-from-right",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[#D4AF37] text-sm font-medium",
                    children: [
                        "⚠️ ",
                        error
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/providers/PaddleProvider.tsx",
                    lineNumber: 68,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/providers/PaddleProvider.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this),
            children
        ]
    }, void 0, true);
}
_s(PaddleProvider, "ox3xeisbjcPjeAaweUdtVpg0xuc=");
_c = PaddleProvider;
var _c;
__turbopack_context__.k.register(_c, "PaddleProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/PwaInstallPrompt.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PwaInstallPrompt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function PwaInstallPrompt() {
    _s();
    const [deferredPrompt, setDeferredPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showPrompt, setShowPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasInitiallyShown, setHasInitiallyShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaInstallPrompt.useEffect": ()=>{
            const handler = {
                "PwaInstallPrompt.useEffect.handler": (e)=>{
                    // Prevent the mini-infobar from appearing on mobile
                    e.preventDefault();
                    // Stash the event so it can be triggered later.
                    setDeferredPrompt(e);
                }
            }["PwaInstallPrompt.useEffect.handler"];
            window.addEventListener("beforeinstallprompt", handler);
            return ({
                "PwaInstallPrompt.useEffect": ()=>window.removeEventListener("beforeinstallprompt", handler)
            })["PwaInstallPrompt.useEffect"];
        }
    }["PwaInstallPrompt.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaInstallPrompt.useEffect": ()=>{
            if (!deferredPrompt) return;
            const token = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("access_token");
            const isAuthPage = pathname?.includes('/login') || pathname?.includes('/register');
            if (!token || isAuthPage) {
                setShowPrompt(false);
                return;
            }
            if (!hasInitiallyShown) {
                // Mostrar por primera vez después de 2 segundos
                const timer = setTimeout({
                    "PwaInstallPrompt.useEffect.timer": ()=>{
                        setShowPrompt(true);
                        setHasInitiallyShown(true);
                    }
                }["PwaInstallPrompt.useEffect.timer"], 2000);
                return ({
                    "PwaInstallPrompt.useEffect": ()=>clearTimeout(timer)
                })["PwaInstallPrompt.useEffect"];
            } else if (!showPrompt) {
                // Reaparecer cada 3 minutos (180000 ms) si está cerrado
                const timer = setTimeout({
                    "PwaInstallPrompt.useEffect.timer": ()=>setShowPrompt(true)
                }["PwaInstallPrompt.useEffect.timer"], 180000);
                return ({
                    "PwaInstallPrompt.useEffect": ()=>clearTimeout(timer)
                })["PwaInstallPrompt.useEffect"];
            }
        }
    }["PwaInstallPrompt.useEffect"], [
        deferredPrompt,
        pathname,
        showPrompt,
        hasInitiallyShown
    ]);
    if (!showPrompt) return null;
    const handleInstall = async ()=>{
        if (!deferredPrompt) return;
        // Show the install prompt
        deferredPrompt.prompt();
        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setShowPrompt(false);
        }
        // We can't use the prompt again
        setDeferredPrompt(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-[100] w-[90%] max-w-[340px] bg-white border border-amber-300 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3 flex flex-row items-center gap-3 text-slate-900 animate-in slide-in-from-bottom-10 fade-in duration-500",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/onixlingo-logo.png",
                alt: "OnixLingo",
                className: "w-10 h-10 object-contain shrink-0"
            }, void 0, false, {
                fileName: "[project]/components/PwaInstallPrompt.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 text-left",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "font-bold text-sm text-slate-900 tracking-tight",
                        children: "¡Lleva OnixLingo contigo!"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaInstallPrompt.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[11px] text-black mt-0.5 leading-snug",
                        children: "Instala la app y úsala directo desde tu inicio."
                    }, void 0, false, {
                        fileName: "[project]/components/PwaInstallPrompt.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaInstallPrompt.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-1.5 shrink-0 items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleInstall,
                        className: "bg-amber-400 hover:bg-amber-500 border border-amber-500 text-black px-3.5 py-1.5 rounded-xl text-xs font-black transition-all shadow-none active:scale-95",
                        children: "Instalar"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaInstallPrompt.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowPrompt(false),
                        className: "hover:bg-white p-1.5 rounded-none text-black hover:text-black transition-colors active:scale-95",
                        "aria-label": "Cerrar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            size: 16,
                            strokeWidth: 2.5
                        }, void 0, false, {
                            fileName: "[project]/components/PwaInstallPrompt.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PwaInstallPrompt.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaInstallPrompt.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PwaInstallPrompt.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(PwaInstallPrompt, "OJYNuqUMVedDzviDmjHKRZEnaao=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = PwaInstallPrompt;
var _c;
__turbopack_context__.k.register(_c, "PwaInstallPrompt");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/store/uiStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUIStore",
    ()=>useUIStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
const useUIStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        // 1. Estado inicial del Modo
        mode: 'student',
        toggleMode: ()=>set((state)=>({
                    mode: state.mode === 'student' ? 'professional' : 'student'
                })),
        setMode: (mode)=>set({
                mode
            }),
        // 🔥 2. Estado inicial del Idioma (Inglés por defecto)
        activeLanguage: 'en',
        setLanguage: (lang)=>set({
                activeLanguage: lang
            }),
        // 🔥 3. Estado inicial del Tier de suscripción
        userTier: 'free',
        setUserTier: (tier)=>set({
                userTier: tier
            }),
        // 🔥 4. Lógica de Energía y Límites Diarios (Plan Free)
        energy: 100,
        lastActiveDate: '',
        lastEnergyUpdateTimestamp: Date.now(),
        vocabLessonsToday: 0,
        chessPuzzlesToday: 0,
        setEnergy: (energy)=>set({
                energy: Math.max(0, Math.min(100, energy)),
                lastEnergyUpdateTimestamp: Date.now()
            }),
        regenerateEnergy: ()=>{
            const lastUpdate = get().lastEnergyUpdateTimestamp || Date.now();
            const now = Date.now();
            const minutesPassed = Math.floor((now - lastUpdate) / 60000);
            if (minutesPassed > 0) {
                const currentEnergy = get().energy;
                if (currentEnergy < 100) {
                    const newEnergy = Math.min(100, currentEnergy + minutesPassed);
                    set({
                        energy: newEnergy,
                        lastEnergyUpdateTimestamp: lastUpdate + minutesPassed * 60000
                    });
                } else {
                    set({
                        lastEnergyUpdateTimestamp: now
                    });
                }
            }
        },
        consumeEnergy: (amount)=>{
            if (get().userTier !== 'free') {
                return true; // No consume energía si es Premium (Pro o Executive)
            }
            get().checkAndResetDailyLimits(); // Asegurar límites al día
            get().regenerateEnergy(); // Regenerar energía antes de consumir
            const currentEnergy = get().energy;
            if (currentEnergy >= amount) {
                set({
                    energy: currentEnergy - amount,
                    lastEnergyUpdateTimestamp: Date.now()
                });
                return true;
            }
            return false;
        },
        addVocabLesson: ()=>{
            get().checkAndResetDailyLimits();
            set((state)=>({
                    vocabLessonsToday: state.vocabLessonsToday + 1
                }));
        },
        addChessPuzzle: ()=>{
            get().checkAndResetDailyLimits();
            set((state)=>({
                    chessPuzzlesToday: state.chessPuzzlesToday + 1
                }));
        },
        refillEnergy: ()=>set({
                energy: 100,
                lastEnergyUpdateTimestamp: Date.now()
            }),
        checkAndResetDailyLimits: ()=>{
            const today = new Date().toISOString().split('T')[0];
            if (get().lastActiveDate !== today) {
                set({
                    lastActiveDate: today,
                    vocabLessonsToday: 0,
                    chessPuzzlesToday: 0,
                    energy: 100,
                    lastEnergyUpdateTimestamp: Date.now()
                });
            }
        },
        // 5. Función de limpieza (Al hacer Logout)
        resetUI: ()=>{
            set({
                mode: 'student',
                activeLanguage: 'en',
                userTier: 'free',
                energy: 100,
                lastActiveDate: '',
                lastEnergyUpdateTimestamp: Date.now(),
                vocabLessonsToday: 0,
                chessPuzzlesToday: 0
            });
        }
    }), {
    name: 'onixlingo-ui-prefs'
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/EnergyRegenerator.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EnergyRegenerator",
    ()=>EnergyRegenerator,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/store/uiStore.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function EnergyRegenerator() {
    _s();
    const regenerateEnergy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUIStore"])({
        "EnergyRegenerator.useUIStore[regenerateEnergy]": (state)=>state.regenerateEnergy
    }["EnergyRegenerator.useUIStore[regenerateEnergy]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnergyRegenerator.useEffect": ()=>{
            // Regenerate on mount
            regenerateEnergy();
            // Check every minute
            const interval = setInterval({
                "EnergyRegenerator.useEffect.interval": ()=>{
                    regenerateEnergy();
                }
            }["EnergyRegenerator.useEffect.interval"], 60000);
            return ({
                "EnergyRegenerator.useEffect": ()=>clearInterval(interval)
            })["EnergyRegenerator.useEffect"];
        }
    }["EnergyRegenerator.useEffect"], [
        regenerateEnergy
    ]);
    return null;
}
_s(EnergyRegenerator, "QgxMaxQMEwkEHZKQPtGVEx3lfPs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$store$2f$uiStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUIStore"]
    ];
});
_c = EnergyRegenerator;
const __TURBOPACK__default__export__ = EnergyRegenerator;
var _c;
__turbopack_context__.k.register(_c, "EnergyRegenerator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/CookieBanner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CookieBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function CookieBanner() {
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CookieBanner.useEffect": ()=>{
            // Verificar si el usuario ya aceptó las cookies
            const cookieConsent = localStorage.getItem('onixlingo_cookie_consent');
            if (!cookieConsent) {
                setIsVisible(true);
            }
        }
    }["CookieBanner.useEffect"], []);
    const acceptCookies = ()=>{
        localStorage.setItem('onixlingo_cookie_consent', 'accepted');
        setIsVisible(false);
    };
    const declineCookies = ()=>{
        localStorage.setItem('onixlingo_cookie_consent', 'declined');
        setIsVisible(false);
    };
    if (!isVisible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "onix-cookie-banner fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.12)] p-2.5 md:p-4 animate-fade-in-up",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between gap-2 mb-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-black uppercase tracking-widest text-[11px] md:text-xs",
                                    children: "Política de Cookies"
                                }, void 0, false, {
                                    fileName: "[project]/components/CookieBanner.tsx",
                                    lineNumber: 36,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: declineCookies,
                                    "aria-label": "Cerrar aviso de cookies",
                                    className: "text-black hover:opacity-70 transition-opacity md:hidden p-0.5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/components/CookieBanner.tsx",
                                        lineNumber: 42,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/CookieBanner.tsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/CookieBanner.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-black text-[10px] md:text-xs leading-snug",
                            children: [
                                'Utilizamos cookies propias y de terceros, incluyendo Google AdSense, para analizar el tráfico, personalizar contenido y mostrar anuncios relevantes. Al hacer clic en "Aceptar", consientes el uso de todas las cookies. Consulta nuestra',
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/legal/cookies",
                                    className: "text-[#D4AF37] hover:underline font-bold",
                                    children: "Política de Cookies"
                                }, void 0, false, {
                                    fileName: "[project]/components/CookieBanner.tsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                ' ',
                                "para más información."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/CookieBanner.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/CookieBanner.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 shrink-0 w-full md:w-auto mt-0.5 md:mt-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: declineCookies,
                            className: "flex-1 md:flex-none border border-slate-300 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 hover:bg-gray-50 transition-colors",
                            children: "Rechazar"
                        }, void 0, false, {
                            fileName: "[project]/components/CookieBanner.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: acceptCookies,
                            className: "flex-1 md:flex-none bg-[#D4AF37] border border-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 hover:bg-[#b5952f] transition-colors shadow-sm",
                            children: "Aceptar"
                        }, void 0, false, {
                            fileName: "[project]/components/CookieBanner.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: declineCookies,
                            "aria-label": "Cerrar aviso de cookies",
                            className: "text-black hover:opacity-70 transition-opacity hidden md:block ml-1",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/components/CookieBanner.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/CookieBanner.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/CookieBanner.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/CookieBanner.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/CookieBanner.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(CookieBanner, "J3yJOyGdBT4L7hs1p1XQYVGMdrY=");
_c = CookieBanner;
var _c;
__turbopack_context__.k.register(_c, "CookieBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/apiClient.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_ORIGIN",
    ()=>API_ORIGIN,
    "API_V1_URL",
    ()=>API_V1_URL,
    "WS_ORIGIN",
    ()=>WS_ORIGIN,
    "default",
    ()=>__TURBOPACK__default__export__,
    "extractApiError",
    ()=>extractApiError,
    "getAuthToken",
    ()=>getAuthToken,
    "performFullLogout",
    ()=>performFullLogout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// frontend/lib/apiClient.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
;
;
const DEFAULT_DEV_API = 'http://127.0.0.1:8022';
const DEFAULT_PROD_API = 'https://api.onixlingo.onixu.company';
const configuredApi = ("TURBOPACK compile-time value", "http://127.0.0.1:8022") || (("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : DEFAULT_DEV_API);
const API_ORIGIN = configuredApi.replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
const API_V1_URL = `${API_ORIGIN}/api/v1`;
const WS_ORIGIN = (("TURBOPACK compile-time value", "ws://127.0.0.1:8022/ws") || API_ORIGIN.replace(/^https:/, 'wss:').replace(/^http:/, 'ws:')).replace(/\/$/, '');
function getAuthToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    let token = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('access_token') || localStorage.getItem('token') || localStorage.getItem('admin_token') || undefined;
    if (!token) {
        try {
            const rawAuth = localStorage.getItem('titanium-auth');
            if (rawAuth) {
                const parsed = JSON.parse(rawAuth);
                token = parsed?.state?.token || undefined;
            }
        } catch  {}
    }
    if (token && !__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('access_token')) {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set('access_token', token, {
            expires: 30,
            secure: window.location.protocol === 'https:',
            sameSite: 'lax',
            path: '/'
        });
    }
    return token;
}
const apiClient = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: API_V1_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});
apiClient.interceptors.request.use((config)=>{
    const token = getAuthToken();
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error)=>Promise.reject(error));
apiClient.interceptors.response.use((response)=>response, (error)=>{
    const hadAuthHeader = Boolean(error.config?.headers?.Authorization);
    if (error.response && error.response.status === 401 && hadAuthHeader) {
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('access_token', {
            path: '/'
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('access_token');
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('username', {
            path: '/'
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('username');
        if ("TURBOPACK compile-time truthy", 1) {
            document.cookie = 'access_token=; Max-Age=0; path=/; SameSite=Lax';
            document.cookie = 'username=; Max-Age=0; path=/; SameSite=Lax';
            localStorage.removeItem('admin_token');
            localStorage.removeItem('token');
            localStorage.removeItem('titanium-auth');
            localStorage.removeItem('onix_pwa_last_route');
            try {
                sessionStorage.clear();
            } catch  {}
            window.dispatchEvent(new Event('onix_logout'));
            try {
                window.top?.dispatchEvent(new Event('onix_logout'));
            } catch  {}
            if (!window.location.pathname.includes('/login')) {
                window.location.href = '/login?expired=true';
            }
        }
    }
    return Promise.reject(error);
});
async function performFullLogout(redirectTo = '/login') {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('access_token', {
        path: '/'
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('access_token');
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('username', {
        path: '/'
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove('username');
    if ("TURBOPACK compile-time truthy", 1) {
        document.cookie = 'access_token=; Max-Age=0; path=/; SameSite=Lax';
        document.cookie = 'username=; Max-Age=0; path=/; SameSite=Lax';
        localStorage.removeItem('admin_token');
        localStorage.removeItem('token');
        localStorage.removeItem('titanium-auth');
        localStorage.removeItem('onix_pwa_last_route');
        localStorage.removeItem('onix-ui-storage');
        try {
            sessionStorage.clear();
        } catch  {}
        window.dispatchEvent(new Event('onix_logout'));
        try {
            window.top?.dispatchEvent(new Event('onix_logout'));
        } catch  {}
    }
    await Promise.race([
        apiClient.post('/auth/logout').catch(()=>{}),
        new Promise((resolve)=>setTimeout(resolve, 400))
    ]);
    if ("TURBOPACK compile-time truthy", 1) {
        window.location.replace(redirectTo);
    }
}
function extractApiError(error, fallback = 'Ocurrió un error inesperado.') {
    const detail = error?.response?.data?.detail;
    const statusCode = error?.response?.status;
    if (typeof detail === 'string' && detail.trim()) {
        return statusCode ? `Error ${statusCode}: ${detail}` : detail;
    }
    if (Array.isArray(detail) && detail.length > 0) {
        return detail.map((d)=>d?.msg || JSON.stringify(d)).join(' · ');
    }
    if (typeof error?.response?.data?.message === 'string' && error.response.data.message.trim()) {
        return error.response.data.message;
    }
    if (typeof error?.message === 'string' && error.message.trim()) {
        return error.message;
    }
    return fallback;
}
const __TURBOPACK__default__export__ = apiClient;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/GlobalBroadcastListener.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GlobalBroadcastListener
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2d$ring$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BellRing$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell-ring.js [app-client] (ecmascript) <export default as BellRing>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/apiClient.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const WS_URL = `${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WS_ORIGIN"]}/ws/broadcast/live`;
function GlobalBroadcastListener() {
    _s();
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GlobalBroadcastListener.useEffect": ()=>{
            let ws = null;
            let reconnectTimer = null;
            let retryDelay = 5000; // empieza en 5s
            const MAX_DELAY = 60000; // max 60s entre reintentos
            let stopped = false;
            const connect = {
                "GlobalBroadcastListener.useEffect.connect": ()=>{
                    if (stopped) return;
                    // Solo intentar si hay un token de sesión activo
                    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuthToken"])();
                    if (!token) {
                        // Sin sesión: no conectar, reintentar más tarde con backoff
                        reconnectTimer = setTimeout(connect, retryDelay);
                        retryDelay = Math.min(retryDelay * 2, MAX_DELAY);
                        return;
                    }
                    // Resetear delay cuando hay sesión
                    retryDelay = 5000;
                    ws = new WebSocket(`${WS_URL}?token=${token}`);
                    ws.onopen = ({
                        "GlobalBroadcastListener.useEffect.connect": ()=>{
                            retryDelay = 5000; // reset on success
                        }
                    })["GlobalBroadcastListener.useEffect.connect"];
                    ws.onmessage = ({
                        "GlobalBroadcastListener.useEffect.connect": (event)=>{
                            try {
                                const data = JSON.parse(event.data);
                                if (data.type === 'campaign_broadcast') {
                                    setMessages({
                                        "GlobalBroadcastListener.useEffect.connect": (prev)=>[
                                                ...prev,
                                                data
                                            ]
                                    }["GlobalBroadcastListener.useEffect.connect"]);
                                    setTimeout({
                                        "GlobalBroadcastListener.useEffect.connect": ()=>{
                                            setMessages({
                                                "GlobalBroadcastListener.useEffect.connect": (prev)=>prev.filter({
                                                        "GlobalBroadcastListener.useEffect.connect": (m)=>m !== data
                                                    }["GlobalBroadcastListener.useEffect.connect"])
                                            }["GlobalBroadcastListener.useEffect.connect"]);
                                        }
                                    }["GlobalBroadcastListener.useEffect.connect"], 15000);
                                }
                            } catch (e) {
                                console.error("Error parsing broadcast message", e);
                            }
                        }
                    })["GlobalBroadcastListener.useEffect.connect"];
                    ws.onerror = ({
                        "GlobalBroadcastListener.useEffect.connect": ()=>{
                        // Silencioso — el onclose se encarga del retry
                        }
                    })["GlobalBroadcastListener.useEffect.connect"];
                    ws.onclose = ({
                        "GlobalBroadcastListener.useEffect.connect": (event)=>{
                            if (stopped) return;
                            // 403 = no autorizado, no tiene caso reintentar de forma agresiva
                            if (event.code === 1006 || event.code === 4003) {
                                reconnectTimer = setTimeout(connect, MAX_DELAY);
                                return;
                            }
                            reconnectTimer = setTimeout(connect, retryDelay);
                            retryDelay = Math.min(retryDelay * 1.5, MAX_DELAY);
                        }
                    })["GlobalBroadcastListener.useEffect.connect"];
                }
            }["GlobalBroadcastListener.useEffect.connect"];
            connect();
            const handleLogoutCleanup = {
                "GlobalBroadcastListener.useEffect.handleLogoutCleanup": ()=>{
                    if (ws) {
                        try {
                            ws.close();
                        } catch  {}
                        ws = null;
                    }
                    if (reconnectTimer) {
                        clearTimeout(reconnectTimer);
                        reconnectTimer = null;
                    }
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuthToken"])()) {
                        reconnectTimer = setTimeout(connect, 1000);
                    }
                }
            }["GlobalBroadcastListener.useEffect.handleLogoutCleanup"];
            window.addEventListener('onix_logout', handleLogoutCleanup);
            window.addEventListener('storage', handleLogoutCleanup);
            return ({
                "GlobalBroadcastListener.useEffect": ()=>{
                    stopped = true;
                    window.removeEventListener('onix_logout', handleLogoutCleanup);
                    window.removeEventListener('storage', handleLogoutCleanup);
                    if (ws) ws.close();
                    if (reconnectTimer) clearTimeout(reconnectTimer);
                }
            })["GlobalBroadcastListener.useEffect"];
        }
    }["GlobalBroadcastListener.useEffect"], []);
    if (messages.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed top-4 right-4 z-[9999] flex flex-col gap-3 w-full max-w-md pointer-events-none",
        children: messages.map((msg, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto w-full bg-slate-900/95 backdrop-blur-md border border-indigo-500/50 p-4 shadow-2xl rounded-lg animate-in slide-in-from-top-10 fade-in duration-500 relative overflow-hidden group",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-50"
                    }, void 0, false, {
                        fileName: "[project]/components/GlobalBroadcastListener.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/components/GlobalBroadcastListener.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 flex items-start gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "shrink-0 bg-indigo-500/20 p-2 rounded-full border border-indigo-400/30 text-indigo-300",
                                children: msg.campaign_type === 'promo' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                    size: 24
                                }, void 0, false, {
                                    fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                    lineNumber: 119,
                                    columnNumber: 48
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2d$ring$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BellRing$3e$__["BellRing"], {
                                    size: 24
                                }, void 0, false, {
                                    fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                    lineNumber: 119,
                                    columnNumber: 73
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 pt-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-white font-black text-sm tracking-wide uppercase",
                                                children: msg.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                                lineNumber: 123,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setMessages((prev)=>prev.filter((m)=>m !== msg)),
                                                className: "text-black hover:text-white transition-colors",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                                lineNumber: 124,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                        lineNumber: 122,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-indigo-100/80 text-xs font-medium leading-relaxed",
                                        children: msg.body
                                    }, void 0, false, {
                                        fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/GlobalBroadcastListener.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/GlobalBroadcastListener.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                ]
            }, idx, true, {
                fileName: "[project]/components/GlobalBroadcastListener.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/GlobalBroadcastListener.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(GlobalBroadcastListener, "RyA59LRbn9goj/9N7rELX+NWNVI=");
_c = GlobalBroadcastListener;
var _c;
__turbopack_context__.k.register(_c, "GlobalBroadcastListener");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/pwaNotifications.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkAndFireScheduledReminders",
    ()=>checkAndFireScheduledReminders,
    "sendPwaNotification",
    ()=>sendPwaNotification
]);
async function sendPwaNotification(title, body, url = '/dashboard') {
    if (("TURBOPACK compile-time value", "object") === 'undefined' || !('Notification' in window)) {
        return false;
    }
    if (Notification.permission !== 'granted') {
        return false;
    }
    const options = {
        body,
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        tag: 'onixlingo-reminder',
        data: {
            url
        }
    };
    if ('serviceWorker' in navigator) {
        try {
            const registration = await Promise.race([
                navigator.serviceWorker.ready,
                new Promise((resolve)=>setTimeout(()=>resolve(null), 1500))
            ]);
            if (registration && 'showNotification' in registration) {
                await registration.showNotification(title, options);
                return true;
            }
        } catch  {
        // Fallback below
        }
    }
    try {
        new Notification(title, options);
        return true;
    } catch  {
        return false;
    }
}
async function checkAndFireScheduledReminders() {
    if (("TURBOPACK compile-time value", "object") === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    if (localStorage.getItem('practice_reminders_enabled') !== 'true') return;
    let times = [];
    try {
        const raw = localStorage.getItem('practice_reminders_times');
        times = raw ? JSON.parse(raw) : [];
    } catch  {
        return;
    }
    if (!Array.isArray(times) || times.length === 0) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const currentHHMM = `${hh}:${mm}`;
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (!times.includes(currentHHMM)) return;
    const firedStorageKey = `practice_reminder_fired_${currentHHMM}`;
    if (localStorage.getItem(firedStorageKey) === todayKey) return;
    const sent = await sendPwaNotification('OnixLingo · Hora de practicar', 'Mantén activa tu racha y no pierdas tu XP diario.', '/dashboard');
    if (sent) {
        localStorage.setItem(firedStorageKey, todayKey);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/PwaAppShell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PwaAppShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.js [app-client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/crown.js [app-client] (ecmascript) <export default as Crown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-client] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.js [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/monitor.js [app-client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.js [app-client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pwaNotifications$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pwaNotifications.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/apiClient.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const NAV_ITEMS = [
    {
        href: '/dashboard',
        label: 'Inicio',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"],
        requiresAuth: false,
        match: (p)=>p === '/' || p === '/dashboard'
    },
    {
        href: '/dashboard/vocabulary',
        label: 'Vocab',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        requiresAuth: true,
        match: (p)=>p.startsWith('/dashboard/vocabulary') || p.startsWith('/vocabulario')
    },
    {
        href: '/dashboard/chess',
        label: 'Ajedrez',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"],
        requiresAuth: true,
        match: (p)=>p.startsWith('/dashboard/chess')
    },
    {
        href: '/dashboard/pro',
        label: 'Exec',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"],
        requiresAuth: true,
        match: (p)=>p === '/dashboard/pro' || p.startsWith('/dashboard/pro/') || p.startsWith('/programa-ejecutivo')
    },
    {
        href: '/dashboard/profile',
        label: 'Perfil',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"],
        requiresAuth: false,
        match: (p)=>p === '/dashboard/profile' || p.startsWith('/dashboard/profile/') || p.startsWith('/login')
    }
];
function PwaAppShell() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])() || '/';
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('web');
    const [expandedFromFrame, setExpandedFromFrame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [frameUrl, setFrameUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [lockedNotice, setLockedNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [resumeLesson, setResumeLesson] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [desktopModeNotice, setDesktopModeNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [resumeModalOpen, setResumeModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [recentLessons, setRecentLessons] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingRecent, setLoadingRecent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (!resumeModalOpen || !isAuthenticated) return;
            let active = true;
            const loadRecent = {
                "PwaAppShell.useEffect.loadRecent": async ()=>{
                    setLoadingRecent(true);
                    try {
                        const [mapSettled, chessSettled] = await Promise.allSettled([
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/progress/map'),
                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/chess/progress')
                        ]);
                        const map = mapSettled.status === 'fulfilled' ? mapSettled.value.data || {} : {};
                        const chessIds = chessSettled.status === 'fulfilled' ? chessSettled.value.data?.completed_lessons || [] : [];
                        const formatList = {
                            "PwaAppShell.useEffect.loadRecent.formatList": (arr, section, makeHref)=>(arr || []).filter({
                                    "PwaAppShell.useEffect.loadRecent.formatList": (p)=>p.status === 'completed'
                                }["PwaAppShell.useEffect.loadRecent.formatList"]).map({
                                    "PwaAppShell.useEffect.loadRecent.formatList": (p)=>({
                                            id: p.lesson_id,
                                            section,
                                            href: makeHref(p.lesson_id),
                                            score: p.score ?? 100,
                                            updatedAt: p.updated_at || ''
                                        })
                                }["PwaAppShell.useEffect.loadRecent.formatList"])
                        }["PwaAppShell.useEffect.loadRecent.formatList"];
                        const chessFormatted = chessIds.map({
                            "PwaAppShell.useEffect.loadRecent.chessFormatted": (id)=>({
                                    id,
                                    section: 'Ajedrez',
                                    href: `/dashboard/chess/practice?lessonId=${id}`,
                                    score: 100,
                                    updatedAt: ''
                                })
                        }["PwaAppShell.useEffect.loadRecent.chessFormatted"]);
                        const merged = [
                            ...formatList(map.standard, 'Inicio', {
                                "PwaAppShell.useEffect.loadRecent.merged": (id)=>`/lesson/${id}`
                            }["PwaAppShell.useEffect.loadRecent.merged"]),
                            ...formatList(map.pro, 'Exec', {
                                "PwaAppShell.useEffect.loadRecent.merged": (id)=>`/lesson/${id}?type=pro`
                            }["PwaAppShell.useEffect.loadRecent.merged"]),
                            ...formatList(map.vocab, 'Vocab', {
                                "PwaAppShell.useEffect.loadRecent.merged": (id)=>`/lesson/vocabulary/${id}`
                            }["PwaAppShell.useEffect.loadRecent.merged"]),
                            ...chessFormatted
                        ].sort({
                            "PwaAppShell.useEffect.loadRecent.merged": (a, b)=>(b.updatedAt ? new Date(b.updatedAt).getTime() : 0) - (a.updatedAt ? new Date(a.updatedAt).getTime() : 0)
                        }["PwaAppShell.useEffect.loadRecent.merged"]);
                        if (active) setRecentLessons(merged.slice(0, 12));
                    } catch  {
                    // silent fallback
                    } finally{
                        if (active) setLoadingRecent(false);
                    }
                }
            }["PwaAppShell.useEffect.loadRecent"];
            loadRecent();
            return ({
                "PwaAppShell.useEffect": ()=>{
                    active = false;
                }
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        resumeModalOpen,
        isAuthenticated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            const syncAuth = {
                "PwaAppShell.useEffect.syncAuth": ()=>{
                    const authed = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuthToken"])());
                    setIsAuthenticated(authed);
                    if (authed) {
                        setLockedNotice(null);
                    }
                    try {
                        const raw = localStorage.getItem('onix_resume_lesson');
                        if (raw) {
                            const parsed = JSON.parse(raw);
                            if (parsed?.href && parsed?.title && Date.now() - (parsed.timestamp || 0) < 24 * 60 * 60 * 1000) {
                                setResumeLesson(parsed);
                            } else {
                                localStorage.removeItem('onix_resume_lesson');
                                setResumeLesson(null);
                            }
                        } else {
                            setResumeLesson(null);
                        }
                    } catch  {
                        setResumeLesson(null);
                    }
                }
            }["PwaAppShell.useEffect.syncAuth"];
            syncAuth();
            window.addEventListener('focus', syncAuth);
            window.addEventListener('onix_login', syncAuth);
            window.addEventListener('onix_logout', syncAuth);
            window.addEventListener('storage', syncAuth);
            document.addEventListener('visibilitychange', syncAuth);
            return ({
                "PwaAppShell.useEffect": ()=>{
                    window.removeEventListener('focus', syncAuth);
                    window.removeEventListener('onix_login', syncAuth);
                    window.removeEventListener('onix_logout', syncAuth);
                    window.removeEventListener('storage', syncAuth);
                    document.removeEventListener('visibilitychange', syncAuth);
                }
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (("TURBOPACK compile-time value", "object") === 'undefined' || !('serviceWorker' in navigator)) return;
            if ("TURBOPACK compile-time truthy", 1) {
                navigator.serviceWorker.getRegistrations().then({
                    "PwaAppShell.useEffect": (regs)=>{
                        regs.forEach({
                            "PwaAppShell.useEffect": (reg)=>reg.unregister()
                        }["PwaAppShell.useEffect"]);
                    }
                }["PwaAppShell.useEffect"]).catch({
                    "PwaAppShell.useEffect": ()=>{}
                }["PwaAppShell.useEffect"]);
                if ('caches' in window) {
                    caches.keys().then({
                        "PwaAppShell.useEffect": (keys)=>{
                            keys.forEach({
                                "PwaAppShell.useEffect": (key)=>caches.delete(key)
                            }["PwaAppShell.useEffect"]);
                        }
                    }["PwaAppShell.useEffect"]).catch({
                        "PwaAppShell.useEffect": ()=>{}
                    }["PwaAppShell.useEffect"]);
                }
                return;
            }
            //TURBOPACK unreachable
            ;
            let hadController;
            const onControllerChange = undefined;
        }
    }["PwaAppShell.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (!lockedNotice) return;
            const timer = window.setTimeout({
                "PwaAppShell.useEffect.timer": ()=>setLockedNotice(null)
            }["PwaAppShell.useEffect.timer"], 5000);
            return ({
                "PwaAppShell.useEffect": ()=>window.clearTimeout(timer)
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        lockedNotice
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            const isPort2999 = window.location.port === '2999';
            const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches || window.matchMedia('(display-mode: minimal-ui)').matches || window.navigator.standalone === true;
            const isInIframe = window.self !== window.top;
            const isDesktop = window.innerWidth > 520;
            if (!isPort2999 && !isStandalone) {
                setMode('web');
                delete document.body.dataset.pwaApp;
                return;
            }
            if (isPort2999 && isDesktop && !isInIframe && !isStandalone) {
                let initialFrameUrl = `${window.location.pathname}${window.location.search}`;
                if (window.location.pathname === '/' && Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuthToken"])())) {
                    try {
                        const lastRoute = localStorage.getItem('onix_pwa_last_route');
                        if (lastRoute && lastRoute.startsWith('/')) {
                            initialFrameUrl = lastRoute;
                        }
                    } catch  {}
                }
                setFrameUrl(initialFrameUrl);
                setMode('frame');
                document.body.style.overflow = 'hidden';
                delete document.body.dataset.pwaApp;
                return ({
                    "PwaAppShell.useEffect": ()=>{
                        document.body.style.overflow = '';
                    }
                })["PwaAppShell.useEffect"];
            }
            setMode('app');
            document.documentElement.dataset.pwaApp = 'true';
            document.body.dataset.pwaApp = 'true';
            return ({
                "PwaAppShell.useEffect": ()=>{
                    delete document.documentElement.dataset.pwaApp;
                    delete document.body.dataset.pwaApp;
                }
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (mode !== 'app') return;
            if (isAuthenticated && pathname === '/') {
                router.replace('/dashboard');
                return;
            }
            if (isAuthenticated && pathname && pathname !== '/' && !pathname.startsWith('/login') && !pathname.startsWith('/register')) {
                try {
                    localStorage.setItem('onix_pwa_last_route', `${window.location.pathname}${window.location.search}`);
                } catch  {}
            }
        }
    }["PwaAppShell.useEffect"], [
        mode,
        isAuthenticated,
        pathname,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (mode !== 'app' || !isAuthenticated) return;
            const timer = window.setTimeout({
                "PwaAppShell.useEffect.timer": ()=>{
                    router.prefetch('/dashboard');
                    router.prefetch('/dashboard/vocabulary');
                    router.prefetch('/dashboard/chess');
                    router.prefetch('/dashboard/pro');
                    router.prefetch('/dashboard/profile');
                }
            }["PwaAppShell.useEffect.timer"], 350);
            return ({
                "PwaAppShell.useEffect": ()=>window.clearTimeout(timer)
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        mode,
        isAuthenticated,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (mode !== 'app') return;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pwaNotifications$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkAndFireScheduledReminders"])();
            const interval = window.setInterval(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pwaNotifications$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["checkAndFireScheduledReminders"], 30000);
            return ({
                "PwaAppShell.useEffect": ()=>window.clearInterval(interval)
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        mode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PwaAppShell.useEffect": ()=>{
            if (mode === 'frame') {
                setDesktopModeNotice(false);
                return;
            }
            const DISMISS_KEY = 'onix_desktop_mode_notice_dismissed_at';
            const COOLDOWN_MS = 20 * 60 * 1000;
            let reappearTimer;
            const evaluateDesktopOnMobile = {
                "PwaAppShell.useEffect.evaluateDesktopOnMobile": ()=>{
                    const isCoarseTouch = window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(any-hover: none)').matches;
                    const uaMobileHint = /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent);
                    const wideViewport = window.innerWidth >= 768;
                    const smallPhysicalScreen = Math.min(window.screen.width, window.screen.height) < 600;
                    const zoomedDesktopLayout = window.innerWidth > window.screen.width * 1.15;
                    const androidDesktopSpoof = window.innerWidth === 980 || window.devicePixelRatio >= 2.25 && window.innerWidth >= 900 && isCoarseTouch;
                    const isPhoneInDesktopMode = (isCoarseTouch || uaMobileHint) && wideViewport && (smallPhysicalScreen || zoomedDesktopLayout || androidDesktopSpoof);
                    if (!isPhoneInDesktopMode) {
                        setDesktopModeNotice(false);
                        return;
                    }
                    try {
                        const dismissedRaw = sessionStorage.getItem(DISMISS_KEY);
                        if (dismissedRaw) {
                            const elapsed = Date.now() - Number(dismissedRaw);
                            if (!Number.isNaN(elapsed) && elapsed < COOLDOWN_MS) {
                                setDesktopModeNotice(false);
                                if (reappearTimer) window.clearTimeout(reappearTimer);
                                reappearTimer = window.setTimeout(evaluateDesktopOnMobile, COOLDOWN_MS - elapsed + 100);
                                return;
                            }
                        }
                    } catch  {}
                    setDesktopModeNotice(true);
                }
            }["PwaAppShell.useEffect.evaluateDesktopOnMobile"];
            evaluateDesktopOnMobile();
            window.addEventListener('resize', evaluateDesktopOnMobile);
            document.addEventListener('visibilitychange', evaluateDesktopOnMobile);
            const interval = window.setInterval(evaluateDesktopOnMobile, 60000);
            return ({
                "PwaAppShell.useEffect": ()=>{
                    if (reappearTimer) window.clearTimeout(reappearTimer);
                    window.clearInterval(interval);
                    window.removeEventListener('resize', evaluateDesktopOnMobile);
                    document.removeEventListener('visibilitychange', evaluateDesktopOnMobile);
                }
            })["PwaAppShell.useEffect"];
        }
    }["PwaAppShell.useEffect"], [
        mode,
        pathname
    ]);
    const dismissDesktopModeNotice = ()=>{
        try {
            sessionStorage.setItem('onix_desktop_mode_notice_dismissed_at', String(Date.now()));
        } catch  {}
        setDesktopModeNotice(false);
    };
    const desktopModeBanner = desktopModeNotice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        className: "fixed top-3 left-3 right-3 max-w-xl mx-auto rounded-xl px-4 py-3 flex items-center justify-between gap-3 shadow-xl border-2 border-amber-400 bg-white text-slate-900",
        style: {
            zIndex: 98
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-2.5 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                            size: 17
                        }, void 0, false, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 314,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 313,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-black uppercase tracking-wide text-black",
                                children: "Vista de escritorio detectada en celular"
                            }, void 0, false, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-medium text-slate-800 leading-snug mt-0.5",
                                children: [
                                    "Desactiva ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: '"Sitio para computadora"'
                                    }, void 0, false, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 321,
                                        columnNumber: 23
                                    }, this),
                                    " en el menú (⋮) de tu navegador y recarga para ver OnixLingo en tamaño móvil."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 320,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 316,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 312,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: dismissDesktopModeNotice,
                "aria-label": "Cerrar aviso de vista de escritorio",
                className: "px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-black text-[11px] font-black uppercase shrink-0 flex items-center gap-1 transition-colors",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        size: 13
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 331,
                        columnNumber: 9
                    }, this),
                    " Cerrar"
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 325,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PwaAppShell.tsx",
        lineNumber: 307,
        columnNumber: 5
    }, this) : null;
    if (mode === 'web') return desktopModeBanner;
    if (mode === 'frame') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 flex flex-col items-center justify-center p-4 gap-3",
            style: {
                zIndex: 9999,
                background: 'radial-gradient(circle at top, #1e293b 0%, #0f172a 70%, #020617 100%)'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 text-white px-4 py-1.5 rounded-full text-xs font-bold",
                    style: {
                        backgroundColor: 'rgba(30, 41, 59, 0.92)',
                        border: '1px solid rgba(148, 163, 184, 0.3)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "flex items-center gap-1.5",
                            style: {
                                color: '#D4AF37'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 357,
                                    columnNumber: 13
                                }, this),
                                " OnixLingo App (PWA)"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 356,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                color: '#64748b'
                            },
                            children: "|"
                        }, void 0, false, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 359,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                document.body.style.overflow = '';
                                setExpandedFromFrame(true);
                                setMode('app');
                                document.documentElement.dataset.pwaApp = 'true';
                                document.body.dataset.pwaApp = 'true';
                            },
                            className: "flex items-center gap-1 text-white hover:opacity-80 transition-opacity",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"], {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 371,
                                    columnNumber: 13
                                }, this),
                                " Expandir"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 360,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/PwaAppShell.tsx",
                    lineNumber: 348,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative",
                    style: {
                        width: '412px',
                        height: 'min(902px, calc(100vh - 64px))',
                        backgroundColor: '#09090b',
                        borderRadius: '40px',
                        padding: '8px',
                        boxShadow: '0 0 0 2px #334155, 0 30px 90px rgba(0, 0, 0, 0.7)'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#ffffff',
                            borderRadius: '32px',
                            overflow: 'hidden',
                            position: 'relative'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                            src: frameUrl || '/',
                            title: "OnixLingo PWA Mobile View",
                            style: {
                                width: '100%',
                                height: '100%',
                                border: 'none',
                                display: 'block',
                                backgroundColor: '#ffffff'
                            },
                            allow: "microphone; camera; clipboard-write"
                        }, void 0, false, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 397,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 387,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/PwaAppShell.tsx",
                    lineNumber: 376,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/PwaAppShell.tsx",
            lineNumber: 340,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            desktopModeBanner,
            expandedFromFrame && mode === 'app' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>{
                    setFrameUrl(`${window.location.pathname}${window.location.search}`);
                    setExpandedFromFrame(false);
                    setMode('frame');
                    document.body.style.overflow = 'hidden';
                    delete document.documentElement.dataset.pwaApp;
                    delete document.body.dataset.pwaApp;
                },
                className: "fixed left-4 px-3.5 py-2.5 rounded-full border bg-white hover:bg-slate-50 text-black text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2 transition-transform active:scale-95",
                style: {
                    zIndex: 92,
                    bottom: 'calc(96px + env(safe-area-inset-bottom, 0px))',
                    borderColor: 'rgba(212, 175, 55, 0.65)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                        size: 15,
                        className: "text-[#78590b]"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 436,
                        columnNumber: 11
                    }, this),
                    "Vista Móvil"
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 419,
                columnNumber: 9
            }, this),
            isAuthenticated && !pathname.startsWith('/lesson') && !pathname.startsWith('/dashboard/chess/practice') && !lockedNotice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": resumeLesson ? 'Ver lección pendiente' : 'Estado de práctica',
                onClick: ()=>setResumeModalOpen(true),
                className: "fixed right-4 rounded-full border flex items-center justify-center transition-transform active:scale-95",
                style: {
                    zIndex: 92,
                    width: '54px',
                    height: '54px',
                    bottom: 'calc(96px + env(safe-area-inset-bottom, 0px))',
                    background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                    borderColor: 'rgba(191, 219, 254, 0.55)',
                    color: '#ffffff',
                    boxShadow: '0 10px 26px rgba(30, 58, 138, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.28)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                        size: 23,
                        fill: "currentColor",
                        className: "ml-0.5"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 461,
                        columnNumber: 13
                    }, this),
                    resumeLesson ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 border-2 border-white text-slate-950 text-[10px] font-black flex items-center justify-center animate-pulse",
                        children: "1"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 463,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"
                    }, void 0, false, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 467,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 445,
                columnNumber: 11
            }, this),
            resumeModalOpen && isAuthenticated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 flex items-center justify-center pt-14 pb-6 px-4",
                style: {
                    zIndex: 110,
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    backdropFilter: 'blur(6px)'
                },
                onClick: ()=>setResumeModalOpen(false),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "dialog",
                    "aria-modal": "true",
                    onClick: (e)=>e.stopPropagation(),
                    className: "w-[92%] max-w-[360px] h-[58vh] max-h-[84vh] flex flex-col rounded-none bg-white border-2 border-[#D4AF37]/55 shadow-2xl text-black overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-r from-blue-50 via-white to-amber-50/80 border-b border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-8 h-8 rounded-none text-white flex items-center justify-center shrink-0 shadow-sm",
                                            style: {
                                                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)'
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                size: 14,
                                                fill: "currentColor",
                                                className: "ml-0.5"
                                            }, void 0, false, {
                                                fileName: "[project]/components/PwaAppShell.tsx",
                                                lineNumber: 491,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 487,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-sm font-black text-black leading-tight tracking-tight truncate",
                                            children: "Historial de Lecciones"
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 493,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 486,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": "Cerrar modal",
                                    onClick: ()=>setResumeModalOpen(false),
                                    className: "p-1 rounded-none text-black/60 hover:text-black hover:bg-slate-100 transition-colors shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 15
                                    }, void 0, false, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 503,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 497,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 485,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-h-0 flex flex-col divide-y-2 divide-slate-200",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-h-0 p-4 flex flex-col overflow-y-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-black uppercase tracking-widest text-black mb-2 shrink-0",
                                            children: "1. Lección en pausa"
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 511,
                                            columnNumber: 17
                                        }, this),
                                        resumeLesson ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-none bg-gradient-to-br from-blue-50/80 to-white border-2 border-blue-200 p-3.5 flex-1 flex flex-col justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[11px] font-black uppercase tracking-widest text-blue-800",
                                                            children: [
                                                                resumeLesson.section,
                                                                " • Guardada automáticamente"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 517,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-black text-black mt-1 leading-snug",
                                                            children: resumeLesson.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 520,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 516,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 mt-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>{
                                                                setResumeModalOpen(false);
                                                                router.push(resumeLesson.href);
                                                            },
                                                            className: "flex-1 py-2 px-3 rounded-none text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md",
                                                            style: {
                                                                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)'
                                                            },
                                                            children: [
                                                                "Retomar ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                    size: 14
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                    lineNumber: 534,
                                                                    columnNumber: 33
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 525,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>{
                                                                try {
                                                                    localStorage.removeItem('onix_resume_lesson');
                                                                } catch  {}
                                                                setResumeLesson(null);
                                                            },
                                                            className: "py-2 px-3 rounded-none border border-slate-300 bg-slate-50 hover:bg-slate-100 text-black text-xs font-black uppercase tracking-wider transition-colors",
                                                            children: "Descartar"
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 536,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 524,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 515,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "rounded-none border border-slate-200 bg-slate-50/70 p-4 flex-1 flex items-center justify-center text-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-bold text-black",
                                                children: "No tienes ninguna lección inconclusa en este momento."
                                            }, void 0, false, {
                                                fileName: "[project]/components/PwaAppShell.tsx",
                                                lineNumber: 550,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 549,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 510,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-h-0 p-4 flex flex-col",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between mb-2 shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[11px] font-black uppercase tracking-widest text-black",
                                                    children: "2. Últimas lecciones realizadas"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 560,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] font-black text-blue-800",
                                                    children: recentLessons.length
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 563,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 559,
                                            columnNumber: 17
                                        }, this),
                                        loadingRecent && recentLessons.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-4 border border-slate-200 bg-slate-50 flex-1 flex items-center justify-center text-center text-xs font-bold text-black",
                                            children: "Cargando últimas lecciones..."
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 569,
                                            columnNumber: 19
                                        }, this) : recentLessons.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border border-slate-200 divide-y divide-slate-100 flex-1 min-h-0 overflow-y-auto",
                                            children: recentLessons.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>{
                                                        setResumeModalOpen(false);
                                                        router.push(item.href);
                                                    },
                                                    className: "w-full px-3 py-2.5 bg-white hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-2 text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2 min-w-0",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                    size: 14,
                                                                    className: "text-emerald-600 shrink-0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                    lineNumber: 585,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "min-w-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs font-black uppercase text-black truncate",
                                                                            children: [
                                                                                item.section,
                                                                                " • ",
                                                                                item.id
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                                            lineNumber: 587,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] font-semibold text-black mt-0.5 flex items-center gap-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: [
                                                                                        "Precisión: ",
                                                                                        item.score,
                                                                                        "%"
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                                    lineNumber: 591,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                item.updatedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "inline-flex items-center gap-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                            size: 10
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                                                            lineNumber: 594,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        new Date(item.updatedAt).toLocaleDateString('es-MX', {
                                                                                            day: 'numeric',
                                                                                            month: 'short'
                                                                                        })
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                                    lineNumber: 593,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                                            lineNumber: 590,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                    lineNumber: 586,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 584,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[11px] font-black uppercase text-blue-700 shrink-0 flex items-center gap-0.5",
                                                            children: [
                                                                "Repasar ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                    size: 13
                                                                }, void 0, false, {
                                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                                    lineNumber: 602,
                                                                    columnNumber: 35
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/components/PwaAppShell.tsx",
                                                            lineNumber: 601,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, `${item.section}-${item.id}-${idx}`, true, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 575,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 573,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-4 border border-slate-200 bg-slate-50 flex-1 flex items-center justify-center text-center text-xs font-bold text-black",
                                            children: "Aún no hay lecciones completadas registradas."
                                        }, void 0, false, {
                                            fileName: "[project]/components/PwaAppShell.tsx",
                                            lineNumber: 608,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 558,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 508,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs font-black uppercase text-black shrink-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Completadas recientes: ",
                                        recentLessons.length
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 617,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: resumeLesson ? '1 pendiente' : '0 pendientes'
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 618,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 616,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/PwaAppShell.tsx",
                    lineNumber: 478,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 473,
                columnNumber: 9
            }, this),
            lockedNotice && !isAuthenticated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "alert",
                className: "fixed left-3 right-3 max-w-md mx-auto rounded-2xl px-3.5 py-3 flex items-center justify-between gap-3 shadow-xl border",
                style: {
                    zIndex: 95,
                    bottom: 'calc(5.25rem + env(safe-area-inset-bottom, 0px))',
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    borderColor: 'rgba(212, 175, 55, 0.55)',
                    color: '#0f172a',
                    backdropFilter: 'blur(12px)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-8 h-8 rounded-xl flex items-center justify-center shrink-0",
                                style: {
                                    backgroundColor: 'rgba(212, 175, 55, 0.14)',
                                    color: '#b5952f'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 642,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 638,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-bold leading-tight text-slate-900",
                                        children: "Inicia sesión primero"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 645,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] leading-snug text-slate-600 mt-0.5",
                                        children: [
                                            "Debes iniciar sesión para desbloquear e interactuar con ",
                                            lockedNotice,
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 648,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 644,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 637,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                onClick: ()=>setLockedNotice(null),
                                className: "px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-opacity hover:opacity-90",
                                style: {
                                    backgroundColor: '#D4AF37',
                                    color: '#0f172a'
                                },
                                children: "Ir a login"
                            }, void 0, false, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 655,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setLockedNotice(null),
                                "aria-label": "Cerrar aviso",
                                className: "p-1 rounded-lg text-slate-400 hover:text-slate-700 transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 669,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 663,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PwaAppShell.tsx",
                        lineNumber: 654,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 625,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Navegación de aplicación",
                className: "fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200",
                style: {
                    zIndex: 90,
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)',
                    paddingBottom: 'env(safe-area-inset-bottom, 0px)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-lg mx-auto h-[72px] px-2 flex items-center justify-around",
                    children: NAV_ITEMS.map(({ href, label, icon: Icon, requiresAuth, match })=>{
                        const locked = requiresAuth && !isAuthenticated;
                        const active = !locked && match(pathname);
                        if (locked) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-disabled": "true",
                                title: "Inicia sesión primero para desbloquear",
                                onClick: ()=>setLockedNotice(label),
                                className: "relative flex flex-col items-center justify-center gap-1 w-[72px] h-14 rounded-xl transition-all active:scale-95 cursor-not-allowed",
                                style: {
                                    color: '#94a3b8',
                                    backgroundColor: 'transparent',
                                    fontWeight: 600,
                                    opacity: 0.72
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative inline-flex items-center justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                size: 24,
                                                strokeWidth: 2
                                            }, void 0, false, {
                                                fileName: "[project]/components/PwaAppShell.tsx",
                                                lineNumber: 708,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute -top-1 -right-2.5 w-[17px] h-[17px] rounded-full flex items-center justify-center",
                                                style: {
                                                    backgroundColor: '#f1f5f9',
                                                    color: '#64748b',
                                                    border: '1px solid #cbd5e1'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                    size: 10,
                                                    strokeWidth: 2.5
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PwaAppShell.tsx",
                                                    lineNumber: 713,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PwaAppShell.tsx",
                                                lineNumber: 709,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 707,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[13px] leading-none tracking-tight",
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/components/PwaAppShell.tsx",
                                        lineNumber: 716,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, href, true, {
                                fileName: "[project]/components/PwaAppShell.tsx",
                                lineNumber: 693,
                                columnNumber: 17
                            }, this);
                        }
                        const targetHref = href === '/dashboard' && !isAuthenticated ? '/' : href;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: targetHref,
                            className: "flex flex-col items-center justify-center gap-1 w-[72px] h-14 rounded-xl transition-all active:scale-95",
                            style: {
                                color: active ? '#b5952f' : '#000000',
                                backgroundColor: active ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                                fontWeight: active ? 800 : 600
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                    size: 24,
                                    strokeWidth: active ? 2.5 : 2
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 734,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[13px] leading-none tracking-tight",
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/components/PwaAppShell.tsx",
                                    lineNumber: 735,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, href, true, {
                            fileName: "[project]/components/PwaAppShell.tsx",
                            lineNumber: 724,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/components/PwaAppShell.tsx",
                    lineNumber: 686,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/PwaAppShell.tsx",
                lineNumber: 675,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(PwaAppShell, "GiD2RgMB3JRo5xLzlDqdj0HDDLw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = PwaAppShell;
var _c;
__turbopack_context__.k.register(_c, "PwaAppShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/AnimatedMeshBackground.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnimatedMeshBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
'use client';
;
function AnimatedMeshBackground({ className = "fixed inset-0 z-[-1]" }) {
    const hexSvg = `<svg width="120" height="207.846" viewBox="0 0 120 207.846" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="rgba(147,51,234,0.55)" />
        <stop offset="50%" stop-color="rgba(14,165,233,0.45)" />
        <stop offset="100%" stop-color="rgba(212,175,55,0.45)" />
      </linearGradient>
    </defs>
    <path d="M60 0l51.96 30v60L60 120 8.04 90V30z M120 103.923l51.96 30v60L120 223.923 68.04 193.923v-60z M0 103.923l51.96 30v60L0 223.923 -51.96 193.923v-60z" fill="rgba(147,51,234,0.025)" stroke="url(#hexGrad)" stroke-width="1.8"/>
    <path d="M60 14l39.8 23v46L60 106 20.2 83V37z" fill="none" stroke="rgba(14,165,233,0.22)" stroke-width="0.9"/>
    <circle cx="60" cy="0" r="2.5" fill="rgba(147,51,234,0.45)"/>
    <circle cx="60" cy="120" r="2.5" fill="rgba(14,165,233,0.45)"/>
    <circle cx="8.04" cy="30" r="2" fill="rgba(212,175,55,0.45)"/>
    <circle cx="111.96" cy="90" r="2" fill="rgba(212,175,55,0.45)"/>
  </svg>`;
    const bgUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(hexSvg)}")`;
    const isoPrismSvg = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="32,4 58,19 32,34 6,19" fill="rgba(255,255,255,0.65)" stroke="rgba(147,51,234,0.35)" stroke-width="1.2"/>
    <polygon points="6,19 32,34 32,60 6,45" fill="rgba(14,165,233,0.08)" stroke="rgba(14,165,233,0.32)" stroke-width="1.2"/>
    <polygon points="58,19 32,34 32,60 58,45" fill="rgba(212,175,55,0.09)" stroke="rgba(212,175,55,0.35)" stroke-width="1.2"/>
  </svg>`;
    const prismUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(isoPrismSvg)}")`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `${className} pointer-events-none overflow-hidden bg-white flex items-center justify-center`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: 'radial-gradient(circle at 20% 20%, rgba(147,51,234,0.09) 0%, transparent 45%), radial-gradient(circle at 82% 28%, rgba(14,165,233,0.09) 0%, transparent 48%), radial-gradient(circle at 50% 80%, rgba(212,175,55,0.08) 0%, transparent 50%)'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden md:block absolute inset-x-[-60vw] bottom-[-20vh] h-[140vh]",
                style: {
                    perspective: '900px'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full h-full opacity-35",
                    style: {
                        backgroundImage: bgUrl,
                        backgroundSize: '120px 207.846px',
                        transform: 'rotateX(66deg) scale(1.35)',
                        transformOrigin: 'center bottom'
                    }
                }, void 0, false, {
                    fileName: "[project]/components/AnimatedMeshBackground.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-[16%] left-[10%] w-14 h-14 opacity-55",
                style: {
                    backgroundImage: prismUrl,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    animation: 'onixPrismFloat 8s ease-in-out infinite',
                    filter: 'drop-shadow(0 12px 18px rgba(147,51,234,0.14))'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-[28%] right-[12%] w-11 h-11 opacity-50",
                style: {
                    backgroundImage: prismUrl,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    animation: 'onixPrismFloat 10s ease-in-out infinite reverse',
                    filter: 'drop-shadow(0 10px 16px rgba(14,165,233,0.16))'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-[22%] left-[18%] w-10 h-10 opacity-45",
                style: {
                    backgroundImage: prismUrl,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    animation: 'onixPrismFloat 9s ease-in-out infinite 1.5s',
                    filter: 'drop-shadow(0 10px 14px rgba(212,175,55,0.16))'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-[18%] right-[18%] w-16 h-16 opacity-40",
                style: {
                    backgroundImage: prismUrl,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    animation: 'onixPrismFloat 11s ease-in-out infinite 0.7s',
                    filter: 'drop-shadow(0 14px 20px rgba(147,51,234,0.12))'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 pointer-events-none",
                style: {
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.08) 28%, rgba(255,255,255,0.05) 72%, rgba(255,255,255,0.92) 100%)'
                }
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes onixlingoGridMove {
          0%   { transform: rotateX(66deg) scale(1.35) translate3d(0, 0, 0); }
          100% { transform: rotateX(66deg) scale(1.35) translate3d(0, 207.846px, 0); }
        }
        @keyframes onixlingoGridMoveReverse {
          0%   { transform: rotateX(-66deg) scale(1.25) translate3d(0, 207.846px, 0); }
          100% { transform: rotateX(-66deg) scale(1.25) translate3d(0, 0, 0); }
        }
        @keyframes onixPrismFloat {
          0%, 100% { transform: translate3d(0, 0px, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(0, -14px, 0) rotate(8deg) scale(1.06); }
        }
      `
            }, void 0, false, {
                fileName: "[project]/components/AnimatedMeshBackground.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/AnimatedMeshBackground.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = AnimatedMeshBackground;
var _c;
__turbopack_context__.k.register(_c, "AnimatedMeshBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_445764f5._.js.map