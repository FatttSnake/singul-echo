import mdx from '@astrojs/mdx'
import { defineConfig, fontProviders } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'
import AutoImport from 'unplugin-auto-import/astro'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'

// https://astro.build/config
export default defineConfig({
    site: 'https://blog.fatweb.top',
    integrations: [
        mdx(),
        sitemap(),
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

    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Atkinson',
            cssVariable: '--font-atkinson',
            fallbacks: ['sans-serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/atkinson-regular.woff'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap'
                    },
                    {
                        src: ['./src/assets/fonts/atkinson-bold.woff'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap'
                    }
                ]
            }
        }
    ],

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
        ],
        resolve: {
            alias: {
                '@': '/src'
            }
        }
    }
})
