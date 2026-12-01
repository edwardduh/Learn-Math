(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  var O = { x: 110, y: 260 };
  var baseQuad = [
    { x: 220, y: 200 },
    { x: 310, y: 185 },
    { x: 330, y: 295 },
    { x: 215, y: 310 }
  ];
  var labels = ['A', 'B', 'C', 'D'];

  function scalePts(pts, center, k) {
    return pts.map(function (p) {
      return {
        x: center.x + (p.x - center.x) * k,
        y: center.y + (p.y - center.y) * k
      };
    });
  }

  function drawRaysAndQuads(svg, k, showRays, showLabels) {
    var scaled = scalePts(baseQuad, O, k);

    if (showRays) {
      for (var i = 0; i < 4; i++) {
        var far = {
          x: O.x + (baseQuad[i].x - O.x) * Math.max(k, 1.1) * 1.12,
          y: O.y + (baseQuad[i].y - O.y) * Math.max(k, 1.1) * 1.12
        };
        SVG.line(svg, O, far, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
      }
    }

    SVG.point(svg, O, '縮放中心 O', { x: 0, y: -18 }, '#7c3aed');
    SVG.polygon(svg, baseQuad, { fill: 'rgba(37, 99, 235, 0.14)', stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.polygon(svg, scaled, { fill: 'rgba(234, 88, 12, 0.12)', stroke: '#ea580c', 'stroke-width': 3 });

    if (showLabels) {
      for (var j = 0; j < 4; j++) {
        SVG.point(svg, baseQuad[j], labels[j], { x: -12, y: -12 }, '#2563eb');
        SVG.point(svg, scaled[j], labels[j] + "'", { x: 14, y: -12 }, '#ea580c');
      }
    }

    var ab = Geo.round(Geo.dist(baseQuad[0], baseQuad[1]) / 30, 1);
    var ab2 = Geo.round(ab * k, 1);
    var angA = Math.round(Geo.angleDeg(baseQuad[3], baseQuad[0], baseQuad[1]));
    SVG.badge(svg, 630, 52, '縮放倍率 k = ' + Geo.round(k, 2) + ' 倍', '#fff7ed', '#c2410c');
    SVG.badge(svg, 630, 88, "AB = " + ab + " → A'B' = " + ab2 + " (×" + Geo.round(k, 2) + ")", '#eff6ff', '#1d4ed8');
    SVG.badge(svg, 630, 124, "∠A = ∠A' = " + angA + "° (角度不變！)", '#ecfdf5', '#047857');
  }

  window.MathCourse.createLessonApp({
    id: 'ch1-2',
    modes: [
      {
        label: '動畫：從中心射出縮放圖形',
        interactiveHint: '💡 點擊「播放教學」看圖形放大與縮小',
        steps: [
          {
            title: '認識縮放中心與射線',
            speech: '要將一個四邊形放大或縮小，我們先選定一個縮放中心 O，從 O 點出發，穿過四邊形的四個頂點畫出四條射線。',
            caption: '選定<strong>縮放中心 O</strong>，從 O 向各頂點 A、B、C、D 畫出輔助射線。',
            formula: "O 為縮放中心，頂點沿射線方向移動",
            render: function (svg, t) {
              SVG.polygon(svg, baseQuad, { fill: 'rgba(37, 99, 235, 0.14)', stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.point(svg, O, '縮放中心 O', { x: 0, y: -18 }, '#7c3aed');
              for (var i = 0; i < 4; i++) {
                var end = Geo.lerp(O, baseQuad[i], 2.3 * t);
                SVG.line(svg, O, end, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' });
                SVG.point(svg, baseQuad[i], labels[i], { x: -12, y: -12 }, '#2563eb');
              }
            }
          },
          {
            title: '以 2 倍放大圖形',
            speech: '如果縮放倍率 k 等於 2，就把每個頂點到 O 的距離都乘以 2，連起來的新圖形就是原圖形的兩倍放大圖！',
            caption: "當縮放倍率 <strong>k ＝ 2</strong>，OA' ＝ 2 × OA，每條邊長都變成原來的 2 倍。",
            formula: "對應邊長比 ＝ k ＝ 2 : 1",
            durationMs: 1400,
            render: function (svg, t) {
              var k = 1 + 1.0 * t;
              drawRaysAndQuads(svg, k, true, true);
            }
          },
          {
            title: '對應角完全相等（形狀不變）',
            speech: '你會發現圖形變大了，但四個內角的大小完全沒變！因為對應角相等、對應邊成比例，這兩個圖形就稱為相似圖形。',
            caption: "相似多邊形的兩大條件：<strong>① 對應角相等</strong> 且 <strong>② 對應邊成比例</strong>。",
            formula: "四邊形 ABCD ∼ 四邊形 A'B'C'D'",
            render: function (svg, t) {
              drawRaysAndQuads(svg, 2, true, true);
              var scaled = scalePts(baseQuad, O, 2);
              SVG.angleArc(svg, baseQuad[0], baseQuad[3], baseQuad[1], 22, '#059669', 'rgba(5,150,105,0.2)');
              SVG.angleArc(svg, scaled[0], scaled[3], scaled[1], 28 * t + 10, '#059669', 'rgba(5,150,105,0.2)');
            }
          },
          {
            title: '小於 1 倍就是縮小圖',
            speech: '如果倍率 k 等於 0.5，頂點到 O 的距離變成一半，圖形就會往縮放中心縮小，同樣和原圖形相似喔！',
            caption: '當 <strong>0 ＜ k ＜ 1</strong>（如 k ＝ 0.5）時為縮小圖；<strong>k ＞ 1</strong> 為放大圖；<strong>k ＝ 1</strong> 則為全等圖形。',
            formula: 'k > 1 放大 ｜ k = 1 全等 ｜ 0 < k < 1 縮小',
            durationMs: 1400,
            render: function (svg, t) {
              var k = 1 - 0.5 * t;
              drawRaysAndQuads(svg, k, true, true);
            }
          }
        ]
      },
      {
        label: '互動實驗：倍率滑桿',
        interactiveHint: '🖐️ 拖動下方倍率 k 滑桿，即時觀察邊長與角度變化',
        onInit: function (data) {
          data.k = 1.8;
        },
        buildControls: function (panel, data, redraw) {
          var wrap = document.createElement('div');
          wrap.className = 'slider-group';
          wrap.innerHTML = '<span>縮放倍率 k：</span><input type="range" min="0.4" max="2.3" step="0.1" value="' + data.k + '"><strong id="k-val">1.8×</strong>';
          var input = wrap.querySelector('input');
          var valEl = wrap.querySelector('#k-val');
          input.addEventListener('input', function () {
            data.k = parseFloat(input.value);
            valEl.textContent = data.k.toFixed(1) + '×';
            redraw();
          });
          panel.appendChild(wrap);
        },
        steps: [
          {
            title: '自由縮放實驗室',
            speech: '左右拖動下方的縮放倍率滑桿，觀察無論倍率怎麼變，角度永遠不變，邊長則等比例縮放。',
            caption: '調整倍率 <strong>k</strong>，觀察橘色新圖形的邊長變化與不變的內角。',
            formula: "對應邊 ＝ 原邊長 × k，對應角 ＝ 原角度",
            render: function (svg, t, data) {
              drawRaysAndQuads(svg, data.k, true, true);
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】坐標平面上，以 P(2, 1) 為縮放中心，將點 A(6, 4) 以 3 倍放大（同側）得到點 A\'，則 A\' 的坐標為何？',
        options: ['(18, 12)', '(14, 10)', '(12, 9)', '(10, 7)'],
        answer: 1,
        explain: '縮放中心不是原點時，要從中心 P 算位移！從 P(2,1) 到 A(6,4) 往右 4、往上 3。放大 3 倍後位移變成往右 12、往上 9，所以 A\' ＝ (2＋12, 1＋9) ＝ (14, 10)。'
      },
      {
        q: '【會考精選】如圖，長 12 公分、寬 8 公分的長方形海報，四周各貼上寬度均為 2 公分的邊框形成外圍大長方形。試問內、外兩個長方形是否相似？',
        draw: function (svg, SVG) {
          SVG.el('rect', { x: 60, y: 30, width: 240, height: 160, fill: 'rgba(234,88,12,0.1)', stroke: '#ea580c', 'stroke-width': 2 }, svg);
          SVG.el('rect', { x: 90, y: 60, width: 180, height: 100, fill: 'rgba(37,99,235,0.12)', stroke: '#2563eb', 'stroke-width': 2 }, svg);
          SVG.text(svg, 180, 110, '12 × 8', { fill: '#1d4ed8', 'font-size': 15 });
          SVG.text(svg, 180, 45, '框寬 2', { fill: '#c2410c', 'font-size': 13 });
        },
        options: ['相似，因四個角都是 90°', '相似，因四邊各加 4', '不相似，長寬比由 3:2 變為 4:3', '不相似，內角改變了'],
        answer: 2,
        explain: '內長方形長寬比＝12 : 8 ＝ 3 : 2；外長方形長＝12+2+2＝16，寬＝8+2+2＝12，長寬比＝16 : 12 ＝ 4 : 3。因為對應邊不成比例，所以不相似！'
      },
      {
        q: '【會考精選】將一張三角形卡片影印放大後，面積變成原來的 2.25 倍。若原卡片有一邊長為 8 公分，則放大後的對應邊長為幾公分？',
        options: ['10 公分', '12 公分', '14.4 公分', '18 公分'],
        answer: 1,
        explain: '相似圖形面積比 ＝ (邊長倍率 k)²。因為 2.25 ＝ 1.5²，所以邊長倍率 k ＝ 1.5 倍，對應邊長 ＝ 8 × 1.5 ＝ 12 公分。'
      },
      {
        q: '【會考精選】如圖，以 O 為縮放中心將四邊形 ABCD 縮小為 ⅓ 倍得 A\'B\'C\'D\'。若 A\' 在 OA 上且 AA\' ＝ 10，則 OA ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 45, y: 110 }, A = { x: 255, y: 50 }, Ap = { x: 115, y: 90 };
          var B = { x: 280, y: 155 }, Bp = { x: 123, y: 125 };
          var C = { x: 220, y: 185 }, Cp = { x: 103, y: 135 };
          var D = { x: 190, y: 110 }, Dp = { x: 93, y: 110 };
          SVG.line(svg, O, A, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.line(svg, O, B, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.polygon(svg, [A, B, C, D], { fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.polygon(svg, [Ap, Bp, Cp, Dp], { fill: 'rgba(234,88,12,0.15)', stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, O, 'O', { x: -12, y: 0 }, '#7c3aed');
          SVG.point(svg, A, 'A', { x: 12, y: -10 }, '#2563eb');
          SVG.point(svg, Ap, "A'", { x: -4, y: -14 }, '#ea580c');
        },
        options: ['15', '20', '30', '40'],
        answer: 0,
        explain: '因為 OA\' ＝ ⅓ OA，所以 AA\' ＝ OA − OA\' ＝ ⅔ OA ＝ 10，兩邊同乘 3/2 得 OA ＝ 15。'
      },
      {
        q: '【會考精選】關於幾何圖形的相似性，下列哪一組圖形「一定」相似？',
        options: ['兩個菱形', '兩個等腰梯形', '兩個等腰直角三角形', '兩個長方形'],
        answer: 2,
        explain: '等腰直角三角形的三內角必為 45°、45°、90°，滿足 AA 相似，所以任意兩個等腰直角三角形一定相似！其他選項的邊長比例或角度皆不固定。'
      }
    ]
  });
})();
