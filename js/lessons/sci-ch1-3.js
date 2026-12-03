(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch1-3',
    modes: [
      {
        label: '動畫 1：加速度與 v-t 圖的秘密',
        interactiveHint: '💡 提示：記住「斜率看變化率，面積算位移」',
        steps: [
          {
            title: '認識加速度：速度變化的快慢',
            speech: '加速度是指每秒鐘速度改變了多少。如果一輛車從靜止開始，每秒速度增加兩公尺每秒，它的加速度就是二公尺每平方秒。',
            caption: '加速度 <strong>a ＝ (末速 v₂ − 初速 v₁) ÷ 時間 Δt</strong>，單位為 <strong>m/s²</strong>。',
            formula: 'a ＝ Δv / Δt ＝ (v₂ − v₁) / t',
            render: function (svg, t) {
              var curT = 4 * t;
              var v = 2 * curT;
              var x = 100 + 0.5 * 2 * curT * curT * 28;
              SVG.line(svg, { x: 70, y: 340 }, { x: 730, y: 340 }, { stroke: '#475569', 'stroke-width': 3 });
              SK.drawCart(svg, x, 336, 'a = +2', { color: '#0d9488' });
              if (v > 0.2) {
                SK.arrow(svg, { x: x + 36, y: 310 }, { x: x + 36 + v * 14, y: 310 }, {
                  color: '#2563eb', width: 4, label: 'v = ' + Geo.round(v, 1) + ' m/s', labelOffset: { x: 0, y: -16 }
                });
              }
              SK.arrow(svg, { x: x - 20, y: 245 }, { x: x + 40, y: 245 }, {
                color: '#ea580c', width: 3.5, label: 'a = +2 m/s²', labelOffset: { x: 0, y: -14 }
              });
              SVG.badge(svg, 220, 95, '時間 t = ' + Geo.round(curT, 1) + ' s', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 540, 95, '速度每 1 秒增加 2 m/s', '#ecfdf5', '#047857');
            }
          },
          {
            title: 'x-t 圖的斜率 ＝ 速度',
            speech: '在位置對時間的 x-t 圖中，水平線代表靜止不動；斜直線代表等速度運動，線越陡速度越快；如果是拋物線曲線，代表速度正在改變！',
            caption: '<strong>x-t 圖判讀</strong>：水平線＝靜止；斜直線＝等速（斜率即速度）；曲線＝加速度運動。',
            formula: 'x-t 圖斜率 ＝ Δx / Δt ＝ 速度 v',
            render: function (svg, t) {
              var g = SK.drawGraph(svg, {
                x: 110, y: 80, w: 560, h: 330, xMin: 0, xMax: 5, yMin: 0, yMax: 25,
                xLabel: '時間 t (s)', yLabel: '位置 x (m)', title: '三種運動的 x-t 圖比較'
              });
              // 靜止 x=5
              g.plotLine([{ x: 0, y: 5 }, { x: 5 * t, y: 5 }], '#64748b', 3);
              // 等速 x=3t
              g.plotLine([{ x: 0, y: 0 }, { x: 5 * t, y: 15 * t }], '#2563eb', 3.5);
              // 等加速 x=t^2
              var pts = [];
              for (var i = 0; i <= 20; i++) {
                var tx = 5 * t * (i / 20);
                pts.push({ x: tx, y: tx * tx });
              }
              g.plotLine(pts, '#ea580c', 3.5);
              if (t > 0.7) {
                SVG.badge(svg, 540, 330, '靜止 (斜率=0)', '#f1f5f9', '#475569');
                SVG.badge(svg, 560, 215, '等速運動 (斜直線)', '#eff6ff', '#1d4ed8');
                SVG.badge(svg, 520, 115, '等加速 (曲線變陡)', '#fff7ed', '#c2410c');
              }
            }
          },
          {
            title: 'v-t 圖的斜率＝加速度，面積＝位移',
            speech: 'v-t 圖超級好用！直線的斜率就是加速度；更棒的是，圖形下方圍出來的面積，剛好就是物體移動的位移！',
            caption: '<strong>v-t 圖兩大法寶</strong>：<strong>斜率 ＝ 加速度 a</strong>；<strong>線下面積 ＝ 位移 Δx</strong>（橫軸上方為正、下方為負）。',
            formula: 'v-t 圖斜率 ＝ a ； v-t 圖與 t 軸圍成面積 ＝ 位移 Δx',
            render: function (svg, t) {
              var g = SK.drawGraph(svg, {
                x: 110, y: 80, w: 560, h: 330, xMin: 0, xMax: 5, yMin: 0, yMax: 20,
                xLabel: '時間 t (s)', yLabel: '速度 v (m/s)', title: 'v-t 圖：初速 4 m/s，加速度 2 m/s²'
              });
              var curT = 5 * t;
              var pts = [{ x: 0, y: 4 }, { x: curT, y: 4 + 2 * curT }];
              g.plotArea(pts, 'rgba(13, 148, 136, 0.22)');
              g.plotLine(pts, '#0d9488', 4);
              g.plotDot(curT, 4 + 2 * curT, '#ea580c', 6);
              if (t > 0.7) {
                SVG.badge(svg, 390, 320, '梯形面積 ＝ (4 + 14) × 5 ÷ 2 ＝ 45 m (位移)', '#ecfdf5', '#047857');
                SVG.badge(svg, 360, 145, '斜率 ＝ (14 − 4) ÷ 5 ＝ 2 m/s² (加速度)', '#fff7ed', '#c2410c');
              }
            }
          }
        ]
      },
      {
        label: '動畫 2：自由落體與重力加速度',
        interactiveHint: '💡 提示：真空中不分輕重，所有物體落下加速度相同',
        steps: [
          {
            title: '自由落體是等加速度運動',
            speech: '若不計空氣阻力，物體由靜止自由落下，受到地球重力作用，會以每秒增加約九點八公尺每秒的固定加速度落下，和物體輕重完全無關！',
            caption: '不計空氣阻力時，自由落體為初速 <strong>v₀ ＝ 0</strong>、加速度 <strong>g ≈ 9.8 m/s²</strong>（常簡化為 10 m/s²）的等加速運動。',
            formula: 'v ＝ g t ； 落下高度 h ＝ ½ g t² （與物體質量無關）',
            durationMs: 2000,
            render: function (svg, t) {
              var curT = 3 * t;
              // 模擬真空管：大鐵球與羽毛同步落下
              SVG.el('rect', { x: 180, y: 70, width: 170, height: 350, rx: 14, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2.5 }, svg);
              SVG.text(svg, 265, 52, '真空管（無空氣阻力）', { fill: '#0f766e', 'font-size': 14, 'font-weight': 800 });

              var yFall = 110 + 270 * (t * t);
              SVG.circle(svg, { x: 230, y: yFall }, 16, { fill: '#475569', stroke: '#1e293b', 'stroke-width': 2 });
              SVG.path(svg, 'M 290 ' + (yFall - 6) + ' Q 312 ' + (yFall - 12) + ' 322 ' + (yFall + 4) + ' Q 302 ' + (yFall + 10) + ' 290 ' + (yFall - 6), {
                fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': 2
              });

              var g = SK.drawGraph(svg, {
                x: 420, y: 90, w: 310, h: 290, xMin: 0, xMax: 3, yMin: 0, yMax: 30,
                xLabel: 't (s)', yLabel: 'v (m/s)', title: '自由落體 v-t 圖 (取 g=10)'
              });
              g.plotArea([{ x: 0, y: 0 }, { x: curT, y: 10 * curT }], 'rgba(37,99,235,0.18)');
              g.plotLine([{ x: 0, y: 0 }, { x: curT, y: 10 * curT }], '#2563eb', 3.5);
              g.plotDot(curT, 10 * curT, '#ea580c', 5);
              SVG.badge(svg, 265, 448, '鐵球與羽毛同時落地！', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：自訂 v₀ 與 a 看圖形與小車',
        interactiveHint: '🖐️ 調整初速 v₀ 與加速度 a，同步看小車、x-t 與 v-t 圖',
        onInit: function (data) {
          data.v0 = 2;
          data.a = 2;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '初速 v₀：', min: 0, max: 10, step: 1, value: data.v0,
            format: function (v) { return v + ' m/s'; },
            onChange: function (v) { data.v0 = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '加速度 a：', min: -3, max: 4, step: 1, value: data.a,
            format: function (v) { return (v > 0 ? '+' : '') + v + ' m/s²'; },
            onChange: function (v) { data.a = v; redraw(); }
          });
        },
        steps: [
          {
            title: '觀察 4 秒內的 x-t 圖與 v-t 圖連動變化',
            speech: '試著把加速度調成負值，代表加速度和初速反方向，小車會先減速，甚至在速度變零之後折返喔！',
            caption: '觀察當 <strong>a ＜ 0</strong> 時，v-t 圖斜率為負，當速度跨過 0 軸時，小車就會<strong>反向折返</strong>！',
            formula: 'v ＝ v₀ ＋ at ； Δx ＝ v₀t ＋ ½at²',
            render: function (svg, t, data) {
              var v0 = data.v0, a = data.a;
              var gx = SK.drawGraph(svg, {
                x: 65, y: 65, w: 300, h: 220, xMin: 0, xMax: 4, yMin: -10, yMax: 50,
                xLabel: 't(s)', yLabel: 'x(m)', title: 'x-t 圖'
              });
              var gv = SK.drawGraph(svg, {
                x: 435, y: 65, w: 300, h: 220, xMin: 0, xMax: 4, yMin: -10, yMax: 24,
                xLabel: 't(s)', yLabel: 'v(m/s)', title: 'v-t 圖'
              });

              var xPts = [], vPts = [];
              for (var i = 0; i <= 20; i++) {
                var ti = 4 * (i / 20);
                xPts.push({ x: ti, y: Geo.clamp(v0 * ti + 0.5 * a * ti * ti, -10, 50) });
                vPts.push({ x: ti, y: Geo.clamp(v0 + a * ti, -10, 24) });
              }
              gx.plotLine(xPts, '#2563eb', 3);
              gv.plotArea(vPts, 'rgba(13,148,136,0.18)');
              gv.plotLine(vPts, '#0d9488', 3);

              var disp4 = v0 * 4 + 0.5 * a * 16;
              var v4 = v0 + a * 4;
              // 軌道示意
              SVG.line(svg, { x: 80, y: 405 }, { x: 720, y: 405 }, { stroke: '#475569', 'stroke-width': 3 });
              var carX = Geo.clamp(220 + disp4 * 9, 95, 700);
              SK.drawCart(svg, carX, 401, '4秒後', { color: a >= 0 ? '#0d9488' : '#ea580c' });
              SVG.badge(svg, 220, 455, '4 秒末速度 v ＝ ' + v4 + ' m/s', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 560, 455, '4 秒總位移 Δx ＝ ' + disp4 + ' m', '#ecfdf5', '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '一輛汽車原本以 10 m/s 向東行駛，煞車後經過 5 秒完全停下來，請問汽車的平均加速度為何？',
        options: ['向東 2 m/s²', '向西 2 m/s²', '向東 5 m/s²', '向西 5 m/s²'],
        answer: 1,
        explain: '初速 v₁ ＝ +10 m/s（向東），末速 v₂ ＝ 0 m/s。加速度 a ＝ (0 − 10) ÷ 5 ＝ −2 m/s²，負號代表方向與向東相反，即向西 2 m/s²。'
      },
      {
        q: '某物體作直線運動的 v-t 圖如右所示（0~4秒由 0 線性增至 12 m/s，4~6秒維持 12 m/s），請問 0 到 6 秒內物體的總位移是多少？',
        draw: function (svg, SVG) {
          var g = SK.drawGraph(svg, {
            x: 55, y: 30, w: 260, h: 155, xMin: 0, xMax: 6, yMin: 0, yMax: 15,
            xTicks: 6, yTicks: 3, xLabel: 't(s)', yLabel: 'v(m/s)'
          });
          var pts = [{ x: 0, y: 0 }, { x: 4, y: 12 }, { x: 6, y: 12 }];
          g.plotArea(pts, 'rgba(37,99,235,0.2)');
          g.plotLine(pts, '#2563eb', 3);
        },
        options: ['24 公尺', '36 公尺', '48 公尺', '72 公尺'],
        answer: 2,
        explain: 'v-t 圖線下面積就是位移！0~4秒三角形面積 ＝ ½ × 4 × 12 ＝ 24 m；4~6秒長方形面積 ＝ 2 × 12 ＝ 24 m；總位移 ＝ 24 ＋ 24 ＝ 48 公尺。'
      },
      {
        q: '在沒有空氣阻力的真空中，將 1 公斤的鐵球與 10 公克的羽毛從同一高度同時靜止釋放，下列何者正確？',
        options: [
          '鐵球重力較大，加速度較大，先落地',
          '兩者加速度相同，同時落地',
          '鐵球質量較大，落地瞬間速度較快',
          '羽毛不受重力作用，不會落下'
        ],
        answer: 1,
        explain: '真空中所有自由落體只受重力作用，重力加速度皆相同（g ≈ 9.8 m/s²），與物體質量無關，因此同一高度同時釋放會同時落地！'
      }
    ]
  });
})();
