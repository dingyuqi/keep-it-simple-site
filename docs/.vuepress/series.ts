import type { SeriesOptions } from 'vuepress-theme-plume'

export const zhSeries: SeriesOptions = {
    index: true,
    autoCreate: false,
    order: 'order',
    items: {
        'design-principles': {
            title: '面向对象设计原则',
            description: '从设计目标到实现方法，系统理解面向对象设计的七大原则。',
        },
        'data-mining': {
            title: '数据挖掘导论',
            description: '从数据理解与预处理出发，逐步学习关联分析、序列模式与子图模式。',
        },
        dgfd: {
            title: 'DGFD 论文笔记',
            description: '解读图函数依赖的核心概念、挖掘问题与时序发现方法。',
        },
    },
}
