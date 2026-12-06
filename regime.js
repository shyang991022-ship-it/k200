
(function () {
  "use strict";

  const style = document.createElement("style");

  style.textContent = `
    .regime-panel {
      background: #111b2c;
      border: 1px solid #263449;
      border-radius: 16px;
      padding: 16px;
      margin: 16px 0;
    }

    .regime-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #94a3b8;
    }

    .regime-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }

    .regime-cell {
      padding: 4px 12px;
    }

    .regime-cell + .regime-cell {
      border-left: 1px solid #263449;
    }

    .regime-label {
      font-size: 12px;
      color: #94a3b8;
      margin-bottom: 8px;
    }

    .regime-value {
      font-size: 26px;
      font-weight: 700;
      color: #e2e8f0;
    }

    .regime-footer {
      margin-top: 14px;
      font-size: 10px;
      color: #64748b;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("div");

  panel.className = "regime-panel";

  panel.innerHTML = `
    <div class="regime-header">
      <span>MARKET REGIME</span>
      <span>FIA</span>
    </div>

    <div class="regime-grid">
      <div class="regime-cell">
        <div class="regime-label">장세 판정</div>
        <div class="regime-value" id="regimeValue">
          미판정
        </div>
      </div>

      <div class="regime-cell">
        <div class="regime-label">신뢰도</div>
        <div class="regime-value" id="regimeConfidence">
          —
        </div>
      </div>
    </div>

    <div class="regime-footer" id="regimeStatus">
      FIA 엔진 연결 대기
    </div>
  `;

  const anchor = document.getElementById("summary");

  if (anchor) {
    anchor.insertAdjacentElement("afterend", panel);
  } else {
    const app = document.querySelector(".app");
    if (app) app.prepend(panel);
    else return;
  }

  const regimes = {
    bullish: ["상승", "#22c55e"],
    sideways: ["횡보", "#eab308"],
    bearish: ["하락", "#ef4444"]
  };

  const confidence = {
    high: "상",
    medium: "중",
    low: "하"
  };

  window.updateRegime = function (data) {
    const value = document.getElementById("regimeValue");
    const conf = document.getElementById("regimeConfidence");
    const status = document.getElementById("regimeStatus");

    const result = data && regimes[data.regime];
    const level = data && confidence[data.confidence];

    if (!Array.isArray(result) || typeof level !== "string") {
      value.textContent = "미판정";
      value.style.color = "#94a3b8";
      conf.textContent = "—";
      status.textContent = "FIA 엔진 연결 대기";
      return;
    }

    value.textContent = result[0];
    value.style.color = result[1];
    conf.textContent = level;
    status.textContent = "FIA 시장국면 분석";
  };

  window.updateRegime(null);

})();
