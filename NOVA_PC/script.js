/* ============================================================
   NotebookShop — Complete Database (200 Unique Notebooks) & App Logic
   ============================================================ */

'use strict';

const USD_TO_UZS = 12850;

// Verified real laptop photographs (Wikimedia Commons & Unsplash)
const IMAGES = {
  macbookPro: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/MacBook_Pro_16_%28M1_Pro%2C_2021%29_-_Wikipedia.jpg/960px-MacBook_Pro_16_%28M1_Pro%2C_2021%29_-_Wikipedia.jpg',
  macbookSilver: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Apple_MacBook_Pro_15%22_%282017%29.jpg/960px-Apple_MacBook_Pro_15%22_%282017%29.jpg',
  macbookDesk: 'https://images.unsplash.com/photo-1611327874204-ca859d63d86e?auto=format&fit=crop&w=800&q=80',
  asusRog: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/ASUS_ROG_Strix_G15_%28G513QY-HQ012T%29-top_keyboard_WASD_PNr%C2%B00888.jpg/960px-ASUS_ROG_Strix_G15_%28G513QY-HQ012T%29-top_keyboard_WASD_PNr%C2%B00888.jpg',
  asusZenbook: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Asus_Zenbook_UX32V-8994.jpg/960px-Asus_Zenbook_UX32V-8994.jpg',
  acerAspire: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Acer_Aspire_A515-51.jpg/960px-Acer_Aspire_A515-51.jpg',
  hpVictus: 'https://upload.wikimedia.org/wikipedia/commons/6/67/HP_Victus_15_gaming_laptop_side_view.jpg',
  hpSpectre: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Hp_Spectre_x360_13t.jpg/960px-Hp_Spectre_x360_13t.jpg',
  hpSpectreAlt: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Hp_Spectre_x360.jpg/960px-Hp_Spectre_x360.jpg',
  thinkpad: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Lenovo_ThinkPad_T470.2.jpg/960px-Lenovo_ThinkPad_T470.2.jpg',
  yoga: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Lenovo_YOGA_3_Pro_%2814922206083%29.jpg/960px-Lenovo_YOGA_3_Pro_%2814922206083%29.jpg',
  dellXps15: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Dell_XPS_15_%282017%29.png/960px-Dell_XPS_15_%282017%29.png',
  dellXps13: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Dell_XPS_13_%282017%29.png/960px-Dell_XPS_13_%282017%29.png',
  msiThin: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/MSI_Thin_GF63_12UC-667_HOF2192-HDR_RAW-Export_1_cens.png/960px-MSI_Thin_GF63_12UC-667_HOF2192-HDR_RAW-Export_1_cens.png',
  msiGaming: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/MSI_Gaming_Laptop_on_wood_floor.jpg/960px-MSI_Gaming_Laptop_on_wood_floor.jpg',
  samsung360: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/20230729_%EC%82%BC%EC%84%B1_%EA%B0%A4%EB%9F%AD%EC%8B%9C_%EB%B6%81_%ED%94%84%EB%A1%9C_360.jpg/960px-20230729_%EC%82%BC%EC%84%B1_%EA%B0%A4%EB%9F%AD%EC%8B%9C_%EB%B6%81_%ED%94%84%EB%A1%9C_360.jpg',
  samsungBook: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Samsung_Galaxy_Book.jpg/960px-Samsung_Galaxy_Book.jpg',
  huaweiMate: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Huawei_MateBook_16s_%282023%29%2C_February_4%2C_2024_%281%29.jpg/960px-Huawei_MateBook_16s_%282023%29%2C_February_4%2C_2024_%281%29.jpg',
  surfaceLaptop: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Microsoft_Surface_Laptop_7.jpg/960px-Microsoft_Surface_Laptop_7.jpg',
  surfaceStudio: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Surface_Laptop_Studio_-_1.jpg/960px-Surface_Laptop_Studio_-_1.jpg',
  surfaceGo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/A_platinum_Microsoft_Surface_Laptop_Go.jpg/960px-A_platinum_Microsoft_Surface_Laptop_Go.jpg',
  razerBlade: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Razer_Blade_Pro_1_2018-02-13.jpg/960px-Razer_Blade_Pro_1_2018-02-13.jpg',
  toshiba: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Toshiba_Satellite_Pro_%28white_background%29.jpg/960px-Toshiba_Satellite_Pro_%28white_background%29.jpg',
  lgGramPro: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LG_gram_Pro_16_%282024%29_16Z90SPG_%282%29.jpg/960px-LG_gram_Pro_16_%282024%29_16Z90SPG_%282%29.jpg',
  lgGram: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/LG_GRAM_16Z90R.jpg/960px-LG_GRAM_16Z90R.jpg',
  fujitsu: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Fujitsu_Lifebook_A577-S.jpg/960px-Fujitsu_Lifebook_A577-S.jpg',
  honorArt: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Honor_MagicBook_Art_14_%28May_1%2C_2025%29.jpg/960px-Honor_MagicBook_Art_14_%28May_1%2C_2025%29.jpg',
  honorPro: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Honor_MagicBook_Pro_14_%28May_1%2C_2025%29.jpg/960px-Honor_MagicBook_Pro_14_%28May_1%2C_2025%29.jpg',
  honorHunter: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Honor_MagicBook_Pro_16_Hunter_%28May1%2C_2025%29.jpg/960px-Honor_MagicBook_Pro_16_Hunter_%28May1%2C_2025%29.jpg',
  alienware: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Alienware_M15x.JPG/960px-Alienware_M15x.JPG',
  gamingRgb: 'https://images.unsplash.com/photo-1523754346425-2f3e98dacb0d?auto=format&fit=crop&w=800&q=80'
};

// Fallback inline SVG generator if an image fails offline
function getFallbackSvg(brand, model) {
  const safeBrand = String(brand || 'NotebookShop').replace(/['"<>&]/g, '');
  const safeModel = String(model || 'Premium Laptop').replace(/['"<>&]/g, '').slice(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e1b4b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#g)"/>
    <rect x="140" y="65" width="360" height="215" rx="14" fill="#0b1120" stroke="#6366f1" stroke-width="4"/>
    <rect x="156" y="81" width="328" height="183" rx="6" fill="#1e293b"/>
    <path d="M95 288 L545 288 L575 316 L65 316 Z" fill="#334155"/>
    <text x="320" y="165" text-anchor="middle" fill="#38bdf8" font-family="Arial,sans-serif" font-size="22" font-weight="bold">${safeBrand}</text>
    <text x="320" y="198" text-anchor="middle" fill="#e2e8f0" font-family="Arial,sans-serif" font-size="14">${safeModel}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg).replace(/'/g, '%27');
}

const COUNTRY_FLAGS = {
  'AQSH': '🇺🇸',
  'Xitoy': '🇨🇳',
  'Yaponiya': '🇯🇵',
  'Janubiy Koreya': '🇰🇷',
  'Germaniya': '🇩🇪',
  'Tayvan': '🇹🇼',
  'Buyuk Britaniya': '🇬🇧',
  'Fransiya': '🇫🇷',
  'Kanada': '🇨🇦',
  'Hindiston': '🇮🇳',
  'Italiya': '🇮🇹',
  'Shvetsiya': '🇸🇪',
  'Singapur': '🇸🇬',
  'Malayziya': '🇲🇾',
  'Turkiya': '🇹🇷',
  'Shveytsariya': '🇨🇭',
  'Avstraliya': '🇦🇺',
  'Niderlandiya': '🇳🇱',
  'Finlandiya': '🇫🇮',
  'Polsha': '🇵🇱',
  'Chexiya': '🇨🇿',
  'Braziliya': '🇧🇷'
};

// 200 Unique, Curated Notebook Definitions across 20 Required Core Brands + National Brands & 22 Countries
// Schema: [name, brand, brandOrigin, madeInCountry, category, priceUSD, discountPct, ramGB, ssd, cpu, gpu, screen, condition, rating, reviews, isNew, isBestseller, image]
const RAW_CATALOG = [
  // 1. Apple MacBook (10) — Origin: AQSH
  ['Apple MacBook Air 13 M2 (256GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 949, 10, 8, '256 GB NVMe', 'Apple M2 (8-core)', 'Apple 8-core GPU', '13.6" Liquid Retina', 'Chegirmada', 4.8, 214, false, true, IMAGES.macbookDesk],
  ['Apple MacBook Air 13 M3 (16GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 1149, 0, 16, '512 GB NVMe', 'Apple M3 (8-core)', 'Apple 10-core GPU', '13.6" Liquid Retina', 'Yangi', 4.9, 189, true, true, IMAGES.macbookSilver],
  ['Apple MacBook Air 15 M3 (16GB)', 'Apple MacBook', 'AQSH', 'Hindiston', 'MacBook', 1399, 8, 16, '512 GB NVMe', 'Apple M3 (8-core)', 'Apple 10-core GPU', '15.3" Liquid Retina', 'Chegirmada', 4.9, 156, false, true, IMAGES.macbookDesk],
  ['Apple MacBook Air 15 M4 (24GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 1599, 0, 24, '1 TB NVMe', 'Apple M4 (10-core)', 'Apple 10-core GPU', '15.3" Liquid Retina', 'Yangi', 5.0, 92, true, false, IMAGES.macbookSilver],
  ['Apple MacBook Pro 14 M3 (16GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 1549, 12, 16, '512 GB NVMe', 'Apple M3 (8-core)', 'Apple 10-core GPU', '14.2" Liquid Retina XDR 120Hz', 'Chegirmada', 4.8, 174, false, false, IMAGES.macbookPro],
  ['Apple MacBook Pro 14 M4 (16GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 1699, 0, 16, '1 TB NVMe', 'Apple M4 (10-core)', 'Apple 10-core GPU', '14.2" Liquid Retina XDR 120Hz', 'Yangi', 4.9, 134, true, true, IMAGES.macbookPro],
  ['Apple MacBook Pro 14 M4 Pro (24GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 2149, 0, 24, '1 TB NVMe', 'Apple M4 Pro (12-core)', 'Apple 16-core GPU', '14.2" Liquid Retina XDR 120Hz', 'Yangi', 5.0, 118, true, true, IMAGES.macbookPro],
  ['Apple MacBook Pro 16 M3 Pro (36GB)', 'Apple MacBook', 'AQSH', 'AQSH', 'MacBook', 2599, 15, 36, '1 TB NVMe', 'Apple M3 Pro (12-core)', 'Apple 18-core GPU', '16.2" Liquid Retina XDR 120Hz', 'Chegirmada', 4.9, 145, false, false, IMAGES.macbookPro],
  ['Apple MacBook Pro 16 M4 Pro (48GB)', 'Apple MacBook', 'AQSH', 'Xitoy', 'MacBook', 2899, 0, 48, '1 TB NVMe', 'Apple M4 Pro (14-core)', 'Apple 20-core GPU', '16.2" Liquid Retina XDR 120Hz', 'Yangi', 5.0, 88, true, false, IMAGES.macbookPro],
  ['Apple MacBook Pro 16 M4 Max (64GB)', 'Apple MacBook', 'AQSH', 'AQSH', 'MacBook', 3899, 0, 64, '2 TB NVMe', 'Apple M4 Max (16-core)', 'Apple 40-core GPU', '16.2" Liquid Retina XDR 120Hz', 'Yangi', 5.0, 76, true, true, IMAGES.macbookPro],

  // 2. ASUS (12) — Origin: Tayvan
  ['ASUS ROG Strix SCAR 18 G834', 'ASUS', 'Tayvan', 'Tayvan', 'Gaming', 3399, 10, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '18.0" QHD+ 240Hz Mini-LED', 'Chegirmada', 4.9, 162, true, true, IMAGES.asusRog],
  ['ASUS ROG Strix G16 G614', 'ASUS', 'Tayvan', 'Xitoy', 'Gaming', 1649, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-13650HX', 'NVIDIA RTX 4060 8GB', '16.0" FHD+ 165Hz', 'Chegirmada', 4.8, 203, false, true, IMAGES.asusRog],
  ['ASUS ROG Zephyrus G16 OLED', 'ASUS', 'Tayvan', 'Tayvan', 'Gaming', 2399, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '16.0" 2.5K OLED 240Hz', 'Yangi', 4.9, 141, true, true, IMAGES.gamingRgb],
  ['ASUS ROG Zephyrus G14 GA403', 'ASUS', 'Tayvan', 'Xitoy', 'Gaming', 1849, 10, 32, '1 TB PCIe 4.0', 'AMD Ryzen 9 8945HS', 'NVIDIA RTX 4060 8GB', '14.0" 3K OLED 120Hz', 'Chegirmada', 4.9, 168, true, false, IMAGES.asusRog],
  ['ASUS ROG Flow X13 GV302', 'ASUS', 'Tayvan', 'Tayvan', '2-in-1', 1599, 0, 16, '1 TB PCIe 4.0', 'AMD Ryzen 9 7940HS', 'NVIDIA RTX 4050 6GB', '13.4" QHD+ 165Hz Touch', 'Yangi', 4.7, 79, false, false, IMAGES.asusZenbook],
  ['ASUS TUF Gaming A15 FA507', 'ASUS', 'Tayvan', 'Xitoy', 'Gaming', 1099, 18, 16, '512 GB PCIe 4.0', 'AMD Ryzen 7 7735HS', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz', 'Chegirmada', 4.7, 245, false, true, IMAGES.asusRog],
  ['ASUS TUF Gaming F17 FX707', 'ASUS', 'Tayvan', 'Hindiston', 'Gaming', 1249, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4060 8GB', '17.3" FHD 144Hz', 'Yangi', 4.6, 112, false, false, IMAGES.gamingRgb],
  ['ASUS Zenbook 14 OLED UX3405', 'ASUS', 'Tayvan', 'Tayvan', 'Ultrabook', 1049, 10, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 3K OLED 120Hz', 'Chegirmada', 4.8, 158, true, false, IMAGES.asusZenbook],
  ['ASUS Zenbook S 16 OLED UM5606', 'ASUS', 'Tayvan', 'Tayvan', 'Ultrabook', 1549, 0, 32, '1 TB PCIe 4.0', 'AMD Ryzen 9 AI HX 370', 'AMD Radeon 890M', '16.0" 3K OLED 120Hz', 'Yangi', 4.9, 94, true, true, IMAGES.asusZenbook],
  ['ASUS Zenbook Duo UX8406', 'ASUS', 'Tayvan', 'Tayvan', '2-in-1', 1799, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'Intel Arc Graphics', 'Dual 14.0" 3K OLED Touch', 'Yangi', 4.9, 87, true, false, IMAGES.asusZenbook],
  ['ASUS Vivobook Pro 16X OLED', 'ASUS', 'Tayvan', 'Xitoy', 'Workstation', 1499, 12, 32, '1 TB PCIe 4.0', 'Intel Core i9-13980HX', 'NVIDIA RTX 4060 8GB', '16.0" 3.2K OLED 120Hz', 'Chegirmada', 4.7, 105, false, false, IMAGES.asusZenbook],
  ['ASUS ProArt P16 H7606', 'ASUS', 'Tayvan', 'Tayvan', 'Workstation', 2499, 0, 64, '2 TB PCIe 4.0', 'AMD Ryzen 9 AI HX 370', 'NVIDIA RTX 4070 8GB', '16.0" 4K OLED Touch', 'Yangi', 4.9, 64, true, false, IMAGES.asusRog],

  // 3. Acer (10) — Origin: Tayvan
  ['Acer Predator Helios 18 PH18', 'Acer', 'Tayvan', 'Tayvan', 'Gaming', 2799, 14, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '18.0" WQXGA 250Hz Mini-LED', 'Chegirmada', 4.8, 128, true, false, IMAGES.gamingRgb],
  ['Acer Predator Helios Neo 16', 'Acer', 'Tayvan', 'Xitoy', 'Gaming', 1399, 10, 16, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4060 8GB', '16.0" WQXGA 165Hz', 'Chegirmada', 4.7, 176, false, true, IMAGES.msiGaming],
  ['Acer Predator Triton 14', 'Acer', 'Tayvan', 'Tayvan', 'Gaming', 1699, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4070 8GB', '14.0" Mini-LED 250Hz', 'Yangi', 4.7, 67, false, false, IMAGES.acerAspire],
  ['Acer Nitro 5 AN515-58', 'Acer', 'Tayvan', 'Xitoy', 'Gaming', 899, 20, 16, '512 GB PCIe 4.0', 'Intel Core i5-12500H', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz IPS', 'Chegirmada', 4.6, 310, false, true, IMAGES.msiGaming],
  ['Acer Nitro V 15 ANV15-41', 'Acer', 'Tayvan', 'Hindiston', 'Gaming', 849, 0, 16, '512 GB PCIe 4.0', 'AMD Ryzen 7 7735HS', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz', 'Yangi', 4.6, 144, true, false, IMAGES.acerAspire],
  ['Acer Swift Go 14 OLED SFG14', 'Acer', 'Tayvan', 'Tayvan', 'Ultrabook', 899, 10, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 5 125H', 'Intel Arc Graphics', '14.0" 2.8K OLED 90Hz', 'Chegirmada', 4.7, 112, true, false, IMAGES.acerAspire],
  ['Acer Swift X 14 SFX14-72G', 'Acer', 'Tayvan', 'Tayvan', 'Workstation', 1449, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4060 8GB', '14.5" 2.8K OLED 120Hz', 'Yangi', 4.8, 74, true, false, IMAGES.acerAspire],
  ['Acer Swift Edge 16 SFE16', 'Acer', 'Tayvan', 'Xitoy', 'Ultrabook', 1199, 0, 16, '1 TB PCIe 4.0', 'AMD Ryzen 7 7840U', 'AMD Radeon 780M', '16.0" 3.2K OLED 120Hz', 'Yangi', 4.7, 65, false, false, IMAGES.acerAspire],
  ['Acer Aspire 5 A515-58P', 'Acer', 'Tayvan', 'Braziliya', 'Talabalar uchun', 579, 12, 16, '512 GB NVMe', 'Intel Core i5-1335U', 'Intel Iris Xe', '15.6" FHD IPS', 'Chegirmada', 4.5, 224, false, false, IMAGES.acerAspire],
  ['Acer TravelMate P6 14', 'Acer', 'Tayvan', 'Tayvan', 'Biznes', 1299, 0, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155U', 'Intel Graphics', '14.0" WUXGA Anti-Glare', 'Open-Box Premium', 4.6, 51, false, false, IMAGES.acerAspire],

  // 4. HP (11) — Origin: AQSH
  ['HP Omen 17 ck2090', 'HP', 'AQSH', 'Xitoy', 'Gaming', 2199, 12, 32, '1 TB PCIe 4.0', 'Intel Core i9-13900HX', 'NVIDIA RTX 4080 12GB', '17.3" QHD 240Hz', 'Chegirmada', 4.8, 134, false, false, IMAGES.hpVictus],
  ['HP Omen Transcend 14', 'HP', 'AQSH', 'Tayvan', 'Gaming', 1749, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '14.0" 2.8K OLED 120Hz', 'Yangi', 4.9, 98, true, true, IMAGES.hpVictus],
  ['HP Victus 16 r1000', 'HP', 'AQSH', 'Hindiston', 'Gaming', 1149, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4060 8GB', '16.1" FHD 165Hz', 'Chegirmada', 4.7, 218, false, true, IMAGES.hpVictus],
  ['HP Victus 15 fb2000', 'HP', 'AQSH', 'Xitoy', 'Gaming', 799, 10, 16, '512 GB PCIe 4.0', 'AMD Ryzen 5 8645HS', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz', 'Chegirmada', 4.6, 189, false, false, IMAGES.hpVictus],
  ['HP Spectre x360 14 eu0000', 'HP', 'AQSH', 'Xitoy', '2-in-1', 1599, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 2.8K OLED 120Hz Touch', 'Yangi', 4.9, 146, true, true, IMAGES.hpSpectre],
  ['HP Spectre x360 16 aa0000', 'HP', 'AQSH', 'AQSH', '2-in-1', 1899, 10, 32, '2 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4050 6GB', '16.0" 2.8K OLED Touch', 'Chegirmada', 4.8, 84, true, false, IMAGES.hpSpectreAlt],
  ['HP Envy x360 15 fe1000', 'HP', 'AQSH', 'Chexiya', '2-in-1', 999, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 5 125U', 'Intel Graphics', '15.6" FHD OLED Touch', 'Yangi', 4.7, 132, false, false, IMAGES.hpSpectre],
  ['HP EliteBook 840 G11', 'HP', 'AQSH', 'Chexiya', 'Biznes', 1399, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 7 155U', 'Intel Graphics', '14.0" WUXGA IPS', 'Yangi', 4.8, 92, true, false, IMAGES.hpSpectreAlt],
  ['HP EliteBook 1040 G11', 'HP', 'AQSH', 'AQSH', 'Biznes', 1799, 8, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 165H', 'Intel Arc Graphics', '14.0" 2.8K OLED 120Hz', 'Chegirmada', 4.9, 63, true, false, IMAGES.hpSpectre],
  ['HP ZBook Fury 16 G10', 'HP', 'AQSH', 'AQSH', 'Workstation', 2999, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-13950HX', 'NVIDIA RTX 3500 Ada 12GB', '16.0" 4K DreamColor 120Hz', 'Yangi', 4.9, 48, true, false, IMAGES.hpVictus],
  ['HP Pavilion Aero 13 bg0000', 'HP', 'AQSH', 'Xitoy', 'Talabalar uchun', 749, 15, 16, '512 GB PCIe 4.0', 'AMD Ryzen 7 8840U', 'AMD Radeon 780M', '13.3" WQXGA IPS (990g)', 'Chegirmada', 4.8, 167, false, false, IMAGES.hpSpectreAlt],

  // 5. Lenovo (12) — Origin: Xitoy
  ['Lenovo Legion Pro 7i Gen 9', 'Lenovo', 'Xitoy', 'Xitoy', 'Gaming', 2799, 10, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '16.0" WQXGA 240Hz', 'Chegirmada', 4.9, 188, true, true, IMAGES.gamingRgb],
  ['Lenovo Legion Slim 5 16AHP9', 'Lenovo', 'Xitoy', 'Xitoy', 'Gaming', 1399, 12, 16, '1 TB PCIe 4.0', 'AMD Ryzen 7 8845HS', 'NVIDIA RTX 4060 8GB', '16.0" WQXGA 165Hz', 'Chegirmada', 4.8, 226, false, true, IMAGES.asusRog],
  ['Lenovo Legion 9i Gen 9', 'Lenovo', 'Xitoy', 'Xitoy', 'Gaming', 3999, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '16.0" 3.2K Mini-LED 165Hz', 'Yangi', 5.0, 71, true, false, IMAGES.gamingRgb],
  ['Lenovo LOQ 15IRX9', 'Lenovo', 'Xitoy', 'Hindiston', 'Gaming', 949, 15, 16, '512 GB PCIe 4.0', 'Intel Core i7-13650HX', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz', 'Chegirmada', 4.7, 264, false, true, IMAGES.msiThin],
  ['Lenovo ThinkPad X1 Carbon Gen 12', 'Lenovo', 'Xitoy', 'Yaponiya', 'Biznes', 1899, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 2.8K OLED 120Hz', 'Yangi', 4.9, 195, true, true, IMAGES.thinkpad],
  ['Lenovo ThinkPad X1 Yoga Gen 8', 'Lenovo', 'Xitoy', 'Yaponiya', '2-in-1', 1799, 10, 16, '1 TB PCIe 4.0', 'Intel Core i7-1365U', 'Intel Iris Xe', '14.0" WQUXGA OLED Touch', 'Chegirmada', 4.8, 88, false, false, IMAGES.yoga],
  ['Lenovo ThinkPad T14s Gen 5', 'Lenovo', 'Xitoy', 'Braziliya', 'Biznes', 1349, 0, 16, '512 GB PCIe 4.0', 'AMD Ryzen 7 PRO 8840U', 'AMD Radeon 780M', '14.0" WUXGA Low-Power IPS', 'Yangi', 4.8, 114, true, false, IMAGES.thinkpad],
  ['Lenovo ThinkPad P16 Gen 2', 'Lenovo', 'Xitoy', 'AQSH', 'Workstation', 2899, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-13980HX', 'NVIDIA RTX 4000 Ada 12GB', '16.0" 4K OLED Touch', 'Yangi', 4.9, 59, true, false, IMAGES.thinkpad],
  ['Lenovo Yoga 9i 2-in-1 Gen 9', 'Lenovo', 'Xitoy', 'Xitoy', '2-in-1', 1499, 10, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 4K OLED Touch', 'Chegirmada', 4.8, 121, true, false, IMAGES.yoga],
  ['Lenovo Yoga Slim 7x (Snapdragon)', 'Lenovo', 'Xitoy', 'Xitoy', 'Ultrabook', 1199, 0, 16, '1 TB PCIe 4.0', 'Snapdragon X Elite X1E', 'Qualcomm Adreno GPU', '14.5" 3K OLED 90Hz', 'Yangi', 4.8, 78, true, false, IMAGES.yoga],
  ['Lenovo IdeaPad Pro 5i 16', 'Lenovo', 'Xitoy', 'Polsha', 'Workstation', 1149, 14, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4050 6GB', '16.0" 2K OLED 120Hz', 'Chegirmada', 4.7, 152, false, false, IMAGES.thinkpad],
  ['Lenovo IdeaPad Slim 5 14', 'Lenovo', 'Xitoy', 'Xitoy', 'Talabalar uchun', 629, 10, 16, '512 GB NVMe', 'AMD Ryzen 5 7530U', 'AMD Radeon Graphics', '14.0" WUXGA OLED', 'Chegirmada', 4.6, 209, false, false, IMAGES.yoga],

  // 6. Dell (10) — Origin: AQSH
  ['Dell XPS 13 9340 OLED', 'Dell', 'AQSH', 'Xitoy', 'Ultrabook', 1399, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '13.4" 3K OLED Touch', 'Yangi', 4.8, 143, true, true, IMAGES.dellXps13],
  ['Dell XPS 14 9440 Studio', 'Dell', 'AQSH', 'Malayziya', 'Ultrabook', 1799, 10, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4050 6GB', '14.5" 3.2K OLED 120Hz', 'Chegirmada', 4.8, 97, true, false, IMAGES.dellXps13],
  ['Dell XPS 16 9640 Flagman', 'Dell', 'AQSH', 'AQSH', 'Workstation', 2499, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '16.3" 4K+ OLED Touch', 'Yangi', 4.9, 86, true, true, IMAGES.dellXps15],
  ['Dell XPS 15 9530 OLED', 'Dell', 'AQSH', 'Xitoy', 'Workstation', 1649, 25, 32, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4060 8GB', '15.6" 3.5K OLED Touch', 'Chegirmada', 4.8, 178, false, true, IMAGES.dellXps15],
  ['Dell Inspiron 16 Plus 7640', 'Dell', 'AQSH', 'Hindiston', 'Biznes', 1099, 10, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '16.0" 2.5K 120Hz', 'Chegirmada', 4.6, 118, false, false, IMAGES.dellXps15],
  ['Dell Inspiron 14 2-in-1 7440', 'Dell', 'AQSH', 'Braziliya', '2-in-1', 799, 0, 16, '512 GB PCIe 4.0', 'Intel Core i7-150U', 'Intel Graphics', '14.0" FHD+ Touch', 'Yangi', 4.5, 93, false, false, IMAGES.dellXps13],
  ['Dell Latitude 7450 Ultralight', 'Dell', 'AQSH', 'Polsha', 'Biznes', 1549, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 7 165U', 'Intel Graphics', '14.0" QHD+ Anti-Glare', 'Yangi', 4.8, 77, true, false, IMAGES.dellXps13],
  ['Dell Latitude 9440 2-in-1', 'Dell', 'AQSH', 'AQSH', '2-in-1', 1899, 15, 32, '1 TB PCIe 4.0', 'Intel Core i7-1365U', 'Intel Iris Xe', '14.0" QHD+ Touch', 'Open-Box Premium', 4.7, 54, false, false, IMAGES.dellXps13],
  ['Dell Precision 5690 Mobile', 'Dell', 'AQSH', 'AQSH', 'Workstation', 3199, 0, 64, '2 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 3500 Ada 12GB', '16.0" 4K OLED Touch', 'Yangi', 4.9, 43, true, false, IMAGES.dellXps15],
  ['Dell G16 7630 Gaming', 'Dell', 'AQSH', 'Xitoy', 'Gaming', 1299, 16, 16, '1 TB PCIe 4.0', 'Intel Core i7-13650HX', 'NVIDIA RTX 4060 8GB', '16.0" QHD+ 240Hz', 'Chegirmada', 4.7, 165, false, false, IMAGES.hpVictus],

  // 7. MSI (10) — Origin: Tayvan
  ['MSI Titan 18 HX A14VIG', 'MSI', 'Tayvan', 'Tayvan', 'Gaming', 4499, 0, 128, '4 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '18.0" 4K Mini-LED 120Hz', 'Yangi', 5.0, 56, true, true, IMAGES.msiGaming],
  ['MSI Raider GE78 HX 14V', 'MSI', 'Tayvan', 'Tayvan', 'Gaming', 2899, 10, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '17.0" QHD+ 240Hz', 'Chegirmada', 4.9, 102, true, false, IMAGES.msiGaming],
  ['MSI Stealth 16 AI Studio', 'MSI', 'Tayvan', 'Tayvan', 'Workstation', 2199, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '16.0" QHD+ 240Hz', 'Yangi', 4.8, 83, true, false, IMAGES.msiThin],
  ['MSI Vector 16 HX A14V', 'MSI', 'Tayvan', 'Xitoy', 'Gaming', 1849, 12, 32, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4070 8GB', '16.0" QHD+ 240Hz', 'Chegirmada', 4.8, 119, false, false, IMAGES.msiGaming],
  ['MSI Sword 16 HX B14V', 'MSI', 'Tayvan', 'Xitoy', 'Gaming', 1299, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4060 8GB', '16.0" FHD+ 144Hz', 'Yangi', 4.7, 94, true, false, IMAGES.msiThin],
  ['MSI Katana 15 B13V', 'MSI', 'Tayvan', 'Xitoy', 'Gaming', 1099, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-13620H', 'NVIDIA RTX 4060 8GB', '15.6" FHD 144Hz', 'Chegirmada', 4.7, 238, false, true, IMAGES.msiThin],
  ['MSI Cyborg 15 A13V', 'MSI', 'Tayvan', 'Xitoy', 'Gaming', 879, 10, 16, '512 GB PCIe 4.0', 'Intel Core i5-13420H', 'NVIDIA RTX 4050 6GB', '15.6" FHD 144Hz', 'Chegirmada', 4.6, 177, false, false, IMAGES.msiThin],
  ['MSI Thin 15 B13UC', 'MSI', 'Tayvan', 'Xitoy', 'Talabalar uchun', 699, 18, 16, '512 GB PCIe 4.0', 'Intel Core i5-13420H', 'NVIDIA RTX 3050 4GB', '15.6" FHD 144Hz', 'Chegirmada', 4.5, 198, false, false, IMAGES.msiThin],
  ['MSI Prestige 16 AI Evo', 'MSI', 'Tayvan', 'Tayvan', 'Ultrabook', 1399, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '16.0" UHD+ OLED', 'Yangi', 4.8, 69, true, false, IMAGES.msiThin],
  ['MSI Creator Z17 HX Studio', 'MSI', 'Tayvan', 'Tayvan', 'Workstation', 2699, 10, 64, '2 TB PCIe 4.0', 'Intel Core i9-13980HX', 'NVIDIA RTX 4070 8GB', '17.0" QHD+ 165Hz Touch', 'Chegirmada', 4.8, 52, false, false, IMAGES.msiGaming],

  // 8. Samsung (8) — Origin: Janubiy Koreya
  ['Samsung Galaxy Book4 Ultra', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', 'Workstation', 2399, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '16.0" 3K AMOLED 120Hz Touch', 'Yangi', 4.9, 114, true, true, IMAGES.samsung360],
  ['Samsung Galaxy Book4 Pro 360', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', '2-in-1', 1699, 10, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '16.0" 3K AMOLED 120Hz Touch', 'Chegirmada', 4.9, 136, true, true, IMAGES.samsung360],
  ['Samsung Galaxy Book4 Pro 14', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1399, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 3K AMOLED 120Hz', 'Yangi', 4.8, 108, true, false, IMAGES.samsungBook],
  ['Samsung Galaxy Book4 Edge 16', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1449, 0, 16, '512 GB UFS', 'Snapdragon X Elite X1E', 'Qualcomm Adreno GPU', '16.0" 3K AMOLED 120Hz', 'Yangi', 4.7, 67, true, false, IMAGES.samsungBook],
  ['Samsung Galaxy Book4 360', 'Samsung', 'Janubiy Koreya', 'Xitoy', '2-in-1', 1199, 12, 16, '512 GB PCIe 4.0', 'Intel Core i7-150U', 'Intel Graphics', '15.6" FHD AMOLED Touch', 'Chegirmada', 4.7, 91, false, false, IMAGES.samsung360],
  ['Samsung Galaxy Book3 Ultra', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', 'Workstation', 1849, 20, 32, '1 TB PCIe 4.0', 'Intel Core i9-13900H', 'NVIDIA RTX 4070 8GB', '16.0" 3K AMOLED 120Hz', 'Chegirmada', 4.8, 127, false, false, IMAGES.samsung360],
  ['Samsung Galaxy Book3 Pro 14', 'Samsung', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1049, 15, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.0" 3K AMOLED 120Hz', 'Open-Box Premium', 4.7, 149, false, false, IMAGES.samsungBook],
  ['Samsung Galaxy Book Go 14', 'Samsung', 'Janubiy Koreya', 'Braziliya', 'Talabalar uchun', 399, 10, 8, '256 GB NVMe', 'Snapdragon 7c+ Gen 3', 'Qualcomm Adreno', '14.0" FHD LED', 'Chegirmada', 4.4, 88, false, false, IMAGES.samsungBook],

  // 9. Huawei (8) — Origin: Xitoy
  ['Huawei MateBook X Pro 2024', 'Huawei', 'Xitoy', 'Xitoy', 'Ultrabook', 1799, 0, 32, '2 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'Intel Arc Graphics', '14.2" 3.1K OLED 120Hz (980g)', 'Yangi', 4.9, 132, true, true, IMAGES.huaweiMate],
  ['Huawei MateBook 16s 2024', 'Huawei', 'Xitoy', 'Xitoy', 'Biznes', 1399, 10, 16, '1 TB PCIe 4.0', 'Intel Core i9-13900H', 'Intel Iris Xe', '16.0" 2.5K Touch IPS', 'Chegirmada', 4.8, 118, false, false, IMAGES.huaweiMate],
  ['Huawei MateBook 14 OLED 2024', 'Huawei', 'Xitoy', 'Xitoy', 'Ultrabook', 1049, 0, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.2" 2.8K OLED Touch', 'Yangi', 4.8, 95, true, false, IMAGES.huaweiMate],
  ['Huawei MateBook D 16 2024', 'Huawei', 'Xitoy', 'Xitoy', 'Talabalar uchun', 749, 12, 16, '512 GB NVMe', 'Intel Core i5-13420H', 'Intel UHD Graphics', '16.0" FHD+ IPS', 'Chegirmada', 4.7, 211, false, true, IMAGES.huaweiMate],
  ['Huawei MateBook D 14 SE', 'Huawei', 'Xitoy', 'Xitoy', 'Talabalar uchun', 589, 0, 16, '512 GB NVMe', 'Intel Core i5-12450H', 'Intel UHD Graphics', '14.0" FHD IPS', 'Yangi', 4.6, 164, false, false, IMAGES.huaweiMate],
  ['Huawei MateBook E 2-in-1 OLED', 'Huawei', 'Xitoy', 'Xitoy', '2-in-1', 1099, 15, 16, '512 GB NVMe', 'Intel Core i7-1260U', 'Intel Iris Xe', '12.6" 2.5K OLED Touch', 'Chegirmada', 4.6, 58, false, false, IMAGES.huaweiMate],
  ['Huawei MateBook X 2023', 'Huawei', 'Xitoy', 'Xitoy', 'Ultrabook', 1299, 18, 16, '1 TB NVMe', 'Intel Core i7-1360P', 'Intel Iris Xe', '13.9" 3K LTPS Touch', 'Open-Box Premium', 4.7, 73, false, false, IMAGES.huaweiMate],
  ['Huawei MateBook B7 Pro', 'Huawei', 'Xitoy', 'Xitoy', 'Biznes', 1249, 0, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.2" 3.1K IPS', 'Yangi', 4.7, 46, false, false, IMAGES.huaweiMate],

  // 10. Microsoft Surface (8) — Origin: AQSH
  ['Microsoft Surface Laptop Studio 2', 'Microsoft Surface', 'AQSH', 'AQSH', '2-in-1', 2199, 10, 32, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4060 8GB', '14.4" 120Hz PixelSense Touch', 'Chegirmada', 4.8, 119, false, true, IMAGES.surfaceStudio],
  ['Microsoft Surface Laptop 7 15"', 'Microsoft Surface', 'AQSH', 'Xitoy', 'Ultrabook', 1499, 0, 16, '1 TB PCIe 4.0', 'Snapdragon X Elite X1E', 'Qualcomm Adreno GPU', '15.0" PixelSense 120Hz Touch', 'Yangi', 4.9, 142, true, true, IMAGES.surfaceLaptop],
  ['Microsoft Surface Laptop 7 13.8"', 'Microsoft Surface', 'AQSH', 'Xitoy', 'Ultrabook', 1199, 0, 16, '512 GB PCIe 4.0', 'Snapdragon X Plus', 'Qualcomm Adreno GPU', '13.8" PixelSense 120Hz Touch', 'Yangi', 4.8, 111, true, false, IMAGES.surfaceLaptop],
  ['Microsoft Surface Laptop 6 Business', 'Microsoft Surface', 'AQSH', 'AQSH', 'Biznes', 1599, 8, 32, '512 GB PCIe 4.0', 'Intel Core Ultra 7 165H', 'Intel Arc Graphics', '15.0" Anti-Reflective Touch', 'Chegirmada', 4.8, 76, true, false, IMAGES.surfaceLaptop],
  ['Microsoft Surface Pro 11 OLED', 'Microsoft Surface', 'AQSH', 'Xitoy', '2-in-1', 1499, 0, 16, '512 GB PCIe 4.0', 'Snapdragon X Elite X1E', 'Qualcomm Adreno GPU', '13.0" OLED 120Hz Touch', 'Yangi', 4.9, 128, true, false, IMAGES.surfaceGo],
  ['Microsoft Surface Pro 10 Business', 'Microsoft Surface', 'AQSH', 'AQSH', '2-in-1', 1399, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 5 135U', 'Intel Graphics', '13.0" PixelSense 120Hz', 'Yangi', 4.7, 64, false, false, IMAGES.surfaceGo],
  ['Microsoft Surface Laptop Go 3', 'Microsoft Surface', 'AQSH', 'Xitoy', 'Talabalar uchun', 749, 15, 16, '256 GB NVMe', 'Intel Core i5-1235U', 'Intel Iris Xe', '12.4" PixelSense Touch', 'Chegirmada', 4.6, 155, false, false, IMAGES.surfaceGo],
  ['Microsoft Surface Book 3 15"', 'Microsoft Surface', 'AQSH', 'AQSH', 'Workstation', 1349, 25, 32, '1 TB NVMe', 'Intel Core i7-1065G7', 'NVIDIA Quadro RTX 3000', '15.0" 3240x2160 Touch', 'Open-Box Premium', 4.6, 89, false, false, IMAGES.surfaceStudio],

  // 11. Razer (8) — Origin: Singapur
  ['Razer Blade 18 4K 200Hz', 'Razer', 'Singapur', 'Singapur', 'Gaming', 4199, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '18.0" 4K 200Hz IPS', 'Yangi', 4.9, 82, true, true, IMAGES.razerBlade],
  ['Razer Blade 16 OLED 240Hz', 'Razer', 'Singapur', 'Singapur', 'Gaming', 3299, 10, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '16.0" QHD+ OLED 240Hz', 'Chegirmada', 4.9, 124, true, true, IMAGES.razerBlade],
  ['Razer Blade 15 QHD 240Hz', 'Razer', 'Singapur', 'Xitoy', 'Gaming', 2299, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-13800H', 'NVIDIA RTX 4070 8GB', '15.6" QHD 240Hz', 'Chegirmada', 4.8, 141, false, false, IMAGES.razerBlade],
  ['Razer Blade 14 Ryzen 9 8945HS', 'Razer', 'Singapur', 'Singapur', 'Gaming', 2199, 0, 32, '1 TB PCIe 4.0', 'AMD Ryzen 9 8945HS', 'NVIDIA RTX 4070 8GB', '14.0" QHD+ 240Hz', 'Yangi', 4.9, 109, true, false, IMAGES.razerBlade],
  ['Razer Blade 16 Mercury Edition', 'Razer', 'Singapur', 'AQSH', 'Workstation', 3499, 0, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '16.0" Dual-Mode Mini-LED', 'Yangi', 4.9, 58, true, false, IMAGES.razerBlade],
  ['Razer Blade Stealth 13 OLED', 'Razer', 'Singapur', 'Singapur', 'Ultrabook', 1299, 20, 16, '512 GB NVMe', 'Intel Core i7-1165G7', 'NVIDIA GTX 1650 Ti', '13.3" FHD OLED Touch', 'Open-Box Premium', 4.6, 97, false, false, IMAGES.razerBlade],
  ['Razer Book 13 Productivity', 'Razer', 'Singapur', 'Singapur', 'Biznes', 1149, 12, 16, '512 GB PCIe 4.0', 'Intel Core i7-1165G7', 'Intel Iris Xe', '13.4" UHD+ Touch', 'Chegirmada', 4.6, 74, false, false, IMAGES.razerBlade],
  ['Razer Blade 17 Pro Studio', 'Razer', 'Singapur', 'Xitoy', 'Workstation', 2599, 18, 32, '1 TB PCIe 4.0', 'Intel Core i9-12900H', 'NVIDIA RTX 3080 Ti 16GB', '17.3" 4K 144Hz', 'Chegirmada', 4.7, 66, false, false, IMAGES.razerBlade],

  // 12. Gigabyte (8) — Origin: Tayvan
  ['Gigabyte AORUS 17X AZF', 'Gigabyte', 'Tayvan', 'Tayvan', 'Gaming', 3199, 10, 32, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '17.3" QHD 240Hz', 'Chegirmada', 4.8, 72, true, false, IMAGES.gamingRgb],
  ['Gigabyte AORUS 16X 9SG', 'Gigabyte', 'Tayvan', 'Tayvan', 'Gaming', 1799, 0, 32, '1 TB PCIe 4.0', 'Intel Core i7-14650HX', 'NVIDIA RTX 4070 8GB', '16.0" WQXGA 165Hz', 'Yangi', 4.8, 86, true, true, IMAGES.asusRog],
  ['Gigabyte AORUS 15 BKF', 'Gigabyte', 'Tayvan', 'Xitoy', 'Gaming', 1349, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4060 8GB', '15.6" QHD 165Hz', 'Chegirmada', 4.7, 134, false, false, IMAGES.msiGaming],
  ['Gigabyte AERO 16 OLED BSF', 'Gigabyte', 'Tayvan', 'Tayvan', 'Workstation', 2099, 0, 32, '1 TB PCIe 4.0', 'Intel Core i9-13900H', 'NVIDIA RTX 4070 8GB', '16.0" 4K+ OLED', 'Yangi', 4.9, 91, true, false, IMAGES.msiThin],
  ['Gigabyte AERO 14 OLED BMF', 'Gigabyte', 'Tayvan', 'Tayvan', 'Ultrabook', 1399, 12, 16, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4050 6GB', '14.0" 2.8K OLED 90Hz', 'Chegirmada', 4.7, 79, false, false, IMAGES.acerAspire],
  ['Gigabyte G6X 9KG Gaming', 'Gigabyte', 'Tayvan', 'Xitoy', 'Gaming', 1099, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-13650HX', 'NVIDIA RTX 4060 8GB', '16.0" FHD+ 165Hz', 'Yangi', 4.6, 112, true, false, IMAGES.hpVictus],
  ['Gigabyte G5 KF5 Budget', 'Gigabyte', 'Tayvan', 'Xitoy', 'Gaming', 899, 14, 16, '512 GB PCIe 4.0', 'Intel Core i7-13620H', 'NVIDIA RTX 4060 8GB', '15.6" FHD 144Hz', 'Chegirmada', 4.6, 194, false, true, IMAGES.msiThin],
  ['Gigabyte U4 UD Ultralight', 'Gigabyte', 'Tayvan', 'Tayvan', 'Talabalar uchun', 649, 0, 16, '512 GB PCIe 4.0', 'Intel Core i5-1155G7', 'Intel Iris Xe', '14.0" FHD IPS (990g)', 'Yangi', 4.5, 68, false, false, IMAGES.acerAspire],

  // 13. Toshiba (8) — Origin: Yaponiya
  ['Toshiba Dynabook Portégé X40L-K', 'Toshiba', 'Yaponiya', 'Yaponiya', 'Biznes', 1649, 0, 32, '1 TB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.0" WUXGA Magnesium (1.05kg)', 'Yangi', 4.8, 74, true, false, IMAGES.toshiba],
  ['Toshiba Dynabook Portégé Z40L-N', 'Toshiba', 'Yaponiya', 'Yaponiya', 'Ultrabook', 1549, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" WUXGA IPS (950g)', 'Yangi', 4.9, 53, true, false, IMAGES.toshiba],
  ['Toshiba Dynabook Tecra A50-K', 'Toshiba', 'Yaponiya', 'Yaponiya', 'Biznes', 1099, 10, 16, '512 GB PCIe 4.0', 'Intel Core i7-1355U', 'Intel Iris Xe', '15.6" FHD Anti-Glare', 'Chegirmada', 4.6, 98, false, false, IMAGES.toshiba],
  ['Toshiba Dynabook Satellite Pro C50', 'Toshiba', 'Yaponiya', 'Xitoy', 'Talabalar uchun', 549, 12, 16, '512 GB NVMe', 'Intel Core i5-1235U', 'Intel Iris Xe', '15.6" FHD IPS', 'Chegirmada', 4.5, 162, false, false, IMAGES.toshiba],
  ['Toshiba Dynabook Satellite Pro L50', 'Toshiba', 'Yaponiya', 'Malayziya', 'Biznes', 829, 0, 16, '512 GB NVMe', 'Intel Core i7-1255U', 'Intel Iris Xe', '15.6" FHD IPS', 'Yangi', 4.6, 81, false, false, IMAGES.toshiba],
  ['Toshiba Dynabook Portégé X30W-J', 'Toshiba', 'Yaponiya', 'Yaponiya', '2-in-1', 1299, 15, 16, '512 GB NVMe', 'Intel Core i7-1165G7', 'Intel Iris Xe', '13.3" FHD IGZO Touch (989g)', 'Open-Box Premium', 4.7, 64, false, false, IMAGES.toshiba],
  ['Toshiba Dynabook R9 Ultra', 'Toshiba', 'Yaponiya', 'Yaponiya', 'Ultrabook', 1449, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" WUXGA Matte', 'Yangi', 4.8, 49, true, false, IMAGES.toshiba],
  ['Toshiba Dynabook E10 Education', 'Toshiba', 'Yaponiya', 'Xitoy', 'Talabalar uchun', 429, 0, 8, '256 GB NVMe', 'Intel Core i3-N305', 'Intel UHD Graphics', '11.6" HD Rugged', 'Yangi', 4.4, 72, false, false, IMAGES.toshiba],

  // 14. LG (8) — Origin: Janubiy Koreya
  ['LG Gram Pro 16 16Z90SP', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1799, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 3050 4GB', '16.0" WQXGA+ 144Hz (1.27kg)', 'Yangi', 4.9, 118, true, true, IMAGES.lgGramPro],
  ['LG Gram Pro 17 17Z90SP', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1949, 10, 32, '2 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 3050 4GB', '17.0" WQXGA 144Hz (1.39kg)', 'Chegirmada', 4.9, 84, true, false, IMAGES.lgGramPro],
  ['LG Gram SuperSlim 15', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1399, 12, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '15.6" FHD OLED (990g)', 'Chegirmada', 4.8, 106, false, false, IMAGES.lgGram],
  ['LG Gram Style 14 OLED', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Ultrabook', 1299, 15, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.0" 2.8K OLED 90Hz', 'Chegirmada', 4.7, 92, false, false, IMAGES.lgGram],
  ['LG Gram 16 2-in-1 16T90S', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', '2-in-1', 1599, 0, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '16.0" WQXGA Touch', 'Yangi', 4.8, 73, true, false, IMAGES.lgGramPro],
  ['LG Gram 14 Business 14Z90S', 'LG', 'Janubiy Koreya', 'Xitoy', 'Biznes', 1099, 0, 16, '512 GB PCIe 4.0', 'Intel Core Ultra 5 125H', 'Intel Arc Graphics', '14.0" WUXGA IPS (1.12kg)', 'Yangi', 4.7, 81, false, false, IMAGES.lgGram],
  ['LG UltraGear 17G90Q Gaming', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Gaming', 1899, 18, 32, '1 TB PCIe 4.0', 'Intel Core i7-11800H', 'NVIDIA RTX 3080 8GB', '17.3" FHD 300Hz', 'Open-Box Premium', 4.7, 64, false, false, IMAGES.lgGramPro],
  ['LG Gram 17 17Z90S', 'LG', 'Janubiy Koreya', 'Janubiy Koreya', 'Biznes', 1499, 0, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '17.0" WQXGA IPS (1.35kg)', 'Yangi', 4.8, 129, true, false, IMAGES.lgGram],

  // 15. Fujitsu (8) — Origin: Yaponiya
  ['Fujitsu Lifebook U9414 Flagman', 'Fujitsu', 'Yaponiya', 'Yaponiya', 'Biznes', 1699, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155U', 'Intel Graphics', '14.0" WUXGA Anti-Glare (898g)', 'Yangi', 4.8, 67, true, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook U9313X 2-in-1', 'Fujitsu', 'Yaponiya', 'Germaniya', '2-in-1', 1549, 10, 16, '512 GB PCIe 4.0', 'Intel Core i7-1365U', 'Intel Iris Xe', '13.3" FHD Touch (988g)', 'Chegirmada', 4.7, 54, false, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook E5514', 'Fujitsu', 'Yaponiya', 'Germaniya', 'Biznes', 1099, 0, 16, '512 GB PCIe 4.0', 'Intel Core i5-1335U', 'Intel Iris Xe', '15.6" FHD IPS', 'Yangi', 4.6, 83, false, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook E4514', 'Fujitsu', 'Yaponiya', 'Yaponiya', 'Talabalar uchun', 799, 10, 16, '512 GB NVMe', 'Intel Core i5-1335U', 'Intel Iris Xe', '15.6" FHD IPS', 'Chegirmada', 4.5, 92, false, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook UH-X World Lightest', 'Fujitsu', 'Yaponiya', 'Yaponiya', 'Ultrabook', 1499, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-1355U', 'Intel Iris Xe', '14.0" WUXGA (689g!)', 'Yangi', 4.9, 104, true, true, IMAGES.fujitsu],
  ['Fujitsu Celsius H7510 Mobile', 'Fujitsu', 'Yaponiya', 'Germaniya', 'Workstation', 2299, 15, 64, '2 TB NVMe', 'Intel Xeon W-10885M', 'NVIDIA Quadro RTX 3000', '15.6" 4K IPS', 'Open-Box Premium', 4.7, 39, false, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook A577 Pro', 'Fujitsu', 'Yaponiya', 'Yaponiya', 'Talabalar uchun', 529, 12, 16, '512 GB SSD', 'Intel Core i5-1235U', 'Intel Iris Xe', '15.6" FHD Matte', 'Chegirmada', 4.5, 118, false, false, IMAGES.fujitsu],
  ['Fujitsu Lifebook T939 Convertible', 'Fujitsu', 'Yaponiya', 'Yaponiya', '2-in-1', 1199, 0, 16, '512 GB NVMe', 'Intel Core i7-1265U', 'Intel Iris Xe', '13.3" FHD Wacom Pen', 'Yangi', 4.6, 47, false, false, IMAGES.fujitsu],

  // 16. Xiaomi (8) — Origin: Xitoy
  ['Xiaomi Book Pro 16 OLED', 'Xiaomi', 'Xitoy', 'Xitoy', 'Workstation', 1499, 10, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4050 6GB', '16.0" 4K OLED Touch', 'Chegirmada', 4.8, 124, true, true, IMAGES.huaweiMate],
  ['Xiaomi Book Pro 14 OLED', 'Xiaomi', 'Xitoy', 'Xitoy', 'Ultrabook', 1099, 0, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.0" 2.8K OLED 90Hz', 'Yangi', 4.7, 138, false, false, IMAGES.honorArt],
  ['Xiaomi RedmiBook Pro 16 2024', 'Xiaomi', 'Xitoy', 'Xitoy', 'Ultrabook', 1049, 8, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '16.0" 3.1K 165Hz', 'Chegirmada', 4.9, 176, true, true, IMAGES.honorPro],
  ['Xiaomi RedmiBook Pro 14 2024', 'Xiaomi', 'Xitoy', 'Xitoy', 'Ultrabook', 849, 0, 16, '1 TB PCIe 4.0', 'Intel Core Ultra 5 125H', 'Intel Arc Graphics', '14.0" 2.8K 120Hz', 'Yangi', 4.8, 152, true, false, IMAGES.honorArt],
  ['Xiaomi Redmi G Pro 2024 Gaming', 'Xiaomi', 'Xitoy', 'Xitoy', 'Gaming', 1449, 10, 16, '1 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4060 8GB', '16.0" 2.5K 240Hz', 'Chegirmada', 4.8, 145, true, false, IMAGES.honorHunter],
  ['Xiaomi RedmiBook 16 2024', 'Xiaomi', 'Xitoy', 'Hindiston', 'Talabalar uchun', 649, 12, 16, '512 GB PCIe 4.0', 'Intel Core i5-13500H', 'Intel Iris Xe', '16.0" FHD+ 120Hz', 'Chegirmada', 4.7, 189, false, false, IMAGES.huaweiMate],
  ['Xiaomi Book S 12.4 ARM', 'Xiaomi', 'Xitoy', 'Xitoy', '2-in-1', 549, 15, 8, '256 GB NVMe', 'Snapdragon 8cx Gen 2', 'Qualcomm Adreno', '12.4" 2.5K Touch', 'Chegirmada', 4.4, 62, false, false, IMAGES.surfaceGo],
  ['Xiaomi Mi Notebook Ultra 15', 'Xiaomi', 'Xitoy', 'Hindiston', 'Biznes', 749, 0, 16, '512 GB NVMe', 'Intel Core i7-12650H', 'Intel Iris Xe', '15.6" 3.2K 90Hz', 'Yangi', 4.6, 114, false, false, IMAGES.honorPro],

  // 17. Honor (8) — Origin: Xitoy
  ['Honor MagicBook Art 14 OLED', 'Honor', 'Xitoy', 'Xitoy', 'Ultrabook', 1399, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.6" 3.1K OLED 120Hz (1.03kg)', 'Yangi', 4.9, 112, true, true, IMAGES.honorArt],
  ['Honor MagicBook Pro 16 Hunter', 'Honor', 'Xitoy', 'Xitoy', 'Gaming', 1499, 10, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'NVIDIA RTX 4060 8GB', '16.0" 3K 165Hz', 'Chegirmada', 4.8, 96, true, false, IMAGES.honorHunter],
  ['Honor MagicBook Pro 14 2025', 'Honor', 'Xitoy', 'Xitoy', 'Ultrabook', 1149, 0, 24, '1 TB PCIe 4.0', 'Intel Core Ultra 9 285H', 'Intel Arc Graphics', '14.6" 3.1K OLED 120Hz', 'Yangi', 4.9, 78, true, false, IMAGES.honorPro],
  ['Honor MagicBook X 16 Pro', 'Honor', 'Xitoy', 'Xitoy', 'Biznes', 749, 12, 16, '512 GB NVMe', 'Intel Core i5-13420H', 'Intel UHD Graphics', '16.0" FHD+ IPS', 'Chegirmada', 4.7, 143, false, false, IMAGES.honorPro],
  ['Honor MagicBook X 14 2024', 'Honor', 'Xitoy', 'Xitoy', 'Talabalar uchun', 629, 0, 16, '512 GB NVMe', 'Intel Core i5-12450H', 'Intel UHD Graphics', '14.0" FHD IPS', 'Yangi', 4.6, 168, false, false, IMAGES.honorArt],
  ['Honor MagicBook 14 Pro', 'Honor', 'Xitoy', 'Xitoy', 'Workstation', 1099, 10, 16, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 3050 4GB', '14.2" 2.5K 120Hz', 'Chegirmada', 4.7, 84, false, false, IMAGES.honorPro],
  ['Honor MagicBook V 14 Touch', 'Honor', 'Xitoy', 'Xitoy', 'Biznes', 999, 15, 16, '512 GB NVMe', 'Intel Core i7-12700H', 'NVIDIA MX550', '14.2" 2.5K 90Hz Touch', 'Open-Box Premium', 4.6, 59, false, false, IMAGES.honorArt],
  ['Honor MagicBook 16 Ryzen', 'Honor', 'Xitoy', 'Xitoy', 'Talabalar uchun', 699, 0, 16, '512 GB NVMe', 'AMD Ryzen 7 7840HS', 'AMD Radeon 780M', '16.1" FHD 144Hz', 'Yangi', 4.7, 102, false, false, IMAGES.honorHunter],

  // 18. Panasonic (8) — Origin: Yaponiya
  ['Panasonic Toughbook 55 Mk3', 'Panasonic', 'Yaponiya', 'Yaponiya', 'Biznes', 2399, 0, 32, '1 TB NVMe', 'Intel Core i7-1370P', 'Intel Iris Xe', '14.0" FHD 1000-nit Touch', 'Yangi', 4.9, 68, true, false, IMAGES.fujitsu],
  ['Panasonic Toughbook 40 Rugged', 'Panasonic', 'Yaponiya', 'Yaponiya', 'Workstation', 3699, 0, 64, '2 TB NVMe', 'Intel Core i7-1370P', 'Intel Iris Xe', '14.0" FHD 1200-nit IP66', 'Yangi', 5.0, 42, true, false, IMAGES.fujitsu],
  ['Panasonic Toughbook 33 2-in-1', 'Panasonic', 'Yaponiya', 'Yaponiya', '2-in-1', 2899, 10, 16, '512 GB NVMe', 'Intel Core i7-1270P', 'Intel Iris Xe', '12.0" QHD Detachable Touch', 'Chegirmada', 4.8, 37, false, false, IMAGES.toshiba],
  ['Panasonic Let\'s Note FV4', 'Panasonic', 'Yaponiya', 'Yaponiya', 'Biznes', 1899, 0, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '14.0" QHD 3:2 Matte', 'Yangi', 4.8, 54, true, false, IMAGES.toshiba],
  ['Panasonic Let\'s Note SR4', 'Panasonic', 'Yaponiya', 'Yaponiya', 'Ultrabook', 1749, 0, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '12.4" FHD+ (859g)', 'Yangi', 4.8, 49, true, false, IMAGES.toshiba],
  ['Panasonic Let\'s Note QR4', 'Panasonic', 'Yaponiya', 'Yaponiya', '2-in-1', 1999, 8, 16, '1 TB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '12.4" FHD+ 360° Touch', 'Chegirmada', 4.7, 31, false, false, IMAGES.toshiba],
  ['Panasonic Let\'s Note SV1', 'Panasonic', 'Yaponiya', 'Yaponiya', 'Biznes', 1399, 15, 16, '512 GB NVMe', 'Intel Core i5-1145G7', 'Intel Iris Xe', '12.1" WUXGA Matte', 'Open-Box Premium', 4.6, 62, false, false, IMAGES.fujitsu],
  ['Panasonic Toughbook FZ-55 Mk2', 'Panasonic', 'Yaponiya', 'AQSH', 'Biznes', 1999, 12, 16, '512 GB NVMe', 'Intel Core i5-1145G7', 'Intel Iris Xe', '14.0" FHD Semi-Rugged', 'Chegirmada', 4.7, 51, false, false, IMAGES.fujitsu],

  // 19. Chuwi (8) — Origin: Xitoy
  ['Chuwi CoreBook X i5-12450H', 'Chuwi', 'Xitoy', 'Xitoy', 'Talabalar uchun', 439, 10, 16, '512 GB NVMe', 'Intel Core i5-12450H', 'Intel UHD Graphics', '14.0" 2K IPS 3:2', 'Chegirmada', 4.6, 174, false, true, IMAGES.acerAspire],
  ['Chuwi CoreBook XPro 15.6', 'Chuwi', 'Xitoy', 'Xitoy', 'Talabalar uchun', 499, 0, 16, '512 GB NVMe', 'Intel Core i5-1235U', 'Intel Iris Xe', '15.6" FHD IPS', 'Yangi', 4.5, 122, true, false, IMAGES.acerAspire],
  ['Chuwi HeroBook Pro 14', 'Chuwi', 'Xitoy', 'Xitoy', 'Talabalar uchun', 319, 12, 8, '256 GB SSD', 'Intel Celeron N4020', 'Intel UHD 600', '14.1" FHD IPS', 'Chegirmada', 4.3, 198, false, false, IMAGES.surfaceGo],
  ['Chuwi GemiBook Plus 15', 'Chuwi', 'Xitoy', 'Xitoy', 'Talabalar uchun', 359, 0, 16, '512 GB SSD', 'Intel N100 (12th Gen)', 'Intel UHD Graphics', '15.6" FHD IPS', 'Yangi', 4.5, 134, true, false, IMAGES.acerAspire],
  ['Chuwi MiniBook X N100', 'Chuwi', 'Xitoy', 'Xitoy', '2-in-1', 389, 10, 12, '512 GB NVMe', 'Intel N100 (12th Gen)', 'Intel UHD Graphics', '10.51" 2K Yoga Touch', 'Chegirmada', 4.7, 156, false, false, IMAGES.surfaceGo],
  ['Chuwi LarkBook X 14', 'Chuwi', 'Xitoy', 'Xitoy', 'Ultrabook', 429, 0, 8, '256 GB SSD', 'Intel N5100', 'Intel UHD Graphics', '14.0" 2K Touch IPS', 'Yangi', 4.4, 87, false, false, IMAGES.acerAspire],
  ['Chuwi FreeBook 360 13.5', 'Chuwi', 'Xitoy', 'Xitoy', '2-in-1', 469, 8, 12, '512 GB SSD', 'Intel Core i3-1215U', 'Intel UHD Graphics', '13.5" 2.2K Touch 360°', 'Chegirmada', 4.6, 93, true, false, IMAGES.yoga],
  ['Chuwi AeroBook Pro 15', 'Chuwi', 'Xitoy', 'Xitoy', 'Biznes', 549, 0, 16, '512 GB NVMe', 'Intel Core i5-1135G7', 'Intel Iris Xe', '15.6" 4K IPS', 'Yangi', 4.5, 64, false, false, IMAGES.acerAspire],

  // 20. Alienware (8) — Origin: AQSH
  ['Alienware m18 R2 Extreme', 'Alienware', 'AQSH', 'AQSH', 'Gaming', 3799, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '18.0" QHD+ 165Hz', 'Yangi', 4.9, 98, true, true, IMAGES.alienware],
  ['Alienware m16 R2 QHD+', 'Alienware', 'AQSH', 'Xitoy', 'Gaming', 1999, 12, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4070 8GB', '16.0" QHD+ 240Hz', 'Chegirmada', 4.8, 134, true, true, IMAGES.alienware],
  ['Alienware x16 R2 Lunar Silver', 'Alienware', 'AQSH', 'AQSH', 'Gaming', 2899, 0, 32, '2 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4080 12GB', '16.0" QHD+ 240Hz', 'Yangi', 4.9, 86, true, false, IMAGES.alienware],
  ['Alienware x14 R2 Ultra-Thin', 'Alienware', 'AQSH', 'Xitoy', 'Gaming', 1699, 15, 32, '1 TB PCIe 4.0', 'Intel Core i7-13620H', 'NVIDIA RTX 4060 8GB', '14.0" QHD+ 165Hz', 'Chegirmada', 4.7, 112, false, false, IMAGES.alienware],
  ['Alienware m17 R5 AMD Advantage', 'Alienware', 'AQSH', 'AQSH', 'Gaming', 1849, 20, 32, '1 TB PCIe 4.0', 'AMD Ryzen 9 6900HX', 'AMD Radeon RX 6850M XT', '17.3" FHD 360Hz', 'Open-Box Premium', 4.7, 74, false, false, IMAGES.alienware],
  ['Alienware Area-51m R2 Desktop', 'Alienware', 'AQSH', 'AQSH', 'Workstation', 2999, 18, 64, '2 TB NVMe', 'Intel Core i9-10900K', 'NVIDIA RTX 2080 Super', '17.3" 4K UHD', 'Open-Box Premium', 4.8, 61, false, false, IMAGES.alienware],
  ['Alienware m15 R7 OLED', 'Alienware', 'AQSH', 'Xitoy', 'Gaming', 1599, 15, 16, '1 TB PCIe 4.0', 'Intel Core i7-12700H', 'NVIDIA RTX 3070 Ti 8GB', '15.6" QHD 240Hz', 'Chegirmada', 4.7, 148, false, false, IMAGES.alienware],
  ['Alienware x15 R2 Stealth', 'Alienware', 'AQSH', 'Xitoy', 'Gaming', 1749, 12, 32, '1 TB PCIe 4.0', 'Intel Core i9-12900H', 'NVIDIA RTX 3080 8GB', '15.6" QHD 240Hz', 'Chegirmada', 4.8, 89, false, false, IMAGES.alienware],

  // 21. Regional & Global National Brands ensuring 22+ Countries (21 models -> Total = 200 unique!)
  ['TUXEDO InfinityBook Pro 14 Gen9', 'TUXEDO', 'Germaniya', 'Germaniya', 'Ultrabook', 1399, 0, 32, '1 TB PCIe 4.0', 'AMD Ryzen 7 8845HS', 'AMD Radeon 780M', '14.0" 3K 120Hz', 'Yangi', 4.9, 64, true, false, IMAGES.asusZenbook],
  ['Schenker XMG NEO 16 (E24)', 'Schenker XMG', 'Germaniya', 'Germaniya', 'Gaming', 3199, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '16.0" WQXGA 240Hz Oasis', 'Yangi', 4.9, 53, true, false, IMAGES.gamingRgb],
  ['Monster Tulpar T7 V25.1', 'Monster', 'Turkiya', 'Turkiya', 'Gaming', 1549, 10, 32, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4070 8GB', '17.3" FHD 144Hz', 'Chegirmada', 4.7, 138, true, false, IMAGES.msiGaming],
  ['Monster Semruk S7 V9.2', 'Monster', 'Turkiya', 'Turkiya', 'Gaming', 3499, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4090 16GB', '17.0" QHD+ 240Hz', 'Yangi', 4.9, 44, true, false, IMAGES.gamingRgb],
  ['Star Labs StarBook Mk VII', 'Star Labs', 'Buyuk Britaniya', 'Buyuk Britaniya', 'Ultrabook', 1149, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155H', 'Intel Arc Graphics', '14.0" 2.2K Matte', 'Yangi', 4.8, 52, true, false, IMAGES.thinkpad],
  ['Eurocom Nightsky ARX315', 'Eurocom', 'Kanada', 'Kanada', 'Workstation', 2699, 0, 64, '2 TB PCIe 4.0', 'AMD Ryzen 9 7945HX', 'NVIDIA RTX 4070 8GB', '15.6" QHD 165Hz', 'Yangi', 4.8, 36, true, false, IMAGES.razerBlade],
  ['Thomson NEO Z3 Carbon', 'Thomson', 'Fransiya', 'Fransiya', 'Ultrabook', 799, 12, 16, '512 GB NVMe', 'Intel Core i5-1335U', 'Intel Iris Xe', '14.0" FHD IPS', 'Chegirmada', 4.5, 61, false, false, IMAGES.surfaceLaptop],
  ['Dream Machines RG4070-17PL', 'Dream Machines', 'Polsha', 'Polsha', 'Gaming', 1699, 10, 32, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4070 8GB', '17.3" QHD 240Hz', 'Chegirmada', 4.8, 78, true, false, IMAGES.msiGaming],
  ['Aftershock Vapor 15 Pro', 'Aftershock', 'Singapur', 'Singapur', 'Gaming', 1849, 0, 32, '1 TB PCIe 4.0', 'Intel Core i7-13700H', 'NVIDIA RTX 4070 8GB', '15.6" QHD 240Hz', 'Yangi', 4.8, 84, false, false, IMAGES.razerBlade],
  ['Illegear Onyx G Pro', 'Illegear', 'Malayziya', 'Malayziya', 'Gaming', 1599, 8, 32, '1 TB PCIe 4.0', 'AMD Ryzen 7 8845HS', 'NVIDIA RTX 4060 8GB', '16.0" QHD+ 240Hz', 'Chegirmada', 4.7, 69, true, false, IMAGES.asusRog],
  ['Metabox Alpha-SR 16', 'Metabox', 'Avstraliya', 'Avstraliya', 'Gaming', 1499, 0, 16, '1 TB PCIe 4.0', 'Intel Core i7-14700HX', 'NVIDIA RTX 4060 8GB', '16.0" WQXGA 165Hz', 'Yangi', 4.7, 54, false, false, IMAGES.hpVictus],
  ['Prime Computer PrimeBook Pro', 'Prime Computer', 'Shveytsariya', 'Shveytsariya', 'Biznes', 1799, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 7 155U', 'Intel Graphics', '14.0" Fanless Aluminum', 'Yangi', 4.9, 41, true, false, IMAGES.macbookSilver],
  ['SiComputer Activa Mobile 15', 'SiComputer', 'Italiya', 'Italiya', 'Biznes', 999, 10, 16, '512 GB NVMe', 'Intel Core i5-1340P', 'Intel Iris Xe', '15.6" FHD IPS', 'Chegirmada', 4.6, 47, false, false, IMAGES.acerAspire],
  ['Positivo Vision R15M', 'Positivo', 'Braziliya', 'Braziliya', 'Talabalar uchun', 569, 12, 16, '512 GB NVMe', 'AMD Ryzen 7 5700U', 'AMD Radeon Graphics', '15.6" FHD IPS', 'Chegirmada', 4.5, 93, false, false, IMAGES.acerAspire],
  ['BTO X-Book 16 Studio', 'BTO', 'Niderlandiya', 'Niderlandiya', 'Workstation', 2199, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4070 8GB', '16.0" QHD+ 240Hz', 'Yangi', 4.8, 38, true, false, IMAGES.dellXps15],
  ['Umax VisionBook 15Wg', 'Umax', 'Chexiya', 'Chexiya', 'Talabalar uchun', 499, 10, 16, '512 GB NVMe', 'Intel Core i5-1235U', 'Intel Iris Xe', '15.6" FHD IPS', 'Chegirmada', 4.5, 56, false, false, IMAGES.toshiba],
  ['Lava Helium ProBook 14', 'Lava', 'Hindiston', 'Hindiston', 'Talabalar uchun', 449, 0, 16, '512 GB NVMe', 'Intel Core i5-1235U', 'Intel Iris Xe', '14.0" FHD IPS', 'Yangi', 4.4, 82, false, false, IMAGES.acerAspire],
  ['Taurus NordicBook Pro 16', 'Taurus', 'Shvetsiya', 'Shvetsiya', 'Workstation', 1949, 0, 32, '1 TB PCIe 4.0', 'Intel Core Ultra 9 185H', 'NVIDIA RTX 4060 8GB', '16.0" 2.5K 165Hz', 'Yangi', 4.8, 45, true, false, IMAGES.lgGramPro],
  ['Dough Eve V Pro 2-in-1', 'Dough', 'Finlandiya', 'Finlandiya', '2-in-1', 1299, 12, 16, '512 GB PCIe 4.0', 'Intel Core i7-1360P', 'Intel Iris Xe', '13.4" 4K+ IGZO Touch', 'Chegirmada', 4.7, 51, false, false, IMAGES.surfaceGo],
  ['TUXEDO Stellaris 16 Gen6', 'TUXEDO', 'Germaniya', 'Germaniya', 'Gaming', 2699, 0, 64, '2 TB PCIe 4.0', 'Intel Core i9-14900HX', 'NVIDIA RTX 4080 12GB', '16.0" WQXGA 240Hz', 'Yangi', 4.9, 49, true, false, IMAGES.gamingRgb],
  ['Thomson Zen Pro 15 OLED', 'Thomson', 'Fransiya', 'Fransiya', 'Biznes', 949, 0, 16, '1 TB PCIe 4.0', 'AMD Ryzen 7 7735U', 'AMD Radeon 680M', '15.6" FHD OLED', 'Yangi', 4.6, 42, true, false, IMAGES.huaweiMate]
];

const CORE_BRANDS = [
  'Apple MacBook', 'ASUS', 'Acer', 'HP', 'Lenovo', 'Dell', 'MSI', 'Samsung',
  'Huawei', 'Microsoft Surface', 'Razer', 'Gigabyte', 'Toshiba', 'LG',
  'Fujitsu', 'Xiaomi', 'Honor', 'Panasonic', 'Chuwi', 'Alienware'
];

// Build structured NOTEBOOKS array with persisted user ratings merged in
function loadSavedRatings() {
  try {
    return JSON.parse(localStorage.getItem('notebookshop_ratings') || '{}');
  } catch {
    return {};
  }
}

const savedRatingsMap = loadSavedRatings();

const NOTEBOOKS = RAW_CATALOG.map((item, idx) => {
  const [
    name, brand, brandOrigin, country, category,
    priceUSD, discountPct, ram, ssd, cpu, gpu, screen,
    condition, baseRating, baseReviews, isNew, isBestseller, image
  ] = item;

  const id = idx + 1;
  const finalPriceUSD = discountPct > 0
    ? Math.round(priceUSD * (1 - discountPct / 100))
    : priceUSD;

  const userRating = savedRatingsMap[id];
  const rating = userRating ? Number(userRating.avg.toFixed(1)) : baseRating;
  const reviews = userRating ? userRating.count : baseReviews;

  return {
    id,
    name,
    brand,
    brandOrigin,
    country,
    category,
    originalPriceUSD: priceUSD,
    priceUSD: finalPriceUSD,
    discountPct,
    ram,
    ssd,
    cpu,
    gpu,
    screen,
    condition,
    rating,
    reviews,
    isNew,
    isBestseller,
    image
  };
});

// ============================================================
// Application State
// ============================================================
const state = {
  theme: localStorage.getItem('notebookshop_theme') || 'dark',
  cart: loadJSON('notebookshop_cart', []),
  wishlist: loadJSON('notebookshop_wishlist', []),
  compare: loadJSON('notebookshop_compare', []),
  user: loadJSON('notebookshop_user', null),
  promoApplied: localStorage.getItem('notebookshop_promo') === 'NOTEBOOK10',
  viewMode: 'grid',
  page: 1,
  perPage: 24,
  filters: {
    search: '',
    brand: 'all',
    country: 'all',
    category: 'all',
    ram: 'all',
    cpu: 'all',
    price: 'all',
    condition: 'all',
    sort: 'featured'
  }
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// ============================================================
// Formatting Helpers
// ============================================================
function formatUSD(amount) {
  return '$' + Number(amount).toLocaleString('en-US');
}

function formatUZS(usdAmount) {
  const uzs = Math.round(usdAmount * USD_TO_UZS);
  return uzs.toLocaleString('ru-RU') + ' so‘m';
}

function renderStarsHTML(rating) {
  let html = '';
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;
  for (let i = 1; i <= 5; i++) {
    if (i <= full) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (i === full + 1 && half) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star"></i>';
    }
  }
  return html;
}

// ============================================================
// Toast Notifications
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = '0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

// ============================================================
// Theme Management
// ============================================================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('notebookshop_theme', theme);
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

// ============================================================
// Hero Carousel
// ============================================================
function initHeroCarousel() {
  // Set crisp verified images on hero slides with fallback
  const heroImages = [
    [IMAGES.asusZenbook, 'ASUS', 'Zenbook S 16 OLED'],
    [IMAGES.asusRog, 'ASUS ROG', 'Strix SCAR 18'],
    [IMAGES.macbookPro, 'Apple MacBook', 'MacBook Pro 16 M4 Max'],
    [IMAGES.dellXps15, 'Dell', 'XPS 15 OLED'],
    [IMAGES.thinkpad, 'Lenovo', 'ThinkPad X1 Carbon']
  ];
  heroImages.forEach(([src, brand, model], i) => {
    const img = document.getElementById(`hero-img-${i}`);
    if (img) {
      img.src = src;
      img.onerror = () => { img.src = getFallbackSvg(brand, model); };
    }
  });

  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const dotsWrap = document.getElementById('carousel-dots');
  const progressBar = document.getElementById('carousel-progress-bar');
  const carouselEl = document.getElementById('hero-carousel');
  let current = 0;
  let timer = null;
  let paused = false;
  const DURATION = 5500;

  dotsWrap.innerHTML = slides.map((_, idx) =>
    `<button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="${idx + 1}-slayd"></button>`
  ).join('');

  const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));

  function restartProgress() {
    if (!progressBar) return;
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${DURATION}ms linear`;
        progressBar.style.width = '100%';
      });
    });
  }

  function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    restartProgress();
  }

  function startAuto() {
    clearInterval(timer);
    restartProgress();
    timer = setInterval(() => {
      if (!paused) goToSlide(current + 1);
    }, DURATION);
  }

  document.getElementById('carousel-prev').addEventListener('click', () => {
    goToSlide(current - 1);
    startAuto();
  });

  document.getElementById('carousel-next').addEventListener('click', () => {
    goToSlide(current + 1);
    startAuto();
  });

  dotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.carousel-dot');
    if (!btn) return;
    goToSlide(Number(btn.dataset.index));
    startAuto();
  });

  carouselEl.addEventListener('mouseenter', () => { paused = true; });
  carouselEl.addEventListener('mouseleave', () => { paused = false; });

  // Hero CTA filter buttons
  document.querySelectorAll('.hero-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      resetAllFilters(false);
      const type = btn.dataset.filterType;
      const val = btn.dataset.filterValue;
      if (type === 'category') {
        state.filters.category = val;
      } else if (type === 'brand') {
        state.filters.brand = val;
      } else if (type === 'discount') {
        state.filters.condition = 'Chegirmada';
      } else if (type === 'new') {
        state.filters.sort = 'newest';
      }
      syncFilterInputs();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  startAuto();
}

// ============================================================
// Brands & Countries Sections + Select Population
// ============================================================
function initBrandsAndCountries() {
  const brandsGrid = document.getElementById('brands-grid');
  const countriesGrid = document.getElementById('countries-grid');
  const brandSelect = document.getElementById('filter-brand');
  const countrySelect = document.getElementById('filter-country');

  // Count per brand & origin
  const brandMeta = new Map();
  const countryCount = new Map();

  NOTEBOOKS.forEach(nb => {
    if (!brandMeta.has(nb.brand)) {
      brandMeta.set(nb.brand, { origin: nb.brandOrigin, count: 0 });
    }
    brandMeta.get(nb.brand).count++;
    const nbCountries = new Set([nb.country, nb.brandOrigin]);
    nbCountries.forEach(c => {
      countryCount.set(c, (countryCount.get(c) || 0) + 1);
    });
  });

  // Sort brands: 20 core brands first, then additional national brands
  const allBrands = Array.from(brandMeta.keys()).sort((a, b) => {
    const ia = CORE_BRANDS.indexOf(a);
    const ib = CORE_BRANDS.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

  // Render Brand Cards (show 20 core + any extra)
  brandsGrid.innerHTML = allBrands.map(b => {
    const info = brandMeta.get(b);
    const flag = COUNTRY_FLAGS[info.origin] || '🌐';
    const initials = b.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `
      <button type="button" class="brand-card" data-brand="${b}">
        <span class="brand-badge">${initials}</span>
        <strong>${b}</strong>
        <small>${flag} ${info.origin} • ${info.count} ta</small>
      </button>
    `;
  }).join('');

  brandSelect.innerHTML = `<option value="all">Barcha brendlar (${allBrands.length})</option>` +
    allBrands.map(b => `<option value="${b}">${b} (${brandMeta.get(b).count})</option>`).join('');

  // Render Countries (22+ countries)
  const sortedCountries = Array.from(countryCount.entries()).sort((a, b) => b[1] - a[1]);

  countriesGrid.innerHTML = sortedCountries.map(([c, count]) => `
    <button type="button" class="country-chip" data-country="${c}">
      <span class="country-left">
        <span class="country-flag">${COUNTRY_FLAGS[c] || '🌍'}</span>
        <span class="country-name">${c}</span>
      </span>
      <span class="country-count">${count}</span>
    </button>
  `).join('');

  countrySelect.innerHTML = `<option value="all">Barcha davlatlar (${sortedCountries.length})</option>` +
    sortedCountries.map(([c, count]) => `<option value="${c}">${COUNTRY_FLAGS[c] || ''} ${c} (${count})</option>`).join('');

  // Update stats strip
  document.getElementById('stat-total-products').textContent = NOTEBOOKS.length;
  document.getElementById('stat-total-countries').textContent = sortedCountries.length;
  document.getElementById('stat-total-brands').textContent = allBrands.length;

  // Click events
  brandsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.brand-card');
    if (!card) return;
    const b = card.dataset.brand;
    state.filters.brand = state.filters.brand === b ? 'all' : b;
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  countriesGrid.addEventListener('click', (e) => {
    const chip = e.target.closest('.country-chip');
    if (!chip) return;
    const c = chip.dataset.country;
    state.filters.country = state.filters.country === c ? 'all' : c;
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('reset-brand-filter').addEventListener('click', () => {
    state.filters.brand = 'all';
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('reset-country-filter').addEventListener('click', () => {
    state.filters.country = 'all';
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================
// Product Card Builder
// ============================================================
function createProductCardHTML(nb) {
  const isWish = state.wishlist.includes(nb.id);
  const isComp = state.compare.includes(nb.id);
  const flag = COUNTRY_FLAGS[nb.brandOrigin] || '🌐';
  const madeFlag = COUNTRY_FLAGS[nb.country] || '🌐';
  const fallback = getFallbackSvg(nb.brand, nb.name);

  let badgesHTML = '';
  if (nb.discountPct > 0) {
    badgesHTML += `<span class="card-badge badge-discount">-${nb.discountPct}%</span>`;
  }
  if (nb.isNew) {
    badgesHTML += `<span class="card-badge badge-new">Yangi</span>`;
  } else if (nb.isBestseller) {
    badgesHTML += `<span class="card-badge badge-hit">Xit</span>`;
  }
  if (nb.condition === 'Open-Box Premium') {
    badgesHTML += `<span class="card-badge badge-openbox">Open-Box</span>`;
  }

  return `
    <article class="product-card" data-id="${nb.id}">
      <div class="product-image-frame">
        <div class="card-badges">${badgesHTML}</div>
        <div class="card-floating-actions">
          <button type="button" class="card-action-icon ${isWish ? 'wishlist-active' : ''}" data-action="wishlist" data-id="${nb.id}" title="Sevimlilarga qo‘shish" aria-label="Sevimlilarga qo‘shish">
            <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button type="button" class="card-action-icon ${isComp ? 'active' : ''}" data-action="compare" data-id="${nb.id}" title="Taqqoslash" aria-label="Taqqoslashga qo‘shish">
            <i class="fa-solid fa-scale-balanced"></i>
          </button>
          <button type="button" class="card-action-icon" data-action="detail" data-id="${nb.id}" title="Tezkor ko‘rish" aria-label="Batafsil ko‘rish">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
        <img src="${nb.image}" alt="${nb.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'" />
      </div>

      <div class="product-body">
        <div class="product-meta-top">
          <span class="brand-pill">${nb.brand}</span>
          <span class="origin-pill" title="Brend vatani: ${nb.brandOrigin} | Davlat: ${nb.country}">
            ${flag} ${nb.brandOrigin}${nb.country !== nb.brandOrigin ? ` • ${madeFlag} ${nb.country}` : ''}
          </span>
        </div>

        <h3 class="product-title" data-action="detail" data-id="${nb.id}">${nb.name}</h3>

        <div class="product-rating">
          <span class="stars">${renderStarsHTML(nb.rating)}</span>
          <span class="rating-val">${nb.rating.toFixed(1)}</span>
          <span class="rating-count">(${nb.reviews} ta baho)</span>
        </div>

        <div class="specs-mini-grid">
          <span class="spec-chip" title="${nb.cpu}"><i class="fa-solid fa-microchip"></i> ${nb.cpu}</span>
          <span class="spec-chip" title="${nb.gpu}"><i class="fa-solid fa-display"></i> ${nb.gpu}</span>
          <span class="spec-chip"><i class="fa-solid fa-memory"></i> ${nb.ram} GB RAM</span>
          <span class="spec-chip"><i class="fa-solid fa-hard-drive"></i> ${nb.ssd}</span>
        </div>

        <div class="product-condition-line">
          <span>Ekran: <strong>${nb.screen}</strong></span>
          <span>Holati: <strong>${nb.condition}</strong></span>
        </div>

        <div class="product-price-box">
          <div class="price-row">
            <span class="price-usd">${formatUSD(nb.priceUSD)}</span>
            ${nb.discountPct > 0 ? `<span class="price-old">${formatUSD(nb.originalPriceUSD)}</span>` : ''}
          </div>
          <div class="price-uzs">${formatUZS(nb.priceUSD)}</div>
        </div>

        <div class="product-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${nb.id}">
            <i class="fa-solid fa-cart-plus"></i> Savatchaga
          </button>
          <button type="button" class="btn btn-outline btn-sm" data-action="detail" data-id="${nb.id}">
            Batafsil
          </button>
        </div>
      </div>
    </article>
  `;
}

// 3D Tilt effect on hover for product cards
function attach3DTilt(container) {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  container.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 9;
      const rotateX = ((0.5 - (y / rect.height))) * 9;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============================================================
// Showcases (Bestsellers, New Arrivals, Deals)
// ============================================================
function renderShowcases() {
  const bestsellers = NOTEBOOKS.filter(n => n.isBestseller).slice(0, 4);
  const newArrivals = NOTEBOOKS.filter(n => n.isNew).slice(0, 4);
  const deals = NOTEBOOKS.filter(n => n.discountPct >= 15).slice(0, 4);

  const bGrid = document.getElementById('bestsellers-grid');
  const nGrid = document.getElementById('new-arrivals-grid');
  const dGrid = document.getElementById('deals-grid');

  bGrid.innerHTML = bestsellers.map(createProductCardHTML).join('');
  nGrid.innerHTML = newArrivals.map(createProductCardHTML).join('');
  dGrid.innerHTML = deals.map(createProductCardHTML).join('');

  attach3DTilt(bGrid);
  attach3DTilt(nGrid);
  attach3DTilt(dGrid);
}

// Live Deals Countdown
function initCountdown() {
  const end = Date.now() + ((3 * 24 + 14) * 3600 + 45 * 60 + 30) * 1000;
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}

// ============================================================
// Catalog Filtering, Sorting & Pagination
// ============================================================
function getFilteredProducts() {
  const f = state.filters;
  const q = f.search.trim().toLowerCase();

  let list = NOTEBOOKS.filter(nb => {
    if (q) {
      const hay = `${nb.name} ${nb.brand} ${nb.brandOrigin} ${nb.country} ${nb.cpu} ${nb.gpu} ${nb.category} ${nb.ram}gb`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.brand !== 'all' && nb.brand !== f.brand) return false;
    if (f.country !== 'all' && nb.country !== f.country && nb.brandOrigin !== f.country) return false;
    if (f.category !== 'all' && nb.category !== f.category) return false;
    if (f.condition !== 'all' && nb.condition !== f.condition) return false;

    if (f.ram !== 'all') {
      const targetRam = Number(f.ram);
      if (targetRam === 64) {
        if (nb.ram < 64) return false;
      } else if (nb.ram !== targetRam) {
        return false;
      }
    }

    if (f.cpu !== 'all') {
      if (f.cpu === 'AMD Ryzen 9') {
        if (!nb.cpu.includes('Ryzen 9')) return false;
      } else if (!nb.cpu.toLowerCase().includes(f.cpu.toLowerCase())) {
        return false;
      }
    }

    if (f.price !== 'all') {
      const [minP, maxP] = f.price.split('-').map(Number);
      if (nb.priceUSD < minP || nb.priceUSD > maxP) return false;
    }

    return true;
  });

  switch (f.sort) {
    case 'price-asc':
      list.sort((a, b) => a.priceUSD - b.priceUSD);
      break;
    case 'price-desc':
      list.sort((a, b) => b.priceUSD - a.priceUSD);
      break;
    case 'rating-desc':
      list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case 'newest':
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
      break;
    default:
      list.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller) || b.rating - a.rating);
      break;
  }

  return list;
}

function renderActiveFilterTags() {
  const wrap = document.getElementById('active-filters');
  const f = state.filters;
  const tags = [];

  if (f.search) tags.push({ key: 'search', label: `Qidiruv: "${f.search}"` });
  if (f.brand !== 'all') tags.push({ key: 'brand', label: `Brend: ${f.brand}` });
  if (f.country !== 'all') tags.push({ key: 'country', label: `Davlat: ${f.country}` });
  if (f.category !== 'all') tags.push({ key: 'category', label: `Tur: ${f.category}` });
  if (f.ram !== 'all') tags.push({ key: 'ram', label: `RAM: ${f.ram} GB` });
  if (f.cpu !== 'all') tags.push({ key: 'cpu', label: `CPU: ${f.cpu}` });
  if (f.price !== 'all') tags.push({ key: 'price', label: `Narx: $${f.price.replace('-', ' - $')}` });
  if (f.condition !== 'all') tags.push({ key: 'condition', label: `Holat: ${f.condition}` });

  wrap.innerHTML = tags.map(t => `
    <span class="filter-tag">
      ${t.label}
      <button type="button" data-clear-filter="${t.key}" aria-label="O‘chirish"><i class="fa-solid fa-xmark"></i></button>
    </span>
  `).join('');

  // Highlight active brand & country chips in showcase sections
  document.querySelectorAll('.brand-card').forEach(c => {
    c.classList.toggle('active', c.dataset.brand === f.brand);
  });
  document.querySelectorAll('.country-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.country === f.country);
  });
  document.querySelectorAll('.cat-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.category === f.category);
  });
}

function renderPagination(totalItems) {
  const pagWrap = document.getElementById('pagination');
  const totalPages = Math.ceil(totalItems / state.perPage);
  if (totalPages <= 1) {
    pagWrap.innerHTML = '';
    return;
  }

  let html = `<button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-left"></i></button>`;

  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - state.page) <= 1) {
      html += `<button type="button" class="page-btn ${p === state.page ? 'active' : ''}" data-page="${p}">${p}</button>`;
    } else if (Math.abs(p - state.page) === 2) {
      html += `<span class="page-dots">...</span>`;
    }
  }

  html += `<button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page === totalPages ? 'disabled' : ''}><i class="fa-solid fa-chevron-right"></i></button>`;
  pagWrap.innerHTML = html;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / state.perPage));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * state.perPage;
  const pageItems = filtered.slice(start, start + state.perPage);

  const grid = document.getElementById('products-grid');
  const emptyEl = document.getElementById('catalog-empty');
  const counterEl = document.getElementById('results-counter');

  grid.classList.toggle('list-view', state.viewMode === 'list');

  if (total === 0) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    counterEl.textContent = `0 ta notebook topildi`;
  } else {
    emptyEl.classList.add('hidden');
    grid.innerHTML = pageItems.map(createProductCardHTML).join('');
    attach3DTilt(grid);
    const showingEnd = Math.min(start + pageItems.length, total);
    counterEl.textContent = `${NOTEBOOKS.length} ta mahsulotdan ${start + 1}–${showingEnd} (jami mos: ${total})`;
  }

  renderActiveFilterTags();
  renderPagination(total);
}

function syncFilterInputs() {
  document.getElementById('filter-search').value = state.filters.search;
  document.getElementById('nav-search-input').value = state.filters.search;
  document.getElementById('mobile-search-input').value = state.filters.search;
  document.getElementById('nav-search-clear').classList.toggle('hidden', !state.filters.search);
  document.getElementById('filter-brand').value = state.filters.brand;
  document.getElementById('filter-country').value = state.filters.country;
  document.getElementById('filter-ram').value = state.filters.ram;
  document.getElementById('filter-cpu').value = state.filters.cpu;
  document.getElementById('filter-price').value = state.filters.price;
  document.getElementById('filter-condition').value = state.filters.condition;
  document.getElementById('filter-sort').value = state.filters.sort;
}

function resetAllFilters(shouldRender = true) {
  state.filters = {
    search: '',
    brand: 'all',
    country: 'all',
    category: 'all',
    ram: 'all',
    cpu: 'all',
    price: 'all',
    condition: 'all',
    sort: 'featured'
  };
  state.page = 1;
  syncFilterInputs();
  if (shouldRender) renderCatalog();
}

// ============================================================
// Cart, Wishlist, Compare Logic (with LocalStorage)
// ============================================================
function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const nb = NOTEBOOKS.find(p => p.id === item.id);
    return nb ? sum + nb.priceUSD * item.qty : sum;
  }, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total };
}

function updateBadges() {
  const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);
  document.getElementById('cart-count').textContent = totalQty;
  document.getElementById('drawer-cart-count').textContent = totalQty;
  document.getElementById('wishlist-count').textContent = state.wishlist.length;
  document.getElementById('drawer-wishlist-count').textContent = state.wishlist.length;
  document.getElementById('compare-count').textContent = state.compare.length;
}

function addToCart(id) {
  const nb = NOTEBOOKS.find(p => p.id === id);
  if (!nb) return;
  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveJSON('notebookshop_cart', state.cart);
  renderCart();
  updateBadges();
  showToast(`"${nb.name}" savatchaga qo‘shildi!`, 'success');
}

function updateCartQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== id);
  }
  saveJSON('notebookshop_cart', state.cart);
  renderCart();
  updateBadges();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveJSON('notebookshop_cart', state.cart);
  renderCart();
  updateBadges();
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-footer');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <i class="fa-solid fa-cart-arrow-down"></i>
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Katalogdan o‘zingizga yoqqan notebookni tanlab savatchaga qo‘shing.</p>
        <button type="button" class="btn btn-primary btn-sm" id="empty-cart-browse">Katalogga o‘tish</button>
      </div>
    `;
    footer.classList.add('hidden');
    const browseBtn = document.getElementById('empty-cart-browse');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => {
        closeAllDrawers();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  footer.classList.remove('hidden');
  container.innerHTML = state.cart.map(item => {
    const nb = NOTEBOOKS.find(p => p.id === item.id);
    if (!nb) return '';
    return `
      <div class="cart-item">
        <img src="${nb.image}" alt="${nb.name}" onerror="this.onerror=null;this.src='${getFallbackSvg(nb.brand, nb.name)}'" />
        <div class="cart-item-info">
          <h4>${nb.name}</h4>
          <div class="cart-item-price">${formatUSD(nb.priceUSD * item.qty)} <small style="color:var(--text-muted);font-weight:400;">(${formatUZS(nb.priceUSD * item.qty)})</small></div>
          <div class="cart-item-controls">
            <div class="qty-control">
              <button type="button" data-cart-qty="${nb.id}" data-delta="-1" aria-label="Kamaytirish">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-qty="${nb.id}" data-delta="1" aria-label="Oshirish">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-remove="${nb.id}" aria-label="O‘chirish">
              <i class="fa-solid fa-trash-can"></i> O‘chirish
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const { subtotal, discount, total } = getCartTotals();
  document.getElementById('cart-subtotal-usd').textContent = formatUSD(subtotal);
  document.getElementById('cart-discount-row').classList.toggle('hidden', !state.promoApplied);
  document.getElementById('cart-discount-usd').textContent = '-' + formatUSD(discount);
  document.getElementById('cart-total-usd').textContent = formatUSD(total);
  document.getElementById('cart-total-uzs').textContent = formatUZS(total);
}

function toggleWishlist(id) {
  const nb = NOTEBOOKS.find(p => p.id === id);
  if (!nb) return;
  const idx = state.wishlist.indexOf(id);
  if (idx === -1) {
    state.wishlist.push(id);
    showToast(`"${nb.name}" sevimlilarga qo‘shildi`, 'success');
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`"${nb.name}" sevimlilardan olib tashlandi`, 'info');
  }
  saveJSON('notebookshop_wishlist', state.wishlist);
  updateBadges();
  renderWishlist();
  renderCatalog();
  renderShowcases();
}

function renderWishlist() {
  const container = document.getElementById('wishlist-items-container');
  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <i class="fa-regular fa-heart"></i>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Yoqtirgan notebooklaringizdagi yurakcha belgisini bosing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist.map(id => {
    const nb = NOTEBOOKS.find(p => p.id === id);
    if (!nb) return '';
    return `
      <div class="cart-item">
        <img src="${nb.image}" alt="${nb.name}" onerror="this.onerror=null;this.src='${getFallbackSvg(nb.brand, nb.name)}'" />
        <div class="cart-item-info">
          <h4>${nb.name}</h4>
          <div class="cart-item-price">${formatUSD(nb.priceUSD)} • ${formatUZS(nb.priceUSD)}</div>
          <div class="cart-item-controls">
            <button type="button" class="btn btn-primary btn-sm" data-wish-to-cart="${nb.id}">
              <i class="fa-solid fa-cart-plus"></i> Savatchaga
            </button>
            <button type="button" class="remove-item-btn" data-wish-remove="${nb.id}">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleCompare(id) {
  const nb = NOTEBOOKS.find(p => p.id === id);
  if (!nb) return;
  const idx = state.compare.indexOf(id);
  if (idx === -1) {
    if (state.compare.length >= 4) {
      showToast('Taqqoslash uchun eng ko‘pi 4 ta notebook tanlash mumkin', 'error');
      return;
    }
    state.compare.push(id);
    showToast(`"${nb.name}" taqqoslash ro‘yxatiga qo‘shildi`, 'success');
  } else {
    state.compare.splice(idx, 1);
    showToast(`"${nb.name}" taqqoslashdan olib tashlandi`, 'info');
  }
  saveJSON('notebookshop_compare', state.compare);
  updateBadges();
  renderCatalog();
  renderShowcases();
}

function openCompareModal() {
  const body = document.getElementById('compare-modal-body');
  const items = state.compare.map(id => NOTEBOOKS.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-scale-balanced"></i></div>
        <h3>Taqqoslash ro‘yxati bo‘sh</h3>
        <p>Kartalardagi tarozi belgisini bosib 2 tadan 4 tagacha notebookni taqqoslang.</p>
      </div>
    `;
  } else {
    body.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Xususiyatlar</th>
              ${items.map(nb => `
                <td>
                  <div class="compare-head-card">
                    <img src="${nb.image}" alt="${nb.name}" onerror="this.onerror=null;this.src='${getFallbackSvg(nb.brand, nb.name)}'" />
                    <div><strong>${nb.name}</strong></div>
                  </div>
                </td>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><th>Brend va Vatani</th>${items.map(nb => `<td>${nb.brand} (${COUNTRY_FLAGS[nb.brandOrigin] || ''} ${nb.brandOrigin})</td>`).join('')}</tr>
            <tr><th>Davlat</th>${items.map(nb => `<td>${COUNTRY_FLAGS[nb.country] || ''} ${nb.country}</td>`).join('')}</tr>
            <tr><th>Narxi (USD / So‘m)</th>${items.map(nb => `<td><strong>${formatUSD(nb.priceUSD)}</strong><br><small style="color:var(--accent)">${formatUZS(nb.priceUSD)}</small></td>`).join('')}</tr>
            <tr><th>Protsessor</th>${items.map(nb => `<td>${nb.cpu}</td>`).join('')}</tr>
            <tr><th>Videokarta</th>${items.map(nb => `<td>${nb.gpu}</td>`).join('')}</tr>
            <tr><th>RAM xotira</th>${items.map(nb => `<td><strong>${nb.ram} GB</strong></td>`).join('')}</tr>
            <tr><th>SSD xotira</th>${items.map(nb => `<td>${nb.ssd}</td>`).join('')}</tr>
            <tr><th>Ekran</th>${items.map(nb => `<td>${nb.screen}</td>`).join('')}</tr>
            <tr><th>Holati</th>${items.map(nb => `<td>${nb.condition}</td>`).join('')}</tr>
            <tr><th>Reyting</th>${items.map(nb => `<td><span class="stars">${renderStarsHTML(nb.rating)}</span> ${nb.rating.toFixed(1)}</td>`).join('')}</tr>
            <tr>
              <th>Amallar</th>
              ${items.map(nb => `
                <td>
                  <button type="button" class="btn btn-primary btn-sm" onclick="addToCart(${nb.id})">Savatchaga</button>
                </td>
              `).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
  openModal('compare-modal');
}

// ============================================================
// Product Detail Modal & Interactive Rating
// ============================================================
function openProductModal(id) {
  const nb = NOTEBOOKS.find(p => p.id === id);
  if (!nb) return;
  const body = document.getElementById('product-modal-body');
  const flag = COUNTRY_FLAGS[nb.brandOrigin] || '🌐';
  const madeFlag = COUNTRY_FLAGS[nb.country] || '🌐';
  const isWish = state.wishlist.includes(nb.id);

  body.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-image-frame">
          <img src="${nb.image}" alt="${nb.name}" onerror="this.onerror=null;this.src='${getFallbackSvg(nb.brand, nb.name)}'" />
        </div>
        <div class="rate-widget">
          <strong>Ushbu notebookka reyting bering:</strong>
          <div class="rate-stars-input" id="modal-rate-stars">
            ${[1, 2, 3, 4, 5].map(s => `<button type="button" class="rate-star-btn" data-star="${s}" aria-label="${s} yulduz"><i class="fa-solid fa-star"></i></button>`).join('')}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="submit-rating-btn" disabled>Bahoni saqlash</button>
        </div>
      </div>

      <div>
        <div class="product-meta-top" style="margin-bottom:10px;">
          <span class="brand-pill">${nb.brand}</span>
          <span class="origin-pill">Brend vatani: ${flag} ${nb.brandOrigin} | Mintaqa: ${madeFlag} ${nb.country}</span>
        </div>
        <h2 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:8px;">${nb.name}</h2>
        <div class="product-rating" style="margin-bottom:14px;">
          <span class="stars">${renderStarsHTML(nb.rating)}</span>
          <span class="rating-val" id="detail-rating-val">${nb.rating.toFixed(1)}</span>
          <span class="rating-count" id="detail-rating-count">(${nb.reviews} ta mijoz bahosi)</span>
        </div>

        <div class="price-row" style="margin-bottom:4px;">
          <span class="price-usd" style="font-size:1.8rem;">${formatUSD(nb.priceUSD)}</span>
          ${nb.discountPct > 0 ? `<span class="price-old">${formatUSD(nb.originalPriceUSD)}</span><span class="card-badge badge-discount">-${nb.discountPct}%</span>` : ''}
        </div>
        <div class="price-uzs" style="font-size:1rem;margin-bottom:16px;">${formatUZS(nb.priceUSD)}</div>

        <div class="detail-specs-table">
          <div class="detail-spec-item"><span>Protsessor</span><strong>${nb.cpu}</strong></div>
          <div class="detail-spec-item"><span>Videokarta</span><strong>${nb.gpu}</strong></div>
          <div class="detail-spec-item"><span>Tezkor xotira (RAM)</span><strong>${nb.ram} GB</strong></div>
          <div class="detail-spec-item"><span>Doimiy xotira (SSD)</span><strong>${nb.ssd}</strong></div>
          <div class="detail-spec-item"><span>Ekran o‘lchami</span><strong>${nb.screen}</strong></div>
          <div class="detail-spec-item"><span>Holati va Kafolat</span><strong>${nb.condition} • 12 oy</strong></div>
          <div class="detail-spec-item"><span>Brend vatani</span><strong>${flag} ${nb.brandOrigin}</strong></div>
          <div class="detail-spec-item"><span>Kategoriya</span><strong>${nb.category}</strong></div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;">
          <button type="button" class="btn btn-primary btn-lg" style="flex:1;" id="detail-add-cart">
            <i class="fa-solid fa-cart-plus"></i> Savatchaga qo‘shish
          </button>
          <button type="button" class="btn btn-outline btn-lg" id="detail-wish-btn">
            <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${isWish ? 'Sevimlilarda' : 'Sevimliga'}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('detail-add-cart').addEventListener('click', () => addToCart(nb.id));
  document.getElementById('detail-wish-btn').addEventListener('click', () => {
    toggleWishlist(nb.id);
    openProductModal(nb.id);
  });

  // Rating picker logic
  let selectedStar = 0;
  const starBtns = body.querySelectorAll('.rate-star-btn');
  const submitRateBtn = document.getElementById('submit-rating-btn');

  starBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedStar = Number(btn.dataset.star);
      starBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.star) <= selectedStar));
      submitRateBtn.disabled = false;
    });
  });

  submitRateBtn.addEventListener('click', () => {
    if (!selectedStar) return;
    const totalScore = nb.rating * nb.reviews + selectedStar;
    nb.reviews += 1;
    nb.rating = Number((totalScore / nb.reviews).toFixed(1));
    savedRatingsMap[nb.id] = { avg: nb.rating, count: nb.reviews };
    saveJSON('notebookshop_ratings', savedRatingsMap);

    document.getElementById('detail-rating-val').textContent = nb.rating.toFixed(1);
    document.getElementById('detail-rating-count').textContent = `(${nb.reviews} ta mijoz bahosi)`;
    submitRateBtn.disabled = true;
    submitRateBtn.textContent = 'Bahoyingiz saqlandi!';
    renderCatalog();
    renderShowcases();
    showToast(`${nb.name} uchun ${selectedStar} yulduzli baho qabul qilindi!`, 'success');
  });

  openModal('product-modal');
}

// ============================================================
// Registration & User UI
// ============================================================
function updateAuthUI() {
  const desktopBtn = document.getElementById('auth-open-btn');
  const mobileBtn = document.getElementById('mobile-auth-btn');
  if (state.user) {
    const label = `${state.user.firstName} ${state.user.lastName[0]}.`;
    desktopBtn.innerHTML = `<i class="fa-solid fa-user-check"></i><span>${label}</span>`;
    mobileBtn.innerHTML = `<i class="fa-solid fa-user-check"></i> ${label}`;
  } else {
    desktopBtn.innerHTML = `<i class="fa-solid fa-user-plus"></i><span>Ro‘yxatdan o‘tish</span>`;
    mobileBtn.innerHTML = `<i class="fa-solid fa-user-plus"></i> Ro‘yxatdan o‘tish`;
  }
}

function initAuthForm() {
  const form = document.getElementById('register-form');

  // Password show/hide toggles
  document.querySelectorAll('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      const isPass = target.type === 'password';
      target.type = isPass ? 'text' : 'password';
      btn.innerHTML = isPass ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('reg-first-name').value.trim();
    const lastName = document.getElementById('reg-last-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm-password').value;
    const alertBox = document.getElementById('reg-form-alert');

    const errors = {
      'first-name': firstName.length < 2 ? 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.' : '',
      'last-name': lastName.length < 2 ? 'Familiya kamida 2 ta harfdan iborat bo‘lishi kerak.' : '',
      'phone': phone.replace(/\D/g, '').length < 9 ? 'To‘g‘ri telefon raqamini kiriting (+998 90 123 45 67).' : '',
      'email': !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Yaroqli elektron pochta manzilini kiriting.' : '',
      'password': pass.length < 6 ? 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak.' : '',
      'confirm-password': pass !== confirm || !confirm ? 'Parollar bir-biriga mos kelmadi.' : ''
    };

    let hasErr = false;
    Object.entries(errors).forEach(([key, msg]) => {
      const errEl = document.getElementById(`err-${key}`);
      const inp = document.getElementById(`reg-${key}`);
      errEl.textContent = msg;
      inp.classList.toggle('invalid', Boolean(msg));
      if (msg) hasErr = true;
    });

    if (hasErr) {
      alertBox.textContent = 'Iltimos, qizil bilan belgilangan maydonlarni to‘g‘ri to‘ldiring.';
      alertBox.classList.remove('hidden');
      return;
    }

    alertBox.classList.add('hidden');
    state.user = { firstName, lastName, phone, email };
    saveJSON('notebookshop_user', state.user);
    updateAuthUI();
    closeModal('auth-modal');
    form.reset();
    showToast(`Xush kelibsiz, ${firstName}! Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi.`, 'success');
  });
}

// ============================================================
// Checkout Modal Logic
// ============================================================
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Buyurtma berish uchun avval savatchaga mahsulot qo‘shing!', 'error');
    return;
  }
  closeAllDrawers();

  // Reset checkout content if previous order finished
  const form = document.getElementById('checkout-form');
  const successBox = document.getElementById('order-success-box');
  if (successBox) successBox.remove();
  form.classList.remove('hidden');

  if (state.user) {
    document.getElementById('order-name').value = `${state.user.firstName} ${state.user.lastName}`;
    document.getElementById('order-phone').value = state.user.phone;
  }

  const listEl = document.getElementById('checkout-items-list');
  listEl.innerHTML = state.cart.map(item => {
    const nb = NOTEBOOKS.find(p => p.id === item.id);
    if (!nb) return '';
    return `
      <div class="checkout-item-row">
        <span>${nb.name} × ${item.qty}</span>
        <strong>${formatUSD(nb.priceUSD * item.qty)}</strong>
      </div>
    `;
  }).join('');

  const { total } = getCartTotals();
  document.getElementById('checkout-total-usd').textContent = formatUSD(total);
  document.getElementById('checkout-total-uzs').textContent = formatUZS(total);

  openModal('checkout-modal');
}

function initCheckoutForm() {
  const form = document.getElementById('checkout-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('order-name').value.trim();
    const phone = document.getElementById('order-phone').value.trim();
    const address = document.getElementById('order-address').value.trim();

    const errName = name.length < 3 ? 'To‘liq ism-sharifingizni kiriting.' : '';
    const errPhone = phone.replace(/\D/g, '').length < 9 ? 'Telefon raqamini to‘liq kiriting.' : '';
    const errAddress = address.length < 5 ? 'Yetkazib berish manzilini aniq kiriting.' : '';

    document.getElementById('err-order-name').textContent = errName;
    document.getElementById('err-order-phone').textContent = errPhone;
    document.getElementById('err-order-address').textContent = errAddress;

    if (errName || errPhone || errAddress) return;

    const orderNum = 'NB-' + Math.floor(100000 + Math.random() * 900000);
    const { total } = getCartTotals();

    state.cart = [];
    saveJSON('notebookshop_cart', []);
    renderCart();
    updateBadges();

    form.classList.add('hidden');
    const wrapper = document.getElementById('checkout-content');
    const box = document.createElement('div');
    box.id = 'order-success-box';
    box.className = 'order-success-box';
    box.innerHTML = `
      <div class="order-success-icon"><i class="fa-solid fa-check"></i></div>
      <h3 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:8px;">Buyurtmangiz qabul qilindi!</h3>
      <p style="color:var(--text-muted);margin-bottom:14px;">Buyurtma raqami: <strong style="color:var(--primary)">#${orderNum}</strong> • Jami: <strong>${formatUSD(total)}</strong> (${formatUZS(total)})</p>
      <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:22px;">Operatorimiz tez orada <strong>${phone}</strong> raqamiga bog‘lanadi.</p>
      <button type="button" class="btn btn-primary" id="finish-order-btn">Bosh sahifaga qaytish</button>
    `;
    wrapper.appendChild(box);
    document.getElementById('finish-order-btn').addEventListener('click', () => closeModal('checkout-modal'));
    showToast(`Buyurtma #${orderNum} muvaffaqiyatli rasmiylashtirildi!`, 'success');
  });
}

// ============================================================
// Drawers & Modals Helpers
// ============================================================
function openDrawer(drawerId) {
  closeAllDrawers();
  document.getElementById('drawer-overlay').classList.add('open');
  const d = document.getElementById(drawerId);
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
}

function closeAllDrawers() {
  document.getElementById('drawer-overlay').classList.remove('open');
  document.querySelectorAll('.drawer').forEach(d => {
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
  });
}

function openModal(modalId) {
  const m = document.getElementById(modalId);
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
}

// ============================================================
// Event Wiring & Initialization
// ============================================================
function initEvents() {
  // Theme Toggle
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? 'Tun rejimi yoqildi' : 'Kun rejimi yoqildi', 'info');
  });

  // Mobile Menu
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });

  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // Synced Search Inputs
  const handleSearch = (val, jump = false) => {
    state.filters.search = val;
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
    if (jump && val.trim()) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  };

  document.getElementById('nav-search-input').addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('nav-search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch(e.target.value, true);
  });
  document.getElementById('nav-search-clear').addEventListener('click', () => handleSearch(''));
  document.getElementById('mobile-search-input').addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('filter-search').addEventListener('input', (e) => handleSearch(e.target.value));

  // Filter Selectors
  const selectMap = {
    'filter-brand': 'brand',
    'filter-country': 'country',
    'filter-ram': 'ram',
    'filter-cpu': 'cpu',
    'filter-price': 'price',
    'filter-condition': 'condition',
    'filter-sort': 'sort'
  };
  Object.entries(selectMap).forEach(([elId, filterKey]) => {
    document.getElementById(elId).addEventListener('change', (e) => {
      state.filters[filterKey] = e.target.value;
      state.page = 1;
      renderCatalog();
    });
  });

  document.getElementById('per-page-select').addEventListener('change', (e) => {
    state.perPage = Number(e.target.value);
    state.page = 1;
    renderCatalog();
  });

  // Category Tabs
  document.getElementById('category-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.cat-tab');
    if (!tab) return;
    state.filters.category = tab.dataset.category;
    state.page = 1;
    renderCatalog();
  });

  // Active Filter Tag Removal
  document.getElementById('active-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-clear-filter]');
    if (!btn) return;
    const key = btn.dataset.clearFilter;
    state.filters[key] = key === 'search' ? '' : 'all';
    state.page = 1;
    syncFilterInputs();
    renderCatalog();
  });

  document.getElementById('reset-all-filters').addEventListener('click', () => resetAllFilters(true));
  document.getElementById('empty-reset-btn').addEventListener('click', () => resetAllFilters(true));

  // View Toggle
  document.getElementById('view-grid-btn').addEventListener('click', () => {
    state.viewMode = 'grid';
    document.getElementById('view-grid-btn').classList.add('active');
    document.getElementById('view-list-btn').classList.remove('active');
    renderCatalog();
  });
  document.getElementById('view-list-btn').addEventListener('click', () => {
    state.viewMode = 'list';
    document.getElementById('view-list-btn').classList.add('active');
    document.getElementById('view-grid-btn').classList.remove('active');
    renderCatalog();
  });

  // Pagination Clicks
  document.getElementById('pagination').addEventListener('click', (e) => {
    const btn = e.target.closest('.page-btn');
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  // Quick Jump Buttons (Bestsellers / New Arrivals -> Catalog)
  document.querySelectorAll('.quick-jump-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      resetAllFilters(false);
      if (btn.dataset.sort === 'rating') state.filters.sort = 'rating-desc';
      if (btn.dataset.status === 'Yangi') state.filters.condition = 'Yangi';
      syncFilterInputs();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Footer Category Filter Links
  document.querySelectorAll('.footer-filter').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      resetAllFilters(false);
      state.filters.category = link.dataset.cat;
      syncFilterInputs();
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Global Delegated Clicks for Product Cards (Catalog + Showcases)
  document.body.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const id = Number(actionEl.dataset.id);
    const action = actionEl.dataset.action;
    if (action === 'add-cart') addToCart(id);
    else if (action === 'wishlist') toggleWishlist(id);
    else if (action === 'compare') toggleCompare(id);
    else if (action === 'detail') openProductModal(id);
  });

  // Cart & Wishlist Drawer Controls
  document.getElementById('cart-nav-btn').addEventListener('click', () => openDrawer('cart-drawer'));
  document.getElementById('wishlist-nav-btn').addEventListener('click', () => openDrawer('wishlist-drawer'));
  document.getElementById('close-cart-btn').addEventListener('click', closeAllDrawers);
  document.getElementById('close-wishlist-btn').addEventListener('click', closeAllDrawers);
  document.getElementById('drawer-overlay').addEventListener('click', closeAllDrawers);

  document.getElementById('cart-items-container').addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-cart-qty]');
    if (qtyBtn) {
      updateCartQty(Number(qtyBtn.dataset.cartQty), Number(qtyBtn.dataset.delta));
      return;
    }
    const remBtn = e.target.closest('[data-cart-remove]');
    if (remBtn) {
      removeFromCart(Number(remBtn.dataset.cartRemove));
    }
  });

  document.getElementById('wishlist-items-container').addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-wish-to-cart]');
    if (addBtn) {
      addToCart(Number(addBtn.dataset.wishToCart));
      return;
    }
    const remBtn = e.target.closest('[data-wish-remove]');
    if (remBtn) {
      toggleWishlist(Number(remBtn.dataset.wishRemove));
    }
  });

  document.getElementById('clear-cart-btn').addEventListener('click', () => {
    state.cart = [];
    saveJSON('notebookshop_cart', []);
    renderCart();
    updateBadges();
    showToast('Savatcha tozalandi', 'info');
  });

  document.getElementById('apply-promo-btn').addEventListener('click', () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    if (code === 'NOTEBOOK10') {
      state.promoApplied = true;
      localStorage.setItem('notebookshop_promo', 'NOTEBOOK10');
      renderCart();
      showToast('NOTEBOOK10 promokodi qo‘llandi (-10%)!', 'success');
    } else {
      showToast('Noto‘g‘ri promokod. NOTEBOOK10 kodini sinab ko‘ring.', 'error');
    }
  });

  document.getElementById('checkout-open-btn').addEventListener('click', openCheckoutModal);

  // Compare Modal
  document.getElementById('compare-nav-btn').addEventListener('click', openCompareModal);
  document.getElementById('close-compare-modal').addEventListener('click', () => closeModal('compare-modal'));
  document.getElementById('clear-compare-btn').addEventListener('click', () => {
    state.compare = [];
    saveJSON('notebookshop_compare', []);
    updateBadges();
    renderCatalog();
    renderShowcases();
    openCompareModal();
  });

  // Auth Modal
  document.getElementById('auth-open-btn').addEventListener('click', () => openModal('auth-modal'));
  document.getElementById('mobile-auth-btn').addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    openModal('auth-modal');
  });
  document.getElementById('close-auth-modal').addEventListener('click', () => closeModal('auth-modal'));
  document.getElementById('close-product-modal').addEventListener('click', () => closeModal('product-modal'));
  document.getElementById('close-checkout-modal').addEventListener('click', () => closeModal('checkout-modal'));

  // Close modal on backdrop click or Escape
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
      document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
    }
  });

  // Contact Form
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const msg = document.getElementById('contact-message').value.trim();
    if (name.length < 2 || phone.length < 7 || msg.length < 5) {
      showToast('Iltimos, aloqa formasidagi barcha maydonlarni to‘ldiring.', 'error');
      return;
    }
    e.target.reset();
    showToast(`Rahmat, ${name}! Xabaringiz qabul qilindi, mutaxassisimiz tezda bog‘lanadi.`, 'success');
  });

  // Newsletter Form
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Yaroqli elektron pochta manzilini kiriting.', 'error');
      return;
    }
    e.target.reset();
    showToast('Yangiliklar va chegirmalarga muvaffaqiyatli obuna bo‘ldingiz!', 'success');
  });

  // Social Buttons Feedback
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`NotebookShop ${btn.dataset.social} sahifasi tez orada ochiladi (@notebookshop_uz)`, 'info');
    });
  });

  // Scroll Effects & Scroll-Top Button
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    scrollTopBtn.classList.toggle('show', y > 400);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Scroll Reveal Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Nav Active Section Highlight
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  ['hero', 'brands-section', 'deals-section', 'catalog', 'about-section', 'contact-section'].forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
}

// ============================================================
// Bootstrap Application
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  updateAuthUI();
  initHeroCarousel();
  initBrandsAndCountries();
  initCountdown();
  renderShowcases();
  renderCatalog();
  renderCart();
  renderWishlist();
  updateBadges();
  initAuthForm();
  initCheckoutForm();
  initEvents();

  // Hide preloader smoothly
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('done');
  }, 550);
});
