/** colours: six full-width colour bands, each with a name, a sentence and where it is used (animation: scene:colours) */
export default function Colours() {
  return (
    <section id="colours" data-8b-section="colours" aria-labelledby="co-title">
      <div className="co__head">
        <h2 className="m-text-3" id="co-title">Borrowed colours</h2>
        <p className="m-text-5">We never choose a colour from a fan deck. Each building takes its colours from the street it stands in, measured off the day-long scan.</p>
      </div>
      <ol className="co__bands" data-8b-items=":scope > li">
        <li className="co__band co__band--sand">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Ropewalk sand</h3>
            <p>The render of No. 7, painted in 1932 and repainted the same colour four times since.</p>
            <p className="m-text-4">9 Ropewalk, ground floor</p>
          </div>
        </li>
        <li className="co__band co__band--brick">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Quay brick</h3>
            <p>The fired brick of the warehouse next door, matched in a glazed tile.</p>
            <p className="m-text-4">Quay 27, window frame</p>
          </div>
        </li>
        <li className="co__band co__band--door">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Weir Road door</h3>
            <p>A front door painted in 1958, the only green on the street.</p>
            <p className="m-text-4">18 Weir Road, stair</p>
          </div>
        </li>
        <li className="co__band co__band--plaster">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Kerr Lane plaster</h3>
            <p>The pale lime of the terrace, taken at noon when it reads warmest.</p>
            <p className="m-text-4">11 Kerr Lane, façade</p>
          </div>
        </li>
        <li className="co__band co__band--tram">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Saltmarket tram blue</h3>
            <p>The old tram shelter on the corner, a bus stop now and still this blue.</p>
            <p className="m-text-4">4 Saltmarket Row, balconies</p>
          </div>
        </li>
        <li className="co__band co__band--night">
          <div className="co__fill" aria-hidden="true" />
          <div className="co__label">
            <h3 className="m-text-6">Midnight asphalt</h3>
            <p>The last line of every scan, when the street lamps are the only colour left.</p>
            <p className="m-text-4">Every building, doors and rails</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
