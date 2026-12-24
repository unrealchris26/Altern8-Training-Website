// Free Recipes (Resources → Free Recipes), newest first.
//
// This project doesn't pull posts from WordPress, so the recipes live here,
// copied from the live posts. Each recipe has its own page at the same URL as
// on the live site (/<slug>, e.g. /shakshuka). Photos are copies of the
// posts' featured images in /public/images/recipes.
//
// To add a recipe: put its photo in /public/images/recipes and add an entry
// in date order. The listing pages, pagination and recipe page update on
// their own. Two posts filed under Free Recipes on the live site aren't
// recipes and are left out: "Personal Coaching That Delivers Real Fitness
// Results" and "Why North Shore Sydney Loves Personal Trainers".
//
// Recipe text is word for word from the live posts. Only copy-paste glitches
// were fixed (missing spaces such as "5-6eggs", a stray "’" after "sauté"),
// and empty or stray headings ("Nutrition") were left out.

import { others, paging } from "./paging";
import { site } from "./site";

export type IngredientGroup = {
  /** Sub-heading such as "Serving"; none for the main list. */
  heading?: string;
  items: readonly string[];
};

export type Recipe = {
  title: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  /** URL segment, the same as the live post's: /<slug>. */
  slug: string;
  /** Photo in /public/images/recipes. */
  image: string;
  width: number;
  height: number;
  /** CSS object-position for the crop. Portrait photos sit lower to centre the dish. */
  focus?: string;
  /** Short intro for the cards. */
  intro: string;
  /** The post's own intro, for the recipe page. Falls back to `intro`. */
  description?: string;
  serves?: string;
  ingredients: readonly IngredientGroup[];
  steps: readonly string[];
  tip?: string;
};

const PORTRAIT_FOCUS = "50% 60%";

export const recipes: readonly Recipe[] = [
  {
    title: "Prosciutto-wrapped salmon skewers",
    date: "2025-03-18",
    slug: "prosciutto-wrapped-salmon-skewers",
    image: "/images/recipes/Prosciutto-wrapped-salmon-skewers.jpg",
    width: 800,
    height: 450,
    intro: "Less is more! Salmon, fresh basil and prosciutto. You don't need anything else.",
    description:
      "Less is more! Salmon, fresh basil and prosciutto. You don’t need anything else in these flavour-dense skewers for the buffet.",
    ingredients: [
      {
        heading: "Salmon skewers",
        items: [
          "60 ml fresh basil, finely chopped",
          "450 g salmon, frozen in pieces",
          "1 pinch ground black pepper",
          "100 g prosciutto, in slices",
          "1 tbsp olive oil",
          "8 wooden skewers",
        ],
      },
      { heading: "Serving", items: ["225 ml mayonnaise"] },
    ],
    steps: [
      "Soak the skewers.",
      "Chop the basil finely with a sharp knife.",
      "Cut the almost thawed lax-filet pieces length-wise and mount on the skewers.",
      "Roll the skewers in the chopped basil and pepper.",
      "Slice the prosciutto into thin strips and wrap around the salmon.",
      "Cover in olive oil and fry in a pan, oven or on the grill.",
      "Serve with the mayonnaise or a hearty salad and a rich aioli.",
    ],
    tip: "Frozen salmon pieces work very well. It’s easier to thread them on the skewer when the fish is still a little bit frozen.",
  },
  {
    title: "Ratatouille with baked eggs",
    date: "2025-03-03",
    slug: "ratatouille-with-baked-eggs",
    image: "/images/recipes/Ratatouille-with-baked-eggs.jpg",
    width: 2161,
    height: 1440,
    intro:
      "This classic French stew calls for a rendezvous with some of our favourite low carb veggies.",
    description:
      "This classic French stew calls for a rendezvous with some of our favourite low carb veggies. Eggplant, zucchini, tomatoes and bell pepper come together in this luscious dish with a yummy sunny surprise on top. It’s budget-friendly and ready to please the whole family.",
    ingredients: [
      {
        items: [
          "1 eggplant",
          "1 zucchini",
          "1 green bell pepper",
          "1 yellow onion",
          "4 tbsp olive oil",
          "1 garlic clove, minced",
          "2 tsp dried coriander leaves",
          "2 tsp paprika powder",
          "salt and pepper",
          "1 can strained tomatoes, 400 g",
          "8 eggs",
        ],
      },
      { heading: "Serving", items: ["1 green chilli pepper", "4 tbsp olive oil", "125 ml olives"] },
    ],
    steps: [
      "Cut vegetables into even-sized pieces. Sauté in olive oil until soft. Use a large frying pan or saucepan with high sides. Add garlic and spices. Salt and pepper to taste. Pour in tomatoes and let simmer for 25 minutes or more.",
      "Form small holes and gently crack an egg into each hole.",
      "Put a lid on and let simmer on medium-high heat for at least 10 minutes or until the egg whites are set. If you want the eggs well done, transfer the skillet to the oven and bake for a few more minutes.",
      "Serve with extra olive oil, thinly sliced chilli and olives.",
    ],
  },
  {
    title: "Seafood salad with avocado",
    date: "2025-02-26",
    slug: "seafood-salad-with-avocado",
    image: "/images/recipes/Seafood-salad-with-avocado.jpg",
    width: 2160,
    height: 1440,
    intro:
      "A fresh and tasty seafood salad with shrimp and salmon that are excellent sources of protein.",
    description:
      "A fresh and tasty seafood salad with shrimp and salmon that are excellent sources of protein. When avocado, mayonnaise and sour cream are added, the combination of healthy fats make this an excellent low carb meal.",
    ingredients: [
      {
        items: [
          "450 g cooked salmon, bite-sized pieces",
          "450 g cooked shrimp, chopped",
          "125 ml avocados, chopped",
          "2 tbsp lime juice",
          "125 ml mayonnaise",
          "75 ml sour cream",
          "1 garlic clove",
          "1 tsp salt",
          "¼ tsp white pepper",
          "60 ml red onions, finely minced",
          "75 ml cucumber, chopped",
          "75 ml tomatoes, chopped (optional)",
        ],
      },
    ],
    steps: [
      "In a mixing bowl, combine lime juice, mayonnaise, sour cream, garlic, salt, pepper, and minced onion. Set aside.",
      "In a larger bowl, toss together salmon, shrimp, avocado, cucumber, and tomato.",
      "Pour mayonnaise dressing over the seafood and vegetables and toss gently to combine.",
      "Let chill 20 to 30 minutes before serving.",
    ],
  },
  {
    title: "Shakshuka",
    date: "2025-02-19",
    slug: "shakshuka",
    image: "/images/recipes/Shakshuka.jpg",
    width: 800,
    height: 600,
    // The post has no intro of its own.
    intro: "Eggs gently baked in a rich tomato sauce, straight from the pan.",
    serves: "5-6",
    ingredients: [
      {
        items: [
          "1 tbsp olive oil",
          "1/2 medium brown or white onion, peeled and diced",
          "1 clove garlic, minced",
          "1 medium green or red bell pepper, chopped",
          "4 cups ripe diced tomatoes, or 2 cans (14 oz. each) diced tomatoes",
          "2 tbsp tomato paste",
          "1 tsp chili powder (mild)",
          "1 tsp cumin",
          "1 tsp paprika",
          "Pinch of cayenne pepper (or more to taste– spicy!)",
          "Pinch of sugar (optional, to taste)",
          "Salt and pepper to taste",
          "5-6 eggs",
          "1/2 tbsp fresh chopped parsley (optional, for garnish)",
        ],
      },
    ],
    steps: [
      "Heat a deep, large skillet or sauté pan on medium. Slowly warm olive oil in the pan. Add chopped onion, sauté for a few minutes until the onion begins to soften. Add garlic and continue to sauté till mixture is fragrant.",
      "Add the bell peppers and sauté for 5-6 mins",
      "Add tomatoes and tomato paste to pan, stir till blended. Add spices and sugar, stir well, and allow mixture to simmer over medium heat for 5-7 minutes till it starts to reduce. At this point, you can taste the mixture and spice it according to your preferences. Crack the eggs, one at a time, directly over the tomato mixture, making sure to space them evenly over the sauce. I usually place 4-5 eggs around the outer edge and 1 in the center. The eggs will cook “over easy” style on top of the tomato sauce.",
      "Cover the pan. Allow mixture to simmer for 10-15 minutes, or until the eggs are cooked and the sauce has slightly reduced. Keep an eye on the skillet to make sure that the sauce doesn’t reduce too much, which can lead to burning. Some people prefer their shakshuka eggs runnier. If this is your preference, let the sauce reduce for a few minutes before cracking the eggs on top– then, cover the pan and cook the eggs to taste. Garnish with the chopped parsley, if desired. Shakshuka can be eaten for breakfast, lunch, or dinner.",
    ],
  },
  {
    title: "Keto beef ramen",
    date: "2025-02-10",
    slug: "keto-beef-ramen",
    image: "/images/recipes/Keto-beef-ramen.jpg",
    width: 602,
    height: 903,
    focus: PORTRAIT_FOCUS,
    intro: "Noodle on this: spicy Asian noodle soup with noodles that aren't noodles.",
    description:
      "Noodle on this: spicy Asian noodle soup with noodles that aren’t noodles. Well, perhaps they are noodles, but they’re noodles without the carbs. For a flavourful keto take on this ramen-esque classic, dig into a tasty bowl with beef, broth, bok choy, and eggs. Plus noodles",
    ingredients: [
      {
        items: [
          "4 garlic cloves, minced",
          "2 tbsp sriracha sauce",
          "650 g ribeye steaks, thinly sliced",
          "4 eggs",
          "80 ml coconut oil",
          "salt and pepper, to taste",
          "550 g bok choy, roughly chopped",
          "425 g shirataki noodles or zucchini noodles",
          "950 ml beef broth",
          "60 ml sesame oil",
          "240 ml (100 g) scallions, chopped",
          "2 tbsp sesame seeds",
          "120 ml (8 g) fresh cilantro, chopped",
          "1 tsp chili flakes (optional)",
        ],
      },
    ],
    steps: [
      "Mix the garlic and sriracha sauce in a large bowl. Add the beef and mix until thoroughly coated. Set aside to marinate for at least 10 minutes.",
      "Place the eggs in a pot and cover with water. Bring to a boil and cook for 5 minutes for soft-boiled eggs and 8 minutes for hard-boiled eggs. Transfer eggs to an ice bath for about 2 minutes, to prevent further cooking. They will also peel easier!",
      "Add the coconut oil to a large skillet, and warm over medium high heat. Season pan with a pinch of salt and pepper, and then add the bok choy, mixing with tongs until tender crisp. Remove bok choy from pan and set aside. Add the beef to the pan and cook until browned. Transfer to a plate.",
      "Add the noodles to a colander and rinse thoroughly with cold water. In a large pot, add beef broth, and bring to a boil. Lower the heat and add the noodles. Simmer for a few minutes.",
      "Remove the pot from the heat, add sesame oil and stir.",
      "Place the fried beef and vegetables in serving bowls. Ladle the noodles and broth into the bowls and garnish with sesame seeds, a sliced soft-boiled egg, and cilantro. Add extra sriracha sauce or chili flakes if you like it spicier!",
    ],
  },
  {
    title: 'Low-carb "Gumbalaya"',
    date: "2025-02-06",
    slug: "low-carb-gumbalaya",
    image: "/images/recipes/2L2jCYC9R6iA83DQVPW6_Low-carb_Gumbalaya.jpg",
    width: 602,
    height: 903,
    focus: PORTRAIT_FOCUS,
    intro: "Gumbalaya is not really a thing. Until now.",
    description:
      "Gumbalaya is not really a thing. Until now. There’s gumbo and there’s jambalaya, but Kristie has taken the best bits from both and it’s delicious! Gumbalaya is very hearty with a thick broth, chicken, kielbasa and shrimp. It has just a few veggies and is tasty on its own or served over cauli rice.",
    ingredients: [
      {
        items: [
          "120 ml coconut oil or bacon fat",
          "1.1 kg boneless chicken thighs",
          "2 minced garlic cloves",
          "1 (110 g) yellow onion",
          "1 (140 g) small green bell pepper",
          "3 (120 g) celery stalks chopped",
          "85 g fresh okra",
          "800 g (800 ml) crushed tomatoes",
          "120 ml water",
          "475 ml beef broth",
          "1 tsp salt",
          "1 tsp cajun seasoning",
          "1 tsp gumbo filé",
          "1⁄8 tsp cayenne pepper",
          "350 g kielbasa thinly sliced",
          "450 g shrimp peeled and deveined",
        ],
      },
    ],
    steps: [
      "Melt coconut oil or bacon fat in a large cast iron skillet. Add cubed chicken and minced garlic. Mix and sauté until chicken is browned.",
      "Add sliced onion and green bell pepper and stir with chicken until vegetables are soft. Add salt, cajun seasoning, gumbo filé and cayenne. Stir into chicken mix and continue to cook for a minute.",
      "Add the thinly sliced kielbasa, celery, okra and crushed tomatoes along with water and bone broth. Stir until well mixed.",
      "Return the pan to a low boil and continue stirring as the sauce thickens. Let the gumbalaya simmer on low heat for at least 15 minutes. The longer it simmers, the more intense the flavour will be.",
      "When the vegetables are tender and the sauce has thickened, add the shrimp and simmer for two to three minutes until shrimp is pink and cooked through.",
    ],
    tip: "If you purchase broth, please be sure to check the ingredients and the nutritional information. Also, store bought broth often tends to be low in fat. For these reasons, it is generally a good idea to make your own bone broth.",
  },
  {
    title: "Garlic mushroom chicken thighs",
    date: "2025-01-24",
    slug: "garlic-mushroom-chicken-thighs",
    image: "/images/recipes/Garlic-mushroom-chicken-thighs.jpg",
    width: 602,
    height: 903,
    focus: PORTRAIT_FOCUS,
    intro: "A creamy chicken with butter-fried mushrooms, garlic and parmesan.",
    description:
      "Here’s an absolutely ravishing, creamy chicken with butter-fried mushrooms, garlic, parmesan and herbs. Serve with a simple green salad or a side dish of your choice.",
    ingredients: [
      {
        items: [
          "4 tbsp butter",
          "3 garlic cloves, minced",
          "225 g mushrooms, roughly chopped",
          "650 g boneless chicken thighs",
          "1 tsp onion powder",
          "1 tsp garlic powder",
          "1 tsp dried thyme",
          "½ tsp dried rosemary",
          "salt and pepper",
          "2 tbsp olive oil",
          "300 ml heavy whipping cream or crème fraîche",
          "50 g parmesan cheese, grated",
        ],
      },
    ],
    steps: [
      "Heat butter in a frying pan over medium heat. Add garlic and fry until golden. Add mushrooms and fry until soft. Salt and pepper to taste. Remove the mushrooms from the pan and set aside.",
      "Combine the spices and pat the chicken thighs with the mixture. Fry in olive oil in the same pan for 6-7 minutes on each side. It might take longer time, depending on the size of the thighs. The inner temperature should be 72°C. Remove the chicken from the pan and keep warm.",
      "Add cream and parmesan in the same frying pan. Bring to a boil, then lower the temperature and simmer for 5 minutes, stirring continuously, until the sauce thickens. Salt and pepper to taste.",
      "Add the chicken thighs back into the frying pan to warm. Serve with leafy greens or a side dish of your choice.",
    ],
    tip: "In this recipe we used boneless, skinless chicken thigh fillets, which are slightly fattier and tastier than chicken breast. You can of course also use bone-in thighs with or without skin, chicken breast, turkey, pork fillet or pork chops. Adjust the cooking time accordingly. If using chicken thighs with skin, fry until skin is crispy and inside cooked.",
  },
];

export const recipesBase = site.resources.recipesHref;

export const recipeHref = (r: Recipe) => `/${r.slug}`;

export const recipeBySlug = (slug: string) => recipes.find((r) => r.slug === slug);

export const moreRecipes = (r: Recipe) => others(recipes, r);

// Page 1: the latest recipe as the featured card, then 6 in the grid.
// Later pages: 6 in the grid.
export const {
  totalPages,
  pageHref,
  forPage: recipesForPage,
} = paging(recipes, recipesBase, 6);
