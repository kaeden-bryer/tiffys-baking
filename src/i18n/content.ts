// All site copy lives here, one object per language.
// Business details (phone, prices, policies) come from Tiffy's order flyers.

export const PHONE_DISPLAY = '313-312-3418';
export const PHONE_E164 = '+13133123418';
export const INSTAGRAM_URL = 'https://www.instagram.com/tiffys.baking/';
export const INSTAGRAM_HANDLE = '@tiffys.baking';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597627196707';
export const FACEBOOK_HANDLE = "Tiffy's Baking";

export const PICKUP_ADDRESS = '28111 W 10 Mile Rd, Farmington Hills, MI 48336';
export const PICKUP_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`Chinese Bible Church, ${PICKUP_ADDRESS}`);

export type Lang = 'en' | 'zh';

/** A pickup/delivery/payment detail. `link` turns `linkText` into a link. */
type InfoBlock = { title: string; body: string; linkText?: string; link?: string };

const en = {
  htmlLang: 'en',
  meta: {
    title: "Tiffy's Baking | Handcrafted Cakes in Dearborn & Metro Detroit",
    description:
      'Custom fresh cream cakes and Basque cheesecakes, handmade to order with 100% dairy cream, organic eggs and less sugar. Dearborn & Metro Detroit.',
  },
  nav: {
    gallery: 'Gallery',
    about: 'About',
    menu: 'Menu',
    order: 'How to Order',
    switchLabel: '中文',
    toggleLabel: 'Navigation menu',
  },
  hero: {
    eyebrow: 'Handcrafted Cakes · Made with Love',
    title: 'Custom cakes for every celebration',
    lede: 'Light, fresh cream cakes and Basque cheesecakes, baked to order in Dearborn & Metro Detroit.',
    cta: 'Text to Order',
    secondary: 'See the menu',
    note: 'Book 5–7 days in advance',
    imageAlt: 'Fresh cream cake topped with strawberries and blueberries, ringed with sliced strawberries',
  },
  highlights: ['Handmade sponge', '100% dairy cream', 'Organic eggs', 'Less sweet'],
  gallery: {
    title: 'Gallery',
    lede: 'Every cake is made by hand to celebrate your special day.',
  },
  about: {
    // PLACEHOLDER: replace with Tiffy's own words.
    eyebrow: "About Tiffy's",
    title: 'Baked from scratch, made less sweet, finished by hand.',
    body: 'Delicious custom handmade Chinese-styled cakes based in Dearborn.',
    signature: '— Tiffy',
    imageAlt: 'Birthday cake with figs, strawberries and blackberries and a lit candle',
  },
  menu: {
    title: 'Menu & Prices',
    lede: 'All prices in USD. Custom designs are welcome: text us for a quote.',
    cakes: [
      {
        name: 'Fresh Cream Cake',
        detail: 'Two layers of filling',
        prices: [
          ['6"', '$50'],
          ['8"', '$68'],
          ['10"', '$90'],
        ],
      },
      {
        name: 'Basque Cheesecake',
        detail: 'Rich, creamy, caramelized top',
        prices: [
          ['6"', '$35'],
          ['8"', '$50'],
        ],
      },
    ],
    options: [
      { label: 'Sponge', items: ['Original', 'Black Tea', 'Green Tea', 'Chocolate'] },
      {
        label: 'Filling (pick 1–2)',
        items: ['Strawberry', 'Blueberry', 'Raspberry', 'Mango', 'Grape', 'Taro & Purple Sweet Potato'],
      },
      {
        label: 'Special fruits (+$10–$15)',
        items: ['Persimmon', 'Dragon Fruit', 'Longan', 'Lychee', 'Durian'],
      },
      { label: 'Cream color', items: ['Red', 'Pink', 'Blue', 'and more'] },
      { label: 'Sweetness', items: ['Light', 'Less sweet', 'Regular'] },
    ],
  },
  order: {
    title: 'How to Order',
    lede: 'Text us these 8 things at least 5–7 days ahead.',
    steps: [
      { title: 'Size', body: '6", 8" or 10" (Basque: 6" or 8" only)' },
      { title: 'Sponge', body: 'Original, black tea, green tea or chocolate' },
      { title: 'Filling', body: 'Choose 1–2 (special fruit +$10–$15)' },
      { title: 'Color & sweetness', body: 'Cream color; light, less sweet or regular' },
      { title: 'Pickup or delivery', body: 'Free Sunday pickup at church, or delivery (see below)' },
      { title: 'Date', body: 'Your target date, 5–7 days out' },
      { title: 'Occasion', body: "Birthday, baby's one-month, holiday, other" },
      { title: 'Special notes', body: 'Message on cake, topper, allergies' },
    ],
    cta: 'Text to Order',
    ctaNote: 'Opens your messaging app with the 8 questions filled in.',
    smsBody: [
      "Hi Tiffy's Baking! I'd like to order a cake.",
      '1. Size:',
      '2. Sponge:',
      '3. Filling:',
      '4. Color & sweetness:',
      '5. Pickup or delivery (address):',
      '6. Date:',
      '7. Occasion:',
      '8. Special notes:',
    ].join('\n'),
  },
  contact: {
    title: 'Pickup, Delivery & Payment',
    textOnly: 'Text only, please. For a phone call, text us your number and we will call you back.',
    blocks: <InfoBlock[]>[
      {
        title: 'Pickup',
        body: 'Free pickup on Sundays at 12:30 pm at Chinese Bible Church (中華聖經教會).',
        linkText: PICKUP_ADDRESS,
        link: PICKUP_MAP_URL,
      },
      {
        title: 'Delivery',
        body: 'Within 2 miles: free · 2–5 miles: $6 · 5–8 miles: $10',
      },
      {
        title: 'Payment',
        body: `Zelle to ${PHONE_DISPLAY}. Your order is confirmed and goes into production once payment is received.`,
      },
      {
        title: 'Changes',
        body: 'One date change allowed with at least 4 days’ notice. Within 4 days, orders cannot be changed or refunded.',
      },
    ],
  },
  footer: {
    tagline: 'Made with love by Kaeden Bryer❤️',
    area: 'Dearborn & Metro Detroit',
    textLabel: 'Text',
    rights: "Tiffy's Baking",
  },
};

export type Content = typeof en;

const zh: Content = {
  htmlLang: 'zh-Hant',
  meta: {
    title: "Tiffy's Baking | 手作客製蛋糕 · Dearborn / 底特律",
    description:
      '全手工現烤蛋糕胚、100% 純動物性鮮奶油、有機雞蛋、減糖清爽。鮮果奶油蛋糕與巴斯克起司蛋糕，Dearborn / 底特律地區接受預約。',
  },
  nav: {
    gallery: '作品',
    about: '關於',
    menu: '價目表',
    order: '預約方式',
    switchLabel: 'English',
    toggleLabel: '導覽選單',
  },
  hero: {
    eyebrow: '手作客製蛋糕 · 用心製作',
    title: '陪你慶祝每一個重要日子',
    lede: '清爽不膩的鮮果奶油蛋糕與巴斯克起司蛋糕，Dearborn / 底特律地區接受預約。',
    cta: '簡訊預約',
    secondary: '查看價目表',
    note: '請提前 5–7 天預約',
    imageAlt: '草莓藍莓鮮奶油蛋糕，側邊圍繞草莓切片',
  },
  highlights: ['全手工現烤蛋糕胚', '100% 純動物性鮮奶油', '有機雞蛋', '減糖清爽'],
  gallery: {
    title: '作品集',
    lede: '每一顆都是手工現做，陪你慶祝每一個重要日子。',
  },
  about: {
    // PLACEHOLDER: replace with Tiffy's own words.
    eyebrow: "關於 Tiffy's",
    title: '從零手作，減糖清爽，用心完成每一顆蛋糕。',
    body: '來自 Dearborn 的小小家庭烘焙，陪你慶祝每一個值得紀念的日子。',
    signature: '— Tiffy',
    imageAlt: '點著蠟燭的無花果莓果生日蛋糕',
  },
  menu: {
    title: '價目表',
    lede: '價格以美元計。歡迎客製造型，請簡訊詢價。',
    cakes: [
      {
        name: '鮮果奶油蛋糕',
        detail: '統一雙層夾餡',
        prices: [
          ['6 吋', '$50'],
          ['8 吋', '$68'],
          ['10 吋', '$90'],
        ],
      },
      {
        name: '巴斯克起司蛋糕',
        detail: '濃郁綿密，表面焦香',
        prices: [
          ['6 吋', '$35'],
          ['8 吋', '$50'],
        ],
      },
    ],
    options: [
      { label: '蛋糕胚', items: ['原味', '紅茶', '綠茶', '巧克力'] },
      { label: '夾餡（任選 1–2 種）', items: ['草莓', '藍莓', '覆盆子', '芒果', '葡萄', '手作紫薯芋泥'] },
      { label: '特殊高價水果（+$10–$15）', items: ['甜柿', '火龍果', '龍眼', '荔枝', '榴槤'] },
      { label: '顏色', items: ['紅色', '粉色', '藍色', '等'] },
      { label: '甜度', items: ['微糖', '減糖', '正常甜'] },
    ],
  },
  order: {
    title: '輕鬆預約 8 步驟',
    lede: '請至少提前 5–7 天，簡訊告訴我們以下 8 項：',
    steps: [
      { title: '尺寸', body: '6 吋 / 8 吋 / 10 吋（巴斯克僅 6 吋、8 吋）' },
      { title: '蛋糕胚口味', body: '原味、紅茶、綠茶、巧克力' },
      { title: '夾餡口味', body: '任選 1–2 種（特殊水果 +$10–$15）' },
      { title: '顏色與甜度', body: '顏色；微糖、減糖、正常甜' },
      { title: '取貨方式', body: '週日教會免費取貨，或外送（見下方）' },
      { title: '預計日期', body: '提前 5–7 天確認檔期' },
      { title: '慶祝場合', body: '生日、寶寶滿月、節慶、其他' },
      { title: '特別附註', body: '蛋糕上寫的字、插牌、過敏等' },
    ],
    cta: '簡訊預約',
    ctaNote: '點擊後會開啟簡訊，並預先填好 8 個問題。',
    smsBody: [
      "您好 Tiffy's Baking！我想預訂蛋糕。",
      '1. 尺寸：',
      '2. 蛋糕胚口味：',
      '3. 夾餡口味：',
      '4. 顏色與甜度：',
      '5. 取貨方式（外送請附地址）：',
      '6. 預計日期：',
      '7. 慶祝場合：',
      '8. 特別附註：',
    ].join('\n'),
  },
  contact: {
    title: '取貨、外送與付款',
    textOnly: '僅接受簡訊，不接聽來電。如需電話溝通，請先簡訊說明並留號碼，我們會主動回電。',
    blocks: [
      {
        title: '取貨',
        body: '週日 12:30 於中華聖經教會（Chinese Bible Church）免費取貨。',
        linkText: PICKUP_ADDRESS,
        link: PICKUP_MAP_URL,
      },
      { title: '外送', body: '2 英里內免費 · 2–5 英里 $6 · 5–8 英里 $10' },
      { title: '付款', body: `Zelle 轉帳至 ${PHONE_DISPLAY}，收到付款後正式排單製作。` },
      { title: '改期與退款', body: '提前 4 天可改期一次；4 天內恕不退款、不能改期。' },
    ],
  },
  footer: {
    tagline: 'Made with love by Kaeden Bryer❤️',
    area: 'Dearborn / Metro Detroit',
    textLabel: '簡訊',
    rights: "Tiffy's Baking",
  },
};

export const content: Record<Lang, Content> = { en, zh };

export function smsHref(body: string) {
  // `?&body=` is understood by both iOS and Android messaging apps.
  return `sms:${PHONE_E164}?&body=${encodeURIComponent(body)}`;
}
