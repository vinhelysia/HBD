import heroPoster from '../../public/assets/silver-palace/kv-fab.jpg';
import charBg from '../../public/assets/silver-palace/char_bg.jpg';
import charSelectFrame from '../../public/assets/silver-palace/char_select_bg.png';
import bannerDec from '../../public/assets/silver-palace/banner_dec.jpg';
import poster from '../../public/assets/genshin/poster.jpg';
import newsBg from '../../public/assets/genshin/news_bg.jpg';
import scenic from '../../public/assets/genshin/teyvat_scenic.jpg';
import starBg from '../../public/assets/hsr/star_bg.jpg';
import pcCover from '../../public/assets/hsr/pc_cover.png';
import planet from '../../public/assets/hsr/planet.png';
import pageBg from '../../public/assets/tarkov/page_bg.jpg';
import raidShot from '../../public/assets/tarkov/raid_shot.jpg';
import parallax from '../../public/assets/tarkov/bg_parallax.png';

export type GuestGroupId = 'family' | 'friends' | 'squad';

interface InvitationCopy {
  hostName: string;
  greeting: string;
  message: (guest: string | null) => string;
}

export interface GuestGroupConfig extends InvitationCopy {
  id: GuestGroupId;
  label: string;
  guests: readonly string[];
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

export const PARTY_CONFIG = {
  hostName: 'Vinh',
  // Múi giờ Việt Nam (+07:00). Bạn có thể chỉnh giờ bắt đầu tiệc (mặc định 18:00 ngày 19/12/2026) tại đây.
  partyDateISO: '2026-12-19T18:00:00+07:00',
  partyEndISO: '2026-12-19T23:00:00+07:00',
  partyDateDisplay: 'Thứ Bảy, 19/12/2026',
  partyTimeDisplay: '18:00',
  venue: 'nhà Lộc An',
} as const;

/**
 * Local asset paths downloaded after REA verification from official sites:
 * - Silver Palace: https://silverpalace.elementagames.com/
 * - Genshin Impact: https://genshin.hoyoverse.com/en/home
 * - Honkai: Star Rail: https://hsr.hoyoverse.com/en-us/home
 * - Escape from Tarkov: https://www.escapefromtarkov.com/ & Steam Store App 3932890
 */
export const ASSETS = {
  silverPalace: {
    heroPoster,
    charBg,
    charSelectFrame,
    bannerDec,
  },
  genshin: {
    poster,
    newsBg,
    scenic,
  },
  hsr: {
    starBg,
    pcCover,
    planet,
  },
  tarkov: {
    pageBg,
    raidShot,
    parallax,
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

export const GENERAL_INVITATION: InvitationCopy = {
  hostName: PARTY_CONFIG.hostName,
  greeting: 'Gửi cả nhà và bạn bè của Vinh,',
  message: () =>
    'Tối thứ Bảy này, Vinh mời mọi người qua nhà ăn cơm và mừng sinh nhật sớm cùng Vinh nhé!',
};

// A host bookmark carries the guest list after #, which stays in the browser.
// The optional local preset is excluded from the GitHub Pages build.
const presets = new URLSearchParams(window.location.hash.slice(1) || import.meta.env.VITE_INVITE_PRESETS);

export const GUEST_GROUPS: Record<GuestGroupId, GuestGroupConfig> = {
  family: {
    id: 'family',
    label: 'Họ hàng',
    guests: presets.getAll('family'),
    hostName: 'Subi',
    greeting: 'Kính gửi cả nhà,',
    message: (guest) => {
      // Keep each name together when the invitation wraps on a phone.
      const names = guest?.split(' & ').map(name => name.replace(/ /g, '\u00a0')).join(' và ');
      return `Tối thứ Bảy này, con kính mời ${names ?? 'cả nhà'} qua nhà ăn cơm và mừng sinh nhật sớm cùng con ạ.`;
    },
  },
  friends: {
    id: 'friends',
    label: 'Bạn bè',
    guests: presets.getAll('friends'),
    hostName: PARTY_CONFIG.hostName,
    greeting: 'Gửi mấy đứa bạn của Vinh,',
    message: () => 'Tối thứ Bảy qua ăn sinh nhật với Vinh nha!',
  },
  squad: {
    id: 'squad',
    label: 'Anh em họ',
    guests: presets.getAll('squad'),
    hostName: 'Subi',
    greeting: 'Gửi anh em nhà mình,',
    message: () => 'Tối thứ Bảy qua ăn sinh nhật với Subi nha!',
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
    partyActivity: 'Hình ba ô cửa và hoa linh lan trên thiệp mời.',
    accentHex: '#c8d6e8',
    primaryImage: ASSETS.silverPalace.bannerDec,
    secondaryImage: ASSETS.silverPalace.heroPoster,
    decorImage: ASSETS.silverPalace.charSelectFrame,
    highlights: ['Hoa linh lan', 'Khung hoa văn hoàng gia'],
    provenance: 'silverpalace.elementagames.com (captured via REA)',
  },
  {
    id: 'tarkov',
    title: 'Escape from Tarkov',
    subtitle: 'Chế độ chiến thuật • Bắn súng sinh tồn',
    roleTag: 'FPS TACTICAL • EXTRACT 19/12',
    description:
      'Không thể thiếu tựa game bắn súng chiến thuật cứng cựa! Trong buổi tiệc có góc giao lưu anh em thích súng đạn, chia sẻ gear, highlight raid và làm vài kèo co-op giải trí sau giờ ăn uống.',
    partyActivity: `Raid giao lưu cùng anh em squad, thử cảm giác extract đúng giờ tại ${PARTY_CONFIG.venue}.`,
    accentHex: '#c69b57',
    primaryImage: ASSETS.tarkov.raidShot,
    secondaryImage: ASSETS.tarkov.pageBg,
    decorImage: ASSETS.tarkov.parallax,
    highlights: ['HUD Radar & Crosshair', `Bản đồ Extract: ${PARTY_CONFIG.venue}`, 'Kèo Squad buổi tối'],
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
    subtitle: `Họ hàng, bạn bè & anh em tề tựu tại ${PARTY_CONFIG.venue}`,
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
