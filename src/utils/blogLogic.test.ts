import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOG_POSTS } from '../data/blogPosts';
import { filterBlogPosts, getAdjacentBlogPosts, getBlogPostBySlug } from './blogLogic';

test('BLOG_POSTS covers SKM PLAY TECH and all four core apps without old email', () => {
  assert.equal(BLOG_POSTS.length, 5);
  const serialized = JSON.stringify(BLOG_POSTS);
  assert.ok(serialized.includes('skmplaytech@gmail.com'));
  assert.ok(!serialized.includes('smplaytechsoftware@gmail.com'));
  for (const slug of [
    'skmplaytech-android-apps-india',
    'epaisa-task-app-guide',
    'mevvi-make-friend-online-guide',
    'stitchbook-tailoring-shop-app',
    'qrstudio-android-qr-code-app',
  ]) {
    assert.ok(getBlogPostBySlug(BLOG_POSTS, slug), `Missing blog post: ${slug}`);
  }
});

test('filterBlogPosts matches keywords, app names, categories, and handles empty results', () => {
  assert.equal(filterBlogPosts(BLOG_POSTS, '', 'all').length, 5);
  assert.equal(filterBlogPosts(BLOG_POSTS, 'Mevvi', 'all')[0]?.slug, 'mevvi-make-friend-online-guide');
  assert.equal(filterBlogPosts(BLOG_POSTS, 'QRStudio', 'all')[0]?.slug, 'qrstudio-android-qr-code-app');
  assert.equal(filterBlogPosts(BLOG_POSTS, '', 'Business & Utility').length, 2);
  assert.equal(filterBlogPosts(BLOG_POSTS, 'nonexistent-xyz-query', 'all').length, 0);
});

test('getAdjacentBlogPosts navigates cleanly between posts', () => {
  const first = getAdjacentBlogPosts(BLOG_POSTS, 'skmplaytech-android-apps-india');
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, 'epaisa-task-app-guide');

  const last = getAdjacentBlogPosts(BLOG_POSTS, 'qrstudio-android-qr-code-app');
  assert.equal(last.previous?.slug, 'stitchbook-tailoring-shop-app');
  assert.equal(last.next, null);
});
