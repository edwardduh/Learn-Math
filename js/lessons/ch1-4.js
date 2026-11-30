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
        q: '已知 △ABC ∼ △DEF，且對應邊 AB : DE ＝ 2 : 5，則兩個三角形的面積比為多少？',
        options: ['2 : 5', '4 : 10', '4 : 25', '8 : 125'],
        answer: 2,
        explain: '相似三角形的面積比等於對應邊長的平方比！所以面積比 ＝ 2² : 5² ＝ 4 : 25。'
      },
      {
        q: '兩個相似三角形的面積比為 9 : 16，若小三角形的周長為 21，則大三角形的周長為多少？',
        options: ['28', '37.3', '49', '112'],
        answer: 0,
        explain: '面積比 9 : 16 ＝ 3² : 4²，所以邊長比（與周長比）＝ 3 : 4。設大三角形周長為 x，3 : 4 ＝ 21 : x，解得 x ＝ 28。'
      },
      {
        q: '同一時間下，身高 160 公分的小明影子長 80 公分，旁邊大樹的影子長 5 公尺，請問大樹高幾公尺？',
        options: ['2.5 公尺', '8 公尺', '10 公尺', '12 公尺'],
        answer: 2,
        explain: '利用陽光平行形成的 AA 相似：身高 : 人影 ＝ 160 : 80 ＝ 2 : 1，所以樹高也是樹影的 2 倍，5 × 2 ＝ 10 公尺！'
      },
      {
        q: '承第一題，若 △ABC ∼ △DEF 且 AB : DE ＝ 2 : 5，則 △ABC 的高與 △DEF 的對應高之比為何？',
        options: ['2 : 5', '4 : 25', '√2 : √5', '5 : 2'],
        answer: 0,
        explain: '記住口訣：所有「長度類」的比（邊長、高、中線、角平分線、周長）都等於邊長比 2 : 5，只有面積比才是平方比！'
      }
    ]
  });
})();
