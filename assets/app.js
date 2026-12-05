/* FarmCare — Round 1 static frontend prototype.
   All data is simulated. No backend, database or AI code. */
const S = { lang: 'bn', page: 'home', crop: 2, field: 0, photo: false, tab: 0, sms: true, sel: 0, name: '', area: '40', unit: 0, acrop: 4, loc: false, low: false, added: [] };
const BN = '০১২৩৪৫৬৭৮৯';
const num = (v) => S.lang === 'bn' ? String(v).replace(/\d/g, (d) => BN[d]) : String(v);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (p, s = 20, c = 'currentColor', w = 2, st = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" aria-hidden="true" style="flex:none;${st}">${p}</svg>`;
const P = {
  leaf: '<path d="M5 20c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 20l8-8"/>',
  cam: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  fog: '<path d="M3 8h18M5 12h14M3 16h18M7 20h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18z"/>',
  moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
  phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  chev: '<path d="M9 6l6 6-6 6"/>', back: '<path d="M15 6l-6 6 6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12l5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  speak: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',
  save: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  sprout: '<path d="M12 21V10"/><path d="M12 14c-4 0-6-3-6-6 4 0 6 2 6 6zM12 11c0-4 2-7 6-7 0 4-2 7-6 7z"/>',
  home: '<path d="M3 11l9-7 9 7v9H4z"/><path d="M10 20v-6h4v6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  target: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/>'
};
const wx = (k, s = 28) => svg(P[k], s, k === 'sun' ? '#B88300' : '#56685C', 1.8);
const CH = { warn: ['#FFE9A8', '#6B4A00', '#F6E7B0', '#D99A1E'], ok: ['#DDF2DF', '#1E5B2A', '#CFEBC9', '#2E7D3E'], info: ['#E1EBF7', '#234A78', '#D7E4F4', '#3B6EA8'] };
const chip = (tone, text) => `<span class="chip" style="background:${CH[tone][0]};color:${CH[tone][1]}">${text}</span>`;
const sel = (on, a = '#12321F', b = '#F2F4EA') => `background:${on ? a : b};color:${on ? '#fff' : '#12321F'}`;

const T = {
  bn: {
    nav: ['হোম', 'রোগ শনাক্ত', 'আবহাওয়া', 'আমার খামার'], place: 'গোপালগঞ্জ', profile: 'প্রোফাইল', call: 'কল করুন ১৬১২৩',
    proto: ['ডেস্কটপ', 'মোবাইল'],
    crops: ['ধান', 'গম', 'আলু', 'টমেটো', 'পাট', 'বেগুন', 'সরিষা', 'অন্যান্য'],
    fields: [
      { tone: 'warn', name: 'উত্তরের জমি', crop: 'আলু', area: '৬০ শতাংশ', status: 'নজর দিন', sown: '১০ নভেম্বর', age: '২৫ দিন', last: 'শেষ পরীক্ষা: ২ দিন আগে', pin: [84, 64],
        hist: [['warn', 'আলুর নাবি ধসা রোগ', '৩ ডিসেম্বর · চিকিৎসা চলছে', 'নিশ্চয়তা ৮২%'], ['ok', 'সুস্থ পাতা', '২৫ নভেম্বর', 'নিশ্চয়তা ৯০%']] },
      { tone: 'ok', name: 'পুকুরপাড়ের জমি', crop: 'টমেটো', area: '২৫ শতাংশ', status: 'সুস্থ', sown: '২৮ অক্টোবর', age: '৩৮ দিন', last: 'শেষ পরীক্ষা: ৫ দিন আগে', pin: [232, 62],
        hist: [['ok', 'সুস্থ পাতা', '৩০ নভেম্বর', 'নিশ্চয়তা ৯১%'], ['info', 'টমেটোর পাতা মোড়ানো ভাইরাস', '২২ নভেম্বর · বিশেষজ্ঞ দেখেছেন', 'নিশ্চয়তা ৬৪%']] },
      { tone: 'info', name: 'বাড়ির পাশের বীজতলা', crop: 'বোরো ধান', area: '১০ শতাংশ', status: 'ঠান্ডা থেকে রক্ষা', sown: '২৩ নভেম্বর', age: '১২ দিন', last: 'বীজ বোনা: ১২ দিন আগে', pin: [90, 160], hist: [] }
    ],
    home: {
      date: 'শনিবার, ৫ ডিসেম্বর', hello: 'শুভ সকাল!', helloSub: 'আজ ঘন কুয়াশা — আলুর জমির পাতা একবার দেখে নিন।',
      scanKicker: 'রোগ শনাক্ত', scanTitle: 'ফসলের ছবি তুলুন', scanSub: 'আক্রান্ত পাতার একটি ছবি দিন, করণীয় জেনে নিন।',
      wxTitle: 'আজকের আবহাওয়া', wxMore: '৫ দিনের পূর্বাভাস', temp: '২৬°', cond: 'ঘন কুয়াশা · রাতে ১৫°', hum: 'আর্দ্রতা ৯২%', rain: 'বৃষ্টি ৫%',
      wxAlert: 'কুয়াশায় আলু-টমেটোতে নাবি ধসার ঝুঁকি বেশি।', farmTitle: 'আমার খামার', seeAll: 'সব দেখুন', addField: 'নতুন জমি যোগ করুন',
      recentTitle: 'সাম্প্রতিক পরীক্ষা', open: 'ফলাফল খুলুন',
      scans: [['#8A5A2B', 'আলুর নাবি ধসা রোগ', 'উত্তরের জমি · ৩ ডিসেম্বর', 'নিশ্চয়তা ৮২%'], ['#3E7D45', 'সুস্থ পাতা', 'পুকুরপাড়ের জমি · ৩০ নভেম্বর', 'নিশ্চয়তা ৯১%'], ['#B08A1E', 'টমেটোর পাতা মোড়ানো ভাইরাস', 'পুকুরপাড়ের জমি · ২২ নভেম্বর', 'নিশ্চয়তা ৬৪% · বিশেষজ্ঞ দেখান']],
      note: 'নমুনা ডেটা · AI ফলাফল প্রাথমিক পরামর্শ, নিশ্চিত রোগনির্ণয় নয়'
    },
    scan: {
      title: 'ফসলের রোগ শনাক্ত করুন', sub: 'ফসল বাছুন, পাতার ছবি দিন — বাকিটা FarmCare দেখবে।', steps: ['ফসল', 'ছবি', 'ফলাফল'],
      cropQ: '১. কোন ফসল?', cropHint: 'সঠিক ফসল বাছলে ফলাফল আরও নির্ভুল হয়।', fieldQ: 'কোন জমির? (ঐচ্ছিক)', noField: 'জমি ছাড়া',
      photoQ: '২. আক্রান্ত পাতার ছবি', dropTitle: 'কাছ থেকে একটি পাতার ছবি তুলুন', camera: 'ক্যামেরা খুলুন', gallery: 'গ্যালারি থেকে নিন', fileHint: 'JPG বা PNG · সর্বোচ্চ ১০ MB',
      leafAlt: 'আপলোড করা পাতার ছবি', checkTitle: 'ছবি ঠিক আছে', checks: ['ছবি পরিষ্কার, ঝাপসা নয়', 'একটি পাতা কাছ থেকে', 'আলো যথেষ্ট'], change: 'ছবি বদলান',
      analyze: 'পরীক্ষা করুন', analyzeOff: 'আগে ছবি দিন', tipsTitle: 'ভালো ছবির নিয়ম',
      tips: [[1, 'একটি পাতা, কাছ থেকে'], [1, 'দিনের আলোয়, ছায়ায় নয়'], [0, 'দূর থেকে পুরো গাছ নয়'], [0, 'ঝাপসা বা অন্ধকার ছবি নয়']],
      note: 'AI-এর ফলাফল প্রাথমিক ধারণা। গুরুতর হলে কৃষি কর্মকর্তাকে দেখান।'
    },
    dx: {
      back: 'নতুন পরীক্ষা', listen: 'শুনুন', lowTitle: 'AI যথেষ্ট নিশ্চিত নয়', lowBody: 'চিকিৎসা শুরুর আগে কৃষি কর্মকর্তাকে ছবিটি দেখান, অথবা আরেকটি পরিষ্কার ছবি দিন।',
      leafAlt: 'দাগ চিহ্নিত আলু পাতার ছবি', caption: 'আলু · উত্তরের জমি · ৩ ডিসেম্বর, সকাল ৮:১০',
      kicker: 'সম্ভাব্য রোগ', disease: 'আলুর নাবি ধসা রোগ', sci: 'লেট ব্লাইট · Phytophthora infestans',
      explain: 'পাতার কিনারা থেকে কালচে-বাদামি, পানিভেজা দাগ ছড়াচ্ছে। সকালে পাতার নিচে সাদা আস্তরণ দেখা যেতে পারে।',
      confLabel: 'AI-এর নিশ্চয়তা', sevLabel: 'তীব্রতা', sev: 'মাঝারি', riskLabel: 'ছড়ানোর ঝুঁকি', risk: 'বেশি', riskWhy: 'আগামী ৩ দিন ঘন কুয়াশা',
      treatTitle: 'কী করবেন', tabs: ['এখনই করুন', 'প্রতিরোধ', 'জৈব উপায়', 'কীটনাশক'],
      steps: [
        ['আক্রান্ত গাছ তুলে জমির বাইরে মাটিতে পুঁতে ফেলুন', 'আপাতত জমিতে সেচ দেওয়া বন্ধ রাখুন', 'পাশে টমেটো থাকলে সেই গাছগুলোও দেখুন', 'পাশের জমির কৃষকদের জানিয়ে দিন'],
        ['রোগমুক্ত, ভালো বীজ আলু ব্যবহার করুন', 'সারির মাঝে ফাঁকা রাখুন যেন বাতাস চলে', 'কুয়াশার মৌসুমে সপ্তাহে ২ বার পাতা দেখুন', 'সুষম সার দিন, অতিরিক্ত ইউরিয়া নয়'],
        ['মাটি শুকনো রাখুন, বিকেলে সেচ নয়', 'আক্রান্ত পাতা ও গাছ নিয়মিত সরিয়ে ফেলুন', 'ফসল তোলার পর গাছের অবশিষ্টাংশ নষ্ট করুন', 'পরের মৌসুমে একই জমিতে আলু বা টমেটো নয়'],
        ['ম্যানকোজেব বা মেটালাক্সিল-যুক্ত ছত্রাকনাশক — কৃষি কর্মকর্তার পরামর্শে', 'প্যাকেটের লেবেলে লেখা মাত্রার বেশি কখনো নয়', 'মাস্ক, গ্লাভস ও লম্বা জামা পরে স্প্রে করুন', 'বৃষ্টি বা জোর বাতাসের আগে স্প্রে করবেন না']
      ],
      pestWarn: 'কীটনাশক শেষ উপায়। লেবেলের নির্দেশনা মানুন, শিশু ও পুকুর থেকে দূরে রাখুন, এবং লেবেলে লেখা অপেক্ষার সময় পার হওয়ার আগে ফসল তুলবেন না।',
      expertTitle: 'নিশ্চিত হতে চান?', expertSub: 'কৃষি কল সেন্টার বা উপজেলা কৃষি অফিসে ছবিটি দেখান।',
      save: 'আমার খামারে সংরক্ষণ', again: 'আবার ছবি তুলুন', demo: 'ডেমো: AI কম নিশ্চিত হলে', disclaimer: 'নমুনা ফলাফল · AI-এর প্রাথমিক ধারণা, নিশ্চিত রোগনির্ণয় নয়'
    },
    wx: {
      title: 'আবহাওয়া ও চাষের পরামর্শ', updated: 'শনিবার, ৫ ডিসেম্বর · আপডেট সকাল ৭:৩০', place: 'গোপালগঞ্জ সদর', change: 'বদলান',
      now: 'এখন', temp: '২৬°', cond: 'ঘন কুয়াশা', feels: 'রাতে নামবে ১৫°-এ',
      stats: [['আর্দ্রতা', '৯২%'], ['বাতাস', '৬ কিমি/ঘ'], ['বৃষ্টি', '৫%'], ['দৃশ্যমানতা', '২০০ মি']],
      todayTitle: 'আজ সারাদিন', todayTip: 'দুপুর ১২টার পর কুয়াশা কাটবে — মাঠের কাজ দুপুরে করুন।',
      hours: [['সকাল ৬', '১৫°', 'fog'], ['সকাল ৯', '১৯°', 'fog'], ['দুপুর ১২', '২৪°', 'sun'], ['বিকেল ৩', '২৬°', 'sun'], ['সন্ধ্যা ৬', '২১°', 'moon'], ['রাত ৯', '১৮°', 'moon']],
      weekTitle: 'আগামী ৭ দিন', sample: 'নমুনা ডেটা',
      days: [['আজ', 15, 26, '৫%', 'fog'], ['রবি', 14, 25, '৫%', 'fog'], ['সোম', 14, 26, '০%', 'sun'], ['মঙ্গল', 15, 27, '০%', 'sun'], ['বুধ', 16, 25, '১০%', 'cloud'], ['বৃহঃ', 15, 24, '১৫%', 'cloud'], ['শুক্র', 13, 24, '০%', 'fog']],
      adviceTitle: 'এই সপ্তাহের চাষের পরামর্শ',
      advice: [['warn', 'আলু ও টমেটো', 'ঝুঁকি বেশি', 'কুয়াশায় নাবি ধসা ছড়াতে পারে। প্রতিদিন সকালে পাতা দেখুন, সন্দেহ হলে ছবি তুলুন।'], ['info', 'বোরো বীজতলা', 'ঠান্ডা', 'রাতে ১৪°-এর কাছে — রাতে বীজতলা স্বচ্ছ পলিথিনে ঢাকুন, দিনে খুলে দিন।'], ['ok', 'স্প্রে করার দিন', 'সোম–মঙ্গল', 'রোদ ও কম বাতাস। স্প্রে লাগলে এই দুই দিন সকাল ১০টার পর করুন।'], ['ok', 'সেচ', 'স্বাভাবিক', 'এই সপ্তাহে বৃষ্টি প্রায় নেই। মাটির রস দেখে সেচ দিন, আলুতে কম।']],
      smsTitle: 'SMS-এ সতর্কতা পান', smsSub: 'ভারী বৃষ্টি, শৈত্যপ্রবাহ বা রোগের ঝুঁকি হলে'
    },
    farm: {
      title: 'আমার খামার', summary: (n, warn) => `${num(n)}টি জমি · ${num(warn)}টিতে নজর দরকার`, add: 'নতুন জমি',
      edit: 'সম্পাদনা', scan: 'এই জমির ছবি তুলুন', mapAlt: 'জমির আনুমানিক অবস্থান', place: 'গোপালগঞ্জ সদর · আনুমানিক অবস্থান',
      history: 'পরীক্ষার ইতিহাস', noHistory: 'এই জমিতে এখনো কোনো পরীক্ষা হয়নি।', keys: ['ফসল', 'পরিমাণ', 'রোপণ', 'বয়স'], note: 'নমুনা ডেটা'
    },
    add: {
      back: 'আমার খামার', title: 'নতুন জমি যোগ করুন', sub: 'শুধু নাম আর ফসল দিলেই চলবে, বাকিটা পরে দিতে পারবেন।',
      nameL: 'জমির নাম', nameP: 'যেমন: দক্ষিণের জমি', cropL: 'কী চাষ করছেন?', areaL: 'জমির পরিমাণ', unitL: 'একক', units: ['শতাংশ', 'বিঘা', 'একর'],
      dateL: 'রোপণ/বপনের তারিখ', locL: 'জমির অবস্থান', locBtn: 'আমার বর্তমান অবস্থান ব্যবহার করুন', locDone: 'অবস্থান নেওয়া হয়েছে — গোপালগঞ্জ সদর',
      upzL: 'অথবা উপজেলা বাছুন', upz: ['গোপালগঞ্জ সদর', 'কাশিয়ানী', 'কোটালীপাড়া', 'টুঙ্গিপাড়া', 'মুকসুদপুর'],
      save: 'জমি সংরক্ষণ করুন', cancel: 'বাতিল', preview: 'আমার খামারে যেমন দেখাবে', newTag: 'নতুন', noChecks: 'এখনো কোনো পরীক্ষা হয়নি', noName: 'নতুন জমি',
      why: 'অবস্থান দিলে এই জমির জন্য আলাদা আবহাওয়া সতর্কতা পাবেন।'
    },
    mob: { title: 'মোবাইল ভিউ', sub: 'ফোনে কৃষকরা হোম পেজ যেভাবে দেখবেন', date: 'শনিবার, ৫ ডিসেম্বর · গোপালগঞ্জ', scanSub: 'পাতার ছবি দিন, করণীয় জানুন', lastLabel: 'শেষ পরীক্ষা · ৩ ডিসেম্বর', last: 'আলুর নাবি ধসা রোগ · ৮২%', tabs: ['হোম', 'আবহাওয়া', 'খামার', 'সাহায্য'], tabScan: 'ছবি তুলুন', short: ['নজর দিন', 'সুস্থ', 'ঠান্ডা'] }
  },
  en: {
    nav: ['Home', 'Disease check', 'Weather', 'My Farm'], place: 'Gopalganj', profile: 'Profile', call: 'Call 16123',
    proto: ['Desktop', 'Mobile'],
    crops: ['Rice', 'Wheat', 'Potato', 'Tomato', 'Jute', 'Brinjal', 'Mustard', 'Other'],
    fields: [
      { tone: 'warn', name: 'North field', crop: 'Potato', area: '60 decimals', status: 'Needs a look', sown: '10 Nov', age: '25 days', last: 'Last checked 2 days ago', pin: [84, 64],
        hist: [['warn', 'Potato Late Blight', '3 Dec · treatment ongoing', '82% confidence'], ['ok', 'Healthy leaf', '25 Nov', '90% confidence']] },
      { tone: 'ok', name: 'Pond-side field', crop: 'Tomato', area: '25 decimals', status: 'Healthy', sown: '28 Oct', age: '38 days', last: 'Last checked 5 days ago', pin: [232, 62],
        hist: [['ok', 'Healthy leaf', '30 Nov', '91% confidence'], ['info', 'Tomato Leaf Curl Virus', '22 Nov · seen by an expert', '64% confidence']] },
      { tone: 'info', name: 'Home seedbed', crop: 'Boro rice', area: '10 decimals', status: 'Protect from cold', sown: '23 Nov', age: '12 days', last: 'Sown 12 days ago', pin: [90, 160], hist: [] }
    ],
    home: {
      date: 'Saturday, 5 December', hello: 'Good morning!', helloSub: 'Dense fog today — take a quick look at your potato leaves.',
      scanKicker: 'Disease check', scanTitle: 'Photograph your crop', scanSub: 'Add one photo of the sick leaf and learn what to do.',
      wxTitle: 'Today’s weather', wxMore: '5-day forecast', temp: '26°', cond: 'Dense fog · 15° tonight', hum: 'Humidity 92%', rain: 'Rain 5%',
      wxAlert: 'Fog raises late-blight risk for potato and tomato.', farmTitle: 'My Farm', seeAll: 'See all', addField: 'Add a new field',
      recentTitle: 'Recent checks', open: 'Open result',
      scans: [['#8A5A2B', 'Potato Late Blight', 'North field · 3 Dec', '82% confidence'], ['#3E7D45', 'Healthy leaf', 'Pond-side field · 30 Nov', '91% confidence'], ['#B08A1E', 'Tomato Leaf Curl Virus', 'Pond-side field · 22 Nov', '64% · ask an expert']],
      note: 'Sample data · AI results are preliminary advice, not a confirmed diagnosis'
    },
    scan: {
      title: 'Check your crop for disease', sub: 'Pick the crop, add a leaf photo — FarmCare does the rest.', steps: ['Crop', 'Photo', 'Result'],
      cropQ: '1. Which crop?', cropHint: 'Choosing the right crop makes the result more accurate.', fieldQ: 'Which field? (optional)', noField: 'No field',
      photoQ: '2. Photo of the sick leaf', dropTitle: 'Take a close photo of one leaf', camera: 'Open camera', gallery: 'Pick from gallery', fileHint: 'JPG or PNG · up to 10 MB',
      leafAlt: 'Uploaded leaf photo', checkTitle: 'Photo looks good', checks: ['Sharp, not blurry', 'One leaf, up close', 'Enough light'], change: 'Change photo',
      analyze: 'Check now', analyzeOff: 'Add a photo first', tipsTitle: 'Photo tips',
      tips: [[1, 'One leaf, up close'], [1, 'In daylight, not shade'], [0, 'Not the whole plant from far away'], [0, 'No blurry or dark photos']],
      note: 'AI results are a first opinion. For serious cases, show an agriculture officer.'
    },
    dx: {
      back: 'New check', listen: 'Listen', lowTitle: 'AI is not sure enough', lowBody: 'Show this photo to an agriculture officer before treating, or add a clearer photo.',
      leafAlt: 'Potato leaf with marked spots', caption: 'Potato · North field · 3 Dec, 8:10 am',
      kicker: 'Likely disease', disease: 'Potato Late Blight', sci: 'Fungus-like pathogen · Phytophthora infestans',
      explain: 'Dark, water-soaked patches are spreading from the leaf edges. In the morning you may see white growth under the leaf.',
      confLabel: 'AI confidence', sevLabel: 'Severity', sev: 'Moderate', riskLabel: 'Spread risk', risk: 'High', riskWhy: 'Dense fog for the next 3 days',
      treatTitle: 'What to do', tabs: ['Do now', 'Prevent', 'Organic', 'Pesticide'],
      steps: [
        ['Pull sick plants and bury them outside the field', 'Stop irrigating the field for now', 'If tomatoes grow nearby, check them too', 'Warn the farmers in neighbouring fields'],
        ['Plant healthy, disease-free seed potatoes', 'Leave space between rows so air can move', 'In foggy season, check leaves twice a week', 'Use balanced fertiliser, not extra urea'],
        ['Keep soil dry; avoid evening irrigation', 'Remove sick leaves and plants regularly', 'Destroy plant leftovers after harvest', 'Next season, don’t plant potato or tomato here'],
        ['Mancozeb or metalaxyl-based fungicide — only on an officer’s advice', 'Never use more than the label dose', 'Spray wearing a mask, gloves and long sleeves', 'Don’t spray before rain or in strong wind']
      ],
      pestWarn: 'Pesticide is the last resort. Follow the label, keep it away from children and ponds, and don’t harvest before the waiting period on the label.',
      expertTitle: 'Want to be sure?', expertSub: 'Show this photo to the Krishi Call Center or your Upazila agriculture office.',
      save: 'Save to My Farm', again: 'Take another photo', demo: 'Demo: when AI is unsure', disclaimer: 'Sample result · A preliminary AI suggestion, not a confirmed diagnosis'
    },
    wx: {
      title: 'Weather & farm advice', updated: 'Saturday, 5 December · updated 7:30 am', place: 'Gopalganj Sadar', change: 'Change',
      now: 'Now', temp: '26°', cond: 'Dense fog', feels: 'Dropping to 15° tonight',
      stats: [['Humidity', '92%'], ['Wind', '6 km/h'], ['Rain', '5%'], ['Visibility', '200 m']],
      todayTitle: 'Today', todayTip: 'Fog clears after 12 noon — plan field work for midday.',
      hours: [['6 am', '15°', 'fog'], ['9 am', '19°', 'fog'], ['12 pm', '24°', 'sun'], ['3 pm', '26°', 'sun'], ['6 pm', '21°', 'moon'], ['9 pm', '18°', 'moon']],
      weekTitle: 'Next 7 days', sample: 'Sample data',
      days: [['Today', 15, 26, '5%', 'fog'], ['Sun', 14, 25, '5%', 'fog'], ['Mon', 14, 26, '0%', 'sun'], ['Tue', 15, 27, '0%', 'sun'], ['Wed', 16, 25, '10%', 'cloud'], ['Thu', 15, 24, '15%', 'cloud'], ['Fri', 13, 24, '0%', 'fog']],
      adviceTitle: 'Farm advice this week',
      advice: [['warn', 'Potato & tomato', 'High risk', 'Fog can spread late blight. Check leaves every morning and take a photo if unsure.'], ['info', 'Boro seedbeds', 'Cold', 'Nights near 14° — cover seedbeds with clear polythene at night, open by day.'], ['ok', 'Spraying days', 'Mon–Tue', 'Sunny with low wind. If you must spray, do it after 10 am on these days.'], ['ok', 'Irrigation', 'Normal', 'Almost no rain this week. Water by soil moisture — less for potato.']],
      smsTitle: 'Get alerts by SMS', smsSub: 'For heavy rain, cold waves or disease risk'
    },
    farm: {
      title: 'My Farm', summary: (n, warn) => `${n} fields · ${warn} need${warn === 1 ? 's' : ''} a look`, add: 'New field',
      edit: 'Edit', scan: 'Photograph this field', mapAlt: 'Approximate field location', place: 'Gopalganj Sadar · approximate location',
      history: 'Check history', noHistory: 'No checks on this field yet.', keys: ['Crop', 'Area', 'Planted', 'Age'], note: 'Sample data'
    },
    add: {
      back: 'My Farm', title: 'Add a new field', sub: 'A name and a crop are enough — you can add the rest later.',
      nameL: 'Field name', nameP: 'e.g. South field', cropL: 'What are you growing?', areaL: 'Field size', unitL: 'Unit', units: ['decimal', 'bigha', 'acre'],
      dateL: 'Planting / sowing date', locL: 'Field location', locBtn: 'Use my current location', locDone: 'Location saved — Gopalganj Sadar',
      upzL: 'Or choose an upazila', upz: ['Gopalganj Sadar', 'Kashiani', 'Kotalipara', 'Tungipara', 'Muksudpur'],
      save: 'Save field', cancel: 'Cancel', preview: 'How it will look in My Farm', newTag: 'New', noChecks: 'No checks yet', noName: 'New field',
      why: 'Add a location to get weather alerts for this field.'
    },
    mob: { title: 'Mobile view', sub: 'How farmers will see the home page on a phone', date: 'Saturday, 5 December · Gopalganj', scanSub: 'Add a leaf photo, learn what to do', lastLabel: 'Last check · 3 Dec', last: 'Potato Late Blight · 82%', tabs: ['Home', 'Weather', 'Farm', 'Help'], tabScan: 'Take photo', short: ['Needs a look', 'Healthy', 'Cold'] }
  }
};

function allFields() {
  const t = T[S.lang];
  return t.fields.concat(S.added.map((f) => ({
    tone: 'info', name: f.name || t.add.noName, crop: t.crops[f.crop], area: num(f.area) + ' ' + t.add.units[f.unit], status: t.add.newTag,
    sown: '—', age: '—', last: t.add.noChecks, pin: [250, 150], hist: []
  })));
}

function langToggle(short) {
  return `<div role="group" aria-label="Language" style="display:flex;background:#fff;border-radius:999px;padding:4px">${[['bn', short ? 'বাং' : 'বাংলা'], ['en', 'EN']].map(([k, l]) =>
    `<button type="button" data-act="lang:${k}" aria-pressed="${S.lang === k}" class="pill" style="padding:6px 14px;min-height:40px;font-size:16px;${sel(S.lang === k, '#12321F', 'transparent')}">${l}</button>`).join('')}</div>`;
}

function header(active) {
  const t = T[S.lang], ids = ['home', 'scan', 'weather', 'farm'];
  return `<header style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
  <a href="#home" style="display:flex;align-items:center;gap:10px;font-size:24px;font-weight:700;text-decoration:none">
    <span class="circ" style="width:42px;height:42px;border-radius:14px;background:#12321F">${svg(P.leaf, 24, '#D4EE3C', 2.2)}</span>FarmCare</a>
  <nav aria-label="Main" class="hdr-nav" style="display:flex;flex-wrap:wrap;gap:4px;background:#fff;border-radius:999px;padding:4px">
    ${t.nav.map((l, i) => `<a href="#${ids[i]}" class="pill" ${i === active ? 'aria-current="page"' : ''} style="padding:8px 16px;min-height:40px;font-size:16px;${sel(i === active, '#12321F', 'transparent')}">${l}</a>`).join('')}
  </nav>
  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
    <span class="pill hdr-loc" style="background:#fff;padding:8px 16px;min-height:44px;font-size:16px;font-weight:500">${svg(P.pin, 18)}${t.place}</span>
    ${langToggle()}
    <button type="button" aria-label="${t.profile}" class="circ hdr-prof" style="width:44px;height:44px;border-radius:50%;border:0;background:#D4EE3C">${svg(P.user, 22, '#12321F')}</button>
  </div></header>`;
}

function backLink(href, label) {
  return `<a href="#${href}" style="align-self:flex-start;display:flex;align-items:center;gap:6px;text-decoration:none;font-weight:600;min-height:44px">${svg(P.back, 20, 'currentColor', 2.2)}${label}</a>`;
}

function leafPhoto(marked, alt) {
  return `<svg viewBox="0 0 400 320" role="img" aria-label="${alt}" style="width:100%;height:auto;border-radius:20px;display:block">
  <rect width="400" height="320" fill="#C9D6BE"/>
  <path d="M60 290 C50 160 170 50 340 34 C340 180 230 290 60 290Z" fill="#4E8A3E"/>
  <path d="M60 290 L320 56" stroke="#3B6E2F" stroke-width="5"/>
  <path d="M150 214 L108 190M196 172 L158 140M244 128 L214 92M186 184 L236 200" stroke="#3B6E2F" stroke-width="3"/>
  <circle cx="262" cy="112" r="32" fill="#B7A048" opacity="0.55"/><circle cx="262" cy="112" r="21" fill="#3E2A16"/>
  <circle cx="150" cy="230" r="34" fill="#B7A048" opacity="0.55"/><circle cx="150" cy="230" r="23" fill="#3E2A16"/>
  ${marked ? '<circle cx="262" cy="112" r="44" fill="none" stroke="#D4EE3C" stroke-width="4" stroke-dasharray="9 6"/><circle cx="150" cy="230" r="46" fill="none" stroke="#D4EE3C" stroke-width="4" stroke-dasharray="9 6"/>' : ''}
  </svg>`;
}

/* ---------------- HOME ---------------- */
function pageHome() {
  const t = T[S.lang], h = t.home, fields = allFields();
  return `<div class="wrap">${header(0)}
  <div style="padding:8px 4px">
    <div class="muted" style="font-size:16px">${h.date}</div>
    <h1 class="t1" style="font-size:clamp(34px,5vw,48px)">${h.hello}</h1>
    <p class="lead">${h.helloSub}</p>
  </div>
  <div class="row">
    <a href="#scan" style="flex:2 1 480px;background:#12321F;color:#fff;border-radius:28px;padding:32px;text-decoration:none;display:flex;flex-wrap:wrap;align-items:center;gap:28px;min-height:240px">
      <span class="circ" style="width:128px;height:128px;border-radius:50%;background:#D4EE3C">${svg(P.cam, 56, '#12321F', 1.8)}</span>
      <span style="flex:1 1 220px;display:flex;flex-direction:column;gap:6px">
        <span style="font-size:15px;color:#D4EE3C;font-weight:600">${h.scanKicker}</span>
        <span style="font-size:36px;font-weight:700;line-height:1.15">${h.scanTitle}</span>
        <span style="font-size:17px;color:#CFDDD2">${h.scanSub}</span>
      </span></a>
    <section class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-size:18px;font-weight:600">${h.wxTitle}</h2><a href="#weather" style="font-size:15px">${h.wxMore}</a></div>
      <div style="display:flex;align-items:center;gap:14px">${svg(P.fog, 52, '#56685C', 1.6)}<div><div style="font-size:48px;font-weight:700;line-height:1">${h.temp}</div><div style="color:#3A4E41">${h.cond}</div></div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:15px"><span style="background:#F2F4EA;border-radius:999px;padding:4px 12px">${h.hum}</span><span style="background:#F2F4EA;border-radius:999px;padding:4px 12px">${h.rain}</span></div>
      <div class="alertbox">${svg(P.alert, 20, 'currentColor', 2, 'margin-top:2px')}<span>${h.wxAlert}</span></div>
    </section>
  </div>
  <section class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 style="margin:0;font-size:24px;font-weight:700">${h.farmTitle}</h2><a href="#farm" style="font-size:15px">${h.seeAll}</a></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px">
      ${fields.map((f, i) => `<a href="#farm" data-act="sel:${i}" style="background:#F7F8F2;border-radius:22px;padding:18px;text-decoration:none;color:#12321F;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><span class="circ" style="width:48px;height:48px;border-radius:16px;background:${CH[f.tone][2]}">${svg(P.sprout, 26, '#12321F', 1.8)}</span>${chip(f.tone, f.status)}</div>
        <div><div style="font-size:20px;font-weight:600;line-height:1.25">${esc(f.name)}</div><div class="muted" style="font-size:15px">${f.crop} · ${f.area}</div></div>
        <div class="muted" style="font-size:14px;border-top:1px solid #E6E9DD;padding-top:8px">${f.last}</div></a>`).join('')}
      <a href="#add" style="border:2px dashed #B9C3AE;border-radius:22px;min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#3A4E41;font-size:17px;font-weight:600;text-decoration:none">${svg(P.plus, 32)}${h.addField}</a>
    </div>
  </section>
  <section class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h2 style="margin:0;font-size:24px;font-weight:700">${h.recentTitle}</h2><a href="#farm" style="font-size:15px">${h.seeAll}</a></div>
    <ul>${h.scans.map((r) => `<li style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:14px 0;border-top:1px solid #EEF0E6">
      <span class="circ" style="width:56px;height:56px;border-radius:16px;background:${r[0]}">${svg(P.leaf, 28, '#fff', 1.8)}</span>
      <div style="flex:1 1 220px"><div style="font-size:18px;font-weight:600">${r[1]}</div><div class="muted" style="font-size:15px">${r[2]}</div></div>
      <span style="font-size:14px;color:#3A4E41;background:#F2F4EA;border-radius:999px;padding:4px 12px">${r[3]}</span>
      <a href="#result" aria-label="${h.open}" class="circ" style="width:44px;height:44px;border-radius:50%;background:#12321F">${svg(P.chev, 18, '#D4EE3C', 2.4)}</a></li>`).join('')}</ul>
  </section>
  <p class="note">${h.note}</p></div>`;
}

/* ---------------- SCAN ---------------- */
function pageScan() {
  const t = T[S.lang], s = t.scan, stage = S.photo ? 1 : 0;
  const tints = ['#E8F0C8', '#F3E7C2', '#EADCC8', '#F6D6CC', '#DCEBD3', '#E3D9EE', '#F4EDB0', '#E6E9DD'];
  const fieldNames = allFields().map((f) => f.name).concat([s.noField]);
  return `<div class="wrap">${header(1)}
  <div style="padding:8px 4px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px">
    <div><h1 class="t1">${s.title}</h1><p class="lead">${s.sub}</p></div>
    <ol aria-label="Steps" style="display:flex;gap:8px;flex-wrap:wrap">${s.steps.map((l, i) => `<li style="display:flex;align-items:center;gap:8px;background:${i <= stage ? '#fff' : 'transparent'};color:${i <= stage ? '#12321F' : '#56685C'};border-radius:999px;padding:6px 14px 6px 6px;font-weight:600;font-size:15px">
      <span class="circ" style="width:28px;height:28px;border-radius:50%;background:${i < stage ? '#1E5B2A' : (i === stage ? '#D4EE3C' : '#DCE1D3')};color:${i < stage ? '#fff' : '#12321F'}">${num(i + 1)}</span>${l}</li>`).join('')}</ol>
  </div>
  <div class="row" style="align-items:flex-start">
    <div style="flex:2 1 560px;display:flex;flex-direction:column;gap:20px">
      <section class="card">
        <h2 class="h2" style="margin-bottom:4px">${s.cropQ}</h2><p class="muted" style="margin:0 0 16px;font-size:16px">${s.cropHint}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px">
        ${t.crops.map((c, i) => `<button type="button" data-act="crop:${i}" aria-pressed="${i === S.crop}" style="border:2px solid ${i === S.crop ? '#12321F' : '#E6E9DD'};background:${i === S.crop ? '#F4FAD6' : '#fff'};color:#12321F;border-radius:20px;padding:14px 8px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:18px;font-weight:600">
          <span class="circ" style="width:40px;height:40px;border-radius:14px;background:${tints[i]}">${svg(P.sprout, 22, '#12321F', 1.8)}</span>${c}</button>`).join('')}
        </div>
        <div style="margin-top:18px;font-weight:600;font-size:16px">${s.fieldQ}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${fieldNames.map((f, i) => `<button type="button" data-act="field:${i}" aria-pressed="${i === S.field}" class="pill" style="padding:8px 16px;min-height:44px;font-size:16px;font-weight:500;${sel(i === S.field)}">${esc(f)}</button>`).join('')}</div>
      </section>
      <section class="card">
        <h2 class="h2" style="margin-bottom:16px">${s.photoQ}</h2>
        ${!S.photo ? `<div style="border:2px dashed #B9C3AE;border-radius:24px;background:#F7F8F2;padding:36px 20px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center">
          <span class="circ" style="width:96px;height:96px;border-radius:50%;background:#D4EE3C">${svg(P.cam, 44, '#12321F', 1.8)}</span>
          <div style="font-size:20px;font-weight:600">${s.dropTitle}</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
            <button type="button" data-act="photo:1" class="pill" style="background:#12321F;color:#fff;padding:12px 24px;min-height:52px;font-size:17px">${s.camera}</button>
            <button type="button" data-act="photo:1" class="pill" style="border:2px solid #12321F;background:#fff;color:#12321F;padding:10px 22px;min-height:52px;font-size:17px">${s.gallery}</button>
          </div><div class="muted" style="font-size:14px">${s.fileHint}</div></div>`
        : `<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center">
          <div style="width:220px;flex:none">${leafPhoto(false, s.leafAlt)}</div>
          <div style="flex:1 1 240px;display:flex;flex-direction:column;gap:8px">
            <div style="font-size:18px;font-weight:600">${s.checkTitle}</div>
            ${s.checks.map((q) => `<div style="display:flex;align-items:center;gap:8px;font-size:16px"><span class="circ" style="width:24px;height:24px;border-radius:50%;background:#DDF2DF">${svg(P.check, 14, '#1E5B2A', 3)}</span>${q}</div>`).join('')}
            <button type="button" data-act="photo:0" class="pill" style="align-self:flex-start;background:#F2F4EA;color:#12321F;padding:6px 16px;min-height:44px;font-size:15px;margin-top:4px">${s.change}</button>
          </div></div>`}
      </section>
      ${S.photo ? `<a href="#result" class="pill" style="background:#12321F;color:#fff;min-height:60px;font-size:20px;font-weight:700">${s.analyze}${svg(P.arrow, 20, '#D4EE3C', 2.4)}</a>`
        : `<button type="button" disabled class="pill" style="background:#DCE1D3;color:#56685C;min-height:60px;font-size:20px;font-weight:700;cursor:not-allowed">${s.analyzeOff}</button>`}
    </div>
    <aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px">
      <h2 style="margin:0;font-size:20px;font-weight:700">${s.tipsTitle}</h2>
      ${s.tips.map((x) => `<div style="display:flex;gap:12px;align-items:center;background:${x[0] ? '#EEF7EC' : '#FBEDEA'};border-radius:18px;padding:12px">
        <span class="circ" style="width:36px;height:36px;border-radius:50%;background:${x[0] ? '#1E5B2A' : '#A23B2A'}">${svg(x[0] ? P.check : P.x, 18, '#fff', 3)}</span><span style="font-size:16px">${x[1]}</span></div>`).join('')}
      <div style="background:#FFF1C2;color:#5E4400;border-radius:18px;padding:14px;font-size:15px">${s.note}</div>
    </aside>
  </div></div>`;
}

/* ---------------- RESULT ---------------- */
function pageResult() {
  const t = T[S.lang], d = t.dx, low = S.low, pct = low ? 54 : 82;
  return `<div class="wrap">${header(1)}${backLink('scan', d.back)}
  ${low ? `<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;background:#FFE1D6;color:#6E2614;border-radius:22px;padding:18px 22px">
    ${svg(P.alert, 28)}<div style="flex:1 1 300px"><div style="font-weight:700;font-size:18px">${d.lowTitle}</div><div style="font-size:16px">${d.lowBody}</div></div>
    <a href="tel:16123" class="pill" style="background:#6E2614;color:#fff;padding:10px 20px;min-height:48px;font-weight:700">${t.call}</a></div>` : ''}
  <div class="row">
    <figure class="card" style="margin:0;flex:1 1 340px;padding:16px;display:flex;flex-direction:column;gap:12px">
      ${leafPhoto(true, d.leafAlt)}
      <figcaption style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:0 6px 4px">
        <span class="muted" style="font-size:15px">${d.caption}</span>
        <button type="button" class="pill" style="background:#D4EE3C;color:#12321F;padding:8px 18px;min-height:48px;font-size:17px;font-weight:700">${svg(P.speak, 20)}${d.listen}</button>
      </figcaption></figure>
    <section class="card" style="flex:1.3 1 420px;padding:28px;display:flex;flex-direction:column;gap:16px">
      <span class="chip" style="align-self:flex-start;background:#12321F;color:#D4EE3C;font-size:14px;padding:3px 14px">${d.kicker}</span>
      <div><h1 style="margin:0;font-size:clamp(34px,4.6vw,46px);font-weight:700;line-height:1.12">${d.disease}</h1><div class="muted" style="font-size:15px">${d.sci}</div></div>
      <p style="margin:0;font-size:18px;color:#3A4E41">${d.explain}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">
        <div class="inner" style="padding:14px;display:flex;align-items:center;gap:12px">
          <svg width="56" height="56" viewBox="0 0 120 120" aria-hidden="true" style="flex:none"><circle cx="60" cy="60" r="50" fill="none" stroke="#E2E7D8" stroke-width="14"/><circle cx="60" cy="60" r="50" fill="none" stroke="${low ? '#D9822B' : '#2E7D3E'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Math.round(314 * pct / 100)} 314" transform="rotate(-90 60 60)"/></svg>
          <div><div style="font-size:24px;font-weight:700;line-height:1.1">${num(pct)}%</div><div class="muted" style="font-size:14px">${d.confLabel}</div></div></div>
        <div class="inner" style="padding:14px"><div class="muted" style="font-size:14px">${d.sevLabel}</div>
          <div style="display:flex;gap:4px;margin:6px 0"><span style="flex:1;height:8px;border-radius:4px;background:#E3A72F"></span><span style="flex:1;height:8px;border-radius:4px;background:#E3A72F"></span><span style="flex:1;height:8px;border-radius:4px;background:#E2E7D8"></span></div>
          <div style="font-size:20px;font-weight:700">${d.sev}</div></div>
        <div style="background:#FFF1C2;border-radius:20px;padding:14px;color:#5E4400"><div style="font-size:14px">${d.riskLabel}</div><div style="font-size:20px;font-weight:700">${d.risk}</div><div style="font-size:14px">${d.riskWhy}</div></div>
      </div></section>
  </div>
  <section class="card">
    <h2 style="margin:0 0 14px;font-size:26px;font-weight:700">${d.treatTitle}</h2>
    <div role="tablist" aria-label="${d.treatTitle}" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
      ${d.tabs.map((l, i) => `<button type="button" role="tab" aria-selected="${i === S.tab}" data-act="tab:${i}" class="pill" style="padding:10px 20px;min-height:48px;font-size:17px;${sel(i === S.tab)}">${l}</button>`).join('')}
    </div>
    ${S.tab === 3 ? `<div class="alertbox" style="font-size:16px;margin-bottom:16px;border-radius:18px">${svg(P.alert, 22, 'currentColor', 2, 'margin-top:2px')}<span>${d.pestWarn}</span></div>` : ''}
    <ol style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">
      ${d.steps[S.tab].map((x, i) => `<li class="inner" style="border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:10px">
        <span class="circ" style="width:40px;height:40px;border-radius:14px;background:#D4EE3C;font-weight:700;font-size:18px">${num(i + 1)}</span>
        <span style="font-size:18px;font-weight:500;line-height:1.45">${x}</span></li>`).join('')}
    </ol></section>
  <div class="row">
    <div style="flex:2 1 460px;background:#12321F;color:#fff;border-radius:28px;padding:26px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px">
      <div style="flex:1 1 260px"><div style="font-size:22px;font-weight:700">${d.expertTitle}</div><div style="color:#CFDDD2">${d.expertSub}</div></div>
      <a href="tel:16123" class="pill" style="background:#D4EE3C;color:#12321F;padding:12px 22px;min-height:52px;font-weight:700">${svg(P.phone, 20)}${t.call}</a>
    </div>
    <div style="flex:1 1 260px;display:flex;flex-direction:column;gap:10px">
      <a href="#farm" class="pill" style="background:#fff;color:#12321F;min-height:56px;font-size:17px;font-weight:700">${svg(P.save, 20)}${d.save}</a>
      <a href="#scan" class="pill" style="border:2px solid #12321F;color:#12321F;min-height:56px;font-size:17px;font-weight:700">${svg(P.cam, 20)}${d.again}</a>
    </div>
  </div>
  <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px">
    <p class="note">${d.disclaimer}</p>
    <button type="button" data-act="low" aria-pressed="${low}" class="pill" style="border:1px dashed #9AA88F;background:${low ? '#FFE1D6' : 'transparent'};color:#3A4E41;padding:4px 14px;min-height:40px;font-size:14px">${d.demo}</button>
  </div></div>`;
}

/* ---------------- WEATHER ---------------- */
function pageWeather() {
  const t = T[S.lang], w = t.wx, deg = (n) => num(n) + '°', min = 12, max = 28;
  return `<div class="wrap">${header(2)}
  <div style="padding:8px 4px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
    <div><h1 class="t1">${w.title}</h1><p class="muted" style="margin:4px 0 0;font-size:16px">${w.updated}</p></div>
    <button type="button" class="pill" style="background:#fff;color:#12321F;padding:8px 18px;min-height:48px;font-size:16px">${svg(P.pin, 18)}${w.place}<span class="muted" style="font-weight:500">· ${w.change}</span></button>
  </div>
  <div class="row">
    <section style="flex:1 1 340px;background:#12321F;color:#fff;border-radius:28px;padding:28px;display:flex;flex-direction:column;gap:18px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div><div style="color:#D4EE3C;font-weight:600">${w.now}</div><div style="font-size:88px;font-weight:700;line-height:1">${w.temp}</div>
        <div style="font-size:20px;font-weight:600">${w.cond}</div><div style="color:#CFDDD2;font-size:15px">${w.feels}</div></div>
        ${svg(P.fog, 88, '#D4EE3C', 1.4)}</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
        ${w.stats.map((x) => `<div style="background:#1C4430;border-radius:16px;padding:10px 14px"><div style="font-size:14px;color:#CFDDD2">${x[0]}</div><div style="font-size:20px;font-weight:700">${x[1]}</div></div>`).join('')}
      </div></section>
    <section class="card" style="flex:2 1 520px;display:flex;flex-direction:column;gap:14px">
      <h2 class="h2">${w.todayTitle}</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:8px">
        ${w.hours.map((h) => `<div class="inner" style="border-radius:18px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:6px"><span class="muted" style="font-size:14px">${h[0]}</span>${wx(h[2])}<span style="font-size:20px;font-weight:700">${h[1]}</span></div>`).join('')}
      </div>
      <div style="display:flex;gap:10px;align-items:center;background:#EEF7EC;color:#1E5B2A;border-radius:16px;padding:12px 14px;font-size:15px">${svg(P.sun, 20)}<span>${w.todayTip}</span></div>
    </section>
  </div>
  <div class="row" style="align-items:flex-start">
    <section class="card" style="flex:1 1 420px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h2 class="h2">${w.weekTitle}</h2><span class="muted" style="font-size:13px;background:#F2F4EA;border-radius:999px;padding:2px 10px">${w.sample}</span></div>
      <ul>${w.days.map((d) => `<li style="display:grid;grid-template-columns:64px 30px 48px 40px minmax(50px,1fr) 40px;align-items:center;gap:10px;padding:12px 0;border-top:1px solid #EEF0E6">
        <span style="font-weight:600">${d[0]}</span>${wx(d[4], 26)}<span style="font-size:14px;color:#2F5F86">${d[3]}</span>
        <span class="muted" style="text-align:right">${deg(d[1])}</span>
        <span style="height:8px;border-radius:4px;background:#EEF0E6;position:relative"><span style="position:absolute;top:0;bottom:0;border-radius:4px;background:#E3A72F;left:${Math.round((d[1] - min) / (max - min) * 100)}%;width:${Math.round((d[2] - d[1]) / (max - min) * 100)}%"></span></span>
        <span style="font-weight:700">${deg(d[2])}</span></li>`).join('')}</ul>
    </section>
    <section style="flex:1 1 420px;display:flex;flex-direction:column;gap:14px">
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <h2 class="h2">${w.adviceTitle}</h2>
        ${w.advice.map((a) => `<div class="inner" style="padding:16px;display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:18px;font-weight:700">${a[1]}</span>${chip(a[0], a[2])}</div>
          <span style="font-size:16px;color:#3A4E41">${a[3]}</span></div>`).join('')}
      </div>
      <div class="card" style="padding:22px 26px;display:flex;align-items:center;justify-content:space-between;gap:16px">
        <div><div style="font-size:18px;font-weight:700">${w.smsTitle}</div><div class="muted" style="font-size:15px">${w.smsSub}</div></div>
        <button type="button" role="switch" aria-checked="${S.sms}" aria-label="${w.smsTitle}" data-act="sms" style="flex:none;width:64px;height:36px;border:0;border-radius:999px;background:${S.sms ? '#1E5B2A' : '#C7CDBE'};position:relative;padding:0">
          <span style="position:absolute;top:4px;left:${S.sms ? 32 : 4}px;width:28px;height:28px;border-radius:50%;background:#fff;transition:left .15s"></span></button>
      </div>
    </section>
  </div></div>`;
}

/* ---------------- FARM ---------------- */
function pageFarm() {
  const t = T[S.lang], fm = t.farm, fields = allFields();
  if (S.sel >= fields.length) S.sel = 0;
  const f = fields[S.sel];
  const facts = [f.crop, f.area, f.sown, f.age];
  return `<div class="wrap">${header(3)}
  <div style="padding:8px 4px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
    <div><h1 class="t1">${fm.title}</h1><p class="lead">${fm.summary(fields.length, fields.filter((x) => x.tone === 'warn').length)}</p></div>
    <a href="#add" class="pill" style="background:#12321F;color:#fff;padding:10px 22px;min-height:52px;font-weight:700">${svg(P.plus, 20, '#D4EE3C', 2.4)}${fm.add}</a>
  </div>
  <div class="row" style="align-items:flex-start">
    <ul aria-label="${fm.title}" style="flex:1 1 320px;display:flex;flex-direction:column;gap:12px">
      ${fields.map((x, i) => `<li><button type="button" data-act="sel:${i}" aria-pressed="${i === S.sel}" style="width:100%;text-align:left;border:2px solid ${i === S.sel ? '#12321F' : '#fff'};background:#fff;border-radius:24px;padding:18px;display:flex;gap:14px;align-items:center;color:#12321F">
        <span class="circ" style="width:52px;height:52px;border-radius:16px;background:${CH[x.tone][2]}">${svg(P.sprout, 26, '#12321F', 1.8)}</span>
        <span style="flex:1;display:flex;flex-direction:column"><span style="font-size:19px;font-weight:700;line-height:1.25">${esc(x.name)}</span><span class="muted" style="font-size:15px">${x.crop} · ${x.area}</span></span>
        ${chip(x.tone, x.status)}</button></li>`).join('')}
    </ul>
    <section class="card" style="flex:2 1 520px;display:flex;flex-direction:column;gap:18px">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px">
        <div>${chip(f.tone, f.status)}<h2 style="margin:6px 0 0;font-size:32px;font-weight:700;line-height:1.15">${esc(f.name)}</h2><div class="muted">${fm.place}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="pill" style="border:2px solid #12321F;background:#fff;color:#12321F;padding:8px 18px;min-height:48px;font-size:16px">${fm.edit}</button>
          <a href="#scan" class="pill" style="background:#D4EE3C;color:#12321F;padding:8px 18px;min-height:48px;font-size:16px;font-weight:700">${svg(P.cam, 18)}${fm.scan}</a>
        </div></div>
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <svg viewBox="0 0 320 180" role="img" aria-label="${fm.mapAlt}" style="flex:1 1 280px;max-width:360px;height:auto;border-radius:20px">
          <rect width="320" height="180" fill="#E6EDD9"/><path d="M0 120 C80 110 140 140 320 118" stroke="#A9C7E0" stroke-width="14" fill="none"/>
          <path d="M20 20 L140 14 L150 96 L28 104Z" fill="#CFE0B5" stroke="#9DB88A" stroke-width="2"/><path d="M164 18 L300 26 L292 92 L170 98Z" fill="#DCE8C4" stroke="#9DB88A" stroke-width="2"/>
          <path d="M40 136 L140 140 L136 172 L44 170Z" fill="#DCE8C4" stroke="#9DB88A" stroke-width="2"/><path d="M190 132 L300 128 L304 172 L196 174Z" fill="#E1EAD0" stroke="#9DB88A" stroke-width="2" stroke-dasharray="4 4"/>
          <g transform="translate(${f.pin[0]} ${f.pin[1]})"><path d="M0 0 C-10 -12 -14 -18 -14 -24 A14 14 0 0 1 14 -24 C14 -18 10 -12 0 0Z" fill="#12321F"/><circle cx="0" cy="-24" r="5" fill="#D4EE3C"/></g>
        </svg>
        <div style="flex:1 1 220px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-content:start">
          ${facts.map((v, i) => `<div class="inner" style="border-radius:18px;padding:12px 14px"><div class="muted" style="font-size:14px">${fm.keys[i]}</div><div style="font-size:18px;font-weight:700">${v}</div></div>`).join('')}
        </div></div>
      <div><h3 style="margin:0 0 6px;font-size:20px;font-weight:700">${fm.history}</h3>
        ${f.hist.length === 0 ? `<div class="inner muted" style="padding:22px;text-align:center">${fm.noHistory}</div>` : ''}
        <ul>${f.hist.map((h) => `<li style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:14px 0;border-top:1px solid #EEF0E6">
          <span style="flex:none;width:12px;height:12px;border-radius:50%;background:${CH[h[0]][3]}"></span>
          <div style="flex:1 1 220px"><div style="font-size:18px;font-weight:600">${h[1]}</div><div class="muted" style="font-size:15px">${h[2]}</div></div>
          <span style="font-size:14px;background:#F2F4EA;border-radius:999px;padding:4px 12px">${h[3]}</span>
          <a href="#result" aria-label="${t.home.open}" class="circ" style="width:44px;height:44px;border-radius:50%;background:#12321F">${svg(P.chev, 18, '#D4EE3C', 2.4)}</a></li>`).join('')}</ul>
      </div></section>
  </div>
  <p class="note">${fm.note}</p></div>`;
}

/* ---------------- ADD FIELD ---------------- */
function previewMeta() {
  const t = T[S.lang];
  return t.crops[S.acrop] + ' · ' + num(S.area || '0') + ' ' + t.add.units[S.unit];
}
function pageAdd() {
  const t = T[S.lang], a = t.add;
  return `<div class="wrap">${header(3)}${backLink('farm', a.back)}
  <div class="row" style="align-items:flex-start">
    <form id="addForm" class="card" style="flex:2 1 540px;padding:28px;display:flex;flex-direction:column;gap:22px">
      <div><h1 style="margin:0;font-size:clamp(30px,4.2vw,40px);font-weight:700;line-height:1.15">${a.title}</h1><p class="muted" style="margin:2px 0 0">${a.sub}</p></div>
      <div style="display:flex;flex-direction:column;gap:6px"><label for="fname" style="font-weight:600">${a.nameL}</label>
        <input id="fname" class="in" type="text" value="${esc(S.name)}" placeholder="${a.nameP}" autocomplete="off"></div>
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-weight:600">${a.cropL}</span>
        <div role="group" aria-label="${a.cropL}" style="display:flex;flex-wrap:wrap;gap:8px">
          ${t.crops.map((c, i) => `<button type="button" data-act="acrop:${i}" aria-pressed="${i === S.acrop}" class="pill" style="padding:8px 18px;min-height:48px;font-size:17px;${sel(i === S.acrop)}">${c}</button>`).join('')}
        </div></div>
      <div style="display:flex;flex-wrap:wrap;gap:16px">
        <div style="flex:1 1 240px;display:flex;flex-direction:column;gap:6px"><label for="farea" style="font-weight:600">${a.areaL}</label>
          <div style="display:flex;gap:8px"><input id="farea" class="in" type="number" min="0" value="${esc(S.area)}" style="width:110px">
            <div role="group" aria-label="${a.unitL}" style="display:flex;background:#F2F4EA;border-radius:16px;padding:4px">
              ${a.units.map((u, i) => `<button type="button" data-act="unit:${i}" aria-pressed="${i === S.unit}" style="border:0;border-radius:12px;padding:6px 12px;min-height:44px;font-size:16px;font-weight:600;background:${i === S.unit ? '#fff' : 'transparent'};color:#12321F">${u}</button>`).join('')}
            </div></div></div>
        <div style="flex:1 1 200px;display:flex;flex-direction:column;gap:6px"><label for="fdate" style="font-weight:600">${a.dateL}</label><input id="fdate" class="in" type="date" value="2026-11-10" style="font-size:17px"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px"><span style="font-weight:600">${a.locL}</span>
        <button type="button" data-act="loc" class="pill" style="border:2px dashed ${S.loc ? '#2E7D3E' : '#B9C3AE'};background:${S.loc ? '#EEF7EC' : '#F7F8F2'};color:#12321F;border-radius:18px;min-height:56px;font-size:17px">${svg(P.target, 20)}${S.loc ? a.locDone : a.locBtn}</button>
        <label for="fupz" class="muted" style="font-size:15px">${a.upzL}</label>
        <select id="fupz" class="in" style="font-size:17px">${a.upz.map((o) => `<option>${o}</option>`).join('')}</select></div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;border-top:1px solid #EEF0E6;padding-top:18px">
        <a href="#farm" data-act="savefield" class="pill" style="flex:1 1 200px;background:#12321F;color:#fff;min-height:56px;font-size:18px;font-weight:700">${a.save}</a>
        <a href="#farm" class="pill" style="flex:0 1 160px;background:#F2F4EA;color:#12321F;min-height:56px;font-size:17px">${a.cancel}</a>
      </div></form>
    <aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px">
      <div class="muted" style="font-weight:600;padding:0 6px">${a.preview}</div>
      <div class="card" style="border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="circ" style="width:52px;height:52px;border-radius:16px;background:#E8F0C8">${svg(P.sprout, 26, '#12321F', 1.8)}</span>${chip('info', a.newTag)}</div>
        <div id="pvName" style="font-size:22px;font-weight:700;line-height:1.2">${esc(S.name || a.noName)}</div>
        <div id="pvMeta" class="muted">${previewMeta()}</div>
        <div class="muted" style="font-size:14px;border-top:1px solid #EEF0E6;padding-top:8px">${a.noChecks}</div>
      </div>
      <div style="background:#EEF7EC;color:#1E5B2A;border-radius:20px;padding:16px;font-size:15px">${a.why}</div>
    </aside>
  </div></div>`;
}

/* ---------------- MOBILE ---------------- */
function pageMobile() {
  const t = T[S.lang], m = t.mob, h = t.home, fields = allFields();
  const tab = (href, icon, label, on) => `<a href="${href}" style="text-decoration:none;color:${on ? '#12321F' : '#56685C'};display:flex;flex-direction:column;align-items:center;gap:2px;min-width:60px;min-height:52px;font-size:13px;font-weight:${on ? 700 : 600}">${svg(icon, 24)}${label}</a>`;
  return `<div class="wrap" style="align-items:center">
  <div style="text-align:center"><h1 class="t1" style="font-size:32px">${m.title}</h1><p class="muted" style="margin:0">${m.sub}</p></div>
  <div style="width:390px;max-width:100%;height:844px;border-radius:44px;border:10px solid #12321F;background:#F2F4EA;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(18,50,31,.18);font-size:16px;line-height:1.45">
    <div style="flex:1;overflow-y:auto;padding:18px 16px 16px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:8px;font-size:20px;font-weight:700"><span class="circ" style="width:36px;height:36px;border-radius:12px;background:#12321F">${svg(P.leaf, 20, '#D4EE3C', 2.2)}</span>FarmCare</div>
        ${langToggle(true)}</div>
      <div><div class="muted" style="font-size:14px">${m.date}</div><h2 style="margin:0;font-size:30px;font-weight:700;line-height:1.15">${h.hello}</h2></div>
      <a href="#scan" style="background:#12321F;color:#fff;border-radius:26px;padding:20px;text-decoration:none;display:flex;align-items:center;gap:16px">
        <span class="circ" style="width:76px;height:76px;border-radius:50%;background:#D4EE3C">${svg(P.cam, 36, '#12321F', 1.8)}</span>
        <span style="display:flex;flex-direction:column"><span style="font-size:24px;font-weight:700;line-height:1.15">${h.scanTitle}</span><span style="font-size:15px;color:#CFDDD2">${m.scanSub}</span></span></a>
      <a href="#weather" class="card" style="border-radius:22px;padding:16px;text-decoration:none;color:#12321F;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:12px">${svg(P.fog, 40, '#56685C', 1.6)}<div style="flex:1"><div style="font-size:32px;font-weight:700;line-height:1">${h.temp}</div><div style="font-size:15px;color:#3A4E41">${h.cond}</div></div>${svg(P.chev, 18, '#56685C', 2.4)}</div>
        <div class="alertbox" style="font-size:14px;padding:10px 12px;border-radius:14px">${h.wxAlert}</div></a>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><h3 style="margin:0;font-size:20px;font-weight:700">${h.farmTitle}</h3><a href="#farm" style="font-size:14px;min-height:44px;display:flex;align-items:center">${h.seeAll}</a></div>
      <div style="display:flex;gap:10px;overflow-x:auto;margin:0 -16px;padding:0 16px 4px">
        ${fields.map((f, i) => `<a href="#farm" data-act="sel:${i}" style="flex:none;width:168px;background:#fff;border-radius:20px;padding:14px;text-decoration:none;color:#12321F;display:flex;flex-direction:column;gap:6px">
          <span style="align-self:flex-start">${chip(f.tone, m.short[i] || f.status)}</span><span style="font-size:17px;font-weight:700;line-height:1.2">${esc(f.name)}</span><span class="muted" style="font-size:14px">${f.crop} · ${f.area}</span></a>`).join('')}
      </div>
      <a href="#result" class="card" style="border-radius:20px;padding:14px;text-decoration:none;color:#12321F;display:flex;align-items:center;gap:12px">
        <span class="circ" style="width:46px;height:46px;border-radius:14px;background:#8A5A2B">${svg(P.leaf, 22, '#fff', 1.8)}</span>
        <span style="flex:1"><span class="muted" style="display:block;font-size:13px">${m.lastLabel}</span><span style="display:block;font-size:16px;font-weight:600">${m.last}</span></span>${svg(P.chev, 18, '#56685C', 2.4)}</a>
    </div>
    <nav aria-label="Main" style="flex:none;background:#fff;border-top:1px solid #E6E9DD;padding:8px 8px 14px;display:flex;justify-content:space-around;align-items:flex-end">
      ${tab('#mobile', P.home, m.tabs[0], true)}${tab('#weather', P.cloud, m.tabs[1], false)}
      <a href="#scan" aria-label="${m.tabScan}" class="circ" style="width:64px;height:64px;margin-top:-28px;border-radius:50%;background:#12321F;border:4px solid #F2F4EA">${svg(P.cam, 28, '#D4EE3C')}</a>
      ${tab('#farm', P.sprout, m.tabs[2], false)}${tab('tel:16123', P.phone, m.tabs[3], false)}
    </nav>
  </div></div>`;
}

const PAGES = { home: pageHome, scan: pageScan, result: pageResult, weather: pageWeather, farm: pageFarm, add: pageAdd, mobile: pageMobile };
const TITLES = { home: 0, scan: 1, result: 1, weather: 2, farm: 3, add: 3 };

function render() {
  const t = T[S.lang];
  if (!PAGES[S.page]) S.page = 'home';
  document.documentElement.lang = S.lang;
  document.getElementById('app').innerHTML = PAGES[S.page]();
  const ti = TITLES[S.page];
  document.title = 'FarmCare — ' + (ti == null ? t.mob.title : t.nav[ti]);
  const mob = S.page === 'mobile';
  document.getElementById('proto').innerHTML = `<a href="#home" ${!mob ? 'aria-current="true"' : ''}>${t.proto[0]}</a><a href="#mobile" ${mob ? 'aria-current="true"' : ''}>${t.proto[1]}</a>`;
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const [k, v] = el.dataset.act.split(':');
  const n = Number(v);
  switch (k) {
    case 'lang': S.lang = v; break;
    case 'crop': S.crop = n; break;
    case 'field': S.field = n; break;
    case 'photo': S.photo = v === '1'; break;
    case 'tab': S.tab = n; break;
    case 'sms': S.sms = !S.sms; break;
    case 'sel': S.sel = n; break;
    case 'unit': S.unit = n; break;
    case 'acrop': S.acrop = n; break;
    case 'loc': S.loc = true; break;
    case 'low': S.low = !S.low; break;
    case 'savefield':
      S.added.push({ name: S.name.trim(), crop: S.acrop, area: S.area || '0', unit: S.unit });
      S.sel = T[S.lang].fields.length + S.added.length - 1;
      S.name = ''; S.loc = false;
      break;
  }
  if (el.tagName !== 'A') render();
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'fname') {
    S.name = e.target.value;
    const pv = document.getElementById('pvName');
    if (pv) pv.textContent = S.name || T[S.lang].add.noName;
  } else if (e.target.id === 'farea') {
    S.area = e.target.value;
    const pv = document.getElementById('pvMeta');
    if (pv) pv.textContent = previewMeta();
  }
});
document.addEventListener('submit', (e) => e.preventDefault());

window.addEventListener('hashchange', () => {
  S.page = location.hash.slice(1) || 'home';
  render();
  window.scrollTo(0, 0);
});

S.page = location.hash.slice(1) || 'home';
render();
