(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  function drawTickerTape(svg, y, dotsX, color) {
    SVG.el('rect', {
      x: 70, y: y - 24, width: 660, height: 48, rx: 4,
      fill: '#fefce8', stroke: '#ca8a04', 'stroke-width': 2
    }, svg);
    dotsX.forEach(function (dx, idx) {
      SVG.circle(svg, { x: dx, y: y }, 4.5, { fill: color || '#1e293b', stroke: 'none' });
      if (idx > 0) {
        var prev = dotsX[idx - 1];
        var distCm = Geo.round((dx - prev) / 22, 1);
        SVG.line(svg, { x: prev, y: y + 32 }, { x: dx, y: y + 32 }, { stroke: '#64748b', 'stroke-width': 1.5 });
        SVG.text(svg, (prev + dx) / 2, y + 48, distCm + ' cm', { fill: '#475569', 'font-size': 12, 'font-weight': 700 });
      }
    });
  }

  window.MathCourse.createLessonApp({
    id: 'sci-ch1-2',
    modes: [
      {
        label: '動畫 1：平均速率 vs 平均速度',
        interactiveHint: '💡 提示：注意繞圈與折返時「速率」與「速度」的差異',
        steps: [
          {
            title: '速率看路徑長，速度看位移',
            speech: '平均速率是用路徑長除以時間，只管跑得快不快；平均速度則是位移除以時間，包含方向性！',
            caption: '<strong>平均速率</strong> ＝ 路徑長 ÷ 時間；<strong>平均速度</strong> ＝ 位移 ÷ 時間（具有方向）。',
            formula: 'v̄<sub>速率</sub> ＝ 路徑長 / Δt ； v̄<sub>速度</sub> ＝ 位移 Δx / Δt',
            render: function (svg, t) {
              // 半圓跑道直徑 200m
              var A = { x: 180, y: 290 }, B = { x: 620, y: 290 };
              var cx = 400, cy = 290, r = 220;
              SVG.path(svg, 'M 180 290 A 220 220 0 0 1 620 290', { stroke: '#cbd5e1', 'stroke-width': 16 });
              var ang = Math.PI - t * Math.PI;
              var runner = { x: cx + r * Math.cos(ang), y: cy - r * Math.sin(ang) };
              SVG.path(svg, 'M 180 290 A 220 220 0 0 1 ' + runner.x.toFixed(1) + ' ' + runner.y.toFixed(1), {
                stroke: '#059669', 'stroke-width': 8
              });
              SK.arrow(svg, A, { x: Geo.lerp(A, B, t).x, y: 290 }, {
                color: '#ea580c', width: 4, label: t > 0.6 ? '位移 = 200 m (向東)' : '', labelOffset: { x: 0, y: 22 }
              });
              SVG.point(svg, A, '起點 A', { x: 0, y: 26 }, '#2563eb');
              SVG.point(svg, B, '終點 B', { x: 0, y: 26 }, '#ea580c');
              SVG.circle(svg, runner, 10, { fill: '#059669', stroke: '#ffffff', 'stroke-width': 2.5 });
              SVG.badge(svg, 210, 400, '半圓路徑長 ≈ 314 m（費時 50 s）', '#ecfdf5', '#047857');
              SVG.badge(svg, 580, 400, '平均速率 6.28 m/s ＞ 平均速度 4 m/s', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '瞬時速度與汽車時速表',
            speech: '汽車儀表板顯示的時速，代表此時此刻的瞬時速率。如果時速表指針固定不動、方向也維持直線不變，就是等速度運動！',
            caption: '當時間間隔 Δt 趨近於 0 時的速度稱為<strong>瞬時速度</strong>；若速度大小與方向都不變，稱為<strong>等速度運動</strong>。',
            formula: '等速度運動：任何時刻的瞬時速度皆相等 ＝ 平均速度',
            render: function (svg, t) {
              var cx = 400, cy = 240, r = 120;
              SVG.circle(svg, { x: cx, y: cy }, r, { fill: '#f8fafc', stroke: '#334155', 'stroke-width': 5 });
              for (var i = 0; i <= 6; i++) {
                var a = (-210 + i * 40) * Math.PI / 180;
                var p1 = { x: cx + (r - 16) * Math.cos(a), y: cy + (r - 16) * Math.sin(a) };
                var p2 = { x: cx + (r - 4) * Math.cos(a), y: cy + (r - 4) * Math.sin(a) };
                SVG.line(svg, p1, p2, { stroke: '#475569', 'stroke-width': 3 });
                SVG.text(svg, cx + (r - 32) * Math.cos(a), cy + (r - 32) * Math.sin(a), String(i * 20), {
                  fill: '#334155', 'font-size': 13, 'font-weight': 800
                });
              }
              var curVal = 60 * t;
              var needleAng = (-210 + (curVal / 120) * 240) * Math.PI / 180;
              SK.arrow(svg, { x: cx, y: cy }, { x: cx + 82 * Math.cos(needleAng), y: cy + 82 * Math.sin(needleAng) }, {
                color: '#dc2626', width: 4
              });
              SVG.circle(svg, { x: cx, y: cy }, 8, { fill: '#1e293b', stroke: 'none' });
              SVG.badge(svg, 400, 315, '瞬時速率：' + Math.round(curVal) + ' km/h', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 400, 415, '單位換算：36 km/h ＝ 10 m/s（÷ 3.6）', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '動畫 2：打點計時器判讀',
        interactiveHint: '💡 提示：觀察點距如何洩漏物體是在等速、加速還是減速',
        steps: [
          {
            title: '什麼是打點計時器？',
            speech: '打點計時器就像一個固定節拍器，每隔相同時間就在拉動的紙帶上打一個點。例如每秒打五十次，代表相鄰兩點的間隔時間固定是零點零二秒！',
            caption: '打點計時器頻率固定（例如 <strong>50 Hz</strong> → 每點間隔 <strong>0.02 s</strong>），相鄰點距越大代表跑越快！',
            formula: '頻率 f ＝ 50 Hz → 相鄰兩點時間間隔 T ＝ 1/50 ＝ 0.02 秒',
            render: function (svg, t) {
              var dots = [];
              var count = Math.max(2, Math.floor(2 + t * 6));
              for (var i = 0; i < count; i++) {
                dots.push(110 + i * 85);
              }
              drawTickerTape(svg, 230, dots, '#2563eb');
              SVG.badge(svg, 400, 95, '紙帶向右拉動（相鄰兩點時間間隔固定 Δt = 0.02 s）', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 400, 365, '每格距離都相等 ＝ 等速度運動！', '#ecfdf5', '#047857');
            }
          },
          {
            title: '從紙帶點距判斷加速與減速',
            speech: '記得紙帶是由誰帶動的！越早打的點會被拉到越前面。如果點距從右往左越來越寬，代表越跑越快是加速；如果越來越密，代表越來越慢是減速！',
            caption: '對比兩條向右拉動的紙帶（左邊點較晚打出，右邊點較早打出）：<strong>右密左疏 → 加速</strong>；<strong>右疏左密 → 減速</strong>。',
            formula: '點距變大 → 加速運動 ； 點距變小 → 減速運動 ； 點距相等 → 等速運動',
            render: function (svg, t) {
              // 向右拉：最右邊最早打，最左邊最晚打
              // 加速：剛開始慢(右邊密)，後來快(左邊疏)
              var accDots = [110, 250, 370, 470, 550, 610, 650];
              // 減速：剛開始快(右邊疏)，後來慢(左邊密)
              var decDots = [110, 150, 210, 290, 390, 510, 650];
              drawTickerTape(svg, 165, accDots, '#059669');
              SVG.badge(svg, 400, 105, '紙帶 A（向右拉）：早打(右)密 → 晚打(左)疏 ＝ 越跑越快（加速）', '#ecfdf5', '#047857');

              drawTickerTape(svg, 345, decDots, '#ea580c');
              SVG.badge(svg, 400, 285, '紙帶 B（向右拉）：早打(右)疏 → 晚打(左)密 ＝ 越跑越慢（減速）', '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '互動實驗：模擬打點計時器',
        interactiveHint: '🖐️ 切換運動模式並調整計時器頻率',
        onInit: function (data) {
          data.mode = 'const';
          data.freq = 20;
        },
        buildControls: function (panel, data, redraw) {
          SK.createButtonGroup(panel, [
            { label: '等速度', value: 'const' },
            { label: '等加速', value: 'accel' },
            { label: '等減速', value: 'decel' }
          ], data.mode, function (v) {
            data.mode = v;
            redraw();
          });
          SK.createSlider(panel, {
            label: '打點頻率：', min: 10, max: 50, step: 10, value: data.freq,
            format: function (v) { return v + ' Hz (T=' + (1 / v).toFixed(2) + 's)'; },
            onChange: function (v) { data.freq = v; redraw(); }
          });
        },
        steps: [
          {
            title: '觀察不同運動下的紙帶點距與區間速度',
            speech: '切換等速度、等加速或等減速，觀察紙帶向右拉動時，相鄰點距的變化以及平均速度的計算。',
            caption: '假設滑車帶動紙帶<strong>向右移動</strong>（右側為第 1 點、左側為最後一點），比較各區間點距。',
            formula: '區間平均速度 ＝ 兩點距離 ÷ (1 / 頻率)',
            render: function (svg, t, data) {
              var dt = 1 / data.freq;
              var dots = [];
              var xRight = 680;
              var i, pos;
              // 產生 7 個點，從右往左排
              for (i = 0; i < 7; i++) {
                var stepFrac = i / 6;
                if (data.mode === 'const') {
                  pos = xRight - i * 85;
                } else if (data.mode === 'accel') {
                  // 早點(i=0,1)密，晚點(i=5,6)疏
                  pos = xRight - 540 * Math.pow(stepFrac, 1.75);
                } else {
                  pos = xRight - 540 * (1 - Math.pow(1 - stepFrac, 1.75));
                }
                dots.unshift(pos);
              }
              drawTickerTape(svg, 240, dots, data.mode === 'accel' ? '#059669' : data.mode === 'decel' ? '#ea580c' : '#2563eb');
              SK.arrow(svg, { x: 560, y: 150 }, { x: 680, y: 150 }, {
                color: '#334155', width: 3, label: '紙帶拉動方向 →', labelOffset: { x: 0, y: -15 }
              });
              var dFirst = Geo.round((dots[dots.length - 1] - dots[dots.length - 2]) / 22, 2);
              var dLast = Geo.round((dots[1] - dots[0]) / 22, 2);
              SVG.badge(svg, 230, 390, '剛開始點距：' + dFirst + ' cm (v₁≈' + Math.round(dFirst / dt) + ' cm/s)', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 570, 390, '最後段點距：' + dLast + ' cm (v₂≈' + Math.round(dLast / dt) + ' cm/s)', '#ecfdf5', '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '某打點計時器每秒打點 25 次，紙帶上相鄰兩點距離皆為 4 公分，請問物體的速度大小為多少？',
        options: ['25 cm/s', '50 cm/s', '100 cm/s', '150 cm/s'],
        answer: 2,
        explain: '每秒打 25 次代表相鄰兩點時間間隔 T ＝ 1/25 ＝ 0.04 秒。速度 v ＝ 距離 ÷ 時間 ＝ 4 ÷ 0.04 ＝ 100 cm/s（或 4 cm × 25 次/秒 ＝ 100 cm/s）。'
      },
      {
        q: '汽車在高速公路上以時速 72 公里等速行駛，換算成公制標準單位（m/s）約為多少？',
        options: ['10 m/s', '20 m/s', '36 m/s', '72 m/s'],
        answer: 1,
        explain: '72 km/h ＝ 72000 m ÷ 3600 s ＝ 20 m/s（速算法：km/h 除以 3.6 即為 m/s）。'
      },
      {
        q: '實驗中滑車帶動紙帶「向左」拉出，得到的紙帶如圖所示（左邊的點距較小、右邊的點距較大），請問滑車的運動狀態為何？',
        draw: function (svg, SVG) {
          SVG.el('rect', { x: 40, y: 85, width: 280, height: 36, fill: '#fefce8', stroke: '#ca8a04', 'stroke-width': 2 }, svg);
          [65, 85, 112, 148, 196, 256, 305].forEach(function (px) {
            SVG.circle(svg, { x: px, y: 103 }, 4, { fill: '#1e293b', stroke: 'none' });
          });
          SK.arrow(svg, { x: 110, y: 55 }, { x: 45, y: 55 }, { color: '#2563eb', width: 3, label: '向左拉出' });
        },
        options: ['等速度運動', '越來越快（加速）', '越來越慢（減速）', '靜止不動'],
        answer: 1,
        explain: '紙帶向左拉出，代表最左邊的點「最早打出」、最右邊的點「最晚打出」。從左到右點距越來越大，表示時間越晚點距越大，滑車越來越快（加速運動）！'
      }
    ]
  });
})();
