/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="fq-title">
      <div className="fq__inner">
        <div className="fq__head" data-8b-motion="step">
          <h2 className="m-text-3" id="fq-title">Questions we hear on site</h2>
          <p className="m-text-5">The short answers. The long ones we give on the pavement, in front of your plot.</p>
        </div>
        <div className="fq__list" data-8b-items=":scope > details">
          <details className="fq__item">
            <summary>
              <span className="m-text-6">How narrow is too narrow?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p>We have built on 2.9 metres. Below about 2.4 metres a stair and a room no longer fit side by side, so we look at the plot behind or above instead.</p>
          </details>
          <details className="fq__item">
            <summary>
              <span className="m-text-6">What does a first visit cost?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p>Nothing. We walk the plot with you and tell you what the rules allow; only then do we quote for a scan and a feasibility study.</p>
          </details>
          <details className="fq__item">
            <summary>
              <span className="m-text-6">Do you only work in this city?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p>Most of our buildings are within an hour of the studio, because we want to be on site every week. We take on one plot further away each year.</p>
          </details>
          <details className="fq__item">
            <summary>
              <span className="m-text-6">Who owns the plots on the register?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p>Private owners, the council and two housing associations. We list a plot only when its owner agrees, and we never pass on their details.</p>
          </details>
          <details className="fq__item">
            <summary>
              <span className="m-text-6">How long from scan to keys?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p>About two years: three months of scan and design, nine to twelve months of planning, then seven to ten months on site.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
