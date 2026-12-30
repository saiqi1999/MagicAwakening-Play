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
  reserve: ['单品库存上限', 5, 1, 100, 1, '超出自动售出'],
  reward: ['教会每单补贴', 30, 0, 200, 5, '金币'],
  advance: ['每次时代奖励', 400, 0, 2000, 50, '金币'],
}
export const styleRules = {
  paper: ['纸面明度', 103, 65, 125, 1, '%'],
  art: ['插画饱和', 113, 0, 200, 1, '%'],
  grid: ['网格深度', 11, 0, 40, 1, '%'],
  curve: ['曲线张力', 57, 0, 120, 1, '%'],
  width: ['线条粗细', 3, 1, 7, 0.5, 'px'],
  flow: ['流光速度', 1, 0, 3, 0.1, '倍'],
  glow: ['辉光半径', 5, 0, 16, 1, 'px'],
}
export const looks = [
  ['鎏金羊皮纸', '#ffca60', '#54e1e5', 103, 113, 11],
  ['旧书墨绘', '#ecd5a3', '#98e3b1', 96, 0, 16],
  ['月光星图', '#9ccfff', '#ecadff', 107, 88, 8],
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
  vault: ['仓库', 7, ['*', '*', '*'], null, 0.65, 0, 0, 0, 'vault'],
  dorm: ['学徒宿舍', 7, [], null, 1, 0, 0, 0, 'dorm'],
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
  recipes['get_' + k] = ['仓库取货', a[1], [], k, 1, 0, a[4] || 0, 0, 'get']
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
    version: 1,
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
  if (x.version !== 1) throw Error('版本不兼容')
  for (const [group, defs] of [
    ['values', rules],
    ['style', styleRules],
  ])
    for (const [key, [, , lo, hi]] of Object.entries(defs)) out[group][key] = num(x[group][key], lo, hi)
  out.style.skin = num(x.style.skin, 0, 2, true)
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
  ['魔杖入库', 9, 1, '为出征法师储备武器', 'wand'],
  ['法袍入库', 16, 1, '制造并储存防具', 'robe'],
  ['药剂入库', 17, 0, '备好出征用的治疗药水', 'brew'],
  ['卷轴研习', 23, 2, '用卷轴培养学院学生', 'scroll'],
  ['遗物锻造', 27, 3, '铸造诸国的力量', 'relic'],
  ['星核祭坛', 15, 4, '合成星核，晋升半神', 'core'],
]
const uid = (g) => ++g.serial
export function fresh(c) {
  const g = {
    version: 1,
    serial: 0,
    era: 0,
    coins: c.values.gold,
    xp: 0,
    knowledge: 0,
    fame: 0,
    stock: {},
    made: {},
    sold: {},
    heroes: [],
    boards: [],
    victories: {},
    battle: null,
    clock: 0,
    rate: 1,
    auto: false,
    filter: '',
    minTalent: 1,
  }
  blueprint(g, c, 0, false)
  return g
}
export function newBoard(g, name) {
  const b = { id: uid(g), name, nodes: [], edges: [] }
  g.boards.push(b)
  g.active = b.id
  return b
}
export const board = (g) => g.boards.find((x) => x.id === g.active)
export function make(g, b, k, x, y) {
  const n = { id: uid(g), k, x, y, p: 0, paused: false, buf: [], done: 0, active: false, reason: '待启动', lv: 1 }
  b.nodes.push(n)
  return n
}
export function accepts(src, key) {
  return (
    !!R[src.k].out &&
    R[src.k].out !== 'knowledge' &&
    (key === '*' || (src.k === 'assay' ? ['iron', 'silver', 'gem'].includes(key) : key === R[src.k].out))
  )
}
export function join(b, c, src, dst, i) {
  if (!src || !dst || src === dst) return '请选择另一张卡'
  if (i === -1) {
    if (src.k !== 'dorm' || !R[dst.k].staff) return '青色端口连接宿舍和岗位'
    b.edges = b.edges.filter((e) => e.i !== -1 || (e.s !== src.id && e.d !== dst.id))
  } else {
    const key = c.table[dst.k].inputs[i]?.key
    if (!accepts(src, key)) return key ? '这里需要' + label(key) : '接口不匹配'
    b.edges = b.edges.filter((e) => e.d !== dst.id || e.i !== i)
  }
  b.edges.push({ s: src.id, d: dst.id, i })
  return ''
}
export function reconcile(g, c) {
  for (const b of g.boards) {
    b.edges = b.edges.filter((e) => {
      const s = b.nodes.find((n) => n.id === e.s),
        d = b.nodes.find((n) => n.id === e.d)
      return s && d && (e.i === -1 || accepts(s, c.table[d.k].inputs[e.i]?.key))
    })
    for (const n of b.nodes) n.p = 0
  }
}
export function hire(g, c, force = false) {
  if (!force && g.coins < c.values.wage) return false
  if (!force) g.coins -= c.values.wage
  const count = g.heroes.length,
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
    rest: false,
    kit: [],
    learned: false,
    fight: false,
    home: 0,
    cd: 0,
  }
  g.heroes.push(h)
  return h
}
export function assign(g, h, home) {
  if (home) for (const a of g.heroes) if (a.home === home) a.home = 0
  h.fight = false
  h.home = home
}
export function removeNode(g, b, n) {
  for (const h of g.heroes) if (h.home === n.id) h.home = 0
  b.nodes = b.nodes.filter((x) => x !== n)
  b.edges = b.edges.filter((e) => e.s !== n.id && e.d !== n.id)
  for (const k of n.buf) g.stock[k] = (g.stock[k] || 0) + 1
}
export function blueprint(g, c, index, ready = true) {
  const [name, , , , key] = plans[index],
    b = newBoard(g, name)
  if (!index) {
    const [l, f, a, t, m] = [
      ['buy_wood', 0, 0],
      ['buy_cloth', 0, 290],
      ['woodwork', 351, 58],
      ['sew', 351, 348],
      ['sell', 702, 174],
    ].map(([k, x, y]) => make(g, b, k, x, y))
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
  // Build a recipe tree from the current workshop sheet. A cycle ends at a warehouse outlet.
  let row = 0,
    max = 0
  function branch(k, depth, path) {
    const start = row,
      children = [],
      spec = c.table[k]
    max = Math.max(depth, max)
    for (const { key } of spec.inputs) {
      let sub =
        key === 'gem'
          ? 'polish'
          : items[key][3] != null
            ? 'buy_' + key
            : Object.keys(R).find((r) => R[r].out === key && R[r].type === 'craft')
      if (!sub || path.includes(sub) || depth >= 7 || b.nodes.length > 60 || R[sub].era > g.era) sub = 'get_' + key
      children.push(branch(sub, depth + 1, [...path, k]))
    }
    if (!children.length) row++
    if (R[k].staff) row++
    const n = make(g, b, k, -depth * 322, (start + row - 1) * 142)
    children.forEach((v, i) => join(b, c, v, n, i))
    if (R[k].staff) {
      const home = make(g, b, 'dorm', -(depth + 1) * 322, (row - 1) * 284)
      join(b, c, home, n, -1)
      let h = g.heroes.find((h) => !h.home && !h.fight && !h.veteran && !h.kit.length && !h.learned)
      if (!h && ready) h = hire(g, c)
      if (h) assign(g, h, home.id)
    }
    return n
  }
  const root = branch(key, 0, [])
  if (R[key].out !== 'knowledge') join(b, c, root, make(g, b, index < 4 ? 'sell' : 'vault', 322, root.y + 45), 0)
  // Keep the three ingredient alchemy lesson compact.
  if (
    key === 'brew' &&
    c.table.brew.inputs.map((x) => x.key).join() === 'herb,bottle,water' &&
    b.nodes.length === 7 &&
    b.nodes.some((x) => x.k === 'buy_seed')
  ) {
    const pos = {
      buy_seed: [0, 0],
      plant: [304, 0],
      buy_bottle: [304, 284],
      buy_water: [304, 568],
      dorm: [924, 519],
      brew: [621, 241],
      sell: [940, 102],
      vault: [940, 102],
    }
    for (const n of b.nodes) if (pos[n.k]) [n.x, n.y] = pos[n.k]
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
export function equip(g, h, k) {
  if (h.kit.includes(k)) {
    h.kit.splice(h.kit.indexOf(k), 1)
    g.stock[k] = (g.stock[k] || 0) + 1
  } else if (g.stock[k] > 0) {
    g.stock[k]--
    h.kit.push(k)
  } else return false
  return true
}
export function train(g, h) {
  if (!g.stock.scroll || h.learned) return
  g.stock.scroll--
  h.learned = Math.random() < 0.55 + h.talent * 0.12
  return h.learned
}
export function openBattle(g, c, k) {
  if (g.battle || (g.victories[k] && k !== 1)) return
  if (!k) {
    if (g.knowledge < c.values.cost) return
    g.knowledge -= c.values.cost
  }
  const hp = Math.round(enemies[k][2] * c.values.boss)
  g.battle = { k, hp, max: hp, last: '等待派遣法师', hits: 0 }
}
function fight(g, c, dt, emit) {
  const f = g.battle
  if (!f) return
  const party = g.heroes.filter((h) => h.fight && !h.rest && !h.home).slice(0, 3)
  for (const h of party) {
    h.veteran = true
    h.cd -= dt
    if (h.cd > 0) continue
    h.cd = 1.45 - h.talent * 0.1
    const crit = Math.random() < 0.15
    const damage = Math.round(power(h) * c.values.damage * (crit ? 2 : 1))
    f.hp -= damage
    f.hits++
    f.last = h.name + ' · ' + (h.learned ? spells[h.el] : '魔弹') + '  −' + damage + (crit ? ' 暴击' : '')
    h.hp = Math.max(
      0,
      h.hp -
        Math.ceil(enemies[f.k][4] * (h.kit.includes('robe') ? 0.55 : 1) * (h.learned && h.el === 2 ? 0.72 : 1)),
    )
    h.mp = Math.max(0, h.mp - 12)
    if (h.hp <= 30 && h.kit.includes('potion')) {
      h.hp += 65
      h.kit.splice(h.kit.indexOf('potion'), 1)
    }
    if (h.hp <= 0 || h.mp < 12) h.rest = true
    if (f.hp <= 0) {
      g.victories[f.k] = (g.victories[f.k] || 0) + 1
      if (f.k === 1) {
        g.fame += 30
        g.stock.gem = (g.stock.gem || 0) + 3
      }
      if (f.k === 3 || f.k === 4) g.stock.relic = (g.stock.relic || 0) + 1
      g.battle = null
      for (const a of g.heroes) a.fight = false
      emit('win', f.k)
      break
    }
  }
}
export function tick(g, c, dt, emit = () => {}) {
  g.clock += dt
  for (const h of g.heroes) {
    if (h.rest || (!h.home && !h.fight)) {
      h.mp = Math.min(100, h.mp + dt * c.values.rest)
      if (h.hp < 100 && g.coins >= 1) {
        const eat = Math.min(100 - h.hp, dt * 15)
        g.coins -= eat * 0.035
        h.hp += eat
      }
      if (h.hp >= 100 && h.mp >= 100) h.rest = false
    }
    if (g.era >= 2 && g.auto && h.talent >= g.minTalent && (!g.filter || g.filter === elements[h.el])) {
      train(g, h)
      for (const k of ['wand', 'robe', 'potion']) if (!h.kit.includes(k)) equip(g, h, k)
    }
  }
  fight(g, c, dt, emit)
  for (const b of g.boards) {
    const nodes = new Map(b.nodes.map((n) => [n.id, n]))
    const capacity = new Map()
    for (const e of b.edges)
      if (e.i >= 0) {
        const qty = c.table[nodes.get(e.d).k].inputs[e.i].n
        capacity.set(e.s, (capacity.get(e.s) || 0) + qty)
      }
    const lines = new Map(b.edges.map((e) => [e.d + '/' + e.i, nodes.get(e.s)]))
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
      if (r.type === 'dorm') {
        const h = g.heroes.find((h) => h.home === n.id)
        n.p = h ? h.mp / 100 : 0
        n.active = !!h && !h.rest
        n.reason = !h ? '点击招募' : (h.rest ? '休息中' : h.name) + ' · ' + Math.floor(h.mp) + ' 魔力'
        continue
      }
      const staff = r.staff && g.heroes.find((h) => h.home === source(-1)?.id)
      if (r.staff) {
        if (!staff) {
          stop(source(-1) ? '宿舍缺人' : '未接宿舍')
          continue
        }
        if (source(-1).paused) {
          stop('宿舍已暂停')
          continue
        }
        if (staff.mp < c.values.drain) staff.rest = true
        if (staff.rest) {
          stop('学徒休息中')
          continue
        }
      }
      if (r.out && r.out !== 'knowledge' && n.buf.length >= Math.max(4, t.count, capacity.get(n.id) || 0)) {
        stop('库存已满')
        continue
      }
      if (r.type === 'buy' && g.coins < c.prices[r.out].buy) {
        stop('金币不足')
        continue
      }
      if (r.type === 'get' && !g.stock[r.out]) {
        stop('仓库缺货')
        continue
      }
      const sink = ['sale', 'vault'].includes(r.type)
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
        { buy: '采购中', get: '出库中', sale: '出售中', task: '研究中', assay: '鉴定中', vault: '入库中' }[
          r.type
        ] || '制作中'
      n.p += (dt * c.values.speed * (1 + (n.lv - 1) * 0.4)) / t.time
      if (n.p < 1) continue
      n.p = Math.min(0.999, n.p - 1)
      n.done++
      const used = batches[0]?.[0].buf[batches[0]?.[1]]
      batches.sort((a, b) => b[1] - a[1]).forEach(([s, i]) => s.buf.splice(i, 1))
      g.xp += t.xp * c.values.mana
      if (staff) {
        staff.mp = Math.max(0, staff.mp - c.values.drain)
        if (staff.mp < c.values.drain) staff.rest = true
      }
      if (r.type === 'buy') g.coins -= c.prices[r.out].buy
      if (r.type === 'get') g.stock[r.out]--
      if (r.type === 'sale' || (r.type === 'vault' && (g.stock[used] || 0) >= c.values.reserve)) {
        const income = Math.round(c.prices[used].sell * c.values.sale)
        g.coins += income
        g.sold[used] = (g.sold[used] || 0) + 1
        emit('cash', n, income)
      } else if (r.type === 'vault') g.stock[used] = (g.stock[used] || 0) + 1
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
      [g.heroes.some((h) => h.kit.includes('core')), '为一名法师装备星核'],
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
export function trial(c, i) {
  const g = fresh(c)
  g.coins += i >= 4 ? 2000 : 0
  g.era = plans[i][2]
  if (i) {
    g.boards = []
    blueprint(g, c, i, true)
  } else join(board(g), c, board(g).nodes[3], board(g).nodes[4], 1)
  if (g.era >= 1) {
    g.xp = c.values.goal
    g.knowledge = 70
    for (let j = 0; j < 3; j++) {
      const h = hire(g, c, true)
      h.kit = ['wand', 'robe', 'potion']
      h.learned = g.era >= 2
    }
  }
  return g
}
