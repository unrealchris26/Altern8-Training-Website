import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Blog } from "@/components/blog";
import { SiteHeader } from "@/components/site-header";
import { blogBase, blogPages } from "@/lib/blog";
import { parsePage } from "@/lib/paging";

// Later pages of the blog, at the live site's URLs (/page/2, /page/3 …).
// Page 1 lives at /category/blog.

// Reads URL params at the top, so navigations here block (the pages are
// prerendered, so it's quick) and unknown URLs still return a real 404.
export const instant = false;

type Props = { params: Promise<{ page: string }> };

// Cache Components needs at least one param.
export function generateStaticParams() {
  const pages = blogPages();
  return pages < 2
    ? [{ page: "2" }]
    : Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page);
  return {
    title: `Blog, page ${page} | Altern8 Training`,
    description:
      "Practical advice on training, consistency and everyday fitness from the Altern8 Training team in St Ives.",
  };
}

export default async function BlogPaged({ params }: Props) {
  const page = parsePage((await params).page);
  if (page === 1) permanentRedirect(blogBase);
  if (!(page >= 2 && page <= blogPages())) notFound();
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      <Blog page={page} />
    </main>
  );
}
