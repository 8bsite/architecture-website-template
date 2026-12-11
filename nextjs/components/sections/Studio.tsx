import type { CSSProperties } from 'react';

/** studio: team: five portraits at stepped heights with names and roles (animation: scene:studio) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="st-title">
      <div className="st__head">
        <h2 className="m-text-3" id="st-title">Five people, one long table</h2>
        <p className="m-text-5">We keep the office small on purpose: every plot is designed by the person who walked it.</p>
      </div>
      <ul className="st__row" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="st__person" style={{ '--studio-div-m-photo-translate-from-2': "-34.483%", '--studio-div-m-photo-translate-from-2-m': "-55.619%" } as CSSProperties}>
          <div className="m-photo st__frame">
            <img className="m-photo__img" src="https://images.unsplash.com/photo-1772442198907-765685249ea4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXJjaGl0ZWN0JTIwcG9ydHJhaXQlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTI5NTQ3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A bearded man in a blue jacket studies a white architectural model at his desk" width="1600" height="2133" loading="lazy" style={{ objectPosition: "70% 40%" }} />
          </div>
          <p className="st__name">
            <strong className="m-text-6">Owen Marsh</strong>
            <span>Founder, architect</span>
          </p>
        </li>
        <li className="st__person" style={{ '--studio-div-m-photo-translate-from-2': "36.364%", '--studio-div-m-photo-translate-from-2-m': "58.655%" } as CSSProperties}>
          <div className="m-photo st__frame">
            <img className="m-photo__img" src="https://images.unsplash.com/photo-1625642336708-0e401083494e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBvcnRyYWl0JTIwd29tYW4lMjBwbGFpbiUyMHdhbGwlMjBuYXR1cmFsJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTI5NTQ3MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A woman with long dark hair in profile against a sunlit stone wall" width="1600" height="2400" loading="lazy" style={{ objectPosition: "62% 70%" }} />
          </div>
          <p className="st__name">
            <strong className="m-text-6">Hana Okafor</strong>
            <span>Architect, scans and site</span>
          </p>
        </li>
        <li className="st__person" style={{ '--studio-div-m-photo-translate-from-2': "-19.231%", '--studio-div-m-photo-translate-from-2-m': "-31.018%" } as CSSProperties}>
          <div className="m-photo st__frame">
            <img className="m-photo__img" src="https://images.unsplash.com/photo-1714023498720-ccb2fdaa6a7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBvcnRyYWl0JTIwbWFuJTIwcGxhaW4lMjB3YWxsJTIwZGF5bGlnaHR8ZW58MXwxfHx8MTc5MTI5NTQ3Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A young man in a pale blue sweater against a sage green wall" width="1600" height="2400" loading="lazy" />
          </div>
          <p className="st__name">
            <strong className="m-text-6">Leo Varga</strong>
            <span>Architect, structure</span>
          </p>
        </li>
        <li className="st__person" style={{ '--studio-div-m-photo-translate-from-2': "61.538%", '--studio-div-m-photo-translate-from-2-m': "99.262%" } as CSSProperties}>
          <div className="m-photo st__frame">
            <img className="m-photo__img" src="https://images.unsplash.com/photo-1625642336668-3d806204b975?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9ydHJhaXQlMjB3b21hbiUyMHBsYWluJTIwd2FsbCUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxMjk1NDcxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A woman in a white shirt beside a pale curtain" width="1600" height="2400" loading="lazy" style={{ objectPosition: "60% 40%" }} />
          </div>
          <p className="st__name">
            <strong className="m-text-6">Mei Lindqvist</strong>
            <span>Project lead, planning</span>
          </p>
        </li>
        <li className="st__person" style={{ '--studio-div-m-photo-translate-from-2': "-31.25%", '--studio-div-m-photo-translate-from-2-m': "-50.405%" } as CSSProperties}>
          <div className="m-photo st__frame">
            <img className="m-photo__img" src="https://images.unsplash.com/photo-1620058833760-3655c04bbf16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9ydHJhaXQlMjBtYW4lMjBwbGFpbiUyMHdhbGwlMjBkYXlsaWdodHxlbnwxfDF8fHwxNzkxMjk1NDcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A young person in a dark T-shirt against a grey wall" width="1600" height="2400" loading="lazy" />
          </div>
          <p className="st__name">
            <strong className="m-text-6">Jun Park</strong>
            <span>Model maker</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
