/**
 * Checks the inline lead forms on the five content pages.
 * Run `npm run build` first.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const dist = path.join(process.cwd(), 'dist');

const pages = [
  {
    file: path.join(dist, 'new-construction', 'phoenix-builder-incentives', 'index.html'),
    formName: 'incentives-updates',
    heading: 'Get the monthly builder incentives update',
    body: 'Builder offers change every few weeks. I check them at the source and send one short email when the page updates. No spam, unsubscribe anytime.',
    button: 'Send me the update',
    midAfter: 'At a glance',
    midBefore: 'The offers, builder by builder',
  },
  {
    file: path.join(dist, 'east-valley', 'gilbert', 'whats-coming', 'index.html'),
    formName: 'eastvalley-updates-gilbert',
    heading: 'Get East Valley updates',
    body: 'New roads, parks, rezoning and new home communities, explained once a month. No spam, unsubscribe anytime.',
    button: 'Send me updates',
    midAfter: 'Ocotillo Bridge',
    midBefore: 'Desert Sky Park, Phase 2',
  },
  {
    file: path.join(dist, 'east-valley', 'chandler', 'whats-coming', 'index.html'),
    formName: 'eastvalley-updates-chandler',
    heading: 'Get East Valley updates',
    body: 'New roads, parks, rezoning and new home communities, explained once a month. No spam, unsubscribe anytime.',
    button: 'Send me updates',
    midAfter: 'Dr. A.J. Chandler Park Renovation',
    midBefore: 'One Chandler / Downtown Site 7',
  },
  {
    file: path.join(dist, 'east-valley', 'queen-creek', 'whats-coming', 'index.html'),
    formName: 'eastvalley-updates-queen-creek',
    heading: 'Get East Valley updates',
    body: 'New roads, parks, rezoning and new home communities, explained once a month. No spam, unsubscribe anytime.',
    button: 'Send me updates',
    midAfter: 'Summerwell Residences',
    midBefore: 'Circle K, car wash and convenience store',
  },
  {
    file: path.join(dist, 'east-valley', 'apache-junction', 'whats-coming', 'index.html'),
    formName: 'eastvalley-updates-apache-junction',
    heading: 'Get East Valley updates',
    body: 'New roads, parks, rezoning and new home communities, explained once a month. No spam, unsubscribe anytime.',
    button: 'Send me updates',
    midAfter: 'Superstition Vistas: Blossom Rock, Radiance, Parks and CFDs',
    midBefore: 'Great Hearts Blossom Rock',
  },
];

function idsOf(html: string): string[] {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
}

function jsonLdBlocks(html: string): unknown[] {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1]),
  );
}

for (const page of pages) {
  test(`lead forms on ${page.formName}`, () => {
    const html = fs.readFileSync(page.file, 'utf8');
    assert.equal(html.includes('\u2014'), false, 'em dash');
    assert.equal(html.includes('\u2013'), false, 'en dash');
    assert.equal((html.match(/class="form-card content-lead-form"/g) || []).length, 2);
    assert.equal((html.match(new RegExp(`name="${page.formName}"`, 'g')) || []).length, 2);
    assert.equal((html.match(new RegExp(`value="${page.formName}"`, 'g')) || []).length >= 2, true);
    assert.equal((html.match(new RegExp(page.heading, 'g')) || []).length, 2);
    assert.equal((html.match(new RegExp(page.body.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length, 2);
    assert.equal((html.match(new RegExp(page.button, 'g')) || []).length, 2);
    assert.ok(html.includes('First name'));
    assert.ok(html.includes('Which area are you considering?'));
    assert.ok(html.includes('href="/privacy/"'));
    assert.ok(html.includes("Thanks, you're on the list. I'll send the next update when new details post."));
    assert.ok(html.includes('data-lead-success'));
    assert.ok(html.includes('role="status"'));
    assert.ok(html.includes('aria-live="polite"'));
    const forms = [...html.matchAll(/<form[\s\S]*?<\/form>/g)].map((match) => match[0]);
    const leadForms = forms.filter((form) => form.includes(`value="${page.formName}"`) || form.includes(`name="${page.formName}"`));
    assert.equal(leadForms.length, 2);
    for (const form of leadForms) {
      assert.equal(form.includes('data-lead-success'), false, 'thank-you stays outside the form');
    }
    assert.ok(html.includes('name="bot-field"'));
    assert.ok(html.includes('dshTrackLeadForm'));
    const thirdParty = [...html.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/g)].map((match) => match[1]);
    for (const src of thirdParty) {
      assert.equal(src.includes('googletagmanager.com'), true, src);
    }

    const ids = idsOf(html);
    assert.equal(ids.length, new Set(ids).size, 'duplicate ids');
    assert.ok(ids.includes(`${page.formName}-mid-name`));
    assert.ok(ids.includes(`${page.formName}-bottom-name`));
    assert.ok(ids.includes(`${page.formName}-mid-email`));
    assert.ok(ids.includes(`${page.formName}-bottom-email`));

    const mid = html.indexOf(`id="${page.formName}-mid"`);
    const bottom = html.indexOf(`id="${page.formName}-bottom"`);
    const nextHeading = html.search(new RegExp(`<h2[^>]*>${page.midBefore.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    assert.ok(mid > html.indexOf(page.midAfter), 'mid form after marker');
    assert.ok(nextHeading > 0 && mid < nextHeading, 'mid form before next section');
    assert.ok(bottom > mid, 'bottom form after mid form');
    assert.ok(html.lastIndexOf('site-footer') > bottom, 'bottom form before footer');

    const blocks = jsonLdBlocks(html);
    assert.ok(blocks.length > 0);
  });
}

test('privacy page exists in the build', () => {
  assert.equal(fs.existsSync(path.join(dist, 'privacy', 'index.html')), true);
});

test('weekend guide stays out of the sitemap', () => {
  const sitemap = fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8');
  assert.equal(sitemap.includes('/events/this-weekend'), false);
});
