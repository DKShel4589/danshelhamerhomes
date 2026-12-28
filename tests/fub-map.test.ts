/**
 * Mapping tests for the Follow Up Boss payload.
 * FUB_DRY_RUN defaults to true. Fetch is mocked or asserted unused.
 * Nothing in this file calls api.followupboss.com.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { clickTrackingScript, contentLeadScript, leadTrackingScript } from '../src/lib/analytics.ts';
import { deliverToFollowUpBoss, FUB_EVENTS_URL, loggableTag } from '../netlify/functions/submission-created/fub-deliver.ts';
import { actionPlanIdFor, DAN_ASSIGNED_USER_ID, FORM_EVENT_TYPES, FUB_SOURCE, FUB_SYSTEM, mapSubmission } from '../netlify/functions/submission-created/fub-map.ts';

process.env.FUB_DRY_RUN = 'true';
delete process.env.FUB_API_KEY;

const person = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  phone: '480-555-0100',
};

test('weekend-email is a Registration with the weekend list tag', () => {
  const event = mapSubmission({
    'form-name': 'weekend-email',
    name: person.name,
    email: person.email,
    community: 'eastmark',
    city: 'mesa',
    page_path: '/style-guide/',
    consent: 'Agreed to email',
  });
  assert.equal(event.type, 'Registration');
  assert.equal(event.source, 'danshelhamerhomes.com');
  assert.equal(event.system, 'danshelhamerhomes.com');
  assert.equal(event.source, FUB_SOURCE);
  assert.equal(event.system, FUB_SYSTEM);
  assert.equal(event.pageUrl, 'https://danshelhamerhomes.com/style-guide/');
  assert.equal(event.pageTitle, undefined);
  assert.equal(event.person.assignedUserId, DAN_ASSIGNED_USER_ID);
  assert.equal(event.person.firstName, 'Ada');
  assert.equal(event.person.lastName, 'Lovelace');
  assert.deepEqual(event.person.emails, [{ value: 'ada@example.com' }]);
  assert.equal(event.person.phones, undefined);
  assert.deepEqual(event.person.tags, [
    'source-danshelhamerhomes',
    'form-weekend-email',
    'newsletter-weekend-events',
    'community-eastmark',
    'city-mesa',
  ]);
  assert.equal(event.person.tags.includes('website-test'), false);
  assert.match(event.message, /Weekend events email/);
  assert.match(event.message, /Community: eastmark/);
  assert.match(event.message, /Page: \/style-guide\//);
  assert.equal(event.property, undefined);
  assert.equal(event.propertySearch, undefined);
});

test('home-value not sure sends both interest tags and the property address', () => {
  const event = mapSubmission({
    'form-name': 'home-value',
    ...person,
    'property-address': '1 Eastmark Way',
    community: 'eastmark',
    city: 'mesa',
    page_path: '/style-guide/',
    interest: 'Not sure yet',
    timeframe: 'Just curious',
  });
  assert.equal(event.type, 'Seller Inquiry');
  assert.equal(event.pageUrl, 'https://danshelhamerhomes.com/style-guide/');
  assert.deepEqual(event.property, { street: '1 Eastmark Way', city: 'Mesa', state: 'AZ' });
  assert.equal('addresses' in event.person, false);
  assert.ok(event.person.tags.includes('form-home-value'));
  assert.ok(event.person.tags.includes('interest-listing-cma'));
  assert.ok(event.person.tags.includes('interest-cash-offer'));
  assert.equal(event.person.tags.includes('newsletter-weekend-events'), false);
  assert.match(event.message, /1 Eastmark Way/);
  assert.match(event.message, /Not sure yet/);
});

test('home-value compare gets both interest tags and a personal analysis gets only the CMA tag', () => {
  const compare = mapSubmission({
    'form-name': 'home-value',
    interest: 'To compare a listing and a cash offer',
    email: 'ada@example.com',
  });
  assert.deepEqual(
    compare.person.tags.filter((tag) => tag.startsWith('interest-')),
    ['interest-listing-cma', 'interest-cash-offer'],
  );
  const cma = mapSubmission({
    'form-name': 'home-valuation',
    interest: 'A personal market analysis',
    email: 'ada@example.com',
  });
  assert.equal(cma.type, 'Seller Inquiry');
  assert.deepEqual(
    cma.person.tags.filter((tag) => tag.startsWith('interest-')),
    ['interest-listing-cma'],
  );
  assert.ok(cma.person.tags.includes('form-home-valuation'));
});

test('listing-alert includes propertySearch and a budget tag only when a range is given', () => {
  const ranged = mapSubmission({
    'form-name': 'listing-alert',
    ...person,
    community: 'las-sendas',
    city: 'mesa',
    'price-range': '$400,000 to $600,000',
    'weekend-email-optin': 'yes',
    page_path: '/style-guide/',
  });
  assert.equal(ranged.type, 'Property Inquiry');
  assert.equal(ranged.source, 'danshelhamerhomes.com');
  assert.equal(ranged.system, 'danshelhamerhomes.com');
  assert.equal(ranged.pageUrl, 'https://danshelhamerhomes.com/style-guide/');
  assert.deepEqual(ranged.propertySearch, {
    state: 'AZ',
    neighborhood: 'Las Sendas',
    city: 'Mesa',
    minPrice: 400000,
    maxPrice: 600000,
  });
  assert.ok(ranged.person.tags.includes('budget-400-600'));
  assert.ok(ranged.person.tags.includes('form-listing-alert'));
  assert.ok(ranged.person.tags.includes('community-las-sendas'));
  assert.ok(ranged.person.tags.includes('newsletter-weekend-events'));

  const unsure = mapSubmission({
    'form-name': 'listing-alert',
    email: 'ada@example.com',
    'price-range': 'Not sure',
    community: 'agritopia',
  });
  assert.equal(unsure.propertySearch, undefined);
  assert.equal(unsure.person.tags.some((tag) => tag.startsWith('budget-')), false);
  assert.equal(unsure.person.tags.includes('newsletter-weekend-events'), false);
});

test('price buckets map to budget tags', () => {
  const under = mapSubmission({ 'form-name': 'listing-alert', 'price-range': 'Under $400,000', email: 'a@example.com' });
  assert.equal(under.propertySearch?.maxPrice, 400000);
  assert.equal(under.propertySearch?.minPrice, undefined);
  assert.ok(under.person.tags.includes('budget-0-400'));

  const mid = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': '$600,000 to $900,000', email: 'a@example.com' });
  assert.equal(mid.type, 'Property Inquiry');
  assert.ok(mid.person.tags.includes('budget-600-900'));
  assert.ok(mid.person.tags.includes('form-buyer-criteria'));

  const top = mapSubmission({ 'form-name': 'listing-alert', 'price-range': '$900,000 or more', email: 'a@example.com' });
  assert.equal(top.propertySearch?.minPrice, 900000);
  assert.equal(top.propertySearch?.maxPrice, undefined);
  assert.ok(top.person.tags.includes('budget-900-plus'));
});

test('ask-dan and tour are separate General Inquiry forms', () => {
  const ask = mapSubmission({
    'form-name': 'ask-dan',
    ...person,
    topic: 'A question about Eastmark',
    community: 'cadence-at-gateway',
    city: 'mesa',
    message: 'Is there a park nearby?',
  });
  assert.equal(ask.type, 'General Inquiry');
  assert.deepEqual(
    ask.person.tags.filter((tag) => tag.startsWith('form-')),
    ['form-ask-dan'],
  );
  assert.ok(ask.person.tags.includes('community-cadence-at-gateway'));

  const tour = mapSubmission({
    'form-name': 'tour',
    ...person,
    topic: 'A community tour of Harvest Queen Creek',
    community: 'harvest-queen-creek',
    city: 'queen-creek',
  });
  assert.equal(tour.type, 'General Inquiry');
  assert.ok(tour.person.tags.includes('form-tour'));
  assert.equal(tour.person.tags.includes('form-ask-dan'), false);
  assert.ok(tour.person.tags.includes('city-queen-creek'));
  assert.equal(tour.person.firstName, 'Ada');
  assert.equal(tour.person.lastName, 'Lovelace');
});

test('a single name omits lastName and a three-part name keeps the rest', () => {
  const single = mapSubmission({ 'form-name': 'contact', name: 'Madonna', email: 'm@example.com' });
  assert.equal(single.person.firstName, 'Madonna');
  assert.equal(single.person.lastName, undefined);
  const triple = mapSubmission({ 'form-name': 'contact', name: 'Mary Ann Smith', email: 'm@example.com' });
  assert.equal(triple.person.firstName, 'Mary');
  assert.equal(triple.person.lastName, 'Ann Smith');
});

test('relocation-guide stays in the map even without a form component', () => {
  const event = mapSubmission({
    'form-name': 'relocation-guide',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    guide: 'east-valley-comparison',
    community: 'events-hub',
    'weekend-email-optin': 'yes',
  });
  assert.equal(event.type, 'Registration');
  assert.ok(event.person.tags.includes('form-relocation-guide'));
  assert.ok(event.person.tags.includes('guide-east-valley-comparison'));
  assert.ok(event.person.tags.includes('newsletter-weekend-events'));
  assert.ok(event.person.tags.includes('community-events-hub'));
});

test('existing forms keep a sensible event type and form-<name> tag', () => {
  const cases: Array<[string, string, string]> = [
    ['contact', 'General Inquiry', 'form-contact'],
    ['cash-offer', 'Seller Inquiry', 'form-cash-offer'],
    ['home-valuation', 'Seller Inquiry', 'form-home-valuation'],
    ['buyer-criteria', 'Property Inquiry', 'form-buyer-criteria'],
    ['investment-inquiry', 'General Inquiry', 'form-investment-inquiry'],
    ['newsletter', 'Registration', 'form-newsletter'],
    ['assumable-alert', 'Registration', 'form-assumable-alert'],
    ['incentives-updates', 'Registration', 'form-incentives-updates'],
    ['eastvalley-updates-gilbert', 'Registration', 'form-eastvalley-updates-gilbert'],
    ['eastvalley-updates-chandler', 'Registration', 'form-eastvalley-updates-chandler'],
    ['eastvalley-updates-queen-creek', 'Registration', 'form-eastvalley-updates-queen-creek'],
    ['eastvalley-updates-apache-junction', 'Registration', 'form-eastvalley-updates-apache-junction'],
  ];
  for (const [formName, type, tag] of cases) {
    const event = mapSubmission({ 'form-name': formName, email: 'ada@example.com', name: 'Ada Lovelace' });
    assert.equal(event.type, type, formName);
    assert.ok(event.person.tags.includes(tag), formName);
    assert.equal(event.person.assignedUserId, 79);
    assert.ok(event.person.tags.includes('source-danshelhamerhomes'), formName);
    assert.equal(event.person.tags.includes('website-test'), false, formName);
    assert.equal(event.person.tags.includes('newsletter-weekend-events'), false, formName);
  }
});

test('cash-offer is tagged as a cash-offer interest and keeps the address on property', () => {
  const event = mapSubmission({
    'form-name': 'cash-offer',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    phone: '480-555-0100',
    city: 'Queen Creek',
    'property-address': '10 Rittenhouse Rd',
  });
  assert.equal(event.type, 'Seller Inquiry');
  assert.deepEqual(event.property, { street: '10 Rittenhouse Rd', city: 'Queen Creek', state: 'AZ' });
  assert.ok(event.person.tags.includes('interest-cash-offer'));
  assert.ok(event.person.tags.includes('city-queen-creek'));
  assert.equal(event.person.tags.includes('interest-listing-cma'), false);
});

test('buyer city checkboxes become one tag each', () => {
  const event = mapSubmission({
    'form-name': 'buyer-criteria',
    email: 'ada@example.com',
    cities: ['Mesa', 'Queen Creek'],
    'price-range': 'Under $400,000',
  });
  assert.ok(event.person.tags.includes('city-mesa'));
  assert.ok(event.person.tags.includes('city-queen-creek'));
  assert.ok(event.person.tags.includes('budget-0-400'));
});

test('legacy submission payload uses payload.form_name when data omits it', () => {
  const event = mapSubmission({
    payload: {
      form_name: 'newsletter',
      data: { name: 'Ada Lovelace', email: 'ada@example.com' },
    },
  });
  assert.equal(event.type, 'Registration');
  assert.ok(event.person.tags.includes('form-newsletter'));
});

test('pageUrl is the full site URL and an existing pageUrl or pageTitle is kept', () => {
  const relative = mapSubmission({
    'form-name': 'contact',
    email: 'ada@example.com',
    page_path: 'communities/mesa/',
  });
  assert.equal(relative.source, 'danshelhamerhomes.com');
  assert.equal(relative.system, 'danshelhamerhomes.com');
  assert.equal(relative.pageUrl, 'https://danshelhamerhomes.com/communities/mesa/');
  assert.equal(relative.pageTitle, undefined);
  assert.equal(relative.message.includes('pageTitle'), false);
  assert.equal(relative.message.includes('https://danshelhamerhomes.com/communities/mesa/'), false);
  assert.match(relative.message, /Page: communities\/mesa\//);

  const home = mapSubmission({ 'form-name': 'contact', email: 'ada@example.com', page_path: '/' });
  assert.equal(home.pageUrl, 'https://danshelhamerhomes.com/');

  const titled = mapSubmission({
    'form-name': 'contact',
    email: 'ada@example.com',
    page_path: '/contact/',
    page_title: 'Contact Dan Shelhamer',
  });
  assert.equal(titled.pageUrl, 'https://danshelhamerhomes.com/contact/');
  assert.equal(titled.pageTitle, 'Contact Dan Shelhamer');
  assert.equal(titled.message.includes('Contact Dan Shelhamer'), false);

  const preset = mapSubmission({
    'form-name': 'contact',
    email: 'ada@example.com',
    pageUrl: 'https://danshelhamerhomes.com/already/',
    page_path: '/contact/',
    pageTitle: 'Already titled',
  });
  assert.equal(preset.pageUrl, 'https://danshelhamerhomes.com/already/');
  assert.equal(preset.pageTitle, 'Already titled');
  assert.equal(preset.source, 'danshelhamerhomes.com');
  assert.equal(preset.system, 'danshelhamerhomes.com');

  const missing = mapSubmission({ 'form-name': 'contact', email: 'ada@example.com' });
  assert.equal(missing.pageUrl, undefined);
  assert.equal(missing.pageTitle, undefined);
  assert.equal(missing.source, 'danshelhamerhomes.com');
  assert.equal(missing.system, 'danshelhamerhomes.com');
});

test('events POST sends source, system, and pageUrl and keeps the X-System header', async () => {
  const seen: Array<{ url: string; headers: Headers; body: Record<string, unknown> }> = [];
  const result = await deliverToFollowUpBoss(
    {
      'form-name': 'contact',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      page_path: '/contact/',
      pageTitle: 'Contact Dan Shelhamer',
    },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    {
      fetch: async (url, init) => {
        seen.push({
          url: String(url),
          headers: new Headers(init?.headers),
          body: JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>,
        });
        return new Response(JSON.stringify({ personId: 9 }), { status: 201 });
      },
      log: () => undefined,
      error: () => undefined,
    },
  );
  assert.equal(result.ok, true);
  assert.equal(seen.length, 1);
  assert.equal(seen[0].url, FUB_EVENTS_URL);
  assert.equal(seen[0].body.source, 'danshelhamerhomes.com');
  assert.equal(seen[0].body.system, 'danshelhamerhomes.com');
  assert.equal(seen[0].body.pageUrl, 'https://danshelhamerhomes.com/contact/');
  assert.equal(seen[0].body.pageTitle, 'Contact Dan Shelhamer');
  assert.equal(seen[0].headers.get('X-System'), 'danshelhamerhomes-netlify');
  assert.equal(seen[0].headers.get('Authorization'), `Basic ${btoa('test-key-not-real:')}`);
  assert.equal(JSON.stringify(seen[0].body).includes('test-key'), false);
});

test('dry run logs no personal data and does not call fetch', async () => {
  let called = false;
  const logs: string[] = [];
  const result = await deliverToFollowUpBoss(
    {
      'form-name': 'home-value',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      phone: '480-555-0100',
      'property-address': '1 Eastmark Way',
      community: 'eastmark',
      city: 'mesa',
      interest: 'Not sure yet',
      page_path: '/style-guide/',
    },
    { FUB_DRY_RUN: 'true', FUB_API_KEY: 'test-key-not-real' },
    {
      fetch: async () => {
        called = true;
        throw new Error('live call');
      },
      log: (message) => logs.push(message),
      error: (message) => logs.push(message),
    },
  );
  assert.equal(called, false);
  assert.equal(result.skipped, 'dry-run');
  const logged = logs.join('\n');
  assert.equal(logged.includes('ada@example.com'), false);
  assert.equal(logged.includes('Ada'), false);
  assert.equal(logged.includes('480-555-0100'), false);
  assert.equal(logged.includes('Eastmark Way'), false);
  assert.equal(logged.includes('test-key'), false);
  assert.match(logged, /"type":"Seller Inquiry"/);
  assert.match(logged, /community-eastmark/);
  assert.match(logged, /"assignedUserId":79/);
});

test('a phone stuffed into a city field is not written to the dry-run log', async () => {
  const logs: string[] = [];
  await deliverToFollowUpBoss(
    { 'form-name': 'contact', email: 'ada@example.com', city: '480-555-0199' },
    { FUB_DRY_RUN: 'true' },
    { log: (message) => logs.push(message) },
  );
  assert.equal(logs.join('\n').includes('480'), false);
  assert.equal(loggableTag('city-480-555-0199'), false);
  assert.equal(loggableTag('community-not-a-real-place'), false);
});

test('a real send uses the mock fetch and treats 204 and non-2xx as failures', async () => {
  const seen: Array<{ url: string; headers: Headers }> = [];
  async function post(status: number) {
    return deliverToFollowUpBoss(
      { 'form-name': 'contact', name: 'Ada Lovelace', email: 'ada@example.com' },
      { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
      {
        fetch: async (url, init) => {
          seen.push({ url: String(url), headers: new Headers(init?.headers) });
          return new Response(null, { status });
        },
        log: () => undefined,
        error: () => undefined,
      },
    );
  }

  const created = await post(201);
  assert.equal(created.ok, true);
  assert.equal(created.status, 201);
  assert.equal(seen[0].url, FUB_EVENTS_URL);
  assert.equal(seen[0].headers.get('Accept'), 'application/json');
  assert.equal(seen[0].headers.get('Content-Type'), 'application/json');
  assert.equal(seen[0].headers.get('X-System'), 'danshelhamerhomes-netlify');
  assert.equal(seen[0].headers.get('X-System-Key'), null);
  assert.equal(seen[0].headers.get('Authorization'), `Basic ${btoa('test-key-not-real:')}`);

  const ignored = await post(204);
  assert.equal(ignored.ok, false);
  assert.equal(ignored.status, 204);

  const failed = await post(500);
  assert.equal(failed.ok, false);
  assert.equal(failed.status, 500);
});

test('an unset API key logs a skip, does not call fetch, and does not throw', async () => {
  const logs: string[] = [];
  let called = false;
  const missing = await deliverToFollowUpBoss(
    {
      'form-name': 'contact',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      phone: '480-555-0100',
    },
    { FUB_DRY_RUN: 'false' },
    {
      fetch: async () => {
        called = true;
        throw new Error('live call');
      },
      log: (message) => logs.push(message),
      error: (message) => logs.push(message),
    },
  );
  assert.equal(called, false);
  assert.equal(missing.skipped, 'missing-key');
  assert.equal(missing.ok, false);
  const logged = logs.join('\n');
  assert.equal(logged, 'FUB submission skipped: FUB_API_KEY is not set');
  assert.equal(logged.includes('ada@example.com'), false);
  assert.equal(logged.includes('Ada'), false);
  assert.equal(logged.includes('480'), false);

  const network = await deliverToFollowUpBoss(
    { 'form-name': 'contact', email: 'ada@example.com' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    {
      fetch: async () => {
        throw new Error('socket hang up');
      },
      error: () => undefined,
    },
  );
  assert.equal(network.ok, false);
  assert.equal(network.status, null);
});

test('the submission handler dry-run path does not call fetch', async () => {
  process.env.FUB_DRY_RUN = 'true';
  delete process.env.FUB_API_KEY;
  const original = globalThis.fetch;
  const originalLog = console.log;
  const originalError = console.error;
  let called = false;
  globalThis.fetch = (async () => {
    called = true;
    throw new Error('live call');
  }) as typeof fetch;
  console.log = () => undefined;
  console.error = () => undefined;
  try {
    const { default: handler } = await import('../netlify/functions/submission-created/index.mts');
    await handler.formSubmitted({
      data: {
        'form-name': 'weekend-email',
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        community: 'blossom-rock',
        city: 'apache-junction',
      },
    });
    assert.equal(called, false);
  } finally {
    globalThis.fetch = original;
    console.log = originalLog;
    console.error = originalError;
    process.env.FUB_DRY_RUN = 'true';
    delete process.env.FUB_API_KEY;
  }
});

test('action plan ids match the approved form map', () => {
  const expected: Record<string, number | null> = {
    'home-value': 5,
    'home-valuation': 5,
    'listing-alert': 3,
    'buyer-criteria': 3,
    tour: 3,
    'relocation-guide': 3,
    'weekend-email': null,
    newsletter: null,
    'assumable-alert': null,
    'ask-dan': null,
    contact: null,
    'cash-offer': null,
    'investment-inquiry': null,
  };
  for (const [formName, planId] of Object.entries(expected)) {
    assert.equal(actionPlanIdFor(formName), planId, formName);
    const event = mapSubmission({
      'form-name': formName,
      email: 'ada@example.com',
      interest: 'To compare a listing and a cash offer',
    });
    assert.ok(event.person.tags.includes('source-danshelhamerhomes'), formName);
    assert.equal(event.person.tags.includes('website-test'), false, formName);
  }
  for (const formName of Object.keys(FORM_EVENT_TYPES)) {
    assert.equal(mapSubmission({ 'form-name': formName, email: 'a@example.com' }).person.tags.includes('website-test'), false);
  }
  assert.equal(actionPlanIdFor('market-report'), null);
});

test('action plans apply once when enabled and skip when the kill switch is off', async () => {
  const calls: Array<{ url: string; method: string; body: string }> = [];
  const logs: string[] = [];
  const fetchImpl: typeof fetch = async (url, init) => {
    const method = init?.method ?? 'GET';
    const body = typeof init?.body === 'string' ? init.body : '';
    calls.push({ url: String(url), method, body });
    if (String(url).includes('/v1/events')) {
      return new Response(JSON.stringify({ personId: 42, person: { id: 42, assignedUserId: 79 } }), { status: 201 });
    }
    if (method === 'GET') {
      return new Response(JSON.stringify({ actionPlansPeople: [], _metadata: { total: 0 } }), { status: 200 });
    }
    return new Response('{}', { status: 201 });
  };

  const applied = await deliverToFollowUpBoss(
    { 'form-name': 'home-value', email: 'ada@example.com', interest: 'Not sure yet' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    { fetch: fetchImpl, log: (message) => logs.push(message), error: (message) => logs.push(message) },
  );
  assert.equal(applied.actionPlan, 'applied');
  const planPosts = calls.filter((call) => call.method === 'POST' && call.url.includes('actionPlansPeople'));
  assert.equal(planPosts.length, 1);
  assert.equal(planPosts[0].body, JSON.stringify({ personId: 42, actionPlanId: 5 }));
  assert.equal(calls.filter((call) => call.method === 'GET').length, 1);
  assert.equal(logs.join('\n').includes('ada@example.com'), false);
  assert.match(logs.join('\n'), /FUB action plan applied: plan 5/);

  calls.length = 0;
  const buyer = await deliverToFollowUpBoss(
    { 'form-name': 'buyer-criteria', email: 'ada@example.com' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    { fetch: fetchImpl, log: () => undefined, error: () => undefined },
  );
  assert.equal(buyer.actionPlan, 'applied');
  assert.equal(calls.filter((call) => call.method === 'POST' && call.url.includes('actionPlansPeople')).length, 1);
  assert.match(calls.find((call) => call.method === 'POST' && call.url.includes('actionPlansPeople'))?.body ?? '', /"actionPlanId":3/);

  calls.length = 0;
  const valuation = await deliverToFollowUpBoss(
    { 'form-name': 'home-valuation', email: 'ada@example.com', interest: 'To compare a listing and a cash offer' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    { fetch: fetchImpl, log: () => undefined, error: () => undefined },
  );
  assert.equal(valuation.actionPlan, 'applied');
  const valuationPosts = calls.filter((call) => call.method === 'POST' && call.url.includes('actionPlansPeople'));
  assert.equal(valuationPosts.length, 1);
  assert.match(valuationPosts[0].body, /"actionPlanId":5/);

  calls.length = 0;
  const off = await deliverToFollowUpBoss(
    { 'form-name': 'home-valuation', email: 'ada@example.com', interest: 'To compare a listing and a cash offer' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real', FUB_ACTION_PLANS_ENABLED: 'false' },
    { fetch: fetchImpl, log: (message) => logs.push(message), error: () => undefined },
  );
  assert.equal(off.actionPlan, 'disabled');
  assert.equal(calls.some((call) => call.url.includes('actionPlansPeople')), false);
  assert.equal(calls.filter((call) => call.url.includes('/v1/events')).length, 1);
});

test('a plan already on the person, a failed list, a 204, or a missing person id does not POST a plan', async () => {
  async function run(eventsStatus: number, eventsBody: string, list?: { status: number; body: string }) {
    const calls: string[] = [];
    const logs: string[] = [];
    const result = await deliverToFollowUpBoss(
      { 'form-name': 'listing-alert', email: 'ada@example.com' },
      { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
      {
        fetch: async (url, init) => {
          const method = init?.method ?? 'GET';
          calls.push(`${method} ${String(url).split('?')[0]}`);
          if (String(url).includes('/v1/events')) {
            return new Response(eventsStatus === 204 ? null : eventsBody, { status: eventsStatus });
          }
          if (String(url).includes('/v1/people/')) {
            return new Response(JSON.stringify({ id: 7, assignedUserId: 79 }), { status: 200 });
          }
          if (method === 'GET') return new Response(list?.body ?? '', { status: list?.status ?? 500 });
          return new Response('{}', { status: 201 });
        },
        log: (message) => logs.push(message),
        error: (message) => logs.push(message),
      },
    );
    return { result, calls, logs: logs.join('\n') };
  }

  const attached = await run(201, JSON.stringify({ personId: 7 }), {
    status: 200,
    body: JSON.stringify({ actionPlansPeople: [{ actionPlanId: 3, status: 'Finished' }], _metadata: { total: 1 } }),
  });
  assert.equal(attached.result.actionPlan, 'already-attached');
  assert.equal(attached.calls.some((call) => call.startsWith('POST') && call.includes('actionPlansPeople')), false);
  assert.match(attached.logs, /already attached/);
  assert.equal(attached.logs.includes('ada@example.com'), false);

  const listFailed = await run(201, JSON.stringify({ person: { id: 7 } }), { status: 500, body: '' });
  assert.equal(listFailed.result.actionPlan, 'skipped');
  assert.equal(listFailed.calls.filter((call) => call.startsWith('POST')).length, 1);
  assert.match(listFailed.logs, /list status 500/);

  const listDown = await run(201, JSON.stringify({ personId: 7 }), { status: 200, body: 'not-json' });
  assert.equal(listDown.result.actionPlan, 'skipped');
  assert.match(listDown.logs, /list unreadable/);

  const ignored = await run(204, '');
  assert.equal(ignored.result.ok, false);
  assert.equal(ignored.result.status, 204);
  assert.equal(ignored.calls.length, 1);

  const noPerson = await run(201, '{}');
  assert.equal(noPerson.result.ok, true);
  assert.equal(noPerson.result.actionPlan, 'skipped');
  assert.match(noPerson.logs, /no person id/);
  assert.equal(noPerson.calls.length, 1);

  const noPlan = await deliverToFollowUpBoss(
    { 'form-name': 'weekend-email', email: 'ada@example.com' },
    { FUB_DRY_RUN: 'false', FUB_API_KEY: 'test-key-not-real' },
    {
      fetch: async () => new Response(JSON.stringify({ personId: 7 }), { status: 201 }),
      log: () => undefined,
      error: () => undefined,
    },
  );
  assert.equal(noPlan.actionPlan, 'none');
});

test('an action plan is applied only when the person is assigned to Dan', async () => {
  const key = 'test-key-not-real';

  async function run(eventsBody: unknown, people?: { status: number; body: string; throw?: boolean }) {
    const calls: string[] = [];
    const logs: string[] = [];
    const result = await deliverToFollowUpBoss(
      { 'form-name': 'home-value', email: 'ada@example.com' },
      { FUB_DRY_RUN: 'false', FUB_API_KEY: key },
      {
        fetch: async (url, init) => {
          const method = init?.method ?? 'GET';
          const target = String(url).split('?')[0];
          calls.push(`${method} ${target}`);
          if (target.endsWith('/v1/events')) return new Response(JSON.stringify(eventsBody), { status: 201 });
          if (target.includes('/v1/people/')) {
            if (people?.throw) throw new Error('socket hang up');
            return new Response(people?.body ?? '', { status: people?.status ?? 200 });
          }
          if (method === 'GET') {
            return new Response(JSON.stringify({ actionPlansPeople: [], _metadata: { total: 0 } }), { status: 200 });
          }
          return new Response('{}', { status: 201 });
        },
        log: (message) => logs.push(message),
        error: (message) => logs.push(message),
      },
    );
    return { result, calls, logs: logs.join('\n') };
  }

  const danOnEvent = await run({ personId: 42, person: { id: 42, assignedUserId: 79 } });
  assert.equal(danOnEvent.result.actionPlan, 'applied');
  assert.equal(danOnEvent.calls.filter((call) => call.startsWith('POST') && call.includes('actionPlansPeople')).length, 1);
  assert.equal(danOnEvent.calls.some((call) => call.includes('/v1/people/')), false);
  assert.equal(danOnEvent.logs.includes(key), false);
  assert.equal(danOnEvent.logs.includes('ada@example.com'), false);

  const danOnLookup = await run({ personId: 42 }, { status: 200, body: JSON.stringify({ id: 42, assignedUserId: 79 }) });
  assert.equal(danOnLookup.result.actionPlan, 'applied');
  assert.equal(danOnLookup.calls.filter((call) => call.startsWith('GET') && call.includes('/v1/people/')).length, 1);

  const someoneElse = await run({ personId: 42, person: { id: 42, assignedUserId: 12 } });
  assert.equal(someoneElse.result.ok, true);
  assert.equal(someoneElse.result.actionPlan, 'skipped');
  assert.match(someoneElse.logs, /person not assigned to user 79/);
  assert.equal(someoneElse.calls.some((call) => call.includes('actionPlansPeople')), false);
  assert.equal(someoneElse.logs.includes(key), false);

  const unassigned = await run({ personId: 42, person: { id: 42, assignedUserId: null } });
  assert.equal(unassigned.result.actionPlan, 'skipped');
  assert.match(unassigned.logs, /person not assigned to user 79/);
  assert.equal(unassigned.calls.some((call) => call.includes('actionPlansPeople')), false);

  const pond = await run({ personId: 42 }, { status: 200, body: JSON.stringify({ id: 42, assignedUserId: 15 }) });
  assert.equal(pond.result.actionPlan, 'skipped');
  assert.match(pond.logs, /person not assigned to user 79/);
  assert.equal(pond.calls.some((call) => call.includes('actionPlansPeople')), false);

  const lookupFailed = await run({ personId: 42 }, { status: 500, body: '' });
  assert.equal(lookupFailed.result.actionPlan, 'skipped');
  assert.match(lookupFailed.logs, /owner status 500/);
  assert.equal(lookupFailed.calls.some((call) => call.includes('actionPlansPeople')), false);
  assert.equal(lookupFailed.logs.includes(key), false);

  const lookupDown = await run({ personId: 42 }, { status: 200, body: '', throw: true });
  assert.equal(lookupDown.result.actionPlan, 'skipped');
  assert.match(lookupDown.logs, /owner lookup failed/);
  assert.equal(lookupDown.calls.some((call) => call.includes('actionPlansPeople')), false);
});

test('generate_lead script is valid and carries the extra parameters', () => {
  new Function(leadTrackingScript);
  assert.match(leadTrackingScript, /form_type/);
  assert.match(leadTrackingScript, /community/);
  assert.match(leadTrackingScript, /page_path/);
  assert.match(leadTrackingScript, /generate_lead/);
  assert.match(leadTrackingScript, /dshTrackLeadForm/);
  assert.equal(leadTrackingScript.includes('email'), false);
  new Function(contentLeadScript);
  assert.match(contentLeadScript, /dshTrackLeadForm/);
  assert.equal(contentLeadScript.includes('email'), false);
});

test('buyer page price labels map, and older buckets still map', () => {
  const under = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': 'Under $300,000', email: 'a@example.com' });
  assert.equal(under.propertySearch?.maxPrice, 300000);
  assert.equal(under.propertySearch?.minPrice, undefined);
  assert.ok(under.person.tags.includes('budget-0-300'));

  const low = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': '$300,000 to $500,000', email: 'a@example.com' });
  assert.equal(low.propertySearch?.minPrice, 300000);
  assert.equal(low.propertySearch?.maxPrice, 500000);
  assert.ok(low.person.tags.includes('budget-300-500'));

  const mid = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': '$500,000 to $750,000', email: 'a@example.com' });
  assert.ok(mid.person.tags.includes('budget-500-750'));

  const high = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': '$750,000 to $1 million', email: 'a@example.com' });
  assert.equal(high.propertySearch?.minPrice, 750000);
  assert.equal(high.propertySearch?.maxPrice, 1000000);
  assert.ok(high.person.tags.includes('budget-750-1000'));

  const plus = mapSubmission({
    'form-name': 'buyer-criteria',
    'price-range': '$1 million+',
    email: 'a@example.com',
    name: 'Ada',
    areas: 'Eastmark, Gilbert',
    timing: 'Within 3 months',
  });
  assert.equal(plus.type, 'Property Inquiry');
  assert.equal(plus.propertySearch?.minPrice, 1000000);
  assert.equal(plus.propertySearch?.maxPrice, undefined);
  assert.ok(plus.person.tags.includes('budget-1000-plus'));
  assert.ok(plus.person.tags.includes('form-buyer-criteria'));
  assert.ok(plus.person.tags.includes('city-eastmark'));
  assert.ok(plus.person.tags.includes('city-gilbert'));
  assert.match(plus.message, /Within 3 months/);
  assert.match(plus.message, /Eastmark/);
  assert.equal(plus.person.lastName, undefined);

  const exploring = mapSubmission({ 'form-name': 'buyer-criteria', 'price-range': 'Still exploring', email: 'a@example.com' });
  assert.equal(exploring.propertySearch, undefined);
  assert.equal(exploring.person.tags.some((tag) => tag.startsWith('budget-')), false);
});

test('click tracking script is valid and sends no personal fields', () => {
  new Function(clickTrackingScript);
  assert.match(clickTrackingScript, /consultation_click|data-track/);
  assert.match(clickTrackingScript, /pathway_name/);
  assert.match(clickTrackingScript, /page_path/);
  assert.match(clickTrackingScript, /cta_location/);
  assert.equal(clickTrackingScript.includes('email'), false);
  assert.equal(clickTrackingScript.includes('phone'), false);
});
