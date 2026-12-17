import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOG_POSTS } from '../data/blogPosts';
import {
  countBlogPostWords,
  filterBlogPosts,
  getAdjacentBlogPosts,
  getBlogPostBySlug,
} from './blogLogic';

test('BLOG_POSTS covers SKM PLAY TECH and all four core apps without old email or epaisataskapp links', () => {
  assert.equal(BLOG_POSTS.length, 5);
  const serialized = JSON.stringify(BLOG_POSTS);
  const lower = serialized.toLowerCase();
  assert.ok(serialized.includes('skmplaytech@gmail.com'));
  assert.ok(!serialized.includes('smplaytechsoftware@gmail.com'));
  assert.ok(!lower.includes('epaisataskapp'));
  assert.ok(serialized.includes('Dart'));
  assert.ok(serialized.includes('Kotlin'));
  for (const removed of ['python', 'c++', 'ms office', 'ms word', 'ms excel']) {
    assert.ok(!lower.includes(removed), `BLOG_POSTS still contains ${removed}`);
  }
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

test('every blog article contains at least 500 words of product and SEO content', () => {
  for (const post of BLOG_POSTS) {
    const words = countBlogPostWords(post);
    assert.ok(words >= 500, `Expected >= 500 words for ${post.slug}, got ${words}`);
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

