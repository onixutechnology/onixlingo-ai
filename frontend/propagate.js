const fs = require('fs');
const path = require('path');

function processFile(p) {
  try {
    let content = fs.readFileSync(p, 'utf8');
    let changed = false;

    // 1. Check for Loader2 full screen
    if (content.includes('Loader2') && content.includes('min-h-screen')) {
      const match = content.match(/if\s*\([^)]*loading[^)]*\)\s*(?:return)?\s*\(\s*<div[^>]*min-h-screen[^>]*>[\s\S]*?<\/div>\s*\)/i);
      
      if (match) {
        content = content.replace(match[0], match[0].split('<div')[0] + '<div className="min-h-screen flex flex-col items-center justify-center relative"><PulseLoader /></div>)');
        changed = true;
      } else {
        const simpleLoaderMatch = content.match(/<div[^>]*min-h-screen[^>]*>[\s\S]*?<Loader2[^>]*size=\{[345][0-9]\}[^>]*>[\s\S]*?<\/div>/);
        if (simpleLoaderMatch) {
            content = content.replace(simpleLoaderMatch[0], '<div className="min-h-screen flex flex-col items-center justify-center relative"><PulseLoader /></div>');
            changed = true;
        }
      }
    }

    // 2. Check for backgrounds
    const bgRegex = /<div[^>]*className="[^"]*min-h-screen[^"]*"[^>]*>/;
    const bgMatch = content.match(bgRegex);
    if (bgMatch && !content.includes('AnimatedMeshBackground') && !p.includes('layout.tsx')) {
      let tag = bgMatch[0];
      if (!tag.includes('relative')) {
        tag = tag.replace('className="', 'className="relative overflow-hidden ');
      }
      content = content.replace(bgMatch[0], tag + '\n      <AnimatedMeshBackground className="absolute inset-0 z-[0] opacity-30 mix-blend-screen" />');
      changed = true;
    }

    if (changed) {
      if (content.includes('PulseLoader') && !content.includes('import { PulseLoader }')) {
        content = 'import { PulseLoader } from \'@/components/PulseLoader\';\n' + content;
      }
      if (content.includes('AnimatedMeshBackground') && !content.includes('import AnimatedMeshBackground')) {
        content = 'import AnimatedMeshBackground from \'@/components/AnimatedMeshBackground\';\n' + content;
      }
      fs.writeFileSync(p, content);
      console.log('Updated:', p);
    }
  } catch (e) {
    console.log('Error on', p, e.message);
  }
}

const pages = [
  'app/dashboard/achievements/page.tsx',
  'app/dashboard/leaderboard/page.tsx',
  'app/dashboard/company/page.tsx',
  'app/dashboard/profile/page.tsx',
  'app/dashboard/pricing/page.tsx',
  'app/practice/page.tsx',
  'app/simulator/[id]/page.tsx',
  'app/lesson/[lessonId]/page.tsx',
  'app/lesson/vocabulary/[id]/page.tsx'
];

pages.forEach(p => {
    if(fs.existsSync(p)) processFile(p);
});
