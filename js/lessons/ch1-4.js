(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawSubdividedTriangle(svg, top, left, right, n, t) {
    SVG.polygon(svg, [top, left, right], { fill: 'rgba(37, 99, 235, 0.08)', stroke: '#2563eb', 'stroke-width': 2.5 });
    for (var row = 0; row < n; row++) {
      for (var col = 0; col <= row; col++) {
        // 正向小三角形
        var p1 = Geo.lerp(Geo.lerp(top, left, row / n), Geo.lerp(top, right, row / n), col / (row || 1));
        if (row === 0) p1 = top;
        var p2 = Geo.lerp(Geo.lerp(top, left, (row + 1) / n), Geo.lerp(top, right, (row + 1) / n), col / (row + 1));
        var p3 = Geo.lerp(Geo.lerp(top, left, (row + 1) / n), Geo.lerp(top, right, (row + 1) / n), (col + 1) / (row + 1));
        SVG.polygon(svg, [p1, p2, p3], {
          fill: 'rgba(37, 99, 235, ' + (0.18 * t) + ')',
          stroke: '#2563eb',
          'stroke-width': 1.5
        });
        // 倒向小三角形
        if (col < row) {
          var q1 = Geo.lerp(Geo.lerp(top, left, row / n), Geo.lerp(top, right, row / n), (col + 1) / row);
          SVG.polygon(svg, [p1, p3, q1], {
            fill: 'rgba(234, 88, 12, ' + (0.2 * t) + ')',
            stroke: '#ea580c',
            'stroke-width': 1.5
          });
        }
      }
    }
  }

  window.MathCourse.createLessonApp({
    id: 'ch1-4',
    modes: [
      {
        label: '動畫 1：面積比 ＝ 邊長平方比',
        interactiveHint: '💡 點擊「播放教學」看面積如何變成 k² 倍',
        steps: [
          {
            title: '邊長變 2 倍，面積也是 2 倍嗎？',
            speech: '很多人會直覺以為，邊長放大 2 倍，面積也會變 2 倍。真的是這樣嗎？我們把大三角形切開來數數看！',
            caption: '左邊是邊長 1 倍的小三角形，右邊是邊長 <strong>2 倍</strong> 的大三角形。面積是幾倍呢？',
            formula: '邊長比 ＝ 1 : 2，面積比 ＝ ？',
            render: function (svg, t) {
              var a1 = { x: 160, y: 190 }, b1 = { x: 95, y: 310 }, c1 = { x: 225, y: 310 };
              SVG.polygon(svg, [a1, b1, c1], { fill: 'rgba(37, 99, 235, 0.2)', stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.text(svg, 160, 345, '邊長 1 倍 (1 塊)', { fill: '#1d4ed8', 'font-size': 15 });

              var a2 = { x: 520, y: 110 }, b2 = { x: 390, y: 350 }, c2 = { x: 650, y: 350 };
              drawSubdividedTriangle(svg, a2, b2, c2, 2, t);
              SVG.text(svg, 520, 385, '邊長 2 倍 (共 4 塊！)', { fill: '#c2410c', 'font-size': 16 });
            }
          },
          {
            title: '邊長 2 倍 → 面積變成 2² ＝ 4 倍！',
            speech: '切開後數一數，底和高都變成原來的 2 倍，所以總共可以塞進 4 個小三角形！面積比等於邊長的平方比，2 的平方就是 4 倍。',
            caption: '因為 <strong>底 × 2</strong> 且 <strong>高 × 2</strong>，面積變成 2 × 2 ＝ <strong>4 倍</strong>！',
            formula: '面積比 ＝ 1² : 2² ＝ 1 : 4',
            render: function (svg, t) {
              var a1 = { x: 160, y: 190 }, b1 = { x: 95, y: 310 }, c1 = { x: 225, y: 310 };
              SVG.polygon(svg, [a1, b1, c1], { fill: 'rgba(37, 99, 235, 0.22)', stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.text(svg, 160, 265, '1', { fill: '#1d4ed8', 'font-size': 18 });

              var a2 = { x: 520, y: 110 }, b2 = { x: 390, y: 350 }, c2 = { x: 650, y: 350 };
              drawSubdividedTriangle(svg, a2, b2, c2, 2, 1);
              SVG.badge(svg, 520, 62, '共 1 + 3 = 4 塊小三角形', '#fff7ed', '#c2410c');
              if (t > 0.4) {
                SVG.text(svg, 520, 195, '1', { fill: '#1d4ed8', 'font-size': 16 });
                SVG.text(svg, 455, 310, '2', { fill: '#1d4ed8', 'font-size': 16 });
                SVG.text(svg, 520, 275, '3', { fill: '#c2410c', 'font-size': 16 });
                SVG.text(svg, 585, 310, '4', { fill: '#1d4ed8', 'font-size': 16 });
              }
            }
          },
          {
            title: '邊長 3 倍 → 面積變成 3² ＝ 9 倍！',
            speech: '同理，如果邊長放大 3 倍，裡面可以放進 1 加 3 加 5，總共 9 個一模一樣的小三角形。記住：對應高、中線、周長比都是 k 倍，只有面積比是 k 平方倍！',
            caption: '邊長放大 <strong>3 倍</strong>，裡面共有 1 + 3 + 5 ＝ <strong>9 塊</strong>！',
            formula: '長度比（邊/高/周長）＝ a : b ｜ 面積比 ＝ a² : b²',
            render: function (svg, t) {
              var a3 = { x: 400, y: 65 }, b3 = { x: 190, y: 425 }, c3 = { x: 610, y: 425 };
              drawSubdividedTriangle(svg, a3, b3, c3, 3, t);
              SVG.badge(svg, 400, 32, '邊長 3 倍 → 面積 = 3² = 9 倍', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：影子測樹高',
        interactiveHint: '🖐️ 拖曳滑桿改變人站的位置或樹影長度，即時算樹高',
        onInit: function (data) {
          data.treeShadow = 6.0; // 公尺
          data.personHeight = 1.6;
          data.personShadow = 1.2;
        },
        buildControls: function (panel, data, redraw) {
          var g1 = document.createElement('div');
          g1.className = 'slider-group';
          g1.innerHTML = '<span>樹影長度：</span><input type="range" min="3.0" max="9.0" step="0.3" value="6.0"><strong id="ts-v">6.0 m</strong>';
          var i1 = g1.querySelector('input'), v1 = g1.querySelector('#ts-v');
          i1.addEventListener('input', function () {
            data.treeShadow = parseFloat(i1.value);
            v1.textContent = data.treeShadow.toFixed(1) + ' m';
            redraw();
          });

          var g2 = document.createElement('div');
          g2.className = 'slider-group';
          g2.innerHTML = '<span>人的影長：</span><input type="range" min="0.8" max="2.4" step="0.2" value="1.2"><strong id="ps-v">1.2 m</strong>';
          var i2 = g2.querySelector('input'), v2 = g2.querySelector('#ps-v');
          i2.addEventListener('input', function () {
            data.personShadow = parseFloat(i2.value);
            v2.textContent = data.personShadow.toFixed(1) + ' m';
            redraw();
          });

          panel.appendChild(g1);
          panel.appendChild(g2);
        },
        steps: [
          {
            title: '生活中的相似形：免爬樹測樹高',
            speech: '同一時間陽光平行照下來，樹跟它的影子、還有你跟你的影子，會形成兩個 AA 相似的直角三角形。用比例式就能算出大樹有多高！',
            caption: '利用陽光平行性質：<strong>樹高 : 樹影 ＝ 身高 : 人影</strong>（AA 相似）。',
            formula: '樹高 ＝ 身高 × (樹影 ÷ 人影)',
            render: function (svg, t, data) {
              var groundY = 400;
              SVG.line(svg, { x: 40, y: groundY }, { x: 760, y: groundY }, { stroke: '#64748b', 'stroke-width': 3 });

              // 計算樹高
              var treeH = Geo.round((data.personHeight * data.treeShadow) / data.personShadow, 2);
              var pxPerM = 28;

              // 畫樹與樹影
              var treeX = 140;
              var treeTopY = groundY - Math.min(270, treeH * pxPerM);
              var treeTipX = treeX + data.treeShadow * 32;
              SVG.line(svg, { x: treeX, y: groundY }, { x: treeX, y: treeTopY }, { stroke: '#78350f', 'stroke-width': 10 });
              SVG.circle(svg, { x: treeX, y: treeTopY }, 34, { fill: '#16a34a', stroke: '#15803d', 'stroke-width': 2 });
              SVG.line(svg, { x: treeX, y: groundY }, { x: treeTipX, y: groundY }, { stroke: '#2563eb', 'stroke-width': 5 });
              SVG.line(svg, { x: treeX, y: treeTopY }, { x: treeTipX, y: groundY }, { stroke: '#f59e0b', 'stroke-width': 2, 'stroke-dasharray': '6 5' });
              SVG.rightAngle(svg, { x: treeX, y: groundY }, { x: treeX, y: treeTopY }, { x: treeTipX, y: groundY }, 12, '#059669');
              SVG.text(svg, (treeX + treeTipX) / 2, groundY + 24, '樹影 ' + data.treeShadow.toFixed(1) + ' m', { fill: '#1d4ed8', 'font-size': 15 });
              SVG.text(svg, treeX - 42, (groundY + treeTopY) / 2, treeH + ' m', { fill: '#047857', 'font-size': 16 });

              // 畫人與人影
              var manX = 560;
              var manTopY = groundY - data.personHeight * pxPerM;
              var manTipX = manX + data.personShadow * 32;
              SVG.line(svg, { x: manX, y: groundY }, { x: manX, y: manTopY }, { stroke: '#ea580c', 'stroke-width': 6 });
              SVG.circle(svg, { x: manX, y: manTopY - 8 }, 8, { fill: '#ea580c', stroke: 'none' });
              SVG.line(svg, { x: manX, y: groundY }, { x: manTipX, y: groundY }, { stroke: '#2563eb', 'stroke-width': 5 });
              SVG.line(svg, { x: manX, y: manTopY }, { x: manTipX, y: groundY }, { stroke: '#f59e0b', 'stroke-width': 2, 'stroke-dasharray': '6 5' });
              SVG.rightAngle(svg, { x: manX, y: groundY }, { x: manX, y: manTopY }, { x: manTipX, y: groundY }, 10, '#059669');
              SVG.text(svg, (manX + manTipX) / 2, groundY + 24, '人影 ' + data.personShadow.toFixed(1) + ' m', { fill: '#1d4ed8', 'font-size': 14 });
              SVG.text(svg, manX - 36, (groundY + manTopY) / 2, '1.6 m', { fill: '#c2410c', 'font-size': 14 });

              SVG.badge(svg, 400, 52, '樹高 : ' + data.treeShadow.toFixed(1) + ' = 1.6 : ' + data.personShadow.toFixed(1) + '  ⇒  樹高 = ' + treeH + ' 公尺', '#ecfdf5', '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，△ABC 中，DE ∥ BC。若 △ADE 面積為 9，四邊形 DBCE 面積為 16，則 AD : DB ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 24 }, B = { x: 75, y: 190 }, C = { x: 285, y: 190 };
          var D = { x: 117, y: 124 }, E = { x: 243, y: 124 };
          SVG.polygon(svg, [A, D, E], { fill: 'rgba(37,99,235,0.16)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.polygon(svg, [D, B, C, E], { fill: 'rgba(234,88,12,0.12)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.text(svg, 180, 92, '9', { fill: '#1d4ed8', 'font-size': 16 });
          SVG.text(svg, 180, 160, '16', { fill: '#c2410c', 'font-size': 16 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -14, y: 0 }, '#2563eb');
          SVG.point(svg, E, 'E', { x: 14, y: 0 }, '#2563eb');
        },
        options: ['3 : 5', '3 : 4', '3 : 2', '9 : 16'],
        answer: 2,
        explain: '小心！要先算出整個 △ABC 面積 ＝ 9＋16 ＝ 25。因為 △ADE ∼ △ABC，面積比 9 : 25 ＝ 3² : 5²，所以邊長比 AD : AB ＝ 3 : 5，因此 AD : DB ＝ 3 : (5−3) ＝ 3 : 2！'
      },
      {
        q: '【會考精選】如圖，梯形 ABCD 中，AD ∥ BC，AD＝3，BC＝6，對角線交於 O。若 △AOD 面積為 4，則整個梯形 ABCD 的面積為何？',
        draw: function (svg, SVG) {
          var A = { x: 135, y: 35 }, D = { x: 215, y: 35 }, B = { x: 75, y: 185 }, C = { x: 285, y: 185 };
          var O = { x: 162, y: 85 };
          SVG.polygon(svg, [A, D, C, B], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, C, { stroke: '#64748b', 'stroke-width': 1.8 });
          SVG.line(svg, B, D, { stroke: '#64748b', 'stroke-width': 1.8 });
          SVG.point(svg, A, 'A', { x: -10, y: -10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 10, y: -10 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, O, 'O', { x: 15, y: 0 }, '#ea580c');
        },
        options: ['20', '24', '32', '36'],
        answer: 3,
        explain: '△AOD ∼ △COB (邊長比 3:6＝1:2)，故 △BOC 面積 ＝ 4×2² ＝ 16。又 AO : OC ＝ 1 : 2，由等高三角形面積比等於底邊比，得 △AOB ＝ △COD ＝ 4×2 ＝ 8。總面積 ＝ 4＋16＋8＋8 ＝ 36。'
      },
      {
        q: '【會考精選】如圖，路燈高 4.5 公尺，身高 1.5 公尺的小華站在距離路燈底部 6 公尺處，請問小華在地面上的影子長幾公尺？',
        draw: function (svg, SVG) {
          SVG.line(svg, { x: 30, y: 185 }, { x: 330, y: 185 }, { stroke: '#64748b', 'stroke-width': 2.5 });
          SVG.line(svg, { x: 70, y: 185 }, { x: 70, y: 40 }, { stroke: '#1e293b', 'stroke-width': 4 });
          SVG.circle(svg, { x: 70, y: 38 }, 7, { fill: '#f59e0b', stroke: 'none' });
          SVG.line(svg, { x: 210, y: 185 }, { x: 210, y: 136 }, { stroke: '#ea580c', 'stroke-width': 4 });
          SVG.line(svg, { x: 70, y: 40 }, { x: 280, y: 185 }, { stroke: '#f59e0b', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' });
          SVG.text(svg, 50, 112, '4.5m', { fill: '#1e293b', 'font-size': 13 });
          SVG.text(svg, 140, 202, '6m', { fill: '#2563eb', 'font-size': 13 });
          SVG.text(svg, 245, 202, '影長 x', { fill: '#ea580c', 'font-size': 13 });
        },
        options: ['2 公尺', '3 公尺', '4 公尺', '4.5 公尺'],
        answer: 1,
        explain: '設影長為 x 公尺。由 AA 相似可知「人高 : 燈高 ＝ 影長 : (6＋x)」，即 1.5 : 4.5 ＝ x : (6＋x) → 1 : 3 ＝ x : (6＋x)，解得 3x ＝ 6＋x → x ＝ 3 公尺。'
      },
      {
        q: '【會考精選】如圖，為測量河寬 AB，在岸邊測得 BC＝20 公尺、CE＝5 公尺、DE＝4 公尺，且 AB ⊥ BE、DE ⊥ BE，A、C、D 共線，則河寬 AB ＝ ？',
        draw: function (svg, SVG) {
          var B = { x: 110, y: 130 }, A = { x: 110, y: 30 }, C = { x: 230, y: 130 }, E = { x: 270, y: 130 }, D = { x: 270, y: 164 };
          SVG.line(svg, { x: 50, y: 130 }, { x: 310, y: 130 }, { stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, A, B, { stroke: '#ea580c', 'stroke-width': 2.5 });
          SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 2.5 });
          SVG.line(svg, A, D, { stroke: '#64748b', 'stroke-width': 1.8 });
          SVG.rightAngle(svg, B, A, C, 9, '#1e293b');
          SVG.rightAngle(svg, E, D, C, 9, '#1e293b');
          SVG.point(svg, A, 'A', { x: -12, y: 0 }, '#ea580c');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: 12, y: -10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 12, y: 8 }, '#059669');
        },
        options: ['12 公尺', '15 公尺', '16 公尺', '25 公尺'],
        answer: 2,
        explain: '因對頂角相等且皆有直角，△ABC ∼ △EDC (AA 相似)。故 AB : DE ＝ BC : CE → AB : 4 ＝ 20 : 5，解得 AB ＝ 16 公尺。'
      },
      {
        q: '【會考精選】如圖，△ABC 的底邊 BC＝12，高 AH＝6，在三角形內部放入一個內接正方形 DEFG（E、F 在 BC 上），則此正方形的邊長為多少？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 28 }, B = { x: 70, y: 188 }, C = { x: 290, y: 188 };
          var D = { x: 143, y: 81 }, G = { x: 217, y: 81 }, E = { x: 143, y: 188 }, F = { x: 217, y: 188 };
          SVG.polygon(svg, [A, B, C], { fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.polygon(svg, [D, G, F, E], { fill: 'rgba(5,150,105,0.18)', stroke: '#059669', 'stroke-width': 2 });
          SVG.line(svg, A, { x: 180, y: 188 }, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -12, y: -4 }, '#059669');
          SVG.point(svg, G, 'G', { x: 12, y: -4 }, '#059669');
        },
        options: ['3', '4', '4.5', '4.8'],
        answer: 1,
        explain: '設正方形邊長為 x，則上方小 △ADG 的高為 6−x。因 DG ∥ BC 得 △ADG ∼ △ABC，利用「底邊比 ＝ 高的比」：x : 12 ＝ (6−x) : 6 → 6x ＝ 72 − 12x → 18x ＝ 72 → x ＝ 4。'
      }
    ]
  });
})();
