import yoshizaki from '@/assets/images/shops/yoshizaki.jpg'
import jimanya from '@/assets/images/shops/jimanya.jpg'
import nogyojima from '@/assets/images/shops/nogyojima.jpg'
import ganaha from '@/assets/images/shops/ganaha.jpg'

/*
 * 4店のデータ。ここを書き換えるとページに反映されます。
 *
 * 店舗情報（住所・営業時間・定休日）: 2026年12月にネット上の公式サイト・グルメサイトで確認した内容。
 *   各店の sources に確かめた場所を残しています。変わることがあるので、ときどき見直してください。
 *
 * 料理写真: Wikimedia Commons の自由ライセンス（CC0 / CC BY / CC BY-SA）の写真を
 *   upload.wikimedia.org から読み込んでいます。お店の実際の料理の写真ではなく、料理のイメージです。
 *   credit はフッターの「写真クレジット」に表示されます（CC BY / BY-SA は表示が必須）。
 *   写真が読み込めないときは art の手描き風イラストに切り替わります。
 *
 * 地図は Google マップの埋め込み（APIキー不要）。address で検索した地図を出します。
 */
const wm = (path, file) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/500px-${file}`
const commons = (title) => `https://commons.wikimedia.org/wiki/File:${title}`

const LICENSES = {
  cc0: { name: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/deed.ja' },
  by20: { name: 'CC BY 2.0', url: 'https://creativecommons.org/licenses/by/2.0/deed.ja' },
  by25: { name: 'CC BY 2.5', url: 'https://creativecommons.org/licenses/by/2.5/deed.ja' },
  bysa20: { name: 'CC BY-SA 2.0', url: 'https://creativecommons.org/licenses/by-sa/2.0/deed.ja' },
  bysa30: { name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/deed.ja' },
  bysa40: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/deed.ja' },
}

const photo = (path, file, title, author, license) => ({
  photo: wm(path, file),
  credit: { author, license: LICENSES[license], source: commons(title) },
})

export const shops = [
  {
    id: 'yoshizaki',
    name: '吉崎食堂',
    tag: '家庭料理',
    text: '沖縄家庭料理と元祖居酒屋メニューが楽しめます。',
    photo: yoshizaki,
    url: 'https://yura-net.com/',
    mapQuery: '吉崎食堂 おもろまち店',
    address: '沖縄県那覇市おもろまち4-17-29（おもろまち店）',
    hours: '17:00〜24:00（L.O. 23:30）',
    holiday: '月曜（祝日の場合は火曜）',
    note: '久茂地本店は2025年に閉店。那覇ではおもろまち店で営業しています。',
    sources: ['公式サイト（yura-net.com）', 'ぐるなび'],
    dishes: [
      { name: 'ゴーヤーちゃんぷるー', art: 'champuru', ...photo('4/45', 'Goya_champuru_%289496285781%29.jpg', 'Goya_champuru_(9496285781).jpg', 'pelican', 'bysa20') },
      { name: 'ラフテー', art: 'rafute', ...photo('5/56', 'Rafti%2C_Okinawan_stewed_pork_belly_by_ayustety_in_Tokyo.jpg', 'Rafti,_Okinawan_stewed_pork_belly_by_ayustety_in_Tokyo.jpg', 'ayustety', 'bysa20') },
      { name: '沖縄そば', art: 'soba', ...photo('e/eb', 'Okinawa_soba_in_Yamabare_2.jpg', 'Okinawa_soba_in_Yamabare_2.jpg', 'Syced', 'cc0') },
    ],
  },
  {
    id: 'jimanya',
    name: 'じまんや',
    tag: '泡盛',
    text: '自慢の料理と泡盛で最高の沖縄を堪能できます。',
    photo: jimanya,
    url: 'http://hpcc-j.com/',
    mapQuery: 'じまんや 那覇店',
    address: '沖縄県那覇市牧志2-17-46',
    hours: '17:30〜翌1:00（L.O. 24:30）',
    holiday: '無休',
    note: null,
    sources: ['Retty（2026年7月更新）', '食べログ'],
    dishes: [
      { name: 'つけもずく', art: 'umibudo', ...photo('a/ac', 'Japanese_Mozuku.jpg', 'Japanese_Mozuku.jpg', 'DryPot', 'bysa30') },
      { name: 'ミミガー', art: 'rakkyo', ...photo('4/41', 'Mimiga_002.jpg', 'Mimiga_002.jpg', 'Ocdp', 'cc0') },
      { name: 'ゴーヤーチャンプルー', art: 'champuru', ...photo('4/46', 'Goya_Champuru_1.jpg', 'Goya_Champuru_1.jpg', 'Ippei Suzuki', 'by20') },
    ],
  },
  {
    id: 'nogyojima',
    name: '焼乃魚島',
    tag: '魚介',
    text: '鮮度抜群の魚介をさまざまな料理で味わえます。焼き魚とお鮨の専門店です。',
    photo: nogyojima,
    url: 'https://hitosara.com/0006127570/',
    mapQuery: '焼乃魚島 那覇 久茂地',
    address: '沖縄県那覇市久茂地2-16-3 KM久茂地ビル1F',
    hours: '昼 11:00〜14:00（土曜は昼なし）／夜 17:30〜24:00（L.O. 23:00）',
    holiday: 'なし',
    note: null,
    sources: ['ホットペッパーグルメ', 'ぐるなび'],
    dishes: [
      { name: 'お任せ 江戸前鮨握り', art: 'sashimi', ...photo('c/c0', 'Assorted_Nigiri_-1_%289865149266%29.jpg', 'Assorted_Nigiri_-1_(9865149266).jpg', 'City Foodsters', 'by20') },
      { name: 'おまかせ刺身', art: 'sashimi', ...photo('e/e4', 'Sashimi_Moriawase.JPG', 'Sashimi_Moriawase.JPG', 'Terence Ong', 'by25') },
      { name: 'のどぐろ焼き', art: 'gurukun', ...photo('5/58', 'Nodoguro_grilled_with_salt%2C_Kappo_Uosen%2C_Nagaoka_02.jpg', 'Nodoguro_grilled_with_salt,_Kappo_Uosen,_Nagaoka_02.jpg', 'Norio NAKAYAMA', 'bysa20') },
    ],
  },
  {
    id: 'ganaha',
    name: 'しゃぶしゃぶ我那覇',
    tag: '県産豚',
    text: '高品質な沖縄県産のお肉を仕入れています。旧店名は「我那覇豚肉店」です。',
    photo: ganaha,
    url: 'https://www.ganaha-butaniku.co.jp/',
    mapQuery: 'しゃぶしゃぶ我那覇 前島',
    address: '沖縄県那覇市前島1-1-1 石嶺ビル1F',
    hours: '昼 11:30〜15:00（L.O. 14:30）／夜 17:00〜23:00（L.O. 22:00）',
    holiday: '日曜',
    note: null,
    sources: ['公式サイト（ganaha-butaniku.co.jp）', '琉球新報（2021年）'],
    dishes: [
      { name: '三大ブランド豚のしゃぶしゃぶ', art: 'yakiniku', ...photo('e/e4', 'Shabu_shabu.jpg', 'Shabu_shabu.jpg', 'ProjectManhattan', 'bysa30') },
      { name: '海ぶどう', art: 'umibudo', ...photo('3/32', 'Ishigaki_umibudou.jpg', 'Ishigaki_umibudou.jpg', 'Paipateroma', 'bysa40') },
      { name: 'とんかつ（ランチ）', art: 'yakiniku', ...photo('2/24', 'The_restult_%28Rohsu-katsu%29_%288150568385%29.jpg', 'The_restult_(Rohsu-katsu)_(8150568385).jpg', 'Paul Keller', 'by20') },
    ],
  },
]

// 暖簾に使う夜の写真（じまんや）
export const norenPhoto = jimanya
