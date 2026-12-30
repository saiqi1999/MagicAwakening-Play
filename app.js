import { songs, music, seek, position, resumeMusic, audioStatus } from './music.js?v=2'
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
  place,
  X,
  Y,
  nodeSize,
  team,
  sortLocal,
  staffed,
  moveNode,
  disconnect,
  skirmish,
  expedition,
  target,
  migrate,
  battleOn,
  audioRules,
  power,
  elements,
  spells,
  enemies,
  tick,
  trial,
  label,
  accepts,
} from './engine.js?v=2'
const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)],
  clamp = (v, l, h) => Math.max(l, Math.min(h, v))
const paths = {
  music: 'M9 18V5l12-3v14M9 18a3 3 0 1 1-3-3h3M21 16a3 3 0 1 1-3-3h3M9 9l12-3',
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
function pic(i, sz = 48, skin = c.style.skin) {
  const icon = [
    0, 1, 2, 3, 4, 5, 6, 7, 7, 12, 13, 11, 7, 15, 15, 3, 8, 9, 11, 4, 14, 0, 10, 13, 12, 14, 15, 12, 3, 5, 11, 13,
  ][i]
  const alt = skin === 5 || skin === 6
  const p = alt ? icon : i
  return `<span class="pic ${alt ? (skin === 5 ? 'sweet' : 'retro') : i > 15 ? 'items' : ''}" style="width:${sz}px;height:${sz}px;background-position:${((p % 4) * 100) / 3}% ${(Math.floor((p % 16) / 4) * 100) / 3}%"></span>`
}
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
const compact = () => innerWidth < 620 && innerHeight > innerWidth * 1.4
const previous = read('game')
let main = previous ? migrate(previous, activeConfig) : fresh(activeConfig, compact()),
  lab = false,
  sample = 3,
  opponent = 0,
  sandbox = null,
  g = main,
  c = activeConfig
let panel = '',
  tab = '采购',
  labtab = '美术',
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
  link = null,
  drag = null,
  points = new Map(),
  pinch = null,
  anim = [],
  frameNodes = new Map()
function xy(n) {
  return [n.x, n.y]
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
    dx = Math.max(...B().nodes.map((n) => n.x + nodeSize(n)[0])) - x,
    dy = Math.max(...B().nodes.map((n) => n.y + nodeSize(n)[1] + (staffed(n) ? 46 : 0))) - y
  const z = clamp(Math.min(w / (dx + (B().nodes.some(staffed) ? 76 : 0)), h / dy), 0.09, 1.3)
  cam = { z, x: cx - (x + dx / 2) * z, y: cy - (y + dy / 2) * z }
  transform()
}
function frameBoard() {
  const arena = B().nodes.find((n) => n.rehearse)
  if (arena && desk.clientWidth < 620) focusNode(arena)
  else fit()
}
function transform() {
  world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`
  $('#grid').style.backgroundPosition = `${cam.x}px ${cam.y}px`
  $('#grid').style.backgroundSize = `${X * cam.z}px ${Y * cam.z}px`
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
 ${button('stock', coin + '<b id="money"></b>', 'money', 'title="金币与账簿"')}
 ${g.era >= 1 ? button('stock', ic('book', 17) + '<b id="knowledge"></b>', 'knowledge', 'title="知识"') : ''}
 ${button('era', `${stone}<div><div class="line"><span>魔力浓度</span><b id="xp"></b></div><div class="track"><i id="xpBar"></i></div></div>`, 'mana')}
 </div>${button('toggleBgm', ic('music', 18), 'soundKey', 'id="bgm"')}${lab ? button('exit', ic('back', 17) + '返回游戏', 'gold labBtn') : button('enter', ic('lab', 18) + '工坊', 'labBtn')}${ctrl('help', 'help', '玩法说明', 'help')}`
  $('#bottom').innerHTML =
    `<div class="tools">${ctrl('minus', 'minus', '缩小')}${button('fit', '100%', '', 'id="zoom" title="居中所有建筑"')}${ctrl('plus', 'plus', '放大')}${ctrl('fit', 'aim', '适应画布', 'fit')}</div>
 <div class="dock">${button('build', ic('hammer', 22) + '建造', 'gold')}${button('plans', ic('book', 21) + '图纸')}${button('heroes', ic('people', 21) + '法师')}${button('battle', ic('battle', 21) + '征战')}</div>
 <div class="time">${ctrl('toggle', g.rate ? 'pause' : 'play', g.rate ? '暂停' : '继续')}${button('speed', (g.rate || g.lastRate || 1) + '×', '', 'title="切换 1、2、4 倍速"')}</div>`
  $('#board').innerHTML = ic('boards', 18) + `<span>${B().name}</span>` + ic('down', 14)
  const testArena = B().nodes.find((n) => n.rehearse)
  $('#watch').hidden = !testArena
  if (testArena) $('#watch').dataset.do = 'focus:' + testArena.id
  bgmUI()
  updateHUD()
  transform()
}
function hint() {
  if (lab && sample === skirmish && !customKey && B().nodes.some((n) => n.rehearse))
    return ['魔物试炼', '循环演练 · 点击重开', 'restart']
  if (canAdvance(g, c)) return ['时代跃迁', '进入' + eras[g.era + 1][0], 'era']
  const fight = battleOn(g)?.fight
  if (fight)
    return ['战斗中', enemies[fight.k][0] + ' · ' + Math.ceil((100 * fight.hp) / fight.max) + '%', 'battle']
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
  $('#app').dataset.skin = a.skin
  for (const [k, v] of Object.entries({
    line: a.line,
    person: a.person,
    paper: a.paper + '%',
    art: a.art + '%',
    grid: a.grid / 100,
    wire: a.width,
    glow: a.glow + 'px',
    figure: a.figure / 100,
    projectile: a.projectile / 100,
  }))
    s.setProperty('--' + k, v)
}
function caption(n) {
  const r = R[n.k],
    t = c.table[n.k],
    i = label(r.out)
  if (r.type === 'buy') return i + ' ×' + t.count + '  ·  −' + c.prices[r.out].buy + ' 金'
  if (r.type === 'sale') return '售出 ' + fmt(n.done) + ' 件'
  if (n.k === 'dorm') return '宿舍 ' + n.people.length + ' / 3'
  if (n.k === 'rack') return '架上 ' + n.buf.length + ' / ' + c.values.reserve
  if (r.type === 'task') return '知识 +' + t.count + ' · ' + c.values.reward + ' 金'
  if (r.type === 'assay') return '鉴定 ×' + t.count
  return i + ' ×' + t.count
}
const sprite = (id, size = 44) =>
  `<span class="sprite" style="width:${size}px;height:${size}px;background-position:${(id % 3) * 50}% ${Math.floor(id / 3) * 50}%"></span>`
const portrait = (h, size) => sprite([0, 1, 5, 2, 2, 3, 4][h.el], size)
const worn = (h, size) =>
  h.kit.length ? '<span class="worn">' + h.kit.map((k) => pic(items[k][1], size)).join('') + '</span>' : ''
const badge = (h) =>
  `<div class="stance" data-actor="${h.id}">${portrait(h, 70)}<span>${h.name}</span><i style="--hp:${h.hp}%"></i>${worn(h, 14)}</div>`
function scene(n) {
  const f = n.fight
  return `<div class="fieldView">
 <div class="matchTitle"><b>${f ? enemies[f.k][0] : '讨伐目标'}</b><span class="enemyLife"></span></div>
 <div class="enemyTrack"><i></i></div>
 <div class="opponent">${sprite([6, 6, 7, 5, 3, 8][f?.k || 0], 117)}</div>
 <div class="party"></div>
 <div class="battleMsg"></div></div>`
}
function paintBattle(n, a) {
  const f = n.fight,
    el = a.el
  const stamp = n.people.map((h) => h.id + '-' + Math.round(h.hp)).join()
  if (a.stamp !== stamp) {
    const group = el.querySelector('.party')
    const signature = n.people.map((h) => [h.id, ...h.kit].join('-')).join()
    if (a.lastIds !== signature) {
      group.innerHTML =
        n.people.map(badge).join('') +
        Array.from({ length: 3 - n.people.length }, () => '<div class="stance vacancy">＋</div>').join('')
      a.lastIds = signature
    }
    for (const h of n.people)
      group.querySelector('[data-actor="' + h.id + '"] i').style.setProperty('--hp', h.hp + '%')
    a.stamp = stamp
  }
  el.classList.toggle('won', f?.hp === 0)
  put(el.querySelector('.enemyLife'), f ? f.hp + ' / ' + f.max + ' HP' : '点击选择目标')
  el.querySelector('.enemyTrack i').style.width = (f ? (100 * f.hp) / f.max : 0) + '%'
  put(
    el.querySelector('.battleMsg'),
    n.paused
      ? '战斗暂停'
      : !f
        ? '点击节点，选择讨伐目标'
        : !f.hp && n.rehearse
          ? '胜利  ·  准备下一场试炼'
          : !f.hp
            ? '胜利  ·  ' +
              (n.buf.length ? '战利品 ' + n.buf.map(label).slice(0, 3).join('、') : '返回宿舍') +
              '　点击再次出征'
            : !n.people.length
              ? '等待法师 · 从宿舍接入人员'
              : f.last,
  )
}
function cast(n, { id, el, damage, retaliate }) {
  const a = frameNodes.get(n.id)
  if (!a || !a.el.animate) return
  paintBattle(n, a)
  const actor = a.el.querySelector('[data-actor="' + id + '"]'),
    foe = a.el.querySelector('.opponent'),
    stage = a.el.querySelector('.fieldView')
  if (!actor) return
  const duration = Math.max(110, Math.min(870, 765 * c.values.round) / (g.rate || 1))
  const x = actor.parentElement.offsetLeft + actor.offsetLeft + 42,
    y = actor.parentElement.offsetTop + actor.offsetTop + 30
  const tx = foe.offsetLeft + 48,
    ty = foe.offsetTop + 58
  const paint = ['#ff7144', '#56caff', '#ffce48', '#86ffa3', '#46df86', '#ffeaa4', '#ba71fe'][el]
  const pulse = (e, dx, dt) =>
    e.animate(
      [
        { transform: 'translate(0)' },
        { transform: 'translate(' + dx + 'px,-7px)', filter: 'brightness(2.6)' },
        { transform: 'translate(0)' },
      ],
      { duration: duration * 0.34, delay: dt },
    )
  pulse(actor, 17, 0)
  pulse(foe, c.style.recoil, duration * 0.4)
  if (retaliate) pulse(actor, -c.style.recoil, duration * 0.79)
  const fx = (cls, style, frames, start, len) => {
    const e = document.createElement('i')
    e.className = cls
    e.style.cssText = style
    stage.append(e)
    e.style.visibility = 'hidden'
    const anim = e.animate(
      frames.map((frame) => ({ ...frame, visibility: 'visible' })),
      { easing: 'ease-out', duration: duration * len, delay: duration * start, fill: 'forwards' },
    )
    anim.onfinish = () => e.remove()
    return e
  }
  const blast = (x, y, dx, dy, col, time) => {
    const p = 'left:' + x + 'px;top:' + y + 'px;--spell:' + col
    const school = time > 0.4 ? 'reply' : ['fire', 'ice', 'stone', 'wind', 'nature', 'light', 'shadow'][el]
    const angle = Math.atan2(dy, dx)
    const path = (progress, scale) => ({
      transform:
        'translate(' +
        dx * progress +
        'px,' +
        (dy * progress - Math.sin(Math.PI * progress) * 30) +
        'px) rotate(' +
        angle +
        'rad) scale(' +
        scale +
        ')',
    })
    fx('bolt ' + school, p, [path(0, 0.22), path(0.5, 1.3), path(1, 0.9)], time, 0.38)
    fx(
      'impact',
      p,
      [
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.1)' },
        { opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(2.3)' },
      ],
      time + 0.33,
      0.42,
    )
    for (let j = 0; j < c.style.particles; j++)
      fx(
        'sparkle',
        p,
        [
          { transform: 'translate(' + dx + 'px,' + dy + 'px)' },
          {
            opacity: 0,
            transform:
              'translate(' + (dx + 45 * Math.sin(j * 2.4)) + 'px,' + (dy + 42 * Math.cos(j * 2.4)) + 'px)',
          },
        ],
        time + 0.35,
        0.46,
      )
  }
  blast(x, y, tx - x, ty - y, paint, 0.03)
  if (retaliate) blast(tx, ty, x - tx, y - ty, '#de68ec', 0.41)
  const hit = fx(
    'digits',
    'left:' + tx + 'px;top:' + (ty - 20) + 'px',
    [
      { opacity: 0, transform: 'scale(.6)' },
      { opacity: 1, transform: 'translateY(-16px) scale(1.27)' },
      { opacity: 0, transform: 'translateY(-45px)' },
    ],
    0.3,
    0.72,
  )
  hit.textContent = '−' + damage
  if (retaliate) {
    const reply = fx(
      'digits replyDamage',
      'left:' + x + 'px;top:' + (y - 20) + 'px',
      [
        { opacity: 0 },
        { opacity: 1, transform: 'translateY(-19px)' },
        { opacity: 0, transform: 'translateY(-44px)' },
      ],
      0.73,
      0.6,
    )
    reply.textContent = '−' + retaliate
  }
}
function seats(n, a) {
  const stamp =
    n.people.map((h) => h.id + '-' + Math.floor(h.mp) + '-' + h.kit.join('-')).join('/') +
    '|' +
    n.buf.slice(0, 9).join('/') +
    c.values.reserve +
    '|' +
    c.style.skin
  if (a.stamp === stamp) return
  a.stamp = stamp
  const box = a.el.querySelector('.seats')
  if (n.k === 'rack') {
    box.innerHTML = Array.from(
      { length: Math.min(9, Math.max(n.buf.length, c.values.reserve)) },
      (_, j) => `<span>${n.buf[j] ? pic(items[n.buf[j]][1], 29) : '·'}</span>`,
    ).join('')
    return
  }
  box.innerHTML = Array.from({ length: 3 }, (_, j) => {
    const h = n.people[j]
    return `<span>${h ? portrait(h, 42) + worn(h, 10) + `<i>${Math.floor(h.mp)}</i>` : '＋'}</span>`
  }).join('')
}
const canOut = (n) => n.k === 'rack' || n.k === 'arena' || (R[n.k].out && R[n.k].out !== 'knowledge')
const isOut = (i) => ['o', 'd', 'r'].includes(i)
const rolePair = (i, j) => ['dh', 'hd', 'br', 'rb'].includes(i + j)
function socket(n, i) {
  const [w, h] = nodeSize(n)
  const pins = c.table[n.k].inputs.length
  if (i === 'b') return [0, h - 24]
  if (i === 'd') return [w, h * 0.47]
  if (i === 'r') return [w, h - 24]
  if (i === 'h') return [0, h - 24]
  if (i === 'o') return [w, staffed(n) ? h * 0.4 : h * 0.5]
  return [
    0,
    staffed(n)
      ? pins === 1
        ? h * 0.42
        : 26 + ((h - 100) * i) / (pins - 1)
      : h * (0.5 + (i - (pins - 1) / 2) * 0.23),
  ]
}

const personPort = (i) => ['h', 'r', 'd', 'b'].includes(i)
function port(n, i) {
  const [l, t] = socket(n, i),
    human = personPort(i)
  const title = human
    ? { h: '人员入口', r: '休息出口', d: '上岗出口', b: '宿舍入口' }[i]
    : i === 'o'
      ? '输出' + (label(R[n.k].out) || '物品')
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
      const rack = n.k === 'rack',
        seated = staffed(n)
      const inner =
        n.k === 'arena'
          ? scene(n)
          : `<div class="paper"></div><div class="title">${r.name}</div>
<div class="painting">${rack ? '' : pic(r.icon, seated ? 60 : 105)}${rack || seated ? '<div class="seats"></div>' : ''}</div>
<div class="caption">${caption(n)}</div><div class="progress"><i></i></div><div class="status"></div>${n.lv > 1 ? `<span class="lvl">+${n.lv - 1}</span>` : ''}`
      return `<article class="card ${n.k === 'arena' ? 'battleCard' : rack ? 'shelf' : seated ? 'populated' : ''}" data-node="${n.id}" style="transform:translate(${x}px,${y}px)" tabindex="0" aria-label="${r.name}">${inner}${sockets}</article>`
    })
    .join('')
  for (const el of $$('.card'))
    frameNodes.set(+el.dataset.node, {
      el,
      bar: el.querySelector('.progress i'),
      state: el.querySelector('.status'),
      cap: el.querySelector('.caption'),
      seats: el.querySelector('.seats'),
    })
  wires()
  nodesUpdate()
}
function nodesUpdate() {
  const b = B()
  for (const n of b.nodes) {
    const a = frameNodes.get(n.id)
    if (!a) continue
    if (n.k === 'arena') {
      paintBattle(n, a)
      continue
    }
    if (a.seats) seats(n, a)
    a.bar.style.transform = 'scaleX(' + n.p + ')'
    a.el.classList.toggle('idle', !n.active)
    const info =
      n.k === 'dorm' || n.k === 'rack'
        ? ''
        : n.active
          ? ' · ' +
            (c.table[n.k].time / c.values.speed / Math.max(1, n.people.length) / (1 + (n.lv - 1) * 0.4)).toFixed(
              1,
            ) +
            's'
          : n.buf.length
            ? ' · ' + n.buf.length + '件'
            : ''
    put(a.state, n.reason + info)
    if (['sell', 'rack', 'dorm'].includes(n.k)) put(a.cap, caption(n))
  }
}
function absolute(n, i) {
  const [x, y] = xy(n),
    [u, v] = socket(n, i)
  return [x + u, y + v]
}
function curve([x, y], [a, b], type = 'o', src, dst) {
  const amount = c.style.curve / 100
  if (a <= x && src && dst) {
    // Route between two adjacent, staggered rows through their empty gutter.
    if (a >= x - 60 && Math.abs(src.y - dst.y) === 2 * Y && type === 'o') {
      const lane = Math.max(src.y, dst.y) - 21,
        gap = 34 + amount * 15
      return (
        'M' +
        x +
        ',' +
        y +
        ' C' +
        (x + gap) +
        ',' +
        y +
        ' ' +
        (x + gap) +
        ',' +
        lane +
        ' ' +
        x +
        ',' +
        lane +
        ' L' +
        a +
        ',' +
        lane +
        ' C' +
        (a - gap) +
        ',' +
        lane +
        ' ' +
        (a - gap) +
        ',' +
        b +
        ' ' +
        a +
        ',' +
        b
      )
    }
    const bottom = Math.max(src.y + nodeSize(src)[1], dst.y + nodeSize(dst)[1]) + 21
    const inset = 19 + amount * 20
    return `M${x},${y} C${x + inset * 1.5},${y} ${x + inset * 1.5},${bottom} ${x},${bottom} L${a},${bottom} C${a - inset * 1.5},${bottom} ${a - inset * 1.5},${b} ${a},${b}`
  }
  const dx = Math.max(34, a - x) * amount
  return `M${x},${y} C${x + dx},${y} ${a - dx},${b} ${a},${b}`
}

function wires() {
  const b = B(),
    parts = [],
    pins = new Set()
  anim = []
  const draw = (s, i, d, j, index, ghost = false) => {
    if (!s || !d) return
    const path = curve(absolute(s, i), absolute(d, j), i, s, d)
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
      draw(node(e.s), 'd', node(e.d), 'h', k)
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
      on = a.back ? a.d.people.some((h) => h.rest) : a.d.people.length > 0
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
    ? '点另一张卡的圆形人员接口'
    : i === 'o'
      ? '选择接收「' + (label(R[a.k].out) || '物品') + '」的入口'
      : '选择上游建筑的出口'
  $('#connect').hidden = false
  $('#connect').innerHTML = `<span>${text}</span>` + ctrl('cancel', 'close', '取消连线')
  wires()
  for (const el of $$('.port')) {
    const [other, j] = parsePin(el.dataset.pin)
    let valid = false
    if (other !== a) {
      if (personPort(i)) valid = rolePair(i, j)
      else if (i === 'o' && typeof j === 'number') valid = accepts(a, c.table[other.k].inputs[j].key, other)
      else if (j === 'o' && typeof i === 'number') valid = accepts(other, c.table[a.k].inputs[i].key, a)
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
  if (rolePair(i, j)) why = join(B(), c, a.k === 'dorm' ? a : b, a.k === 'dorm' ? b : a, -1)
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
      d = isOut(i) ? curve(from, end, i) : curve(end, from)
    $('#guide').innerHTML =
      `<path d="${d}" stroke="${personPort(i) ? 'var(--person)' : 'var(--line)'}" fill="none" stroke-width="4" stroke-dasharray="9 6"/>`
  } else if (n && orig) {
    const { x, y } = place(B(), n, orig[0] + dx / cam.z, orig[1] + dy / cam.z)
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
      rack: '本架保留 ' + c.values.reserve + ' 件，超出自动出售',
      dorm: '招募、回魔、轮班',
      buy: '采购 ' + t.count + ' 份 · −' + c.prices[r.out]?.buy + ' 金',
      arena: '人员接入后自动交战',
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
  html += controls(n)
  if (!['dorm', 'arena'].includes(k)) {
    html += `<div class="facts"><div><small>单次耗时</small><b>${(t.time / c.values.speed / Math.max(1, n.people.length) / (1 + (n.lv - 1) * 0.4)).toFixed(1)} 秒</b></div><div><small>魔力浓度</small><b>+${+(t.xp * c.values.mana).toFixed(1)}</b></div><div><small>累计批次</small><b id="done">${n.done}</b></div></div>`
    if (canOut(n)) html += note('节点存量　<span id="buffer">' + (n.buf.map(label).join('、') || '空') + '</span>')
    if (k === 'assay') html += note('宝石概率 ' + c.values.gem + '% · 未出宝石时，银矿占 45%，铁矿占 55%。')
    if (k === 'sell' || k === 'rack')
      html += secondary('switch', k === 'sell' ? '改为置物架，留给法师' : '改为商店，自动出售')
    if (k === 'rack') html += note('本架的物品只能从本架输出。卡面显示前九件，移动到另一张画布时保留物品。')
    if (r.staff) html += note('岗位每批消耗 ' + c.values.drain + ' 魔力，连通整备宿舍后自动换班。')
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
  return (
    html +
    (g.boards.length > 1 ? secondary('move', '搬至其他画布') : '') +
    inline(secondary('stop', n.paused ? '启动建筑' : '暂停建筑'), danger('remove', '拆除建筑'))
  )
}
function atNode(n) {
  const list = n.people
    .map(
      (h) =>
        `<div class="personline">${portrait(h, 76)}<div><b>${h.name} · ${elements[h.el]}系 ${h.talent} 级</b><small>生命 ${Math.ceil(h.hp)}　魔力 ${Math.floor(h.mp)}　攻击 ${power(h)}</small><small>${h.learned ? spells[h.el] : '魔弹'} · ${h.kit.map(label).join('、') || '无装备'}</small></div></div>` +
        (n.k === 'dorm'
          ? inline(
              secondary('transfer:' + h.id, '调动 ' + h.name),
              h.kit.length ? secondary('unload:' + h.id, '卸装置架') : '',
            )
          : ''),
    )
    .join('')
  return list || note('当前三个槽位均为空。')
}
function controls(n) {
  let html = ''
  if (n.k === 'arena') {
    html +=
      primary('focus:' + n.id, '聚焦战场') +
      note('从整备宿舍右侧的人员口接至战场左侧。伤员会从右侧回到宿舍，物资从方口取走。')
    if (n.rehearse) html += secondary('restart', '重置试炼队伍')
    else if (!n.fight?.hp) html += fights(n)
    html += note('目标掉落　<span id="buffer">' + (n.buf.map(label).join('、') || '空') + '</span>')
  }
  if (n.k === 'dorm') {
    html +=
      primary('hire:' + n.id, '招募到这里 · ' + team(B(), n).length + '/3  ·  ' + c.values.wage + ' 金') +
      note('把置物架或工坊的出口接到左侧方口。回到宿舍的法师会穿上装备、补药并研习卷轴。每条人员回路最多三人。')
    if (g.era >= 2)
      html +=
        title('配装与教学筛选') +
        inline(
          `<select id="element">${['', ...elements].map((k) => option(k, k ? k + '系' : '所有相性', n.filter || '')).join('')}</select>`,
          `<select id="talent">${[1, 2, 3, 4].map((v) => option(v, '天赋 ≥ ' + v, n.minTalent || 1)).join('')}</select>`,
        )
  }
  if (staffed(n))
    html +=
      title(n.k === 'dorm' ? '宿舍 #' + n.id + ' · 在场法师' : '此节点上的法师') +
      `<div id="present">${atNode(n)}</div>`
  return html
}
function bringHere() {
  const b = B()
  return (
    title('搬移整座建筑', '位置、连线会重新安排，架上物资跟随建筑。移动有人的宿舍时，外派法师会先返回。') +
    g.boards
      .filter((v) => v !== b)
      .map((v) => secondary('send:' + v.id, '移至 ' + v.name + ' · ' + v.id))
      .join('') +
    secondary('node', '取消')
  )
}
function roster() {
  return (
    note('法师只在盘面上的宿舍、生产岗位和讨伐目标之间轮换。点击宿舍招募，连接人员出口即可安排工作。') +
    primary('add:dorm', '＋ 在当前画布建造整备宿舍') +
    title('当前画布 · 人员节点') +
    B()
      .nodes.filter(staffed)
      .map((n) =>
        row(
          'inspect:' + n.id,
          R[n.k].icon,
          R[n.k].name + ' #' + n.id + ' · ' + n.people.length + '/3',
          n.people.map((h) => h.name).join('、') || '暂无人员',
        ),
      )
      .join('') +
    secondary('boards', '切换画布')
  )
}
function fights(n) {
  const available = [[0], [0], [1, 2], [1, 3, 4], [1, 5], [1]][g.era]
  return available
    .map((i) => {
      const [name, icon, hp] = enemies[i]
      const won = i !== 1 && g.victories[i]
      const reward = [
        c.values.cost + ' 知识',
        '可重复 · +30 声望与宝石',
        '王国之战',
        '诸国战役 · +1 遗物',
        '诸国战役 · +1 遗物',
        '星空决战',
      ][i]
      return (
        row(
          won ? '' : (n ? 'target:' : 'fight:') + i,
          icon,
          name,
          won ? '已完成' : reward,
          won ? ic('check') : '<small>' + fmt(hp * c.values.boss) + ' HP</small>',
        ) + (!won && (i === 3 || i === 4) ? secondary('ally:' + i, '外交结盟 · 100 知识 + 本盘面 3 瓶药水') : '')
      )
    })
    .join('')
}
function combat() {
  if (!g.era)
    return (
      story(1) +
      note('进入隐魔时代开放实战。可以直接在工坊预演魔物试炼。') +
      primary('demo', '工坊 · 魔物试炼') +
      secondary('era', '时代目标')
    )
  const targets = g.boards.flatMap((b) =>
    b.nodes
      .filter((n) => n.k === 'arena')
      .map((n) =>
        row(
          'locate:' + b.id + ':' + n.id,
          26,
          b.name + ' · ' + (n.fight ? enemies[n.fight.k][0] : '空目标'),
          n.fight?.hp ? fmt(n.fight.hp) + ' HP · 点击聚焦' : '点击进入画布',
        ),
      ),
  )
  return (
    targets.join('') +
    title('当前画布') +
    primary('add:arena', '＋ 放置讨伐目标') +
    note('点击目标选择战役，接入整备宿舍。已有队伍可以直接在原目标上选择下一场战斗。') +
    title('新建远征画布', '选择委托自动摆好置物架、宿舍和目标。金币足够时自动招募一名法师。') +
    fights() +
    secondary('demo', '在工坊预演')
  )
}
function ledger() {
  return (
    `<div class="facts"><div><small>金币</small><b id="wallet">${fmt(g.coins)}</b></div><div><small>知识</small><b>${fmt(g.knowledge)}</b></div><div><small>政治声望</small><b>${g.fame}</b></div></div>` +
    (g.coins < 40 ? primary('fund', '完成应急订单 · 补到 60 金') : '') +
    title('销售记录', '这里仅记录售出数量。物品留在各自节点，置物架可整座搬往另一张画布。') +
    `<table><thead><tr><th>物品</th><th>售出</th><th>单价</th></tr></thead><tbody>${Object.keys(items)
      .filter((k) => (items[k][4] || 0) <= g.era)
      .map(
        (k) =>
          `<tr><td>${label(k)}</td><td id="sold${k}">${g.sold[k] || 0}</td><td>${Math.round(c.prices[k].sell * c.values.sale)} 金</td></tr>`,
      )
      .join('')}</tbody></table>`
  )
}

let movingId
const names = {
  transfer: '调动法师',
  move: '选择目标画布',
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
    case 'transfer':
      return (
        note('仅可调至本盘面有空位的宿舍。暂停岗位后可以等法师回来再调动。') +
        B()
          .nodes.filter((d) => d.k === 'dorm' && d.id !== selected && team(B(), d).length < 3)
          .map((d) => secondary('dispatch:' + d.id, '整备宿舍 #' + d.id + ' · ' + team(B(), d).length + '/3'))
          .join('') +
        secondary('dispatch', '新建独立宿舍') +
        secondary('node', '取消')
      )
    case 'move':
      return bringHere()
    case 'node':
      return manage(node(selected))
    case 'edge': {
      const e = B().edges[selected]
      return (
        title(
          R[node(e.s).k].name + (e.i < 0 ? ' ⇄ ' : ' → ') + R[node(e.d).k].name,
          e.i < 0 ? '学徒会沿人员回路上岗和休息。' : '物料留在上游，直到下游完成一批生产。',
        ) + danger('unlink:' + selected, '断开连线')
      )
    }
    case 'boards':
      return (
        note('各画布共享金币和知识。法师和物品只存在于各自建筑内。') +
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
        note('拆除「' + B().name + '」内的所有建筑，同时移除该画布的物资。请先将有人的宿舍搬走。') +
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
        : title('把布衣送到商店', '拖动裁缝铺右侧闪光的方形接口，接到魔法商店的空入口。也可以依次点两个接口。') +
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
          '选择一张图纸，新建整条生产线。旧画布继续运转。需人岗位会在本地宿舍招募，每人招募费 ' +
            c.values.wage +
            ' 金，余额不足可稍后补招。',
        ) +
        plans
          .slice(0, skirmish)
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
        设施: ['sale', 'rack', 'dorm', 'arena'],
      }
      return (
        tabs(Object.keys(types), tab) +
        note('点击添加到画布，建筑吸附至格点。左进右出，方口接物料，圆口接人员。') +
        Object.entries(R)
          .filter(([, v]) => v.era <= g.era && types[tab]?.includes(v.type))
          .map(([k, v]) => row('add:' + k, v.icon, v.name, recipe(k), ic('plus', 17)))
          .join('')
      )
    }
    case 'heroes':
      return roster()
    case 'battle':
      return combat()
    case 'stock':
      return ledger()
    case 'help':
      return (
        title(
          '连接你的第一家魔法店',
          '所有建筑吸附网格，左进右出。拖动空地平移，滚轮或双指缩放，点击缩放百分比回到全景。',
        ) +
        title(
          '方口 · 物料',
          '从输出口拖向输入口，或依次点击两个接口。亮起的端口可以接收。一个出口可接多个下游，入口只接受一条线。点击连线可断开。',
        ) +
        title(
          '圆口 · 学徒',
          '宿舍招募学徒后接到岗位。一对人员出入口接通，就会自动建立往返线路。休息回魔期间建筑会停工。',
        ) +
        title(
          '图纸和置物架',
          '图纸在新画布建造，点画布名称切换。将置物架接到宿舍即可配装，也可以把架子搬至其他画布。点金币查看销售，金币不足 40 时可领取应急订单。',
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
          '将试验场的数值、配方、画面和音乐应用到本浏览器的主游戏。保留进度及盘面物品。修改配方会让产线重新计时，并断开不再匹配的连线。初始金币在重新开局时生效。',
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
    for (const k of Object.keys(items)) put($('#sold' + k), g.sold[k] || 0)
  }
  if (panel === 'node') {
    const n = node(selected)
    if (!n) return
    put($('#done'), n.done)
    put($('#buffer'), n.buf.map(label).join('、') || '空')
    const box = $('#present')
    if (box) {
      const stamp = n.people.map((h) => h.id + '-' + Math.ceil(h.mp) + '-' + Math.ceil(h.hp) + h.kit.join()).join()
      if (box.dataset.stamp !== stamp) {
        box.innerHTML = atNode(n)
        box.dataset.stamp = stamp
      }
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
  music(c.music)
  header()
  showNodes()
  if (recenter) frameBoard()
  persist()
}
function add(k) {
  const [cx, cy] = center(),
    z = cam.z
  let [x, y] = local(cx, cy)
  x -= W / 2
  y -= H / 2
  const n = make(g, B(), k, x, y)
  x = n.x
  y = n.y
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
    n = node(selected)
  switch (a) {
    case 'node':
      open('node')
      break
    case 'transfer':
      movingId = i
      open('transfer')
      break
    case 'dispatch':
    case 'unload': {
      const out = sortLocal(
        g,
        B(),
        n,
        n.people.find((h) => h.id === (a === 'dispatch' ? movingId : i)),
        a === 'dispatch' ? 'transfer' : 'unload',
        node(i),
      )
      if (!out) {
        open('node')
        return toast('法师已离开或目标已满，请等法师回到宿舍')
      }
      refresh()
      frameNodes.get(out.id).el.classList.add('new')
      toast(a === 'dispatch' ? '已调动至宿舍 #' + out.id : '装备已放至新置物架')
      break
    }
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
      if (B().nodes.some((n) => n.people.length)) return toast('先将载有法师的宿舍搬到其他画布')
      g.boards = g.boards.filter((b) => b.id !== g.active)
      if (!g.boards.length) newBoard(g, '自由建造')
      changeBoard(g.boards[0].id)
      break
    case 'plan':
      blueprint(g, c, i, true, compact())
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
      if (n.buf.length) return toast('本架还有物品，请先接出使用')
      n.k = n.k === 'sell' ? 'rack' : 'sell'
      reconcile(g, c)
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
      if (!removeNode(g, B(), n))
        return toast(n.k === 'rack' ? '架上仍有物品，请先接出或搬移' : '宿舍里有法师，请先调动或搬移宿舍')
      refresh(false)
      break
    case 'unlink':
      disconnect(B(), B().edges[i])
      refresh(false)
      break
    case 'demo':
      if (lab) {
        sample = skirmish
        customKey = ''
        resetSample()
      } else location.hash = 'workshop/battle'
      break
    case 'inspect':
      selected = i
      open('node')
      break
    case 'focus':
      close()
      focusNode(node(i))
      break
    case 'locate':
      changeBoard(i)
      focusNode(node(k))
      break
    case 'move':
      open('move')
      break
    case 'send': {
      const dest = g.boards.find((d) => d.id === i)
      if (moveNode(g, B(), n, dest)) {
        changeBoard(i)
        toast('已搬移，原连线已断开')
      }
      break
    }
    case 'hire':
      if (!hire(g, c, B(), node(i))) return toast('请检查金币与三个槽位的占用情况')
      showNodes()
      open('node', true)
      break
    case 'fight':
    case 'target': {
      const success = a === 'target' ? target(g, c, n, i) : expedition(g, c, i)
      if (!success) return toast('请检查知识、时代或是否已有相同战役')
      refresh(a === 'fight')
      if (a === 'target') focusNode(n)
      break
    }
    case 'ally': {
      const shelves = B().nodes.filter((n) => n.k === 'rack')
      if (g.knowledge < 100 || shelves.flatMap((n) => n.buf).filter((x) => x === 'potion').length < 3)
        return toast('需 100 知识和本盘面置物架上的 3 瓶治疗药水')
      if (g.boards.some((b) => b.nodes.some((n) => n.fight?.k === i && n.fight.hp))) return toast('战役进行中')
      for (let j = 0; j < 3; j++) {
        const t = shelves.find((n) => n.buf.includes('potion'))
        t.buf.splice(t.buf.indexOf('potion'), 1)
      }
      g.knowledge -= 100
      g.victories[i] = 1
      shelves[0].buf.push('relic')
      open('battle')
      break
    }
    case 'toggleBgm':
      c.music.on = !c.music.on || audioStatus() === '点击后播放'
      updateMusic()
      break
    case 'song':
      c.music.on = true
      c.music.track = i
      updateMusic()
      break
    case 'clearAudio':
      c.music = config().music
      updateMusic()
      break
    case 'restartBgm':
      c.music.on = true
      updateMusic()
      seek(0)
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
        g = main = fresh(c, compact())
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
  if (e.target.id === 'element') node(selected).filter = e.target.value
  if (e.target.id === 'talent') node(selected).minTalent = +e.target.value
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
   ${note('可改 1 至 4 路输入。换原料后点上方按钮重建。跨时代或循环依赖会放置空置物架，可能缺料。')}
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
        .filter((k) => !recipeKeys().includes(k) && !['dorm', 'arena'].includes(k))
        .map(
          (k) =>
            `<tr><td>${R[k].name}</td><td>${num('table.' + k + '.time', c.table[k].time, 0.2, 120, 0.1)}</td><td>${num('table.' + k + '.xp', c.table[k].xp, 0, 50000)}</td></tr>`,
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
function focusNode(n) {
  const [cx, cy, w, h] = center(),
    [nw, nh] = nodeSize(n)
  cam.z = clamp(Math.min(w / nw, h / nh), 0.25, 1.6)
  cam.x = cx - (n.x + nw / 2) * cam.z
  cam.y = cy - (n.y + nh / 2) * cam.z
  transform()
}
function showAudio() {
  const m = c.music
  return (
    title('背景音乐') +
    `<div class="songList">${songs.map(([name, desc], i) => button('song:' + i, `<span>${ic('music', 23)}</span><div>${name}<small>${desc}</small></div>${m.track === i ? ic('check') : ''}`, m.track === i ? 'on' : '')).join('')}</div>` +
    `<div class="line preview"><b id="audioState">${audioStatus()}</b><span id="playTime"></span></div>
 <input type="range" id="seek" aria-label="试听进度" step="0.1" min="0" max="71" value="${position()}">` +
    inline(
      secondary('toggleBgm', audioStatus() === '点击后播放' ? '播放音乐' : m.on ? '静音' : '开启音乐'),
      secondary('restartBgm', '从头试听'),
    ) +
    note('首次点击后播放。音乐按自己的速度循环，页面切到后台时暂停。变速同步改变音高。') +
    Object.entries(audioRules)
      .map(
        ([k, d]) =>
          (k === 'bass' ? title('三段均衡与滤波') : k === 'space' ? title('空间与切歌') : '') +
          field('music', k, d),
      )
      .join('') +
    secondary('clearAudio', '重置调音参数')
  )
}
function bgmUI() {
  const btn = $('#bgm')
  if (btn) {
    const on = c.music.on && audioStatus() !== '点击后播放'
    btn.classList.toggle('muted', !on)
    btn.title = on ? '关闭音乐' : '开启音乐'
    btn.setAttribute('aria-label', btn.title)
  }
  if ($('#audioState')) {
    put(
      $('#lab [data-do="toggleBgm"]'),
      audioStatus() === '点击后播放' ? '播放音乐' : c.music.on ? '静音' : '开启音乐',
    )
    const t = position()
    put($('#audioState'), audioStatus())
    put($('#playTime'), Math.floor(t / 60) + ':' + String(Math.floor(t) % 60).padStart(2, '0') + ' / 1:11')
    if (document.activeElement !== $('#seek')) $('#seek').value = t
  }
}
function updateMusic() {
  music(c.music, true)
  if (lab && labtab === '音乐') renderLab(true)
  bgmUI()
}
document.addEventListener(
  'pointerdown',
  (e) => {
    if (!e.target.closest('[data-do="toggleBgm"]')) resumeMusic(c.music)
  },
  true,
)
document.addEventListener('keydown', () => resumeMusic(c.music))
setInterval(bgmUI, 300)

function labBody() {
  if (labtab === '音乐') return showAudio()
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
                    ? title('置物架与奖励')
                    : '') + field('values', k, d),
        )
        .join('')
    )
  if (labtab === '配方表') return sheet()
  if (labtab === '美术')
    return (
      title('场景与卡牌') +
      `<div class="swatches">${looks.map(([name], i) => button('skin:' + i, `<span class="sample s${i}">${pic(6, 60, i)}</span>${name}`, c.style.skin === i ? 'on' : '')).join('')}</div>` +
      (sample === skirmish && !customKey
        ? '<div class="duel"><label for="foe">试炼对手</label><select id="foe">' +
          enemies.map(([name], i) => option(i, name, opponent)).join('') +
          '</select></div>'
        : secondary('demo', '在战斗节点预演画风')) +
      Object.entries(styleRules)
        .map(
          ([k, d]) =>
            (k === 'curve'
              ? title('工作流连线') +
                `<div class="inline colors"><label>物料 <input type="color" data-field="style.line" value="${c.style.line}"></label><label>人员 <input type="color" data-field="style.person" value="${c.style.person}"></label></div>`
              : k === 'figure'
                ? title('战斗表现') + '<div class="note">立绘缩放和下一次施法会展示当前设置。</div>'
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
 ${tabs(['美术', '音乐', '数值', '配方表', '配置'], labtab, 'labtab')}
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
  } else g = sandbox = trial(c, sample, opponent)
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
    if (['dorm', 'arena'].includes(r.type)) continue
    const t = c.table[k]
    rows.push([
      eras[r.era][0],
      r.name,
      inputText(k),
      r.type === 'assay' ? '铁、银或宝石' : r.type === 'rack' ? '置架' : r.type === 'sale' ? '金币' : label(r.out),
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
function chooseSkin(skin) {
  const [, line, person, paper, art, grid] = looks[skin]
  Object.assign(c.style, { skin, line, person, paper, art, grid })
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
      chooseSkin(+v)
      style()
      showNodes()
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
      const changed = JSON.stringify(c.table) !== JSON.stringify(activeConfig.table)
      activeConfig = checked(c)
      if (changed) reconcile(main, activeConfig)
      save('rules', activeConfig)
      save('game', main)
      location.hash = 'play'
      toast('已应用到当前浏览器')
      break
    case 'csv':
      downloadSheet()
      break
    case 'export':
      download('MagicAwakening-v2.json', 'application/json', JSON.stringify(c, null, 2))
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
  if (field === 'values.reward' || field === 'values.reserve') showNodes()
  if (field === 'values.boss') {
    for (const b of g.boards)
      for (const n of b.nodes)
        if (n.rehearse && n.fight.hp > 0) {
          const f = n.fight,
            hp = Math.round(enemies[f.k][2] * c.values.boss)
          f.hp = Math.max(1, Math.round((hp * f.hp) / f.max))
          f.max = hp
        }
  }
  if (field.startsWith('music')) music(c.music, true)
  else if (field.startsWith('style')) {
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
  if (el.id === 'foe') {
    opponent = +el.value
    resetSample()
  } else if (el.id === 'seek') {
    seek(+el.value)
    el.blur()
  } else if (el.id === 'sample') {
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
  lab = location.hash.startsWith('#workshop')
  $('#lab').hidden = !lab
  $('#app').classList.toggle('working', lab)
  document.title = '魔力觉醒 · ' + (lab ? '魔法工坊' : '街角魔法店')
  if (lab) {
    c = draft
    const show = location.hash.match(/^#workshop\/battle(?:\/(q|pixel))?$/)
    if (show) {
      customKey = ''
      sample = skirmish
      sandbox = null
      labtab = '美术'
      if (show[1]) chooseSkin(show[1] === 'q' ? 5 : 6)
    }
    if (['#workshop/herb', '#workshop/ritual'].includes(location.hash)) {
      customKey = ''
      sample = 3
      sandbox = null
      labtab = '美术'
      chooseSkin(location.hash === '#workshop/herb' ? 3 : 4)
    }
    if (location.hash === '#workshop/music') labtab = '音乐'
    g = sandbox || (sandbox = trial(c, sample, opponent))
    renderLab()
  } else {
    g = main
    c = activeConfig
  }
  refresh()
}
function emit(type, n, value) {
  if (type === 'hit') {
    cast(n, value)
    return
  }
  if (type === 'win') {
    toast(enemies[value][0] + ' · 胜利' + (value === 1 ? '！声望 +30' : '！'))
    if (panel === 'battle') open('battle')
    else if (panel === 'node' && n === node(selected)) open('node')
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
  step = 0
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
  stopLink()
  showNodes()
  frameBoard()
})
resize.observe(desk)
$('#sky').innerHTML = Array.from(
  { length: 42 },
  (_, i) => `<i style="left:${(i * 23.38) % 100}%;top:${(i * 57.17) % 100}%;animation-delay:-${i * 0.53}s"></i>`,
).join('')
route()
requestAnimationFrame(loop)
setInterval(persist, 4000)
