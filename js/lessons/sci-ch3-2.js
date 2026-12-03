(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  function drawEnergyBars(svg, x, y, ekRatio, uRatio) {
    var maxH = 170;
    SVG.el('rect', { x: x - 18, y: y - maxH - 30, width: 175, height: maxH + 75, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.8 }, svg);
    SVG.text(svg, x + 68, y - maxH - 12, '即時能量長條圖', { fill: '#0f172a', 'font-size': 13, 'font-weight': 800 });

    var hEk = maxH * ekRatio;
    var hU = maxH * uRatio;
    var hTot = maxH * (ekRatio + uRatio);

    // 動能柱
    SVG.el('rect', { x: x, y: y - hEk, width: 34, height: Math.max(2, hEk), rx: 4, fill: '#ea580c' }, svg);
    SVG.text(svg, x + 17, y + 18, 'Ek', { fill: '#ea580c', 'font-size': 13, 'font-weight': 800 });
    // 位能柱
    SVG.el('rect', { x: x + 52, y: y - hU, width: 34, height: Math.max(2, hU), rx: 4, fill: '#2563eb' }, svg);
    SVG.text(svg, x + 69, y + 18, 'U', { fill: '#2563eb', 'font-size': 13, 'font-weight': 800 });
    // 總力學能柱
    SVG.el('rect', { x: x + 104, y: y - hTot, width: 34, height: Math.max(2, hTot), rx: 4, fill: '#059669' }, svg);
    SVG.text(svg, x + 121, y + 18, '總E', { fill: '#059669', 'font-size': 13, 'font-weight': 800 });
  }

  window.MathCourse.createLessonApp({
    id: 'sci-ch3-2',
    modes: [
      {
        label: '動畫 1：動能、重力位能與雲霄飛車守恆',
        interactiveHint: '💡 提示：觀察滑車溜下時，位能如何一比一轉換成動能',
        steps: [
          {
            title: '認識動能 Ek 與重力位能 U',
            speech: '運動中的物體具有動能，速度和質量越大動能越大，特別注意動能和速度的平方成正比！被舉高的物體則儲存了重力位能，高度越高位能越大！',
            caption: '<strong>動能 Ek ＝ ½mv²</strong>（速度變 2 倍，動能變 4 倍！）；<strong>重力位能 U ＝ mgh</strong>（與高度成正比）。',
            formula: 'Ek ＝ ½ m v² ； U ＝ m g h （單位：焦耳 J）',
            render: function (svg, t) {
              // 左：位能；右：動能
              SVG.line(svg, { x: 80, y: 380 }, { x: 720, y: 380 }, { stroke: '#475569', 'stroke-width': 3 });
              var hY = 320 - 170 * t;
              SVG.line(svg, { x: 210, y: 380 }, { x: 210, y: hY + 34 }, { stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
              SK.drawWeight(svg, 210, hY, 'm', { color: '#2563eb', w: 50, h: 42 });
              SVG.badge(svg, 210, 85, '舉得越高 → 重力位能 U ＝ mgh 越大', '#eff6ff', '#1d4ed8');

              var carX = 430 + 200 * t;
              SK.drawCart(svg, carX, 376, 'm', { color: '#ea580c' });
              SK.arrow(svg, { x: carX + 36, y: 350 }, { x: carX + 60 + 90 * t, y: 350 }, { color: '#ea580c', width: 4, label: 'v ↑' });
              SVG.badge(svg, 560, 85, '速度越快 → 動能 Ek ＝ ½mv² 越大', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '力學能守恆：光滑軌道上的能量轉換',
            speech: '如果不計摩擦力與空氣阻力，雲霄飛車從高處溜下來，高度變低、重力位能減少，但減少的位能會完全變成動能，讓車速越來越快，總力學能永遠不變！',
            caption: '光滑無摩擦時，<strong>總力學能 E ＝ Ek ＋ U ＝ 定值</strong>！最高點動能最小、位能最大；最低點位能最小、動能最大。',
            formula: '力學能守恆：Ek₁ ＋ U₁ ＝ Ek₂ ＋ U₂ （無摩擦阻力）',
            durationMs: 2400,
            render: function (svg, t) {
              // 軌道 y(x) 曲線：高 -> 低 -> 中高
              function trackY(frac) {
                if (frac < 0.5) {
                  var u = frac / 0.5;
                  return 140 + 230 * (1 - Math.cos(u * Math.PI)) / 2;
                } else {
                  var u2 = (frac - 0.5) / 0.5;
                  return 370 - 160 * (1 - Math.cos(u2 * Math.PI)) / 2;
                }
              }
              var d = '';
              for (var i = 0; i <= 40; i++) {
                var f = i / 40;
                var px = 80 + f * 440;
                var py = trackY(f);
                d += (i === 0 ? 'M ' : 'L ') + px.toFixed(1) + ' ' + py.toFixed(1);
              }
              SVG.path(svg, d, { stroke: '#334155', 'stroke-width': 5 });
              SVG.line(svg, { x: 60, y: 390 }, { x: 540, y: 390 }, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' });

              var curX = 80 + t * 440;
              var curY = trackY(t);
              SVG.circle(svg, { x: curX, y: curY - 12 }, 13, { fill: '#ea580c', stroke: '#ffffff', 'stroke-width': 2.5 });

              // 計算高度比例 (370 最低 -> 0, 140 最高 -> 1)
              var uRatio = Geo.clamp((370 - curY) / 230, 0, 1);
              var ekRatio = 1 - uRatio;
              drawEnergyBars(svg, 575, 340, ekRatio, uRatio);
              SVG.badge(svg, 300, 62, '無摩擦力：動能 Ek ＋ 位能 U 總和永遠等高！', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：自由設定起始高度與軌道進度',
        interactiveHint: '🖐️ 調整滑車在單擺／軌道的位置，觀察位能與動能即時消長',
        onInit: function (data) {
          data.pos = 0.25;
          data.mass = 2;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '滑車軌道位置：', min: 0, max: 1, step: 0.05, value: data.pos,
            format: function (v) { return Math.round(v * 100) + '%'; },
            onChange: function (v) { data.pos = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '滑車質量 m：', min: 1, max: 5, step: 1, value: data.mass,
            format: function (v) { return v + ' kg'; },
            onChange: function (v) { data.mass = v; redraw(); }
          });
        },
        steps: [
          {
            title: '拖動軌道進度條，檢驗每個位置的能量數字',
            speech: '把軌道位置拉到中間的最低點，看看重力位能是不是降到零、動能是不是達到最大？如果質量增加，總力學能會等比例放大喔！',
            caption: '假設起始最高點離地面 <strong>h₀ ＝ 10 m</strong>（取 g ＝ 10 m/s²），總力學能 <strong>E ＝ m × 10 × 10 ＝ 100m J</strong>。',
            formula: '任意位置：U ＝ mgh ； Ek ＝ E總 − U ； v ＝ √(2gh下降)',
            render: function (svg, t, data) {
              function trackY(f) {
                return 370 - 220 * Math.pow(2 * f - 1, 2);
              }
              var d = '';
              for (var i = 0; i <= 40; i++) {
                var f = i / 40;
                d += (i === 0 ? 'M ' : 'L ') + (80 + f * 440).toFixed(1) + ' ' + trackY(f).toFixed(1);
              }
              SVG.path(svg, d, { stroke: '#334155', 'stroke-width': 5 });
              SVG.line(svg, { x: 60, y: 375 }, { x: 540, y: 375 }, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' });

              var cx = 80 + data.pos * 440;
              var cy = trackY(data.pos);
              SVG.circle(svg, { x: cx, y: cy - 12 }, 13, { fill: '#0d9488', stroke: '#ffffff', 'stroke-width': 2.5 });

              var uRatio = Geo.clamp((370 - cy) / 220, 0, 1);
              var ekRatio = 1 - uRatio;
              var E = data.mass * 10 * 10;
              var U = Geo.round(E * uRatio, 0);
              var Ek = E - U;
              var curH = Geo.round(10 * uRatio, 1);
              var v = Geo.round(Math.sqrt(2 * 10 * (10 - curH)), 1);

              drawEnergyBars(svg, 575, 340, ekRatio, uRatio);
              SVG.badge(svg, 175, 70, '目前高度 h = ' + curH + ' m', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 395, 70, '瞬間速率 v = ' + v + ' m/s', '#fff7ed', '#c2410c');
              SVG.badge(svg, 300, 430, 'Ek = ' + Ek + ' J ＋ U = ' + U + ' J ＝ 總力學能 ' + E + ' J', '#ecfdf5', '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '將一個 2 公斤的小球從離地 20 公尺高處靜止自由落下（不計空氣阻力，取 g ＝ 10 m/s²），當它落到離地 5 公尺高時，小球的動能為多少焦耳？',
        options: ['100 J', '200 J', '300 J', '400 J'],
        answer: 2,
        explain: '總力學能 ＝ 最高點位能 ＝ 2 × 10 × 20 ＝ 400 J。落到離地 5 m 時，剩餘位能 ＝ 2 × 10 × 5 ＝ 100 J。由力學能守恆，動能 Ek ＝ 400 − 100 ＝ 300 J！'
      },
      {
        q: '若一輛汽車的質量不變，行駛速率從 10 m/s 加速到 30 m/s（速率變為 3 倍），則汽車的動能會變為原來的幾倍？',
        options: ['3 倍', '6 倍', '9 倍', '1/9 倍'],
        answer: 2,
        explain: '動能公式 Ek ＝ ½mv²，與速率的「平方」成正比！當速率變為 3 倍時，動能變為 3² ＝ 9 倍。'
      },
      {
        q: '單擺在沒有空氣阻力的環境下擺動（如動畫所示，A、B 為兩側最高點，O 為最低點），下列敘述何者錯誤？',
        options: [
          '在 O 點時動能最大、位能最小',
          '從 A 擺到 O 的過程中，重力作正功，位能轉成動能',
          '在最高點 A 和 B 時速度為 0，故力學能也為 0',
          '擺動過程中，動能與位能的總和維持不變'
        ],
        answer: 2,
        explain: '在最高點 A 和 B 時雖然速度與動能為 0，但此時高度最高、重力位能最大，總力學能 ＝ 0 ＋ 最大位能 ≠ 0！'
      }
    ]
  });
})();
