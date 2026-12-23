export const site = {
  title: 'İzbırakan · Atölye Tezgahı',
  shortTitle: 'izbırakan',
  description:
    'İrfan ve Birkan İzbırakan — Kendin yap projeleri, 3D baskı dosyaları, elektronik deneyler, tamiratlar ve atölye defterleri.',
  url: 'https://izbirakan.com',
  author: {
    name: 'İrfan İZBIRAKAN',
    email: 'irfanizbirakan@hotmail.com',
    location: 'Amasya, TR',
  },
  socials: [
    { key: 'youtube', url: 'https://youtube.com/@irfanizbirakan', label: 'YouTube', handle: '@irfanizbirakan' },
    { key: 'instagram', url: 'https://www.instagram.com/irfanizbirakan', label: 'Instagram', handle: '@irfanizbirakan' },
    { key: 'tiktok', url: 'https://www.tiktok.com/@irfanizbirakan', label: 'TikTok', handle: '@irfanizbirakan' },
    { key: 'linkedin', url: 'https://www.linkedin.com/in/irfanizbirakan', label: 'LinkedIn', handle: 'in/irfanizbirakan' },
  ],
};

export const typingRoles = [
  'Faydalı İçerik Üreticisi',
  'Hikaye Anlatıcısı',
  'Deneyici-Yanılıcı',
  'Gıda Mühendisi',
  'Hobi Elektronikçi',
  'Tasarımcı',
  'Tamirci',
  'Sıhhi Tesisatçı',
  'Tornacı',
  'Marangoz',
  'İnşaat İşçisi',
  'Hurdacı',
];

export const birkanProfile = {
  name: 'Birkan İZBIRAKAN',
  shortName: 'birkanizbirakan',
  avatar: '/img/birkan-avatar.jpg',
  subtitle: 'Kişisel Arşiv',
  bio: 'Günlük hayattaki sinir bozucu sorunlara alternatif çözümler, eski tüplü televizyondan akvaryum projeleri, tamiratlar ve biraz da "Diplomasız Kimyager" notları.',
  roles: [
    'Kendin Yapçı',
    'Diplomasız Kimyager',
    'Akvaryum Tasarımcısı',
    'Tüplü TV Dönüştürücü',
    'Alternatif Çözümcü',
    'Tamirci',
    'Motosiklet Gezgini',
  ],
  socials: [
    { key: 'youtube', url: 'https://www.youtube.com/@Birkanizbirakan', label: 'YouTube', handle: '@Birkanizbirakan' },
    { key: 'instagram', url: 'https://www.instagram.com/birkanizbirakan/', label: 'Instagram', handle: '@birkanizbirakan' },
    { key: 'tiktok', url: 'https://www.tiktok.com/@birkanizbirakan', label: 'TikTok', handle: '@birkanizbirakan' },
  ],
};

export interface BirkanVideoItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  isShort: boolean;
  /** Açık 2100x1380 defter içi koordinatlar (merkez 1050, 690) */
  x: number;
  y: number;
  rotate: number;
  variant: 'index-card' | 'sticky-yellow' | 'sticky-mint' | 'blueprint-card';
  badge?: string;
}

export const birkanVideos: BirkanVideoItem[] = [
  {
    id: 'Y82gybIfoio',
    title: 'Akvaryuma Seramik Tema Yapıyorum',
    subtitle: 'Akvaryum tabanına seramik karo uygulaması ve sıfırdan tema tasarımı.',
    tag: 'akvaryum',
    isShort: false,
    x: 420,
    y: 265,
    rotate: -2.1,
    variant: 'index-card',
    badge: 'AKVARYUM',
  },
  {
    id: 'wmjS9H0xvPs',
    title: 'Ruhsatıma Kadar Islandım',
    subtitle: 'Pahalı ve sorunlu alüminyum motosiklet çantaları için su sızdırmazlık çözümü.',
    tag: 'motosiklet',
    isShort: false,
    x: 1510,
    y: 265,
    rotate: 2.0,
    variant: 'sticky-yellow',
    badge: 'TAMİRAT',
  },
  {
    id: 'DjjaoeQ-7D8',
    title: 'Bombeli Camı Nasıl Ayırırım?',
    subtitle: 'Tüplü televizyondan akvaryum — CRT kavisli ön camı sökme aşaması.',
    tag: 'tuplu-tv',
    isShort: true,
    x: 315,
    y: 705,
    rotate: 1.7,
    variant: 'blueprint-card',
    badge: 'BÖLÜM 1',
  },
  {
    id: 'QuV6Aui0wwY',
    title: 'Buzlu Camı Nasıl Parlatırım?',
    subtitle: 'Tüplü televizyondan akvaryum — kavisli camın berraklaştırılması.',
    tag: 'tuplu-tv',
    isShort: true,
    x: 440,
    y: 1125,
    rotate: -1.8,
    variant: 'blueprint-card',
    badge: 'BÖLÜM 2',
  },
  {
    id: 'KhuO5ss6xcA',
    title: 'Akvaryumdaki Karanlığı Nasıl Kırarız?',
    subtitle: 'Tüplü televizyondan akvaryum — aydınlatma ve derinlik çözümü.',
    tag: 'tuplu-tv',
    isShort: true,
    x: 880,
    y: 1150,
    rotate: 1.5,
    variant: 'blueprint-card',
    badge: 'BÖLÜM 3',
  },
  {
    id: 'Vi_tpbvu7jQ',
    title: 'Evde Gocuk Giydim — Eve Soğuk Giriyor',
    subtitle: 'Donan evde hava kaçağını bulup pratik yalıtım çözümü üretme deneyi.',
    tag: 'pratik-cozum',
    isShort: true,
    x: 1735,
    y: 675,
    rotate: -1.9,
    variant: 'sticky-mint',
    badge: 'SHORTS',
  },
];

export interface CanvasCardPlacement {
  /** Açık 2100x1380 defter içi koordinatlar (merkez 1050, 690) */
  x: number;
  y: number;
  rotate: number;
  variant: 'index-card' | 'sticky-yellow' | 'sticky-mint' | 'blueprint-card';
  doodle: 'spot' | 'pill' | 'book' | 'tree' | 'keyboard' | 'rail' | 'magnet' | 'sound' | 'spark';
  badge?: string;
}

export const projectPlacements: Record<string, CanvasCardPlacement> = {
  raylimasaspotu: {
    x: 1515,
    y: 265,
    rotate: 2.0,
    variant: 'sticky-yellow',
    doodle: 'spot',
    badge: 'YENİ!',
  },
  hapice: {
    x: 415,
    y: 265,
    rotate: -2.2,
    variant: 'blueprint-card',
    doodle: 'pill',
    badge: 'ESP32',
  },
  rulokitap: {
    x: 980,
    y: 195,
    rotate: 1.2,
    variant: 'index-card',
    doodle: 'book',
  },
  yilbasiagaci: {
    x: 1735,
    y: 685,
    rotate: -1.8,
    variant: 'sticky-mint',
    doodle: 'tree',
  },
  emojiliklavye: {
    x: 315,
    y: 695,
    rotate: 1.8,
    variant: 'sticky-yellow',
    doodle: 'keyboard',
  },
  kompresortavan: {
    x: 430,
    y: 1110,
    rotate: -1.5,
    variant: 'index-card',
    doodle: 'rail',
  },
  nikahmagnet: {
    x: 865,
    y: 1150,
    rotate: 1.9,
    variant: 'sticky-mint',
    doodle: 'magnet',
  },
  otomatikplaypause: {
    x: 1300,
    y: 1135,
    rotate: -2.0,
    variant: 'blueprint-card',
    doodle: 'sound',
  },
};

export function getPlacementForPost(id: string, index: number): CanvasCardPlacement {
  const key = id.toLowerCase();
  if (projectPlacements[key]) return projectPlacements[key];
  const angle = (index * 1.15) % (Math.PI * 2);
  const rx = 620 + (index % 2) * 100;
  const ry = 430 + (index % 3) * 70;
  const variants: CanvasCardPlacement['variant'][] = [
    'index-card',
    'sticky-yellow',
    'sticky-mint',
    'blueprint-card',
  ];
  return {
    x: Math.round(1050 + Math.cos(angle) * rx),
    y: Math.round(690 + Math.sin(angle) * ry),
    rotate: ((index % 5) - 2) * 1.2,
    variant: variants[index % variants.length],
    doodle: 'spark',
  };
}
