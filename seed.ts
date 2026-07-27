import { db } from "./src/lib/db";
import { categories, products, productImages, scentNotes } from "./src/lib/db/schema";

async function seed() {
  console.log("🌱 Seeding Luxe Elixir Cosmetics...");

  // Create category
  const [perfumeOils] = await db
    .insert(categories)
    .values({
      name: "Perfume Oils",
      slug: "perfume-oils",
      description: "Handcrafted luxury perfume oils in amber glass",
      sortOrder: 1,
    })
    .returning();

  console.log("✅ Category created:", perfumeOils.name);

  // Create Garden Kisses
  const [gardenKisses] = await db
    .insert(products)
    .values({
      name: "Garden Kisses",
      slug: "garden-kisses",
      description:
        "A luminous floral embrace that captures the essence of a sun-drenched garden in full bloom. Garden Kisses opens with bright citrus and berry notes before unfolding into a heart of white flowers, settling into a warm, honeyed amber base that lingers like a secret on the skin.",
      shortDescription:
        "Raspberry, neroli and Amalfi lemon settle into white honey, patchouli and amber.",
      price: "48.00",
      sku: "LEC-GK-35",
      inventoryQuantity: 50,
      status: "active",
      featured: true,
      categoryId: perfumeOils.id,
      volume: "35ml | 1.2 fl. oz",
      ingredients:
        "Simmondsia Chinensis (Jojoba) Oil, Fragrance (Parfum), Tocopherol (Vitamin E). Contains natural essential oils of raspberry, neroli, lemon, jasmine, gardenia, honey, patchouli and amber.",
      howToUse:
        "Apply 2-3 drops to pulse points—wrists, neck, behind ears. The warmth of your skin will release the scent throughout the day. Reapply as desired. For external use only.",
      story:
        "Garden Kisses was born from a morning walk through an English garden after rain. The perfumer wanted to bottle that moment when petals are still wet, the air is thick with possibility, and every breath feels like a new beginning.",
    })
    .returning();

  // Create Silk & Saffron
  const [silkSaffron] = await db
    .insert(products)
    .values({
      name: "Silk & Saffron",
      slug: "silk-and-saffron",
      description:
        "An intoxicating oriental journey that wraps you in golden warmth. Silk & Saffron begins with an energising burst of coffee and citrus, deepens into an opulent floral heart, and dries down to a rich, gourmand base of vanilla, cacao, and precious woods. For those who command the room.",
      shortDescription:
        "Almond, coffee and bergamot unfold into tuberose and jasmine, settling in tonka bean, cacao and sandalwood.",
      price: "52.00",
      sku: "LEC-SS-35",
      inventoryQuantity: 50,
      status: "active",
      featured: true,
      categoryId: perfumeOils.id,
      volume: "35ml | 1.2 fl. oz",
      ingredients:
        "Simmondsia Chinensis (Jojoba) Oil, Fragrance (Parfum), Tocopherol (Vitamin E). Contains natural essential oils of almond, coffee, bergamot, lemon, tuberose, jasmine, orange blossom, orris, Bulgarian rose, tonka bean, cacao, vanilla, praline, sandalwood, musk, amber, cashmere wood, cinnamon, patchouli and cedar.",
      howToUse:
        "Apply 2-3 drops to pulse points—wrists, neck, behind ears. The warmth of your skin will release the scent throughout the day. Reapply as desired. For external use only.",
      story:
        "Silk & Saffron was inspired by the spice markets of Marrakech and the silk routes that carried precious cargo across continents. It is a scent for the bold, the curious, and those who collect memories like treasures.",
    })
    .returning();

  console.log("✅ Products created:", gardenKisses.name, "&", silkSaffron.name);

  // Add product images (placeholder URLs — replace with actual Supabase Storage URLs)
  await db.insert(productImages).values([
    {
      productId: gardenKisses.id,
      url: "/images/garden-kisses-hero.jpg",
      altText: "Garden Kisses perfume oil in amber glass bottle with gold dropper",
      sortOrder: 0,
      isPrimary: true,
    },
    {
      productId: gardenKisses.id,
      url: "/images/garden-kisses-lifestyle.jpg",
      altText: "Garden Kisses perfume oil among flowers and silk",
      sortOrder: 1,
      isPrimary: false,
    },
    {
      productId: silkSaffron.id,
      url: "/images/silk-saffron-hero.jpg",
      altText: "Silk & Saffron perfume oil in amber glass bottle with gold dropper",
      sortOrder: 0,
      isPrimary: true,
    },
    {
      productId: silkSaffron.id,
      url: "/images/silk-saffron-lifestyle.jpg",
      altText: "Silk & Saffron perfume oil with golden accents",
      sortOrder: 1,
      isPrimary: false,
    },
  ]);

  console.log("✅ Product images added");

  // Add scent notes for Garden Kisses
  await db.insert(scentNotes).values([
    // Top notes
    { productId: gardenKisses.id, noteType: "top", name: "Raspberry", sortOrder: 0 },
    { productId: gardenKisses.id, noteType: "top", name: "Neroli", sortOrder: 1 },
    { productId: gardenKisses.id, noteType: "top", name: "Amalfi Lemon", sortOrder: 2 },
    // Middle notes
    { productId: gardenKisses.id, noteType: "middle", name: "Jasmine", sortOrder: 0 },
    { productId: gardenKisses.id, noteType: "middle", name: "African Orange Flower", sortOrder: 1 },
    { productId: gardenKisses.id, noteType: "middle", name: "Gardenia", sortOrder: 2 },
    // Base notes
    { productId: gardenKisses.id, noteType: "base", name: "White Honey", sortOrder: 0 },
    { productId: gardenKisses.id, noteType: "base", name: "Patchouli", sortOrder: 1 },
    { productId: gardenKisses.id, noteType: "base", name: "Amber", sortOrder: 2 },
  ]);

  // Add scent notes for Silk & Saffron
  await db.insert(scentNotes).values([
    // Top notes
    { productId: silkSaffron.id, noteType: "top", name: "Almond", sortOrder: 0 },
    { productId: silkSaffron.id, noteType: "top", name: "Coffee", sortOrder: 1 },
    { productId: silkSaffron.id, noteType: "top", name: "Bergamot", sortOrder: 2 },
    { productId: silkSaffron.id, noteType: "top", name: "Lemon", sortOrder: 3 },
    // Middle notes
    { productId: silkSaffron.id, noteType: "middle", name: "Tuberose", sortOrder: 0 },
    { productId: silkSaffron.id, noteType: "middle", name: "Jasmine Sambac", sortOrder: 1 },
    { productId: silkSaffron.id, noteType: "middle", name: "Orange Blossom", sortOrder: 2 },
    { productId: silkSaffron.id, noteType: "middle", name: "Orris", sortOrder: 3 },
    { productId: silkSaffron.id, noteType: "middle", name: "Bulgarian Rose", sortOrder: 4 },
    // Base notes
    { productId: silkSaffron.id, noteType: "base", name: "Tonka Bean", sortOrder: 0 },
    { productId: silkSaffron.id, noteType: "base", name: "Cacao", sortOrder: 1 },
    { productId: silkSaffron.id, noteType: "base", name: "Vanilla", sortOrder: 2 },
    { productId: silkSaffron.id, noteType: "base", name: "Praline", sortOrder: 3 },
    { productId: silkSaffron.id, noteType: "base", name: "Sandalwood", sortOrder: 4 },
    { productId: silkSaffron.id, noteType: "base", name: "Musk", sortOrder: 5 },
    { productId: silkSaffron.id, noteType: "base", name: "Amber", sortOrder: 6 },
    { productId: silkSaffron.id, noteType: "base", name: "Cashmere Wood", sortOrder: 7 },
    { productId: silkSaffron.id, noteType: "base", name: "Cinnamon", sortOrder: 8 },
    { productId: silkSaffron.id, noteType: "base", name: "Patchouli", sortOrder: 9 },
    { productId: silkSaffron.id, noteType: "base", name: "Cedar", sortOrder: 10 },
  ]);

  console.log("✅ Scent notes added");
  console.log("\n🎉 Seed complete!");
  console.log("Products:");
  console.log(`  • Garden Kisses — £48.00`);
  console.log(`  • Silk & Saffron — £52.00`);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
