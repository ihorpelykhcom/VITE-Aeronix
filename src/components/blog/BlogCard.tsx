import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '../../data/blog';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'home' | 'index';
  headingLevel?: 'h2' | 'h3';
}

export function BlogCard({
  post,
  headingLevel: Heading = 'h3',
}: BlogCardProps) {
  const formattedDate = new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(`${post.date}T00:00:00Z`));

  return (
    <Link
      className="group flex flex-col h-full border border-white/10 bg-surface-card text-neutral-100 no-underline transition-colors duration-150 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
      to={`/blog/${post.slug}`}
    >
      <div className="overflow-hidden border-b border-white/10 bg-[#0b0d12] aspect-[16/10]">
        <img
          alt={post.title}
          className="block w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          src={post.image}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-neutral-400 mb-3">
            <time dateTime={post.date} className="tabular-nums text-brand-text">
              {formattedDate}
            </time>
            <span aria-hidden="true" className="text-white/20">/</span>
            <span>{post.category}</span>
          </div>
          <Heading className="m-0 font-display font-semibold text-lg sm:text-xl leading-snug tracking-tight text-neutral-100 transition-colors duration-150 group-hover:text-white">
            {post.title}
          </Heading>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-300 transition-colors duration-150 group-hover:text-brand-text">
          Читати статтю
          <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
