import { useState } from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS, getFeaturedBlogPosts } from '../data/blog';
import { BlogCard } from '../components/blog/BlogCard';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Button } from '../components/ui/button';
import { gridContainer, gridItem, VIEWPORT_TALL } from '../utils/motionVariants';

export function BlogPage() {
  const [showAll, setShowAll] = useState(false);

  const visiblePosts = showAll ? BLOG_POSTS : getFeaturedBlogPosts();

  return (
    <section className="bg-surface page-header-pad pb-16 sm:pb-24">
      <div className="site-container">
        <div className="max-w-3xl mb-12 sm:mb-14">
          <Eyebrow tone="brand">Блог</Eyebrow>
          <SectionTitle as="h1" fluid>
            Аналітика аеромоніторингу
          </SectionTitle>
          <p className="m-0 mt-5 text-base sm:text-lg leading-relaxed text-neutral-300">
            Практичні матеріали про промислові БПЛА, LiDAR-геодезію, тепловізійні інспекції та
            автономні док-станції.
          </p>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_TALL}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {visiblePosts.map((post) => (
            <motion.article key={post.slug} variants={gridItem}>
              <BlogCard post={post} variant="index" headingLevel="h2" />
            </motion.article>
          ))}
        </motion.div>

        {!showAll && (
          <div className="mt-12 flex justify-center">
            <Button
              type="button"
              variant="outline"
              size="lg"
              aria-expanded={showAll}
              onClick={() => setShowAll(true)}
            >
              Більше статей
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
