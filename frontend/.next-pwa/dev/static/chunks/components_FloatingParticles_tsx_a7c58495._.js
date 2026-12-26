(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/FloatingParticles.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FloatingParticles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function FloatingParticles({ className = "fixed inset-0 overflow-hidden pointer-events-none z-0" }) {
    _s();
    const [particles, setParticles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FloatingParticles.useEffect": ()=>{
            const generated = Array.from({
                length: 14
            }).map({
                "FloatingParticles.useEffect.generated": (_, i)=>({
                        id: i,
                        size: Math.random() * 9 + 4,
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                        duration: Math.random() * 40 + 30,
                        delay: Math.random() * 5
                    })
            }["FloatingParticles.useEffect.generated"]);
            setParticles(generated);
        }
    }["FloatingParticles.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        children: particles.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "absolute rounded-full",
                style: {
                    width: p.size,
                    height: p.size,
                    backgroundColor: "#000000",
                    boxShadow: "0 0 15px 5px rgba(212, 175, 55, 0.4)",
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    willChange: "transform, opacity"
                },
                animate: {
                    y: [
                        0,
                        -50,
                        0,
                        50,
                        0
                    ],
                    x: [
                        0,
                        30,
                        0,
                        -30,
                        0
                    ],
                    opacity: [
                        0.25,
                        0.75,
                        0.25
                    ]
                },
                transition: {
                    duration: p.duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: p.delay
                }
            }, p.id, false, {
                fileName: "[project]/components/FloatingParticles.tsx",
                lineNumber: 37,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/FloatingParticles.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(FloatingParticles, "n2oV9J0JxRF0n1eg4nXLNJcP/RY=");
_c = FloatingParticles;
var _c;
__turbopack_context__.k.register(_c, "FloatingParticles");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FloatingParticles.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/components/FloatingParticles.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=components_FloatingParticles_tsx_a7c58495._.js.map