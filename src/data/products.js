// Prices are typed here. If a price changes in Shopify, change it here too.
const POWDER_INGREDIENTS = "Moringa oleifera leaf powder (100%).";
const TABLET_INGREDIENTS = "Moringa leaf powder, moringa gum and acacia gum.";
const POWDER_USE = "Stir half a teaspoon into drinks, smoothies, curd or everyday meals. Follow the directions on your pack.";
const TABLET_USE = "Take one tablet with water after meals. Follow the directions on your pack.";

export const products = [
  {
    handle: "moreva-moringa-powder-100g",
    variantId: "47059549061335",
    name: "Moringa Powder",
    size: "100 g",
    price: 249,
    line: "One ingredient. Stir it into the food you already make.",
    packs: ["pouch"],
    ingredients: POWDER_INGREDIENTS,
    use: POWDER_USE,
    type: "single",
  },
  {
    handle: "moreva-super-moringa-tablets-60",
    variantId: "47059552665815",
    name: "Super Moringa Tablets",
    size: "60 tablets",
    price: 299,
    line: "Moringa without measuring, mixing or the leafy taste.",
    packs: ["tablets-60"],
    ingredients: TABLET_INGREDIENTS,
    use: TABLET_USE,
    type: "single",
  },
  {
    handle: "moreva-super-moringa-tablets-120",
    variantId: "47059551584471",
    name: "Super Moringa Tablets",
    size: "120 tablets",
    price: 699,
    line: "The larger bottle, for a routine you already keep.",
    packs: ["tablets-120"],
    ingredients: TABLET_INGREDIENTS,
    use: TABLET_USE,
    type: "single",
  },
  {
    handle: "moreva-moringa-wellness-bundle",
    variantId: "47075383312599",
    name: "Daily Start",
    size: "Powder 100 g + 60 tablets",
    price: 589,
    line: "Powder for the kitchen, tablets for busy days.",
    packs: ["pouch", "tablets-60"],
    ingredients: `Powder: ${POWDER_INGREDIENTS} Tablets: ${TABLET_INGREDIENTS}`,
    use: `${POWDER_USE} ${TABLET_USE}`,
    type: "bundle",
  },
  {
    handle: "moreva-2-month-wellness-bundle",
    variantId: "47300787110103",
    name: "Daily Ritual",
    size: "Powder 100 g + 120 tablets",
    price: 899,
    line: "Both formats, with the larger bottle.",
    packs: ["pouch", "tablets-120"],
    ingredients: `Powder: ${POWDER_INGREDIENTS} Tablets: ${TABLET_INGREDIENTS}`,
    use: `${POWDER_USE} ${TABLET_USE}`,
    type: "bundle",
  },
  {
    handle: "moreva-moringa-tablets-6-month-supply-bundle",
    variantId: "47075388358871",
    name: "Ritual Reserve",
    size: "3 bottles of 120 tablets",
    price: 1999,
    line: "Three bottles, for the long run.",
    packs: ["tablets-120", "tablets-120", "tablets-120"],
    ingredients: TABLET_INGREDIENTS,
    use: TABLET_USE,
    type: "bundle",
  },
];

export const getProduct = (handle) => products.find((p) => p.handle === handle);
export const fullName = (p) => `${p.name}, ${p.size}`;
export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

export const PACKS = {
  pouch: { src: "/images/pouch.webp", width: 398, height: 701, alt: "MOREVA Moringa Powder pouch, 100 g" },
  "tablets-60": { src: "/images/tablets-60.webp", width: 404, height: 725, alt: "MOREVA Super Moringa Tablets bottle, 60 tablets" },
  "tablets-120": { src: "/images/tablets-120.webp", width: 345, height: 648, alt: "MOREVA Super Moringa Tablets bottle, 120 tablets" },
};
