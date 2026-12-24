import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPage } from "@/components/blog-post";
import { RecipePage } from "@/components/recipe-page";
import { SiteHeader } from "@/components/site-header";
import { postBySlug, posts } from "@/lib/blog";
import { recipeBySlug, recipes } from "@/lib/recipes";

// Recipes and blog posts, at the same URLs as on the live site
// (/shakshuka/, /why-good-exercise-technique-matters-more-than-lifting-heavier/ …).
// Fixed routes (/store, /contact …) take priority; any other slug 404s.

// Reads URL params at the top, so navigations here block (the pages are
// prerendered, so it's quick) and unknown URLs still return a real 404.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...recipes, ...posts].map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = recipeBySlug(slug);
  if (recipe) return { title: `${recipe.title} | Altern8 Training`, description: recipe.intro };
  const post = postBySlug(slug);
  if (post) return { title: `${post.title} | Altern8 Training`, description: post.excerpt };
  return {};
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const recipe = recipeBySlug(slug);
  const post = recipe ? undefined : postBySlug(slug);
  if (!recipe && !post) notFound();
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      {recipe ? <RecipePage recipe={recipe} /> : <BlogPostPage post={post!} />}
    </main>
  );
}
