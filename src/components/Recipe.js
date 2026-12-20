export default function Recipe() {
  return (
    <section className="recipe">
      <img src="/images/powder-bowl.webp" alt="Bright green moringa powder in a wooden bowl, with a fresh sprig beside it" width="860" height="862" loading="lazy" />
      <div>
        <h2>Tonight, try it in a paratha.</h2>
        <p>Makes 4. One teaspoon of powder is all it takes.</p>
        <p className="recipe-list">1 cup atta, 1 teaspoon MOREVA Moringa Powder, salt to taste, ¼ teaspoon ajwain if you like it, water, and ghee or oil for cooking.</p>
        <ol>
          <li>Mix the dry ingredients, then add water little by little and knead a soft dough.</li>
          <li>Cover and rest for 15 minutes.</li>
          <li>Divide into 4 and roll each one out.</li>
          <li>Cook on a hot tawa until both sides have golden spots. Brush with ghee and serve with curd.</li>
        </ol>
      </div>
    </section>
  );
}
