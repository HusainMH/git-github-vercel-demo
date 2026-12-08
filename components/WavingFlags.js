const SLICES = 24;

function KuwaitFace() {
  return (
    <div className="flag-face flag-face-kuwait" role="img" aria-label="Flag of Kuwait">
      <span className="kw-stripe kw-green" />
      <span className="kw-stripe kw-white" />
      <span className="kw-stripe kw-red" />
      <span className="kw-trapezoid" />
    </div>
  );
}

function CodedFace() {
  return (
    <div className="flag-face flag-face-coded">
      <img src="/coded-logo.png" alt="CODED logo" />
    </div>
  );
}

// Each flag is cut into vertical slices. Every slice shows the full flag face,
// shifted left so only its own strip is visible, and waves with a small delay
// after its neighbour. Together they look like one cloth rippling in 3D.
function Flag({ Face, label }) {
  return (
    <figure className="flag">
      <div className="flag-scene">
        <span className="flag-pole" aria-hidden="true" />
        <div className="flag-cloth">
          {Array.from({ length: SLICES }, (_, i) => (
            <div
              key={i}
              className="flag-slice"
              aria-hidden={i === 0 ? undefined : "true"}
              style={{
                left: `calc(var(--flag-w) / ${SLICES} * ${i})`,
                animationDelay: `${-i * 0.09}s`,
              }}
            >
              <div className="flag-slice-inner" style={{ left: `calc(var(--flag-w) / ${SLICES} * ${-i})` }}>
                <Face />
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function WavingFlags() {
  return (
    <section className="flags-section" aria-label="CODED and Kuwait flags">
      <div className="flags-row">
        <Flag Face={CodedFace} label="CODED" />
        <Flag Face={KuwaitFace} label="Kuwait" />
      </div>
    </section>
  );
}
