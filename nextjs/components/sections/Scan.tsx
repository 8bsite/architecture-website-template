/** scan: method in four steps beside a photo crossed by a red scan line (animation: scene:scan) */
export default function Scan() {
  return (
    <section id="scan" data-8b-section="scan" data-tone="dark" aria-labelledby="sc-title">
      <div className="sc__grid">
        <div className="sc__head">
          <h2 className="m-text-3" id="sc-title">We read a street for a whole day</h2>
          <p className="m-text-5">A slit camera records one vertical line of the street from first light to midnight. Sun, shade, traffic and the colour of a neighbour’s door all end up in one long image. That image is our brief.</p>
        </div>
        <div className="sc__stage">
          <div className="sc__frame">
            <div className="m-photo sc__photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1764237769304-fc44eb3109e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWluaW1hbCUyMGZhY2FkZSUyMHN0cmVldCUyMHdhbGtpbmclMjBwZXJzb258ZW58MXwwfHx8MTc5MTI5NTIyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Two people walk past a long white wall under a striped red and grey roof" width="1600" height="1030" loading="lazy" />
            </div>
            <div className="sc__smear" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1764237769304-fc44eb3109e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWluaW1hbCUyMGZhY2FkZSUyMHN0cmVldCUyMHdhbGtpbmclMjBwZXJzb258ZW58MXwwfHx8MTc5MTI5NTIyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1030" loading="lazy" />
            </div>
            <div className="sc__line" aria-hidden="true" />
            <ol className="sc__axis" aria-hidden="true">
              <li className="m-text-4 sc__tick">First light</li>
              <li className="m-text-4 sc__tick">Noon</li>
              <li className="m-text-4 sc__tick">Dusk</li>
              <li className="m-text-4 sc__tick">Midnight</li>
            </ol>
          </div>
        </div>
        <ol className="sc__steps" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="sc__step">
            <h3 className="m-text-6">Scan</h3>
            <p className="m-text-4 sc__time">05:40 · first light</p>
            <p>We fix a camera across the street from the plot and record a single vertical line of it until midnight.</p>
          </li>
          <li className="sc__step">
            <h3 className="m-text-6">Read</h3>
            <p className="m-text-4 sc__time">12:10 · noon</p>
            <p>The long image shows where the sun reaches the ground, how long the shade lies and who uses the pavement at which hour.</p>
          </li>
          <li className="sc__step">
            <h3 className="m-text-6">Draw</h3>
            <p className="m-text-4 sc__time">19:30 · dusk</p>
            <p>We draw the building to the street’s own heights and colours, and give the sun back to the windows that lose it.</p>
          </li>
          <li className="sc__step">
            <h3 className="m-text-6">Build</h3>
            <p className="m-text-4 sc__time">23:55 · midnight</p>
            <p>Small sites mean small crews: one contractor, short sections, and a street that stays open while we work.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
