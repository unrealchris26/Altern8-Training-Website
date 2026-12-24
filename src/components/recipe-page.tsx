import { formatDate } from "@/lib/dates";
import { site } from "@/lib/site";
import { type Recipe, moreRecipes, recipesBase } from "@/lib/recipes";
import { NutritionCta, recipeCard } from "./free-recipes";
import {
  AllLink,
  BackLink,
  CARD,
  CardGrid,
  CardSection,
  EYEBROW,
  H3,
  INNER,
  PostHero,
  ResourcesShell,
  SECTION,
} from "./resources-ui";

// schema.org Recipe, for search results. Only fields the post itself has.
function RecipeJsonLd({ recipe }: { recipe: Recipe }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    image: [`${site.url}${recipe.image}`],
    datePublished: recipe.date,
    description: recipe.description ?? recipe.intro,
    author: { "@type": "Organization", name: site.name },
    recipeIngredient: recipe.ingredients.flatMap((g) => g.items),
    recipeInstructions: recipe.steps.map((text) => ({ "@type": "HowToStep", text })),
    ...(recipe.serves ? { recipeYield: `Serves ${recipe.serves}` } : {}),
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function Hero({ recipe }: { recipe: Recipe }) {
  const count = recipe.ingredients.reduce((n, g) => n + g.items.length, 0);
  const facts = [
    `${count} ingredients`,
    `${recipe.steps.length} steps`,
    ...(recipe.serves ? [`Serves ${recipe.serves}`] : []),
  ];
  return (
    <PostHero
      back={<BackLink href={recipesBase}>All recipes</BackLink>}
      eyebrow={
        <>
          Free recipe ·{" "}
          <time dateTime={recipe.date} className="whitespace-nowrap">
            {formatDate(recipe.date)}
          </time>
        </>
      }
      title={recipe.title}
      image={{ src: recipe.image, width: recipe.width, height: recipe.height }}
      focus={recipe.focus}
    >
      <p className="m-0 max-w-[54ch] text-[19px] leading-[1.6] text-[#C9C6BF]">
        {recipe.description ?? recipe.intro}
      </p>
      <ul aria-label="At a glance" className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {facts.map((f) => (
          <li
            key={f}
            className="inline-flex h-10 items-center rounded-full border border-[#2A2A2A] px-4 text-[14px] font-semibold text-[#F5F3EE]"
          >
            {f}
          </li>
        ))}
      </ul>
    </PostHero>
  );
}

function Ingredients({ recipe }: { recipe: Recipe }) {
  return (
    <div className={`${CARD} flex min-w-0 flex-col gap-6 self-start rounded-[24px] p-8 max-sm:p-6`}>
      <h2 className={H3}>Ingredients</h2>
      {recipe.ingredients.map((group, gi) => (
        <div key={group.heading ?? gi} className="flex flex-col gap-3">
          {group.heading && <h3 className={`${EYEBROW} text-[11px] text-[#8A877F]`}>{group.heading}</h3>}
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {group.items.map((item) => (
              <li key={item}>
                {/* Tick off ingredients while cooking. */}
                <label className="flex cursor-pointer items-start gap-3 rounded-[10px] py-1.5 text-[16px] leading-[1.5] text-[#F5F3EE] has-[:checked]:text-[#6E6B64] has-[:checked]:line-through">
                  <input
                    type="checkbox"
                    className="mt-[3px] size-[18px] flex-none cursor-pointer accent-[#FBCE07]"
                  />
                  <span className="min-w-0">{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Method({ recipe }: { recipe: Recipe }) {
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <h2 className={H3}>Method</h2>
      <ol className="m-0 flex list-none flex-col gap-7 p-0">
        {recipe.steps.map((step, i) => (
          <li key={i} className="flex gap-5 max-sm:gap-4">
            <span
              aria-hidden
              className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-volt font-sans text-[16px] font-extrabold text-[#111111]"
            >
              {i + 1}
            </span>
            <p className="m-0 min-w-0 pt-1.5 text-[17px] leading-[1.7] text-[#C9C6BF]">
              <span className="sr-only">Step {i + 1}: </span>
              {step}
            </p>
          </li>
        ))}
      </ol>
      {recipe.tip && (
        <aside aria-label="Tip" className={`${CARD} mt-2 flex flex-col gap-3 rounded-[24px] p-8 max-sm:p-6`}>
          <p className={`${EYEBROW} text-[12px] text-volt`}>Tip</p>
          <p className="m-0 text-[16px] leading-[1.7] text-[#C9C6BF]">{recipe.tip}</p>
        </aside>
      )}
    </div>
  );
}

function More({ recipe }: { recipe: Recipe }) {
  const more = moreRecipes(recipe);
  if (more.length === 0) return null;
  return (
    <CardSection
      id="more-title"
      title={
        <>
          More from <span className="whitespace-nowrap text-volt">the kitchen.</span>
        </>
      }
      aside={<AllLink href={recipesBase}>All recipes</AllLink>}
    >
      <CardGrid items={more.map(recipeCard)} cta="Get the recipe" />
    </CardSection>
  );
}

export function RecipePage({ recipe }: { recipe: Recipe }) {
  return (
    <ResourcesShell>
      <RecipeJsonLd recipe={recipe} />
      <Hero recipe={recipe} />
      <section aria-label="Recipe" className={`${SECTION} pb-28 max-sm:pb-20`}>
        <div className={`${INNER} grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]`}>
          <Ingredients recipe={recipe} />
          <Method recipe={recipe} />
        </div>
      </section>
      <More recipe={recipe} />
      <NutritionCta />
    </ResourcesShell>
  );
}
