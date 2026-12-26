export interface NavLink {
  label: string;
  to: string;
  /** Prefix that marks the link as the current page; null for hash links. */
  matchPath: string | null;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Послуги', to: '/#services', matchPath: null },
  { label: 'Процес', to: '/#process', matchPath: null },
  { label: 'Про нас', to: '/about', matchPath: '/about' },
  { label: 'Тарифи', to: '/pricing', matchPath: '/pricing' },
  { label: 'Блог', to: '/blog', matchPath: '/blog' },
];

export const QUICK_LINKS = [
  { label: 'Послуги', to: '/#services' },
  { label: 'Про нас', to: '/about' },
  { label: 'Тарифи', to: '/pricing' },
  { label: 'Блог', to: '/blog' },
  { label: 'Контакти', to: '/contact' },
] as const;
