(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  function drawNumberLine(svg, y, minVal, maxVal, stepVal) {
    var xLeft = 90, xRight = 710;
    SVG.line(svg, { x: xLeft - 20, y: y }, { x: xRight + 20, y: y }, { stroke: '#334155', 'stroke-width': 3 });
    SK.arrow(svg, { x: xRight, y: y }, { x: xRight + 32, y: y }, { color: '#334155', width: 3, headLen: 10 });
    SVG.text(svg, xRight + 46, y, 'x(m)', { fill: '#334155', 'font-size': 14, 'font-weight': 800 });

    function mapX(v) {
      return xLeft + ((v - minVal) / (maxVal - minVal)) * (xRight - xLeft);
    }
    for (var v = minVal; v <= maxVal; v += stepVal) {
      var px = mapX(v);
      SVG.line(svg, { x: px, y: y - 7 }, { x: px, y: y + 7 }, { stroke: '#475569', 'stroke-width': 2 });
      SVG.text(svg, px, y + 22, String(v), {
        fill: v === 0 ? '#dc2626' : '#475569',
        'font-size': 14,
        'font-weight': v === 0 ? 900 : 700
      });
    }
    return mapX;
  }

  function drawPendulum(svg, pivot, lenPx, angleRad, bobMassScale, label) {
    var bob = {
      x: pivot.x + lenPx * Math.sin(angleRad),
      y: pivot.y + lenPx * Math.cos(angleRad)
    };
    SVG.el('rect', { x: pivot.x - 45, y: pivot.y - 10, width: 90, height: 10, rx: 3, fill: '#334155' }, svg);
    SVG.line(svg, pivot, bob, { stroke: '#475569', 'stroke-width': 2.5 });
    var r = 14 + (bobMassScale || 1) * 5;
    SVG.circle(svg, bob, r, { fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 });
    if (label) {
      SVG.text(svg, bob.x, bob.y, label, { fill: '#ffffff', 'font-size': 12, 'font-weight': 800 });
    }
    return bob;
  }

  window.MathCourse.createLessonApp({
    id: 'sci-ch1-1',
    modes: [
      {
        label: '動畫 1：位置、路徑長與位移',
        interactiveHint: '💡 提示：點擊「播放教學」看質點折返運動',
        steps: [
          {
            title: '描述物體位置需要參考點',
            speech: '要說清楚物體在哪裡，必須先選定一個參考點當作原點，再說明方向與距離。例如起點在位置負二公尺處。',
            caption: '描述位置的三要素：<strong>參考點（原點 O）</strong>、<strong>方向（正／負）</strong>與<strong>距離</strong>。',
            formula: '位置座標 x（單位：公尺 m）',
            render: function (svg, t) {
              var mapX = drawNumberLine(svg, 280, -4, 8, 2);
              SVG.badge(svg, mapX(0), 236, '原點 O (參考點)', '#fef2f2', '#dc2626');
              var pStart = { x: mapX(-2), y: 280 };
              var curX = Geo.lerp({ x: mapX(0), y: 280 }, pStart, t).x;
              SK.drawCart(svg, curX, 276, '起點', { color: '#2563eb' });
              SVG.badge(svg, curX, 190, 'x₁ = −2 m', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '先向右走到 +6，再折返到 +2',
            speech: '小車從負二公尺出發，先向右移動到正六公尺，再向左折返停在正二公尺。注意綠色路徑與紅色起終點連線的差別！',
            caption: '從 <strong>x₁ ＝ −2 m</strong> 先到 <strong>+6 m</strong> 再折返至 <strong>x₂ ＝ +2 m</strong>。',
            formula: '起點 x₁ ＝ −2 m → 折返點 +6 m → 終點 x₂ ＝ +2 m',
            durationMs: 2000,
            render: function (svg, t) {
              var mapX = drawNumberLine(svg, 310, -4, 8, 2);
              var xStart = mapX(-2), xTurn = mapX(6), xEnd = mapX(2);
              var curX;
              if (t < 0.6) {
                curX = xStart + (xTurn - xStart) * (t / 0.6);
              } else {
                curX = xTurn + (xEnd - xTurn) * ((t - 0.6) / 0.4);
              }
              // 路徑軌跡弧線
              SVG.path(svg, 'M ' + xStart + ' 230 L ' + xTurn + ' 230', { stroke: '#059669', 'stroke-width': 4 });
              if (t > 0.6) {
                SVG.path(svg, 'M ' + xTurn + ' 205 L ' + curX + ' 205', { stroke: '#059669', 'stroke-width': 4 });
              }
              SVG.point(svg, { x: xStart, y: 310 }, '起點 (-2)', { x: 0, y: 38 }, '#2563eb');
              SVG.point(svg, { x: xTurn, y: 310 }, '折返 (+6)', { x: 0, y: 38 }, '#059669');
              SK.drawCart(svg, curX, 306, '小車', { color: '#2563eb' });
              SVG.badge(svg, 400, 90, '實際走過軌跡長度 ＝ 路徑長', '#ecfdf5', '#047857');
            }
          },
          {
            title: '比較「路徑長」與「位移」',
            speech: '路徑長是實際走過的總距離，八公尺加四公尺等於十二公尺，沒有方向。位移只看起點到終點，終點減起點等於正四公尺，有方向性！',
            caption: '<strong>路徑長</strong> ＝ 8 ＋ 4 ＝ <strong>12 m</strong>（純量）；<strong>位移 Δx</strong> ＝ x₂ − x₁ ＝ (+2) − (−2) ＝ <strong>+4 m</strong>（向量）。',
            formula: '位移 Δx ＝ 終點位置 − 起點位置 ＝ x₂ − x₁',
            render: function (svg, t) {
              var mapX = drawNumberLine(svg, 320, -4, 8, 2);
              var xStart = mapX(-2), xTurn = mapX(6), xEnd = mapX(2);
              // 路徑長
              SK.arrow(svg, { x: xStart, y: 230 }, { x: xTurn, y: 230 }, {
                color: '#059669', width: 4, label: '向右 8 m', labelOffset: { x: 0, y: -14 }
              });
              SK.arrow(svg, { x: xTurn, y: 200 }, { x: xEnd, y: 200 }, {
                color: '#059669', width: 4, label: '向左 4 m', labelOffset: { x: 0, y: -14 }
              });
              // 位移箭頭
              var dispEnd = xStart + (xEnd - xStart) * t;
              SK.arrow(svg, { x: xStart, y: 272 }, { x: dispEnd, y: 272 }, {
                color: '#ea580c', width: 5, label: t > 0.7 ? '位移 Δx = +4 m' : '', labelOffset: { x: 0, y: -16 }
              });
              SVG.point(svg, { x: xStart, y: 320 }, '起點 -2', { x: 0, y: 40 }, '#2563eb');
              SVG.point(svg, { x: xEnd, y: 320 }, '終點 +2', { x: 0, y: 40 }, '#ea580c');
              SVG.badge(svg, 230, 80, '路徑長 ＝ 8 + 4 ＝ 12 m（只加不減）', '#ecfdf5', '#047857');
              SVG.badge(svg, 570, 80, '位移 ＝ (+2) − (−2) ＝ +4 m（看起終點）', '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '動畫 2：單擺的等時性',
        interactiveHint: '💡 提示：觀察擺長不同與質量不同時的週期變化',
        steps: [
          {
            title: '認識單擺與週期',
            speech: '單擺來回擺動一次所花的時間叫做週期。伽利略發現，在擺角小於十度時，同一個單擺的擺動週期幾乎固定不變，稱為單擺的等時性。',
            caption: '單擺由 A → O → B → O → A 完成一次完整擺動，所需時間稱為<strong>週期 T</strong>；每秒擺動次數稱為<strong>頻率 f ＝ 1/T</strong>。',
            formula: 'T × f ＝ 1 （週期單位：秒 s，頻率單位：赫茲 Hz）',
            durationMs: 2200,
            render: function (svg, t) {
              var pivot = { x: 400, y: 70 };
              var angle = 0.35 * Math.cos(t * Math.PI * 2);
              SVG.path(svg, 'M 300 295 Q 400 325 500 295', { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
              SVG.line(svg, pivot, { x: 400, y: 325 }, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
              drawPendulum(svg, pivot, 240, angle, 1.2, 'm');
              SVG.text(svg, 305, 316, 'A', { fill: '#64748b', 'font-size': 15, 'font-weight': 800 });
              SVG.text(svg, 400, 342, 'O (最低點)', { fill: '#64748b', 'font-size': 14, 'font-weight': 700 });
              SVG.text(svg, 495, 316, 'B', { fill: '#64748b', 'font-size': 15, 'font-weight': 800 });
              SVG.badge(svg, 400, 415, '小角度擺動時，每次來回時間相同（等時性）', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '週期只與「擺長」有關，與質量無關',
            speech: '左邊短擺與右邊長擺同時釋放，會發現擺長越長，擺動越慢、週期越大。如果只改變擺錘的重量，週期則完全不會改變！',
            caption: '同地點且小擺角下：<strong>擺長 L 越長 → 週期 T 越大</strong>（T ∝ √L）；<strong>擺錘質量 m 改變 → 週期不變</strong>！',
            formula: '單擺週期：受「擺長 L」影響，不受「擺錘質量 m」與「小擺角」影響',
            durationMs: 2400,
            render: function (svg, t) {
              // 短擺（ω 快）vs 長擺（ω 慢）
              var aShort = 0.32 * Math.cos(t * Math.PI * 4);
              var aLong = 0.32 * Math.cos(t * Math.PI * 2.4);
              drawPendulum(svg, { x: 240, y: 80 }, 150, aShort, 1.0, '短擺');
              drawPendulum(svg, { x: 540, y: 80 }, 270, aLong, 2.2, '長擺');
              SVG.badge(svg, 240, 395, '擺長短 → 擺得快（週期小）', '#ecfdf5', '#047857');
              SVG.badge(svg, 540, 395, '擺長長 → 擺得慢（週期大）', '#fff7ed', '#c2410c');
              SVG.badge(svg, 400, 445, '重點：擺錘變重不會讓單擺變快！', '#fef2f2', '#dc2626');
            }
          }
        ]
      },
      {
        label: '互動實驗：自由設定起點、折返與終點',
        interactiveHint: '🖐️ 調整下方滑桿改變起點、折返點與終點位置',
        onInit: function (data) {
          data.x1 = -2;
          data.xTurn = 6;
          data.x2 = 2;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '起點 x₁：', min: -5, max: 5, step: 1, value: data.x1,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.x1 = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '折返點：', min: -5, max: 8, step: 1, value: data.xTurn,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.xTurn = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '終點 x₂：', min: -5, max: 8, step: 1, value: data.x2,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.x2 = v; redraw(); }
          });
        },
        steps: [
          {
            title: '動手調整三點位置，比較位移與路徑長',
            speech: '拖動滑桿改變起點、折返點與終點，觀察什麼時候路徑長會等於位移大小，什麼時候位移會變成零！',
            caption: '試著把<strong>終點調成與起點相同</strong>，你會發現路徑長不為零，但位移剛好是 <strong>0 m</strong>！',
            formula: '路徑長 ＝ |折返 − x₁| ＋ |x₂ − 折返| ； 位移 ＝ x₂ − x₁',
            render: function (svg, t, data) {
              var mapX = drawNumberLine(svg, 330, -6, 9, 3);
              var p1 = mapX(data.x1), pt = mapX(data.xTurn), p2 = mapX(data.x2);
              var pathLen = Math.abs(data.xTurn - data.x1) + Math.abs(data.x2 - data.xTurn);
              var disp = data.x2 - data.x1;

              SK.arrow(svg, { x: p1, y: 210 }, { x: pt, y: 210 }, {
                color: '#059669', width: 4, label: '第1段: ' + Math.abs(data.xTurn - data.x1) + 'm', labelOffset: { x: 0, y: -14 }
              });
              SK.arrow(svg, { x: pt, y: 245 }, { x: p2, y: 245 }, {
                color: '#0d9488', width: 4, label: '第2段: ' + Math.abs(data.x2 - data.xTurn) + 'm', labelOffset: { x: 0, y: -14 }
              });
              if (disp !== 0) {
                SK.arrow(svg, { x: p1, y: 290 }, { x: p2, y: 290 }, {
                  color: '#ea580c', width: 5, label: '位移 ' + (disp > 0 ? '+' : '') + disp + ' m', labelOffset: { x: 0, y: -14 }
                });
              } else {
                SVG.badge(svg, p1, 290, '起終點重合：位移 = 0 m', '#fff7ed', '#c2410c');
              }

              SVG.point(svg, { x: p1, y: 330 }, '起點(' + data.x1 + ')', { x: 0, y: 42 }, '#2563eb');
              SVG.point(svg, { x: pt, y: 330 }, '折返(' + data.xTurn + ')', { x: 0, y: 42 }, '#059669');
              SVG.point(svg, { x: p2, y: 330 }, '終點(' + data.x2 + ')', { x: 0, y: 58 }, '#ea580c');

              SVG.badge(svg, 230, 75, '總路徑長 ＝ ' + pathLen + ' m', '#ecfdf5', '#047857');
              SVG.badge(svg, 570, 75, '總位移 Δx ＝ ' + (disp > 0 ? '+' : '') + disp + ' m', '#fff7ed', '#c2410c');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '小華在直線跑道上，從位置 x ＝ −3 m 出發，先跑到 x ＝ +5 m，再折返走到 x ＝ +1 m 停下。請問小華的「路徑長」與「位移」各為多少？',
        draw: function (svg, SVG) {
          SVG.line(svg, { x: 35, y: 120 }, { x: 325, y: 120 }, { stroke: '#334155', 'stroke-width': 2.5 });
          var pts = [{ v: -3, x: 60 }, { v: 0, x: 135 }, { v: 1, x: 160 }, { v: 5, x: 260 }];
          pts.forEach(function (p) {
            SVG.line(svg, { x: p.x, y: 114 }, { x: p.x, y: 126 }, { stroke: '#334155', 'stroke-width': 2 });
            SVG.text(svg, p.x, 145, String(p.v), { fill: '#334155', 'font-size': 13 });
          });
          SK.arrow(svg, { x: 60, y: 70 }, { x: 260, y: 70 }, { color: '#059669', width: 3, label: '先向右' });
          SK.arrow(svg, { x: 260, y: 92 }, { x: 160, y: 92 }, { color: '#ea580c', width: 3, label: '再向左' });
        },
        options: ['路徑長 4 m，位移 +4 m', '路徑長 12 m，位移 +4 m', '路徑長 12 m，位移 −4 m', '路徑長 8 m，位移 +1 m'],
        answer: 1,
        explain: '第一段向右走了 |5 − (−3)| ＝ 8 m，第二段向左走了 |1 − 5| ＝ 4 m，故路徑長 ＝ 8 ＋ 4 ＝ 12 m；位移 ＝ 終點 − 起點 ＝ (+1) − (−3) ＝ +4 m。'
      },
      {
        q: '關於單擺的實驗結果（擺角皆小於 10°），下列敘述何者正確？',
        options: [
          '將擺錘質量增加為 2 倍，週期會變為原來的一半',
          '將擺角從 4° 改為 8°，週期會明顯變大',
          '將擺長增加，單擺擺動一次的週期會變大',
          '將擺長減短，單擺的頻率會變小'
        ],
        answer: 2,
        explain: '在小擺角情況下，單擺週期只與「擺長」和重力加速度有關，與擺錘質量、小擺角無關。擺長越長，週期越大、頻率越小。'
      },
      {
        q: '甲、乙兩車沿同一方向直線行駛且「中途不折返」，則下列關於甲車位移大小與路徑長的比較，何者正確？',
        options: [
          '位移大小 ＞ 路徑長',
          '位移大小 ＝ 路徑長',
          '位移大小 ＜ 路徑長',
          '無法比較'
        ],
        answer: 1,
        explain: '當物體沿固定方向作直線運動且不折返時，位移的大小剛好等於實際走過的路徑長；一旦有折返或轉彎，路徑長就會大於位移大小。'
      }
    ]
  });
})();
