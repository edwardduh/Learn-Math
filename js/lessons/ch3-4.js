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
        q: '在 △ABC 中，G 為重心，AD 為 BC 邊上的中線。若 AG ＝ 10，則 GD ＝ ？',
        options: ['5', '10', '15', '20'],
        answer: 0,
        explain: '重心將中線分成 2 : 1 的兩段！頂點到重心 AG : 重心到對邊中點 GD ＝ 2 : 1，所以 GD ＝ 10 ÷ 2 ＝ 5。'
      },
      {
        q: '已知 △ABC 的面積為 48，G 為重心，D、E、F 分別為三邊中點，請問 △GBD（六小塊之一）的面積為多少？',
        options: ['6', '8', '12', '16'],
        answer: 1,
        explain: '三條中線會把三角形面積 6 等分！所以每一小塊的面積 ＝ 48 ÷ 6 ＝ 8。'
      },
      {
        q: '承上題，若 △ABC 的面積為 48，G 為重心，則 △ABG 的面積為多少？',
        options: ['8', '12', '16', '24'],
        answer: 2,
        explain: '連接 GA、GB、GC 會把三角形面積 3 等分（△ABG 剛好佔 6 小塊中的 2 塊），所以面積 ＝ 48 ÷ 3 ＝ 16！'
      },
      {
        q: '若一個直角三角形的斜邊長為 18，G 為重心，則重心 G 到直角頂點的距離為何？',
        options: ['3', '6', '9', '12'],
        answer: 1,
        explain: '直角三角形斜邊上的中線長 ＝ 斜邊的一半 ＝ 18 ÷ 2 ＝ 9。重心到直角頂點佔這條中線的 ⅔，所以距離 ＝ 9 × ⅔ ＝ 6！'
      }
    ]
  });
})();
