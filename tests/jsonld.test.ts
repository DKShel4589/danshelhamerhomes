/**
 * Parses JSON-LD from the built site. Run `npm run build` first.
 * Also checks the community guides: canonicals, breadcrumbs, the ARMLS line, and the sitemap.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { sellerFaqs } from '../src/data/seller-faq.ts';

const dist = path.join(process.cwd(), 'dist');
const SOURCE =
  'Based on information from the Arizona Regional Multiple Listing Service for the period December 7, 2025 through December 7, 2026.';

const guides = [
  { slug: 'eastmark', name: 'Eastmark', city: 'Mesa', citySlug: 'mesa', cityHref: '/communities/mesa/', armls: true },
  { slug: 'las-sendas', name: 'Las Sendas', city: 'Mesa', citySlug: 'mesa', cityHref: '/communities/mesa/', armls: true },
  { slug: 'mountain-bridge', name: 'Mountain Bridge', city: 'Mesa', citySlug: 'mesa', cityHref: '/communities/mesa/', armls: false },
  { slug: 'cadence-at-gateway', name: 'Cadence at Gateway', city: 'Mesa', citySlug: 'mesa', cityHref: '/communities/mesa/', armls: true },
  { slug: 'agritopia', name: 'Agritopia', city: 'Gilbert', citySlug: 'gilbert', cityHref: '/communities/gilbert/', armls: true },
  { slug: 'power-ranch', name: 'Power Ranch', city: 'Gilbert', citySlug: 'gilbert', cityHref: '/communities/gilbert/', armls: false },
  { slug: 'harvest-queen-creek', name: 'Harvest Queen Creek', city: 'Queen Creek', citySlug: 'queen-creek', cityHref: null, armls: false },
  { slug: 'blossom-rock', name: 'Blossom Rock', city: 'Apache Junction', citySlug: 'apache-junction', cityHref: '/communities/apache-junction/', armls: false },
  {
    slug: 'radiance-at-superstition-vistas',
    name: 'Radiance at Superstition Vistas',
    city: 'Apache Junction',
    citySlug: 'apache-junction',
    cityHref: '/communities/apache-junction/',
    armls: false,
  },
  {
    slug: 'ocotillo',
    name: 'Ocotillo',
    city: 'Chandler',
    citySlug: 'chandler',
    cityHref: '/communities/chandler/',
    armls: true,
    source:
      'Based on information from the Arizona Regional Multiple Listing Service for the period January 2, 2026 through January 2, 2027.',
  },
  {
    slug: 'fulton-ranch',
    name: 'Fulton Ranch',
    city: 'Chandler',
    citySlug: 'chandler',
    cityHref: '/communities/chandler/',
    armls: true,
    source:
      'Based on information from the Arizona Regional Multiple Listing Service for the period January 2, 2026 through January 2, 2027.',
  },
];

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

function jsonLdBlocks(html: string): unknown[] {
  const blocks = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  return [...blocks].map((match) => JSON.parse(match[1]));
}

test('dist exists', () => {
  assert.ok(fs.existsSync(dist), 'Run npm run build before tests/jsonld.test.ts');
});

test('every built page has parseable JSON-LD', () => {
  const files = walk(dist).filter((file) => file.endsWith('.html'));
  assert.ok(files.length > 10, 'expected the built site to include HTML pages');
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes('<main')) continue;
    const blocks = jsonLdBlocks(html);
    assert.ok(blocks.length > 0, `${path.relative(dist, file)} has no JSON-LD`);
    for (const block of blocks) {
      assert.equal(typeof block, 'object');
      assert.ok(block);
      const record = block as Record<string, unknown>;
      assert.ok(record['@context'] || record['@type'] || record['@graph'], path.relative(dist, file));
    }
  }
});

test('community guides and the Mesa hub', () => {
  const sitemapFiles = walk(dist).filter((file) => file.endsWith('.xml') && path.basename(file).startsWith('sitemap'));
  const sitemap = sitemapFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n');

  for (const guide of guides) {
    const file = path.join(dist, 'communities', guide.slug, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const blocks = jsonLdBlocks(html);
    const graph = blocks.flatMap((block) => {
      const record = block as { '@graph'?: unknown[]; '@type'?: string };
      return record['@graph'] ?? [record];
    }) as Record<string, unknown>[];

    if (guide.armls) {
      const source = 'source' in guide && guide.source ? guide.source : SOURCE;
      assert.ok(html.includes(source), `${guide.slug} is missing the ARMLS source line`);
      assert.equal(html.includes(`${source} Data deemed reliable`), false);
    } else {
      assert.equal(html.includes('Arizona Regional Multiple Listing Service'), false, `${guide.slug} still has ARMLS stats`);
    }
    assert.match(html, new RegExp(`rel="canonical" href="https://danshelhamerhomes.com/communities/${guide.slug}/"`));
    assert.equal(html.includes('—'), false, `${guide.slug} contains an em dash`);
    assert.equal(html.includes('[Dan to confirm'), false);
    assert.equal(html.includes('[TBD'), false);
    assert.equal(html.includes('[Map block'), false);
    assert.equal(html.includes('BUILD NOTES'), false);
    assert.match(html, new RegExp(`name="community" value="${guide.slug}"`));
    assert.match(html, new RegExp(`name="city" value="${guide.citySlug}"`));

    const crumb = html.match(/<nav class="crumb"[\s\S]*?<\/nav>/);
    assert.ok(crumb, `${guide.slug} breadcrumb`);
    const expectedNames = guide.cityHref
      ? ['Home', 'Communities', guide.city, guide.name]
      : ['Home', 'Communities', guide.name];
    assert.match(crumb[0], /Home/);
    assert.match(crumb[0], /Communities/);
    if (guide.cityHref) {
      assert.match(crumb[0], new RegExp(`href="${guide.cityHref}"`));
    } else {
      assert.equal((crumb[0].match(/<a /g) || []).length, 2, `${guide.slug} crumb has no city link`);
      assert.match(crumb[0], new RegExp(`<span>${guide.name}</span>`));
      const related = html.match(/<section class="guide-section" id="related">[\s\S]*?<\/section>/);
      assert.ok(related, `${guide.slug} related links`);
      assert.doesNotMatch(related[0], /href="\/communities\/(gilbert|queen-creek|apache-junction)\/"/);
    }

    const breadcrumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
    assert.ok(breadcrumbs, `${guide.slug} BreadcrumbList`);
    const items = breadcrumbs.itemListElement as { position: number; name: string; item?: string }[];
    assert.deepEqual(
      items.map((item) => item.name),
      expectedNames,
    );
    assert.equal(items[0].item, 'https://danshelhamerhomes.com/');
    assert.equal(items[1].item, 'https://danshelhamerhomes.com/communities/');
    assert.equal(items.at(-1)?.item, `https://danshelhamerhomes.com/communities/${guide.slug}/`);
    if (guide.cityHref) {
      assert.equal(items[2].item, `https://danshelhamerhomes.com${guide.cityHref}`);
    }
    assert.ok(graph.some((node) => node['@type'] === 'FAQPage'));
    assert.ok(graph.some((node) => node['@type'] === 'WebPage'));
    assert.ok(sitemap.includes(`https://danshelhamerhomes.com/communities/${guide.slug}/`));
  }

  const mesa = fs.readFileSync(path.join(dist, 'communities', 'mesa', 'index.html'), 'utf8');
  const mesaBlocks = jsonLdBlocks(mesa);
  assert.ok(mesaBlocks.length > 0);
  assert.match(mesa, /href="\/communities\/eastmark\/"/);
  assert.match(mesa, /href="\/communities\/las-sendas\/"/);
  assert.match(mesa, /href="\/communities\/cadence-at-gateway\/"/);
  assert.match(mesa, /rel="canonical" href="https:\/\/danshelhamerhomes.com\/communities\/mesa\/"/);
  assert.ok(sitemap.includes('https://danshelhamerhomes.com/communities/mesa/'));
  for (const slug of [
    'gilbert',
    'chandler',
    'scottsdale',
    'tempe',
    'phoenix',
    'paradise-valley',
    'san-tan-valley',
    'surprise',
    'goodyear',
  ]) {
    assert.equal(sitemap.includes(`https://danshelhamerhomes.com/communities/${slug}/`), true, slug);
  }
  assert.ok(sitemap.includes('https://danshelhamerhomes.com/communities/apache-junction/'));

  const apache = fs.readFileSync(path.join(dist, 'communities', 'apache-junction', 'index.html'), 'utf8');
  assert.equal(apache.includes('\u2013'), false);
  assert.equal(apache.includes('\u2014'), false);
  assert.equal(apache.includes('Done Deal Realty'), false);
  assert.equal(apache.includes('Swift Home Team'), false);
  assert.ok(apache.includes('I live in Eastmark in Mesa, a short drive from Blossom Rock.'));
  assert.ok(apache.includes('Live MLS search coming soon.'));
  assert.ok(apache.includes('45,672'));
  const apacheGraph = jsonLdBlocks(apache).flatMap((block) => {
    const record = block as { '@graph'?: Record<string, unknown>[] };
    return record['@graph'] ?? [record as Record<string, unknown>];
  });
  const apacheFaq = apacheGraph.find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.ok(apacheFaq.mainEntity.length >= 5 && apacheFaq.mainEntity.length <= 7);
  for (const item of apacheFaq.mainEntity) {
    assert.ok(apache.includes(item.acceptedAnswer.text), item.name);
  }
  assert.ok(apacheGraph.some((node) => node['@type'] === 'City'));
  assert.ok(apacheGraph.some((node) => node['@type'] === 'BreadcrumbList'));

  const radiance = fs.readFileSync(
    path.join(dist, 'communities', 'radiance-at-superstition-vistas', 'index.html'),
    'utf8',
  );
  const radianceMain = radiance.split('<main id="main">')[1]?.split('</main>')[0] ?? '';
  assert.equal(radianceMain.includes('\u2013'), false);
  assert.equal(radianceMain.includes('\u2014'), false);
  assert.equal(radiance.includes('Done Deal Realty'), false);
  assert.equal(radiance.includes('Swift Home Team'), false);
  assert.ok(radianceMain.includes('D.R. Horton, drhorton.com'));
  assert.ok(radianceMain.includes('Builder photo, not a listing.'));
  assert.ok(radiance.includes('Last checked December 10, 2026'));
  assert.ok(sitemap.includes('https://danshelhamerhomes.com/communities/queen-creek/'));
  assert.ok(sitemap.includes('https://danshelhamerhomes.com/communities/ocotillo/'));
  assert.ok(sitemap.includes('https://danshelhamerhomes.com/communities/fulton-ranch/'));

  const chandler = fs.readFileSync(path.join(dist, 'communities', 'chandler', 'index.html'), 'utf8');
  assert.match(chandler, /href="\/communities\/ocotillo\/"/);
  assert.match(chandler, /href="\/communities\/fulton-ranch\/"/);
  const communitiesIndex = fs.readFileSync(path.join(dist, 'communities', 'index.html'), 'utf8');
  assert.match(communitiesIndex, /href="\/communities\/ocotillo\/"/);
  assert.match(communitiesIndex, /href="\/communities\/fulton-ranch\/"/);

  const ocotillo = fs.readFileSync(path.join(dist, 'communities', 'ocotillo', 'index.html'), 'utf8');
  const ocotilloMain = ocotillo.split('<main id="main">')[1]?.split('</main>')[0] ?? '';
  assert.equal((ocotilloMain.match(/<h1[\s>]/g) || []).length, 1);
  assert.equal(ocotilloMain.includes('\u2013'), false);
  assert.equal(ocotilloMain.includes('\u2014'), false);
  assert.equal(ocotillo.includes('Done Deal Realty'), false);
  assert.ok(ocotilloMain.includes('USDA NAIP'));
  assert.ok(ocotilloMain.includes('Public domain'));
  assert.ok(ocotilloMain.includes('USGS'));
  assert.ok(ocotilloMain.includes('Not a listing.'));
  assert.ok(ocotilloMain.includes('$775,000'));
  assert.ok(ocotilloMain.includes('Condo (recorded as Apartment)'));
  assert.match(ocotillo, /<title>Ocotillo, Chandler AZ: Lakes, Homes and HOA \| Dan Shelhamer<\/title>/);
  assert.match(ocotilloMain, /href="\/communities\/fulton-ranch\/"/);
  assert.equal(ocotilloMain.includes('[Map block'), false);
  assert.equal(ocotilloMain.includes('[Lead capture'), false);
  const ocotilloFaq = jsonLdBlocks(ocotillo)
    .flatMap((block) => {
      const record = block as { '@graph'?: Record<string, unknown>[] };
      return record['@graph'] ?? [record as Record<string, unknown>];
    })
    .find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.equal(ocotilloFaq.mainEntity.length, 7);
  for (const item of ocotilloFaq.mainEntity) {
    assert.ok(ocotillo.includes(item.name), item.name);
    assert.ok(ocotillo.includes(item.acceptedAnswer.text), item.name);
  }

  const fulton = fs.readFileSync(path.join(dist, 'communities', 'fulton-ranch', 'index.html'), 'utf8');
  const fultonMain = fulton.split('<main id="main">')[1]?.split('</main>')[0] ?? '';
  assert.equal((fultonMain.match(/<h1[\s>]/g) || []).length, 1);
  assert.equal(fultonMain.includes('\u2013'), false);
  assert.equal(fultonMain.includes('\u2014'), false);
  assert.ok(fultonMain.includes('USDA NAIP'));
  assert.ok(fultonMain.includes('$1,070,000'));
  assert.ok(fultonMain.includes('$672'));
  assert.match(fulton, /<title>Fulton Ranch, Chandler AZ: Lakes, Homes and HOA \| Dan Shelhamer<\/title>/);
  assert.match(fultonMain, /href="\/communities\/ocotillo\/"/);
  const fultonFaq = jsonLdBlocks(fulton)
    .flatMap((block) => {
      const record = block as { '@graph'?: Record<string, unknown>[] };
      return record['@graph'] ?? [record as Record<string, unknown>];
    })
    .find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.equal(fultonFaq.mainEntity.length, 7);
  for (const item of fultonFaq.mainEntity) {
    assert.ok(fulton.includes(item.name), item.name);
    assert.ok(fulton.includes(item.acceptedAnswer.text), item.name);
  }

  const queenCreek = fs.readFileSync(path.join(dist, 'communities', 'queen-creek', 'index.html'), 'utf8');
  const queenMain = queenCreek.split('<main id="main">')[1]?.split('</main>')[0] ?? '';
  assert.equal(queenMain.includes('\u2013'), false);
  assert.equal(queenMain.includes('\u2014'), false);
  assert.equal(queenCreek.includes('Done Deal Realty'), false);
  assert.equal(/swift home/i.test(queenCreek), false);
  assert.equal(queenCreek.includes('I live in Eastmark in Mesa, a short drive from Blossom Rock.'), false);
  assert.ok(queenCreek.includes('89,770'));
  assert.ok(queenCreek.includes('September 5, 1989'));
  assert.ok(queenCreek.includes('Ordinance No. 712-19'));
  assert.ok(queenCreek.includes('Encanterra is a neighborhood in the Town of Queen Creek'));
  assert.ok(queenMain.includes('Shea Homes, sheahomes.com'));
  assert.ok(queenMain.includes('Builder photo, not a listing.'));
  assert.ok(queenCreek.includes('Live MLS search coming soon.'));
  assert.equal(queenCreek.toLowerCase().includes('incantera'), false);
  const queenGraph = jsonLdBlocks(queenCreek).flatMap((block) => {
    const record = block as { '@graph'?: Record<string, unknown>[] };
    return record['@graph'] ?? [record as Record<string, unknown>];
  });
  const queenFaq = queenGraph.find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.ok(queenFaq.mainEntity.length >= 5 && queenFaq.mainEntity.length <= 7);
  for (const item of queenFaq.mainEntity) {
    assert.ok(queenCreek.includes(item.acceptedAnswer.text), item.name);
  }
  assert.ok(queenGraph.some((node) => node['@type'] === 'City'));
  assert.ok(queenGraph.some((node) => node['@type'] === 'BreadcrumbList'));

  const blossom = fs.readFileSync(path.join(dist, 'communities', 'blossom-rock', 'index.html'), 'utf8');
  assert.ok(blossom.includes('No. Blossom Rock is not an age-restricted community.'));
  const blossomGraph = jsonLdBlocks(blossom).flatMap((block) => {
    const record = block as { '@graph'?: Record<string, unknown>[] };
    return record['@graph'] ?? [record as Record<string, unknown>];
  });
  const blossomFaq = blossomGraph.find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  const age = blossomFaq.mainEntity.find((item) => item.name === 'Is Blossom Rock age-restricted?');
  assert.equal(age?.acceptedAnswer.text, 'No. Blossom Rock is not an age-restricted community.');

  const harvest = fs.readFileSync(path.join(dist, 'communities', 'harvest-queen-creek', 'index.html'), 'utf8');
  assert.ok(
    harvest.includes(
      'As of December 7, 2026, <a href="https://www.pulte.com/homes/arizona/phoenix/queen-creek/harvest-enchantment-series-210900">Pulte Homes</a> lists Harvest Enchantment Series homes from $719,990, with plans from 3,148 to 3,623 square feet.',
    ),
  );
  const harvestFaq = jsonLdBlocks(harvest)
    .flatMap((block) => {
      const record = block as { '@graph'?: Record<string, unknown>[] };
      return record['@graph'] ?? [record as Record<string, unknown>];
    })
    .find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  const harvestNew = harvestFaq.mainEntity.find((item) => item.name === 'Is new construction available in Harvest?');
  assert.equal(
    harvestNew?.acceptedAnswer.text,
    "As of December 7, 2026, Pulte Homes lists Harvest Enchantment Series homes from $719,990, with plans from 3,148 to 3,623 square feet, per Pulte's official page.",
  );
  assert.equal(harvest.includes('square feet: https://'), false);
  const mesaGraph = jsonLdBlocks(mesa).flatMap((block) => {
    const record = block as { '@graph'?: Record<string, unknown>[] };
    return record['@graph'] ?? [record as Record<string, unknown>];
  });
  const mesaPage = mesaGraph.find((node) => node['@type'] === 'CollectionPage');
  assert.equal(mesaPage?.name, 'Mesa Community Guides: Eastmark, Las Sendas, Cadence | Dan Shelhamer');
  assert.equal(harvest.includes('From Dan'), false);
  assert.equal(blossom.includes('From Dan'), false);
  assert.equal(blossom.includes('I live in Eastmark in Mesa, a short drive from Blossom Rock.'), false);
  assert.equal(harvest.includes('final opportunity'), false);
  assert.equal(blossom.includes('final opportunity'), false);
  assert.equal(blossom.includes('30 model homes'), false);
});

test('seller page', () => {
  const file = path.join(dist, 'sell', 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const rawMain = html.split('<main')[1]?.split('</main>')[0] ?? '';
  const main = rawMain.replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  assert.ok(main, 'sell page main');
  assert.equal((main.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(main.includes('Your Home.'));
  assert.ok(main.includes('Your Equity.'));
  assert.ok(main.includes('My Strategy.'));
  assert.equal(main.includes('—'), false, 'em dash in sell main');
  assert.equal(main.includes('–'), false, 'en dash in sell main');
  assert.equal(main.includes('Swift Home Team'), false);
  assert.equal(/[^a-z]team[^a-z]/i.test(main), false);
  assert.equal(main.includes('id="case-studies"'), false);
  assert.equal(main.includes('id="testimonials"'), false);
  assert.ok(main.includes('$312,000'));
  assert.ok(main.includes('name="home-valuation"'));
  assert.ok(main.includes('name="bot-field"'));
  assert.ok(main.includes('name="consent"'));
  assert.ok(main.includes('name="weekend-email-optin"'));
  assert.ok(main.includes('name="property-address"'));
  assert.ok(main.includes('value="A personal market analysis"'));
  assert.ok(main.includes('calculator_used') || html.includes('calculator_used'));
  assert.match(html, /rel="canonical" href="https:\/\/danshelhamerhomes.com\/sell\/"/);

  const blocks = jsonLdBlocks(html);
  const graph = blocks.flatMap((block) => {
    const record = block as { '@graph'?: Record<string, unknown>[] };
    return record['@graph'] ?? [record as Record<string, unknown>];
  });
  const faq = graph.find((node) => node['@type'] === 'FAQPage') as {
    mainEntity: { name: string; acceptedAnswer: { text: string } }[];
  };
  assert.equal(faq.mainEntity.length, sellerFaqs.length);
  sellerFaqs.forEach((item, index) => {
    assert.equal(faq.mainEntity[index].name, item.question);
    assert.equal(faq.mainEntity[index].acceptedAnswer.text, item.answer);
    assert.ok(main.includes(item.question), item.question);
    assert.ok(main.includes(item.answer), item.answer);
  });
  const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList') as {
    itemListElement: { name: string; item: string }[];
  };
  assert.deepEqual(
    crumbs.itemListElement.map((item) => item.name),
    ['Home', 'Sell'],
  );
  assert.equal(crumbs.itemListElement[1].item, 'https://danshelhamerhomes.com/sell/');

  const required = ['/home-valuation/', '/cash-offer/', '/communities/', '/market-insights/', '/contact/'];
  for (const href of required) {
    assert.ok(main.includes(`href="${href}"`), href);
    assert.ok(fs.existsSync(path.join(dist, href.replace(/^\//, ''), 'index.html')), `${href} built`);
  }

  const hrefs = [...main.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    const [pathname, hash] = href.split('#');
    if (hash) assert.ok(html.includes(`id="${hash}"`), `missing #${hash}`);
    if (!pathname || pathname === '') continue;
    const local = pathname.endsWith('/') ? path.join(dist, pathname.slice(1), 'index.html') : path.join(dist, pathname.slice(1));
    assert.ok(fs.existsSync(local), `missing ${pathname}`);
  }

  const valuation = fs.readFileSync(path.join(dist, 'home-valuation', 'index.html'), 'utf8');
  assert.ok(valuation.includes('id="cma-name"'));
  assert.ok(valuation.includes('name="home-valuation"'));
  assert.ok(valuation.includes('What’s my home worth?'));
});
