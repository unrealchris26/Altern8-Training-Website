import Link from "next/link";
import { type BlogPost, blogBase, morePosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { site } from "@/lib/site";
import { TrainingCta, postCard } from "./blog";
import {
  AllLink,
  Arrow,
  BackLink,
  CARD,
  CardGrid,
  CardSection,
  EYEBROW,
  INNER,
  PILL,
  PostHero,
  ResourcesShell,
  SECTION,
} from "./resources-ui";

// Type for the post body (cleaned WordPress HTML).
const PROSE = [
  "min-w-0 max-w-[720px] break-words text-[18px] leading-[1.75] text-[#C9C6BF] max-sm:text-[17px]",
  "[&>*:first-child]:mt-0",
  "[&_p]:my-0 [&_p]:mb-5",
  "[&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:font-sans [&_h2]:text-[clamp(28px,3vw,36px)] [&_h2]:font-extrabold [&_h2]:leading-[1.1] [&_h2]:tracking-[-0.035em] [&_h2]:text-[#F5F3EE] [&_h2]:text-balance",
  "[&_h3]:mb-3 [&_h3]:mt-10 [&_h3]:font-sans [&_h3]:text-[24px] [&_h3]:font-extrabold [&_h3]:leading-[1.15] [&_h3]:tracking-[-0.03em] [&_h3]:text-[#F5F3EE]",
  "[&_h4]:mb-2 [&_h4]:mt-8 [&_h4]:font-sans [&_h4]:text-[19px] [&_h4]:font-extrabold [&_h4]:tracking-[-0.02em] [&_h4]:text-[#F5F3EE]",
  "[&_strong]:font-semibold [&_strong]:text-[#F5F3EE]",
  "[&_a]:font-semibold [&_a]:text-volt [&_a]:underline [&_a]:decoration-volt/40 [&_a]:underline-offset-[3px] hover:[&_a]:decoration-volt",
  "[&_ul]:mb-6 [&_ul]:mt-0 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:mt-0 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:mb-2 [&_li]:pl-1 [&_li::marker]:text-volt [&_ol>li::marker]:font-sans [&_ol>li::marker]:font-extrabold",
  "[&_li>p]:mb-2",
  "[&_blockquote]:my-8 [&_blockquote]:rounded-[24px] [&_blockquote]:bg-[#1A1A1A] [&_blockquote]:p-7 [&_blockquote]:text-[#F5F3EE]",
  "[&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[20px]",
  "[&_video]:my-8 [&_video]:h-auto [&_video]:w-full [&_video]:rounded-[20px] [&_video]:bg-black",
].join(" ");

// schema.org BlogPosting, for search results.
function PostJsonLd({ post }: { post: BlogPost }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.modified,
    description: post.excerpt,
    ...(post.image ? { image: [`${site.url}${post.image.src}`] } : {}),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/${post.slug}/`,
  };
  return (
    <script
      type="application/ld+json"
      // "<" escaped so the JSON can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function IntroCard() {
  return (
    <aside
      aria-label="Start with the 4-week intro"
      className={`${CARD} flex flex-col gap-4 rounded-[24px] p-8 max-sm:p-6 lg:sticky lg:top-8`}
    >
      <p className={`${EYEBROW} text-[12px] text-volt`}>New to Altern8</p>
      <h2 className="m-0 font-sans text-[26px] font-extrabold leading-[1.1] tracking-[-0.035em]">
        Start with the 4-week intro
      </h2>
      <p className="m-0 text-[16px] leading-[1.6] text-[#A9A69F]">
        Get to know the coaches, the program and the community before you commit to a membership.
      </p>
      <Link
        href={site.introProgram.href}
        className={`${PILL} group mt-2 gap-2 self-start bg-volt text-[#111111] hover:bg-volt-hi`}
      >
        See the intro
        <Arrow />
      </Link>
    </aside>
  );
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  const more = morePosts(post);
  return (
    <ResourcesShell>
      <PostJsonLd post={post} />
      <PostHero
        back={<BackLink href={blogBase}>All articles</BackLink>}
        eyebrow={
          <>
            Blog ·{" "}
            <time dateTime={post.date} className="whitespace-nowrap">
              {formatDate(post.date)}
            </time>{" "}
            · <span className="whitespace-nowrap">{post.minutes} min read</span>
          </>
        }
        title={post.title}
        image={post.image}
      />
      <section aria-label="Article" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div
          className={`${INNER} grid items-start gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)]`}
        >
          {/* Cleaned at import: allow-listed tags only (scripts/import-blog.mjs). */}
          <article className={PROSE} dangerouslySetInnerHTML={{ __html: post.html }} />
          <IntroCard />
        </div>
      </section>
      {more.length > 0 && (
        <CardSection
          id="more-title"
          title={
            <>
              More from <span className="whitespace-nowrap text-volt">the blog.</span>
            </>
          }
          aside={<AllLink href={blogBase}>All articles</AllLink>}
        >
          <CardGrid items={more.map(postCard)} cta="Read the article" />
        </CardSection>
      )}
      <TrainingCta />
    </ResourcesShell>
  );
}
