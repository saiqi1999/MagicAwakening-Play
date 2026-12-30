// All clocks in this file use simulated seconds. No DOM, wall clock or persistence.
export const eras = [
  [
    '低魔时代',
    '魔法店主',
    2,
    '这条街上，魔法只能用来搬货和清扫。直到某天，一根没卖出去的木棍在学徒手里亮了起来。',
  ],
  ['隐魔时代', '教派领袖', 10, '午夜的订单从不署名。给秘密教会送去法器，把赚到的知识用来追踪林中的魔物。'],
  ['高魔时代', '学院院长', 12, '王室的信使第一次走了正门。法师可以公开授课了，学院也接到了第一份讨伐委托。'],
  ['魔权时代', '诸国盟主', 14, '魔王已败，王室将国家交托给学院。使节和军队共用同一条补给线。'],
  ['星神时代', '星球主宰', 15, '国境线消失的那天，天空出现了另一条边界。让半神带着星核，迎战最后的守望者。'],
  [
    '因果时代',
    '时间见证者',
    31,
    '账簿最后一页夹着一根木棍。它来自你开店的第一天。因果终章尚在构思中，本次旅程至此。',
  ],
]
export const rules = {
  gold: ['初始金币', 120, 10, 5000, 10, '新开局'],
  sale: ['售价倍率', 1, 0.2, 8, 0.1, '倍'],
  speed: ['生产速度', 1, 0.25, 6, 0.05, '倍'],
  mana: ['浓度倍率', 1, 0.1, 10, 0.1, '倍'],
  goal: ['隐魔门槛', 1000, 100, 10000, 100, '浓度'],
  next: ['高魔门槛', 10000, 1000, 50000, 500, '浓度'],
  wage: ['招募费用', 40, 0, 500, 5, '金币'],
  drain: ['每批耗魔', 25, 5, 100, 5, '点'],
  rest: ['回魔速度', 20, 2, 100, 2, '每秒'],
  gem: ['宝石概率', 22, 0, 100, 1, '%'],
  cost: ['清剿费用', 60, 0, 500, 5, '知识'],
  boss: ['敌方生命', 1, 0.1, 5, 0.1, '倍'],
  damage: ['法术伤害', 1, 0.2, 8, 0.1, '倍'],
  reserve: ['每架容量', 9, 1, 100, 1, '件 · 超出自动出售'],
  round: ['交战间隔', 1.18, 0.55, 3, 0.01, '秒'],
  reward: ['教会每单补贴', 30, 0, 200, 5, '金币'],
  advance: ['每次时代奖励', 400, 0, 2000, 50, '金币'],
}
export const audioRules = {
  volume: ['音乐音量', 42, 0, 100, 1, '%'],
  rate: ['播放速率', 1, 0.6, 1.5, 0.01, '倍'],
  bass: ['低频', 0, -12, 12, 0.5, 'dB'],
  mid: ['中频', 0, -12, 12, 0.5, 'dB'],
  treble: ['高频', 0, -12, 12, 0.5, 'dB'],
  tone: ['低通截止', 18000, 600, 20000, 100, 'Hz'],
  space: ['空间混响', 12, 0, 75, 1, '%'],
  delay: ['回声量', 0, 0, 65, 1, '%'],
  time: ['回声间隔', 340, 60, 950, 10, 'ms'],
  pan: ['左右声像', 0, -100, 100, 1, '%'],
  fade: ['切歌淡化', 1.2, 0.1, 5, 0.1, '秒'],
}
export const styleRules = {
  paper: ['纸面明度', 103, 65, 125, 1, '%'],
  art: ['插画饱和', 113, 0, 200, 1, '%'],
  grid: ['网格深度', 11, 0, 40, 1, '%'],
  curve: ['曲线张力', 57, 0, 120, 1, '%'],
  width: ['线条粗细', 3, 1, 7, 0.5, 'px'],
  flow: ['流光速度', 1, 0, 3, 0.1, '倍'],
  glow: ['辉光半径', 5, 0, 16, 1, 'px'],
  figure: ['战斗立绘', 100, 75, 125, 1, '%'],
  projectile: ['法术大小', 100, 30, 220, 5, '%'],
  particles: ['命中火花', 8, 0, 22, 1, '颗'],
  recoil: ['受击位移', 9, 0, 24, 1, 'px'],
}
export const looks = [
  ['鎏金羊皮纸', '#ffca60', '#54e1e5', 103, 113, 11],
  ['旧书墨绘', '#ecd5a3', '#98e3b1', 96, 0, 16],
  ['月光星图', '#9ccfff', '#ecadff', 107, 88, 8],
  ['草药手稿', '#973d22', '#0c6356', 104, 75, 12],
  ['秘仪牌桌', '#ff9862', '#6cefd1', 98, 90, 9],
  ['Q 版学院', '#e35591', '#216ddd', 102, 106, 10],
  ['像素黄昏', '#ffcc55', '#69ffe9', 102, 105, 14],
]
// name, art, base sale price, purchase price if importable, era
export const items = {
  wood: ['木板', 0, 3, 2],
  rod: ['木棍', 21, 7],
  cloth: ['布料', 4, 4, 3],
  leather: ['皮革', 19, 5, 4],
  shirt: ['布衣', 16, 10],
  glove: ['手套', 19, 11],
  coat: ['风衣', 16, 22],
  ore: ['原矿', 18, 11, 10],
  iron: ['铁矿', 18, 8],
  silver: ['银矿', 18, 16],
  gem: ['宝石', 3, 38],
  seed: ['种子', 22, 2, 1],
  herb: ['药草', 5, 5],
  bottle: ['玻璃瓶', 20, 3, 2],
  water: ['溶液', 20, 4, 3],
  potion: ['治疗药水', 17, 23],
  silk: ['丝绸', 4, 7, 5, 1],
  crystal: ['碎晶', 3, 14, 11, 1],
  wand: ['魔杖', 9, 42, , 1],
  robe: ['法袍', 16, 40, , 1],
  book: ['法术书', 10, 27, , 1],
  elixir: ['魔药', 20, 45, , 1],
  scroll: ['元素卷轴', 23, 80, , 2],
  relic: ['遗物', 14, 250, , 3],
  dust: ['星尘', 15, 35, 25, 4],
  core: ['星核', 28, 510, , 4],
}
// station, icon, inputs, product, seconds, world magic, era, on-duty mage?, special action
const recipes = {
  woodwork: ['木工作坊', 1, ['wood'], 'rod', 2.8, 4],
  sew: ['裁缝铺', 16, ['cloth'], 'shirt', 3.4, 6],
  glove: ['皮具工坊', 19, ['leather'], 'glove', 3, 6],
  coat: ['成衣工坊', 16, ['cloth', 'leather'], 'coat', 4, 14],
  assay: ['矿石鉴定', 3, ['ore'], 'iron', 3.2, 12, 0, 0, 'assay'],
  plant: ['药圃', 5, ['seed'], 'herb', 2.6, 8],
  brew: ['炼金锅', 6, ['herb', 'bottle', 'water'], 'potion', 3.6, 118, 0, 1],
  polish: ['晶石研磨', 3, ['crystal'], 'gem', 3, 28, 1],
  wand: ['魔杖工坊', 9, ['rod', 'gem', 'silk'], 'wand', 4, 210, 1, 1],
  robe: ['法袍工坊', 16, ['shirt', 'silk'], 'robe', 3, 62, 1],
  book: ['誊写室', 10, ['silk', 'herb'], 'book', 3, 74, 1],
  elixir: ['药剂室', 20, ['potion', 'gem'], 'elixir', 4, 135, 1],
  study: ['法术研究', 10, ['wand', 'book'], 'knowledge', 4, 340, 1, 0, 'task'],
  study2: ['炼金研究', 10, ['potion', 'elixir'], 'knowledge', 4, 410, 1, 0, 'task'],
  study3: ['遗迹准备', 12, ['wand', 'robe', 'elixir'], 'knowledge', 5, 560, 1, 0, 'task'],
  scroll: ['卷轴书桌', 23, ['book', 'potion'], 'scroll', 4, 350, 2, 1],
  relic: ['遗物熔炉', 27, ['wand', 'scroll'], 'relic', 5, 590, 3, 1],
  core: ['星核祭坛', 15, ['dust', 'relic'], 'core', 6, 1200, 4, 1],
  sell: ['魔法商店', 2, ['*', '*', '*'], null, 1.25, 1, 0, 0, 'sale'],
  rack: ['置物架', 27, ['*', '*', '*'], null, 0.65, 0, 0, 0, 'rack'],
  dorm: ['整备宿舍', 7, ['*', '*', '*'], null, 1, 0, 0, 0, 'dorm'],
  arena: ['讨伐目标', 26, [], null, 1, 0, 1, 1, 'arena'],
}
for (const [k, a] of Object.entries(items)) {
  if (a[3] != null)
    recipes['buy_' + k] = [
      {
        wood: '木材市场',
        cloth: '布料市场',
        bottle: '玻璃工坊',
        water: '溶液商人',
        leather: '皮革市场',
        seed: '种子商人',
        ore: '矿场',
        dust: '星尘采集',
      }[k] || a[0] + '商人',
      a[1],
      [],
      k,
      k === 'cloth' ? 3 : 2.4,
      0,
      a[4] || 0,
      0,
      'buy',
    ]
}
export const R = Object.fromEntries(
  Object.entries(recipes).map(([k, [name, icon, input, out, time, xp, era = 0, staff = 0, type = 'craft']]) => [
    k,
    { name, icon, input, out, time, xp, era, staff, type },
  ]),
)
const defaults = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v[1]]))
export function config() {
  const table = {}
  for (const [k, r] of Object.entries(R))
    table[k] = {
      time: r.time,
      xp: r.xp,
      count: { study: 15, study2: 22, study3: 42 }[k] || 1,
      inputs: r.input.map((key) => ({ key, n: 1 })),
    }
  return {
    version: 2,
    music: { ...defaults(audioRules), track: 0, on: true },
    values: defaults(rules),
    style: { ...defaults(styleRules), skin: 0, line: looks[0][1], person: looks[0][2] },
    table,
    prices: Object.fromEntries(Object.entries(items).map(([k, v]) => [k, { sell: v[2], buy: v[3] ?? 0 }])),
  }
}
export const copy = (x) => JSON.parse(JSON.stringify(x))
export function checked(x) {
  const out = config()
  const num = (v, min, max, int = false) => {
    if (!Number.isFinite(v) || v < min || v > max || (int && !Number.isInteger(v))) throw Error('数值超出范围')
    return v
  }
  if (x.version === 1) {
    x = copy(x)
    x.version = 2
    x.music = out.music
    x.table.rack = x.table.vault || out.table.rack
    x.style = { ...out.style, ...x.style }
    x.table.arena = out.table.arena
    x.values.round = out.values.round
  }
  if (x.version !== 2) throw Error('版本不兼容')
  for (const [group, defs] of [
    ['values', rules],
    ['style', styleRules],
    ['music', audioRules],
  ])
    for (const [key, [, , lo, hi]] of Object.entries(defs)) out[group][key] = num(x[group][key], lo, hi)
  out.style.skin = num(x.style.skin, 0, looks.length - 1, true)
  out.music.track = num(x.music.track, 0, 1, true)
  out.music.on = x.music.on !== false
  for (const k of ['line', 'person']) {
    if (!/^#[a-fA-F0-9]{6}$/.test(x.style[k])) throw Error('颜色异常')
    out.style[k] = x.style[k]
  }
  for (const [k, p] of Object.entries(out.prices))
    for (const f of ['sell', 'buy']) p[f] = num(x.prices[k][f], 0, 10000, true)
  for (const [k, t] of Object.entries(out.table)) {
    const r = x.table[k]
    t.time = num(r.time, 0.2, 120)
    t.xp = num(r.xp, 0, 50000, true)
    t.count = num(r.count, 1, 1000, true)
    if (['craft', 'assay', 'task'].includes(R[k].type)) {
      if (!Array.isArray(r.inputs) || r.inputs.length < 1 || r.inputs.length > 4) throw Error('输入口数量异常')
      t.inputs = r.inputs.map(({ key, n }) => {
        if (!Object.hasOwn(items, key) || typeof key !== 'string') throw Error('物品异常')
        return { key, n: num(n, 1, 20, true) }
      })
    }
  }
  return out
}
export const label = (k) => (k === 'knowledge' ? '知识' : k === '*' ? '任意商品' : items[k]?.[0] || '')
export const elements = ['火', '水', '土', '风', '自然', '光', '暗']
export const spells = ['火球术', '冰锥术', '土墙', '风刃', '荆棘', '圣光', '暗蚀']
export const enemies = [
  ['雾林魔狼', 11, 620, 0, 15],
  ['遗迹远征', 26, 930, 0, 21],
  ['赤焰魔王', 13, 2600, 0, 32],
  ['霜河王国', 26, 3200, 0, 39],
  ['晨星王国', 14, 4200, 0, 43],
  ['噬星泰坦', 30, 12500, 0, 56],
]
export const plans = [
  ['街角小店', 2, 0, '木棍与布衣，双线送货', 'starter'],
  ['风衣裁制', 16, 0, '布料与皮革合流', 'coat'],
  ['矿石鉴定', 3, 0, '随机开出铁、银或宝石', 'assay'],
  ['学徒炼金', 6, 0, '三料合成，学徒往返宿舍', 'brew'],
  ['秘密教会', 10, 1, '合成魔杖与法术书，换取知识', 'study'],
  ['魔杖置架', 9, 1, '为出征法师储备武器', 'wand'],
  ['法袍置架', 16, 1, '制造并储存防具', 'robe'],
  ['药剂置架', 17, 0, '备好出征用的治疗药水', 'brew'],
  ['卷轴研习', 23, 2, '用卷轴培养学院学生', 'scroll'],
  ['遗物锻造', 27, 3, '铸造诸国的力量', 'relic'],
  ['星核祭坛', 15, 4, '合成星核，晋升半神', 'core'],
]
export const skirmish = plans.length
plans.push(['魔物试炼', 11, 1, '三名法师对阵魔狼 · 仅工坊', 'skirmish'])
const uid = (g) => ++g.serial
export function fresh(c, compact = false) {
  const g = {
    version: 2,
    serial: 0,
    era: 0,
    coins: c.values.gold,
    xp: 0,
    knowledge: 0,
    fame: 0,
    hired: 0,
    made: {},
    sold: {},
    boards: [],
    victories: {},
    clock: 0,
    rate: 1,
  }
  blueprint(g, c, 0, false, compact)
  return g
}
export function newBoard(g, name) {
  const b = { id: uid(g), name, nodes: [], edges: [] }
  g.boards.push(b)
  g.active = b.id
  return b
}
export const board = (g) => g.boards.find((x) => x.id === g.active)
export const X = 144,
  Y = 136,
  slots = 3
export const nodeSize = (n) => (n.k === 'arena' ? [472, 366] : [184, 230])
export function place(b, n, x, y) {
  const [w, h] = nodeSize(n)
  const cx = Math.round(x / X) * X,
    cy = Math.round(y / Y) * Y
  // Reserve whole cells, including the corridor for ports and lines.
  for (let dist = 0; ; dist++) {
    for (let i = dist; i >= -dist; i--)
      for (let j = -dist; j <= dist; j++) {
        if (Math.abs(i) + Math.abs(j) !== dist) continue
        const a = cx + i * X,
          t = cy + j * Y
        if (
          !b.nodes.some((o) => {
            if (o === n) return false
            const [ow, oh] = nodeSize(o)
            return a < o.x + ow + 35 && o.x < a + w + 35 && t < o.y + oh + 34 && o.y < t + h + 34
          })
        ) {
          n.x = a
          n.y = t
          return n
        }
      }
  }
}
export function make(g, b, k, x, y) {
  const n = {
    id: uid(g),
    k,
    p: 0,
    paused: false,
    buf: [],
    people: [],
    done: 0,
    active: false,
    reason: '待启动',
    lv: 1,
  }
  place(b, n, x, y)
  b.nodes.push(n)
  return n
}
export const staffed = (n) => n.k === 'dorm' || !!R[n.k].staff
export const gear = ['wand', 'robe', 'potion', 'scroll', 'relic', 'core']
export const battleOn = (g) => g.boards.flatMap((b) => b.nodes).find((n) => n.fight?.hp > 0)
export function accepts(src, key, dst) {
  if (!key) return false
  if (src.k === 'rack' || src.k === 'arena') return true
  if (dst?.k === 'dorm' && !gear.includes(R[src.k].out)) return false
  const r = R[src.k]
  return (
    !!r.out &&
    r.out !== 'knowledge' &&
    (key === '*' || (r.type === 'assay' ? ['iron', 'silver', 'gem'].includes(key) : r.out === key))
  )
}
export function disconnect(b, e) {
  if (!e) return
  if (e.i === -1) {
    const dorm = b.nodes.find((n) => n.id === e.s),
      station = b.nodes.find((n) => n.id === e.d)
    if (station && dorm) dorm.people.push(...station.people.splice(0))
  }
  b.edges = b.edges.filter((x) => x !== e)
}
export function join(b, c, src, dst, i) {
  if (!src || !dst || src === dst || !b.nodes.includes(src) || !b.nodes.includes(dst))
    return '请选择同一画布上的另一张卡'
  if (i === -1) {
    if (src.k !== 'dorm' || !R[dst.k].staff) return '圆形端口连接宿舍和岗位'
    for (const e of [...b.edges]) if (e.i === -1 && (e.s === src.id || e.d === dst.id)) disconnect(b, e)
  } else {
    const key = c.table[dst.k].inputs[i]?.key
    if (!accepts(src, key, dst))
      return dst.k === 'dorm' ? '宿舍只接收装备、药水或卷轴' : key ? '这里需要' + label(key) : '接口不匹配'
    b.edges = b.edges.filter((e) => e.d !== dst.id || e.i !== i)
  }
  b.edges.push({ s: src.id, d: dst.id, i })
  return ''
}
export function reconcile(g, c) {
  for (const b of g.boards) {
    for (const e of [...b.edges]) {
      const s = b.nodes.find((n) => n.id === e.s),
        d = b.nodes.find((n) => n.id === e.d)
      if (!s || !d || (e.i >= 0 && !accepts(s, c.table[d.k].inputs[e.i]?.key, d))) disconnect(b, e)
    }
    for (const n of b.nodes) if (n.k !== 'arena') n.p = 0
  }
}
export function team(b, n) {
  const e = b.edges.find((e) => e.i === -1 && (e.s === n.id || e.d === n.id))
  return e ? b.nodes.filter((x) => x.id === e.s || x.id === e.d).flatMap((x) => x.people) : n.people
}
export function hire(g, c, b, n, free = false) {
  if (n.k !== 'dorm' || !b.nodes.includes(n) || team(b, n).length >= slots || (!free && g.coins < c.values.wage))
    return false
  if (!free) g.coins -= c.values.wage
  const count = g.hired++,
    el = count === 0 ? 0 : Math.floor(Math.random() * (Math.random() < 0.14 ? 7 : 5))
  const h = {
    id: uid(g),
    name:
      ['露娜', '西蒙', '芙蕾', '艾泽', '罗莎', '阿诺', '希尔', '莱茵', '米娅', '伊恩', '雪莉', '洛安'][
        count % 12
      ] + (count >= 12 ? Math.floor(count / 12) + 1 : ''),
    el,
    talent: count === 0 ? 3 : 1 + Math.floor(Math.random() * 4),
    hp: 100,
    mp: 100,
    kit: [],
    learned: false,
    delay: 1.2,
  }
  n.people.push(h)
  return h
}
export function moveNode(g, b, n, to) {
  if (!n || !to || b === to || !b.nodes.includes(n) || !g.boards.includes(to)) return false
  for (const e of [...b.edges]) if (e.s === n.id || e.d === n.id) disconnect(b, e)
  b.nodes.splice(b.nodes.indexOf(n), 1)
  place(to, n, Math.min(0, ...to.nodes.map((t) => t.x)) - 2 * X, 0)
  to.nodes.push(n)
  return true
}
// Manual sorting is local. The person or items always land in another visible node.
export function sortLocal(g, b, n, h, mode, dst) {
  if (n?.k !== 'dorm' || !b.nodes.includes(n) || !n.people.includes(h)) return false
  if (mode === 'unload' && h.kit.length) {
    const rack = make(g, b, 'rack', n.x + 2 * X, n.y)
    rack.buf = h.kit.splice(0)
    return rack
  }
  if (mode !== 'transfer') return false
  if (dst && (!b.nodes.includes(dst) || dst === n || dst.k !== 'dorm' || team(b, dst).length >= slots))
    return false
  dst ??= make(g, b, 'dorm', n.x + 2 * X, n.y)
  n.people.splice(n.people.indexOf(h), 1)
  dst.people.push(h)
  h.delay = 1.2
  return dst
}
export function removeNode(g, b, n) {
  if ((n.k === 'dorm' && team(b, n).length) || (n.k === 'rack' && n.buf.length)) return false
  for (const e of [...b.edges]) if (e.s === n.id || e.d === n.id) disconnect(b, e)
  if (n.people.length) return false
  b.nodes = b.nodes.filter((t) => t !== n)
  if (n.buf.length) {
    const rack = make(g, b, 'rack', n.x, n.y)
    rack.buf = n.buf.splice(0)
  }
  return true
}
export function target(g, c, n, k, free = false) {
  if (n.k !== 'arena' || n.fight?.hp > 0 || !enemies[k]) return false
  if (!free) {
    if (
      g.era < [1, 2, 2, 3, 3, 4][k] ||
      (g.victories[k] && k !== 1) ||
      g.boards.some((b) => b.nodes.some((t) => t.fight?.k === k && t.fight.hp > 0))
    )
      return false
    if (!k) {
      if (g.knowledge < c.values.cost) return false
      g.knowledge -= c.values.cost
    }
  }
  const hp = Math.round(enemies[k][2] * c.values.boss)
  n.fight = { k, hp, max: hp, last: '等待法师进入目标节点', hits: 0, cd: 0.58 }
  return true
}
export function expedition(g, c, k, preview = false) {
  const previous = g.active
  const b = newBoard(g, preview ? '魔物试炼' : enemies[k][0])
  const rack = make(g, b, 'rack', 0, 0),
    home = make(g, b, 'dorm', X * 2, Y),
    n = make(g, b, 'arena', X * 4, 0)
  join(b, c, rack, home, 0)
  join(b, c, home, n, -1)
  if (!target(g, c, n, k, preview)) {
    g.boards.pop()
    g.active = previous
    return
  }
  for (let j = 0; j < (preview ? 3 : 1); j++) {
    const h = hire(g, c, b, home, preview)
    if (h && preview) {
      h.el = [0, 1, 4][j]
      h.learned = true
      h.delay = 0.69 + j * 0.14
    }
  }
  if (preview) {
    n.rehearse = true
    rack.buf = ['wand', 'robe', 'potion', 'wand', 'potion', 'robe', 'potion', 'wand', 'robe']
  }
  return n
}
export function migrate(old, c) {
  if (!old) return fresh(c)
  if (old.version === 2) return old
  const g = copy(old)
  g.version = 2
  g.hired = g.heroes.length
  // Keep up to three active fighters together. Keep the remaining free mages in spare dormitories.
  const battling = g.heroes.filter((h) => h.fight && !h.home).slice(0, slots)
  const initial = g.active
  let fallback
  for (const b of g.boards) {
    const orig = b.nodes
    b.nodes = []
    for (const n of orig) {
      if (n.k === 'vault' || n.k.startsWith('get_')) n.k = 'rack'
      n.people = []
      place(b, n, n.x, n.y)
      b.nodes.push(n)
    }
  }
  const camp = g.battle && battling.length ? make(g, board(g), 'dorm', 2 * X, 0) : null
  for (const h of g.heroes) {
    let home = g.boards
      .flatMap((b) => b.nodes)
      .find((n) => n.k === 'dorm' && n.id === h.home && n.people.length < 3)
    if (camp && battling.includes(h)) home = camp
    if (!home) {
      if (!fallback || fallback.people.length === 3) fallback = make(g, board(g), 'dorm', 0, 0)
      home = fallback
    }
    delete h.home
    delete h.fight
    h.delay = 1
    home.people.push(h)
  }
  for (const [k, num] of Object.entries(g.stock))
    if (num > 0) {
      const n = make(g, board(g), 'rack', -2 * X, 0)
      n.buf = Array(num).fill(k)
    }
  if (g.battle) {
    const t = make(g, board(g), 'arena', 4 * X, 0)
    t.fight = { ...g.battle, cd: 1 }
    if (camp) join(board(g), c, camp, t, -1)
  }
  delete g.heroes
  delete g.stock
  delete g.battle
  delete g.auto
  delete g.filter
  delete g.minTalent
  g.active = initial
  reconcile(g, c)
  return g
}

export function blueprint(g, c, index, ready = true, compact = false) {
  const [name, , , , key] = plans[index],
    b = newBoard(g, name)
  if (!index) {
    const [l, f, a, t, m] = [
      ['buy_wood', 0, 0],
      ['buy_cloth', 0, 2 * Y],
      ['woodwork', 2 * X, Y],
      ['sew', 2 * X, 3 * Y],
      ['sell', 4 * X, 2 * Y],
    ].map(([k, x, y], i) => {
      if (compact) {
        const [col, row] = [
          [0, 0],
          [0, 4],
          [1, 2],
          [1, 6],
          [2, 4],
        ][i]
        x = col * X
        y = row * Y
      }
      return make(g, b, k, x, y)
    })
    join(b, c, l, a, 0)
    join(b, c, f, t, 0)
    join(b, c, a, m, 0)
    if (ready) join(b, c, t, m, 1)
    l.p = 0.41
    f.p = 0.22
    a.buf.push('rod')
    a.p = 0.14
    return b
  }
  // Build a recipe tree from the current workshop sheet. A cycle ends at a local rack.
  let row = 0
  function branch(k, depth, path) {
    const start = row,
      children = [],
      spec = c.table[k]
    for (const { key } of k === 'rack' ? [] : spec.inputs) {
      let sub =
        key === 'gem'
          ? 'polish'
          : items[key][3] != null
            ? 'buy_' + key
            : Object.keys(R).find((r) => R[r].out === key && R[r].type === 'craft')
      if (!sub || path.includes(sub) || depth >= 7 || b.nodes.length > 60 || R[sub].era > g.era) sub = 'rack'
      children.push(branch(sub, depth + 1, [...path, k]))
    }
    if (!children.length) row++
    if (R[k].staff) row++
    const n = make(g, b, k, -depth * 2 * X, (start + row - 1) * Y)
    children.forEach((v, i) => join(b, c, v, n, i))
    if (R[k].staff) {
      const home = make(g, b, 'dorm', -(depth + 1) * 2 * X, (row - 1) * 2 * Y)
      join(b, c, home, n, -1)
      if (ready) hire(g, c, b, home)
    }
    return n
  }
  const root = branch(key, 0, [])
  if (R[key].out !== 'knowledge') join(b, c, root, make(g, b, index < 4 ? 'sell' : 'rack', 2 * X, root.y + Y), 0)
  // Keep the three ingredient alchemy lesson compact.
  if (
    key === 'brew' &&
    c.table.brew.inputs.map((x) => x.key).join() === 'herb,bottle,water' &&
    b.nodes.length === 7 &&
    b.nodes.some((x) => x.k === 'buy_seed')
  ) {
    const pos = {
      buy_seed: [0, 0],
      plant: [2, 0],
      buy_bottle: [2, 2],
      buy_water: [2, 4],
      dorm: [4, 4],
      brew: [4, 1],
      sell: [6, 2],
      rack: [6, 2],
    }
    for (const n of b.nodes)
      if (pos[n.k]) {
        n.x = pos[n.k][0] * X
        n.y = pos[n.k][1] * Y
      }
  }
  return b
}
export function power(h) {
  return Math.round(
    (9 + h.talent * 3 + (h.kit.includes('wand') ? 25 : 0) + (h.learned ? 26 + h.talent * 6 : 0)) *
      (h.kit.includes('relic') ? 2 : 1) *
      (h.kit.includes('core') ? 3 : 1),
  )
}
function fight(g, c, n, dt, emit) {
  let f = n.fight
  n.active = false
  if (n.rehearse && f?.hp === 0 && !n.paused) {
    f.cooldown = (f.cooldown ?? 2.6) - dt
    if (f.cooldown <= 0) {
      target(g, c, n, f.k, true)
      f = n.fight
    }
  }
  const ready = n.people.filter((h) => !h.rest)
  if (!f || f.hp <= 0 || n.paused || !ready.length) return
  n.active = true
  f.cd -= dt
  if (f.cd > 0) return
  const h = ready[f.hits % ready.length]
  f.cd = c.values.round * (1.12 - h.talent * 0.04)
  const crit = Math.random() < 0.14
  const damage = Math.max(1, Math.round(power(h) * c.values.damage * (crit ? 1.6 : 1)))
  f.hp = Math.max(0, f.hp - damage)
  f.hits++
  const retaliate = f.hp
    ? Math.ceil(enemies[f.k][4] * (h.kit.includes('robe') ? 0.55 : 1) * (h.learned && h.el === 2 ? 0.72 : 1))
    : 0
  f.last = h.name + ' · ' + (h.learned ? spells[h.el] : '魔弹') + '  −' + damage + (crit ? ' 暴击' : '')
  h.hp = Math.max(0, h.hp - retaliate)
  h.mp = Math.max(0, h.mp - 12)
  if (h.hp <= 30 && h.kit.includes('potion')) {
    h.hp += 65
    h.kit.splice(h.kit.indexOf('potion'), 1)
  }
  emit('hit', n, { id: h.id, el: h.el, damage, retaliate })
  if (h.hp <= 0 || h.mp < 12) {
    h.rest = true
    h.leave = 0.65
  }
  if (!f.hp) {
    n.active = false
    for (const p of n.people) {
      p.rest = true
      p.leave = 0.78
    }
    if (n.rehearse) return
    g.victories[f.k] = (g.victories[f.k] || 0) + 1
    if (f.k === 1) {
      g.fame += 30
      n.buf.push('gem', 'gem', 'gem')
    }
    if (f.k === 3 || f.k === 4) n.buf.push('relic')
    emit('win', n, f.k)
  }
}
function supplies(g, n, people, source) {
  for (const h of people) {
    if ((n.filter && elements[h.el] !== n.filter) || h.talent < (n.minTalent || 1)) continue
    for (let i = 0; i < 3; i++) {
      const rack = source(i)
      if (!rack || rack.paused) continue
      const idx = rack.buf.findIndex(
        (k) =>
          gear.includes(k) && !h.kit.includes(k) && (items[k][4] || 0) <= g.era && (k !== 'scroll' || !h.learned),
      )
      if (idx < 0) continue
      const key = rack.buf.splice(idx, 1)[0]
      if (key === 'scroll') h.learned = Math.random() < 0.55 + h.talent * 0.12
      else h.kit.push(key)
    }
  }
}
function commute(g, c, n, job, source, dt) {
  if (job)
    for (const p of [...job.people]) {
      if (p.rest || job.paused || (job.k === 'arena' && !job.fight?.hp)) {
        p.leave = (p.leave || 0) - dt
        if (p.leave > 0) continue
        job.people.splice(job.people.indexOf(p), 1)
        n.people.push(p)
        p.delay = 0.8
        p.leave = 0
      }
    }
  if (n.paused) return
  n.equipDelay = (n.equipDelay || 0) - dt
  if (n.equipDelay <= 0) {
    supplies(g, n, n.people, source)
    n.equipDelay = 0.25
  }
  for (const p of [...n.people]) {
    p.mp = Math.min(100, p.mp + dt * c.values.rest)
    if (p.hp < 100 && g.coins >= 1) {
      const meal = Math.min(dt * 15, 100 - p.hp)
      g.coins -= meal * 0.035
      p.hp += meal
    }
    if (p.hp < 100 || p.mp < 100) continue
    p.rest = false
    p.delay = (p.delay || 0) - dt
    if (!job || job.paused || job.people.length >= slots || p.delay > 0 || (job.k === 'arena' && !job.fight?.hp))
      continue
    n.people.splice(n.people.indexOf(p), 1)
    job.people.push(p)
  }
}
export function tick(g, c, dt, emit = () => {}) {
  g.clock += dt
  for (const b of g.boards) {
    const nodes = new Map(b.nodes.map((n) => [n.id, n])),
      capacity = new Map(),
      lines = new Map(),
      jobs = new Map()
    for (const e of b.edges) {
      const d = nodes.get(e.d)
      if (e.i === -1) jobs.set(e.s, d)
      else capacity.set(e.s, (capacity.get(e.s) || 0) + c.table[d.k].inputs[e.i].n)
      lines.set(e.d + '/' + e.i, nodes.get(e.s))
    }
    for (const n of b.nodes) {
      if (n.k === 'dorm') commute(g, c, n, jobs.get(n.id), (i) => lines.get(n.id + '/' + i), dt)
    }
    for (const n of b.nodes) {
      const r = R[n.k],
        t = c.table[n.k],
        source = (i) => lines.get(n.id + '/' + i)
      const stop = (why) => {
        n.reason = why
        n.active = false
      }
      if (n.paused) {
        stop('已暂停')
        continue
      }
      if (n.k === 'arena') {
        fight(g, c, n, dt, emit)
        continue
      }
      if (n.k === 'dorm') {
        n.active = !!n.people.length
        n.p = n.people.length ? Math.min(...n.people.map((h) => h.mp)) * 0.01 : 0
        n.reason = n.people.some((h) => h.hp < 100 && g.coins < 1)
          ? '缺少伙食费'
          : n.people.some((h) => h.rest)
            ? '进食 · 回魔'
            : n.people.length
              ? '等待出发'
              : jobs.get(n.id)?.people.length
                ? '全员在岗'
                : '点击招募'
        continue
      }
      const staff = n.people.filter((h) => !h.rest && h.mp >= c.values.drain)
      if (r.staff) {
        for (const h of n.people) if (h.mp < c.values.drain) h.rest = true
        if (!staff.length) {
          stop(!source(-1) ? '未接宿舍' : source(-1).people.length ? '等待换班' : '宿舍缺人')
          continue
        }
      }

      if (r.out && r.out !== 'knowledge' && n.buf.length >= Math.max(4, t.count, capacity.get(n.id) || 0)) {
        stop('出口已满')
        continue
      }
      if (r.type === 'buy' && g.coins < c.prices[r.out].buy) {
        stop('金币不足')
        continue
      }
      const sink = ['sale', 'rack'].includes(r.type)
      let batches = [],
        missing = ''
      if (sink) {
        for (let j = 0; j < t.inputs.length; j++) {
          const src = source((n.done + j) % t.inputs.length)
          if (src?.buf.length) {
            batches.push([src, 0])
            break
          }
        }
        if (!batches.length) {
          stop('等待到货')
          continue
        }
      } else {
        for (const [i, a] of t.inputs.entries()) {
          const src = source(i)
          if (!src) {
            missing = '未接' + label(a.key)
            break
          }
          for (let j = 0; j < a.n; j++) {
            const idx = src.buf.findIndex((v, l) => v === a.key && !batches.some(([s, m]) => s === src && m === l))
            if (idx < 0) {
              missing = '等待' + label(a.key)
              break
            }
            batches.push([src, idx])
          }
          if (missing) break
        }
        if (missing) {
          stop(missing)
          continue
        }
      }
      n.active = true
      n.reason =
        { buy: '采购中', sale: '出售中', task: '研究中', assay: '鉴定中', rack: '接收中' }[r.type] || '制作中'
      n.p += (dt * c.values.speed * Math.max(1, staff.length) * (1 + (n.lv - 1) * 0.4)) / t.time
      if (n.p < 1) continue
      n.p = Math.min(0.999, n.p - 1)
      n.done++
      const used = batches[0]?.[0].buf[batches[0]?.[1]]
      batches.sort((a, b) => b[1] - a[1]).forEach(([s, i]) => s.buf.splice(i, 1))
      g.xp += t.xp * c.values.mana
      if (r.staff) {
        const h = staff[(n.done - 1) % staff.length]
        h.mp = Math.max(0, h.mp - c.values.drain)
        if (h.mp < c.values.drain) h.rest = true
      }
      if (r.type === 'buy') g.coins -= c.prices[r.out].buy
      if (r.type === 'sale' || (r.type === 'rack' && n.buf.length >= c.values.reserve)) {
        const income = Math.round(c.prices[used].sell * c.values.sale)
        g.coins += income
        g.sold[used] = (g.sold[used] || 0) + 1
        emit('cash', n, income)
      } else if (r.type === 'rack') n.buf.push(used)
      else if (r.type === 'task') {
        g.coins += c.values.reward
        g.knowledge += t.count
        emit('knowledge', n, t.count)
      } else {
        const key =
          r.type === 'assay'
            ? Math.random() * 100 < c.values.gem
              ? 'gem'
              : Math.random() < 0.45
                ? 'silver'
                : 'iron'
            : r.out
        for (let a = 0; a < t.count; a++) n.buf.push(key)
        g.made[key] = (g.made[key] || 0) + t.count
        if (key === 'potion' && g.made[key] === t.count) emit('first', n)
      }
    }
  }
}
export function requireFor(g, c) {
  return [
    [
      [!!g.made.potion, '制成一瓶治疗药水'],
      [g.xp >= c.values.goal, '魔力浓度达到 ' + c.values.goal],
    ],
    [
      [!!g.victories[0], '清剿雾林魔狼'],
      [g.xp >= c.values.next, '魔力浓度达到 ' + c.values.next],
    ],
    [
      [g.fame >= 60, '王国声望达到 60'],
      [!!g.victories[2], '击败赤焰魔王'],
    ],
    [
      [!!g.victories[3], '统一霜河王国'],
      [!!g.victories[4], '统一晨星王国'],
    ],
    [
      [
        g.boards.some((b) => b.nodes.some((n) => n.people.some((h) => h.kit.includes('core')))),
        '为一名法师装备星核',
      ],
      [!!g.victories[5], '击败噬星泰坦'],
    ],
    [],
  ][g.era]
}
export function advance(g, c) {
  if (!canAdvance(g, c)) return false
  g.era++
  g.coins += c.values.advance
  return true
}
export const canAdvance = (g, c) => g.era < 5 && requireFor(g, c).every(([ok]) => ok)
export function trial(c, i, opponent = 0) {
  const g = fresh(c)
  g.coins += i >= 4 ? 2000 : 0
  g.era = plans[i][2]
  if (i) {
    g.boards = []
    if (i === skirmish) {
      g.era = [1, 2, 2, 3, 3, 4][opponent] || 1
      expedition(g, c, opponent, true)
    } else blueprint(g, c, i, true)
  } else join(board(g), c, board(g).nodes[3], board(g).nodes[4], 1)
  if (g.era >= 1) {
    g.xp = g.era === 1 ? c.values.goal : c.values.next
    g.knowledge = 70
  }
  return g
}
