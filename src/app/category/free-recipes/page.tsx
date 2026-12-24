import type { Metadata } from "next";
import { FreeRecipes } from "@/components/free-recipes";
import { SiteHeader } from "@/components/site-header";

// Same URL as on the live site (Resources → Free Recipes).
export const metadata: Metadata = {
  title: "Free Recipes | Altern8 Training",
  description:
    "Simple, low-carb recipes from the Altern8 Training kitchen in St Ives. Easy to cook and made to fuel your training.",
};

export default function FreeRecipesPage() {
  return (
    <main className="relative isolate overflow-clip">
      <SiteHeader section="Resources" />
      <FreeRecipes page={1} />
    </main>
  );
}
