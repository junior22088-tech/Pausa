// Página oculta: espelho de barba ao vivo (câmera frontal + linha central do rosto).
// HTML autocontido servido como está, sem dados do app. Não indexada (meta robots noindex).
// Pública: ver PUBLICAS em proxy.ts.
import { readFileSync } from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-static';

export function GET() {
  const html = readFileSync(path.join(process.cwd(), 'content', 'cavanhaque.html'), 'utf8');
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Permissions-Policy': 'camera=(self)',
    },
  });
}
