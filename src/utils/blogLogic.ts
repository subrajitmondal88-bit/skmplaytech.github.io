import type { BlogPost } from '../data/blogPosts';

export type BlogCategoryFilter = 'all' | BlogPost['category'];

/**
 * Filters blog posts by category and free-text keyword query across title,
 * excerpt, keywords, category, and section copy.
 */
export function filterBlogPosts(
  posts: readonly BlogPost[],
  query: string,
  category: BlogCategoryFilter
): BlogPost[] {
  const normalizedQuery = query.trim().toLowerCase();

  return posts
    .map((post) => {
      if (category !== 'all' && post.category !== category) {
        return null;
      }

      if (!normalizedQuery) {
        return { post, score: 1 };
      }

      const titleMatch = post.title.toLowerCase().includes(normalizedQuery);
      const keywordMatch = post.keywords.some((k) => k.toLowerCase().includes(normalizedQuery));
      const bodyMatch = [
        post.excerpt,
        post.category,
        ...post.sections.flatMap((section) => [
          section.heading,
          ...section.paragraphs,
          ...(section.bullets ?? []),
        ]),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery);

      if (!titleMatch && !keywordMatch && !bodyMatch) {
        return null;
      }

      const score = (titleMatch ? 4 : 0) + (keywordMatch ? 2 : 0) + (bodyMatch ? 1 : 0);
      return { post, score };
    })
    .filter((item): item is { post: BlogPost; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.post);
}

/**
 * Looks up a single blog article by slug.
 */
export function getBlogPostBySlug(
  posts: readonly BlogPost[],
  slug: string
): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

/**
 * Returns adjacent previous and next blog articles for article-to-article navigation.
 */
export function getAdjacentBlogPosts(
  posts: readonly BlogPost[],
  slug: string
): { previous: BlogPost | null; next: BlogPost | null } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? posts[index - 1] : null,
    next: index < posts.length - 1 ? posts[index + 1] : null,
  };
}

/**
 * Counts words across the visible article body (sections, headings, paragraphs, bullets).
 */
export function countBlogPostWords(post: BlogPost): number {
  const textParts = [
    post.title,
    post.excerpt,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  ];

  return textParts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

