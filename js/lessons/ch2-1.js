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
        q: '【會考精選】如圖，PA、PB 分別切圓 O 於 A、B 兩點。若 ∠APB ＝ 60°，且 OP ＝ 12，則切線長 PA ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 115, y: 110 }, r = 56, P = { x: 265, y: 110 };
          var A = { x: 143, y: 61.5 }, B = { x: 143, y: 158.5 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.06)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, O, A, { stroke: '#059669', 'stroke-width': 1.8 });
          SVG.line(svg, O, P, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.line(svg, P, A, { stroke: '#ea580c', 'stroke-width': 2.2 });
          SVG.line(svg, P, B, { stroke: '#ea580c', 'stroke-width': 2.2 });
          SVG.rightAngle(svg, A, O, P, 9, '#059669');
          SVG.point(svg, O, 'O', { x: -14, y: 0 }, '#2563eb');
          SVG.point(svg, P, 'P', { x: 14, y: 0 }, '#ea580c');
          SVG.point(svg, A, 'A', { x: -4, y: -14 }, '#059669');
          SVG.point(svg, B, 'B', { x: -4, y: 16 }, '#059669');
        },
        options: ['6', '6√2', '6√3', '12√3'],
        answer: 2,
        explain: 'OP 平分 ∠APB，故 ∠APO ＝ 30°。又半徑 OA ⊥ PA，△OAP 為 30°-60°-90° 直角三角形，斜邊 OP＝12，所以 OA＝6，PA ＝ 6√3。'
      },
      {
        q: '【會考精選】如圖，圓 O 內切於四邊形 ABCD（四邊皆與圓相切）。若 AB＝9，BC＝11，CD＝14，則 AD ＝ ？',
        draw: function (svg, SVG) {
          var O = { x: 175, y: 110 }, r = 56;
          var A = { x: 115, y: 48 }, B = { x: 85, y: 166 }, C = { x: 255, y: 174 }, D = { x: 245, y: 54 };
          SVG.polygon(svg, [A, B, C, D], { fill: 'rgba(37,99,235,0.04)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.circle(svg, O, r, { fill: 'rgba(234,88,12,0.08)', stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: -12, y: -8 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 12, y: -8 }, '#1e293b');
        },
        options: ['10', '11', '12', '13'],
        answer: 2,
        explain: '利用「圓外一點兩切線等長」可推得圓外切四邊形的對邊和相等：AB ＋ CD ＝ AD ＋ BC。代入 9 ＋ 14 ＝ AD ＋ 11，解得 AD ＝ 12。'
      },
      {
        q: '【會考精選】如圖，PA、PB 切圓 O 於 A、B，且 PA＝10。若另有一直線 CD 切圓 O 於 E，分別交 PA、PB 於 C、D，則 △PCD 的周長為何？',
        draw: function (svg, SVG) {
          var O = { x: 110, y: 110 }, r = 55, P = { x: 270, y: 110 };
          var A = { x: 128, y: 58 }, B = { x: 128, y: 162 };
          var C = { x: 185, y: 78 }, D = { x: 185, y: 142 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.06)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, P, A, { stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, P, B, { stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, C, D, { stroke: '#059669', 'stroke-width': 2.5 });
          SVG.point(svg, P, 'P', { x: 14, y: 0 }, '#ea580c');
          SVG.point(svg, A, 'A', { x: -8, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -8, y: 14 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 4, y: -12 }, '#059669');
          SVG.point(svg, D, 'D', { x: 4, y: 14 }, '#059669');
          SVG.point(svg, { x: 165, y: 110 }, 'E', { x: -12, y: 0 }, '#059669');
        },
        options: ['10', '15', '20', '25'],
        answer: 2,
        explain: '由切線長相等：CA ＝ CE、DB ＝ DE。因此 △PCD 周長 ＝ PC＋CE＋ED＋PD ＝ (PC＋CA)＋(PD＋DB) ＝ PA＋PB ＝ 10＋10 ＝ 20！'
      },
      {
        q: '【會考精選】如圖，圓 O 的半徑為 13，兩平行弦 AB＝24、CD＝10 位在圓心 O 的同側，則此兩平行弦之間的距離為何？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 140 }, r = 82;
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, { x: 105, y: 108 }, { x: 255, y: 108 }, { stroke: '#ea580c', 'stroke-width': 2.5 });
          SVG.line(svg, { x: 148, y: 65 }, { x: 212, y: 65 }, { stroke: '#059669', 'stroke-width': 2.5 });
          SVG.line(svg, O, { x: 180, y: 65 }, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.point(svg, O, 'O', { x: 0, y: 14 }, '#2563eb');
          SVG.text(svg, 94, 108, 'A', { fill: '#ea580c', 'font-size': 13 });
          SVG.text(svg, 266, 108, 'B', { fill: '#ea580c', 'font-size': 13 });
          SVG.text(svg, 137, 65, 'C', { fill: '#059669', 'font-size': 13 });
          SVG.text(svg, 223, 65, 'D', { fill: '#059669', 'font-size': 13 });
        },
        options: ['5', '7', '12', '17'],
        answer: 1,
        explain: 'AB 的弦心距 ＝ √(13²−12²) ＝ 5；CD 的弦心距 ＝ √(13²−5²) ＝ 12。因為兩弦在圓心「同側」，兩弦距離 ＝ 12 − 5 ＝ 7！（若在異側才是 12＋5＝17）'
      },
      {
        q: '【會考精選】已知圓 O 的半徑為 10，P 為圓內一點且 OP ＝ 6，請問通過 P 點的所有弦中，「最短的弦」長度為多少？',
        draw: function (svg, SVG) {
          var O = { x: 180, y: 110 }, r = 75, P = { x: 180, y: 145 };
          SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, { x: 114, y: 145 }, { x: 246, y: 145 }, { stroke: '#ea580c', 'stroke-width': 2.5 });
          SVG.line(svg, O, P, { stroke: '#059669', 'stroke-width': 2 });
          SVG.rightAngle(svg, P, O, { x: 246, y: 145 }, 9, '#059669');
          SVG.point(svg, O, 'O', { x: 0, y: -14 }, '#2563eb');
          SVG.point(svg, P, 'P', { x: 14, y: 12 }, '#ea580c');
        },
        options: ['8', '12', '16', '20'],
        answer: 2,
        explain: '離圓心越遠的弦越短，故過 P 點且垂直 OP 的弦最短！此時弦心距就是 OP ＝ 6，半弦長 ＝ √(10²−6²) ＝ 8，最短弦長 ＝ 8 × 2 ＝ 16。'
      }
    ]
  });
})();
