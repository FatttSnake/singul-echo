import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import react from '@astrojs/react'
import mermaid from 'astro-mermaid'
import AstroPureIntegration from 'astro-pure'
import { defineConfig, fontProviders, svgoOptimizer } from 'astro/config'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import AutoImport from 'unplugin-auto-import/astro'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'

import rehypeAutolinkHeadings from './src/plugins/rehype-auto-link-headings'
import {
    addCollapse,
    addCopyButton,
    addLanguage,
    addTitle,
    updateStyle
} from './src/plugins/shiki-custom-transformers'
import {
    transformerNotationDiff,
    transformerNotationHighlight,
    transformerRemoveNotationEscape
} from './src/plugins/shiki-official/transformers'
import config from './src/site.config'

// https://astro.build/config
export default defineConfig({
    // [Basic]
    site: 'https://blog.fatweb.top',
    // Deploy to a sub path
    // https://astro-pure.js.org/docs/setup/deployment#platform-with-base-path
    // base: '/astro-pure/',
    trailingSlash: 'never',
    // https://docs.astro.build/en/guides/prefetch/
    prefetch: {
        defaultStrategy: 'viewport'
    },

    // [Integrations]
    integrations: [
        // astro-pure will automatically add sitemap, mdx & unocss
        // sitemap(),
        // mdx(),
        AstroPureIntegration(config),
        mermaid({ theme: 'forest', enableLog: false }),
        react(),
        AutoImport({
            // targets to transform
            include: [
                /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
                /\.md$/ // .md
            ],
            // global imports to register
            imports: [
                'react',
                {
                    react: ['Suspense', 'createContext']
                },
                {
                    from: 'react',
                    imports: ['ReactNode'],
                    type: true
                }
            ],

            // Filepath to generate corresponding .d.ts file.
            // Defaults to './auto-imports.d.ts' when `typescript` is installed locally.
            // Set `false` to disable.
            dts: './auto-imports.d.ts',
            // Custom resolvers, compatible with `unplugin-vue-components`
            // see https://github.com/antfu/unplugin-auto-import/pull/23/
            resolvers: [
                IconsResolver({
                    prefix: 'icon',
                    extension: 'jsx',
                    customCollections: ['singul']
                })
            ],
            // Generate corresponding .eslintrc-auto-import.json file.
            // eslint globals Docs - https://eslint.org/docs/user-guide/configuring/language-options#specifying-globals
            eslintrc: {
                enabled: true, // Default `false`
                filepath: './.eslintrc-auto-import.json', // Default `./.eslintrc-auto-import.json`
                globalsPropValue: true // Default `true`, (true | false | 'readonly' | 'readable' | 'writable' | 'writeable')
            }
        })
    ],

    // [Adapter]
    // https://docs.astro.build/en/guides/deploy/
    // adapter: vercel({ imageService: true }),
    // output: 'server',
    // Local (standalone)
    // adapter: node({ mode: 'standalone' }),
    // output: 'server',

    // [Assets]
    image: {
        responsiveStyles: true,
        service: { entrypoint: 'astro/assets/services/sharp' },
        // domains: ['ghchart.rshah.org'],
        remotePatterns: [{ protocol: 'https' }]
    },

    // Enable font preloading and optimization
    // https://docs.astro.build/en/guides/fonts/
    fonts: [
        {
            provider: fontProviders.fontshare(),
            name: 'Satoshi',
            cssVariable: '--font-satoshi',
            // Default included:
            // weights: [400],
            // styles: ["normal", "italics"],
            // subsets: ["cyrillic-ext", "cyrillic", "greek-ext", "greek", "vietnamese", "latin-ext", "latin"],
            // fallbacks: ["sans-serif"],
            styles: ['normal', 'italic'],
            weights: [400, 500],
            subsets: ['latin']
        }
    ],

    // [Markdown]
    markdown: {
        remarkPlugins: [remarkMath, remarkGfm],
        rehypePlugins: [
            [rehypeKatex, {}],
            rehypeHeadingIds,
            [
                rehypeAutolinkHeadings,
                {
                    behavior: 'append',
                    properties: { className: ['anchor'] },
                    content: { type: 'text', value: '#' }
                }
            ]
        ],
        // https://docs.astro.build/en/guides/syntax-highlighting/
        shikiConfig: {
            themes: {
                light: 'github-light',
                dark: 'github-dark'
            },
            transformers: [
                // Two copies of @shikijs/types (one under node_modules
                // and another nested under @astrojs/markdown-remark → shiki).
                // Official transformers
                transformerNotationDiff(),
                transformerNotationHighlight(),
                transformerRemoveNotationEscape(),
                // Custom transformers
                updateStyle(),
                addTitle(),
                addLanguage(),
                addCopyButton(2000), // timeout in ms
                addCollapse(15) // max lines that needs to collapse
            ]
        }
    },

    // [Experimental]
    experimental: {
        // Allow compatible editors to support intellisense features for content collection entries
        // https://docs.astro.build/en/reference/experimental-flags/content-intellisense/
        contentIntellisense: true,
        // Enable SVGO optimization for SVG assets
        // https://docs.astro.build/en/reference/experimental-flags/svg-optimization/
        svgOptimizer: svgoOptimizer(),
        // Enables pre-rendering your prefetched pages on the client in supported browsers.
        // https://docs.astro.build/en/reference/experimental-flags/client-prerender/
        clientPrerender: true,
        // https://docs.astro.build/en/reference/experimental-flags/queued-rendering/
        queuedRendering: {
            enabled: true
        }
    },

    vite: {
        plugins: [
            Icons({
                compiler: 'astro',
                jsx: 'react',
                autoInstall: true,
                customCollections: {
                    jetkey: FileSystemIconLoader('src/assets/svg', (svg) =>
                        svg.replace(/^<svg /, '<svg fill="currentColor" ')
                    )
                }
            })
        ]
    }
})
