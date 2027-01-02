// All site copy lives here, one object per language.
// Business details (phone, prices, policies) come from Tiffy's order flyers.

export const PHONE_DISPLAY = '313-312-3418';
export const PHONE_E164 = '+13133123418';
export const ORDER_EMAIL = 'tephychin@gmail.com';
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
    title: "Tiffy's Baking | Handcrafted Cakes in Dearborn & Nearby Areas",
    description:
      'Custom fresh cream cakes and Basque cheesecakes, handmade to order with 100% dairy cream, organic eggs and less sugar. Dearborn & Nearby Areas.',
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
    lede: 'Light, fresh cream cakes and Basque cheesecakes, baked to order in Dearborn & Nearby Areas.',
    cta: 'Email to Order',
    textCta: 'Text to Order',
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
    lede: 'All prices in USD. Custom designs are welcome: email or text us for a quote.',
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
      { label: 'Sponge', items: ['Original', 'Black Tea', 'Green Tea', 'Matcha', 'Chocolate'] },
      {
        label: 'Filling (pick 1–2)',
        items: ['Strawberry', 'Blueberry', 'Raspberry', 'Mango', 'Grape', 'Taro & Purple Sweet Potato'],
      },
      {
        label: 'Special fruits (+$10)',
        items: ['Persimmon', 'Dragon Fruit', 'Longan', 'Lychee'],
      },
      { label: 'Cream color', items: ['Red', 'Pink', 'Blue', 'and more'] },
      { label: 'Sweetness', items: ['Light', 'Less sweet', 'Regular'] },
    ],
  },
  order: {
    title: 'How to Order',
    lede: 'Email or text us these 8 things at least 5–7 days ahead.',
    steps: [
      { title: 'Size', body: '6", 8" or 10" (Basque: 6" or 8" only)' },
      { title: 'Sponge', body: 'Original, black tea, green tea, matcha or chocolate' },
      { title: 'Filling', body: 'Choose 1–2 (special fruit +$10)' },
      { title: 'Color & sweetness', body: 'Cream color; light, less sweet or regular' },
      { title: 'Delivery', body: 'Delivery (see below)' },
      { title: 'Date', body: 'Your target date, 5–7 days out' },
      { title: 'Occasion', body: "Birthday, baby's one-month, holiday, other" },
      { title: 'Special notes', body: 'Message on cake, topper, allergies' },
    ],
    cta: 'Email to Order',
    textCta: 'Text to Order',
    ctaNote: 'Either button opens with the 8 questions filled in — choose email or text, whichever is easier.',
    emailBody: [
      "Hi Tiffy's Baking! I'd like to order a cake.",
      '1. Size:',
      '2. Sponge:',
      '3. Filling:',
      '4. Color & sweetness:',
      '5. Delivery address:',
      '6. Date:',
      '7. Occasion:',
      '8. Special notes (message on cake, topper, allergies):',
    ].join('\n'),
  },
  contact: {
    title: 'Delivery & Payment',
    textOnly: 'Order by email or text — whichever is easier. If you need a phone call, leave your number and we will call you back.',
    blocks: <InfoBlock[]>[
      {
        title: 'Delivery',
        body: 'Within 3 miles: free · 4–8 miles: $6 · 9–12 miles: $10 · Over 12 miles: please ask',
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
    area: 'Dearborn & Nearby Areas',
    textLabel: 'Email',
    smsLabel: 'Text',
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
    cta: 'Email 預約',
    textCta: '簡訊預約',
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
    lede: '價格以美元計。歡迎客製造型，請 Email 或簡訊詢價。',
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
      { label: '蛋糕胚', items: ['原味', '紅茶', '綠茶', '抹茶', '巧克力'] },
      { label: '夾餡（任選 1–2 種）', items: ['草莓', '藍莓', '覆盆子', '芒果', '葡萄', '手作紫薯芋泥'] },
      { label: '特殊高價水果（+$10）', items: ['甜柿', '火龍果', '龍眼', '荔枝'] },
      { label: '顏色', items: ['紅色', '粉色', '藍色', '等'] },
      { label: '甜度', items: ['微糖', '減糖', '正常甜'] },
    ],
  },
  order: {
    title: '輕鬆預約 8 步驟',
    lede: '請至少提前 5–7 天，以 Email 或簡訊告訴我們以下 8 項：',
    steps: [
      { title: '尺寸', body: '6 吋 / 8 吋 / 10 吋（巴斯克僅 6 吋、8 吋）' },
      { title: '蛋糕胚口味', body: '原味、紅茶、綠茶、抹茶、巧克力' },
      { title: '夾餡口味', body: '任選 1–2 種（特殊水果 +$10）' },
      { title: '顏色與甜度', body: '顏色；微糖、減糖、正常甜' },
      { title: '外送方式', body: '外送（見下方）' },
      { title: '預計日期', body: '提前 5–7 天確認檔期' },
      { title: '慶祝場合', body: '生日、寶寶滿月、節慶、其他' },
      { title: '特別附註', body: '蛋糕上寫的字、插牌、過敏等' },
    ],
    cta: 'Email 預約',
    textCta: '簡訊預約',
    ctaNote: '兩個按鈕都會預先填好 8 個問題，Email 或簡訊選方便的就好。',
    emailBody: [
      "您好 Tiffy's Baking！我想預訂蛋糕。",
      '1. 尺寸：',
      '2. 蛋糕胚口味：',
      '3. 夾餡口味：',
      '4. 顏色與甜度：',
      '5. 外送地址：',
      '6. 預計日期：',
      '7. 慶祝場合：',
      '8. 特別附註（蛋糕上寫的字、插牌、過敏等）：',
    ].join('\n'),
  },
  contact: {
    title: '外送與付款',
    textOnly: 'Email 或簡訊預約都可以，選方便的就好。如需電話溝通，請留下號碼，我們會主動回電。',
    blocks: [
      { title: '外送', body: '3 英里內免費 · 4–8 英里 $6 · 9–12 英里 $10 · 12 英里以上再議' },
      { title: '付款', body: `Zelle 轉帳至 ${PHONE_DISPLAY}，收到付款後正式排單製作。` },
      { title: '改期與退款', body: '提前 4 天可改期一次；4 天內恕不退款、不能改期。' },
    ],
  },
  footer: {
    tagline: 'Made with love by Kaeden Bryer❤️',
    area: 'Dearborn & Nearby Areas',
    textLabel: 'Email',
    smsLabel: '簡訊',
    rights: "Tiffy's Baking",
  },
};

export const content: Record<Lang, Content> = { en, zh };

export function emailHref(body: string) {
  const subject = encodeURIComponent("Cake order — Tiffy's Baking");
  return `mailto:${ORDER_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
}

export function smsHref(body: string) {
  // `?&body=` is understood by both iOS and Android messaging apps.
  return `sms:${PHONE_E164}?&body=${encodeURIComponent(body)}`;
}
