import { blogPosts } from '@/lib/blog-data';
import { STATIC_BLOGS } from '@/lib/static-blog-content';

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post =
    blogPosts.find((p) => p.slug === slug) ||
    STATIC_BLOGS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Blog Post Not Found',
      alternates: { canonical: `${siteUrl}/blog` },
    };
  }

  const title = post.title;
  const description = post.excerpt || post.metaDescription || '';

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/blog/${slug}`,
      type: 'article',
      images: post.image || post.thumbnail
        ? [{ url: post.image || post.thumbnail, alt: title }]
        : undefined,
    },
  };
}

export default function BlogPostLayout({ children }) {
  return children;
}
