(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawMedians(svg, A, B, C, opts) {
    var mBC = Geo.mid(B, C), mAC = Geo.mid(A, C), mAB = Geo.mid(A, B);
    var G = Geo.centroid(A, B, C);

    if (opts.sixAreas) {
      var colors = [
        'rgba(37, 99, 235, 0.2)', 'rgba(59, 130, 246, 0.12)',
        'rgba(234, 88, 12, 0.2)', 'rgba(249, 115, 22, 0.12)',
        'rgba(5, 150, 105, 0.2)', 'rgba(16, 185, 129, 0.12)'
      ];
      var tris = [
        [G, B, mBC], [G, mBC, C],
        [G, C, mAC], [G, mAC, A],
        [G, A, mAB], [G, mAB, B]
      ];
      tris.forEach(function (tri, idx) {
        SVG.polygon(svg, tri, { fill: colors[idx], stroke: '#64748b', 'stroke-width': 1.5 });
        var c = Geo.centroid(tri[0], tri[1], tri[2]);
        SVG.text(svg, c.x, c.y, '⅙', { fill: '#1e293b', 'font-size': 15 });
      });
    } else {
      SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
    }

    SVG.line(svg, A, mBC, { stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.line(svg, B, mAC, { stroke: '#059669', 'stroke-width': 2.5 });
    SVG.line(svg, C, mAB, { stroke: '#7c3aed', 'stroke-width': 2.5 });

    if (opts.ratio21) {
      SVG.line(svg, A, G, { stroke: '#ea580c', 'stroke-width': 5 });
      SVG.line(svg, G, mBC, { stroke: '#2563eb', 'stroke-width': 5 });
      var ag = Geo.round(Geo.dist(A, G) / 30, 1);
      var gm = Geo.round(Geo.dist(G, mBC) / 30, 1);
      SVG.badge(svg, 630, 56, 'AG : GD = ' + ag + ' : ' + gm + ' = 2 : 1', '#fff7ed', '#c2410c');
    }

    SVG.point(svg, G, '重心 G', { x: 28, y: -12 }, '#ea580c');
    SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
    SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
    SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
    SVG.point(svg, mBC, 'D', { x: 0, y: 16 }, '#2563eb');
  }

  window.MathCourse.createLessonApp({
    id: 'ch3-4',
    modes: [
      {
        label: '動畫：面積六等分與 2：1 比例',
        interactiveHint: '💡 點擊「播放教學」看重心如何把面積切成 6 等分',
        steps: [
          {
            title: '認識中線與重心 G',
            speech: '把三角形的每個頂點，連到對邊的中點，這三條線叫做中線。三條中線一定會交於同一點 G，這個點就是三角形的重心，也就是用手指頂住三角形時可以完美平衡的支點！',
            caption: '<strong>重心 G</strong> ＝ 三條中線（頂點連到對邊中點）的交點，是物理上的<strong>平衡支點</strong>。',
            formula: '重心 G ＝ 三中線交點（恆在內部）',
            render: function (svg, t) {
              var A = { x: 400, y: 80 }, B = { x: 180, y: 400 }, C = { x: 640, y: 400 };
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              var mBC = Geo.mid(B, C), mAC = Geo.mid(A, C), mAB = Geo.mid(A, B);
              SVG.line(svg, A, Geo.lerp(A, mBC, t), { stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.line(svg, B, Geo.lerp(B, mAC, t), { stroke: '#059669', 'stroke-width': 2.5 });
              SVG.line(svg, C, Geo.lerp(C, mAB, t), { stroke: '#7c3aed', 'stroke-width': 2.5 });
              if (t > 0.7) {
                SVG.point(svg, Geo.centroid(A, B, C), '重心 G', { x: 28, y: -12 }, '#ea580c');
              }
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
            }
          },
          {
            title: '神奇的性質一：三中線將面積六等分',
            speech: '利用「等底同高面積相等」的原則，三條中線會把整個三角形切成 6 塊形狀不同、但面積完全一模一樣的小三角形，每一塊都是全部的六分之一！',
            caption: '三條中線將 △ABC 分成 <strong>6 塊面積完全相等</strong>的小三角形（各佔 <strong>⅙</strong>）。',
            formula: '三中線將面積 6 等分（每小塊 ＝ ⅙ △ABC）',
            render: function (svg, t) {
              var A = { x: 400, y: 80 }, B = { x: 180, y: 400 }, C = { x: 640, y: 400 };
              drawMedians(svg, A, B, C, { sixAreas: true, ratio21: false });
              SVG.badge(svg, 400, 40, '等底同高 ⇒ 6 塊小三角形面積全部相等！', '#ecfdf5', '#047857');
            }
          },
          {
            title: '神奇的性質二：頂點到重心 ＝ 2 : 1',
            speech: '看左邊的 △ABG 佔了兩塊，底下的 △BDG 只佔一塊，它們的高相同，面積比是 2 比 1，所以底邊 AG 比 GD 也是 2 比 1！也就是頂點到重心的距離，永遠是重心到對邊中點的兩倍！',
            caption: '因為 △ABG（2 塊）與 △BDG（1 塊）同高，故 <strong>AG : GD ＝ 2 : 1</strong>！',
            formula: '頂點到重心 : 重心到對邊中點 ＝ 2 : 1',
            render: function (svg, t) {
              var A = { x: 400, y: 80 }, B = { x: 180, y: 400 }, C = { x: 640, y: 400 };
              drawMedians(svg, A, B, C, { sixAreas: false, ratio21: true });
            }
          }
        ]
      },
      {
        label: '互動實驗：拖曳頂點看 2：1',
        interactiveHint: '🖐️ 拖曳橘色頂點 A，驗證 AG : GD 永遠等於 2 : 1',
        onInit: function (data) {
          data.A = { x: 360, y: 90 };
        },
        steps: [
          {
            title: '自由拖曳頂點 A',
            speech: '隨意拖曳頂點 A，觀察橘色線段 AG 和藍色線段 GD 的長度比，是不是永遠保持在 2 比 1 呢？',
            caption: '拖曳頂點 <strong>A</strong>，即時觀察中線與 <strong>2 : 1</strong> 比例不變性。',
            formula: 'AG ＝ ⅔ AD，GD ＝ ⅓ AD',
            render: function (svg, t, data, helpers) {
              var B = { x: 180, y: 400 }, C = { x: 640, y: 400 };
              drawMedians(svg, data.A, B, C, { sixAreas: true, ratio21: true });
              var h = SVG.handle(svg, data.A, '拖曳 A', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                data.A.x = Geo.clamp(pt.x, 100, 700);
                data.A.y = Geo.clamp(pt.y, 55, 310);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，△ABC 中，兩中線 BD、CE 交於重心 G，連接 DE。若 △GDE 的面積為 2，則 △ABC 的面積為何？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 26 }, B = { x: 75, y: 188 }, C = { x: 285, y: 188 };
          var D = { x: 232, y: 107 }, E = { x: 128, y: 107 }, G = { x: 180, y: 134 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, B, D, { stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.line(svg, C, E, { stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.polygon(svg, [G, D, E], { fill: 'rgba(234,88,12,0.22)', stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 14, y: 0 }, '#2563eb');
          SVG.point(svg, E, 'E', { x: -14, y: 0 }, '#2563eb');
          SVG.point(svg, G, 'G', { x: 0, y: 14 }, '#ea580c');
        },
        options: ['12', '18', '24', '36'],
        answer: 2,
        explain: 'D、E 為中點，故 DE ∥ BC 且 DE ＝ ½ BC，因此 △GDE ∼ △GBC（邊長比 1:2），面積比 ＝ 1:4，所以 △GBC 面積 ＝ 2 × 4 ＝ 8。又重心性質 △GBC ＝ ⅓ △ABC，故 △ABC ＝ 8 × 3 ＝ 24！'
      },
      {
        q: '【會考精選】如圖，平行四邊形 ABCD 的面積為 48，E 為 BC 中點，對角線 BD 交 AE 於 P，則 △ABP 的面積為何？',
        draw: function (svg, SVG) {
          var A = { x: 110, y: 40 }, D = { x: 285, y: 40 }, B = { x: 65, y: 175 }, C = { x: 240, y: 175 };
          var E = { x: 152, y: 175 }, P = { x: 125, y: 130 };
          SVG.polygon(svg, [A, D, C, B], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, B, D, { stroke: '#64748b', 'stroke-width': 1.8 });
          SVG.line(svg, A, E, { stroke: '#059669', 'stroke-width': 2 });
          SVG.polygon(svg, [A, B, P], { fill: 'rgba(234,88,12,0.18)', stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: -10, y: -10 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 10, y: -10 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: 0, y: 14 }, '#059669');
          SVG.point(svg, P, 'P', { x: -12, y: -6 }, '#ea580c');
        },
        options: ['6', '8', '12', '16'],
        answer: 1,
        explain: '連對角線 AC 交 BD 於 O（O 為 AC 中點），則在 △ABC 中，AE 與 BO 皆為中線，交點 P 就是 △ABC 的重心！△ABC ＝ 48÷2 ＝ 24，故 △ABP ＝ ⅓ △ABC ＝ 8！'
      },
      {
        q: '【會考精選】△ABC 中，兩中線 AD、BE 互相垂直於重心 G。若 AD＝9、BE＝12，則 △ABC 的面積為何？',
        draw: function (svg, SVG) {
          var A = { x: 150, y: 28 }, B = { x: 75, y: 175 }, C = { x: 285, y: 175 };
          var D = { x: 180, y: 175 }, E = { x: 218, y: 102 }, G = { x: 170, y: 126 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, D, { stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, B, E, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.rightAngle(svg, G, A, B, 9, '#059669');
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, G, 'G', { x: 14, y: 10 }, '#059669');
        },
        options: ['36', '54', '72', '108'],
        answer: 2,
        explain: '由重心 2:1 性質得 AG ＝ ⅔×9 ＝ 6，BG ＝ ⅔×12 ＝ 8。因為 AD ⊥ BE，△ABG 為直角三角形，面積 ＝ ½×6×8 ＝ 24。故 △ABC ＝ 24 × 3 ＝ 72！'
      },
      {
        q: '【會考精選】直角 △ABC 中，∠B＝90°，AB＝9，BC＝12。若 O 為外心、G 為重心，則 OG 的距離為何？',
        draw: function (svg, SVG) {
          var B = { x: 95, y: 175 }, A = { x: 95, y: 45 }, C = { x: 265, y: 175 };
          var O = { x: 180, y: 110 }, G = { x: 152, y: 132 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, B, O, { stroke: '#059669', 'stroke-width': 2 });
          SVG.rightAngle(svg, B, A, C, 10, '#1e293b');
          SVG.point(svg, A, 'A', { x: -12, y: 0 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, O, 'O', { x: 12, y: -10 }, '#2563eb');
          SVG.point(svg, G, 'G', { x: 10, y: 12 }, '#ea580c');
        },
        options: ['2.5', '3', '5', '7.5'],
        answer: 0,
        explain: '斜邊 AC ＝ √(9²＋12²) ＝ 15，外心 O 在斜邊中點，故中線 BO ＝ 15÷2 ＝ 7.5。重心 G 在中線 BO 上，且 BG : GO ＝ 2 : 1，所以 OG ＝ ⅓ BO ＝ 7.5 ÷ 3 ＝ 2.5！'
      },
      {
        q: '【會考精選】等腰 △ABC 中，AB＝AC＝10，BC＝12，O 為外心、G 為重心，則兩心距離 OG ＝ ？',
        options: ['5/6', '11/12', '1', '4/3'],
        answer: 1,
        explain: '作底邊高 AD，BD＝6 → AD＝8。重心 G 在 AD 上且 AG ＝ ⅔×8 ＝ 16/3。外心 O 亦在 AD 上，設 OA＝R，R²＝6²＋(8−R)² → R＝25/4。故 OG ＝ OA − AG ＝ 25/4 − 16/3 ＝ 11/12。'
      }
    ]
  });
})();
