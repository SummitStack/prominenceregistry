// @ts-check
import { defineConfig } from 'astro/config';

/**
 * /image-review/ is an internal photo-picking tool. It is served only by
 * `astro dev` and is never part of the production build.
 * @returns {import('astro').AstroIntegration}
 */
function devOnlyPages() {
  return {
    name: 'dev-only-pages',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        injectRoute({
          pattern: '/image-review',
          entrypoint: './src/dev/image-review.astro',
        });
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://prominenceregistry.com',
  trailingSlash: 'always',
  integrations: [devOnlyPages()],
});
