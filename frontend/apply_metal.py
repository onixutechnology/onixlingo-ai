import os
import re

files_to_update = [
    "app/login/page.tsx",
    "app/register/page.tsx",
    "app/page.tsx",
    "app/dashboard/components/LessonZigZagCard.tsx",
    "app/dashboard/components/HeaderStats.tsx",
    "app/dashboard/components/GiveawayWidget.tsx",
    "app/dashboard/pro/page.tsx",
    "app/dashboard/chess/page.tsx",
    "app/lesson/[lessonId]/page.tsx",
    "app/lesson/vocabulary/[id]/page.tsx"
]

def apply_metallic(content, file_path):
    # Public routes (slate-50 / white)
    if "login" in file_path or "register" in file_path:
        content = content.replace("bg-slate-50", "bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100")
        content = content.replace("bg-white border border-slate-200", "bg-gradient-to-br from-white via-white to-slate-50/50 border border-slate-200/60 shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(0,0,0,0.05),0_10px_40px_rgba(0,0,0,0.08)]")
    
    # Landing page
    if file_path == "app/page.tsx":
        content = content.replace("bg-white text-slate-900", "bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-slate-50 to-slate-100 text-slate-900")
        content = content.replace("bg-slate-50", "bg-gradient-to-br from-white via-slate-50 to-slate-100")
        content = content.replace("bg-white border border-slate-200", "bg-gradient-to-br from-white via-white to-slate-50/50 border border-slate-200/60 shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(0,0,0,0.05),0_10px_40px_rgba(0,0,0,0.08)]")

    # Chess page (Change wood theme to metal theme)
    if "chess" in file_path:
        content = content.replace("bg-amber-900", "bg-slate-900")
        content = content.replace("bg-amber-800", "bg-slate-800")
        content = content.replace("bg-amber-100", "bg-slate-200")
        content = content.replace("text-amber-900", "text-slate-900")
        content = content.replace("border-amber-700", "border-slate-700")
        content = content.replace("border-amber-200", "border-slate-300")
        content = content.replace("from-amber-800 to-amber-950", "from-slate-700 to-slate-900")
        content = content.replace("from-amber-100 to-amber-50", "from-slate-200 to-slate-100")
        content = content.replace("woodThemeBgStyle", "metalThemeBgStyle")
        content = content.replace("woodPanelStyle", "metalPanelStyle")
        
        # Replace the style constants
        content = content.replace(
            "const woodThemeBgStyle = \"bg-[url('/textures/wood-bg.jpg')] bg-cover bg-center bg-amber-950 bg-blend-multiply\";",
            "const metalThemeBgStyle = \"bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-200 via-slate-300 to-slate-400\";"
        )
        content = content.replace(
            "const woodPanelStyle = \"bg-amber-900/90 backdrop-blur-md border border-amber-700 shadow-xl\";",
            "const metalPanelStyle = \"bg-gradient-to-br from-slate-100 via-white to-slate-200 border border-slate-300 shadow-[inset_0_1px_2px_rgba(255,255,255,1),0_10px_20px_rgba(0,0,0,0.1)]\";"
        )
        # Handle cases where the imports were renamed
        content = content.replace("bg-gradient-to-b from-amber-700 to-amber-900", "bg-gradient-to-b from-slate-300 to-slate-400")

    # Standard routes with sky-50
    content = content.replace("bg-sky-50 border border-sky-100", "bg-gradient-to-b from-sky-50 to-sky-100 border border-sky-200 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),inset_0_-1px_1px_rgba(0,0,0,0.05)]")
    
    # We must be careful not to replace bg-sky-50 if it's already a gradient (though it shouldn't be in these files)
    # Using regex to replace standalone bg-sky-50
    content = re.sub(r'(?<!from-)(?<!to-)(?<!via-)bg-sky-50(?!\/)', r'bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-sky-50 to-sky-100', content)
    
    content = content.replace("bg-white border border-sky-200", "bg-gradient-to-br from-white via-white to-sky-50/50 border border-sky-200/60 shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(14,165,233,0.05),0_10px_40px_rgba(14,165,233,0.08)]")
    
    # Clean up double shadows if they happen
    content = content.replace("shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(14,165,233,0.05),0_10px_40px_rgba(14,165,233,0.08)] p-6 rounded-none shadow-[0_10px_40px_rgba(14,165,233,0.08)]", "p-6 rounded-none shadow-[inset_0_2px_4px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(14,165,233,0.05),0_10px_40px_rgba(14,165,233,0.08)]")

    return content

for fp in files_to_update:
    if os.path.exists(fp):
        with open(fp, "r", encoding="utf-8") as f:
            original = f.read()
        
        updated = apply_metallic(original, fp)
        
        with open(fp, "w", encoding="utf-8") as f:
            f.write(updated)
        print(f"Updated {fp}")
    else:
        print(f"NOT FOUND: {fp}")

print("Done")
