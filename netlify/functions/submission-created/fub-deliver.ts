/**
 * Sends a mapped event to Follow Up Boss, or logs a redacted preview when
 * FUB_DRY_RUN=true.
 *
 * A 204 is a failure: Follow Up Boss uses that status when the Lead Flow
 * for the source is archived or ignored. Any other non-2xx status is a
 * failure too. Failures are logged by status only. They are not thrown, so
 * the Netlify Forms email notification is left alone.
 *
 * When FUB_API_KEY is unset, the function logs a skip and returns. It does
 * not call Follow Up Boss and it does not throw.
 *
 * Action plans are on unless FUB_ACTION_PLANS_ENABLED=false. After a
 * successful event that includes a person id, the function applies a plan
 * only when that person is assigned to Dan (user 79). It uses
 * person.assignedUserId from the events response when that field is
 * present, and otherwise GETs /v1/people/{id}. Anyone else, including an
 * unassigned person, is skipped. A failed owner lookup skips the plan.
 * It then GETs /v1/actionPlansPeople?personId= and POSTs
 * { personId, actionPlanId } only when that plan is not already attached.
 * A failed list call skips the plan so the same texts are not started
 * twice. At most one plan is applied.
 *
 * Logs never include the API key, the Authorization header, the person id,
 * or personal data (name, email, phone, address, message, or free-text tags).
 */
import { actionPlanIdFor, DAN_ASSIGNED_USER_ID, formNameOf, mapSubmission, type FubEvent } from './fub-map.ts';

export const FUB_EVENTS_URL = 'https://api.followupboss.com/v1/events';
export const FUB_ACTION_PLANS_URL = 'https://api.followupboss.com/v1/actionPlansPeople';
export const FUB_PEOPLE_URL = 'https://api.followupboss.com/v1/people';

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

const EXACT_TAGS = new Set([
  'newsletter-weekend-events',
  'interest-listing-cma',
  'interest-cash-offer',
  'source-danshelhamerhomes',
]);

export type DeliverEnv = {
  FUB_API_KEY?: string;
  FUB_DRY_RUN?: string;
  FUB_ACTION_PLANS_ENABLED?: string;
};

export type ActionPlanOutcome = 'disabled' | 'none' | 'applied' | 'already-attached' | 'skipped' | null;

export type DeliverResult = {
  ok: boolean;
  status: number | null;
  skipped: 'dry-run' | 'missing-key' | null;
  actionPlan: ActionPlanOutcome;
};

type DeliverDeps = {
  fetch?: typeof fetch;
  log?: (message: string) => void;
  error?: (message: string) => void;
};

export async function deliverToFollowUpBoss(
  input: unknown,
  env: DeliverEnv,
  deps?: DeliverDeps,
): Promise<DeliverResult> {
  const log = deps?.log ?? ((message: string) => console.log(message));
  const error = deps?.error ?? ((message: string) => console.error(message));
  const event = mapSubmission(input);
  const formName = safeFormName(formNameOf(input));

  if (env.FUB_DRY_RUN === 'true') {
    log(JSON.stringify(redactEvent(event, formName, plansEnabled(env))));
    return { ok: true, status: null, skipped: 'dry-run', actionPlan: null };
  }

  const apiKey = env.FUB_API_KEY?.trim() ?? '';
  if (!apiKey) {
    error('FUB submission skipped: FUB_API_KEY is not set');
    return { ok: false, status: null, skipped: 'missing-key', actionPlan: null };
  }

  const fetchImpl = deps?.fetch ?? globalThis.fetch;
  const headers = fubHeaders(apiKey);
  try {
    const response = await fetchImpl(FUB_EVENTS_URL, {
      method: 'POST',
      redirect: 'manual',
      headers,
      body: JSON.stringify(event),
    });
    const body = await readJson(response);
    if (response.status === 204 || response.status < 200 || response.status >= 300) {
      error(`FUB events POST failed: status ${response.status}`);
      return { ok: false, status: response.status, skipped: null, actionPlan: 'skipped' };
    }
    log(`FUB events POST ok: status ${response.status}`);
    const actionPlan = await maybeApplyActionPlan({
      env,
      formName,
      eventBody: body,
      personId: personIdFrom(body),
      fetchImpl,
      headers,
      log,
      error,
    });
    return { ok: true, status: response.status, skipped: null, actionPlan };
  } catch {
    error('FUB events POST failed: network');
    return { ok: false, status: null, skipped: null, actionPlan: 'skipped' };
  }
}

async function maybeApplyActionPlan(input: {
  env: DeliverEnv;
  formName: string;
  eventBody: unknown;
  personId: number | null;
  fetchImpl: typeof fetch;
  headers: HeadersInit;
  log: (message: string) => void;
  error: (message: string) => void;
}): Promise<ActionPlanOutcome> {
  if (!plansEnabled(input.env)) {
    input.log('FUB action plan skipped: disabled');
    return 'disabled';
  }
  const planId = actionPlanIdFor(input.formName);
  if (planId == null) {
    input.log('FUB action plan skipped: no plan for this form');
    return 'none';
  }
  if (input.personId == null) {
    input.error('FUB action plan skipped: no person id');
    return 'skipped';
  }

  const owner = await personIsAssignedToDan({ ...input, personId: input.personId });
  if (owner !== 'dan') return 'skipped';

  let listed: number[] | null;
  try {
    const response = await input.fetchImpl(
      `${FUB_ACTION_PLANS_URL}?personId=${input.personId}&limit=100`,
      { method: 'GET', redirect: 'manual', headers: input.headers },
    );
    const body = await readJson(response);
    if (response.status < 200 || response.status >= 300) {
      input.error(`FUB action plan skipped: list status ${response.status}`);
      return 'skipped';
    }
    listed = attachedPlanIds(body);
  } catch {
    input.error('FUB action plan skipped: list failed');
    return 'skipped';
  }

  if (listed == null) {
    input.error('FUB action plan skipped: list unreadable');
    return 'skipped';
  }
  if (listed.includes(planId)) {
    input.log('FUB action plan skipped: already attached');
    return 'already-attached';
  }

  try {
    const response = await input.fetchImpl(FUB_ACTION_PLANS_URL, {
      method: 'POST',
      redirect: 'manual',
      headers: input.headers,
      body: JSON.stringify({ personId: input.personId, actionPlanId: planId }),
    });
    await response.arrayBuffer().catch(() => undefined);
    if (response.status === 204 || response.status < 200 || response.status >= 300) {
      input.error(`FUB action plan POST failed: status ${response.status}`);
      return 'skipped';
    }
    input.log(`FUB action plan applied: plan ${planId}`);
    return 'applied';
  } catch {
    input.error('FUB action plan POST failed: network');
    return 'skipped';
  }
}

async function personIsAssignedToDan(input: {
  eventBody: unknown;
  personId: number;
  fetchImpl: typeof fetch;
  headers: HeadersInit;
  error: (message: string) => void;
}): Promise<'dan' | 'other' | 'lookup-failed'> {
  const fromEvent = assignedUserIdOnEventPerson(input.eventBody);
  if (fromEvent !== undefined) {
    if (fromEvent !== DAN_ASSIGNED_USER_ID) {
      input.error('FUB action plan skipped: person not assigned to user 79');
      return 'other';
    }
    return 'dan';
  }

  try {
    const response = await input.fetchImpl(`${FUB_PEOPLE_URL}/${input.personId}`, {
      method: 'GET',
      redirect: 'manual',
      headers: input.headers,
    });
    const body = await readJson(response);
    if (response.status < 200 || response.status >= 300) {
      input.error(`FUB action plan skipped: owner status ${response.status}`);
      return 'lookup-failed';
    }
    const assigned = assignedUserIdOnRecord(body);
    if (assigned === undefined) {
      input.error('FUB action plan skipped: owner lookup failed');
      return 'lookup-failed';
    }
    if (assigned !== DAN_ASSIGNED_USER_ID) {
      input.error('FUB action plan skipped: person not assigned to user 79');
      return 'other';
    }
    return 'dan';
  } catch {
    input.error('FUB action plan skipped: owner lookup failed');
    return 'lookup-failed';
  }
}

/** A number or null when the events payload names an owner. Undefined when it does not. */
function assignedUserIdOnEventPerson(body: unknown): number | null | undefined {
  if (!body || typeof body !== 'object') return undefined;
  const person = (body as { person?: unknown }).person;
  if (!person || typeof person !== 'object' || !('assignedUserId' in person)) return undefined;
  return assignedUserIdOnRecord(person);
}

function assignedUserIdOnRecord(body: unknown): number | null | undefined {
  if (!body || typeof body !== 'object' || !('assignedUserId' in body)) return undefined;
  const value = (body as { assignedUserId?: unknown }).assignedUserId;
  if (value == null) return null;
  return positiveInt(value);
}

export function plansEnabled(env: DeliverEnv): boolean {
  return (env.FUB_ACTION_PLANS_ENABLED ?? '').trim().toLowerCase() !== 'false';
}

export function redactEvent(event: FubEvent, formName: string, plansOn = true): Record<string, unknown> {
  const tags = event.person.tags;
  const loggedTags = tags.filter(loggableTag);
  return {
    dryRun: true,
    form: safeFormName(formName),
    type: event.type,
    source: event.source,
    system: event.system,
    assignedUserId: event.person.assignedUserId,
    actionPlansEnabled: plansOn,
    actionPlanId: plansOn ? actionPlanIdFor(safeFormName(formName)) : null,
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

function fubHeaders(apiKey: string): HeadersInit {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    // Integration name. The event body's system field is the site domain.
    'X-System': 'danshelhamerhomes-netlify',
    Authorization: `Basic ${basicAuth(apiKey)}`,
  };
}

function basicAuth(apiKey: string): string {
  const bytes = new TextEncoder().encode(`${apiKey}:`);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text().catch(() => '');
  if (!text.trim()) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

function personIdFrom(body: unknown): number | null {
  if (!body || typeof body !== 'object') return null;
  const obj = body as Record<string, unknown>;
  const direct = positiveInt(obj.personId);
  if (direct != null) return direct;
  const person = obj.person;
  if (person && typeof person === 'object') return positiveInt((person as { id?: unknown }).id);
  return null;
}

function attachedPlanIds(body: unknown): number[] | null {
  if (!body || typeof body !== 'object') return null;
  const obj = body as Record<string, unknown>;
  const raw = obj.actionPlansPeople ?? obj.actionplanspeople;
  if (!Array.isArray(raw)) return null;
  const ids: number[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const id = positiveInt((item as { actionPlanId?: unknown }).actionPlanId);
    if (id != null) ids.push(id);
  }
  const meta = obj._metadata;
  if (meta && typeof meta === 'object') {
    const total = (meta as { total?: unknown }).total;
    if (typeof total === 'number' && total > raw.length) return null;
  }
  return ids;
}

function positiveInt(value: unknown): number | null {
  if (typeof value === 'number' && Number.isInteger(value) && value > 0) return value;
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const parsed = Number(value);
    return parsed > 0 ? parsed : null;
  }
  return null;
}
