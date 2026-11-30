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
        q: '將一個內角分別為 60°、120° 的四邊形以 2.5 倍放大後，新四邊形對應角為幾度？',
        options: ['24°、48°', '60°、120°', '150°、300°', '無法確定'],
        answer: 1,
        explain: '圖形縮放只會改變邊長，對應角的大小完全不會改變！所以原本 60° 和 120° 的角，放大後依然是 60° 和 120°。'
      },
      {
        q: '四邊形 ABCD 縮放後得到相似四邊形 A\'B\'C\'D\'，若 AB ＝ 8，A\'B\' ＝ 12，則縮放倍率 k ＝ ？',
        options: ['2/3', '3/2', '4', '96'],
        answer: 1,
        explain: '縮放倍率 k ＝ 新圖邊長 ÷ 原圖邊長 ＝ 12 ÷ 8 ＝ 3/2（也就是 1.5 倍放大圖）。'
      },
      {
        q: '關於「相似多邊形」的敘述，下列何者正確？',
        options: ['只要對應角相等就一定相似', '只要對應邊成比例就一定相似', '必須同時滿足對應角相等且對應邊成比例', '正方形和長方形一定相似'],
        answer: 2,
        explain: '一般多邊形（四邊形以上）必須同時滿足「對應角相等」與「對應邊成比例」才相似；例如正方形與長方形雖然四個角都是 90°，但對應邊不成比例，所以不相似。'
      },
      {
        q: '以 O 為縮放中心，將 △ABC 縮小為 0.4 倍得到 △A\'B\'C\'，若 OA ＝ 15，則 OA\' ＝ ？',
        options: ['6', '10', '37.5', '0.4'],
        answer: 0,
        explain: '頂點到縮放中心的距離也會乘以縮放倍率 k，所以 OA\' ＝ 15 × 0.4 ＝ 6。'
      }
    ]
  });
})();
