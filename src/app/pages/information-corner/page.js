import Recipe from "@/components/Recipe";

export const metadata = { title: "Journal", description: "Recipes and simple ways to use moringa powder at home.", alternates: { canonical: "/pages/information-corner" } };

export default function Journal() {
  return (
    <div className="wrap page">
      <h1>Journal</h1>
      <p className="lead">Recipes and simple ways to use moringa.</p>
      <Recipe />
      <section className="section prose narrow">
        <h2>Three easy ways to begin</h2>
        <h3>In warm water</h3><p>Stir half a teaspoon into 50 to 75 ml of lukewarm water.</p>
        <h3>In a smoothie</h3><p>Blend half a teaspoon into the smoothie you already like.</p>
        <h3>With a meal</h3><p>Mix a pinch or a small spoonful into rice, dal, curd or chaas.</p>
        <h2>More to read</h2>
        <p><a href="/blogs/what-is-moringa-powder-benefits-nutrition-and-uses/how-to-use-moringa-powder">How to use moringa powder</a></p>
        <p><a href="/blogs/what-is-moringa-powder-benefits-nutrition-and-uses/what-is-moringa-powder">What is moringa powder?</a></p>
      </section>
    </div>
  );
}
