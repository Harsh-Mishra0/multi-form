'use strict';

/**
 * Minimal seed script — creates a few Page entries and opens
 * public find/findOne permissions so the Next.js frontend can
 * read them without authentication.
 */

const SAMPLE_PAGES = [
  {
    Title: 'Welcome to Barebone CMS',
    description:
      'This is the first page created by the seed script. If you can see this on the Next.js frontend, Strapi and Next.js are successfully connected!',
  },
  {
    Title: 'About This Project',
    description:
      'A minimal proof-of-concept showing how Next.js 15 (App Router) fetches content from Strapi v5 via the REST API.',
  },
  {
    Title: 'Getting Started',
    description:
      'Open the Strapi admin panel at http://localhost:1337/admin to manage your content. Changes will appear on the Next.js frontend after publishing.',
  },
];

// ──────────────────────────────────────────────

async function isFirstRun() {
  const pluginStore = strapi.store({
    environment: strapi.config.environment,
    type: 'type',
    name: 'setup',
  });
  const initHasRun = await pluginStore.get({ key: 'initHasRun' });
  await pluginStore.set({ key: 'initHasRun', value: true });
  return !initHasRun;
}

async function setPublicPermissions(newPermissions) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  const allPermissionsToCreate = [];

  Object.keys(newPermissions).forEach((controller) => {
    const actions = newPermissions[controller];
    const perms = actions.map((action) =>
      strapi.query('plugin::users-permissions.permission').create({
        data: {
          action: `api::${controller}.${controller}.${action}`,
          role: publicRole.id,
        },
      })
    );
    allPermissionsToCreate.push(...perms);
  });

  await Promise.all(allPermissionsToCreate);
}

async function createPages() {
  for (const page of SAMPLE_PAGES) {
    await strapi.documents('api::page.page').create({
      data: { ...page, publishedAt: new Date() },
      status: 'published',
    });
  }
}

async function seed() {
  const firstRun = await isFirstRun();

  if (!firstRun) {
    console.log('Seed data already imported — skipping.');
    return;
  }

  console.log('Seeding Strapi with sample Page entries...');

  await setPublicPermissions({
    page: ['find', 'findOne'],
  });

  await createPages();

  console.log(`✔  Created ${SAMPLE_PAGES.length} sample pages with public API access.`);
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  await seed();
  await app.destroy();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
