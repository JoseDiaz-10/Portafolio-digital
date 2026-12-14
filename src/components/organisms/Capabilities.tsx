import { capabilities } from "../../data/portfolio";

export function Capabilities() {
  return (
    <section id="habilidades" className="capabilities">
      <div className="container">
        <div className="capabilities-head">
          <div>
            <p className="eyebrow">// 03 — habilidades</p>
            <h2 className="capabilities-title">Herramientas y forma de trabajo</h2>
          </div>
          <p className="eyebrow">stack actual</p>
        </div>

        <div className="capabilities-table">
          {capabilities.map((group, index) => (
            <div key={group.area} className="cap-row">
              <div className="cap-label">
                <span className="cap-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="cap-area">{group.area}</span>
              </div>
              <div className="cap-chips">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
