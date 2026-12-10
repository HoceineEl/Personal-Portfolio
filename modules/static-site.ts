import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineNuxtModule } from '@nuxt/kit'
import type { NitroRouteConfig } from 'nitropack'

const PAGE_PATTERN = '^/(blog|projects|ar/projects)/[^/]+/?$'

interface BuildOutput {
  routeRules: Record<string, NitroRouteConfig>
  pages: string[]
  markdownTokens: Map<string, number>
  robots?: string
}

const redirectBlock = (from: string, to: string) =>
  from.endsWith('/**')
    ? `location ^~ ${from.slice(0, -2)} { rewrite ^${from.slice(0, -2)}(.*)$ ${to.replace(/\*\*$/, '')}$1 permanent; }`
    : `location = ${from} { return 301 ${to}; }`

const nginxConfig = ({ routeRules, pages, markdownTokens, robots }: BuildOutput) => {
  const redirects = Object.entries(routeRules)
    .filter(([, rule]) => rule.redirect)
    .map(([from, rule]) => redirectBlock(from, rule.redirect!.to))

  const lowercase = pages.map((page) => `if ($uri ~* "^${page}/?$") { return 301 ${page}$is_args$args; }`)
  const tokens = [...markdownTokens].map(([file, count]) => `if ($uri = ${file}) { set $md_tokens ${count}; }`)

  return [
    'gzip_static on;',
    'absolute_redirect off;',
    'error_page 404 /404.html;',
    "set $home_link '';",
    "set $md_tokens '';",
    'add_header Link $home_link;',
    'add_header Vary Accept;',
    'add_header x-markdown-tokens $md_tokens;',
    ...(robots ? [`add_header X-Robots-Tag '${robots}';`] : []),
    ...redirects,
    `location = /.well-known/api-catalog { default_type 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"'; }`,
    `location = / { set $home_link '${routeRules['/']?.headers?.Link ?? ''}'; if ($http_accept ~* "text/markdown") { rewrite ^ /_md/index.md last; } try_files /index.html =404; }`,
    'location ^~ /_md/ {',
    '  default_type text/markdown;',
    '  charset_types text/markdown;',
    ...tokens.map((line) => `  ${line}`),
    '}',
    'location ~ [A-Z] {',
    ...lowercase.map((line) => `  ${line}`),
    '  try_files $uri $uri/index.html =404;',
    '}',
    `location ~ ${PAGE_PATTERN} { if ($http_accept ~* "text/markdown") { rewrite ^(/.+?)/?$ /_md$1.md last; } try_files $uri $uri/index.html =404; }`,
    'location / { try_files $uri $uri/index.html $uri.html =404; }',
    '',
  ].join('\n')
}

export default defineNuxtModule({
  meta: { name: 'static-site' },
  setup(_, nuxt) {
    const contentPaths = new Set<string>()
    const pages = new Set<string>()
    const markdownTokens = new Map<string, number>()

    nuxt.hook('content:file:afterParse', ({ content }) => {
      if (typeof content.path === 'string') contentPaths.add(content.path)
    })

    nuxt.hook('nitro:init', (nitro) => {
      nitro.hooks.hook('prerender:routes', (routes) => {
        routes.add('/_md/index.md')
        for (const path of contentPaths) routes.add(path).add(`/_md${path}.md`)
      })

      nitro.hooks.hook('prerender:generate', (route) => {
        if (route.error || typeof route.contents !== 'string') return
        if (route.fileName?.endsWith('.md')) markdownTokens.set(route.route, Math.ceil(route.contents.length / 4))
        else if (route.fileName?.endsWith('index.html') && route.route !== '/') pages.add(route.route.replace(/\/$/, ''))
      })

      nitro.hooks.hook('prerender:done', () => {
        const config = nginxConfig({
          routeRules: nitro.options.routeRules,
          pages: [...pages].filter((page) => !nitro.options.routeRules[page]?.redirect).sort(),
          markdownTokens,
          robots: nitro.options.runtimeConfig.public?.['nuxt-robots']?.robotsEnabledValue,
        })
        writeFileSync(join(nitro.options.output.dir, 'nginx.conf'), config)
      })
    })
  },
})
