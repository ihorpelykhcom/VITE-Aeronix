import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { NotFoundPage } from './NotFoundPage';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const formattedDate = new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(`${post.date}T00:00:00Z`));

  return (
    <article className="bg-surface pb-16 sm:pb-24">
      <header className="site-container page-header-pad pb-10">
        <div className="max-w-4xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 no-underline transition-colors hover:text-white mb-8"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Назад до блогу
          </Link>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-400 mb-5">
            <time dateTime={post.date} className="tabular-nums text-brand-text">
              {formattedDate}
            </time>
            <span aria-hidden="true" className="text-white/20">/</span>
            <span>{post.category}</span>
          </div>

          <h1 className="m-0 font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-[-0.03em] text-white">
            {post.title}
          </h1>
        </div>
      </header>

      <div className="site-container mb-12 sm:mb-14">
        <div className="overflow-hidden border border-white/10 bg-[#0b0d12]">
          <img
            alt={post.title}
            className="block w-full h-64 sm:h-96 lg:h-[32rem] object-cover"
            src={post.image}
          />
        </div>
      </div>

      <div className="site-container">
        <div className="max-w-3xl text-base sm:text-lg leading-relaxed text-neutral-300">
          {post.blocks.map((block, index) => {
            if (block.type === 'h3') {
              return (
                <h3
                  key={index}
                  className={`font-display font-semibold text-2xl sm:text-3xl leading-snug tracking-tight text-white ${
                    index === 0 ? 'mt-0 mb-4' : 'mt-12 mb-4'
                  }`}
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === 'h2') {
              return (
                <h2
                  key={index}
                  className="mt-12 mb-4 font-display font-semibold text-2xl sm:text-3xl leading-snug tracking-tight text-white"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={index} className="pl-6 my-6 list-disc space-y-2.5 text-neutral-300">
                  {block.items.map((item) => (
                    <li key={item} className="m-0">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'ol') {
              return (
                <ol key={index} className="pl-6 my-6 list-decimal space-y-2.5 text-neutral-300">
                  {block.items.map((item) => (
                    <li key={item} className="m-0">
                      {item}
                    </li>
                  ))}
                </ol>
              );
            }
            return (
              <p key={index} className="mb-6 break-words">
                {block.text}
              </p>
            );
          })}
        </div>
      </div>
    </article>
  );
}
