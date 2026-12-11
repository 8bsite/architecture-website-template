/** neighbours: three testimonials on blocks at stepped heights, with one photo */
export default function Neighbours() {
  return (
    <section id="neighbours" data-8b-section="neighbours" aria-labelledby="nb-title">
      <div className="nb__inner">
        <h2 className="m-text-3 nb__title" id="nb-title">What the neighbours said</h2>
        <div className="nb__quotes" data-8b-motion="step" data-8b-items=":scope > figure">
          <figure className="m-block nb__quote">
            <blockquote>
              <p>“They filmed my shopfront for a whole day, then asked what colour I would paint it if I could. The house next door is that colour now.”</p>
            </blockquote>
            <figcaption>
              <strong className="m-text-6">Ines Calder</strong>
              <span>Florist, Ropewalk</span>
            </figcaption>
          </figure>
          <figure className="m-block-2 nb__quote">
            <blockquote>
              <p>“I expected two years of scaffolding. It took seven months, and the pavement was never closed once.”</p>
            </blockquote>
            <figcaption>
              <strong className="m-text-6">Tom Abara</strong>
              <span>Lives at 9 Kerr Lane</span>
            </figcaption>
          </figure>
          <figure className="m-block-3 nb__quote">
            <blockquote>
              <p>“The gap behind our garden was nettles for forty years. Now there is a stair, and two children who wave from it.”</p>
            </blockquote>
            <figcaption>
              <strong className="m-text-6">Margit Holm</strong>
              <span>Weir Road</span>
            </figcaption>
          </figure>
        </div>
        <div className="m-photo nb__photo" data-8b-motion="resolve">
          <img className="m-photo__img" src="https://images.unsplash.com/photo-1764866261011-1fdfb1b45c4b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGFzdGVsJTIwZmFjYWRlJTIwc2h1dHRlcnN8ZW58MXwxfHx8MTc5MTI5NzM1Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Two terraced houses side by side, one painted yellow and one pale blue" width="1600" height="1994" loading="lazy" />
        </div>
        <div className="nb__floor" aria-hidden="true" />
      </div>
    </section>
  );
}
