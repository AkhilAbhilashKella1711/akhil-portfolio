/** The interlude between the two acts. Two viewport-heights tall so the
 *  agent has room to settle in the middle of the frame. */
export function ActBreak() {
  return (
    <div id="act">
      <div className="actstick">
        <figure className="actplate" id="actplate" />
        <div className="actcopy">
          <p className="lbl">Act II</p>
          <h2 className="h2" style={{ marginTop: "1rem" }}>
            The <span className="it" style={{ fontWeight: 400 }}>Builder</span>
          </h2>
          <p className="small" style={{ marginTop: "1.1rem" }}>
            Products shipped end to end — from a weekend prototype to Product Hunt.
          </p>
        </div>
      </div>
    </div>
  );
}
