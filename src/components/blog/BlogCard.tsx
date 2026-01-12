// components/blog/BlogCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/content-engine';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="block group">
        <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
          <div className="relative h-64 sm:h-80">
            <Image
              src={post.featuredImageUrl || '/placeholder-image.jpg'}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                {post.category}
              </span>
              <h2 className="text-2xl font-bold mb-2 line-clamp-2">{post.title}</h2>
              <p className="text-gray-200 text-sm line-clamp-2">{post.excerpt}</p>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="block group">
      <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
        <div className="relative h-48">
          <Image
            src={post.featuredImageUrl || '/placeholder-image.jpg'}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
            <time className="text-sm text-gray-500">
              {formatDate(new Date(post.publishedAt))}
            </time>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">By {post.author || 'DaanVeda Team'}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}