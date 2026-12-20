export type ViewMode = 'menu' | 'contacto';

export type MenuFilter = 'all' | 'combos' | 'platillos' | 'familiar';

export interface RestaurantInfo {
  name: string;
  tagline: string;
  street: string;
  crossStreet: string;
  city: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  whatsappNumber: string;
  mapsHref: string;
}

export const RESTAURANT: RestaurantInfo = {
  name: "Jhon's Wok",
  tagline: 'China Express',
  street: 'CALLE OTANCAHUI #1353',
  crossStreet: 'CASI ESQUINA CON 200',
  city: 'CIUDAD OBREGÓN, MÉXICO',
  fullAddress: 'Calle Otancahui #1353 casi esquina con 200, Ciudad Obregón, México',
  phoneDisplay: '644 407 6970',
  phoneHref: 'tel:+526444076970',
  whatsappHref: 'https://wa.me/526444076970',
  whatsappNumber: '526444076970',
  mapsHref: 'https://maps.app.goo.gl/p4psvqosPb8574JC6',
};

export const BRAND_IMAGES = {
  beefBroccoliRice: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBWjXZ2XH1NaHobjEVbK_hni-n4RMN9Rpg0xRF5ctQKpZZYoBgDpQkLaxwlQjat1uIGUvZmzmMq9KYcmyq1m1TvDQlqw7BsfUqbW2zo1Y4K9utmUXs5NGweOtr42s8WdYGROx8vdC2GQz_l5qvVyK9HBx2i6l_nL1Td3c3sdT33lTclwz2frWFz2X1COfgBlEXe1B5NeF9Qk8AGysa9Hm21cU37YeNFI90B9x690j-Qc46haIdLGPE8XxgzoNRRCxqFsQ',
    alt: 'Plato de arroz frito con res con brócoli y pollo a la naranja',
  },
  orangeChicken: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBJi_RIrDKKfY93La6Q6IXBz0xQyiCjR9emO3pAJrXG_KOIEPq_byMgTvd727kCsSzc_mAAnUW95SmCXzxuYFJPm432tK3TIys4eosFtnZ3B7jwkmmB_ZPdCKhI-vCvrkdl64YIIETjnh5nmVp2bwyBoJH1caOTTU5q-EA9It2L5tDGtpxDStM_tsnH55P9n8RXHM2zzowacNNv7HBkHeHBC1a9obOU-4z_oYq1nvAdpPQ2EomKv6xBwVVIl0Hv',
    alt: 'Pollo a la naranja glaseado con rodajas de limón',
  },
  comboFamiliarLeft: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCDydXuyBaRlzgbpXiI_Q_Ofd3Lqd6oNRFtA9WUg8z14ohcmvHL2PfCFr9bFrsCpnw_2_e3s-ClsYv6rMEQCMogdB-TcAn9E1gDiDDaXZTu3b5y9VPUmLz_LvQlsBnxNB47wLH93ufDjHiUkOqioJifbewedX5FkqLw6k6duJ6XorG3s-jRF56vZeZStZ6PDiHVHB3I1ez4d3EozFCW54lDU4gfDgacaEPLAUhahT6NjfDFM-w_O8P19faX60i2OGnbaA',
    alt: 'Combo familiar con arroz frito, chop suey, rollito primavera y pollo a la naranja',
  },
  comboChowMeinRight: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDD48BRbJ93XcZYlTRlz6E21QFNDtuuknyuaX7I1-RQeh-oVkBfEOzajOQL5UT0vM2FDzU-nppop8jbXV7c7zqBXhvm6vK_dhKvqiJtPwS13tTx06UtClZDZtXpCRuZ5Yrc6sV25diWv5ofH2T_q_ACN4RYc9UAuinIb2dG0CUS2dxa10yZeqClG1LDSakjnXsYgh9_mNhUUotB_B0CmQlhIfd3-fUCMb5RHO54nqulecen5rZX3TtO9QyFTDulICC8oRiwMA',
    alt: 'Combo con chow mein, arroz frito, rollito primavera y pollo glaseado',
  },
  logo: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAsQrb5L_enm_8cHdLR75iwnU05ZvS3pK_Gl3QachMN9eblkA8pVzc42eyi0zksGW-RJIVmpqLD1tDVixSN9mh4O1RjFklX5tOuoPZM6vbwFl9XeMuK3R7fpygdO_I-lWFb0QpVXVbQ-wALXcdqQ6b79Yf3Z-cp2O_FRZBO7SlvcbO2dIUtrEoVzTy0FX_vpRRnkfJswAk1scrRT8pL8Xhuw36ZCC2dzrWkOKR7cpnCFtznztMtGFi8_Cve',
    alt: "Jhon's Wok - China Express",
  },
} as const;

export const BASES = ['ARROZ', 'CHOP SUEY', 'CHOW MEIN'] as const;

export const PLATILLOS = [
  'POLLO A LA NARANJA',
  'POLLO ENCHILADO',
  'RES C/BRÓCOLI',
  'COMBINACIÓN CHINA',
  'POLLO BORRACHO',
  'POLLO CON HONGO',
  'POLLO ALMENDRADO',
] as const;

export const POLLO_LITRO_OPTIONS = [
  'POLLO A LA NARANJA',
  'POLLO ENCHILADO',
  'POLLO BORRACHO',
  'POLLO CON HONGO',
  'POLLO ALMENDRADO',
] as const;

export interface MenuProduct {
  id: string;
  name: string;
  category: Exclude<MenuFilter, 'all'>;
  price: number;
  summary: string;
  requiredBases?: number;
  requiredPlatillos?: number;
  fixedItems?: string[];
  singleChoiceOptions?: { label: string; options: readonly string[] };
}

export const MENU_PRODUCTS: Record<string, MenuProduct> = {
  'wok-individual': {
    id: 'wok-individual',
    name: 'Wok Individual',
    category: 'combos',
    price: 120,
    summary: '1 BASE + 1 PLATILLO',
    requiredBases: 1,
    requiredPlatillos: 1,
  },
  'wok-individual-especial': {
    id: 'wok-individual-especial',
    name: 'Wok Individual Especial',
    category: 'combos',
    price: 160,
    summary: '1 BASE + 2 PLATILLOS',
    requiredBases: 1,
    requiredPlatillos: 2,
  },
  'wok-1': {
    id: 'wok-1',
    name: 'Wok 1',
    category: 'combos',
    price: 205,
    summary: 'Combo armado',
    fixedItems: ['ARROZ', 'CHOW MEIN', 'RES C/ BRÓCOLI', 'COMBINACIÓN CHINA'],
  },
  'wok-2': {
    id: 'wok-2',
    name: 'Wok 2',
    category: 'combos',
    price: 210,
    summary: 'Combo armado',
    fixedItems: ['ARROZ', 'CHOP SUEY', 'RES C/BRÓCOLI', 'POLLO A LA NARANJA'],
  },
  'wok-3': {
    id: 'wok-3',
    name: 'Wok 3',
    category: 'combos',
    price: 215,
    summary: 'Combo armado',
    fixedItems: ['ARROZ', 'CHOW MEIN', 'POLLO A LA NARANJA', 'POLLO BORRACHO'],
  },
  platillo: {
    id: 'platillo',
    name: 'Platillo',
    category: 'platillos',
    price: 115,
    summary: 'Orden individual de platillo',
    singleChoiceOptions: {
      label: 'Elige tu platillo',
      options: PLATILLOS,
    },
  },
  base: {
    id: 'base',
    name: 'Base',
    category: 'platillos',
    price: 75,
    summary: 'Orden individual de base',
    singleChoiceOptions: {
      label: 'Elige tu base',
      options: BASES,
    },
  },
  'wok-familiar': {
    id: 'wok-familiar',
    name: 'Wok Familiar',
    category: 'familiar',
    price: 390,
    summary: '2 BASES + 2 PLATILLOS + ROLLITO (DOS PLATOS)',
    requiredBases: 2,
    requiredPlatillos: 2,
  },
  'litro-pollo': {
    id: 'litro-pollo',
    name: 'Litro de Pollo',
    category: 'familiar',
    price: 240,
    summary: 'Presentación de 1 litro',
    singleChoiceOptions: {
      label: 'Elige la especialidad de pollo',
      options: POLLO_LITRO_OPTIONS,
    },
  },
  'litro-arroz': {
    id: 'litro-arroz',
    name: 'Litro de Arroz',
    category: 'familiar',
    price: 140,
    summary: 'Arroz frito (1 litro)',
    fixedItems: ['ARROZ'],
  },
  'litro-fideo': {
    id: 'litro-fideo',
    name: 'Litro Chow Mein / Chop Suey',
    category: 'familiar',
    price: 180,
    summary: 'Presentación de 1 litro',
    singleChoiceOptions: {
      label: 'Elige tu base de 1 litro',
      options: ['CHOW MEIN', 'CHOP SUEY'],
    },
  },
  'litro-especial': {
    id: 'litro-especial',
    name: 'Litro Res c/Brócoli - Combinación China',
    category: 'familiar',
    price: 180,
    summary: 'Presentación de 1 litro',
    singleChoiceOptions: {
      label: 'Elige tu especialidad',
      options: ['RES C/BRÓCOLI', 'COMBINACIÓN CHINA'],
    },
  },
};

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  details: string[];
  notes?: string;
}

export function formatMxn(amount: number): string {
  return `$${amount.toLocaleString('es-MX')}`;
}
