import { defineThemeConfig } from 'vuepress-theme-plume'
import { enNavbar, zhNavbar } from './navbar'
import { enCollections, zhCollections } from './collections'
import { zhSeries } from './series'

/**
 * @see https://theme-plume.vuejs.press/config/basic/
 */
export default defineThemeConfig({
    logo: '/icon/icon.ico',
    appearance: true,
    profile: {
        avatar: '/icon/icon.ico',
        name: 'Keep It Simple',
        description: 'Everything can be explained in one sentence.',
        location: 'ShenZhen, China',
    },
    social: [
        { icon: 'github', link: 'https://github.com/dingyuqi' },
        {
            icon: { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4l-8 5l-8-5V6l8 5l8-5z"/></svg>', name: 'e-mail' },
            link: 'mailto:dingyq2023@gmail.com'
        },
    ],
    footer: {
        message: "Keep It Simple",
        copyright: "Copyright © 2021-present dingyuqi. All rights reserved.",
    },
    transition: { appearance: 'circle-clip' },
    locales: {
        '/': {
            navbar: zhNavbar,
            collections: [
                ...zhCollections
            ],
            series: zhSeries,
        },
        '/en/': {
            navbar: enNavbar,
            collections: [
                ...enCollections,
            ]

        },
    },
    readAid: 'mask',
    linkPreview: true,
    relatedPosts: true,
    readerPreferences: true,
})
