import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineNuxtModule } from '@nuxt/kit'
import type { NitroRouteConfig } from 'nitropack'

const PAGE_PATTERN = '^/(blog|projects|ar/projects)/[^/]+/?$'

const redirectBlock = (from: string, to: string) =>
  from.endsWith('/**')
    ? `location ^~ ${from.slice(0, -2)} { rewrite ^${from.slice(0, -2)}(.*)$ ${to.replace(/\*\*$/, '')}$1 permanent; }`
    : `location = ${from} { return 301 ${to}; }`

const nginxConfig = (routeRules: Record<string, NitroRouteConfig>) => {
  const redirects = Object.entries(routeRules)
    .filter(([, rule]) => rule.redirect)
    .map(([from, rule]) => redirectBlock(from, rule.redirect!.to))

  return [
    'gzip_static on;',
    'absolute_redirect off;',
    'error_page 404 /404.html;',
    "set $home_link '';",
    'add_header Link $home_link;',
    'add_header Vary Accept;',
    ...redirects,
    `location = /.well-known/api-catalog { default_type 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'; }`,
    `location = / { set $home_link '${routeRules['/']?.headers?.Link ?? ''}'; if ($http_accept ~* "text/markdown") { rewrite ^ /_md/index.md last; } try_files /index.html =404; }`,
    `location ~ ${PAGE_PATTERN} { if ($http_accept ~* "text/markdown") { rewrite ^(/.+?)/?$ /_md$1.md last; } try_files $uri $uri/index.html =404; }`,
    'location ^~ /_md/ { default_type text/markdown; charset_types text/markdown; }',
    'location / { try_files $uri $uri/index.html $uri.html =404; }',
    '',
  ].join('\n')
}

export default defineNuxtModule({
  meta: { name: 'static-site' },
  setup(_, nuxt) {
    const markdownRoutes = new Set(['/_md/index.md'])

    nuxt.hook('content:file:afterParse', ({ content }) => {
      if (typeof content.path === 'string') markdownRoutes.add(`/_md${content.path}.md`)
    })

    nuxt.hook('nitro:init', (nitro) => {
      nitro.hooks.hook('prerender:routes', (routes) => {
        for (const route of markdownRoutes) routes.add(route)
      })

      nitro.hooks.hook('prerender:done', () => {
        writeFileSync(join(nitro.options.output.dir, 'nginx.conf'), nginxConfig(nitro.options.routeRules))
      })
    })
  },
})
