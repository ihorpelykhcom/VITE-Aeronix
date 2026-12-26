export interface PricingTier {
  name: string;
  price: string;
  unit?: string;
  description: string;
  features: string[];
  featured?: boolean;
  enterprise?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'ОРТОФОТО ТА 3D-ЗЙОМКА',
    price: '$1,200',
    unit: '/місія',
    description:
      'Разова аерофотозйомка об’єкта площею до 100 га для контролю будівництва, підрахунку складів і оновлення топопланів.',
    features: [
      'Ортофотоплан GeoTIFF із роздільністю 2 см/пікс',
      'Цифрова модель поверхні та рельєфу (DSM/DTM)',
      'Геоприв’язка RTK/PPK із точністю ±2 см',
      'Вивантаження в AutoCAD, Civil 3D та QGIS',
    ],
  },
  {
    name: 'LIDAR ТА ІНСПЕКЦІЯ',
    price: '$3,800',
    unit: '/проєкт',
    featured: true,
    description:
      'Лазерне сканування кар’єрів або радіометрична діагностика ЛЕП і СЕС без зупинки виробництва та знеструмлення.',
    features: [
      'Хмара точок LAS/LAZ щільністю 300+ точок/м²',
      'Радіометрична термографія з чутливістю 0.05°C',
      'Теплові звіти з GPS-координатами кожного дефекту',
      'Експорт у LAS, DXF, LandXML та PDF-дефектівку',
    ],
  },
  {
    name: 'АВТОНОМНИЙ ФЛОТ 24/7',
    price: 'ІНДИВІДУАЛЬНО',
    featured: true,
    enterprise: true,
    description:
      'Розгортання док-станцій Drone-in-a-Box на підприємстві замовника для регулярних обльотів за розкладом і тривогами.',
    features: [
      'Всепогодні док-станції IP55 із зарядкою за 25 хв',
      'Регулярні місії BVLOS за процедурами EASA/SORA',
      'Передача відео та телеметрії через LTE або Starlink',
      'Інтеграція з корпоративними GIS, ERP та СКУД',
    ],
  },
];
