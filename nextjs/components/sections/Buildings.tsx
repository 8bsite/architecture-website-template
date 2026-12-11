import type { CSSProperties } from 'react';

/** buildings: projects walked sideways: five buildings at their relative plot widths, each with a plate (animation: scene:buildings) */
export default function Buildings() {
  return (
    <section id="buildings" data-8b-section="buildings" aria-labelledby="bl-title">
      <div className="bl__pin">
        <div className="bl__track" data-8b-items=":scope > .bl__item:not(.bl__item--head):not(.bl__item--end)">
          <div className="m-block-3 bl__item bl__item--head">
            <h2 className="m-text-3" id="bl-title">Five buildings, none wider than a bus</h2>
            <p className="m-text-5">Walk the frontage. Each one stands at its real width, on a plot that had been empty for decades.</p>
          </div>
          <article className="bl__item" style={{ '--plot': "4.1", '--h': "60" } as CSSProperties}>
            <div className="bl__photo">
              <div className="bl__shift">
                <img className="bl__img" src="https://images.unsplash.com/photo-1746426693858-0b7096bbe90d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW9kZXJuJTIwbmFycm93JTIwaG91c2UlMjBmYWNhZGV8ZW58MXwxfHx8MTc5MTI5NTQ0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A narrow white building with one tall recessed window between two older houses" width="1600" height="2137" loading="lazy" />
              </div>
            </div>
            <div className="bl__plate">
              <h3 className="m-text-6">11 Kerr Lane</h3>
              <p className="m-text-4">4.1 m plot · 5 floors · 2023</p>
              <p>One tall window closes a gap that stood open since 1941. Two flats, one stair, a roof the neighbours share.</p>
            </div>
          </article>
          <article className="bl__item" style={{ '--plot': "6.2", '--h': "50" } as CSSProperties}>
            <div className="bl__photo">
              <div className="bl__shift">
                <img className="bl__img" src="https://images.unsplash.com/photo-1726000164777-1e9b9a523f79?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bW9kZXJuJTIwbmFycm93JTIwaG91c2UlMjBmYWNhZGV8ZW58MXwxfHx8MTc5MTI5NTQ0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A slim house with three cantilevered glass balconies above a garage" width="1600" height="2400" loading="lazy" />
              </div>
            </div>
            <div className="bl__plate">
              <h3 className="m-text-6">4 Saltmarket Row</h3>
              <p className="m-text-4">6.2 m plot · 4 floors · 2021</p>
              <p>Three balconies lean out over a driveway nobody used, so every floor gets the evening sun.</p>
            </div>
          </article>
          <article className="bl__item" style={{ '--plot': "7.8", '--h': "44" } as CSSProperties}>
            <div className="bl__photo">
              <div className="bl__shift">
                <img className="bl__img" src="https://images.unsplash.com/photo-1750360563453-1c02464f2e97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bW9kZXJuJTIwbmFycm93JTIwaG91c2UlMjBmYWNhZGV8ZW58MXwxfHx8MTc5MTI5NTQ0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A pale house with a deep timber-framed window above a planted terrace by the water" width="1600" height="2135" loading="lazy" style={{ objectPosition: "50% 38%" }} />
              </div>
            </div>
            <div className="bl__plate">
              <h3 className="m-text-6">Quay 27</h3>
              <p className="m-text-4">7.8 m plot · 3 floors · 2022</p>
              <p>A timber frame on the last empty plot of the quay, set back to keep the towpath wide.</p>
            </div>
          </article>
          <article className="bl__item" style={{ '--plot': "5.5", '--h': "56" } as CSSProperties}>
            <div className="bl__photo">
              <div className="bl__shift">
                <img className="bl__img" src="https://images.unsplash.com/photo-1730117574369-4aa95bebf655?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bW9kZXJuJTIwbmFycm93JTIwaG91c2UlMjBmYWNhZGV8ZW58MXwxfHx8MTc5MTI5NTQ0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A small folded grey concrete house with one large window over a parking space" width="1600" height="2400" loading="lazy" />
              </div>
            </div>
            <div className="bl__plate">
              <h3 className="m-text-6">Mill &amp; Ash corner</h3>
              <p className="m-text-4">5.5 m plot · 2 floors · 2019</p>
              <p>A folded concrete shell on thirty-eight square metres of corner: a studio above, a car below.</p>
            </div>
          </article>
          <article className="bl__item" style={{ '--plot': "9", '--h': "48" } as CSSProperties}>
            <div className="bl__photo">
              <div className="bl__shift">
                <img className="bl__img" src="https://images.unsplash.com/photo-1582586587646-b55bb2058ea4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bW9kZXJuJTIwYXBhcnRtZW50JTIwZmFjYWRlJTIwdGltYmVyfGVufDF8MXx8fDE3OTEyOTczNTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A narrow house clad in dark timber with tall dark-framed windows" width="1600" height="2400" loading="lazy" style={{ objectPosition: "50% 40%" }} />
              </div>
            </div>
            <div className="bl__plate">
              <h3 className="m-text-6">18 Weir Road</h3>
              <p className="m-text-4">9 m plot · 4 floors · 2024</p>
              <p>Two flats turned sideways to look past the neighbours, faced in timber from the old tannery roof.</p>
            </div>
          </article>
          <div className="m-block bl__item bl__item--end">
            <p className="m-text-6">Every one of them began as a line in our register.</p>
            <p>
              <a className="m-link" href="#register">Read the register</a>
            </p>
          </div>
        </div>
        <div className="bl__pavement" aria-hidden="true" />
      </div>
    </section>
  );
}
