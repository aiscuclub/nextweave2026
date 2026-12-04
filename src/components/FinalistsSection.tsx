import React from "react";
import { ALTERNATES, FINALISTS } from "../data/eventData";

export const FinalistsSection: React.FC = () => (
  <section className="finalists-wrapper" id="finalists" aria-labelledby="finalists-title">
    <h2 className="finalists-title" id="finalists-title">決賽入選名單</h2>
    <p className="finalists-subtitle">
      恭喜以下 {FINALISTS.length} 組隊伍入選決賽！請各隊至少推派一名成員參加 12/6（日）19:00 線上說明會。
    </p>

    <ul className="finalists-grid">
      {FINALISTS.map((item) => (
        <li className="finalist-card" key={item.project}>
          <span className="finalist-team">{item.team}</span>
          <span className="finalist-project">{item.project}</span>
        </li>
      ))}
    </ul>

    <h3 className="alternates-title">備取名單</h3>
    <p className="finalists-subtitle">
      如有正取隊伍無法參賽，將依備取順位依序通知遞補。
    </p>
    <ol className="finalists-grid alternates-grid">
      {ALTERNATES.map((item, idx) => (
        <li className="finalist-card" key={item.project}>
          <span className="finalist-team">
            <span className="alternate-rank">備取 {idx + 1}</span>
            {item.team}
          </span>
          <span className="finalist-project">{item.project}</span>
        </li>
      ))}
    </ol>
  </section>
);
