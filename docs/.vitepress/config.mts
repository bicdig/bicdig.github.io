import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Bicdig Wiki',
  description: '知识、技术与探索',
  lang: 'zh-CN',
  cleanUrls: true,

  themeConfig: {
    siteTitle: 'BICDIG',

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: '页面目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    sidebar: [
      {
        text: '计算机技术',
        collapsed: false,
        items: [
          { text: '分类首页', link: '/computer/' },
          { text: 'Linux 入门', link: '/computer/linux-basics' }
        ]
      },
      {
        text: '网站建设',
        collapsed: false,
        items: [
          { text: '分类首页', link: '/web/' }
        ]
      },
      {
        text: '人工智能',
        collapsed: false,
        items: [
          { text: '分类首页', link: '/ai/' }
        ]
      },
      {
        text: '软件工具',
        collapsed: false,
        items: [
          { text: '分类首页', link: '/software/' }
        ]
      },
      {
        text: '学习笔记',
        collapsed: false,
        items: [
          { text: '分类首页', link: '/notes/' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/bicdig/bicdig.github.io' }
    ]
  }
})
