// The blog (Resources → Blog), newest first.
//
// Posts are a snapshot of the live WordPress blog in
// src/content/blog-posts.json, made by `node scripts/import-blog.mjs`. Re-run
// it to pick up new posts. Each post has its own page at the same URL as on
// the live site (/<slug>). Recipes filed under Blog live in src/lib/recipes.ts
// instead; three articles filed under Free Recipes are shown here.

import data from "@/content/blog-posts.json";
import { others, paging } from "./paging";
import { site } from "./site";

export type BlogPost = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  modified: string;
  /** First full sentence of the post. */
  excerpt: string;
  image?: { src: string; width: number; height: number };
  /** Reading time at 200 words a minute. */
  minutes: number;
  /** Cleaned post HTML (see the import script's allow-list). */
  html: string;
};

export const posts: readonly BlogPost[] = data;

export const blogBase = site.resources.blogHref;

export const postHref = (p: BlogPost) => `/${p.slug}`;

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export const morePosts = (p: BlogPost) => others(posts, p);

// Page 1: the latest post as the featured card, then 9 in the grid.
// Later pages: 9 in the grid.
export const {
  totalPages: blogPages,
  pageHref: blogPageHref,
  forPage: postsForPage,
} = paging(posts, blogBase, 9);
