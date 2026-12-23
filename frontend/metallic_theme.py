import re

file_path = "app/dashboard/page.tsx"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

replacements = {
    "bg-sky-50": "bg-slate-950",
    "bg-sky-100": "bg-slate-900",
    "bg-sky-200": "bg-slate-800",
    "border-sky-100": "border-slate-800",
    "border-sky-200": "border-slate-700",
    "text-sky-600": "text-slate-400",
    "text-sky-700": "text-slate-300",
    "text-sky-800": "text-slate-200",
    "text-sky-900": "text-slate-100",
    "text-sky-950": "text-slate-50",
    "bg-white": "bg-slate-900/40 backdrop-blur-md",
    "text-slate-900": "text-white",
    "rgba(14,165,233,0.08)": "rgba(0,0,0,0.6)",
    "bg-white/90": "bg-slate-950/80",
    "text-sky-400": "text-slate-300",
}

for old, new in replacements.items():
    content = content.replace(old, new)

# Specifically fix some weird overlaps
content = content.replace("bg-slate-900/40 backdrop-blur-md/90", "bg-slate-950/80")
content = content.replace("text-white font-black text-[9px] uppercase hidden sm:block", "text-slate-300 font-black text-[9px] uppercase hidden sm:block")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Updated page.tsx successfully.")
