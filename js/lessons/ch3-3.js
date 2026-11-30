(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawIncenterScene(svg, A, B, C, opts) {
    var I = Geo.incenter(A, B, C);
    if (!I) return;
    if (opts.splitArea) {
      SVG.polygon(svg, [I, B, C], { fill: 'rgba(37, 99, 235, 0.16)', stroke: '#2563eb', 'stroke-width': 2 });
      SVG.polygon(svg, [I, A, B], { fill: 'rgba(234, 88, 12, 0.16)', stroke: '#ea580c', 'stroke-width': 2 });
      SVG.polygon(svg, [I, A, C], { fill: 'rgba(5, 150, 105, 0.16)', stroke: '#059669', 'stroke-width': 2 });
    } else {
      SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
    }

    if (opts.bisectors) {
      SVG.line(svg, A, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      SVG.line(svg, B, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      SVG.line(svg, C, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
    }

    if (opts.radii) {
      var f1 = Geo.perpFoot(I, B, C), f2 = Geo.perpFoot(I, A, C), f3 = Geo.perpFoot(I, A, B);
      SVG.line(svg, I, f1, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.line(svg, I, f2, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.line(svg, I, f3, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.rightAngle(svg, f1, I, B, 10, '#059669');
      SVG.rightAngle(svg, f2, I, A, 10, '#059669');
      SVG.rightAngle(svg, f3, I, A, 10, '#059669');
    }

    if (opts.circleScale > 0) {
      SVG.circle(svg, I, I.r * opts.circleScale, { stroke: '#ea580c', 'stroke-width': 2.5, fill: 'rgba(234,88,12,0.08)' });
    }

    SVG.point(svg, I, '內心 I', { x: 0, y: -18 }, '#ea580c');
    SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
    SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
    SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
  }

  window.MathCourse.createLessonApp({
    id: 'ch3-3',
    modes: [
      {
        label: '動畫：內切圓與面積公式 rs',
        interactiveHint: '💡 點擊「播放教學」看內心如何推導出面積 ＝ rs',
        steps: [
          {
            title: '三條內角平分線的交點',
            speech: '把三角形的三個內角各自平分，三條角平分線一定會交於三角形內部同一點，這就是內心 I！因為在角平分線上，所以 I 到三條邊的垂直距離都一樣長。',
            caption: '內心 I ＝ <strong>三個內角平分線</strong>的交點，必在三角形內部，且<strong>到三邊等距離</strong>。',
            formula: '內心 I ＝ 三角平分線交點（到三邊等距 ＝ r）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { bisectors: true, radii: t > 0.5, circleScale: 0 });
            }
          },
          {
            title: '畫出最大的「內切圓」',
            speech: '以內心 I 為圓心，到三邊的垂直距離 r 為半徑畫圓，剛好會同時跟三條邊相切，這就叫做三角形的內切圓！',
            caption: '以 I 為圓心、到三邊距離 <strong>r</strong> 為半徑，可畫出與三邊皆相切的<strong>內切圓</strong>。',
            formula: '內切圓半徑 ＝ r（垂直於三邊）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { bisectors: false, radii: true, circleScale: t });
            }
          },
          {
            title: '切開算面積：為什麼 △ABC 面積 ＝ r × s？',
            speech: '連接 IA、IB、IC，把大三角形切成三塊小三角形，它們的高剛好都是內切圓半徑 r！把三塊加起來，就能推導出超好用的面積公式：半周長 s 乘以內切圓半徑 r！',
            caption: '切成三塊高皆為 <strong>r</strong> 的小三角形：面積 ＝ ½ar + ½br + ½cr ＝ <strong>½(a+b+c)r ＝ rs</strong>。',
            formula: '△ABC 面積 ＝ r × s （其中 s ＝ ½ 周長）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { splitArea: true, radii: true, circleScale: 1 });
              SVG.badge(svg, 400, 40, '藍 + 橘 + 綠 ＝ ½(a + b + c) × r ＝ rs', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：拖曳頂點看內切圓',
        interactiveHint: '🖐️ 拖曳橘色頂點 A，觀察內心 I 永遠躲在三角形裡面',
        onInit: function (data) {
          data.A = { x: 380, y: 90 };
        },
        steps: [
          {
            title: '內心永遠在三角形內部',
            speech: '試著隨意拖曳頂點 A，不管三角形變成銳角、直角還是鈍角，內心 I 和內切圓永遠都在三角形裡面喔！',
            caption: '拖曳頂點 <strong>A</strong>，觀察內心 I 恆在內部，以及直角三角形時的內切圓半徑變化。',
            formula: '內心 I 恆在三角形內部',
            render: function (svg, t, data, helpers) {
              var B = { x: 180, y: 400 }, C = { x: 620, y: 400 };
              drawIncenterScene(svg, data.A, B, C, { radii: true, circleScale: 1 });
              var h = SVG.handle(svg, data.A, '拖曳 A', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                data.A.x = Geo.clamp(pt.x, 120, 680);
                data.A.y = Geo.clamp(pt.y, 60, 310);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '三角形的內心是哪三條線的交點？',
        options: ['三邊中垂線', '三個內角的角平分線', '三條中線', '三邊上的高'],
        answer: 1,
        explain: '內心是「三個內角平分線」的交點！因為角平分線上的點到兩邊等距，所以內心到三條邊等距離（＝內切圓半徑 r）。'
      },
      {
        q: '已知 △ABC 的周長為 24，內切圓半徑 r ＝ 3，請問 △ABC 的面積是多少？',
        options: ['18', '36', '72', '144'],
        answer: 1,
        explain: '使用內心面積公式：面積 ＝ ½ × 周長 × r ＝ ½ × 24 × 3 ＝ 36（或用 s＝24÷2＝12，面積＝rs＝12×3＝36）。'
      },
      {
        q: '關於三角形內心的位置，下列敘述何者正確？',
        options: ['鈍角三角形的內心在外部', '直角三角形的內心在斜邊中點', '任何三角形的內心都在內部', '內心到三個頂點等距離'],
        answer: 2,
        explain: '無論銳角、直角或鈍角三角形，內切圓都包在三角形裡面，所以內心永遠在三角形內部，且是「到三邊等距離」（到三頂點等距的是外心）。'
      },
      {
        q: '直角三角形兩股長為 6 和 8、斜邊為 10，請問它的內切圓半徑 r 為多少？',
        options: ['1', '2', '3', '5'],
        answer: 1,
        explain: '三角形面積 ＝ ½×6×8 ＝ 24，周長 ＝ 6+8+10 ＝ 24（半周長 s＝12）。代入面積 ＝ r×s 得 24 ＝ r×12，所以 r ＝ 2！（或用直角三角形公式 (6+8−10)÷2 ＝ 2）'
      }
    ]
  });
})();
