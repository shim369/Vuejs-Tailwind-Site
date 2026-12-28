import yoshizaki from '@/assets/images/shops/yoshizaki.jpg'
import jimanya from '@/assets/images/shops/jimanya.jpg'
import nogyojima from '@/assets/images/shops/nogyojima.jpg'
import ganaha from '@/assets/images/shops/ganaha.jpg'

/*
 * 4店のデータ。ここを書き換えるとページに反映されます。
 *
 * 仮のままの項目（お店の情報が届いたら差し替え）:
 *   - address / hours / holiday : null のあいだは「準備中」と表示
 *   - dishes[].photo            : null のあいだは手描き風の仮イラスト（art）を表示
 *                                 料理写真を src/assets/images/dishes/ に置いて import し、photo に入れる
 *   - dishes[].name             : 沖縄料理の一般的な例。各店の実際のメニューに差し替え
 *
 * 地図は Google マップの埋め込み（APIキー不要）。address が入ると住所で、
 * 入っていないあいだは mapQuery（店名＋那覇）で検索した地図を出します。
 */
export const shops = [
  {
    id: 'yoshizaki',
    name: '吉崎食堂',
    tag: '家庭料理',
    text: '沖縄家庭料理と元祖居酒屋メニューが楽しめます。',
    photo: yoshizaki,
    url: 'https://yura-net.com/',
    mapQuery: '吉崎食堂 那覇',
    address: null,
    hours: null,
    holiday: null,
    dishes: [
      { name: 'ゴーヤーチャンプルー', photo: null, art: 'champuru' },
      { name: '沖縄そば', photo: null, art: 'soba' },
      { name: 'ラフテー', photo: null, art: 'rafute' },
    ],
  },
  {
    id: 'jimanya',
    name: 'じまんや',
    tag: '泡盛',
    text: '自慢の料理と泡盛で最高の沖縄を堪能できます。',
    photo: jimanya,
    url: 'http://hpcc-j.com/',
    mapQuery: 'じまんや 那覇',
    address: null,
    hours: null,
    holiday: null,
    dishes: [
      { name: 'ラフテー', photo: null, art: 'rafute' },
      { name: '島らっきょう', photo: null, art: 'rakkyo' },
      { name: 'ゴーヤーチャンプルー', photo: null, art: 'champuru' },
    ],
  },
  {
    id: 'nogyojima',
    name: '乃魚島',
    tag: '魚介',
    text: '鮮度抜群の魚介をさまざまな料理で味わえます。',
    photo: nogyojima,
    url: 'https://hitosara.com/0006127570/',
    mapQuery: '乃魚島 那覇',
    address: null,
    hours: null,
    holiday: null,
    dishes: [
      { name: '刺身の盛り合わせ', photo: null, art: 'sashimi' },
      { name: 'グルクンの唐揚げ', photo: null, art: 'gurukun' },
      { name: '海ぶどう', photo: null, art: 'umibudo' },
    ],
  },
  {
    id: 'ganaha',
    name: '我那覇豚肉店',
    tag: '県産豚',
    text: '高品質な沖縄県産のお肉を仕入れています。',
    photo: ganaha,
    url: 'https://www.ganaha-butaniku.co.jp/',
    mapQuery: '我那覇豚肉店 那覇',
    address: null,
    hours: null,
    holiday: null,
    dishes: [
      { name: '県産豚の焼肉', photo: null, art: 'yakiniku' },
      { name: 'ソーキそば', photo: null, art: 'soki' },
      { name: 'ラフテー', photo: null, art: 'rafute' },
    ],
  },
]

// 暖簾に使う夜の写真（じまんや）
export const norenPhoto = jimanya
