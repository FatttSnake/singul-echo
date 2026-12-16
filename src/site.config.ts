import process from 'node:process'

import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

// Deploy target: default (main site) / 'cn' (CN site with ICP filing links)
const isCN = process.env.SITE_TARGET === 'cn'

export const theme: ThemeUserConfig = {
    // [Basic]
    /** Title for your website. Will be used in metadata and as browser tab title. */
    title: 'Singul Echo',
    /** Will be used in index page & copyright declaration */
    author: 'FatttSnake',
    /** Description metadata for your website. Can be used in page metadata. */
    description: '始于热爱 陷于探索',
    /** The default favicon for your site which should be a path to an image in the `public/` directory. */
    favicon: '/favicon/favicon.ico',
    /** The default social card image for your site which should be a path to an image in the `public/` directory. */
    socialCard: '/images/social-card.png',
    /** Specify the default language for this site. */
    locale: {
        lang: 'zh-CN',
        attrs: 'zh_CN',
        // Date locale
        dateLocale: 'zh-CN',
        dateOptions: {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        }
    },
    /** Set a logo image to show in the homepage. */
    logo: {
        src: '/src/assets/avatar.png',
        alt: 'Avatar'
    },

    titleDelimiter: '•',
    prerender: true, // pagefind search is not supported with prerendering disabled
    npmCDN: 'https://cdn.jsdelivr.net/npm',

    // Still in test
    head: [
        /* Telegram channel */
        // {
        //   tag: 'meta',
        //   attrs: { name: 'telegram:channel', content: '@cworld0_cn' },
        //   content: ''
        // }
    ],
    customCss: [],

    /** Configure the header of your site. */
    header: {
        menu: [
            { title: '文章', link: '/blog' },
            { title: '笔记', link: '/notes' },
            { title: '项目', link: '/projects' },
            { title: '友链', link: '/links' },
            { title: '关于', link: '/about' }
        ]
    },

    /** Configure the footer of your site. */
    footer: {
        // Year format
        // year: `© ${new Date().getFullYear()}`,
        year: `© 2017 - ${new Date().getFullYear()}`,
        links: isCN
            ? [
                  {
                      title: '粤ICP备2026124938号-1',
                      link: 'https://beian.miit.gov.cn/',
                      pos: 1
                  },
                  {
                      title: '粤公网安备44510302000439号',
                      link: 'https://beian.mps.gov.cn/#/query/webSearch?code=44510302000439',
                      pos: 1
                  }
              ]
            : [],
        /** Enable displaying a “Astro & Pure theme powered” link in your site’s footer. */
        credits: false,
        /** Optional details about the social media accounts for this site. */
        social: [
            {
                icon: 'github',
                label: 'GitHub',
                href: 'https://github.com/FatttSnake'
            },
            {
                icon: 'email',
                label: 'Email',
                href: 'mailto:fatttsnake@gmail.com'
            },
            { icon: 'rss', label: 'RSS', href: '/rss.xml' }
        ]
    },

    // [Content]
    content: {
        /** External links configuration */
        externalLinks: {
            content: ' ↗',
            /** Properties for the external links element */
            properties: { style: 'user-select:none' }
        },
        /** Blog page size for pagination (optional) */
        blogPageSize: 8,
        /** Share buttons to show */
        // Currently support weibo, x, bluesky
        share: ['x', 'bluesky', 'weibo']
        /** Enable image captions (default false) */
        // imageCaption: true
    }
}

export const integ: IntegrationUserConfig = {
    // [Links]
    // https://astro-pure.js.org/docs/integrations/links
    links: {
        // Friend logbook
        logbook: [{ date: '2026-12-08', content: 'Hey guys!' }],
        // Yourself link info
        applyTip: [
            { name: 'Name', val: theme.title },
            { name: 'Desc', val: theme.description || 'Null' },
            { name: 'Link', val: 'https://blog.fatweb.top' },
            { name: 'Avatar', val: 'https://blog.fatweb.top/favicon/favicon.ico' }
        ],
        // Cache avatars in `public/avatars/` to improve user experience.
        cacheAvatar: false
    },
    // [Search]
    pagefind: true,
    // Add a random quote to the footer (default on homepage footer)
    // See: https://astro-pure.js.org/docs/integrations/advanced#web-content-render
    // [Quote]
    quote: {
        // - Hitokoto
        // https://developer.hitokoto.cn/sentence/#%E8%AF%B7%E6%B1%82%E5%9C%B0%E5%9D%80
        server: 'https://v1.hitokoto.cn/?c=i',
        target: `(data) => (data.hitokoto || 'Error')`
        // - Quotable
        // https://github.com/lukePeavey/quotable
        // server: 'http://api.quotable.io/quotes/random?maxLength=60',
        // target: `(data) => data[0].content || 'Error'`
        // - DummyJSON
        // server: 'https://dummyjson.com/quotes/random',
        // target: `(data) => (data.quote.length > 80 ? \`\${data.quote.slice(0, 80)}...\` : data.quote || 'Error')`
    },
    // [Typography]
    // https://unocss.dev/presets/typography
    typography: {
        class: 'prose text-base',
        // The style of blockquote font `normal` / `italic` (default to italic in typography)
        blockquoteStyle: 'italic',
        // The style of inline code block `code` / `modern` (default to code in typography)
        inlineCodeBlockStyle: 'modern'
    },
    // [Lightbox]
    // A lightbox library that can add zoom effect
    // https://astro-pure.js.org/docs/integrations/others#medium-zoom
    mediumZoom: {
        enable: true, // disable it will not load the whole library
        selector: '.prose .zoomable',
        options: {
            className: 'zoomable'
        }
    },
    // Comment system
    waline: {
        enable: true,
        // Server service link
        server: 'https://waline.fatweb.top/',
        // Show meta info for comments
        showMeta: true,
        // Refer https://waline.js.org/en/guide/features/emoji.html
        emoji: ['bmoji', 'tw-emoji'],
        // Refer https://waline.js.org/en/reference/client/props.html
        additionalConfigs: {
            // search: false,
            lang: 'zh-CN',
            noCopyright: true,
            turnstileKey: '0x4AAAAAAGjGqJrQr0KRj6Z2'
        }
    }
}

export const terms: CardListData = {
    title: 'Terms content',
    list: [
        {
            title: 'Privacy Policy',
            link: '/terms/privacy-policy'
        },
        {
            title: 'Terms and Conditions',
            link: '/terms/terms-and-conditions'
        },
        {
            title: 'Copyright',
            link: '/terms/copyright'
        },
        {
            title: 'Disclaimer',
            link: '/terms/disclaimer'
        }
    ]
}

const config = { ...theme, integ } as Config
export default config
