import type { GameEvent } from '../types/game';

export const EVENTS: GameEvent[] = [
  {
    id: 'distress-cargo',
    title: '遇险商船',
    description: '一艘商船发出求救信号，它的引擎已损坏，船上有一些货物。你可以选择救援或继续航行。',
    icon: '🆘',
    choices: [
      {
        id: 'rescue',
        label: '救援',
        description: '提供帮助，可能获得货物奖励',
        result: {
          credits: 200,
          cargo: [{ goodId: 'medicine', quantity: 3 }],
          message: '你成功救援了商船！船长赠送你 200 金币和 3 单位医疗物资作为感谢。',
        },
      },
      {
        id: 'ignore',
        label: '无视',
        description: '继续航行，不承担风险',
        result: {
          message: '你选择了继续航行，心中略感愧疚。',
        },
      },
    ],
  },
  {
    id: 'space-storm',
    title: '太空风暴',
    description: '突如其来的太空风暴席卷了你的飞船！护盾正在受到冲击。',
    icon: '🌪️',
    choices: [
      {
        id: 'shield',
        label: '全功率护盾',
        description: '消耗护盾值抵御风暴',
        result: {
          shield: -20,
          message: '护盾抵挡了大部分冲击，但损失了 20 点护盾值。',
        },
      },
      {
        id: 'evade',
        label: '紧急规避',
        description: '尝试机动躲避，可能损失货物',
        result: {
          removeCargo: true,
          message: '规避过程中部分货物从货仓甩出，损失了一些货物。',
        },
      },
    ],
  },
  {
    id: 'derelict-ship',
    title: '废弃飞船',
    description: '你发现一艘漂浮在太空中的废弃飞船，看起来已经很久没有人了...',
    icon: '🛸',
    choices: [
      {
        id: 'board',
        label: '登船搜索',
        description: '可能找到宝物，但也可能有危险',
        result: {
          credits: 800,
          shield: -10,
          message: '你找到了一些被遗忘的财物（+800金币），但飞船的自动防御系统损坏了你的护盾（-10）。',
        },
      },
      {
        id: 'salvage',
        label: '远程回收',
        description: '安全但收益较少',
        result: {
          credits: 250,
          message: '你远程回收了部分可用部件，获得了 250 金币。',
        },
      },
      {
        id: 'leave',
        label: '离开',
        description: '不冒险，继续前进',
        result: {
          message: '你谨慎地离开了废弃飞船。',
        },
      },
    ],
  },
  {
    id: 'friendly-trader',
    title: '友好商人',
    description: '一位独行商人邀请你进行一次私下交易，价格比市场更优惠。',
    icon: '🤝',
    choices: [
      {
        id: 'buy-food',
        label: '购买食品',
        description: '用 150 金币购买 5 单位食品',
        result: {
          credits: -150,
          cargo: [{ goodId: 'food', quantity: 5 }],
          message: '你用优惠的价格买到了 5 单位合成食品！',
        },
      },
      {
        id: 'buy-crystal',
        label: '购买水晶',
        description: '用 600 金币购买 3 单位水晶',
        result: {
          credits: -600,
          cargo: [{ goodId: 'crystal', quantity: 3 }],
          message: '这笔交易太划算了！你获得了 3 单位能量水晶。',
        },
      },
      {
        id: 'decline',
        label: '婉拒',
        description: '不参与交易',
        result: {
          message: '你婉拒了商人的邀请，继续航行。',
        },
      },
    ],
  },
  {
    id: 'asteroid-field',
    title: '小行星带',
    description: '航线前方出现了密集的小行星带，你需要做出选择。',
    icon: '☄️',
    choices: [
      {
        id: 'through',
        label: '穿越小行星带',
        description: '快速但有碰撞风险',
        result: {
          shield: -30,
          credits: 400,
          message: '你在小行星间穿梭时采集到了一些稀有矿物（+400金币），但护盾受到了损伤（-30）。',
        },
      },
      {
        id: 'around',
        label: '绕道而行',
        description: '安全但浪费时间',
        result: {
          credits: -50,
          message: '绕道消耗了更多燃料，损失了 50 金币。',
        },
      },
    ],
  },
  {
    id: 'mysterious-signal',
    title: '神秘信号',
    description:
      '飞船接收器突然捕获到一段来源不明的加密信号，它来自附近一片未被标记的星域...',
    icon: '📡',
    initialStageId: 'signal-detected',
    stages: [
      {
        id: 'signal-detected',
        description:
          '飞船接收器突然捕获到一段来源不明的加密信号，它来自附近一片未被标记的星域。信号的频率非常规律，不像是自然现象。',
        choices: [
          {
            id: 'investigate',
            label: '调查信号源',
            description: '前往未知星域，可能有重大发现或危险',
            nextStage: 'alien-encounter',
          },
          {
            id: 'decode-here',
            label: '原地解码',
            description: '尝试远程解密内容，消耗一些时间',
            result: {
              credits: 150,
              message:
                '你成功解码了部分内容，获得了一份古代星图碎片，卖给了收藏家（+150金币）。',
            },
          },
          {
            id: 'ignore-signal',
            label: '忽略信号',
            description: '太危险了，继续原定航线',
            result: {
              message: '你关闭了接收器，心中略感遗憾。也许错过了什么，也许躲过了一劫。',
            },
          },
        ],
      },
      {
        id: 'alien-encounter',
        title: '未知文明',
        icon: '👽',
        description:
          '你跟随信号抵达坐标点，一艘巨大的外星飞船静静地悬浮在前方。一道柔和的光束照射在你的舰桥上，对方似乎在尝试沟通...',
        choices: [
          {
            id: 'diplomacy',
            label: '友好外交',
            description: '开启通用翻译频道，表达和平意愿',
            nextStage: 'diplomacy-result',
          },
          {
            id: 'battle',
            label: '启动武器系统',
            description: '先发制人，对方可能怀有敌意',
            nextStage: 'battle-result',
          },
          {
            id: 'flee',
            label: '撤离',
            description: '启动超空间引擎，迅速撤离',
            result: {
              shield: -15,
              message:
                '紧急跃迁对护盾造成了冲击（-15护盾），但你成功脱离了未知星域。外星人的意图，将永远是个谜。',
            },
          },
        ],
      },
      {
        id: 'diplomacy-result',
        title: '星际友谊',
        icon: '🌐',
        description:
          '外星文明被你的诚意打动！他们是一支古老的银河贸易商队，愿意与你进行互惠合作。',
        choices: [
          {
            id: 'accept-gift',
            label: '接受贸易合作',
            description: '获得珍贵的外星科技和物资',
            result: {
              credits: 1500,
              cargo: [
                { goodId: 'crystal', quantity: 5 },
                { goodId: 'medicine', quantity: 4 },
              ],
              message:
                '你获得了外星科技核心（+1500金币）、5 单位能量水晶以及 4 单位高级医疗物资！银河中多了一位朋友。',
            },
          },
          {
            id: 'request-tech',
            label: '请求护盾修复',
            description: '请他们帮忙修复飞船护盾',
            result: {
              shield: 999,
              credits: 300,
              message:
                '外星工程师使用纳米机器人完全修复了你的护盾系统，并附赠了 300 金币的星际通行费。',
            },
          },
        ],
      },
      {
        id: 'battle-result',
        title: '星际冲突',
        icon: '💥',
        description:
          '你的攻击打穿了外星飞船的外层护盾，但对方的防御系统迅速反击——这不是你该招惹的文明！',
        choices: [
          {
            id: 'surrender',
            label: '立即停火投降',
            description: '损失财产，但保住性命',
            result: {
              credits: -400,
              shield: -40,
              message:
                '你放下武器道歉。外星文明没收了你的部分货物和金币（-400金币，-40护盾）作为惩罚，但允许你离开。',
            },
          },
          {
            id: 'fight-to-end',
            label: '战斗到底',
            description: '拼死一搏，可能全军覆没',
            result: {
              credits: 600,
              shield: -80,
              removeCargo: true,
              message:
                '激战后你侥幸获胜，从外星飞船残骸中找到了 600 金币的稀有元件，但护盾几乎耗尽且损失了大量货物！',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'ancient-ruins',
    title: '古代遗迹',
    description: '探测器在附近行星地表发现了疑似史前文明的遗迹结构...',
    icon: '🏛️',
    initialStageId: 'ruins-detected',
    stages: [
      {
        id: 'ruins-detected',
        description:
          '探测器在附近行星地表发现了疑似史前文明的遗迹结构，读数显示地下可能存在巨大的能量反应。',
        choices: [
          {
            id: 'land-explore',
            label: '降落探索',
            description: '组织地面小队深入遗迹',
            nextStage: 'inside-ruins',
          },
          {
            id: 'orbital-scan',
            label: '轨道深度扫描',
            description: '安全但信息不完整',
            result: {
              credits: 200,
              message:
                '扫描数据被星际考古学会以 200 金币的价格收购，数据中似乎提到了一个被封印的区域...',
            },
          },
          {
            id: 'skip',
            label: '标记后离开',
            description: '不冒险，下次再来',
            result: {
              message: '你在星图上标记了坐标，也许将来会有更充分的准备再来探索。',
            },
          },
        ],
      },
      {
        id: 'inside-ruins',
        title: '遗迹深处',
        icon: '🗿',
        description:
          '你深入遗迹，在最深处发现一个巨大的石门，门上雕刻着警告符号与开启方法。石门两侧各有一个凹槽，似乎在等待选择...',
        choices: [
          {
            id: 'left-glyph',
            label: '激活左侧符文',
            description: '符文描绘着星辰与财富',
            result: {
              credits: 1200,
              cargo: [{ goodId: 'crystal', quantity: 6 }],
              message:
                '石门打开露出古代宝藏！你获得了 1200 金币的古币和 6 单位能量水晶，满载而归。',
            },
          },
          {
            id: 'right-glyph',
            label: '激活右侧符文',
            description: '符文描绘着守护者和武器',
            result: {
              shield: 50,
              credits: -100,
              message:
                '守护者的古代科技被激活，护盾被强化了 50 点！但启动仪式消耗了 100 金币的能量晶体。',
            },
          },
          {
            id: 'both-glyphs',
            label: '同时激活两侧',
            description: '贪婪？还是真正的钥匙？',
            nextStage: 'trap-or-treasure',
          },
        ],
      },
      {
        id: 'trap-or-treasure',
        title: '命运抉择',
        icon: '⚖️',
        description:
          '警报声大作！中央祭坛开始剧烈震动，系统陷入混乱——你只有几秒钟的时间做出最终判断！',
        choices: [
          {
            id: 'grab-and-run',
            label: '抢走祭坛上的物品就跑',
            description: '冒着机关伤害的风险夺取宝物',
            result: {
              credits: 2000,
              shield: -60,
              removeCargo: true,
              message:
                '你抢走了祭坛上的古代圣物（+2000金币），但机关重创了护盾（-60），撤离时还丢失了部分货物！',
            },
          },
          {
            id: 'kneel-and-wait',
            label: '放下武器，跪地静待',
            description: '相信古代文明的善意',
            result: {
              credits: 800,
              shield: 30,
              cargo: [{ goodId: 'medicine', quantity: 6 }],
              message:
                '光芒散去，你毫发无伤！祭坛认可了你的勇气与克制，赠予 800 金币、护盾升级 +30，以及 6 单位高级医疗物资。',
            },
          },
        ],
      },
    ],
  },
];

export const getRandomEvent = (): GameEvent => {
  return EVENTS[Math.floor(Math.random() * EVENTS.length)];
};
