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
        q: '在 △ABC 中，DE ∥ BC，若 AD ＝ 4，DB ＝ 6，AE ＝ 6，則 EC ＝ ？',
        options: ['4', '8', '9', '10'],
        answer: 2,
        explain: '因為 DE ∥ BC，由平行線截比例線段性質可得 AD : DB ＝ AE : EC，即 4 : 6 ＝ 6 : EC，交叉相乘得 4×EC ＝ 36，所以 EC ＝ 9。'
      },
      {
        q: '承上題，若 DE ∥ BC，AD ＝ 3，AB ＝ 9，BC ＝ 12，則 DE ＝ ？',
        options: ['3', '4', '6', '8'],
        answer: 1,
        explain: '要注意要用「上 : 全 ＝ 中 : 底」！AD : AB ＝ DE : BC，即 3 : 9 ＝ DE : 12，約分後 1 : 3 ＝ DE : 12，所以 DE ＝ 4。'
      },
      {
        q: '在 △ABC 中，D、E 分別為 AB、AC 的中點，若 BC ＝ 18，則 DE ＝ ？',
        options: ['6', '9', '12', '36'],
        answer: 1,
        explain: '由三角形兩邊中點連線性質可知，DE 平行 BC 且 DE 長度剛好是底邊 BC 的一半，所以 DE ＝ 18 ÷ 2 ＝ 9。'
      },
      {
        q: '下列哪一組條件「一定」能保證 △ABC 中的截線 DE 平行底邊 BC？',
        options: ['AD＝2, DB＝3, AE＝3, EC＝2', 'AD＝4, DB＝6, AE＝6, EC＝9', 'AD＝4, AB＝8, DE＝5, BC＝10', '∠A＝60°, AD＝AE'],
        answer: 1,
        explain: '檢查左邊比 AD : DB ＝ 4 : 6 ＝ 2 : 3，右邊比 AE : EC ＝ 6 : 9 ＝ 2 : 3。因為兩側截比例相等，所以 DE 必平行 BC！（選項 C 只有上:全與中:底相等，在一般情況下不一定平行）'
      }
    ]
  });
})();
