const fs = require('fs');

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
  if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, 'utf8');
    if (c.includes('use client') && !c.trim().startsWith("'use client'") && !c.trim().startsWith('"use client"')) {
      c = c.replace(/['"]use client['"];?\s*/g, '');
      c = "'use client';\n" + c;
      fs.writeFileSync(p, c);
      console.log('Fixed', p);
    }
  }
});
