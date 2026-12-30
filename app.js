import {
  R,
  items,
  config,
  checked,
  copy,
  styleRules,
  rules,
  looks,
  plans,
  eras,
  requireFor,
  canAdvance,
  advance,
  blueprint,
  fresh,
  board,
  make,
  newBoard,
  removeNode,
  join,
  reconcile,
  hire,
  assign,
  power,
  equip,
  train,
  elements,
  spells,
  enemies,
  openBattle,
  tick,
  trial,
  label,
  accepts,
} from './engine.js'
const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)],
  clamp = (v, l, h) => Math.max(l, Math.min(h, v))
const paths = {
  plus: 'M12 4v16M4 12h16',
  minus: 'M4 12h16',
  close: 'm5 5 14 14M5 19 19 5',
  next: 'm9 5 7 7-7 7',
  down: 'm5 9 7 7 7-7',
  back: 'M21 12H3m8 8-8-8 8-8',
  aim: 'M3 9V4h5M16 4h5v5M3 15v5h5m8 0h5v-5M7 12h10m-5-5v10',
  play: 'm6 4 13 8-13 8Z',
  pause: 'M8 5v14m8-14v14',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3c-1 .4-1 1-1 2m0 3h.01',
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M5 9l4 .5M5 13l4 .5m6-4 4-.5m-4 4.5 4-.5',
  people: 'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21q1-7 8-7t8 7Zm15-10a4 4 0 0 0 0-7m1 10q3 1 3 6',
  boards: 'm12 2 10 5-10 5L2 7Zm10 10-10 5-10-5m20 5-10 5-10-5',
  quest: 'M5 20a2 2 0 0 1-2-2V4m2 16h13q3 0 3-4H8q0 4-3 4ZM3 4q0-2 3-2h12v14M7 7h7M7 11h5',
  lab: 'M4 7h5m4 0h7M3 17h10m4 0h4M9 4h4v6H9Zm4 10h4v6h-4Z',
  battle: 'm3 3 4 1 13 14-2 2L4 7Zm10 15 5-5m-7 2-5 6-3-3 5-5m-3 0 6 6m2-11 4-4 4-1-1 4-4 4',
  hammer: 'm13 10-10 9 2 2 10-9M5 7q4-6 10-4l7 7-4 4-7-7q-2-2-6 0Z',
  return: 'M9 4 3 10l6 6M4 10h10a6 6 0 0 1 0 12h-2',
  check: 'M4 12l5 5L20 6',
  sparkle: 'm12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z',
  flask: 'M8 2h8m-6 0v7l-7 11q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10',
  save: 'M5 3h12l4 4v14H3V3ZM7 3v6h9V3M7 21v-8h10v8',
  trash: 'M3 5h18M9 5V2h6v3M6 5l1 16h10l1-16M10 9v8m4-8v8',
}
const ic = (k, s = 20) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${['play', 'sparkle'].includes(k) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${k === 'pause' ? 4 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const pic = (i, sz = 48) =>
  `<span class="pic ${i > 15 ? 'items' : ''}" style="width:${sz}px;height:${sz}px;background-position:${((i % 4) * 100) / 3}% ${(Math.floor((i % 16) / 4) * 100) / 3}%"></span>`
const coin = '<i class="coin" aria-hidden="true"></i>',
  stone = '<i class="stone" aria-hidden="true"></i>'
const button = (act, html, cls = '', attr = '') =>
  `<button data-do="${act}" class="${cls}" ${attr}>${html}</button>`
const ctrl = (act, k, title, cls = '') => button(act, ic(k), cls, `aria-label="${title}" title="${title}"`)
const fmt = (x) =>
  x >= 1e9
    ? (x / 1e9).toFixed(2) + 'B'
    : x >= 1e6
      ? (x / 1e6).toFixed(2) + 'M'
      : x >= 10000
        ? (x / 1000).toFixed(1) + 'K'
        : Math.floor(x).toLocaleString('en-US')
const key = 'magic-awakening-v1-',
  W = 184,
  H = 230
const save = (k, v) => {
  try {
    localStorage.setItem(key + k, JSON.stringify(v))
  } catch {
    toast('浏览器无法保存，请检查存储空间')
  }
}
const read = (k) => {
  try {
    return JSON.parse(localStorage.getItem(key + k))
  } catch {
    return null
  }
}
function readConfig(k) {
  try {
    return checked(read(k))
  } catch {
    return null
  }
}
let activeConfig = readConfig('rules') || config(),
  draft = readConfig('draft') || copy(activeConfig)
let main = read('game') || fresh(activeConfig),
  lab = false,
  sample = 3,
  sandbox = null,
  g = main,
  c = activeConfig
let panel = '',
  tab = '采购',
  labtab = '数值',
  selected = 0,
  editKey = 'brew',
  qMode = '合成',
  drawerScroll = 0,
  cleanMsg
const B = () => board(g),
  node = (id) => B().nodes.find((n) => n.id === +id)
function persist() {
  if (lab) save('draft', draft)
  else {
    save('game', main)
    save('rules', activeConfig)
  }
}
function toast(msg) {
  $('#toast').textContent = msg
  $('#toast').classList.add('show')
  clearTimeout(cleanMsg)
  cleanMsg = setTimeout(() => $('#toast').classList.remove('show'), 2400)
}
const stage = $('#stage'),
  world = $('#world'),
  desk = $('#desk')
let cam = { x: 0, y: 0, z: 1 },
  vertical = false,
  link = null,
  drag = null,
  points = new Map(),
  pinch = null,
  anim = [],
  frameNodes = new Map()
function xy(n) {
  return vertical ? [n.y * 0.82, n.x * 0.94] : [n.x, n.y]
}
function center() {
  const w = desk.clientWidth,
    h = desk.clientHeight,
    top = $('#context').offsetTop + $('#context').offsetHeight + 10,
    bot = h - $('#bottom').offsetTop + 9
  return [
    w / 2,
    (top + h - bot) / 2,
    Math.max(140, w - 52),
    Math.max(120, h - top - bot - (h > 590 && w > 680 ? 34 : 8)),
  ]
}
function fit() {
  const [cx, cy, w, h] = center(),
    list = B().nodes.map(xy)
  if (!list.length) {
    cam = { x: cx - W / 2, y: cy - H / 2, z: 1 }
    transform()
    return
  }
  const xs = list.map((p) => p[0]),
    ys = list.map((p) => p[1])
  const x = Math.min(...xs),
    y = Math.min(...ys),
    dx = Math.max(...xs) - x + W,
    dy = Math.max(...ys) - y + H
  const z = clamp(Math.min(w / dx, h / dy), 0.09, 1.3)
  cam = { z, x: cx - (x + dx / 2) * z, y: cy - (y + dy / 2) * z }
  transform()
}
function transform() {
  world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`
  $('#grid').style.backgroundPosition = `${cam.x}px ${cam.y}px`
  $('#grid').style.backgroundSize = `${40 * cam.z}px ${40 * cam.z}px`
  $('#zoom').textContent = Math.round(cam.z * 100) + '%'
}
function local(x, y) {
  return [(x - cam.x) / cam.z, (y - cam.y) / cam.z]
}
function zoom(value, x = center()[0], y = center()[1]) {
  const [a, b] = local(x, y)
  cam.z = clamp(value, 0.08, 2.25)
  cam.x = x - a * cam.z
  cam.y = y - b * cam.z
  transform()
}
function coord(e) {
  const r = stage.getBoundingClientRect()
  return [e.clientX - r.x, e.clientY - r.y]
}
function header() {
  $('#top').innerHTML = `<div class="brand"><img src="star.svg" alt=""><strong>魔力觉醒</strong></div>
 ${button('era', `<span>${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ'][g.era]}</span>${eras[g.era][0]} ${ic('down', 15)}`, 'era')}
 <div class="stats">
 ${button('stock', coin + '<b id="money"></b>', 'money', 'title="金币与仓库"')}
 ${g.era >= 1 ? button('stock', ic('book', 17) + '<b id="knowledge"></b>', 'knowledge', 'title="知识"') : ''}
 ${button('era', `${stone}<div><div class="line"><span>魔力浓度</span><b id="xp"></b></div><div class="track"><i id="xpBar"></i></div></div>`, 'mana')}
 </div>${lab ? button('exit', ic('back', 17) + '返回游戏', 'gold labBtn') : button('enter', ic('lab', 18) + '工坊', 'labBtn')}${ctrl('help', 'help', '玩法说明', 'help')}`
  $('#bottom').innerHTML =
    `<div class="tools">${ctrl('minus', 'minus', '缩小')}${button('fit', '100%', '', 'id="zoom" title="居中所有建筑"')}${ctrl('plus', 'plus', '放大')}${ctrl('fit', 'aim', '适应画布', 'fit')}</div>
 <div class="dock">${button('build', ic('hammer', 22) + '建造', 'gold')}${button('plans', ic('book', 21) + '图纸')}${button('heroes', ic('people', 21) + '法师')}${button('battle', ic('battle', 21) + '征战')}</div>
 <div class="time">${ctrl('toggle', g.rate ? 'pause' : 'play', g.rate ? '暂停' : '继续')}${button('speed', (g.rate || g.lastRate || 1) + '×', '', 'title="切换 1、2、4 倍速"')}</div>`
  $('#board').innerHTML = ic('boards', 18) + `<span>${B().name}</span>` + ic('down', 14)
  updateHUD()
  transform()
}
function hint() {
  if (canAdvance(g, c)) return ['时代跃迁', '进入' + eras[g.era + 1][0], 'era']
  if (g.battle)
    return [
      '战斗中',
      enemies[g.battle.k][0] + ' · ' + Math.ceil((100 * g.battle.hp) / g.battle.max) + '%',
      'battle',
    ]
  if (g.coins < 5) return ['周转金', '领取应急订单', 'stock']
  if (lab) return ['试验场', (customKey ? R[customKey].name : plans[sample][0]) + ' · 独立运行', 'plans']
  if (g.era === 0) {
    if (!g.sold.shirt && B().nodes.some((n) => n.k === 'sew')) {
      const ok = B().edges.some((e) => node(e.s)?.k === 'sew' && node(e.d)?.k === 'sell')
      return ok ? ['首次交付', '等待布衣售出', 'quest'] : ['第一笔订单', '将裁缝铺连到魔法商店', 'quest']
    }
    if (!g.made.potion) {
      const brew = g.boards.find((b) => b.nodes.some((n) => n.k === 'brew'))
      if (brew) return ['炼金学徒', '让学徒上岗，制出治疗药水', 'quest']
      return ['新的委托', '打开图纸，搭建学徒炼金', 'plans']
    }
    return ['世界觉醒', '积累 ' + fmt(c.values.goal) + ' 魔力浓度', 'era']
  }
  if (g.era === 1 && !g.victories[0])
    return g.knowledge < c.values.cost
      ? ['秘密教会', '收集知识 ' + fmt(g.knowledge) + ' / ' + c.values.cost, 'plans']
      : ['首次清剿', '派遣法师挑战雾林魔狼', 'battle']
  return ['时代目标', requireFor(g, c).find((x) => !x[0])?.[1] || '因果终章 · 旅程暂告一段落', 'era']
}
function put(el, s) {
  if (el && el.textContent !== String(s)) el.textContent = s
}
function updateHUD() {
  put($('#money'), fmt(g.coins))
  put($('#knowledge'), fmt(g.knowledge))
  const target = [c.values.goal, c.values.next][g.era]
  put($('#xp'), fmt(g.xp) + (target ? ' / ' + fmt(target) : ''))
  $('#xpBar').style.width = (target ? Math.min(100, (g.xp * 100) / target) : 100) + '%'
  const [name, msg, act] = hint(),
    goal = $('#goal')
  if (goal.dataset.last !== name + msg) {
    goal.innerHTML = ic('quest', 18) + `<b>${name}</b><span>${msg}</span>` + ic('next', 14)
    goal.dataset.last = name + msg
    goal.dataset.do = act
    goal.classList.toggle('ready', canAdvance(g, c))
  }
  $('#pause').hidden = !!g.rate
}
function style() {
  const a = c.style,
    s = desk.style
  desk.dataset.skin = a.skin
  for (const [k, v] of Object.entries({
    line: a.line,
    person: a.person,
    paper: a.paper + '%',
    art: a.art + '%',
    grid: a.grid / 100,
    wire: a.width,
    glow: a.glow + 'px',
  }))
    s.setProperty('--' + k, v)
}
function caption(n) {
  const r = R[n.k],
    t = c.table[n.k],
    i = label(r.out)
  if (r.type === 'buy') return i + ' ×' + t.count + '  ·  −' + c.prices[r.out].buy + ' 金'
  if (r.type === 'sale') return '售出 ' + fmt(n.done) + ' 件'
  if (r.type === 'dorm') return '学徒  ' + (g.heroes.some((h) => h.home === n.id) ? '1' : '0') + ' / 1'
  if (r.type === 'vault') return '收货 ' + fmt(n.done) + ' 件'
  if (r.type === 'task') return '知识 +' + t.count + ' · ' + c.values.reward + ' 金'
  if (r.type === 'assay') return '鉴定 ×' + t.count
  return i + ' ×' + t.count
}
const canOut = (n) => R[n.k].out && R[n.k].out !== 'knowledge'
function socket(n, i) {
  let u = 0,
    v = 0.5
  const total = c.table[n.k].inputs.length
  if (i === 'o') u = 1
  else if (i === 'h' || i === 'r') {
    u = i === 'h' ? 0.3 : 0.7
    v = 1
  } else if (i === 'd' || i === 'b') {
    u = i === 'd' ? 0.3 : 0.7
    v = 0
  } else v = 0.5 + (i - (total - 1) / 2) * (total === 4 ? 0.185 : 0.23)
  return vertical ? [v * W, u * H] : [u * W, v * H]
}
const personPort = (i) => ['h', 'r', 'd', 'b'].includes(i)
function port(n, i) {
  const [l, t] = socket(n, i),
    human = personPort(i)
  const title = human
    ? { h: '人员入口', r: '休息出口', d: '上岗出口', b: '宿舍入口' }[i]
    : i === 'o'
      ? '输出' + label(R[n.k].out)
      : '接收' + label(c.table[n.k].inputs[i].key)
  return `<button class="port ${human ? 'person' : ''}" data-pin="${n.id}:${i}" aria-label="${R[n.k].name} ${title}" title="${title}" style="left:${l}px;top:${t}px"><i></i></button>`
}
function showNodes() {
  frameNodes.clear()
  $('#nodes').innerHTML = B()
    .nodes.map((n) => {
      const r = R[n.k],
        t = c.table[n.k],
        [x, y] = xy(n)
      const sockets =
        t.inputs.map((a, i) => port(n, i)).join('') +
        (canOut(n) ? port(n, 'o') : '') +
        (r.staff ? port(n, 'h') + port(n, 'r') : n.k === 'dorm' ? port(n, 'd') + port(n, 'b') : '')
      return `<article class="card" data-node="${n.id}" style="transform:translate(${x}px,${y}px)" tabindex="0" aria-label="${r.name}">
   <div class="paper"></div><div class="title">${r.name}</div><div class="painting">${pic(r.icon, 105)}</div>
   <div class="caption">${caption(n)}</div><div class="progress"><i></i></div>
   <div class="status"></div>${n.lv > 1 ? `<span class="lvl">+${n.lv - 1}</span>` : ''}
   ${r.staff ? '<div class="worker"></div>' : ''}${sockets}
   </article>`
    })
    .join('')
  for (const el of $$('.card'))
    frameNodes.set(+el.dataset.node, {
      el,
      bar: el.querySelector('.progress i'),
      state: el.querySelector('.status'),
      cap: el.querySelector('.caption'),
      worker: el.querySelector('.worker'),
    })
  wires()
  nodesUpdate()
}
function nodesUpdate() {
  const b = B()
  for (const n of b.nodes) {
    const a = frameNodes.get(n.id)
    if (!a) continue
    a.bar.style.transform = 'scaleX(' + n.p + ')'
    a.el.classList.toggle('idle', !n.active)
    const info =
      n.k === 'dorm'
        ? ''
        : n.active
          ? ' · ' + (c.table[n.k].time / c.values.speed / (1 + (n.lv - 1) * 0.4)).toFixed(1) + 's'
          : n.buf.length
            ? ' · ' + n.buf.length + '件'
            : ''
    put(a.state, n.reason + info)
    if (['sell', 'vault', 'dorm'].includes(n.k)) put(a.cap, caption(n))
    if (a.worker) {
      const h = g.heroes.find((h) => h.home === b.edges.find((e) => e.i === -1 && e.d === n.id)?.s)
      put(a.worker, h ? (h.rest ? '休息' : Math.floor(h.mp)) : '空')
    }
  }
}
function absolute(n, i) {
  const [x, y] = xy(n),
    [u, v] = socket(n, i)
  return [x + u, y + v]
}
function curve([x, y], [a, b], type = 'o') {
  const amount = c.style.curve / 100
  const human = personPort(type),
    reverse = ['d', 'h'].includes(type)
  const alongY = human !== vertical
  const gap = alongY ? b - y : a - x
  const q = (gap >= 0 ? Math.max(36, gap) : Math.max(165, Math.abs(gap) * 0.7)) * amount
  const dx = alongY ? 0 : q,
    dy = alongY ? q : 0
  const path = `M${x},${y} C${x + dx},${y + dy} ${a - dx},${b - dy} ${a},${b}`
  return reverse ? `M${a},${b} C${a - dx},${b - dy} ${x + dx},${y + dy} ${x},${y}` : path
}
function wires() {
  const b = B(),
    parts = [],
    pins = new Set()
  anim = []
  const draw = (s, i, d, j, index, ghost = false) => {
    if (!s || !d) return
    const path = curve(absolute(s, i), absolute(d, j), i)
    let human = personPort(i)
    if (!ghost) {
      pins.add(s.id + ':' + i)
      pins.add(d.id + ':' + j)
    }
    parts.push(`<g class="cord ${human ? 'human' : ''} ${ghost ? 'ghost' : ''}">
    <path class="shadow" d="${path}"/><path class="actual" d="${path}"/>
    ${ghost ? '' : `<circle r="5.5" class="spark"/><path class="hit" d="${path}" data-edge="${index}"/>`}
    </g>`)
    if (!ghost) anim.push({ s, d, i, j, human, back: i === 'r' })
  }
  b.edges.forEach((e, k) => {
    if (e.i === -1) {
      draw(node(e.d), 'h', node(e.s), 'd', k)
      draw(node(e.d), 'r', node(e.s), 'b', k)
    } else draw(node(e.s), 'o', node(e.d), e.i, k)
  })
  const first = b.nodes.find((n) => n.k === 'sew'),
    end = b.nodes.find((n) => n.k === 'sell')
  const tutorial = !lab && !g.sold.shirt && first && end && !pins.has(first.id + ':o') && !pins.has(end.id + ':1')
  if (tutorial) draw(first, 'o', end, 1, null, true)
  $('#wires').innerHTML = parts.join('')
  $$('.port').forEach((el) => {
    const id = el.dataset.pin
    el.classList.toggle('attached', pins.has(id))
    el.classList.toggle('call', !!tutorial && (id === first.id + ':o' || id === end.id + ':1'))
    el.classList.toggle('chosen', link === id)
  })
  $$('.cord:not(.ghost)').forEach((el, i) => {
    const a = anim[i]
    a.path = el.querySelector('.actual')
    a.dot = el.querySelector('.spark')
    a.len = a.path.getTotalLength()
  })
}
function advanceDots() {
  for (const a of anim) {
    let on = a.d.active || a.s.active
    if (a.human) {
      const h = g.heroes.find((h) => h.home === a.d.id)
      on = !!h && h.rest === a.back
    }
    a.dot.style.display = on && c.style.flow ? '' : 'none'
    if (!on || !c.style.flow) continue
    const pos = a.path.getPointAtLength(((g.clock * c.style.flow * 0.52 + a.s.id * 0.26) % 1) * a.len)
    a.dot.setAttribute('cx', pos.x)
    a.dot.setAttribute('cy', pos.y)
  }
}
function parsePin(pin) {
  const [id, i] = pin.split(':')
  return [node(id), /^\d+$/.test(i) ? +i : i]
}
function startLink(pin) {
  link = pin
  const [a, i] = parsePin(pin)
  const text = personPort(i)
    ? '点另一张卡的青色人员接口'
    : i === 'o'
      ? '选择接收「' + label(R[a.k].out) + '」的入口'
      : '选择上游建筑的出口'
  $('#connect').hidden = false
  $('#connect').innerHTML = `<span>${text}</span>` + ctrl('cancel', 'close', '取消连线')
  wires()
  for (const el of $$('.port')) {
    const [other, j] = parsePin(el.dataset.pin)
    let valid = false
    if (other !== a) {
      if (personPort(i)) valid = personPort(j) && (other.k === 'dorm') !== (a.k === 'dorm')
      else if (i === 'o' && typeof j === 'number') valid = accepts(a, c.table[other.k].inputs[j].key)
      else if (j === 'o' && typeof i === 'number') valid = accepts(other, c.table[a.k].inputs[i].key)
    }
    el.classList.toggle('match', valid)
  }
}
function stopLink() {
  link = null
  $('#guide').innerHTML = ''
  $('#connect').hidden = true
  $$('.port').forEach((el) => el.classList.remove('match', 'chosen'))
}
function connect(to) {
  if (!link) return startLink(to)
  if (to === link) return stopLink()
  let [a, i] = parsePin(link),
    [b, j] = parsePin(to)
  let why = '请连接一个出口和一个入口'
  if (personPort(i) && personPort(j)) why = join(B(), c, a.k === 'dorm' ? a : b, a.k === 'dorm' ? b : a, -1)
  else if (i === 'o' && typeof j === 'number') why = join(B(), c, a, b, j)
  else if (j === 'o' && typeof i === 'number') why = join(B(), c, b, a, i)
  if (why) {
    toast(why)
    return
  }
  stopLink()
  wires()
  persist()
  toast(personPort(i) ? '已接通上岗与休息回路' : '已连接 · ' + R[a.k].name + ' 和 ' + R[b.k].name)
}
const dist = ([x, y], [a, b]) => Math.hypot(x - a, y - b)
// Some touch browsers synthesize the click *after* a drawer under the finger appears.
let canvasPress = false
document.addEventListener(
  'pointerdown',
  (e) => {
    canvasPress = stage.contains(e.target)
  },
  true,
)
document.addEventListener(
  'click',
  (e) => {
    if (canvasPress && e.detail > 0) {
      e.preventDefault()
      e.stopImmediatePropagation()
      canvasPress = false
    } else if (!e.detail && e.target.dataset.pin) connect(e.target.dataset.pin)
  },
  true,
)
stage.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.button !== 1) return
  const p = coord(e)
  points.set(e.pointerId, p)
  stage.setPointerCapture(e.pointerId)
  if (points.size > 1) {
    const [a, b] = [...points.values()]
    pinch = { z: cam.z, dist: dist(a, b) || 1, at: local((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }
    drag = null
    stopLink()
    return
  }
  const el = e.target.closest('[data-node]'),
    n = el && node(el.dataset.node),
    pin = e.target.closest('[data-pin]')?.dataset.pin
  drag = {
    pin,
    n,
    orig: pin ? null : n ? xy(n) : [cam.x, cam.y],
    start: p,
    edge: e.target.dataset.edge,
    moved: false,
    prev: link,
  }
  if (pin && !link) startLink(pin)
})
stage.addEventListener('pointermove', (e) => {
  if (!points.has(e.pointerId)) return
  const p = coord(e)
  points.set(e.pointerId, p)
  if (pinch && points.size >= 2) {
    const [a, b] = [...points.values()]
    cam.z = clamp((pinch.z * dist(a, b)) / pinch.dist, 0.08, 2.25)
    cam.x = (a[0] + b[0]) / 2 - pinch.at[0] * cam.z
    cam.y = (a[1] + b[1]) / 2 - pinch.at[1] * cam.z
    transform()
    return
  }
  if (!drag || pinch) return
  const { n, start, orig, pin } = drag
  if (!drag.moved && dist(p, start) < 5) return
  drag.moved = true
  const dx = p[0] - start[0],
    dy = p[1] - start[1]
  if (pin && link) {
    const [s, i] = parsePin(link)
    const from = absolute(s, i),
      end = local(...p),
      d = i === 'o' || personPort(i) ? curve(from, end, i) : curve(end, from)
    $('#guide').innerHTML =
      `<path d="${d}" stroke="${personPort(i) ? 'var(--person)' : 'var(--line)'}" fill="none" stroke-width="4" stroke-dasharray="9 6"/>`
  } else if (n && orig) {
    const x = orig[0] + dx / cam.z,
      y = orig[1] + dy / cam.z
    n.x = vertical ? y / 0.94 : x
    n.y = vertical ? x / 0.82 : y
    frameNodes.get(n.id).el.style.transform = 'translate(' + x + 'px,' + y + 'px)'
    wires()
  } else if (orig) {
    cam.x = orig[0] + dx
    cam.y = orig[1] + dy
    transform()
  }
})
function pointerEnd(e) {
  points.delete(e.pointerId)
  if (!points.size) pinch = null
  const d = drag
  drag = null
  $('#guide').innerHTML = ''
  if (!d || pinch || e.type === 'pointercancel') return
  const to = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-pin]')?.dataset.pin
  if (d.pin) {
    if (d.moved && to && to !== link) connect(to)
    else if (d.prev && !d.moved) connect(d.pin)
  } else if (!d.moved) {
    if (d.n) {
      if (link) {
        const target = frameNodes.get(d.n.id).el.querySelector('.match')
        if (target) connect(target.dataset.pin)
        else {
          stopLink()
          toast('接口类型或物料不匹配')
        }
      } else {
        selected = d.n.id
        open('node')
      }
    } else if (link) stopLink()
    else if (d.edge !== undefined) {
      selected = +d.edge
      open('edge')
    } else if (panel) close()
  } else if (d.n) persist()
}
stage.addEventListener('pointerup', pointerEnd)
stage.addEventListener('pointercancel', pointerEnd)
stage.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom(cam.z * Math.exp(-clamp(e.deltaY, -200, 200) * 0.0016), ...coord(e))
  },
  { passive: false },
)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (panel) close()
    else if (link) stopLink()
    else if (lab) location.hash = 'play'
  }
  if (/INPUT|SELECT|BUTTON|TEXTAREA/.test(e.target.tagName)) return
  if (e.key === 'Enter' && e.target.dataset.node) {
    selected = +e.target.dataset.node
    open('node')
  }
  if (e.code === 'Space') {
    e.preventDefault()
    action('toggle')
  }
  if (e.key === '0') fit()
})
const title = (name, sub = '') => `<h3>${name}</h3>${sub ? `<p>${sub}</p>` : ''}`
const row = (act, icon, name, desc = '', tail = '', cls = '') =>
  button(
    act,
    `<span class="seal">${pic(icon, 45)}</span><div><strong>${name}</strong><small>${desc}</small></div>${tail || ic('next', 16)}`,
    'row ' + cls,
  )
const tabs = (list, current, action = 'tab') =>
  `<div class="tabs">${list.map((x) => button(action + ':' + x, x, x === current ? 'on' : '')).join('')}</div>`
const note = (x) => `<p class="note">${x}</p>`
const primary = (a, t) => button(a, t, 'wide gold')
const secondary = (a, t) => button(a, t, 'wide')
const danger = (a, t) => button(a, t, 'wide danger')
const inline = (...args) => '<div class="inline">' + args.join('') + '</div>'
const option = (v, s, current) => `<option value="${v}" ${v === current ? 'selected' : ''}>${s}</option>`
const inputText = (k) => c.table[k].inputs.map(({ key, n }) => label(key) + (n > 1 ? ' ×' + n : '')).join(' + ')
function recipe(k) {
  const r = R[k],
    t = c.table[k]
  return (
    {
      sale: '任意商品换取金币',
      vault: '每种保留 ' + c.values.reserve + ' 件，超出自动出售',
      dorm: '招募、回魔、轮班',
      buy: '采购 ' + t.count + ' 份 · −' + c.prices[r.out]?.buy + ' 金',
      get: '从仓库提取' + label(r.out),
    }[r.type] ||
    inputText(k) +
      ' → ' +
      (k === 'assay' ? '铁 / 银 / 宝石' : label(r.out)) +
      (t.count > 1 ? ' ×' + t.count : '') +
      (r.staff ? ' · 需人' : '')
  )
}
const story = (i) =>
  `<div class="story"><span class="seal">${pic(eras[i][2], 72)}</span><div><strong>${eras[i][0]}</strong><small>${eras[i][1]}</small></div></div><p>${eras[i][3]}</p>`
function manage(n) {
  if (!n) return ''
  const k = n.k,
    r = R[k],
    t = c.table[k]
  let html = `<div class="story"><span class="seal">${pic(r.icon, 66)}</span><div><strong>${r.name}</strong><small>${recipe(k)}</small></div></div>`
  if (k === 'dorm') {
    const h = g.heroes.find((h) => h.home === n.id)
    html += title('岗位分配', '宿舍和岗位之间接一对青色端口，就会自动铺好往返两条线。')
    html += h
      ? secondary('release:' + h.id, h.name + ' · 解除驻派')
      : primary('hire:' + n.id, '招募并入住宿舍 · ' + c.values.wage + ' 金')
    html += g.heroes
      .filter((a) => !a.home && !a.fight)
      .map((a) => secondary('assign:' + a.id, '派驻 ' + a.name + ' · ' + elements[a.el] + '系'))
      .join('')
  } else {
    html += `<div class="facts"><div><small>单次耗时</small><b>${(t.time / c.values.speed / (1 + (n.lv - 1) * 0.4)).toFixed(1)} 秒</b></div><div><small>魔力浓度</small><b>+${+(t.xp * c.values.mana).toFixed(1)}</b></div><div><small>累计批次</small><b id="done">${n.done}</b></div></div>`
    if (canOut(n)) html += note('现有库存　<span id="buffer">' + (n.buf.map(label).join('、') || '空') + '</span>')
    if (k === 'assay') html += note('宝石概率 ' + c.values.gem + '% · 未出宝石时，银矿占 45%，铁矿占 55%。')
    if (k === 'sell' || k === 'vault')
      html += secondary('switch', k === 'sell' ? '改为入库，留给法师使用' : '改为商店，自动出售')
    if (k === 'vault') html += secondary('stock', '查看共享库存')
    if (r.staff) html += note('岗位每批消耗 ' + c.values.drain + ' 魔力，连通学徒宿舍后自动换班。')
    html +=
      n.lv < 5
        ? secondary('level', '升级至 ' + (n.lv + 1) + ' 级 · 速度 +40% · ' + 40 * n.lv + ' 金')
        : note('已升至最高等级')
  }
  const edges = B()
    .edges.map((e, i) => [e, i])
    .filter(([e]) => e.d === n.id || e.s === n.id)
  if (edges.length)
    html +=
      title('相连线路') +
      edges
        .map(([e, i]) =>
          button(
            'unlink:' + i,
            R[node(e.s).k].name + (e.i < 0 ? ' ⇄ ' : ' → ') + R[node(e.d).k].name + ic('close', 15),
            'wide split',
          ),
        )
        .join('')
  return html + inline(secondary('stop', n.paused ? '启动建筑' : '暂停建筑'), danger('remove', '拆除建筑'))
}
function roster() {
  let html = primary('hire:0', '招募' + (g.era >= 2 ? '学生' : '学徒') + ' · ' + c.values.wage + ' 金')
  if (g.era >= 2) {
    html += title('学院分班', '符合条件的法师自动取用仓库中的魔杖、法袍、药水，并消耗卷轴研习本系法术。')
    html += inline(
      `<select id="element">${['', ...elements].map((k) => option(k, k ? k + '系' : '所有相性', g.filter)).join('')}</select>`,
      `<select id="talent">${[1, 2, 3, 4].map((v) => option(v, '天赋 ≥ ' + v, g.minTalent)).join('')}</select>`,
      button('auto', g.auto ? '培养中' : '自动培养', g.auto ? 'gold' : ''),
    )
  }
  html += title('法师名册 · ' + g.heroes.length, '驻派者可留守工坊。派去征战会解除原岗位，战后可在宿舍重新安排。')
  html += g.heroes
    .map((h) => {
      const where = g.boards.find((b) => b.nodes.some((n) => n.id === h.home))?.name
      return `<section class="hero"><div class="line"><strong>${h.name} · ${elements[h.el]}系 ${h.talent} 级</strong><span>攻击 ${power(h)}</span></div>
  <div class="personline"><span class="seal">${pic(h.id === g.heroes[0].id ? 8 : h.el === 0 ? 24 : 25, 58)}</span>
  <div><small id="hero${h.id}">${heroLine(h)}</small><small>${where || (h.fight ? '远征队' : '待命')}　${h.learned ? spells[h.el] : '魔弹'}</small></div></div>
  ${g.era >= 1 ? `<div class="gear">${['wand', 'robe', 'potion', ...(g.era >= 3 ? ['relic'] : []), ...(g.era >= 4 ? ['core'] : [])].map((k) => button('equip:' + h.id + ':' + k, (h.kit.includes(k) ? '✓ ' : '') + label(k) + (h.kit.includes(k) ? '' : ' ' + (g.stock[k] || 0)), h.kit.includes(k) ? 'on' : '')).join('')}</div>` : ''}
  ${g.era >= 2 && !h.learned ? secondary('learn:' + h.id, '研习' + spells[h.el] + ' · 卷轴 ' + (g.stock.scroll || 0) + ' · ' + Math.min(100, 55 + h.talent * 12) + '%') : ''}
  ${g.era ? secondary('dispatch:' + h.id, h.fight ? '撤回待命' : where ? '解除驻派并出征' : '加入远征队') : ''}</section>`
    })
    .join('')
  return html + secondary('battle', '前往战场')
}
const heroLine = (h) => `${h.rest ? '恢复中 · ' : ''}生命 ${Math.floor(h.hp)}　魔力 ${Math.floor(h.mp)}`
function combat() {
  if (g.era === 0)
    return story(1) + note('进入隐魔时代后，教会会发布第一份清剿任务。') + primary('era', '查看当前时代目标')
  const f = g.battle
  let html = ''
  if (f) {
    html += `<section class="arena"><span class="seal">${pic(enemies[f.k][1], 111)}</span><strong>${enemies[f.k][0]}</strong>
  <div class="track"><i id="hp" style="width:${(100 * f.hp) / f.max}%"></i></div><span id="life"></span><small id="hit">${f.last}</small></section>`
  } else {
    html += title('可用委托', '最多三人同时施法。负伤者退场，消耗金币购买食物回血，睡眠回魔后重新参战。')
    const list = [[0], [0], [1, 2], [1, 3, 4], [1, 5], [1]][g.era]
    for (const i of list) {
      const [name, icon, hp] = enemies[i],
        won = i !== 1 && g.victories[i]
      const desc = [
        c.values.cost + ' 知识 · 解锁高魔',
        '可重复 · +30 声望和宝石',
        '王国的最后一战',
        '征服或结盟 · +1 遗物',
        '征服或结盟 · +1 遗物',
        '星空决战 · 强烈反击',
      ][i]
      html += row(
        won ? '' : 'fight:' + i,
        icon,
        name,
        won ? '已完成' : desc,
        won ? ic('check') : '<small>' + fmt(hp * c.values.boss) + ' HP</small>',
      )
      if ((i === 3 || i === 4) && !won) html += secondary('ally:' + i, '外交结盟 · 100 知识 + 3 瓶治疗药水')
    }
  }
  const ready = g.heroes.filter((h) => h.fight)
  html += title('远征队 · ' + ready.length + ' 人', '隐魔以后的战役会自动施法。出征会暂时离开原岗位。')
  html += g.heroes
    .map((h) =>
      row(
        'dispatch:' + h.id,
        h.el === 0 ? 24 : 25,
        h.name + ' · 攻击 ' + power(h),
        '<span id="hero' + h.id + '">' + heroLine(h) + '</span>',
        h.fight ? '撤回' : h.home ? '离岗出征' : '出征',
        h.fight ? 'picked' : '',
      ),
    )
    .join('')
  return html + primary('heroes', '招募与配装') + secondary('era', '查看时代')
}
function inventory() {
  return (
    `<div class="facts"><div><small>可用金币</small><b id="wallet">${fmt(g.coins)}</b></div><div><small>知识</small><b>${fmt(g.knowledge)}</b></div><div><small>政治声望</small><b>${g.fame}</b></div></div>` +
    (g.coins < 40 ? primary('fund', '完成应急订单 · 补到 60 金') : '') +
    title(
      '共享仓库',
      '商店收货直接结算金币。仓库为每种物品保留 ' + c.values.reserve + ' 件供配装，后续来货自动出售。',
    ) +
    `<table><thead><tr><th>物品</th><th>库存</th><th>售出</th><th>单价</th></tr></thead><tbody>${Object.keys(items)
      .filter((k) => (items[k][4] || 0) <= g.era)
      .map(
        (k) =>
          `<tr><td>${label(k)}</td><td id="stock${k}">${g.stock[k] || 0}</td><td id="sold${k}">${g.sold[k] || 0}</td><td>${Math.round(c.prices[k].sell * c.values.sale)} 金</td></tr>`,
      )
      .join('')}</tbody></table>` +
    secondary('heroes', '法师配装')
  )
}
const names = {
  node: '建筑详情',
  edge: '线路详情',
  boards: '我的画布',
  quest: '第一笔订单',
  era: '时代之书',
  plans: '生产图纸',
  build: '建造节点',
  heroes: '法师与学院',
  stock: '店铺账簿',
  battle: '征战与委托',
  help: '玩法手册',
  reset: '重新开始',
  apply: '应用工坊设置',
  drop: '收起画布',
}
function panelBody() {
  switch (panel) {
    case 'node':
      return manage(node(selected))
    case 'edge': {
      const e = B().edges[selected]
      return (
        title(
          R[node(e.s).k].name + (e.i < 0 ? ' ⇄ ' : ' → ') + R[node(e.d).k].name,
          e.i < 0 ? '学徒会沿青色回路上岗和休息。' : '物料留在上游，直到下游完成一批生产。',
        ) + danger('unlink:' + selected, '断开连线')
      )
    }
    case 'boards':
      return (
        note('各画布同时运转，共享金币、库存和法师。') +
        g.boards
          .map((b) =>
            row(
              'board:' + b.id,
              plans.find((a) => a[0] === b.name)?.[1] ?? 10,
              b.name,
              b.nodes.length + ' 座建筑 · ' + b.edges.length + ' 条线路',
              b.id === g.active ? '当前' : '',
              b.id === g.active ? 'picked' : '',
            ),
          )
          .join('') +
        primary('blank', '＋ 新建空白画布') +
        secondary('help', '玩法手册') +
        secondary('plans', '用图纸建造整条产线') +
        danger('drop', '拆除当前画布')
      )
    case 'drop':
      return (
        note('拆除「' + B().name + '」内的所有建筑，释放法师，剩余物资将送入仓库。') +
        danger('confirmDrop', '确认拆除') +
        secondary('boards', '取消')
      )
    case 'quest':
      return g.made.potion || g.sold.shirt
        ? title(
            '学徒炼金',
            '在图纸中选择「学徒炼金」，它会另开画布。种子在药圃长成药草，加入玻璃瓶和溶液，学徒就能炼制治疗药水。',
          ) +
            note('宿舍显示缺人时，点击宿舍招募。学徒工作会消耗个人魔力，休息后自动返回。') +
            primary('plans', '打开图纸')
        : title('把布衣送到商店', '拖动裁缝铺外侧闪光的金色接口，接到魔法商店的空入口。也可以依次点两个接口。') +
            note('线路接好后，布料会自动加工并出售。你也可以在建造里添加新的原料和加工建筑。') +
            primary('close', '回到画布')
    case 'era':
      return (
        story(g.era) +
        requireFor(g, c)
          .map(([ok, t]) => `<div class="req ${ok ? 'yes' : ''}">${ok ? '✓' : '◇'}　${t}</div>`)
          .join('') +
        (canAdvance(g, c)
          ? primary('advance', '进入' + eras[g.era + 1][0])
          : g.era === 5
            ? note('已到达原型终点。你仍可继续自由建造。')
            : inline(
                secondary('plans', '查看图纸'),
                secondary(g.era ? 'battle' : 'quest', g.era ? '前往征战' : '炼金说明'),
              )) +
        title('文明纪事') +
        eras
          .map(
            ([name, role], i) =>
              `<div class="line eraLine ${i === g.era ? 'current' : ''}"><b>${['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ'][i]}　${name}</b><small>${i > g.era ? '尚未开启' : role}</small></div>`,
          )
          .join('')
      )
    case 'plans':
      return (
        note(
          '选择一张图纸，新建整条生产线。旧画布继续运转。需人岗位优先使用空闲且未配装、未出战的新学徒，人手不足时每人招募费 ' +
            c.values.wage +
            ' 金，余额不足可稍后补招。',
        ) +
        plans
          .map(([name, icon, era, desc], i) =>
            row(
              era > g.era ? 'locked:' + era : 'plan:' + i,
              icon,
              name,
              desc,
              era > g.era ? '<small>' + eras[era][0] + '</small>' : ic('plus', 19),
              era > g.era ? 'locked' : '',
            ),
          )
          .join('')
      )
    case 'build': {
      const types = {
        采购: ['buy'],
        加工: ['craft', 'assay', 'task'],
        设施: ['sale', 'vault', 'dorm'],
        取货: ['get'],
      }
      return (
        tabs(Object.keys(types), tab) +
        note(
          tab === '取货'
            ? '消耗共享仓库中的物品，送回生产线。'
            : '点击添加到画布。采购、加工和销售通过金色端口连接。',
        ) +
        Object.entries(R)
          .filter(([, v]) => v.era <= g.era && types[tab]?.includes(v.type))
          .map(([k, v]) =>
            row(
              'add:' + k,
              v.icon,
              v.type === 'get' ? label(v.out) + ' · ' + (g.stock[v.out] || 0) + ' 件' : v.name,
              recipe(k),
              ic('plus', 17),
            ),
          )
          .join('')
      )
    }
    case 'heroes':
      return roster()
    case 'battle':
      return combat()
    case 'stock':
      return inventory()
    case 'help':
      return (
        title('连接你的第一家魔法店', '拖动卡片排布工坊。拖动空地平移，滚轮或双指缩放，点击缩放百分比回到全景。') +
        title(
          '金色方口 · 物料',
          '从输出口拖向输入口，或依次点击两个接口。亮起的端口可以接收。一个出口可接多个下游，入口只接受一条线。点击连线可断开。',
        ) +
        title(
          '青色圆口 · 学徒',
          '宿舍招募学徒后接到岗位。任意一对青口接通，就会自动建立往返线路。休息回魔期间建筑会停工。',
        ) +
        title(
          '图纸和仓库',
          '图纸在新画布建造，点画布名称切换。仓库替代商店时，物品可以用来配装。点金币查看库存，金币不足 40 时可领取应急订单。',
        ) +
        title(
          '探索时代',
          '魔法生产增加浓度，点顶部时代查看目标。工坊可独立预演后续时代。当前版本收录至泰坦挑战。',
        ) +
        note('进度自动保存在当前浏览器。离开页面后不计算离线收益。空格暂停，数字 0 居中。') +
        secondary('reset', '重新开局')
      )
    case 'reset':
      return (
        note(
          lab
            ? '重新启动当前工坊试验场，保留参数。'
            : '将清空这个浏览器里的剧情进度和所有生产线，保留已应用的工坊设置。',
        ) +
        danger('doReset', '确定重新开始') +
        secondary('close', '取消')
      )
    case 'apply':
      return (
        note(
          '将试验场的数值、配方和画面应用到本浏览器的主游戏。会保留进度和库存，重新计时，并断开不再匹配的连线。初始金币在重新开局时生效。',
        ) +
        primary('commit', '应用并返回游戏') +
        secondary('close', '继续调整')
      )
  }
  return ''
}
function open(which, keep = false) {
  const el = $('#drawer')
  drawerScroll = keep ? el.querySelector('.scroll')?.scrollTop || 0 : 0
  stopLink()
  panel = which
  el.hidden = false
  $('#veil').hidden = false
  el.innerHTML = `<div class="panelHead"><h2>${names[panel]}</h2>${ctrl('close', 'close', '关闭')}</div><div class="scroll">${panelBody()}</div>`
  el.querySelector('.scroll').scrollTop = drawerScroll
  panelUpdate()
}
function panelUpdate() {
  if (!panel) return
  if (panel === 'stock') {
    put($('#wallet'), fmt(g.coins))
    for (const k of Object.keys(items)) {
      put($('#stock' + k), g.stock[k] || 0)
      put($('#sold' + k), g.sold[k] || 0)
    }
  }
  if (panel === 'node') {
    const n = node(selected)
    if (n) {
      put($('#done'), n.done)
      put($('#buffer'), n.buf.map(label).join('、') || '空')
    }
  }
  if (panel === 'heroes' && g.era >= 2 && g.auto) {
    const stamp = g.heroes.map((h) => h.kit.join() + '/' + h.learned).join('|')
    if (rosterCache !== stamp) {
      rosterCache = stamp
      open('heroes', true)
      return
    }
  }
  if (panel === 'heroes' || panel === 'battle') for (const h of g.heroes) put($('#hero' + h.id), heroLine(h))
  if (panel === 'battle' && g.battle && $('#hp')) {
    const f = g.battle
    $('#hp').style.width = (f.hp / f.max) * 100 + '%'
    put($('#life'), Math.max(0, f.hp) + ' / ' + f.max)
    if ($('#hit').textContent !== f.last) {
      put($('#hit'), f.last)
      $('.arena .seal').animate(
        [
          { transform: 'translateX(-4px)', filter: 'brightness(1.8)' },
          { transform: 'none', filter: 'none' },
        ],
        240,
      )
    }
  }
}
function close() {
  panel = ''
  $('#drawer').hidden = true
  $('#veil').hidden = true
  $('#drawer').innerHTML = ''
}
$('#veil').onclick = close
function refresh(recenter = true) {
  stopLink()
  close()
  style()
  vertical = desk.clientWidth < desk.clientHeight * 0.84
  header()
  showNodes()
  if (recenter) fit()
  persist()
}
function add(k) {
  const [cx, cy] = center(),
    z = cam.z
  let [x, y] = local(cx, cy)
  x -= W / 2
  y -= H / 2
  const busy = () =>
    B().nodes.some((n) => {
      const [u, v] = xy(n)
      return Math.abs(u - x) < W + 40 && Math.abs(v - y) < H + 40
    })
  let count = 0
  while (busy() && count++ < 100) {
    if (vertical) y += H + 70
    else x += W + 100
  }
  const n = make(g, B(), k, vertical ? y / 0.94 : x, vertical ? x / 0.82 : y)
  refresh()
  if (cam.z < Math.min(0.54, z)) {
    cam.z = Math.min(0.65, z)
    cam.x = cx - (x + W / 2) * cam.z
    cam.y = cy - (y + H / 2) * cam.z
    transform()
  }
  frameNodes.get(n.id).el.classList.add('new')
  toast(R[k].name + '已建造 · 拖动卡片安排位置')
}
function changeBoard(id) {
  g.active = id
  refresh()
}
function action(cmd) {
  const [a, v, k] = cmd.split(':'),
    i = +v,
    h = g.heroes.find((x) => x.id === i),
    n = node(selected)
  switch (a) {
    case 'cancel':
      stopLink()
      break
    case 'close':
      close()
      break
    case 'help':
    case 'stock':
    case 'era':
    case 'quest':
    case 'battle':
    case 'heroes':
    case 'plans':
    case 'boards':
    case 'reset':
    case 'drop':
    case 'apply':
      open(a)
      break
    case 'minus':
      zoom(cam.z / 1.18)
      break
    case 'plus':
      zoom(cam.z * 1.18)
      break
    case 'fit':
      fit()
      break
    case 'toggle':
      if (g.rate) {
        g.lastRate = g.rate
        g.rate = 0
      } else g.rate = g.lastRate || 1
      header()
      break
    case 'speed':
      g.rate = g.rate === 1 ? 2 : g.rate === 2 ? 4 : 1
      header()
      break
    case 'board':
      changeBoard(i)
      break
    case 'blank':
      newBoard(g, '自由建造 ' + (g.boards.length + 1))
      refresh()
      open('build')
      break
    case 'confirmDrop':
      for (const x of [...B().nodes]) removeNode(g, B(), x)
      g.boards = g.boards.filter((b) => b.id !== g.active)
      if (!g.boards.length) newBoard(g, '自由建造')
      changeBoard(g.boards[0].id)
      break
    case 'plan':
      blueprint(g, c, i)
      refresh()
      toast(plans[i][0] + '已建成 · 原产线继续运行')
      break
    case 'locked':
      toast('到达' + eras[i][0] + '解锁，工坊可直接预演')
      break
    case 'build':
      tab = '采购'
      open('build')
      break
    case 'tab':
      tab = v
      open('build')
      break
    case 'add':
      add(v)
      break
    case 'level':
      if (g.coins < 40 * n.lv) return toast('金币不足')
      g.coins -= 40 * n.lv
      n.lv++
      showNodes()
      open('node', true)
      break
    case 'switch':
      n.k = n.k === 'sell' ? 'vault' : 'sell'
      n.done = 0
      n.p = 0
      showNodes()
      open('node')
      break
    case 'stop':
      n.paused = !n.paused
      refresh(false)
      break
    case 'remove':
      removeNode(g, B(), n)
      refresh(false)
      break
    case 'unlink':
      B().edges.splice(i, 1)
      refresh(false)
      break
    case 'hire': {
      const a = hire(g, c)
      if (!a) return toast('金币不足，先出售一些商品')
      if (i) assign(g, a, i)
      showNodes()
      open(panel, true)
      toast(a.name + '已加入')
      break
    }
    case 'release':
      assign(g, h, 0)
      showNodes()
      open(panel, true)
      break
    case 'assign':
      assign(g, h, n.id)
      showNodes()
      open(panel, true)
      break
    case 'dispatch':
      if (h.fight) h.fight = false
      else {
        assign(g, h, 0)
        h.fight = true
      }
      showNodes()
      open(panel, true)
      break
    case 'equip':
      if (!equip(g, h, k)) return toast('仓库缺少' + label(k) + '，可用入库图纸补充')
      open(panel, true)
      break
    case 'learn':
      if (!g.stock.scroll) return toast('仓库没有卷轴')
      toast(train(g, h) ? '习得' + spells[h.el] : '学习失败，消耗一张卷轴')
      open(panel, true)
      break
    case 'auto':
      g.auto = !g.auto
      open(panel, true)
      break
    case 'fight':
      if (!i && g.knowledge < c.values.cost) return toast('知识不足，请先完成教会研究')
      if (!g.heroes.some((x) => x.fight))
        g.heroes
          .filter((x) => !x.home)
          .slice(0, 3)
          .forEach((x) => (x.fight = true))
      openBattle(g, c, i)
      open('battle')
      if (!g.heroes.some((x) => x.fight)) toast('请从下方派遣法师')
      break
    case 'ally':
      if (g.knowledge < 100 || !(g.stock.potion >= 3)) return toast('需要 100 知识和 3 瓶库存药水')
      g.knowledge -= 100
      g.stock.potion -= 3
      g.victories[i] = 1
      g.stock.relic = (g.stock.relic || 0) + 1
      open('battle')
      break
    case 'advance':
      if (advance(g, c)) {
        refresh(false)
        open('era')
        toast('时代奖励 +' + c.values.advance + ' 金')
      }
      break
    case 'fund':
      if (g.coins < 40) {
        g.coins = 60
        open('stock')
        toast('应急订单已结算')
      }
      break
    case 'enter':
      location.hash = 'workshop'
      break
    case 'exit':
      location.hash = 'play'
      break
    case 'doReset':
      if (lab) resetSample()
      else {
        g = main = fresh(c)
        refresh()
      }
      break
    default:
      labAction(a, v, k)
  }
  persist()
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]')
  if (b?.dataset.do) action(b.dataset.do)
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'element') g.filter = e.target.value
  if (e.target.id === 'talent') g.minTalent = +e.target.value
})
function field(group, k, d) {
  const [name, , lo, hi, step, unit] = d,
    val = c[group][k],
    id = group + '.' + k
  return `<div class="field"><div class="line"><label for="${id}">${name} <small>${unit}</small></label><input aria-label="${name}" data-field="${id}" type="number" min="${lo}" max="${hi}" step="${step}" value="${val}"></div><input id="${id}" data-field="${id}" type="range" min="${lo}" max="${hi}" step="${step}" value="${val}"></div>`
}
const num = (id, v, lo = 0, hi = 10000, step = 1) =>
  `<input aria-label="${id}" data-field="${id}" type="number" value="${v}" min="${lo}" max="${hi}" step="${step}">`
const recipeKeys = () => Object.keys(R).filter((k) => ['craft', 'task', 'assay'].includes(R[k].type))
function sheet() {
  const r = R[editKey],
    t = c.table[editKey],
    base = 'table.' + editKey + '.'
  let body = ''
  if (qMode === '合成') {
    body = `<select id="recipe">${recipeKeys()
      .map((k) => option(k, R[k].name + ' · ' + label(R[k].out), editKey))
      .join('')}</select>
   <div class="line"><h3>原料输入</h3>${button('plusInput', ic('plus', 16) + '原料', '', 'title="至多四路输入"')}</div>
   ${t.inputs
     .map(
       (x, i) =>
         `<div class="inputrow"><select data-field="${base}inputs.${i}.key">${Object.keys(items)
           .map((k) => option(k, label(k), x.key))
           .join(
             '',
           )}</select>× ${num(base + 'inputs.' + i + '.n', x.n, 1, 20)}${ctrl('lessInput:' + i, 'minus', '移除原料')}</div>`,
     )
     .join('')}
   <div class="line keyrow"><span>${r.type === 'assay' ? '随机矿物' : label(r.out)}产量</span>${num(base + 'count', t.count, 1, 1000)}</div>
   <div class="line keyrow"><span>每批耗时（秒）</span>${num(base + 'time', t.time, 0.2, 120, 0.1)}</div>
   <div class="line keyrow"><span>每批魔力浓度</span>${num(base + 'xp', t.xp, 0, 50000)}</div>
   <div id="estimate"></div>
   ${secondary('previewRecipe', '在试验场搭建此配方')}
   ${note('可改 1 至 4 路输入。换原料后点上方按钮重建。跨时代或循环依赖会使用仓库取货，可能缺料。')}
   <table><thead><tr><th>配方</th><th>产出</th><th>秒</th><th>浓度</th></tr></thead><tbody>
   ${recipeKeys()
     .map(
       (k) =>
         `<tr data-do="edit:${k}" class="${k === editKey ? 'current' : ''}"><td>${R[k].name}</td><td data-preview="${k}-count">${label(R[k].out)} ×${c.table[k].count}</td><td data-preview="${k}-time">${c.table[k].time}</td><td data-preview="${k}-xp">${c.table[k].xp}</td></tr>`,
     )
     .join('')}</tbody></table>`
  } else if (qMode === '价格') {
    body = `<table><thead><tr><th>物品</th><th>采购价</th><th>基础售价</th></tr></thead><tbody>${Object.keys(items)
      .map(
        (k) =>
          `<tr><td>${label(k)}</td><td>${items[k][3] == null ? '—' : num('prices.' + k + '.buy', c.prices[k].buy)}</td><td>${num('prices.' + k + '.sell', c.prices[k].sell)}</td></tr>`,
      )
      .join('')}</tbody></table>`
  } else {
    body =
      note('每座建筑的基础耗时，未计入升级和生产速度。') +
      `<table><thead><tr><th>设施</th><th>秒 / 批</th><th>浓度</th></tr></thead><tbody>${Object.keys(R)
        .filter((k) => !recipeKeys().includes(k) && k !== 'dorm')
        .map(
          (k) =>
            `<tr><td>${R[k].type === 'get' ? '取' + label(R[k].out) : R[k].name}</td><td>${num('table.' + k + '.time', c.table[k].time, 0.2, 120, 0.1)}</td><td>${num('table.' + k + '.xp', c.table[k].xp, 0, 50000)}</td></tr>`,
        )
        .join('')}</tbody></table>`
  }
  return tabs(['合成', '价格', '设施'], qMode, 'mode') + body + secondary('csv', '导出数值和配方表 · CSV')
}
let customKey = ''
function estimate() {
  if (!$('#estimate')) return
  const r = R[editKey],
    t = c.table[editKey],
    per = (c.values.speed * 60) / t.time
  $('#estimate').innerHTML = note(
    '满负荷每分钟可产出 ' +
      (t.count * per).toFixed(1) +
      ' 份' +
      (editKey === 'assay' ? '矿物' : label(r.out)) +
      '，增加 ' +
      fmt(t.xp * c.values.mana * per) +
      ' 浓度。未计入缺料与休息。',
  )
}
function labBody() {
  if (labtab === '数值')
    return (
      note('调整后实时预演。自选图纸可直接试用后期系统。初始金币在重开试验场时生效。') +
      Object.entries(rules)
        .map(
          ([k, d], i) =>
            (i === 0
              ? title('生产与交易')
              : i === 3
                ? title('文明进度')
                : i === 6
                  ? title('学徒与战斗')
                  : i === 13
                    ? title('仓储与奖励')
                    : '') + field('values', k, d),
        )
        .join('')
    )
  if (labtab === '配方表') return sheet()
  if (labtab === '美术')
    return (
      title('纸张与插画') +
      `<div class="swatches">${looks.map(([name], i) => button('skin:' + i, `<span class="sample s${i}">${pic(6, 60)}</span>${name}`, c.style.skin === i ? 'on' : '')).join('')}</div>` +
      Object.entries(styleRules)
        .map(
          ([k, d]) =>
            (k === 'curve'
              ? title('工作流连线') +
                `<div class="inline colors"><label>物料 <input type="color" data-field="style.line" value="${c.style.line}"></label><label>人员 <input type="color" data-field="style.person" value="${c.style.person}"></label></div>`
              : '') + field('style', k, d),
        )
        .join('')
    )
  return (
    title('试验场', '试验场和主游戏各自运行。修改草稿会保存在本浏览器，导出的 JSON 包含全部参数，不含游戏进度。') +
    primary('restart', '按当前参数重开试验场') +
    title('参数文件') +
    secondary('csv', '导出数值和配方表 · CSV') +
    inline(secondary('export', '导出 JSON'), secondary('import', '导入 JSON')) +
    `<textarea id="json" rows="6" spellcheck="false" aria-label="配置 JSON" placeholder="粘贴配置或生成当前 JSON"></textarea>` +
    inline(secondary('dump', '生成 JSON'), secondary('load', '读取粘贴内容')) +
    title('恢复设置') +
    secondary('original', '恢复游戏当前参数') +
    secondary('default', '载入出厂参数')
  )
}
function renderLab(keep = false) {
  if (!lab) return
  const scroll = keep ? $('#lab .scroll')?.scrollTop || 0 : 0
  $('#lab').innerHTML =
    `<div class="panelHead"><h2>${ic('lab', 22)} 魔法工坊</h2>${ctrl('exit', 'close', '关闭工坊')}</div>
 <div class="selector"><span>预演</span><select id="sample" aria-label="试验场图纸">${customKey ? `<option value="-1">${R[customKey].name} · 自定义</option>` : ''}${plans.map(([name, , era], i) => option(i, eras[era][0].slice(0, 2) + ' · ' + name, customKey ? -1 : sample)).join('')}</select>${ctrl('restart', 'return', '重开试验场')}</div>
 ${tabs(['数值', '配方表', '美术', '配置'], labtab, 'labtab')}
 <section class="scroll">${labBody()}</section>
 <div class="labfoot">${button('exit', '返回游戏')}${button('apply', ic('save', 17) + '应用到游戏', 'gold')}</div>`
  $('#lab .scroll').scrollTop = scroll
  estimate()
}
function resetSample() {
  if (customKey) {
    const arr = plans.length
    plans.push([R[customKey].name, R[customKey].icon, R[customKey].era, '', customKey])
    g = sandbox = trial(c, arr)
    plans.pop()
  } else g = sandbox = trial(c, sample)
  refresh()
  renderLab(true)
}
function useDraft(obj) {
  draft = c = checked(obj)
  save('draft', draft)
  resetSample()
  toast('已载入到试验场')
}
function download(filename, type, text) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const link = document.createElement('a')
  link.download = filename
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 3000)
}
function downloadSheet() {
  const rows = [
    ['阶段', '节点', '输入', '产物', '每批产量', '耗时（秒）', '每批浓度', '采购价', '单件基础售价', '需要法师'],
  ]
  for (const [k, r] of Object.entries(R)) {
    if (r.type === 'dorm') continue
    const t = c.table[k]
    rows.push([
      eras[r.era][0],
      r.name,
      r.type === 'get' ? '仓库' + label(r.out) : inputText(k),
      r.type === 'assay'
        ? '铁、银或宝石'
        : r.type === 'vault'
          ? '入库'
          : r.type === 'sale'
            ? '金币'
            : label(r.out),
      r.out ? t.count : '',
      t.time,
      t.xp,
      r.type === 'buy' ? c.prices[r.out].buy : '',
      r.type === 'assay' ? '' : (c.prices[r.out]?.sell ?? ''),
      r.staff ? '是' : '否',
    ])
  }
  rows.push([], ['参数', '当前值', '单位'])
  for (const [k, r] of Object.entries(rules)) rows.push([r[0], c.values[k], r[5]])
  download(
    'MagicAwakening-recipes.csv',
    'text/csv;charset=utf-8',
    '\ufeff' + rows.map((row) => row.join(',')).join('\r\n'),
  )
}
function labAction(a, v) {
  if (!lab) return
  const t = c.table[editKey]
  switch (a) {
    case 'labtab':
      labtab = v
      renderLab()
      break
    case 'mode':
      qMode = v
      renderLab()
      break
    case 'edit':
      editKey = v
      renderLab()
      break
    case 'skin': {
      const [, line, person, paper, art, grid] = looks[+v]
      Object.assign(c.style, { skin: +v, line, person, paper, art, grid })
      style()
      renderLab(true)
      break
    }
    case 'restart':
      resetSample()
      toast('试验场已重开')
      break
    case 'previewRecipe':
      customKey = editKey
      resetSample()
      break
    case 'plusInput':
      if (t.inputs.length >= 4) return toast('最多四个原料口')
      t.inputs.push({ key: 'wood', n: 1 })
      reconcile(g, c)
      showNodes()
      renderLab(true)
      break
    case 'lessInput':
      if (t.inputs.length === 1) return toast('至少需要一种原料')
      t.inputs.splice(+v, 1)
      reconcile(g, c)
      showNodes()
      renderLab(true)
      break
    case 'default':
      useDraft(config())
      break
    case 'original':
      useDraft(activeConfig)
      break
    case 'commit':
      activeConfig = checked(c)
      reconcile(main, activeConfig)
      save('rules', activeConfig)
      save('game', main)
      location.hash = 'play'
      toast('已应用到当前浏览器')
      break
    case 'csv':
      downloadSheet()
      break
    case 'export':
      download('MagicAwakening-v1.json', 'application/json', JSON.stringify(c, null, 2))
      break
    case 'dump':
      $('#json').value = JSON.stringify(c)
      $('#json').select()
      break
    case 'load':
      try {
        useDraft(JSON.parse($('#json').value))
      } catch {
        toast('配置无效，请检查版本、字段和数值')
      }
      break
    case 'import':
      $('#file').click()
      break
  }
}
$('#file').onchange = async (e) => {
  const f = e.target.files[0]
  if (!f) return
  try {
    if (f.size > 500000) throw Error()
    useDraft(JSON.parse(await f.text()))
  } catch {
    toast('配置无效，未覆盖当前草稿')
  }
  e.target.value = ''
}
function changeValue(el, commit) {
  const field = el.dataset.field
  if (!field) return
  const bits = field.split('.'),
    last = bits.pop(),
    obj = bits.reduce((o, k) => o[k], c)
  let v = el.value
  if (el.type === 'number' || el.type === 'range') {
    if (!v || !Number.isFinite(+v)) {
      if (commit) el.value = obj[last]
      return
    }
    if (!commit && (+v < +el.min || +v > +el.max)) return
    v = clamp(+v, +el.min, +el.max)
    v = +(Math.round(v / +el.step) * +el.step).toFixed(3)
    if (commit) el.value = v
    for (const other of $$('[data-field="' + field + '"]')) if (other !== el) other.value = v
  }
  obj[last] = v
  if (field.startsWith('table')) {
    const recipeKey = bits[1]
    put(
      $('[data-preview="' + recipeKey + '-' + last + '"]'),
      last === 'count' ? label(R[recipeKey].out) + ' ×' + v : v,
    )
  }
  if (field === 'values.reward') showNodes()
  if (field.startsWith('style')) {
    style()
    if (last === 'curve') wires()
  } else if (field.startsWith('table') || field.startsWith('prices')) {
    if (last === 'key') reconcile(g, c)
    showNodes()
    estimate()
  } else updateHUD()
  if (commit) save('draft', draft)
}
$('#lab').addEventListener('input', (e) => changeValue(e.target, false))
$('#lab').addEventListener('change', (e) => {
  const el = e.target
  if (el.id === 'sample') {
    sample = +el.value
    customKey = ''
    resetSample()
  } else if (el.id === 'recipe') {
    editKey = el.value
    renderLab()
  } else if (el.dataset.field) {
    changeValue(el, true)
  }
})
function route() {
  persist()
  lab = location.hash === '#workshop'
  $('#lab').hidden = !lab
  $('#app').classList.toggle('working', lab)
  document.title = '魔力觉醒 · ' + (lab ? '魔法工坊' : '街角魔法店')
  if (lab) {
    c = draft
    g = sandbox || (sandbox = trial(c, sample))
    renderLab()
  } else {
    g = main
    c = activeConfig
  }
  refresh()
}
function emit(type, n, value) {
  if (type === 'win') {
    toast(enemies[n][0] + ' · 胜利' + (n === 1 ? '！声望 +30' : '！'))
    if (panel === 'battle') open('battle')
  } else if (type === 'first') toast('第一瓶治疗药水炼成！')
  else if (frameNodes.has(n.id)) {
    const el = document.createElement('div')
    el.className = 'income'
    el.textContent = '+' + value + (type === 'cash' ? ' 金' : ' 知识')
    frameNodes.get(n.id).el.append(el)
    setTimeout(() => el.remove(), 1050)
  }
}
let last = performance.now(),
  paint = 0,
  step = 0,
  rosterCache = ''
function loop(now) {
  const dt = Math.max(0, Math.min(0.24, (now - last) / 1000))
  last = now
  if (!document.hidden) {
    step += dt * g.rate
    while (step >= 0.05) {
      tick(g, c, 0.05, emit)
      step -= 0.05
    }
    if (now - paint > 62) {
      nodesUpdate()
      updateHUD()
      panelUpdate()
      paint = now
    }
    if (anim.length && g.rate) advanceDots()
  }
  requestAnimationFrame(loop)
}
window.addEventListener('hashchange', route)
window.addEventListener('pagehide', persist)
document.addEventListener('visibilitychange', () => {
  last = performance.now()
  persist()
})
const resize = new ResizeObserver(() => {
  vertical = desk.clientWidth < desk.clientHeight * 0.84
  stopLink()
  showNodes()
  fit()
})
resize.observe(desk)
$('#sky').innerHTML = Array.from(
  { length: 42 },
  (_, i) => `<i style="left:${(i * 23.38) % 100}%;top:${(i * 57.17) % 100}%;animation-delay:-${i * 0.53}s"></i>`,
).join('')
route()
requestAnimationFrame(loop)
setInterval(persist, 4000)
