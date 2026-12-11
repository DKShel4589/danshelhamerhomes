import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

function draftBlogSlugs() {
  const dir = path.join(process.cwd(), 'src/content/blog');
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      return frontmatter ? /^draft:\s*true\s*$/m.test(frontmatter[1]) : false;
    })
    .map((file) => file.replace(/\.md$/, ''));
}

function placeholderCommunitySlugs() {
  const dir = path.join(process.cwd(), 'src/content/communities');
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .filter((file) => {
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      return frontmatter ? /^placeholder:\s*true\s*$/m.test(frontmatter[1]) : false;
    })
    .map((file) => file.replace(/\.md$/, ''));
}

const draftSlugs = draftBlogSlugs();
const unfinishedCommunities = placeholderCommunitySlugs();

export default defineConfig({
  site: 'https://danshelhamerhomes.com',
  trailingSlash: 'always',
  redirects: {
    '/blog': '/market-insights/',
    '/blog/draft-selling-your-home': '/market-insights/',
    '/blog/draft-questions-before-you-buy': '/market-insights/',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        if (page.includes('/thank-you') || page.includes('/style-guide')) return false;
        // TODO: drop this when /vendors/ loses noindex and the real list is in.
        if (page.includes('/vendors')) return false;
        if (draftSlugs.some((slug) => page.includes(`/market-insights/${slug}`))) return false;
        if (unfinishedCommunities.some((slug) => page.includes(`/communities/${slug}`))) return false;
        return true;
      },
    }),
  ],
});
