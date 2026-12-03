(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch3-3',
    modes: [
      {
        label: '動畫 1：槓桿原理與力矩平衡',
        interactiveHint: '💡 提示：力矩 ＝ 施力 × 力臂，順時針總力矩 ＝ 逆時針總力矩才平衡',
        steps: [
          {
            title: '認識槓桿平衡：F₁ × d₁ ＝ F₂ × d₂',
            speech: '玩翹翹板時，體重較輕的小朋友坐遠一點，就能撐起坐得較近的大人！這就是力矩平衡原理：施力乘以施力臂，等於抗力乘以抗力臂。',
            caption: '<strong>槓桿原理</strong>：逆時針力矩 ＝ 順時針力矩，即 <strong>F₁ × d₁ ＝ F₂ × d₂</strong>；當施力臂較長時，就能「省力」！',
            formula: '力矩 τ ＝ F × d⊥ ； 平衡條件：F₁ d₁ ＝ F₂ d₂',
            render: function (svg, t) {
              var pivot = { x: 400, y: 290 };
              SVG.polygon(svg, [pivot, { x: 370, y: 345 }, { x: 430, y: 345 }], { fill: '#475569', stroke: '#1e293b', 'stroke-width': 2 });
              SVG.line(svg, { x: 140, y: 285 }, { x: 660, y: 285 }, { stroke: '#0f172a', 'stroke-width': 8 });

              // 左側重物 40 N, 力臂 1 格 (100px)
              SK.drawWeight(svg, 300, 290, '40 N', { color: '#2563eb', w: 54, h: 46 });
              SVG.line(svg, { x: 300, y: 265 }, { x: 400, y: 265 }, { stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.text(svg, 350, 248, 'd₂ = 1 m', { fill: '#2563eb', 'font-size': 14, 'font-weight': 800 });

              // 右側施力 20 N, 力臂 2 格 (200px)
              var pushY = 230 + 50 * t;
              SK.arrow(svg, { x: 600, y: pushY - 45 }, { x: 600, y: 282 }, { color: '#ea580c', width: 4, label: 'F₁ = 20 N' });
              SVG.line(svg, { x: 400, y: 265 }, { x: 600, y: 265 }, { stroke: '#ea580c', 'stroke-width': 2.5 });
              SVG.text(svg, 500, 248, 'd₁ = 2 m', { fill: '#ea580c', 'font-size': 14, 'font-weight': 800 });

              SVG.badge(svg, 400, 95, '左：40 × 1 ＝ 40 N⋅m  ｜  右：20 × 2 ＝ 40 N⋅m → 達成平衡！', '#ecfdf5', '#047857');
              SVG.badge(svg, 400, 415, '施力臂是抗力臂 2 倍 → 只需一半的力（省力費時/費距離）', '#eff6ff', '#1d4ed8');
            }
          }
        ]
      },
      {
        label: '動畫 2：滑輪與斜面（省力卻不省功）',
        interactiveHint: '💡 提示：記住簡單機械「黃金定律」：省力必費距離，絕不省功！',
        steps: [
          {
            title: '定滑輪（改方向）vs 動滑輪（省力一半）',
            speech: '定滑輪的軸心固定，只能改變施力方向，不能省力；動滑輪把重物掛在滑輪上，兩條繩子一起分擔重量，所以省力一半，但手拉繩子的距離必須拉兩倍長！',
            caption: '<strong>定滑輪</strong>：F ＝ W（不省力，改變施力方向）；<strong>動滑輪</strong>：F ＝ ½W（省力一半，拉繩距離 S ＝ 2h）。',
            formula: '任何無摩擦簡單機械：W<sub>施力</sub> ＝ W<sub>抗力</sub>（省力不省功）',
            render: function (svg, t) {
              // 左：定滑輪
              SVG.el('rect', { x: 140, y: 60, width: 140, height: 12, fill: '#334155' }, svg);
              SVG.line(svg, { x: 210, y: 72 }, { x: 210, y: 125 }, { stroke: '#475569', 'stroke-width': 4 });
              SVG.circle(svg, { x: 210, y: 125 }, 26, { fill: '#f8fafc', stroke: '#1e293b', 'stroke-width': 3 });
              var hLift = 50 * t;
              SVG.line(svg, { x: 184, y: 125 }, { x: 184, y: 270 - hLift }, { stroke: '#334155', 'stroke-width': 2.5 });
              SVG.line(svg, { x: 236, y: 125 }, { x: 236, y: 220 + hLift }, { stroke: '#334155', 'stroke-width': 2.5 });
              SK.drawWeight(svg, 184, 270 - hLift, '10 N', { color: '#2563eb' });
              SK.arrow(svg, { x: 236, y: 220 + hLift }, { x: 236, y: 275 + hLift }, { color: '#ea580c', width: 3.5, label: 'F=10N', labelOffset: { x: 38, y: 0 } });
              SVG.badge(svg, 210, 415, '定滑輪：F = 10 N，拉 1 m 升 1 m', '#eff6ff', '#1d4ed8');

              // 右：動滑輪
              SVG.el('rect', { x: 490, y: 60, width: 160, height: 12, fill: '#334155' }, svg);
              var pulY = 230 - hLift;
              SVG.line(svg, { x: 540, y: 72 }, { x: 540, y: pulY }, { stroke: '#334155', 'stroke-width': 2.5 });
              SVG.line(svg, { x: 592, y: pulY }, { x: 592, y: 125 - hLift * 2 }, { stroke: '#334155', 'stroke-width': 2.5 });
              SVG.circle(svg, { x: 566, y: pulY }, 26, { fill: '#f8fafc', stroke: '#0d9488', 'stroke-width': 3 });
              SVG.line(svg, { x: 566, y: pulY + 26 }, { x: 566, y: pulY + 55 }, { stroke: '#334155', 'stroke-width': 2.5 });
              SK.drawWeight(svg, 566, pulY + 55, '10 N', { color: '#0d9488' });
              SK.arrow(svg, { x: 592, y: 125 - hLift * 2 }, { x: 592, y: 75 - hLift * 2 }, { color: '#ea580c', width: 3.5, label: 'F=5N', labelOffset: { x: 35, y: 0 } });
              SVG.badge(svg, 566, 415, '動滑輪：F = 5 N（省力一半，拉 2 m 升 1 m）', '#ecfdf5', '#047857');
            }
          },
          {
            title: '光滑斜面：推力 F × 斜面長 L ＝ 重力 W × 垂直高 h',
            speech: '把重物直接抬上卡車太重了，鋪一塊斜木板推上去就輕鬆很多！斜面越長越緩越省力，但推的距離變長了，總作功仍然等於直接抬高的重力位能！',
            caption: '利用光滑斜面推上高度 h 的重物：<strong>F × L ＝ W × h</strong>，故推力 <strong>F ＝ W × (h / L)</strong>（必省力！）。',
            formula: '斜面省力公式：F × L ＝ W × h （越平緩 L 越大 → 越省力）',
            render: function (svg, t) {
              var A = { x: 160, y: 360 }, B = { x: 640, y: 360 }, C = { x: 640, y: 160 };
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(13,148,136,0.1)', stroke: '#334155', 'stroke-width': 3 });
              var box = Geo.lerp(A, C, 0.25 + 0.5 * t);
              SVG.circle(svg, { x: box.x - 10, y: box.y - 16 }, 16, { fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 });
              SK.arrow(svg, { x: box.x - 10, y: box.y - 16 }, { x: box.x + 58, y: box.y - 45 }, { color: '#ea580c', width: 4, label: '推力 F' });
              SVG.text(svg, 380, 235, '斜面長 L = 5 m', { fill: '#0f766e', 'font-size': 15, 'font-weight': 800 });
              SVG.text(svg, 678, 260, '高 h = 2 m', { fill: '#2563eb', 'font-size': 15, 'font-weight': 800 });
              SVG.badge(svg, 400, 80, '若物重 W = 100 N → 推力 F ＝ 100 × (2 / 5) ＝ 40 N（作功皆 200 J）', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：槓桿、滑輪與斜面實驗台',
        interactiveHint: '🖐️ 調整施力臂與重物重量，即時觀察槓桿是否平衡',
        onInit: function (data) {
          data.wLeft = 60;
          data.dLeft = 2;
          data.dRight = 3;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '左側抗力 W：', min: 20, max: 100, step: 10, value: data.wLeft,
            format: function (v) { return v + ' N'; },
            onChange: function (v) { data.wLeft = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '左側抗力臂 d₂：', min: 1, max: 4, step: 1, value: data.dLeft,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.dLeft = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '右側施力臂 d₁：', min: 1, max: 4, step: 1, value: data.dRight,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.dRight = v; redraw(); }
          });
        },
        steps: [
          {
            title: '自由調整槓桿左右力臂，自動算出平衡所需最小施力',
            speech: '拉動右側施力臂的滑桿，觀察當施力臂比抗力臂更長的時候，需要的施力是不是變得比原本重量還輕呢？',
            caption: '調整左側物重 W、抗力臂 d₂ 與右側施力臂 d₁，觀察「省力」或「費力」的條件！',
            formula: '平衡施力 F ＝ (W × d₂) ÷ d₁',
            render: function (svg, t, data) {
              var pivot = { x: 400, y: 280 };
              SVG.polygon(svg, [pivot, { x: 372, y: 335 }, { x: 428, y: 335 }], { fill: '#475569', stroke: '#1e293b', 'stroke-width': 2 });
              SVG.line(svg, { x: 110, y: 276 }, { x: 690, y: 276 }, { stroke: '#0f172a', 'stroke-width': 8 });
              // 刻度 1~4 m
              for (var k = -4; k <= 4; k++) {
                if (k === 0) continue;
                var kx = 400 + k * 65;
                SVG.line(svg, { x: kx, y: 268 }, { x: kx, y: 284 }, { stroke: '#f8fafc', 'stroke-width': 2 });
                SVG.text(svg, kx, 255, Math.abs(k) + 'm', { fill: '#64748b', 'font-size': 12, 'font-weight': 700 });
              }
              var xL = 400 - data.dLeft * 65;
              var xR = 400 + data.dRight * 65;
              SK.drawWeight(svg, xL, 282, data.wLeft + ' N', { color: '#2563eb', w: 52, h: 42 });

              var fReq = (data.wLeft * data.dLeft) / data.dRight;
              SK.arrow(svg, { x: xR, y: 205 }, { x: xR, y: 272 }, {
                color: '#ea580c', width: 4, label: '需施力 ' + Geo.round(fReq, 1) + ' N', labelOffset: { x: 0, y: -14 }
              });

              var modeMsg = data.dRight > data.dLeft ? '省力槓桿（d₁ > d₂）' : data.dRight < data.dLeft ? '費力槓桿（d₁ < d₂，但省距離/省時）' : '等臂槓桿（F = W）';
              SVG.badge(svg, 400, 80, '力矩平衡：' + data.wLeft + ' × ' + data.dLeft + ' ＝ ' + Geo.round(fReq, 1) + ' × ' + data.dRight, '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 400, 415, modeMsg, data.dRight > data.dLeft ? '#ecfdf5' : '#fff7ed', data.dRight > data.dLeft ? '#047857' : '#c2410c');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '下列日常工具中，哪一個是利用「施力臂大於抗力臂」的省力槓桿設計？',
        options: ['筷子', '麵包夾', '開瓶器（拔瓶蓋）', '掃把'],
        answer: 2,
        explain: '開瓶器、剪鐵絲的斜口鉗、裁紙刀都是施力臂大於抗力臂的「省力槓桿」；筷子、麵包夾、掃把則是「費力槓桿」（但使用方便、省距離）。'
      },
      {
        q: '利用一個光滑的「動滑輪」將重 40 N 的物體等速垂直拉高 3 公尺（不計滑輪重與摩擦），請問手至少要施多少力？且手需要拉動繩子幾公尺？',
        options: ['施力 40 N，拉繩 3 m', '施力 20 N，拉繩 6 m', '施力 20 N，拉繩 3 m', '施力 40 N，拉繩 6 m'],
        answer: 1,
        explain: '動滑輪可省力一半，故施力 F ＝ 40 ÷ 2 ＝ 20 N；根據能量守恆（省力不省功），W ＝ 20 × S ＝ 40 × 3 ＝ 120 J，因此拉繩距離 S ＝ 6 公尺！'
      },
      {
        q: '將重 150 N 的木箱沿著長度 5 公尺、高 2 公尺的光滑斜面等速推到頂端，請問沿斜面至少需要施力多少牛頓？',
        options: ['30 N', '50 N', '60 N', '75 N'],
        answer: 2,
        explain: '利用斜面公式 F × L ＝ W × h → F × 5 ＝ 150 × 2 ＝ 300，解得推力 F ＝ 60 牛頓！'
      }
    ]
  });
})();
