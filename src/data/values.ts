export interface ValueCard {
  title: string;
  description: string;
}

export const VALUE_CARDS: ValueCard[] = [
  {
    title: 'СТАНДАРТ EASA / SORA',
    description:
      'Виконуємо польоти за процедурами EASA Specific, Державіаслужби та ISO 9001 із резервуванням каналів зв’язку.',
  },
  {
    title: 'ТОЧНІСТЬ ±2 СМ',
    description:
      'Використовуємо базові станції RTK/PPK і калібровані LiDAR-сенсори для отримання геоданих інженерного класу.',
  },
  {
    title: 'АВТОНОМНІСТЬ 24/7',
    description:
      'Док-станції забезпечують автоматичний запуск, зарядку за 25 хвилин і передачу відео без оператора на об’єкті.',
  },
  {
    title: 'ГОТОВІ ЗВІТИ GIS/CAD',
    description:
      'Передаємо класифіковані хмари точок LAS, ортофотоплани GeoTIFF і теплові звіти з GPS-координатами дефектів.',
  },
];
