import { motion } from 'motion/react';
import { getFeaturedBlogPosts } from '../../data/blog';
import { ActionLink } from '../ui/ActionLink';
import { BlogCard } from '../blog/BlogCard';
import { Eyebrow } from '../ui/Eyebrow';
import { SectionTitle } from '../ui/SectionTitle';
import { gridContainer, gridItem, VIEWPORT_ONCE } from '../../utils/motionVariants';

export function LatestBlogSection() {
  const featuredPosts = getFeaturedBlogPosts();

  return (
    <section id="blog" className="bg-surface">
      <div className="site-container section-pad">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12 sm:mb-14">
          <div>
            <Eyebrow tone="brand">Блог</Eyebrow>
            <SectionTitle>Аналітика аеромоніторингу</SectionTitle>
          </div>

          <ActionLink to="/blog" variant="secondary">
            Усі статті
          </ActionLink>
        </div>

        <motion.div
          variants={gridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {featuredPosts.map((post) => (
            <motion.article key={post.slug} variants={gridItem}>
              <BlogCard post={post} variant="home" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
