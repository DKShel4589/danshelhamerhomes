import type { Config } from '@netlify/functions';

/**
 * Asks Netlify to rebuild the site twice a week (Monday and Thursday, 6:00 a.m. Arizona)
 * so expired event cards and incentive rows drop off.
 * Set NETLIFY_BUILD_HOOK_URL to a build hook. The URL is never written to logs.
 * 13:00 UTC is 6:00 a.m. in Arizona, which does not observe daylight saving time.
 */
export default async () => {
  const hook = process.env.NETLIFY_BUILD_HOOK_URL;
  if (!hook) {
    console.log('Daily rebuild skipped: NETLIFY_BUILD_HOOK_URL is not set.');
    return new Response('skipped');
  }

  const response = await fetch(hook, { method: 'POST' });
  if (!response.ok) {
    console.error('Daily rebuild request failed.');
    return new Response('failed', { status: 500 });
  }

  console.log('Daily rebuild requested.');
  return new Response('ok');
};

export const config: Config = {
  schedule: '0 13 * * 1,4',
};
