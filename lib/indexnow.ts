import { SITE_URL, SITE_HOST } from './site';

const KEY = 'a5358767c05d491abdcd100c693bfaf7';

// Fire-and-forget IndexNow ping so new records reach IndexNow-honoring
// engines (Bing, Copilot, Yandex, Seznam, Naver) within days, not months.
export function pingIndexNow(urls: string[]): void {
  if (urls.length === 0) return;
  fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: SITE_HOST,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList: urls.slice(0, 100),
    }),
  }).catch(() => {});
}
