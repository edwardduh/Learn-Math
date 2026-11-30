(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawPerpBisector(svg, p1, p2, len, color) {
    var m = Geo.mid(p1, p2);
    var dx = p2.x - p1.x, dy = p2.y - p1.y;
    var d = Math.hypot(dx, dy) || 1;
    var nx = -dy / d, ny = dx / d;
    var a = { x: m.x - nx * len, y: m.y - ny * len };
    var b = { x: m.x + nx * len, y: m.y + ny * len };
    SVG.line(svg, a, b, { stroke: color || '#059669', 'stroke-width': 2, 'stroke-dasharray': '6 4' });
    SVG.rightAngle(svg, m, p1, a, 10, color || '#059669');
  }

  function classifyTriangle(A, B, C) {
    var a = Geo.angleDeg(B, A, C);
    var b = Geo.angleDeg(A, B, C);
    var c = Geo.angleDeg(A, C, B);
    var maxA = Math.max(a, b, c);
    if (Math.abs(maxA - 90) < 2.2) return '直角三角形（外心 O 剛好在斜邊中點！）';
    if (maxA > 90) return '鈍角三角形（外心 O 跑到三角形外面了！）';
    return '銳角三角形（外心 O 在三角形內部）';
  }

  window.MathCourse.createLessonApp({
    id: 'ch3-2',
    modes: [
      {
        label: '動畫：中垂線與外接圓',
        interactiveHint: '💡 點擊「播放教學」看外心 O 如何找到外接圓',
        steps: [
          {
            title: '作三邊的中垂線',
            speech: '外心是三角形三條邊的垂直平分線，也就是中垂線的交點。因為中垂線上的點到兩端點等距，三條中垂線一定會交於同一點 O！',
            caption: '分別作 AB、BC、AC 三邊的<strong>中垂線</strong>，三線必交於一點，稱為<strong>外心 O</strong>。',
            formula: '外心 O ＝ 三邊中垂線的交點',
            render: function (svg, t) {
              var A = { x: 400, y: 95 }, B = { x: 200, y: 380 }, C = { x: 600, y: 380 };
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              drawPerpBisector(svg, A, B, 140 * t, '#059669');
              drawPerpBisector(svg, B, C, 140 * t, '#059669');
              drawPerpBisector(svg, A, C, 140 * t, '#059669');
              var O = Geo.circumcenter(A, B, C);
              if (O && t > 0.7) SVG.point(svg, O, '外心 O', { x: 26, y: -12 }, '#ea580c');
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
            }
          },
          {
            title: '外心到三頂點等距離 ＝ 外接圓半徑',
            speech: '因為 O 在三邊中垂線上，所以 OA 等於 OB 等於 OC！以 O 為圓心、OA 為半徑畫圓，剛好能穿過 A、B、C 三個頂點，這就是外接圓。',
            caption: '<strong>OA ＝ OB ＝ OC ＝ R</strong>（外接圓半徑），圓 O 恰通過三個頂點。',
            formula: '外心性質：OA ＝ OB ＝ OC ＝ 外接圓半徑',
            render: function (svg, t) {
              var A = { x: 400, y: 95 }, B = { x: 200, y: 380 }, C = { x: 600, y: 380 };
              var O = Geo.circumcenter(A, B, C);
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              SVG.line(svg, O, A, { stroke: '#ea580c', 'stroke-width': 2.5 });
              SVG.line(svg, O, B, { stroke: '#ea580c', 'stroke-width': 2.5 });
              SVG.line(svg, O, C, { stroke: '#ea580c', 'stroke-width': 2.5 });
              SVG.circle(svg, O, O.r * t, { stroke: '#2563eb', 'stroke-width': 2.5, fill: 'rgba(37,99,235,0.04)' });
              SVG.point(svg, O, 'O', { x: 18, y: -10 }, '#ea580c');
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
            }
          },
          {
            title: '銳角在圓內、直角在斜邊中點、鈍角在圓外',
            speech: '當頂點 A 往下移動讓三角形變成鈍角三角形時，外心 O 會跑到三角形的外面！而當剛好是直角三角形時，外心會落在斜邊的中點上喔！',
            caption: '<strong>銳角</strong>三角形外心在內部；<strong>直角</strong>在斜邊中點；<strong>鈍角</strong>在外部。',
            formula: '直角三角形：外心在斜邊中點，R ＝ ½ 斜邊',
            durationMs: 1800,
            render: function (svg, t) {
              var A = { x: 400, y: 95 + 195 * t }, B = { x: 200, y: 380 }, C = { x: 600, y: 380 };
              var O = Geo.circumcenter(A, B, C);
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              if (O) {
                SVG.circle(svg, O, O.r, { stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
                SVG.point(svg, O, 'O', { x: 18, y: 0 }, '#ea580c');
              }
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
              SVG.badge(svg, 400, 42, classifyTriangle(A, B, C), '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '互動實驗：拖曳頂點追蹤外心',
        interactiveHint: '🖐️ 拖曳橘色頂點 A，觀察外心 O 跑進跑出的軌跡',
        onInit: function (data) {
          data.A = { x: 400, y: 110 };
        },
        steps: [
          {
            title: '動手拖曳頂點 A 改變角 A 大小',
            speech: '拖曳頂點 A 往下拉，看看外心 O 什麼時候剛好踩在 BC 邊中點，什麼時候跑到三角形外面！',
            caption: '拖曳頂點 <strong>A</strong>，即時觀察外心 O 與外接圓的變化。',
            formula: '外心到三頂點等距：OA ＝ OB ＝ OC',
            render: function (svg, t, data, helpers) {
              var B = { x: 220, y: 360 }, C = { x: 580, y: 360 };
              var O = Geo.circumcenter(data.A, B, C);
              SVG.polygon(svg, [data.A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              if (O && O.r < 900) {
                SVG.circle(svg, O, O.r, { stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
                SVG.line(svg, O, data.A, { stroke: '#059669', 'stroke-width': 1.8 });
                SVG.line(svg, O, B, { stroke: '#059669', 'stroke-width': 1.8 });
                SVG.line(svg, O, C, { stroke: '#059669', 'stroke-width': 1.8 });
                SVG.point(svg, O, '外心 O', { x: 26, y: 0 }, '#7c3aed');
              }
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
              SVG.badge(svg, 400, 42, classifyTriangle(data.A, B, C), '#eff6ff', '#1d4ed8');
              var h = SVG.handle(svg, data.A, '拖曳 A', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                data.A.x = Geo.clamp(pt.x, 90, 710);
                data.A.y = Geo.clamp(pt.y, 65, 330);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '三角形的外心是哪三條線的交點？',
        options: ['三條中線', '三條內角平分線', '三邊的中垂線', '三邊上的高'],
        answer: 2,
        explain: '外心是「三邊中垂線」的交點！因為中垂線上的點到兩端點等距，所以外心到三個頂點等距離。'
      },
      {
        q: '若一個鈍角三角形的三邊長分別為 5、7、10，請問它的外心會落在哪裡？',
        options: ['三角形內部', '最長邊的中點上', '三角形外部', '最短邊的中點上'],
        answer: 2,
        explain: '銳角三角形的外心在內部；直角三角形在斜邊中點；鈍角三角形的外心一定落在三角形的「外部」！'
      },
      {
        q: '直角三角形的三邊長為 6、8、10，請問此三角形的外接圓半徑 R 為多少？',
        options: ['2', '4', '5', '10'],
        answer: 2,
        explain: '直角三角形的外心剛好在斜邊中點，所以外接圓半徑 R ＝ 斜邊長的一半 ＝ 10 ÷ 2 ＝ 5！'
      },
      {
        q: '已知 O 為銳角 △ABC 的外心，若 OA ＝ 7，則 OB ＋ OC ＝ ？',
        options: ['7', '14', '21', '無法確定'],
        answer: 1,
        explain: '外心到三個頂點等距離（皆為外接圓半徑），所以 OA ＝ OB ＝ OC ＝ 7，因此 OB ＋ OC ＝ 7 ＋ 7 ＝ 14。'
      }
    ]
  });
})();
