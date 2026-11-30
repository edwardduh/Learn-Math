(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  var O = { x: 320, y: 250 };
  var R = 135;

  function drawCircleAndLine(svg, distD) {
    SVG.circle(svg, O, R, { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#2563eb', 'stroke-width': 3 });
    SVG.point(svg, O, 'O', { x: -18, y: 0 }, '#2563eb');

    var lineX = O.x + distD;
    SVG.line(svg, { x: lineX, y: 40 }, { x: lineX, y: 460 }, { stroke: '#ea580c', 'stroke-width': 3 });
    SVG.text(svg, lineX + 18, 60, 'L', { fill: '#ea580c', 'font-size': 18 });

    // 距離 d 標示
    var foot = { x: lineX, y: O.y };
    SVG.line(svg, O, foot, { stroke: '#059669', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' });
    SVG.rightAngle(svg, foot, O, { x: lineX, y: O.y - 40 }, 12, '#059669');
    SVG.text(svg, (O.x + lineX) / 2, O.y - 16, 'd', { fill: '#059669', 'font-size': 16 });

    var statusText, bg, fg;
    if (Math.abs(distD - R) <= 4) {
      SVG.point(svg, { x: O.x + R, y: O.y }, '切點 P', { x: 34, y: -16 }, '#059669');
      statusText = 'd ＝ r ：相切（1 個交點，L 為切線，OP ⊥ L）';
      bg = '#ecfdf5'; fg = '#047857';
    } else if (distD < R) {
      var dy = Math.sqrt(R * R - distD * distD);
      var p1 = { x: lineX, y: O.y - dy };
      var p2 = { x: lineX, y: O.y + dy };
      SVG.point(svg, p1, 'A', { x: 18, y: -8 }, '#ea580c');
      SVG.point(svg, p2, 'B', { x: 18, y: 8 }, '#ea580c');
      SVG.line(svg, O, p1, { stroke: '#7c3aed', 'stroke-width': 2 });
      statusText = 'd ＜ r ：相交於兩點（L 為割線，AB 為弦）';
      bg = '#fff7ed'; fg = '#c2410c';
    } else {
      statusText = 'd ＞ r ：不相交（0 個交點）';
      bg = '#eff6ff'; fg = '#1d4ed8';
    }
    SVG.badge(svg, 460, 44, statusText, bg, fg);
  }

  function drawTwoTangents(svg, P) {
    SVG.circle(svg, O, R, { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#2563eb', 'stroke-width': 3 });
    SVG.point(svg, O, 'O', { x: -16, y: 0 }, '#2563eb');

    var d = Geo.dist(O, P);
    if (d <= R + 12) return;
    var baseAng = Math.atan2(P.y - O.y, P.x - O.x);
    var alpha = Math.acos(R / d);
    var T1 = { x: O.x + R * Math.cos(baseAng - alpha), y: O.y + R * Math.sin(baseAng - alpha) };
    var T2 = { x: O.x + R * Math.cos(baseAng + alpha), y: O.y + R * Math.sin(baseAng + alpha) };

    SVG.line(svg, O, T1, { stroke: '#059669', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' });
    SVG.line(svg, O, T2, { stroke: '#059669', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' });
    SVG.line(svg, O, P, { stroke: '#94a3b8', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' });

    SVG.line(svg, P, T1, { stroke: '#ea580c', 'stroke-width': 3.5 });
    SVG.line(svg, P, T2, { stroke: '#ea580c', 'stroke-width': 3.5 });

    SVG.rightAngle(svg, T1, O, P, 12, '#059669');
    SVG.rightAngle(svg, T2, O, P, 12, '#059669');

    SVG.point(svg, T1, 'A', { x: -8, y: -18 }, '#059669');
    SVG.point(svg, T2, 'B', { x: -8, y: 20 }, '#059669');

    var len = Geo.round(Geo.dist(P, T1) / 30, 2);
    SVG.badge(svg, 560, 52, '切線長 PA = PB = ' + len + ' (△OAP ≅ △OBP)', '#ecfdf5', '#047857');
  }

  window.MathCourse.createLessonApp({
    id: 'ch2-1',
    modes: [
      {
        label: '動畫 1：直線與圓的位置關係',
        interactiveHint: '💡 點擊「播放教學」觀察距離 d 縮小的變化',
        steps: [
          {
            title: '不相交：圓心到直線距離 d ＞ r',
            speech: '當圓心 O 到直線 L 的垂直距離 d 大於半徑 r 時，直線在圓的外面，兩者完全沒有交點。',
            caption: '比較圓心到直線的距離 <strong>d</strong> 與半徑 <strong>r</strong>：當 <strong>d ＞ r</strong> 時，不相交（0 個交點）。',
            formula: 'd ＞ r ⇔ 不相交（0 個交點）',
            render: function (svg, t) {
              drawCircleAndLine(svg, 220 - 20 * t);
            }
          },
          {
            title: '相切：d ＝ r 的臨界瞬間',
            speech: '當距離 d 剛好等於半徑 r 的那一瞬間，直線和圓只碰到一個點，這條線叫做切線，圓心到切點的半徑一定垂直切線！',
            caption: '當 <strong>d ＝ r</strong> 時，直線與圓恰交於一點（切點 P），且 <strong>OP ⊥ 切線</strong>。',
            formula: 'd ＝ r ⇔ 相切（1 個交點），半徑 ⊥ 切線',
            render: function (svg, t) {
              drawCircleAndLine(svg, 195 - (195 - R) * t);
            }
          },
          {
            title: '相交於兩點：d ＜ r 與弦心距',
            speech: '當距離 d 小於半徑 r，直線穿過圓，交於 A、B 兩點，線段 AB 叫做弦，圓心到弦的距離 d 就是弦心距，它會把弦垂直平分喔！',
            caption: '當 <strong>d ＜ r</strong> 時，直線為割線（2 個交點），弦心距 <strong>d</strong> 垂直平分弦 AB。',
            formula: 'd ＜ r ⇔ 相交於兩點（弦心距垂直平分弦）',
            render: function (svg, t) {
              drawCircleAndLine(svg, R - 60 * t);
            }
          },
          {
            title: '圓外一點的兩條切線等長',
            speech: '從圓外一點 P 向圓畫兩條切線，因為兩邊都是直角三角形，斜邊共用、半徑又相等，根據 RHS 全等，兩段切線長 PA 等於 PB！',
            caption: '從圓外一點 P 作兩切線，由 <strong>RHS 全等</strong> 可知 <strong>PA ＝ PB</strong>（切線長相等）。',
            formula: '切線長性質：PA ＝ PB，且 ∠APO ＝ ∠BPO',
            render: function (svg, t) {
              var P = { x: 650 - 40 * t, y: 250 };
              drawTwoTangents(svg, P);
              SVG.point(svg, P, 'P', { x: 18, y: 0 }, '#ea580c');
            }
          }
        ]
      },
      {
        label: '互動實驗：拖曳圓外一點 P',
        interactiveHint: '🖐️ 拖曳橘色點 P，觀察兩條切線永遠等長且垂直半徑',
        onInit: function (data) {
          data.P = { x: 620, y: 180 };
        },
        steps: [
          {
            title: '自由拖曳圓外一點 P',
            speech: '試著拖曳圓外的橘色點 P，無論你移到哪個方向，兩條切線 PA 和 PB 的長度永遠完全相等！',
            caption: '拖曳 <strong>P</strong> 點（保持在圓外），即時驗證 <strong>PA ＝ PB</strong> 與 <strong>OA ⊥ PA</strong>。',
            formula: 'PA ＝ PB ＝ √(OP² − r²)',
            render: function (svg, t, data, helpers) {
              drawTwoTangents(svg, data.P);
              var h = SVG.handle(svg, data.P, '拖曳 P', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                var dx = pt.x - O.x, dy = pt.y - O.y;
                var dist = Math.hypot(dx, dy) || 1;
                if (dist < R + 25) {
                  pt.x = O.x + (dx / dist) * (R + 25);
                  pt.y = O.y + (dy / dist) * (R + 25);
                }
                data.P.x = Geo.clamp(pt.x, 40, 760);
                data.P.y = Geo.clamp(pt.y, 40, 460);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '已知圓 O 的半徑 r ＝ 6，若圓心 O 到直線 L 的距離 d ＝ 4，則直線 L 與圓 O 有幾個交點？',
        options: ['0 個', '1 個', '2 個', '無限多個'],
        answer: 2,
        explain: '比較距離 d 與半徑 r：因為 d ＝ 4 ＜ r ＝ 6，直線會穿過圓內部，所以與圓相交於 2 個點！'
      },
      {
        q: '圓 O 的半徑為 5，P 為圓外一點，PA 切圓 O 於 A 點，若 OP ＝ 13，則切線長 PA ＝ ？',
        options: ['8', '10', '12', '18'],
        answer: 2,
        explain: '因為半徑 OA 垂直切線 PA，所以 △OAP 是直角三角形。由畢氏定理：PA ＝ √(OP² − OA²) ＝ √(13² − 5²) ＝ √144 ＝ 12。'
      },
      {
        q: '從圓外一點 P 向圓 O 作兩條切線 PA、PB（A、B 為切點），若 PA ＝ 9，∠APB ＝ 60°，則 PB ＝ ？',
        options: ['4.5', '9', '9√3', '18'],
        answer: 1,
        explain: '由圓外一點所作的兩條切線長必相等（△OAP ≅ △OBP），所以 PB ＝ PA ＝ 9，跟夾角幾度無關喔！'
      },
      {
        q: '圓 O 的半徑為 10，有一條弦 AB 長為 16，請問圓心 O 到弦 AB 的距離（弦心距）為多少？',
        options: ['4', '6', '8', '12'],
        answer: 1,
        explain: '弦心距會垂直平分弦 AB，所以半弦長 ＝ 16 ÷ 2 ＝ 8。再由畢氏定理：弦心距 ＝ √(半徑² − 半弦²) ＝ √(10² − 8²) ＝ √36 ＝ 6。'
      }
    ]
  });
})();
