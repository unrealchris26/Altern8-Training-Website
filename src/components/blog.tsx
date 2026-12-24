import { type BlogPost, blogPageHref, blogPages, postHref, posts, postsForPage } from "@/lib/blog";
import { site } from "@/lib/site";
import {
  type CardItem,
  CardGrid,
  CardSection,
  CtaBand,
  FeaturedCard,
  Pagination,
  ResourcesHero,
  ResourcesShell,
} from "./resources-ui";

export const postCard = (p: BlogPost): CardItem => ({
  href: postHref(p),
  title: p.title,
  date: p.date,
  meta: `${p.minutes} min read`,
  intro: p.excerpt,
  image: p.image,
});

export function TrainingCta() {
  return (
    <CtaBand
      title="Ready to start training?"
      sub="Book a free chat with our coaches to find the right fit for you, or start with the 4-week intro."
      link={{ label: "See the 4-week intro", href: site.introProgram.href }}
    />
  );
}

export function Blog({ page }: { page: number }) {
  const { featured, grid } = postsForPage(page);
  return (
    <ResourcesShell>
      <ResourcesHero
        eyebrow="Resources · Blog"
        title={
          <>
            Move well. <span className="whitespace-nowrap text-volt">Live better.</span>
          </>
        }
        sub={"Practical advice on training, consistency and everyday fitness from the Altern8 Training team in St\u00a0Ives."}
        active="blog"
        onFirstPage={page === 1}
      />
      {featured && <FeaturedCard item={postCard(featured)} eyebrow="Latest article" cta="Read the article" />}
      <CardSection
        id="articles-title"
        title={
          page === 1 ? (
            <>
              More from <span className="whitespace-nowrap text-volt">the blog.</span>
            </>
          ) : (
            <>
              From <span className="whitespace-nowrap text-volt">the blog.</span>
            </>
          )
        }
        aside={<p className="m-0 text-[15px] text-[#8A877F]">{posts.length} articles</p>}
      >
        <CardGrid items={grid.map(postCard)} cta="Read the article" />
        <div className="pt-5">
          <Pagination page={page} pages={blogPages()} href={blogPageHref} label="Blog pages" />
        </div>
      </CardSection>
      <TrainingCta />
    </ResourcesShell>
  );
}
