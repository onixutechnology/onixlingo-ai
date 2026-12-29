import { NextRequest, NextResponse } from 'next/server';

const LANG_MAP: Record<string, string> = {
  en: 'en',
  fr: 'fr',
  zh: 'zh-CN',
  es: 'es',
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const sourceLang = LANG_MAP[String(body?.sourceLang || 'en').toLowerCase()] || 'en';
    const targetLang = LANG_MAP[String(body?.targetLang || 'es').toLowerCase()] || 'es';

    if (!text || text.length > 600) {
      return NextResponse.json({ error: 'Texto inválido' }, { status: 400 });
    }

    // 1. Traducción en tiempo real vía endpoint público de Google Translate (sin almacenar traducciones)
    try {
      const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sourceLang)}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
      const gRes = await fetch(gUrl, {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (gRes.ok) {
        const gData = await gRes.json();
        if (Array.isArray(gData?.[0])) {
          const joined = gData[0]
            .map((part: any) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
            .join('')
            .trim();
          if (joined && joined.toLowerCase() !== text.toLowerCase()) {
            return NextResponse.json({ translatedText: joined });
          }
        }
      }
    } catch {
      // Continuar al respaldo MyMemory
    }

    // 2. Respaldo en tiempo real vía MyMemory
    try {
      const mmSource = sourceLang === 'zh-CN' ? 'zh' : sourceLang;
      const mmTarget = targetLang === 'zh-CN' ? 'zh' : targetLang;
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(`${mmSource}|${mmTarget}`)}`;
      const mRes = await fetch(mUrl, {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      if (mRes.ok) {
        const mData = await mRes.json();
        const candidate = typeof mData?.responseData?.translatedText === 'string'
          ? mData.responseData.translatedText.trim()
          : '';
        if (candidate && candidate.toLowerCase() !== text.toLowerCase()) {
          return NextResponse.json({ translatedText: candidate });
        }
      }
    } catch {
      // Sin conexión disponible
    }

    return NextResponse.json(
      { error: 'No se pudo obtener la traducción en este momento.' },
      { status: 502 }
    );
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 });
  }
}
