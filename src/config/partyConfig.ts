export type GuestGroupId = 'family' | 'friends' | 'squad';

export interface GuestGroupConfig {
  id: GuestGroupId;
  label: string;
  shortLabel: string;
  badge: string;
  greeting: string;
  message: string;
  highlight: string;
  accentClass: string;
}

export interface ScheduleDay {
  dateLabel: string;
  weekday: string;
  title: string;
  description: string;
  isPartyDay?: boolean;
  isBirthday?: boolean;
}

export interface RealmWorld {
  id: 'silver-palace' | 'tarkov' | 'genshin' | 'hsr' | 'it-code';
  title: string;
  subtitle: string;
  roleTag: string;
  description: string;
  partyActivity: string;
  accentHex: string;
  primaryImage: string;
  secondaryImage?: string;
  decorImage?: string;
  highlights: string[];
  /** Asset source provenance recorded during REA capture */
  provenance: string;
}

export interface TimelineStage {
  time: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  accent: 'silver' | 'gold' | 'astral' | 'amber';
}

export interface SampleWish {
  id: string;
  name: string;
  group: GuestGroupId;
  attendance: 'going' | 'dropby' | 'remote';
  activities: string[];
  message: string;
  likes: number;
  createdAt: string;
  isHostNote?: boolean;
}

export const PARTY_CONFIG = {
  hostName: 'Vinh',
  // Múi giờ Việt Nam (+07:00). Bạn có thể chỉnh giờ bắt đầu tiệc (mặc định 18:00 ngày 19/12/2026) tại đây.
  partyDateISO: '2026-12-19T18:00:00+07:00',
  partyEndISO: '2026-12-19T23:00:00+07:00',
  partyDateDisplay: 'Thứ Bảy, 19/12/2026',
  partyTimeDisplay: '18:00 — Khuya (Tụ họp cả buổi chiều tối)',
  venueTitle: 'Tại nhà Vinh',
  // Không tự bịa địa chỉ cụ thể: Vinh điền địa chỉ nhà mình hoặc link Google Maps vào dòng dưới trước khi gửi thiệp nhé.
  venueAddressNote:
    'Tổ chức ấm cúng tại nhà Vinh (nhắn Zalo/Messenger hoặc cập nhật địa chỉ chi tiết trong src/config/partyConfig.ts trước khi deploy).',
  dressCode: 'Thoải mái, ấm cúng — chỉ cần có mặt chung vui là trọn vẹn nhất!',
  reasonSummary:
    'Sinh nhật chính thức của Vinh rơi vào ngày 21–22/12, nhưng ngày 20/12 Vinh phải quay lại thành phố để kịp ngày 21/12 đi học. Vì vậy, cả nhà và anh em mình làm tiệc sớm trọn vẹn vào đúng Thứ Bảy, 19/12/2026 tại nhà!',
} as const;

/**
 * Local asset paths downloaded after REA verification from official sites:
 * - Silver Palace: https://silverpalace.elementagames.com/
 * - Genshin Impact: https://genshin.hoyoverse.com/en/home
 * - Honkai: Star Rail: https://hsr.hoyoverse.com/en-us/home
 * - Escape from Tarkov: https://www.escapefromtarkov.com/ & Steam Store App 3932890
 */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const ASSETS = {
  silverPalace: {
    bgDamaskEnhanced: asset('assets/silver-palace/bg-damask-enhanced.webp'),
    bgCollageEnhanced: asset('assets/silver-palace/bg-collage-enhanced.webp'),
    heroVideo: asset('assets/silver-palace/home_kv.mp4'),
    heroPoster: asset('assets/silver-palace/kv-fab.jpg'),
    charBg: asset('assets/silver-palace/char_bg.jpg'),
    homeMask: asset('assets/silver-palace/home_mask.png'),
    textClipBg: asset('assets/silver-palace/text_clip_bg.jpg'),
    charSelectFrame: asset('assets/silver-palace/char_select_bg.png'),
    tagBg: asset('assets/silver-palace/tag_bg.png'),
    btnBlue: asset('assets/silver-palace/btn_blue.png'),
    bgm: asset('assets/silver-palace/bgm.mp3'),
    bannerDec: asset('assets/silver-palace/banner_dec.jpg'),
  },
  genshin: {
    poster: asset('assets/genshin/poster.jpg'),
    newsBg: asset('assets/genshin/news_bg.jpg'),
    scenic: asset('assets/genshin/teyvat_scenic.jpg'),
  },
  hsr: {
    starBg: asset('assets/hsr/star_bg.jpg'),
    pcCover: asset('assets/hsr/pc_cover.png'),
    planet: asset('assets/hsr/planet.png'),
    star: asset('assets/hsr/star.png'),
  },
  tarkov: {
    pageBg: asset('assets/tarkov/page_bg.jpg'),
    raidShot: asset('assets/tarkov/raid_shot.jpg'),
    parallax: asset('assets/tarkov/bg_parallax.png'),
  },
} as const;

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    dateLabel: '19/12',
    weekday: 'Thứ Bảy',
    title: 'Tiệc Sinh Nhật Tại Nhà',
    description:
      'Ngày duy nhất tụ họp! Ăn tiệc ấm cúng cùng họ hàng, bạn bè và mở góc game / IT xuyên tối.',
    isPartyDay: true,
  },
  {
    dateLabel: '20/12',
    weekday: 'Chủ Nhật',
    title: 'Quay Lại Thành Phố',
    description: 'Thu xếp hành lý, chào gia đình để di chuyển trở lại thành phố chuẩn bị tuần mới.',
  },
  {
    dateLabel: '21/12',
    weekday: 'Thứ Hai',
    title: 'Đi Học Trở Lại',
    description: 'Bắt đầu lại lịch học trên trường từ sáng sớm — khó tụ họp đông đủ tại quê.',
  },
  {
    dateLabel: '21–22/12',
    weekday: 'Thứ 2 – Thứ 3',
    title: 'Sinh Nhật Chính Thức',
    description:
      'Ngày sinh nhật thật của Vinh! Tiệc đã tổ chức sớm hôm 19/12 để mọi người sum vầy thoải mái nhất.',
    isBirthday: true,
  },
];

export const GUEST_GROUPS: Record<GuestGroupId, GuestGroupConfig> = {
  family: {
    id: 'family',
    label: 'Họ hàng & Gia đình',
    shortLabel: 'Họ hàng',
    badge: 'Gia Đình Ấm Cúng',
    greeting: 'Vinh kính mời cô chú, anh chị và cả nhà!',
    message:
      'Đến 21–22/12 mới là sinh nhật Vinh, nhưng ngày 20 Vinh đã phải lên lại thành phố để kịp đi học ngày 21. Tối thứ Bảy này, mời cả nhà qua ăn cơm và thổi nến sớm cùng Vinh nhé!',
    highlight: 'Ưu tiên mâm cơm ấm cúng, trò chuyện gia đình & góc giải trí nhẹ nhàng (Family Time).',
    accentClass: 'text-palace-gold border-palace-gold/40 bg-palace-gold/10',
  },
  friends: {
    id: 'friends',
    label: 'Bạn bè thân thiết',
    shortLabel: 'Bạn bè',
    badge: 'Party & Chill',
    greeting: 'Ê tụi bay ơi, 19/12 qua nhà tao ăn sinh nhật sớm nè!',
    message:
      '20 tao phải chạy về thành phố rồi, 21 đi học lại nên làm sinh nhật sớm tối 19/12 luôn. Qua nhà tao ăn uống, chụp ảnh, nghe nhạc và chơi game tới bến nha!',
    highlight: 'Đầy đủ đồ ăn ngon, Genshin / Honkai: Star Rail chill co-op và nhạc nền Silver Palace.',
    accentClass: 'text-palace-astral border-palace-astral/40 bg-palace-astral/10',
  },
  squad: {
    id: 'squad',
    label: 'Anh em Game & IT',
    shortLabel: 'Anh em Squad',
    badge: 'Raid & Dev Corner',
    greeting: 'Triệu tập đồng đội Tarkov, HoYo & anh em code về Extract Point!',
    message:
      'Tối 19/12 qua nhà Vinh ăn sinh nhật sớm, xem góc máy rồi roll gacha lấy hên nha. Ngày 20 Vinh phải quay lại thành phố để 21 đi học rồi.',
    highlight: 'Tarkov Tactical Raid + Showcase góc học IT, code đồ & check-in màn hình Silver Palace.',
    accentClass: 'text-palace-amber border-palace-amber/40 bg-palace-amber/10',
  },
};

export const AVATAR_CIRCLES = [
  { id: 'family', initials: 'GĐ', name: 'Họ hàng & Gia đình', role: 'Sum họp ấm cúng', color: 'from-amber-400/80 to-yellow-700/80' },
  { id: 'friends', initials: 'BB', name: 'Bạn bè thân', role: 'Chung vui & tiệc tối', color: 'from-sky-400/80 to-indigo-700/80' },
  { id: 'tarkov', initials: 'EFT', name: 'Tarkov Squad', role: 'Raid & Extract', color: 'from-stone-400/80 to-amber-800/80' },
  { id: 'hoyo', initials: 'HYV', name: 'Genshin & HSR', role: 'Family Time & Gacha', color: 'from-cyan-300/80 to-blue-700/80' },
  { id: 'dev', initials: 'DEV', name: 'Anh em IT & Code', role: 'Tech & Reverse Eng.', color: 'from-emerald-400/80 to-teal-800/80' },
];

export const REALM_WORLDS: RealmWorld[] = [
  {
    id: 'silver-palace',
    title: 'Silver Palace — Chủ Đề Chính',
    subtitle: 'Bầu không khí tiệc đêm ánh bạc sang trọng',
    roleTag: 'MAIN THEME • SILVER PALACE',
    description:
      'Toàn bộ không gian thiệp mời được lấy cảm hứng và trích xuất tài nguyên trực tiếp từ Silver Palace — tông đêm xanh thẫm điểm sắc bạc ánh trăng và đồng cổ điển, tạo cảm giác vừa trang trọng khi mời họ hàng vừa đậm chất game.',
    partyActivity: 'Màn hình chào khách, nhạc nền chủ đề & không gian check-in ánh bạc.',
    accentHex: '#c8d6e8',
    primaryImage: ASSETS.silverPalace.bannerDec,
    secondaryImage: ASSETS.silverPalace.heroPoster,
    decorImage: ASSETS.silverPalace.charSelectFrame,
    highlights: ['Video nền home_kv.mp4', 'Nhạc nền Silver Palace', 'Khung hoa văn hoàng gia'],
    provenance: 'silverpalace.elementagames.com (captured via REA)',
  },
  {
    id: 'tarkov',
    title: 'Escape from Tarkov',
    subtitle: 'Chế độ chiến thuật • Bắn súng sinh tồn',
    roleTag: 'FPS TACTICAL • EXTRACT 19/12',
    description:
      'Không thể thiếu tựa game bắn súng chiến thuật cứng cựa! Trong buổi tiệc có góc giao lưu anh em thích súng đạn, chia sẻ gear, highlight raid và làm vài kèo co-op giải trí sau giờ ăn uống.',
    partyActivity: 'Raid giao lưu cùng anh em squad, thử cảm giác extract đúng giờ tại nhà Vinh.',
    accentHex: '#c69b57',
    primaryImage: ASSETS.tarkov.raidShot,
    secondaryImage: ASSETS.tarkov.pageBg,
    decorImage: ASSETS.tarkov.parallax,
    highlights: ['HUD Radar & Crosshair', 'Bản đồ Extract: Nhà Vinh', 'Kèo Squad buổi tối'],
    provenance: 'escapefromtarkov.com & Steam App 3932890 (captured via REA)',
  },
  {
    id: 'genshin',
    title: 'Genshin Impact',
    subtitle: 'Family Time • Thư giãn thế giới mở Teyvat',
    roleTag: 'FAMILY TIME • TEYVAT CO-OP',
    description:
      'Góc nhẹ nhàng, tươi sáng dành cho gia đình, em nhỏ và bạn bè cùng ngồi chung khám phá Teyvat, đánh boss tuần hoặc rủ nhau bấm gacha thử vận may sinh nhật của Vinh.',
    partyActivity: 'Co-op 4 người giải trí, test nhân phẩm roll banner sinh nhật.',
    accentHex: '#d8b674',
    primaryImage: ASSETS.genshin.poster,
    secondaryImage: ASSETS.genshin.scenic,
    decorImage: ASSETS.genshin.newsBg,
    highlights: ['Family Time ấm cúng', 'Co-op Boss & Domain', 'Roll gacha lấy hên'],
    provenance: 'genshin.hoyoverse.com (captured via REA)',
  },
  {
    id: 'hsr',
    title: 'Honkai: Star Rail',
    subtitle: 'Chuyến tàu Astral Express vượt ngân hà',
    roleTag: 'ASTRAL EXPRESS • PASSENGER',
    description:
      'Mỗi vị khách tới dự tiệc đều là một hành khách đặc biệt trên chuyến tàu Astral Express ngày 19/12 — cùng trò chuyện cốt truyện, build đội hình và soi relic giải trí nhẹ nhàng.',
    partyActivity: 'Soi build nhân vật, đi Simulated Universe & tặng vé tàu kỷ niệm.',
    accentHex: '#6ea8fe',
    primaryImage: ASSETS.hsr.pcCover,
    secondaryImage: ASSETS.hsr.starBg,
    decorImage: ASSETS.hsr.planet,
    highlights: ['Hành tinh & ánh sao xoay', 'Vé Astral Express 19.12', 'Chill turn-based cùng bạn bè'],
    provenance: 'hsr.hoyoverse.com (captured via REA)',
  },
  {
    id: 'it-code',
    title: 'Công Nghệ Thông Tin & Code',
    subtitle: 'Góc máy, lập trình & chia sẻ đam mê kỹ thuật',
    roleTag: 'DEV CORNER • TERMINAL LIVE',
    description:
      'Bên cạnh game và gia đình, sinh nhật cũng là dịp Vinh và anh em chung ngành IT ngồi lại chia sẻ chuyện học tập, đồ án, công cụ lập trình, reverse engineering và mấy món đồ công nghệ tự làm.',
    partyActivity: 'Bàn tròn IT/Code, vọc máy, xem project mới và chạy lệnh chúc mừng trực tiếp.',
    accentHex: '#34d399',
    primaryImage: ASSETS.silverPalace.charBg,
    secondaryImage: ASSETS.tarkov.pageBg,
    highlights: ['Interactive Terminal', 'Chia sẻ học IT & Code', 'Giao lưu đồ công nghệ'],
    provenance: 'Custom interactive dev corner + Silver Palace backdrop',
  },
];

export const PARTY_TIMELINE: TimelineStage[] = [
  {
    time: '16:30 – 18:00',
    title: 'Đón Khách & Check-in Ánh Bạc',
    subtitle: 'Họ hàng, bạn bè & anh em tề tựu tại nhà Vinh',
    description:
      'Đón cả nhà ghé chơi sớm, uống trà, chụp ảnh kỷ niệm và dạo qua góc máy tính / màn hình chủ đề Silver Palace.',
    tag: 'Check-in',
    accent: 'silver',
  },
  {
    time: '18:00 – 19:45',
    title: 'Tiệc Ấm Cúng & Thổi Nến Sinh Nhật',
    subtitle: 'Khoảnh khắc chính thức cùng gia đình và mọi người',
    description:
      'Ăn tiệc tối thân mật tại nhà, cắt bánh sinh nhật sớm (mừng tuổi mới trước ngày 21–22/12) và nâng ly chúc sức khỏe.',
    tag: 'Family Time',
    accent: 'gold',
  },
  {
    time: '20:00 – 21:30',
    title: 'Family Time • Genshin & Honkai: Star Rail',
    subtitle: 'Giải trí nhẹ nhàng, co-op & roll gacha lấy lộc',
    description:
      'Cả nhà và bạn bè ngồi quây quần xem/chơi co-op thế giới mở, thử nhân phẩm gacha và chia sẻ niềm vui cùng nhau.',
    tag: 'HoYo Lounge',
    accent: 'astral',
  },
  {
    time: '21:30 – Khuya',
    title: 'Tarkov Tactical Raid & Góc IT / Code',
    subtitle: 'Kèo riêng cho anh em squad chiến thuật và dân công nghệ',
    description:
      'Lên gear bắn Escape from Tarkov, chém gió chuyện học Công nghệ Thông tin, code đồ và chia tay trước khi Vinh chuẩn bị đồ ngày 20 về lại thành phố.',
    tag: 'Raid & Dev',
    accent: 'amber',
  },
];

export const ACTIVITY_OPTIONS = [
  { id: 'dinner', label: 'Ăn tiệc ấm cúng cùng gia đình' },
  { id: 'genshin-hsr', label: 'Chill Genshin Impact & Star Rail' },
  { id: 'tarkov', label: 'Lên gear Escape from Tarkov' },
  { id: 'it-code', label: 'Chém gió IT, công nghệ & code' },
] as const;

export const INITIAL_HOST_NOTE: SampleWish[] = [
  {
    id: 'host-welcome-note',
    name: 'Vinh (Chủ tiệc)',
    group: 'family',
    attendance: 'going',
    activities: ['dinner', 'genshin-hsr', 'tarkov', 'it-code'],
    message:
      'Cảm ơn cô chú, họ hàng, bạn bè và anh em đã dành thời gian ghé chung vui ngày 19/12 cùng Vinh trước khi Vinh về lại thành phố đi học vào ngày 20–21 nha!',
    likes: 19,
    createdAt: '2026-12-18T12:00:00+07:00',
    isHostNote: true,
  },
];
