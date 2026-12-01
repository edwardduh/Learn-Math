(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawBaseTriangle(svg, A, B, C) {
    SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
    SVG.point(svg, A, 'A', { x: 0, y: -18 }, '#1e293b');
    SVG.point(svg, B, 'B', { x: -16, y: 14 }, '#1e293b');
    SVG.point(svg, C, 'C', { x: 16, y: 14 }, '#1e293b');
  }

  function renderParallelCut(svg, A, B, C, ratio, showMidMode) {
    drawBaseTriangle(svg, A, B, C);
    var D = Geo.lerp(A, B, ratio);
    var E = Geo.lerp(A, C, ratio);

    // 高亮 AD vs DB 與 AE vs EC
    SVG.line(svg, A, D, { stroke: '#2563eb', 'stroke-width': 5 });
    SVG.line(svg, D, B, { stroke: '#ea580c', 'stroke-width': 5 });
    SVG.line(svg, A, E, { stroke: '#2563eb', 'stroke-width': 5 });
    SVG.line(svg, E, C, { stroke: '#ea580c', 'stroke-width': 5 });

    // 平行截線 DE 與底邊 BC 平行記號
    SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 3.5 });
    SVG.point(svg, D, 'D', { x: -18, y: -4 }, '#059669');
    SVG.point(svg, E, 'E', { x: 18, y: -4 }, '#059669');

    var midDE = Geo.mid(D, E);
    var midBC = Geo.mid(B, C);
    SVG.text(svg, midDE.x, midDE.y - 12, '▶', { fill: '#059669', 'font-size': 13 });
    SVG.text(svg, midBC.x, midBC.y + 14, '▶', { fill: '#059669', 'font-size': 13 });

    var ad = Geo.round(Geo.dist(A, D) / 40, 1);
    var db = Geo.round(Geo.dist(D, B) / 40, 1);
    var ae = Geo.round(Geo.dist(A, E) / 40, 1);
    var ec = Geo.round(Geo.dist(E, C) / 40, 1);
    var de = Geo.round(Geo.dist(D, E) / 40, 1);
    var bc = Geo.round(Geo.dist(B, C) / 40, 1);

    SVG.badge(svg, 150, 56, 'AD : DB = ' + ad + ' : ' + db + ' = ' + Geo.round(ad / (db || 0.1), 2), '#eff6ff', '#1d4ed8');
    SVG.badge(svg, 150, 92, 'AE : EC = ' + ae + ' : ' + ec + ' = ' + Geo.round(ae / (ec || 0.1), 2), '#fff7ed', '#c2410c');
    if (showMidMode) {
      SVG.badge(svg, 635, 62, 'DE = ' + de + ' ， BC = ' + bc + ' (恰好一半！)', '#ecfdf5', '#047857');
    } else {
      SVG.badge(svg, 640, 62, 'DE : BC = ' + Geo.round(ratio, 2) + ' : 1', '#ecfdf5', '#047857');
    }
  }

  window.MathCourse.createLessonApp({
    id: 'ch1-1',
    modes: [
      {
        label: '動畫 1：平行線截比例線段',
        interactiveHint: '💡 提示：點擊「播放教學」看截線移動',
        steps: [
          {
            title: '認識三角形與平行截線',
            speech: '在三角形 ABC 中，我們畫一條直線 DE 平行底邊 BC，把左右兩邊分別切成上下兩段。',
            caption: '在 △ABC 中，作 <strong>DE ∥ BC</strong>，將 AB 邊分為 AD 與 DB，將 AC 邊分為 AE 與 EC。',
            formula: '已知：DE ∥ BC',
            render: function (svg, t) {
              var A = { x: 400, y: 70 }, B = { x: 180, y: 420 }, C = { x: 640, y: 420 };
              drawBaseTriangle(svg, A, B, C);
              var D = Geo.lerp(A, B, 0.5);
              var E = Geo.lerp(A, C, 0.5);
              var curE = Geo.lerp(D, E, t);
              SVG.line(svg, D, curE, { stroke: '#059669', 'stroke-width': 3.5 });
              SVG.point(svg, D, 'D', { x: -18, y: 0 }, '#059669');
              if (t > 0.8) SVG.point(svg, E, 'E', { x: 18, y: 0 }, '#059669');
            }
          },
          {
            title: '上段與下段的比例永遠相等',
            speech: '當平行線 DE 上下移動時，左邊的 AD 比 DB，會永遠等於右邊的 AE 比 EC，兩邊被切開的比例完全同步！',
            caption: '觀察藍色段與橘色段：無論 DE 往上或往下移，<strong>AD : DB ＝ AE : EC</strong> 永遠成立！',
            formula: 'AD : DB ＝ AE : EC （上 : 下 ＝ 上 : 下）',
            durationMs: 1800,
            render: function (svg, t) {
              var A = { x: 400, y: 70 }, B = { x: 180, y: 420 }, C = { x: 640, y: 420 };
              var ratio = 0.35 + 0.35 * Math.sin(t * Math.PI);
              renderParallelCut(svg, A, B, C, ratio, false);
            }
          },
          {
            title: '上段與全邊的比例也相等',
            speech: '不只上比下相等，上段比整條邊 AD 比 AB，也會等於 AE 比 AC，同時也等於中間的 DE 比底邊 BC 喔！',
            caption: '因為 △ADE ∼ △ABC，所以<strong>上 : 全 ＝ 上 : 全 ＝ 中 : 底</strong>。',
            formula: 'AD : AB ＝ AE : AC ＝ DE : BC',
            render: function (svg, t) {
              var A = { x: 400, y: 70 }, B = { x: 180, y: 420 }, C = { x: 640, y: 420 };
              var ratio = 0.6;
              renderParallelCut(svg, A, B, C, ratio, false);
              var D = Geo.lerp(A, B, ratio);
              var E = Geo.lerp(A, C, ratio);
              SVG.polygon(svg, [A, D, E], { fill: 'rgba(124, 58, 237, ' + (0.22 * t) + ')', stroke: '#7c3aed', 'stroke-width': 2.5 });
              SVG.text(svg, 400, 210, '△ADE ∼ △ABC', { fill: '#6d28d9', 'font-size': 18 });
            }
          },
          {
            title: '特殊情況：兩邊中點連線性質',
            speech: '如果 D 和 E 剛好是兩邊的中點，比例是一比一，這條中點連線 DE 不僅平行底邊 BC，長度還剛好是 BC 的一半！',
            caption: '當 D、E 分別為 AB、AC 中點時，<strong>DE ∥ BC</strong> 且 <strong>DE ＝ ½ BC</strong>。',
            formula: '中點連線性質：DE ∥ BC 且 DE ＝ ½ BC',
            render: function (svg, t) {
              var A = { x: 400, y: 70 }, B = { x: 180, y: 420 }, C = { x: 640, y: 420 };
              var ratio = 0.3 + 0.2 * t;
              renderParallelCut(svg, A, B, C, ratio, t > 0.9);
            }
          }
        ]
      },
      {
        label: '互動實驗：自由調整截線',
        interactiveHint: '🖐️ 拖曳橘色頂點 A 或調整下方比例滑桿',
        onInit: function (data) {
          data.A = { x: 400, y: 70 };
          data.ratio = 0.5;
        },
        buildControls: function (panel, data, redraw) {
          var wrap = document.createElement('div');
          wrap.className = 'slider-group';
          wrap.innerHTML = '<span>截線位置比例：</span><input type="range" min="0.2" max="0.85" step="0.05" value="' + data.ratio + '"><strong id="r-val">50%</strong>';
          var input = wrap.querySelector('input');
          var valEl = wrap.querySelector('#r-val');
          input.addEventListener('input', function () {
            data.ratio = parseFloat(input.value);
            valEl.textContent = Math.round(data.ratio * 100) + '%';
            redraw();
          });
          panel.appendChild(wrap);
        },
        steps: [
          {
            title: '動手拉拉看：驗證比例不變性',
            speech: '試著拖曳頂點 A 改變三角形的形狀，或是移動下方的比例滑桿，觀察左右兩邊的比例是不是永遠一樣！',
            caption: '<strong>互動實驗</strong>：拖曳頂點 <strong>A</strong> 改變三角形形狀，或拉動滑桿移動平行截線 DE。',
            formula: 'AD : DB ＝ AE : EC （永遠成立）',
            render: function (svg, t, data, helpers) {
              var B = { x: 180, y: 420 }, C = { x: 640, y: 420 };
              renderParallelCut(svg, data.A, B, C, data.ratio, Math.abs(data.ratio - 0.5) < 0.01);
              var h = SVG.handle(svg, data.A, '拖曳 A', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                data.A.x = Geo.clamp(pt.x, 120, 680);
                data.A.y = Geo.clamp(pt.y, 45, 280);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，梯形 ABCD 中，AD ∥ BC，AD＝8，BC＝14。若 E、F 分別為 AB、CD 的中點，且 EF 交 AC 於 P、交 BD 於 Q，則 PQ ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 120, y: 40 }, D = { x: 220, y: 40 }, B = { x: 70, y: 180 }, C = { x: 290, y: 180 };
          var E = { x: 95, y: 110 }, F = { x: 255, y: 110 };
          var P = { x: 205, y: 110 }, Q = { x: 145, y: 110 };
          SVG.polygon(svg, [A, D, C, B], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, C, { stroke: '#64748b', 'stroke-width': 1.5 });
          SVG.line(svg, B, D, { stroke: '#64748b', 'stroke-width': 1.5 });
          SVG.line(svg, E, F, { stroke: '#059669', 'stroke-width': 2 });
          SVG.line(svg, Q, P, { stroke: '#ea580c', 'stroke-width': 4 });
          SVG.point(svg, A, 'A', { x: -10, y: -12 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 10, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 12 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 12 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: -14, y: 0 }, '#059669');
          SVG.point(svg, F, 'F', { x: 14, y: 0 }, '#059669');
          SVG.point(svg, Q, 'Q', { x: 0, y: -13 }, '#ea580c');
          SVG.point(svg, P, 'P', { x: 0, y: -13 }, '#ea580c');
        },
        options: ['2', '3', '4', '6'],
        answer: 1,
        explain: '由兩邊中點連線性質：在 △ABC 中 EP ＝ ½ BC ＝ 7；在 △ABD 中 EQ ＝ ½ AD ＝ 4。因此 PQ ＝ EP − EQ ＝ 7 − 4 ＝ 3。'
      },
      {
        q: '【會考精選】如圖，△ABC 中，DE ∥ BC 且 EF ∥ CD（F 在 AB 上）。若 AF＝4，FD＝6，則 DB ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 24 }, B = { x: 60, y: 196 }, C = { x: 300, y: 196 };
          var F = { x: 155, y: 60 }, D = { x: 118, y: 112 }, E = { x: 242, y: 112 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 2.2 });
          SVG.line(svg, C, D, { stroke: '#64748b', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.line(svg, E, F, { stroke: '#2563eb', 'stroke-width': 2.2 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -14, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 14, y: 10 }, '#1e293b');
          SVG.point(svg, F, 'F', { x: -14, y: -4 }, '#2563eb');
          SVG.point(svg, D, 'D', { x: -14, y: 0 }, '#059669');
          SVG.point(svg, E, 'E', { x: 14, y: 0 }, '#059669');
        },
        options: ['9', '12', '15', '18'],
        answer: 2,
        explain: '先看 △ADC 中 EF ∥ CD，得 AE : EC ＝ AF : FD ＝ 4 : 6 ＝ 2 : 3。再看 △ABC 中 DE ∥ BC，得 AD : DB ＝ AE : EC ＝ 2 : 3。因為 AD ＝ 4＋6 ＝ 10，所以 10 : DB ＝ 2 : 3，解得 DB ＝ 15。'
      },
      {
        q: '【會考精選】△ABC 的三邊長分別為 10、12、14。若 D、E、F 分別為三邊中點，G、H、I 又分別為 △DEF 的三邊中點，則 △GHI 的周長為何？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 24 }, B = { x: 70, y: 190 }, C = { x: 290, y: 190 };
          var D = { x: 125, y: 107 }, E = { x: 235, y: 107 }, F = { x: 180, y: 190 };
          var G = { x: 180, y: 107 }, H = { x: 152, y: 148 }, I = { x: 208, y: 148 };
          SVG.polygon(svg, [A, B, C], { fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.polygon(svg, [D, E, F], { fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.polygon(svg, [G, H, I], { fill: 'rgba(234,88,12,0.2)', stroke: '#ea580c', 'stroke-width': 1.8 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        },
        options: ['4.5', '9', '12', '18'],
        answer: 1,
        explain: '每連接一次三邊中點，新三角形的周長就會變成原來的一半！△ABC 周長 ＝ 10＋12＋14 ＝ 36 → △DEF 周長 ＝ 18 → △GHI 周長 ＝ 9。'
      },
      {
        q: '【會考精選】如圖，△ABC 中，BD 平分 ∠ABC 交 AC 於 D，過 D 作 DE ∥ BC 交 AB 於 E。若 AB＝12，BC＝8，則 DE ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 160, y: 25 }, B = { x: 70, y: 190 }, C = { x: 290, y: 190 };
          var E = { x: 106, y: 124 }, D = { x: 238, y: 124 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, E, D, { stroke: '#059669', 'stroke-width': 2.5 });
          SVG.line(svg, B, D, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.angleArc(svg, B, E, D, 20, '#ea580c', 'rgba(234,88,12,0.2)');
          SVG.angleArc(svg, B, D, C, 24, '#ea580c', 'rgba(234,88,12,0.2)');
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: -14, y: -4 }, '#059669');
          SVG.point(svg, D, 'D', { x: 14, y: -4 }, '#059669');
        },
        options: ['4', '4.8', '5', '6'],
        answer: 1,
        explain: '因 DE ∥ BC，內錯角 ∠EDB ＝ ∠DBC ＝ ∠EBD，故 △EBD 為等腰三角形，EB ＝ DE。設 DE ＝ x，則 AE ＝ 12−x。由平行線比例 AE : AB ＝ DE : BC 得 (12−x) : 12 ＝ x : 8，解得 20x ＝ 96，x ＝ 4.8。'
      },
      {
        q: '【會考精選】如圖，四邊形 ABCD 的兩對角線 AC＝16，BD＝12 且 AC ⊥ BD。若 E、F、G、H 分別為四邊中點，則四邊形 EFGH 的面積為何？',
        draw: function (svg, SVG) {
          var A = { x: 150, y: 24 }, B = { x: 60, y: 120 }, C = { x: 190, y: 196 }, D = { x: 295, y: 95 };
          var E = { x: 105, y: 72 }, F = { x: 125, y: 158 }, G = { x: 242, y: 145 }, H = { x: 222, y: 60 };
          SVG.polygon(svg, [A, B, C, D], { fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, C, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.line(svg, B, D, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.polygon(svg, [E, F, G, H], { fill: 'rgba(5,150,105,0.16)', stroke: '#059669', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 0 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 0, y: 14 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 14, y: 0 }, '#1e293b');
        },
        options: ['24', '48', '96', '192'],
        answer: 1,
        explain: '由中點連線性質：EF ∥ AC 且 EF ＝ ½ AC ＝ 8；FG ∥ BD 且 FG ＝ ½ BD ＝ 6。又因 AC ⊥ BD，所以 EF ⊥ FG，EFGH 為長方形，面積 ＝ 8 × 6 ＝ 48。'
      }
    ]
  });
})();
