(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawTwoTriangles(svg, A, B, C, D, E, F, opts) {
    SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.1)', stroke: '#2563eb', 'stroke-width': 2.5 });
    SVG.polygon(svg, [D, E, F], { fill: 'rgba(234, 88, 12, 0.1)', stroke: '#ea580c', 'stroke-width': 2.5 });

    SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#2563eb');
    SVG.point(svg, B, 'B', { x: -14, y: 14 }, '#2563eb');
    SVG.point(svg, C, 'C', { x: 14, y: 14 }, '#2563eb');
    SVG.point(svg, D, 'D', { x: 0, y: -16 }, '#ea580c');
    SVG.point(svg, E, 'E', { x: -14, y: 14 }, '#ea580c');
    SVG.point(svg, F, 'F', { x: 14, y: 14 }, '#ea580c');

    if (opts && opts.showAngles) {
      SVG.angleArc(svg, B, A, C, 22, '#059669', 'rgba(5,150,105,0.2)');
      SVG.angleArc(svg, E, D, F, 26, '#059669', 'rgba(5,150,105,0.2)');
      SVG.angleArc(svg, C, B, A, 22, '#7c3aed', 'rgba(124,58,237,0.2)');
      SVG.angleArc(svg, F, E, D, 26, '#7c3aed', 'rgba(124,58,237,0.2)');
    }
  }

  window.MathCourse.createLessonApp({
    id: 'ch1-3',
    modes: [
      {
        label: '動畫：AA / SAS / SSS 判別法',
        interactiveHint: '💡 點擊「播放教學」依序認識三種相似判別',
        steps: [
          {
            title: '為什麼三角形不用檢查全部 6 個條件？',
            speech: '一般多邊形要檢查所有角相等、所有邊成比例，但三角形非常特別，只要掌握三個關鍵組合就能確定相似！',
            caption: '只要滿足 <strong>AA</strong>、<strong>SAS</strong> 或 <strong>SSS</strong> 其中之一，就能確定兩個三角形相似。',
            formula: '三大相似判別：AA、SAS、SSS',
            render: function (svg, t) {
              var A = { x: 170, y: 130 }, B = { x: 90, y: 360 }, C = { x: 280, y: 360 };
              var s = 0.7 + 0.6 * t;
              var D = { x: 520, y: 130 }, E = { x: 520 - 80 * s, y: 130 + 230 * s }, F = { x: 520 + 110 * s, y: 130 + 230 * s };
              drawTwoTriangles(svg, A, B, C, D, E, F, { showAngles: true });
            }
          },
          {
            title: '判別法 1：AA 相似（兩組對應角相等）',
            speech: '只要兩個三角形有兩組對應角相等，因為內角和都是 180 度，第三個角自動也會相等，形狀就完全被鎖定了！',
            caption: '<strong>AA 相似</strong>：若 ∠B ＝ ∠E 且 ∠C ＝ ∠F，則第三角 ∠A 必等於 ∠D，故 <strong>△ABC ∼ △DEF</strong>。',
            formula: 'AA 相似：∠B ＝ ∠E 且 ∠C ＝ ∠F ⇒ △ABC ∼ △DEF',
            render: function (svg, t) {
              var A = { x: 170, y: 130 }, B = { x: 90, y: 360 }, C = { x: 280, y: 360 };
              var s = 1.25;
              var D = { x: 540, y: 90 }, E = { x: 540 - 80 * s, y: 90 + 230 * s }, F = { x: 540 + 110 * s, y: 90 + 230 * s };
              drawTwoTriangles(svg, A, B, C, D, E, F, { showAngles: true });
              var bDeg = Math.round(Geo.angleDeg(A, B, C));
              var cDeg = Math.round(Geo.angleDeg(B, C, A));
              SVG.badge(svg, 185, 420, '∠B=' + bDeg + '°, ∠C=' + cDeg + '°', '#ecfdf5', '#047857');
              SVG.badge(svg, 560, 420, '∠E=' + bDeg + '°, ∠F=' + cDeg + '° (第三角自動相等)', '#ecfdf5', '#047857');
              if (t > 0.5) {
                SVG.angleArc(svg, A, B, C, 20, '#d97706', 'rgba(217,119,6,0.25)');
                SVG.angleArc(svg, D, E, F, 24, '#d97706', 'rgba(217,119,6,0.25)');
              }
            }
          },
          {
            title: '判別法 2：SAS 相似（兩邊成比例且夾角相等）',
            speech: '如果兩組鄰邊的長度比相等，而且它們中間夾的那個角也相等，把第三邊連起來後，兩個三角形一定相似！注意角一定要夾在兩邊中間喔。',
            caption: '<strong>SAS 相似</strong>：AB : DE ＝ BC : EF 且夾角 <strong>∠B ＝ ∠E</strong>，連線後形狀唯一決定。',
            formula: 'SAS 相似：AB/DE ＝ BC/EF 且 ∠B ＝ ∠E ⇒ △ABC ∼ △DEF',
            render: function (svg, t) {
              var A = { x: 170, y: 140 }, B = { x: 90, y: 360 }, C = { x: 280, y: 360 };
              var s = 1.3;
              var D = { x: 530, y: 90 }, E = { x: 530 - 80 * s, y: 90 + 220 * s }, F = { x: 530 + 110 * s, y: 90 + 220 * s };
              drawTwoTriangles(svg, A, B, C, D, E, F, {});
              SVG.line(svg, A, B, { stroke: '#059669', 'stroke-width': 5 });
              SVG.line(svg, B, C, { stroke: '#7c3aed', 'stroke-width': 5 });
              SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 5 });
              SVG.line(svg, E, F, { stroke: '#7c3aed', 'stroke-width': 5 });
              SVG.angleArc(svg, B, A, C, 24, '#ea580c', 'rgba(234,88,12,0.28)');
              SVG.angleArc(svg, E, D, F, 28, '#ea580c', 'rgba(234,88,12,0.28)');
              SVG.badge(svg, 400, 56, '夾角 ∠B = ∠E，且鄰邊比 = 1 : 1.3', '#fff7ed', '#c2410c');
              if (t > 0.6) {
                SVG.line(svg, A, C, { stroke: '#2563eb', 'stroke-width': 3 });
                SVG.line(svg, D, F, { stroke: '#ea580c', 'stroke-width': 3 });
              }
            }
          },
          {
            title: '判別法 3：SSS 相似（三邊成比例）',
            speech: '三角形具有穩定性，只要三組對應邊的比值全部相等，就算沒有量角度，它們的角度也一定自動相等，必然相似！',
            caption: '<strong>SSS 相似</strong>：若 <strong>AB : DE ＝ BC : EF ＝ AC : DF</strong>，則兩三角形必相似。',
            formula: 'SSS 相似：AB/DE ＝ BC/EF ＝ AC/DF ⇒ △ABC ∼ △DEF',
            render: function (svg, t) {
              var A = { x: 170, y: 140 }, B = { x: 90, y: 360 }, C = { x: 280, y: 360 };
              var s = 1.3;
              var D = { x: 530, y: 90 }, E = { x: 530 - 80 * s, y: 90 + 220 * s }, F = { x: 530 + 110 * s, y: 90 + 220 * s };
              drawTwoTriangles(svg, A, B, C, D, E, F, {});
              SVG.badge(svg, 185, 420, '三邊長：3, 4, 5', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 560, 420, '三邊長：6, 8, 10 (皆為 2 倍！)', '#fff7ed', '#c2410c');
              if (t > 0.4) {
                SVG.text(svg, 385, 250, '∼', { fill: '#059669', 'font-size': 44, 'font-weight': 800 });
              }
            }
          }
        ]
      },
      {
        label: '互動測試：SSS 相似檢測器',
        interactiveHint: '🖐️ 調整右邊三角形三邊倍率，看看何時滿足相似',
        onInit: function (data) {
          data.k1 = 1.5;
          data.k2 = 1.5;
        },
        buildControls: function (panel, data, redraw) {
          var g1 = document.createElement('div');
          g1.className = 'slider-group';
          g1.innerHTML = '<span>DE 倍率：</span><input type="range" min="1.0" max="2.0" step="0.1" value="1.5"><strong id="k1v">1.5×</strong>';
          var i1 = g1.querySelector('input'), v1 = g1.querySelector('#k1v');
          i1.addEventListener('input', function () {
            data.k1 = parseFloat(i1.value);
            v1.textContent = data.k1.toFixed(1) + '×';
            redraw();
          });

          var g2 = document.createElement('div');
          g2.className = 'slider-group';
          g2.innerHTML = '<span>EF 倍率：</span><input type="range" min="1.0" max="2.0" step="0.1" value="1.5"><strong id="k2v">1.5×</strong>';
          var i2 = g2.querySelector('input'), v2 = g2.querySelector('#k2v');
          i2.addEventListener('input', function () {
            data.k2 = parseFloat(i2.value);
            v2.textContent = data.k2.toFixed(1) + '×';
            redraw();
          });

          panel.appendChild(g1);
          panel.appendChild(g2);
        },
        steps: [
          {
            title: '動手驗證：比例必須全部一致才相似',
            speech: '試著分別調整 DE 與 EF 的倍率。只有當兩邊倍率完全相同且夾角不變時，兩個三角形才會相似！',
            caption: '只有當 <strong>DE 倍率 ＝ EF 倍率</strong> 時，三邊才等比例放大（相似）。',
            formula: '相似條件：對應邊比值必須相等',
            render: function (svg, t, data) {
              var A = { x: 180, y: 150 }, B = { x: 100, y: 350 }, C = { x: 280, y: 350 };
              var E = { x: 430, y: 370 };
              var D = { x: E.x + (A.x - B.x) * data.k1, y: E.y + (A.y - B.y) * data.k1 };
              var F = { x: E.x + (C.x - B.x) * data.k2, y: E.y + (C.y - B.y) * data.k2 };
              drawTwoTriangles(svg, A, B, C, D, E, F, {});
              var isSim = Math.abs(data.k1 - data.k2) < 0.05;
              SVG.badge(
                svg, 400, 52,
                isSim ? '✓ 比例一致 (' + data.k1.toFixed(1) + '×) → 相似！' : '✗ 比例不一致 (' + data.k1.toFixed(1) + '× vs ' + data.k2.toFixed(1) + '×) → 不相似',
                isSim ? '#ecfdf5' : '#fef2f2',
                isSim ? '#047857' : '#dc2626'
              );
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，△ABC 中，D、E 分別在 AB、AC 上，且 ∠ADE ＝ ∠C。若 AD＝6，AE＝4，AC＝12，則 AB ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 170, y: 24 }, B = { x: 75, y: 190 }, C = { x: 285, y: 190 };
          var D = { x: 120, y: 112 }, E = { x: 215, y: 78 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, D, E, { stroke: '#ea580c', 'stroke-width': 2.2 });
          SVG.angleArc(svg, D, A, E, 18, '#059669', 'rgba(5,150,105,0.2)');
          SVG.angleArc(svg, C, B, A, 20, '#059669', 'rgba(5,150,105,0.2)');
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -14, y: 0 }, '#ea580c');
          SVG.point(svg, E, 'E', { x: 14, y: -4 }, '#ea580c');
        },
        options: ['8', '9', '12', '18'],
        answer: 0,
        explain: '注意反轉相似的對應頂點！因 ∠A 共用且 ∠ADE＝∠C，故 △ADE ∼ △ACB（AA 相似）。對應邊比例為 AD : AC ＝ AE : AB → 6 : 12 ＝ 4 : AB，解得 AB ＝ 8。'
      },
      {
        q: '【會考精選】如圖，直角 △ABC 中，∠BAC ＝ 90°，AD ⊥ BC 於 D。若 BD＝4，CD＝9，則 AD ＝ ？',
        draw: function (svg, SVG) {
          var B = { x: 60, y: 175 }, C = { x: 300, y: 175 }, A = { x: 135, y: 50 }, D = { x: 135, y: 175 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, D, { stroke: '#ea580c', 'stroke-width': 2.5 });
          SVG.rightAngle(svg, D, A, C, 10, '#059669');
          SVG.rightAngle(svg, A, B, C, 10, '#2563eb');
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 0, y: 14 }, '#ea580c');
        },
        options: ['5', '6', '6.5', '36'],
        answer: 1,
        explain: '由母子相似性質（AA 相似）：△ABD ∼ △CAD，可得 BD : AD ＝ AD : CD，即 AD² ＝ BD × CD ＝ 4 × 9 ＝ 36，故 AD ＝ 6。'
      },
      {
        q: '【會考精選】如圖，梯形 ABCD 中，AD ∥ BC，對角線 AC、BD 交於 O。若 AD＝4，BC＝10，且 △AOD 面積為 8，則 △BOC 面積為多少？',
        draw: function (svg, SVG) {
          var A = { x: 125, y: 35 }, D = { x: 225, y: 35 }, B = { x: 65, y: 185 }, C = { x: 295, y: 185 };
          var O = { x: 162, y: 80 };
          SVG.polygon(svg, [A, D, C, B], { fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.polygon(svg, [A, D, O], { fill: 'rgba(37,99,235,0.16)', stroke: '#2563eb', 'stroke-width': 1.5 });
          SVG.polygon(svg, [B, C, O], { fill: 'rgba(234,88,12,0.14)', stroke: '#ea580c', 'stroke-width': 1.5 });
          SVG.point(svg, A, 'A', { x: -10, y: -10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 10, y: -10 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, O, 'O', { x: 16, y: 0 }, '#7c3aed');
        },
        options: ['20', '32', '40', '50'],
        answer: 3,
        explain: '因 AD ∥ BC，內錯角相等得 △AOD ∼ △COB (AA 相似)。邊長比 ＝ 4 : 10 ＝ 2 : 5，故面積比 ＝ 2² : 5² ＝ 4 : 25。8 : △BOC ＝ 4 : 25 → △BOC ＝ 50。'
      },
      {
        q: '【會考精選】如圖，△ABC 中，D 在 AB 上，E 在 AC 上。已知 AD＝4，DB＝8，AE＝6，EC＝2，BC＝15，則 DE ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 170, y: 24 }, B = { x: 65, y: 190 }, C = { x: 285, y: 190 };
          var D = { x: 135, y: 80 }, E = { x: 256, y: 148 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, D, E, { stroke: '#ea580c', 'stroke-width': 2.5 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -14, y: -4 }, '#ea580c');
          SVG.point(svg, E, 'E', { x: 14, y: 0 }, '#ea580c');
        },
        options: ['5', '7.5', '10', '無法確定'],
        answer: 1,
        explain: 'AB ＝ 4＋8 ＝ 12，AC ＝ 6＋2 ＝ 8。檢查夾 ∠A 的兩邊比例：AD : AC ＝ 4 : 8 ＝ 1 : 2，AE : AB ＝ 6 : 12 ＝ 1 : 2，故 △ADE ∼ △ACB (SAS 相似)！因此 DE ＝ ½ BC ＝ 7.5。'
      },
      {
        q: '【會考精選】如圖，正方形 ABCD 的邊長為 12，E 為 BC 中點，F 在 CD 上且 AE ⊥ EF，則 CF ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 100, y: 30 }, B = { x: 100, y: 180 }, C = { x: 250, y: 180 }, D = { x: 250, y: 30 };
          var E = { x: 175, y: 180 }, F = { x: 250, y: 142 };
          SVG.polygon(svg, [A, B, C, D], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, E, { stroke: '#2563eb', 'stroke-width': 2.2 });
          SVG.line(svg, E, F, { stroke: '#ea580c', 'stroke-width': 2.2 });
          SVG.rightAngle(svg, E, A, F, 10, '#059669');
          SVG.point(svg, A, 'A', { x: -12, y: -8 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 12, y: -8 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: 0, y: 14 }, '#2563eb');
          SVG.point(svg, F, 'F', { x: 14, y: 0 }, '#ea580c');
        },
        options: ['2', '3', '4', '6'],
        answer: 1,
        explain: '由 K 字型（一線三等角）AA 相似：∠B＝∠C＝90°，∠BAE＝90°−∠AEB＝∠CEF，故 △ABE ∼ △ECF。BE＝EC＝6，所以 AB : EC ＝ BE : CF → 12 : 6 ＝ 6 : CF，解得 CF ＝ 3。'
      }
    ]
  });
})();
