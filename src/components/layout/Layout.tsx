import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SERVICES } from '../../data/services';
import { BLOG_POSTS } from '../../data/blog';

const BASE_TITLE = 'Aeronix — Промислові дрони та автономний аеромоніторинг';

function getPageTitle(pathname: string): string {
  if (pathname === '/') return BASE_TITLE;
  if (pathname === '/about') return 'Про нас — Aeronix';
  if (pathname === '/pricing') return 'Тарифи — Aeronix';
  if (pathname === '/blog') return 'Блог — Aeronix';
  if (pathname === '/contact') return 'Контакти — Aeronix';
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) return `${service.title} — Aeronix`;
  }
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) return `${post.title} — Aeronix`;
  }
  return 'Сторінку не знайдено — Aeronix';
}

function getPageDescription(pathname: string): string {
  if (pathname === '/') return 'Промислова LiDAR-геодезія, аеромоніторинг та інспекція інфраструктури безпілотниками Aeronix.';
  if (pathname === '/about') return 'Команда Aeronix: промислова аерозйомка, LiDAR-геодезія й тепловізійний контроль для інженерних задач.';
  if (pathname === '/pricing') return 'Формати та орієнтовна вартість місій Aeronix для геодезії, інспекцій і автономного моніторингу.';
  if (pathname === '/blog') return 'Практичні матеріали Aeronix про промислові БПЛА, LiDAR-геодезію та автономний аеромоніторинг.';
  if (pathname === '/contact') return 'Опишіть об’єкт і задачу, щоб отримати оцінку місії Aeronix.';
  if (pathname.startsWith('/services/')) {
    const service = SERVICES.find((item) => pathname === `/services/${item.slug}`);
    if (service) return service.overview;
  }
  if (pathname.startsWith('/blog/')) {
    const post = BLOG_POSTS.find((item) => pathname === `/blog/${item.slug}`);
    if (post) return post.blocks.find((block) => block.type === 'p')?.text ?? post.title;
  }
  return 'Цю сторінку Aeronix не знайдено.';
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = getPageTitle(pathname);
    const description = getPageDescription(pathname);
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReducedMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-neutral-100">
      <motion.div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[60] h-0.5 bg-brand origin-left pointer-events-none"
        style={{ scaleX: scrollYProgress }}
      />
      <a className="skip-link" href="#main-content">Перейти до основного вмісту</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
