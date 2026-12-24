import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { FreeRecipes } from "@/components/free-recipes";
import { SiteHeader } from "@/components/site-header";
import { parsePage } from "@/lib/paging";
import { recipesBase, totalPages } from "@/lib/recipes";

// Later pages of Free Recipes, at the live site's URLs (/page/2, /page/3 …).
// Page 1 lives at /category/free-recipes.

// Reads URL params at the top, so navigations here block (the pages are
// prerendered, so it's quick) and unknown URLs still return a real 404.
export const instant = false;

type Props = { params: Promise<{ page: string }> };

// Cache Components needs at least one param, so while every recipe fits on
// page 1 this lists page 2, which then 404s.
export function generateStaticParams() {
  const pages = totalPages();
  return pages < 2
    ? [{ page: "2" }]
    : Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page);
  return {
    title: `Free Recipes, page ${page} | Altern8 Training`,
    description:
      "Simple, low-carb recipes from the Altern8 Training kitchen in St Ives. Easy to cook and made to fuel your training.",
  };
}

export default async function FreeRecipesPaged({ params }: Props) {
  const page = parsePage((await params).page);
  if (page === 1) permanentRedirect(recipesBase);
  if (!(page >= 2 && page <= totalPages())) notFound();
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      <FreeRecipes page={page} />
    </main>
  );
}
