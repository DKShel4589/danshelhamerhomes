/**
 * Sends a mapped event to Follow Up Boss, or logs a redacted preview when
 * FUB_DRY_RUN=true.
 *
 * A 204 is a failure: Follow Up Boss uses that status when the Lead Flow
 * for the source is archived or ignored. Any other non-2xx status is a
 * failure too. Failures are logged by status only. They are not thrown, so
 * the Netlify Forms email notification is left alone.
 *
 * Logs never include the API key, the Authorization header, or personal
 * data (name, email, phone, address, message, or free-text tags).
 */
import { formNameOf, mapSubmission, type FubEvent } from './fub-map.ts';

export const FUB_EVENTS_URL = 'https://api.followupboss.com/v1/events';

const KNOWN_PLACES = new Set([
  'apache-junction',
  'agritopia',
  'blossom-rock',
  'cadence-at-gateway',
  'chandler',
  'eastmark',
  'events-hub',
  'gilbert',
  'goodyear',
  'harvest-queen-creek',
  'las-sendas',
  'mesa',
  'paradise-valley',
  'phoenix',
  'queen-creek',
  'san-tan-valley',
  'scottsdale',
  'surprise',
  'tempe',
]);

const EXACT_TAGS = new Set(['newsletter-weekend-events', 'interest-listing-cma', 'interest-cash-offer']);

export type DeliverEnv = {
  FUB_API_KEY?: string;
  FUB_DRY_RUN?: string;
};

export type DeliverResult = {
  ok: boolean;
  status: number | null;
  skipped: 'dry-run' | 'missing-key' | null;
};

export async function deliverToFollowUpBoss(
  input: unknown,
  env: DeliverEnv,
  deps?: {
    fetch?: typeof fetch;
    log?: (message: string) => void;
    error?: (message: string) => void;
  },
): Promise<DeliverResult> {
  const log = deps?.log ?? ((message: string) => console.log(message));
  const error = deps?.error ?? ((message: string) => console.error(message));
  const event = mapSubmission(input);
  const formName = formNameOf(input);

  if (env.FUB_DRY_RUN === 'true') {
    log(JSON.stringify(redactEvent(event, formName)));
    return { ok: true, status: null, skipped: 'dry-run' };
  }

  const apiKey = env.FUB_API_KEY?.trim() ?? '';
  if (!apiKey) {
    error('FUB submission skipped: FUB_API_KEY is not set');
    return { ok: false, status: null, skipped: 'missing-key' };
  }

  const fetchImpl = deps?.fetch ?? globalThis.fetch;
  try {
    const response = await fetchImpl(FUB_EVENTS_URL, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-System': 'danshelhamerhomes-netlify',
        Authorization: `Basic ${basicAuth(apiKey)}`,
      },
      body: JSON.stringify(event),
    });
    await response.arrayBuffer().catch(() => undefined);
    if (response.status === 204 || response.status < 200 || response.status >= 300) {
      error(`FUB events POST failed: status ${response.status}`);
      return { ok: false, status: response.status, skipped: null };
    }
    log(`FUB events POST ok: status ${response.status}`);
    return { ok: true, status: response.status, skipped: null };
  } catch {
    error('FUB events POST failed: network');
    return { ok: false, status: null, skipped: null };
  }
}

export function redactEvent(event: FubEvent, formName: string): Record<string, unknown> {
  const tags = event.person.tags;
  const loggedTags = tags.filter(loggableTag);
  return {
    dryRun: true,
    form: safeFormName(formName),
    type: event.type,
    source: event.source,
    system: event.system,
    assignedUserId: event.person.assignedUserId,
    tags: loggedTags,
    withheldTagCount: tags.length - loggedTags.length,
    hasName: Boolean(event.person.firstName || event.person.lastName),
    hasEmail: Boolean(event.person.emails?.length),
    hasPhone: Boolean(event.person.phones?.length),
    hasProperty: Boolean(event.property?.street),
    hasPropertySearch: Boolean(event.propertySearch),
    minPrice: event.propertySearch?.minPrice ?? null,
    maxPrice: event.propertySearch?.maxPrice ?? null,
  };
}

export function loggableTag(tag: string): boolean {
  if (EXACT_TAGS.has(tag)) return true;
  if (/^budget-\d{1,4}-(?:\d{1,4}|plus)$/.test(tag)) return true;
  const match = /^(form|community|city|guide)-([a-z][a-z0-9-]{0,60})$/.exec(tag);
  if (!match) return false;
  const kind = match[1];
  const suffix = match[2];
  if (kind === 'community' || kind === 'city') return KNOWN_PLACES.has(suffix);
  return true;
}

function safeFormName(formName: string): string {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formName) ? formName : '';
}

function basicAuth(apiKey: string): string {
  const bytes = new TextEncoder().encode(`${apiKey}:`);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
