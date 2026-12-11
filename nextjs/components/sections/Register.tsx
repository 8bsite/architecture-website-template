/** register: table of entries with status badges (demo: a public list of plots) */
export default function Register() {
  return (
    <section id="register" data-8b-section="register" aria-labelledby="rg-title">
      <div className="rg__inner">
        <div className="rg__head" data-8b-motion="step">
          <div className="rg__stripes" aria-hidden="true">
            <span data-8b-motion="band" />
            <span data-8b-motion="band" />
            <span data-8b-motion="band" />
          </div>
          <h2 className="m-text-3" id="rg-title">The gap register</h2>
          <p className="m-text-5">A public list of every plot under ten metres wide we have measured in the city. If you own one, or live beside one, it may already be here.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Add a plot</span>
          </a>
        </div>
        <table className="rg__table">
          <caption className="sr-only">Plots under ten metres wide on the register, with width, depth, orientation and status</caption>
          {" "}
          <thead>
            <tr>
              <th className="m-text-4" scope="col">Plot</th>
              <th className="m-text-4" scope="col">Width</th>
              <th className="m-text-4" scope="col">Depth</th>
              <th className="m-text-4" scope="col">Faces</th>
              <th className="m-text-4" scope="col">Status</th>
            </tr>
          </thead>
          <tbody data-8b-items=":scope > tr">
            <tr>
              <td>Behind 3 Cooper Street</td>
              <td data-label="Width">3.6 m</td>
              <td data-label="Depth">22 m</td>
              <td data-label="Faces">North</td>
              <td>
                <span className="m-badge">Mapped</span>
              </td>
            </tr>
            <tr>
              <td>Between 18 and 20 Weir Road</td>
              <td data-label="Width">4.8 m</td>
              <td data-label="Depth">31 m</td>
              <td data-label="Faces">South-west</td>
              <td>
                <span className="m-badge">Owner contacted</span>
              </td>
            </tr>
            <tr>
              <td>Former substation, Hale Lane</td>
              <td data-label="Width">6.1 m</td>
              <td data-label="Depth">12 m</td>
              <td data-label="Faces">East</td>
              <td>
                <span className="m-badge">In design</span>
              </td>
            </tr>
            <tr>
              <td>Yard of 7 Union Row</td>
              <td data-label="Width">5.2 m</td>
              <td data-label="Depth">9 m</td>
              <td data-label="Faces">South</td>
              <td>
                <span className="m-badge">Mapped</span>
              </td>
            </tr>
            <tr>
              <td>End of Garnet Mews</td>
              <td data-label="Width">8.4 m</td>
              <td data-label="Depth">15 m</td>
              <td data-label="Faces">West</td>
              <td>
                <span className="m-badge">Owner contacted</span>
              </td>
            </tr>
            <tr>
              <td>40a Saltmarket Row</td>
              <td data-label="Width">3.1 m</td>
              <td data-label="Depth">27 m</td>
              <td data-label="Faces">North-east</td>
              <td>
                <span className="m-badge">In design</span>
              </td>
            </tr>
            <tr>
              <td>Car wash, Brook Street</td>
              <td data-label="Width">9.6 m</td>
              <td data-label="Depth">18 m</td>
              <td data-label="Faces">South</td>
              <td>
                <span className="m-badge">Mapped</span>
              </td>
            </tr>
            <tr>
              <td>9 Ropewalk</td>
              <td data-label="Width">2.9 m</td>
              <td data-label="Depth">21 m</td>
              <td data-label="Faces">West</td>
              <td>
                <span className="m-badge-2">Built</span>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="rg__note">Updated every month from our scans. Plots are listed with their owners’ agreement; exact boundaries are shared on request.</p>
      </div>
    </section>
  );
}
