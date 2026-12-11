import type { CSSProperties } from 'react';

/** footer: colour bands, width-filling MIDBLOCK wordmark, links, address, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" data-tone="dark">
      <div className="ft__bands" aria-hidden="true">
        <span data-8b-motion="band" />
        <span data-8b-motion="band" />
        <span data-8b-motion="band" />
        <span data-8b-motion="band" />
      </div>
      <p className="ft__mark" style={{ '--len': "8" } as CSSProperties}>Midblock</p>
      <div className="ft__grid">
        <p className="m-text-5">Architecture for the narrow plots a city leaves: gaps, yards and corners under ten metres wide.</p>
        <div>
          <h2 className="m-text-4">Pages</h2>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#buildings">Buildings</a>
            </li>
            <li>
              <a className="m-link" href="#scan">Method</a>
            </li>
            <li>
              <a className="m-link" href="#register">Register</a>
            </li>
            <li>
              <a className="m-link" href="#studio">Studio</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-4">Studio</h2>
          <p>Ropewalk Yard 9<br />Bristol BS1 6XN</p>
        </div>
        <div>
          <h2 className="m-text-4">Write</h2>
          <ul data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:studio@midblock.example">studio@midblock.example</a>
            </li>
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">+44 117 000 0000</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Bring us a plot</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="ft__legal">© 2026 Midblock Architects Ltd. Registered in England. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
