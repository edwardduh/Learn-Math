(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  var O = { x: 380, y: 260 };
  var R = 165;

  function ptOnCircle(deg) {
    var rad = (deg * Math.PI) / 180;
    return { x: O.x + R * Math.cos(rad), y: O.y + R * Math.sin(rad) };
  }

  function drawInscribedDemo(svg, angA, angB, angP, showAux) {
    SVG.circle(svg, O, R, { fill: 'rgba(37, 99, 235, 0.05)', stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.point(svg, O, 'O', { x: 0, y: -18 }, '#2563eb');

    var A = ptOnCircle(angA);
    var B = ptOnCircle(angB);
    var P = ptOnCircle(angP);

    // 高亮所對的弧 AB (下半部)
    var largeArc = (angB - angA) > 180 ? 1 : 0;
    var arcD = 'M ' + A.x + ' ' + A.y + ' A ' + R + ' ' + R + ' 0 ' + largeArc + ' 1 ' + B.x + ' ' + B.y;
    SVG.path(svg, arcD, { stroke: '#d97706', 'stroke-width': 6 });

    // 圓心角 AOB
    SVG.line(svg, O, A, { stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.line(svg, O, B, { stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.angleArc(svg, O, A, B, 32, '#2563eb', 'rgba(37,99,235,0.22)');

    // 圓周角 APB
    SVG.line(svg, P, A, { stroke: '#ea580c', 'stroke-width': 3 });
    SVG.line(svg, P, B, { stroke: '#ea580c', 'stroke-width': 3 });
    SVG.angleArc(svg, P, A, B, 28, '#ea580c', 'rgba(234,88,12,0.22)');

    if (showAux) {
      SVG.line(svg, P, O, { stroke: '#059669', 'stroke-width': 2, 'stroke-dasharray': '5 5' });
    }

    SVG.point(svg, A, 'A', { x: 16, y: 12 }, '#1e293b');
    SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
    SVG.point(svg, P, 'P', { x: 0, y: -18 }, '#ea580c');

    var central = Math.round(Geo.angleDeg(A, O, B));
    var inscribed = Math.round(Geo.angleDeg(A, P, B));

    SVG.badge(svg, 650, 62, '圓心角 ∠AOB = ' + central + '°', '#eff6ff', '#1d4ed8');
    SVG.badge(svg, 650, 100, '圓周角 ∠APB = ' + inscribed + '° (剛好一半！)', '#fff7ed', '#c2410c');
  }

  window.MathCourse.createLessonApp({
    id: 'ch2-2',
    modes: [
      {
        label: '動畫：圓周角恆為圓心角的一半',
        interactiveHint: '💡 點擊「播放教學」看點 P 滑動時角度不變',
        steps: [
          {
            title: '認識圓心角與弧度',
            speech: '頂點在圓心 O 的角叫做圓心角，圓心角的度數，就等於它所對的弧的度數。',
            caption: '<strong>圓心角 ∠AOB</strong> 的度數等於所對 <strong>弧 AB</strong> 的度數。',
            formula: '∠AOB ＝ 弧 AB 的度數',
            render: function (svg, t) {
              SVG.circle(svg, O, R, { fill: 'rgba(37, 99, 235, 0.05)', stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.point(svg, O, 'O', { x: 0, y: -18 }, '#2563eb');
              var A = ptOnCircle(35), B = ptOnCircle(145);
              var curB = Geo.lerp(A, B, t);
              SVG.line(svg, O, A, { stroke: '#2563eb', 'stroke-width': 3 });
              SVG.line(svg, O, curB, { stroke: '#2563eb', 'stroke-width': 3 });
              if (t > 0.9) {
                var arcD = 'M ' + A.x + ' ' + A.y + ' A ' + R + ' ' + R + ' 0 0 1 ' + B.x + ' ' + B.y;
                SVG.path(svg, arcD, { stroke: '#d97706', 'stroke-width': 6 });
                SVG.angleArc(svg, O, A, B, 34, '#2563eb', 'rgba(37,99,235,0.22)');
              }
              SVG.point(svg, A, 'A', { x: 16, y: 12 }, '#1e293b');
              if (t > 0.9) SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.badge(svg, 650, 62, '∠AOB = 110° = 弧 AB', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '為什麼圓周角是圓心角的一半？',
            speech: '把頂點 P 拉到圓周上，連出輔助線 PO。因為 OA、OB、OP 都是半徑一樣長，會形成兩個等腰三角形，利用外角定理就能證明圓周角剛好是圓心角的一半！',
            caption: '連接 PO 形成等腰 △OAP 與 △OBP，由外角性質得 <strong>∠APB ＝ ½ ∠AOB</strong>。',
            formula: '圓周角 ＝ ½ 所對弧度 ＝ ½ 圓心角',
            render: function (svg, t) {
              drawInscribedDemo(svg, 35, 145, -75, t > 0.3);
            }
          },
          {
            title: '神奇的不變性：同弧所對圓周角皆相等',
            speech: '當點 P 沿著圓周左右滑動，只要它對著同一段橘色弧 AB，不管移到哪裡，圓周角 ∠APB 都維持 55 度完全不變！',
            caption: '同弧所對的圓周角，無論頂點 P 在圓周哪個位置，度數<strong>完全相等</strong>！',
            formula: '同弧所對圓周角相等',
            durationMs: 1800,
            render: function (svg, t) {
              var angP = -125 + 90 * t;
              drawInscribedDemo(svg, 35, 145, angP, false);
            }
          },
          {
            title: '半圓的圓周角必為 90°（直角）',
            speech: '特別注意！如果 AB 剛好是直徑，圓心角是 180 度，那麼直徑所對的圓周角一定是 180 的一半，也就是 90 度直角！',
            caption: '當 AB 為直徑（圓心角 180°）時，<strong>半圓的圓周角 ∠APB ＝ 90°</strong>。',
            formula: '直徑所對圓周角 ＝ 90°',
            render: function (svg, t) {
              var angP = -120 + 60 * t;
              drawInscribedDemo(svg, 0, 180, angP, false);
              var A = ptOnCircle(0), B = ptOnCircle(180), P = ptOnCircle(angP);
              SVG.rightAngle(svg, P, B, A, 14, '#059669');
            }
          }
        ]
      },
      {
        label: '互動實驗：圓周角與內接四邊形',
        interactiveHint: '🖐️ 拖曳圓周上的橘色點 P，或切換直徑模式',
        onInit: function (data) {
          data.angP = -75;
          data.diameterMode = false;
        },
        buildControls: function (panel, data, redraw) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ctrl-btn';
          btn.textContent = '切換：一般弧 / 半圓直徑';
          btn.addEventListener('click', function () {
            data.diameterMode = !data.diameterMode;
            redraw();
          });
          panel.appendChild(btn);
        },
        steps: [
          {
            title: '動手拖曳點 P 繞著圓周跑',
            speech: '用手指或滑鼠拖曳圓周上的橘色點 P，親眼看看圓周角是不是一直保持圓心角的一半！',
            caption: '拖曳圓周上的 <strong>P</strong> 點，觀察 ∠APB 與 ∠AOB 的 1 : 2 關係（上方可切換直徑模式）。',
            formula: '∠APB ＝ ½ ∠AOB',
            render: function (svg, t, data, helpers) {
              var angA = data.diameterMode ? 0 : 35;
              var angB = data.diameterMode ? 180 : 145;
              drawInscribedDemo(svg, angA, angB, data.angP, false);
              var P = ptOnCircle(data.angP);
              if (data.diameterMode) {
                SVG.rightAngle(svg, P, ptOnCircle(angB), ptOnCircle(angA), 14, '#059669');
              }
              var h = SVG.handle(svg, P, '拖曳 P', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                var deg = (Math.atan2(pt.y - O.y, pt.x - O.x) * 180) / Math.PI;
                // 限制 P 在上半圓弧，避免跨過 A, B
                if (deg > 0 && deg < 180) {
                  deg = deg < 90 ? -15 : -165;
                }
                data.angP = Geo.clamp(deg, -165, -15);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，A、B、C 三點在圓 O 上，若 ∠ABC ＝ 125°，則圓心角 ∠AOC（劣弧 AC 所對）為幾度？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 115 }, r = 74;
          var A = { x: 116, y: 78 }, B = { x: 180, y: 41 }, C = { x: 244, y: 78 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, O, A, { stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, O, C, { stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, B, A, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.line(svg, B, C, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, O, 'O', { x: 0, y: 16 }, '#2563eb');
          SVG.point(svg, A, 'A', { x: -14, y: 0 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: 0, y: -14 }, '#ea580c');
          SVG.point(svg, C, 'C', { x: 14, y: 0 }, '#1e293b');
        },
        options: ['55°', '110°', '125°', '250°'],
        answer: 1,
        explain: '∠ABC ＝ 125° 所對的是「優弧 AC」，度數為 125° × 2 ＝ 250°。因此「劣弧 AC」度數 ＝ 360° − 250° ＝ 110°，圓心角 ∠AOC ＝ 110°！'
      },
      {
        q: '【會考精選】如圖，AB 為圓 O 的直徑，C、D 為圓周上兩點且在 AB 同側。若 ∠ABD ＝ 35°，則 ∠BCD ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 130 }, r = 76;
          var A = { x: 104, y: 130 }, B = { x: 256, y: 130 }, C = { x: 142, y: 64 }, D = { x: 215, y: 62 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.polygon(svg, [A, B, D, C], { fill: 'rgba(234,88,12,0.08)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, B, D, { stroke: '#059669', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: -14, y: 0 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: 14, y: 0 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: -10, y: -12 }, '#ea580c');
          SVG.point(svg, D, 'D', { x: 10, y: -12 }, '#1e293b');
        },
        options: ['55°', '115°', '125°', '145°'],
        answer: 2,
        explain: '因 AB 為直徑，∠ADB ＝ 90°，故 ∠DAB ＝ 90° − 35° ＝ 55°。又 ABCD 為圓內接四邊形，對角互補，所以 ∠BCD ＝ 180° − 55° ＝ 125°！'
      },
      {
        q: '【會考精選】如圖，AB 為圓 O 直徑，弦 CD ∥ AB，若劣弧 CD ＝ 80°，則 ∠ACD ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 130 }, r = 76;
          var A = { x: 104, y: 130 }, B = { x: 256, y: 130 }, C = { x: 132, y: 71 }, D = { x: 228, y: 71 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, A, B, { stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, C, D, { stroke: '#059669', 'stroke-width': 2.2 });
          SVG.line(svg, A, C, { stroke: '#ea580c', 'stroke-width': 2.2 });
          SVG.point(svg, A, 'A', { x: -14, y: 0 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: 14, y: 0 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: -12, y: -10 }, '#ea580c');
          SVG.point(svg, D, 'D', { x: 12, y: -10 }, '#059669');
        },
        options: ['50°', '80°', '100°', '115°'],
        answer: 3,
        explain: '平行弦所夾的弧相等，故弧 AC ＝ 弧 BD ＝ (180° − 80°) ÷ 2 ＝ 50°。∠ACD 所對的是弧 ABD（經過 B 的弧），度數為 50°＋180° ＝ 230°，故 ∠ACD ＝ 230° ÷ 2 ＝ 115°！'
      },
      {
        q: '【會考精選】如圖，圓 O 的兩弦 AB、CD 延長線交於圓外一點 P。若弧 AC ＝ 100°，弧 BD ＝ 36°，則 ∠P ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 135, y: 110 }, r = 68, P = { x: 295, y: 110 };
          var A = { x: 96, y: 54 }, B = { x: 192, y: 74 }, C = { x: 96, y: 166 }, D = { x: 192, y: 146 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, A, P, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.line(svg, C, P, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, P, 'P', { x: 12, y: 0 }, '#ea580c');
          SVG.point(svg, A, 'A', { x: -10, y: -10 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: 4, y: -12 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: -10, y: 12 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 4, y: 14 }, '#1e293b');
        },
        options: ['32°', '36°', '64°', '68°'],
        answer: 0,
        explain: '連接 AD 可利用三角形外角性質推得「圓外角 ＝ ½ (大弧 − 小弧)」：∠P ＝ ½ (弧 AC − 弧 BD) ＝ ½ (100° − 36°) ＝ 32°。'
      },
      {
        q: '【會考精選】如圖，圓內兩弦 AB、CD 相交於 P 點。若弧 AC ＝ 70°，弧 BD ＝ 50°，則 ∠APC ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 110 }, r = 74;
          var A = { x: 122, y: 64 }, B = { x: 222, y: 170 }, C = { x: 122, y: 156 }, D = { x: 235, y: 60 };
          var P = { x: 168, y: 114 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, A, B, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.line(svg, C, D, { stroke: '#059669', 'stroke-width': 2 });
          SVG.point(svg, P, 'P', { x: 0, y: -14 }, '#1e293b');
          SVG.point(svg, A, 'A', { x: -12, y: -8 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 12, y: -8 }, '#1e293b');
        },
        options: ['10°', '20°', '60°', '120°'],
        answer: 2,
        explain: '連接 BC，∠APC 是 △BPC 的外角，等於 ∠B＋∠C ＝ ½ 弧 AC ＋ ½ 弧 BD ＝ ½ (70°＋50°) ＝ 60°（即圓內角公式）。'
      }
    ]
  });
})();
