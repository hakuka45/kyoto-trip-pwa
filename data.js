// 演示数据：行程 / 导览卡 / 菜单示例。接真实数据或 AI 后替换这里即可。

window.TRIP = {
  title: '京都五日 · 全家伴游',
  range: '12/22 – 12/26',
  days: [
    {
      date: '12/22', weekday: '周二', theme: '抵达 · 先逛锦市场',
      color: '#e8703a',
      spots: [
        { time: '14:00', name: '錦市場', kana: 'にしきいちば', note: '京都的厨房，边走边吃。适合爸妈慢慢逛。', tags: ['室内', '小吃'] },
        { time: '17:30', name: '先斗町', kana: 'ぽんとちょう', note: '鸭川边的小巷晚餐，挑有图片菜单的店。', tags: ['晚餐'] },
      ],
    },
    {
      date: '12/23', weekday: '周三', theme: '清水寺 · 二年坂三年坂',
      color: '#c8452f',
      spots: [
        { time: '08:00', name: '清水寺', kana: 'きよみずでら', note: '赶早人最少。舞台俯瞰京都，台阶多，扶好爸妈。', tags: ['地标', '早到'] },
        { time: '10:30', name: '二年坂・三年坂', kana: 'にねんざか・さんねんざか', note: '石板路下坡，慢慢走，路边抹茶点心可歇脚。', tags: ['街景'] },
        { time: '15:00', name: '祇園 花見小路', kana: 'ぎおん はなみこうじ', note: '傍晚灯亮最好看。注意别拍艺伎。', tags: ['街景'] },
      ],
    },
    {
      date: '12/24', weekday: '周四', theme: '伏见稻荷 · 千本鸟居',
      color: '#d9532f',
      spots: [
        { time: '08:30', name: '伏見稲荷大社', kana: 'ふしみいなりたいしゃ', note: '千本鸟居只走前 30 分钟到奥社就折返，体力留给下午。', tags: ['地标', '爬山'] },
        { time: '13:00', name: '東福寺', kana: 'とうふくじ', note: '红叶季尾声，通天桥视野开阔。', tags: ['庭园'] },
      ],
    },
    {
      date: '12/25', weekday: '周五', theme: '岚山 · 小火车',
      color: '#3a7d5d',
      spots: [
        { time: '09:30', name: '嵯峨野トロッコ列車', kana: 'さがの トロッコれっしゃ', note: '提前买票。从トロッコ嵯峨坐到亀岡，回程改乘巴士。', tags: ['小火车', '购票'] },
        { time: '12:00', name: '竹林小径', kana: 'ちくりんのこみち', note: '下车后慢慢走，拍照别堵路。', tags: ['散步'] },
        { time: '14:00', name: '渡月橋', kana: 'とげつきょう', note: '桥边茶屋歇脚，看山景。', tags: ['休憩'] },
      ],
    },
    {
      date: '12/26', weekday: '周六', theme: '采购手信 · 返程',
      color: '#5a6b9c',
      spots: [
        { time: '10:00', name: '京都駅 手信街', kana: 'きょうとえき', note: '八ツ橋、抹茶点心一次买齐。注意保冷时间。', tags: ['购物'] },
        { time: '14:00', name: '出发去机场 / 车站', kana: '', note: '留足 2 小时余量，周六人多。', tags: ['返程'] },
      ],
    },
  ],
  cards: [
    { date: '12/22', day: 1, jp: '錦市場', cn: '锦市场', tip: '边走边吃：豆乳甜甜圈、玉子烧。海鲜串看着好，爸妈忌口，跳过。', bg: 'linear-gradient(150deg,#f6b352,#e8703a 55%,#a8432a)', emoji: '🍡' },
    { date: '12/23', day: 2, jp: '清水寺', cn: '清水寺 · 二年坂', tip: '8:00 前到人最少；下坡石板路滑，扶好爸妈，中途找茶屋歇脚。', bg: 'linear-gradient(150deg,#f08a5d,#c8452f 55%,#6d1f1a)', emoji: '🏯' },
    { date: '12/24', day: 3, jp: '伏見稲荷大社', cn: '伏见稻荷大社', tip: '千本鸟居只走前 30 分钟，到奥社就折返，别硬爬山顶。', bg: 'linear-gradient(150deg,#f6a04d,#d9532f 55%,#7a2a12)', emoji: '⛩️' },
    { date: '12/25', day: 4, jp: '嵯峨野トロッコ列車', cn: '岚山 · 小火车', tip: '小火车票提前买；坐到亀岡换巴士回岚山，竹林和渡月桥慢慢逛。', bg: 'linear-gradient(150deg,#9fd6a8,#3a7d5d 55%,#1f4a35)', emoji: '🚂' },
    { date: '12/26', day: 5, jp: '京都駅', cn: '采购手信 · 返程', tip: '八ツ橋、抹茶点心在手信街一次买齐；留 2 小时去机场。', bg: 'linear-gradient(150deg,#a9b8e8,#5a6b9c 55%,#2c3657)', emoji: '🎁' },
  ],
  menu: [
    { jp: 'エビ天ぷら定食', cn: '炸虾天妇罗套餐', price: 1880, allergens: ['海鲜'] },
    { jp: '湯豆腐', cn: '京都汤豆腐', price: 900, allergens: [] },
    { jp: 'かに味噌', cn: '蟹黄味噌', price: 1200, allergens: ['海鲜'] },
    { jp: '担々麺', cn: '担担面', price: 1100, allergens: ['花生'] },
    { jp: '京野菜のおばんざい', cn: '京野菜小菜拼盘', price: 1350, allergens: [] },
    { jp: '親子丼', cn: '鸡肉滑蛋饭', price: 1050, allergens: [] },
    { jp: '焼き魚定食', cn: '烤鱼定食', price: 1480, allergens: ['海鲜'] },
    { jp: '抹茶パフェ', cn: '抹茶芭菲', price: 1280, allergens: [] },
  ],
  forbidden: ['海鲜', '花生'],
};
