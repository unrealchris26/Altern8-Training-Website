import { type Recipe, pageHref, recipeHref, recipesForPage, totalPages } from "@/lib/recipes";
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

export const recipeCard = (r: Recipe): CardItem => ({
  href: recipeHref(r),
  title: r.title,
  date: r.date,
  intro: r.intro,
  image: { src: r.image, width: r.width, height: r.height },
  focus: r.focus,
});

export function NutritionCta() {
  return (
    <CtaBand
      title="Want a hand with nutrition?"
      sub="Our coaches offer nutrition support alongside your training. Book a free chat to find the right fit for you."
      link={{ label: "See Nutrition Coaching", href: "/store#shop" }}
    />
  );
}

export function FreeRecipes({ page }: { page: number }) {
  const { featured, grid } = recipesForPage(page);
  const pages = totalPages();
  return (
    <ResourcesShell>
      <ResourcesHero
        eyebrow="Resources · Free Recipes"
        title={
          <>
            Eat well. <span className="whitespace-nowrap text-volt">Train better.</span>
          </>
        }
        sub="Simple, low-carb recipes from the Altern8 kitchen. Easy to cook, full of flavour, and made to fuel your training."
        active="recipes"
        onFirstPage={page === 1}
      />
      {featured && (
        <FeaturedCard item={recipeCard(featured)} eyebrow="Latest recipe" cta="Get the recipe" />
      )}
      <CardSection
        id="kitchen-title"
        title={
          <>
            More from <span className="whitespace-nowrap text-volt">the kitchen.</span>
          </>
        }
        aside={<p className="m-0 text-[15px] text-[#8A877F]">New recipes added regularly</p>}
      >
        <CardGrid items={grid.map(recipeCard)} cta="Get the recipe" />
        <div className="pt-5">
          <Pagination page={page} pages={pages} href={pageHref} label="Recipe pages" />
        </div>
      </CardSection>
      <NutritionCta />
    </ResourcesShell>
  );
}

