(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  function drawPulleySystem(svg, cartX, dropY, cartM, hangM, accel) {
    // 桌面與定滑輪
    SVG.el('rect', { x: 70, y: 240, width: 490, height: 18, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }, svg);
    SVG.el('rect', { x: 540, y: 240, width: 20, height: 210, fill: '#94a3b8', stroke: '#475569', 'stroke-width': 2 }, svg);
    var pulley = { x: 572, y: 232 };
    SVG.line(svg, { x: 550, y: 245 }, pulley, { stroke: '#475569', 'stroke-width': 5 });
    SVG.circle(svg, pulley, 16, { fill: '#f8fafc', stroke: '#1e293b', 'stroke-width': 3 });

    // 細繩
    SVG.line(svg, { x: cartX + 34, y: 216 }, { x: pulley.x, y: 216 }, { stroke: '#334155', 'stroke-width': 2.5 });
    SVG.line(svg, { x: pulley.x + 16, y: 232 }, { x: pulley.x + 16, y: dropY }, { stroke: '#334155', 'stroke-width': 2.5 });

    // 滑車與秤盤砝碼
    SK.drawCart(svg, cartX, 240, cartM + ' kg', { color: '#2563eb' });
    SK.drawWeight(svg, pulley.x + 16, dropY, hangM + ' kg', { color: '#ea580c', w: 46, h: 36 });

    if (accel > 0) {
      SK.arrow(svg, { x: cartX - 10, y: 165 }, { x: cartX + 40 + accel * 10, y: 165 }, {
        color: '#059669', width: 4, label: 'a = ' + Geo.round(accel, 2) + ' m/s²', labelOffset: { x: 0, y: -15 }
      });
    }
  }

  window.MathCourse.createLessonApp({
    id: 'sci-ch2-2',
    modes: [
      {
        label: '動畫 1：F ＝ m × a 的核心關係',
        interactiveHint: '💡 提示：記住 F 的單位是牛頓 (N)，質量是公斤 (kg)',
        steps: [
          {
            title: '合力越大，加速度越大（正比）',
            speech: '當物體質量固定時，受到的合力越大，加速度就越大！拉力變成兩倍，加速度也剛好變成兩倍。',
            caption: '質量 <strong>m 固定</strong>時，加速度 <strong>a 與外力 F 成正比</strong>（a ∝ F）。',
            formula: 'm 固定 → F₁ : F₂ ＝ a₁ : a₂',
            render: function (svg, t) {
              var x1 = 130 + 180 * t * t;
              var x2 = 130 + 360 * t * t;
              SVG.line(svg, { x: 70, y: 185 }, { x: 720, y: 185 }, { stroke: '#475569', 'stroke-width': 2.5 });
              SK.drawCart(svg, x1, 181, '2 kg', { color: '#2563eb' });
              SK.arrow(svg, { x: x1 + 36, y: 155 }, { x: x1 + 96, y: 155 }, { color: '#ea580c', width: 3.5, label: 'F = 4 N → a = 2 m/s²', labelOffset: { x: 18, y: -16 } });

              SVG.line(svg, { x: 70, y: 345 }, { x: 720, y: 345 }, { stroke: '#475569', 'stroke-width': 2.5 });
              SK.drawCart(svg, x2, 341, '2 kg', { color: '#0d9488' });
              SK.arrow(svg, { x: x2 + 36, y: 315 }, { x: x2 + 156, y: 315 }, { color: '#dc2626', width: 4.5, label: 'F = 8 N → a = 4 m/s²', labelOffset: { x: 25, y: -16 } });

              SVG.badge(svg, 400, 75, '力變成 2 倍 → 加速度也變成 2 倍！', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '質量越大，加速度越小（反比）',
            speech: '如果用同樣大小的力去推兩台車，空車比較輕，加速度很大；載滿貨物的卡車質量大、慣性大，加速度就變小了！',
            caption: '外力 <strong>F 固定</strong>時，加速度 <strong>a 與質量 m 成反比</strong>（a ∝ 1/m）。',
            formula: 'F ＝ m × a （1 N ＝ 1 kg ⋅ m/s²）',
            render: function (svg, t) {
              var x1 = 130 + 360 * t * t;
              var x2 = 130 + 180 * t * t;
              SVG.line(svg, { x: 70, y: 185 }, { x: 720, y: 185 }, { stroke: '#475569', 'stroke-width': 2.5 });
              SK.drawCart(svg, x1, 181, '1 kg', { color: '#059669' });
              SK.arrow(svg, { x: x1 + 36, y: 155 }, { x: x1 + 116, y: 155 }, { color: '#ea580c', width: 4, label: 'F = 6 N → a = 6 m/s²', labelOffset: { x: 24, y: -16 } });

              SVG.line(svg, { x: 70, y: 345 }, { x: 720, y: 345 }, { stroke: '#475569', 'stroke-width': 2.5 });
              SK.drawCart(svg, x2, 341, '2 kg', { color: '#7c3aed', w: 86 });
              SK.arrow(svg, { x: x2 + 45, y: 315 }, { x: x2 + 125, y: 315 }, { color: '#ea580c', width: 4, label: 'F = 6 N → a = 3 m/s²', labelOffset: { x: 24, y: -16 } });

              SVG.badge(svg, 400, 75, '質量變成 2 倍 → 加速度減半（慣性變大）', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '滑車與懸吊砝碼實驗的常見陷阱！',
            speech: '做滑車實驗時要特別小心！懸吊砝碼的重力不只拉動桌上的滑車，砝碼自己也要一起往下加速，所以公式中的總質量，必須把滑車質量和砝碼質量加起來！',
            caption: '會考必考重點：懸吊砝碼質量 m，滑車質量 M，整個系統一起運動，故 <strong>合力 F ＝ mg ＝ (M ＋ m) × a</strong>！',
            formula: '系統加速度 a ＝ (m × g) ÷ (M ＋ m)',
            durationMs: 1800,
            render: function (svg, t) {
              var move = 140 * t * t;
              drawPulleySystem(svg, 180 + move, 270 + move * 0.7, 3, 1, 2.5);
              SVG.badge(svg, 280, 85, '拉力 F = m × g = 1 × 10 = 10 N', '#fff7ed', '#c2410c');
              SVG.badge(svg, 560, 85, '總質量 M + m = 3 + 1 = 4 kg', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 420, 440, 'a ＝ 10 ÷ (3 + 1) ＝ 2.5 m/s²（不是 10÷3 喔！）', '#fef2f2', '#dc2626');
            }
          }
        ]
      },
      {
        label: '互動實驗：滑車砝碼 F ＝ (M＋m)a 實驗台',
        interactiveHint: '🖐️ 調整滑車質量 M 與懸吊砝碼質量 m，觀察系統加速度與 F-a 關係',
        onInit: function (data) {
          data.M = 4;
          data.m = 1;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '滑車質量 M：', min: 1, max: 8, step: 1, value: data.M,
            format: function (v) { return v + ' kg'; },
            onChange: function (v) { data.M = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '懸吊砝碼 m：', min: 1, max: 4, step: 1, value: data.m,
            format: function (v) { return v + ' kg'; },
            onChange: function (v) { data.m = v; redraw(); }
          });
        },
        steps: [
          {
            title: '即時計算系統合力、總質量與加速度',
            speech: '試著增加懸吊砝碼或加重滑車，觀察加速度如何改變。若把砝碼從滑車上拿下來改掛到繩子尾端，總質量 M 加 m 不變，就能單獨驗證合力與加速度成正比喔！',
            caption: '取重力加速度 <strong>g ＝ 10 m/s²</strong>，觀察改變 M 或 m 時的加速結果。',
            formula: 'a ＝ (m × 10) ÷ (M ＋ m)',
            render: function (svg, t, data) {
              var F = data.m * 10;
              var totalM = data.M + data.m;
              var a = F / totalM;
              drawPulleySystem(svg, 190 + a * 18, 280 + a * 10, data.M, data.m, a);
              SVG.badge(svg, 210, 70, '驅動合力 F ＝ ' + F + ' N', '#fff7ed', '#c2410c');
              SVG.badge(svg, 430, 70, '總質量 M＋m ＝ ' + totalM + ' kg', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 650, 70, '加速度 a ＝ ' + Geo.round(a, 2) + ' m/s²', '#ecfdf5', '#047857');
              SVG.badge(svg, 310, 420, '小技巧：把砝碼在滑車與繩尾間移動，總質量不變！', '#f5f3ff', '#6d28d9');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '質量 4 kg 的木塊放在光滑水平面上，同時受到向東 18 N 與向西 6 N 的水平力作用，請問木塊的加速度為何？',
        options: ['向東 3 m/s²', '向東 6 m/s²', '向西 3 m/s²', '向東 12 m/s²'],
        answer: 0,
        explain: '先求合力：F合 ＝ 18 − 6 ＝ 12 N（向東）。再由 F ＝ ma 得加速度 a ＝ 12 ÷ 4 ＝ 3 m/s²（方向與合力相同，向東）。'
      },
      {
        q: '在「滑車與砝碼」實驗中，光滑桌面上滑車質量為 3 kg，繩子跨過定滑輪懸吊 2 kg 的砝碼（取 g ＝ 10 m/s²），放手後滑車的加速度為多少？',
        draw: function (svg, SVG) {
          SVG.el('rect', { x: 40, y: 110, width: 200, height: 12, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.5 }, svg);
          SVG.circle(svg, { x: 252, y: 106 }, 10, { fill: '#f8fafc', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, { x: 140, y: 96 }, { x: 252, y: 96 }, { stroke: '#334155', 'stroke-width': 2 });
          SVG.line(svg, { x: 262, y: 106 }, { x: 262, y: 155 }, { stroke: '#334155', 'stroke-width': 2 });
          SK.drawCart(svg, 110, 110, '3kg', { w: 54, h: 24, color: '#2563eb' });
          SK.drawWeight(svg, 262, 155, '2kg', { w: 36, h: 28, color: '#ea580c' });
        },
        options: ['4 m/s²', '6.7 m/s²', '10 m/s²', '2 m/s²'],
        answer: 0,
        explain: '整個系統一起加速！合力 F ＝ 2 × 10 ＝ 20 N；系統總質量 ＝ 3 ＋ 2 ＝ 5 kg。因此 a ＝ 20 ÷ 5 ＝ 4 m/s²。'
      },
      {
        q: '質量為 50 kg 的太空人站在地球上，若乘太空船抵達重力加速度只有地球 1/6 的月球表面，他的「質量」與「重量」各會如何變化？',
        options: [
          '質量不變(50 kg)，重量變為地球的 1/6',
          '質量變為 1/6，重量也變為 1/6',
          '質量與重量都完全不變',
          '質量變為 1/6，重量不變'
        ],
        answer: 0,
        explain: '質量是物體含物質的量，不隨地點改變（仍為 50 kg）；重量 W ＝ mg 是受重力大小，因月球 g 為地球 1/6，故重量變為地球的 1/6。'
      }
    ]
  });
})();
