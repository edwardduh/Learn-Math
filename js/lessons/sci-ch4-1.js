(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  function drawCharges(svg, pts, sign, color) {
    pts.forEach(function (p) {
      SVG.circle(svg, p, 9, { fill: '#ffffff', stroke: color, 'stroke-width': 2 });
      SVG.text(svg, p.x, p.y, sign, { fill: color, 'font-size': 13, 'font-weight': 900 });
    });
  }

  window.MathCourse.createLessonApp({
    id: 'sci-ch4-1',
    modes: [
      {
        label: '動畫 1：摩擦起電與靜電感應四步驟',
        interactiveHint: '💡 提示：記住「只有電子會移動，質子固定在原子核內不動！」',
        steps: [
          {
            title: '摩擦起電：電子的轉移',
            speech: '兩個絕緣體互相摩擦時，電子會從比較容易失電子的一方，轉移到另一方！例如毛皮摩擦塑膠尺，電子跑到塑膠尺上，塑膠尺帶負電，毛皮失去電子帶正電。',
            caption: '<strong>摩擦起電</strong>（適用絕緣體）：失去電子帶<strong>正電</strong>；得到電子帶<strong>負電</strong>（正電荷質子不會移動！）。',
            formula: '絲綢(−) 摩擦 玻璃棒(＋) ； 毛皮(＋) 摩擦 塑膠尺(−)',
            render: function (svg, t) {
              // 毛皮與塑膠尺
              SVG.el('rect', { x: 110, y: 170, width: 190, height: 120, rx: 18, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.5 }, svg);
              SVG.text(svg, 205, 148, '毛皮', { fill: '#92400e', 'font-size': 15, 'font-weight': 800 });

              SVG.el('rect', { x: 470, y: 205, width: 220, height: 48, rx: 10, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.5 }, svg);
              SVG.text(svg, 580, 180, '塑膠尺', { fill: '#1d4ed8', 'font-size': 15, 'font-weight': 800 });

              drawCharges(svg, [{ x: 155, y: 210 }, { x: 205, y: 250 }, { x: 255, y: 210 }], '+', '#dc2626');
              var eStart = [{ x: 175, y: 255 }, { x: 225, y: 205 }, { x: 265, y: 255 }];
              var eEnd = [{ x: 515, y: 229 }, { x: 580, y: 229 }, { x: 645, y: 229 }];
              var curE = eStart.map(function (s, i) { return Geo.lerp(s, eEnd[i], t); });
              drawCharges(svg, curE, '−', '#2563eb');
              if (t > 0.3) {
                SK.arrow(svg, { x: 325, y: 229 }, { x: 445, y: 229 }, { color: '#2563eb', width: 3.5, label: '電子 e⁻ 轉移' });
              }
              SVG.badge(svg, 205, 345, '毛皮失去電子 → 帶正電', '#fef2f2', '#dc2626');
              SVG.badge(svg, 580, 345, '塑膠尺得到電子 → 帶負電', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '感應起電Step 1-2：靠近金屬球並「接地」',
            speech: '想讓金屬球永久帶電，我們用帶負電的塑膠棒靠近金屬球但不接觸！塑膠棒會把金屬球內的電子排斥到最右端。接著用手碰一下金屬球接地，被排斥的多餘電子就會順著手流走！',
            caption: '<strong>感應起電</strong>（適用導體）：帶負電棒靠近使右端聚集負電（靜電感應），再<strong>接地</strong>讓電子流向大地！',
            formula: '靜電感應：近端感應「異性電」，遠端感應「同性電」',
            render: function (svg, t) {
              // 帶負電棒
              SVG.el('rect', { x: 90, y: 200, width: 140, height: 50, rx: 10, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.5 }, svg);
              drawCharges(svg, [{ x: 120, y: 225 }, { x: 160, y: 225 }, { x: 200, y: 225 }], '−', '#2563eb');

              // 絕緣支架與金屬球
              SVG.el('rect', { x: 425, y: 295, width: 20, height: 100, fill: '#94a3b8' }, svg);
              SVG.circle(svg, { x: 435, y: 225 }, 76, { fill: '#f1f5f9', stroke: '#334155', 'stroke-width': 3 });
              drawCharges(svg, [{ x: 392, y: 200 }, { x: 392, y: 250 }, { x: 435, y: 225 }], '+', '#dc2626');

              // 電子向右跑並流向接地
              var ePts = [{ x: 482, y: 195 }, { x: 482, y: 255 }, { x: 495, y: 225 }];
              if (t > 0.5) {
                var u = (t - 0.5) / 0.5;
                SVG.path(svg, 'M 511 225 L 595 225 L 595 360', { stroke: '#475569', 'stroke-width': 3 });
                SVG.line(svg, { x: 575, y: 360 }, { x: 615, y: 360 }, { stroke: '#475569', 'stroke-width': 3 });
                SVG.line(svg, { x: 583, y: 368 }, { x: 607, y: 368 }, { stroke: '#475569', 'stroke-width': 2.5 });
                SVG.text(svg, 635, 325, '接地', { fill: '#475569', 'font-size': 13, 'font-weight': 800 });
                ePts = ePts.map(function (p) { return Geo.lerp(p, { x: 595, y: 350 }, u); });
              }
              drawCharges(svg, ePts, '−', '#2563eb');
              SVG.badge(svg, 400, 75, t > 0.5 ? '步驟 2：接地後，遠端負電荷流向大地！' : '步驟 1：負電棒靠近 → 感應近端正電、遠端負電', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '感應起電Step 3-4：先移開接地，再移走帶電棒！',
            speech: '順序千萬不能錯！一定要先把手（接地線）移開，切斷電子的退路，最後再把帶負電的塑膠棒移走，金屬球就會均勻帶著正電囉！',
            caption: '順序關鍵：<strong>① 先斷開接地 → ② 再移走帶電體</strong>，導體就會獲得與帶電體「<strong>異性</strong>」的淨電荷！',
            formula: '感應起電結果：帶電體(−) → 使金屬球永久帶(＋)',
            render: function (svg, t) {
              var rodX = 90 - 150 * t;
              if (rodX > -120) {
                SVG.el('rect', { x: rodX, y: 200, width: 140, height: 50, rx: 10, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.5 }, svg);
                drawCharges(svg, [{ x: rodX + 30, y: 225 }, { x: rodX + 70, y: 225 }, { x: rodX + 110, y: 225 }], '−', '#2563eb');
              }
              SVG.el('rect', { x: 425, y: 295, width: 20, height: 100, fill: '#94a3b8' }, svg);
              SVG.circle(svg, { x: 435, y: 225 }, 76, { fill: '#fef2f2', stroke: '#dc2626', 'stroke-width': 3 });
              var plusPts = [
                Geo.lerp({ x: 390, y: 200 }, { x: 400, y: 185 }, t),
                Geo.lerp({ x: 390, y: 250 }, { x: 470, y: 185 }, t),
                Geo.lerp({ x: 410, y: 225 }, { x: 435, y: 268 }, t)
              ];
              drawCharges(svg, plusPts, '+', '#dc2626');
              SVG.badge(svg, 435, 80, '先斷接地 → 再移走負電棒 → 金屬球均勻帶正電！', '#fef2f2', '#dc2626');
            }
          }
        ]
      },
      {
        label: '互動實驗：庫侖靜電力與電荷交互作用',
        interactiveHint: '🖐️ 調整兩球電荷電性、電量與距離，觀察靜電力大小與吸引／排斥',
        onInit: function (data) {
          data.q1 = 2;
          data.q2 = -2;
          data.dist = 2;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '左球電荷 q₁：', min: -3, max: 3, step: 1, value: data.q1,
            format: function (v) { return (v > 0 ? '+' : '') + v + ' Q'; },
            onChange: function (v) { data.q1 = v === 0 ? 1 : v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '右球電荷 q₂：', min: -3, max: 3, step: 1, value: data.q2,
            format: function (v) { return (v > 0 ? '+' : '') + v + ' Q'; },
            onChange: function (v) { data.q2 = v === 0 ? -1 : v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '距離 r：', min: 1, max: 3, step: 0.5, value: data.dist,
            format: function (v) { return v + ' r'; },
            onChange: function (v) { data.dist = v; redraw(); }
          });
        },
        steps: [
          {
            title: '同性相斥、異性相吸與庫侖定律 F ∝ q₁q₂ / r²',
            speech: '改變兩顆小球的電性與距離，觀察作用力的方向與大小。距離減半時，靜電力可是會暴增為原來的四倍喔！',
            caption: '<strong>庫侖靜電力</strong>：同性相斥、異性相吸，兩球所受靜電力大小永遠相等（作用力與反作用力），且與 <strong>r² 成反比</strong>。',
            formula: 'F ＝ k ⋅ |q₁ ⋅ q₂| / r²',
            render: function (svg, t, data) {
              var cx = 400;
              var half = data.dist * 95;
              var p1 = { x: cx - half, y: 245 };
              var p2 = { x: cx + half, y: 245 };

              SVG.line(svg, p1, p2, { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
              SVG.text(svg, cx, 290, '距離 ' + data.dist + ' r', { fill: '#475569', 'font-size': 14, 'font-weight': 800 });

              var c1 = data.q1 > 0 ? '#dc2626' : '#2563eb';
              var c2 = data.q2 > 0 ? '#dc2626' : '#2563eb';
              SVG.circle(svg, p1, 28, { fill: data.q1 > 0 ? '#fef2f2' : '#eff6ff', stroke: c1, 'stroke-width': 3 });
              SVG.text(svg, p1.x, p1.y, (data.q1 > 0 ? '+' : '') + data.q1 + 'Q', { fill: c1, 'font-size': 15, 'font-weight': 900 });

              SVG.circle(svg, p2, 28, { fill: data.q2 > 0 ? '#fef2f2' : '#eff6ff', stroke: c2, 'stroke-width': 3 });
              SVG.text(svg, p2.x, p2.y, (data.q2 > 0 ? '+' : '') + data.q2 + 'Q', { fill: c2, 'font-size': 15, 'font-weight': 900 });

              var sameSign = data.q1 * data.q2 > 0;
              var force = Math.abs(data.q1 * data.q2) / (data.dist * data.dist);
              var arrowLen = Geo.clamp(25 + force * 16, 28, 125);
              var dir1 = sameSign ? -1 : 1;
              var dir2 = sameSign ? 1 : -1;

              SK.arrow(svg, { x: p1.x + dir1 * 30, y: 245 }, { x: p1.x + dir1 * (30 + arrowLen), y: 245 }, {
                color: '#ea580c', width: 4, label: 'F', labelOffset: { x: 0, y: -16 }
              });
              SK.arrow(svg, { x: p2.x + dir2 * 30, y: 245 }, { x: p2.x + dir2 * (30 + arrowLen), y: 245 }, {
                color: '#ea580c', width: 4, label: 'F', labelOffset: { x: 0, y: -16 }
              });

              SVG.badge(svg, 400, 85, sameSign ? '同性電荷 → 互相排斥！' : '異性電荷 → 互相吸引！', sameSign ? '#fff7ed' : '#ecfdf5', sameSign ? '#c2410c' : '#047857');
              SVG.badge(svg, 400, 390, '靜電力相對大小 F ＝ ' + Geo.round(force, 2) + ' 倍基準力', '#eff6ff', '#1d4ed8');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '以乾燥的毛皮摩擦塑膠尺後，發現塑膠尺帶負電、毛皮帶正電，請問這段過程中發生了什麼事？',
        options: [
          '塑膠尺上的正電荷（質子）跑到毛皮上',
          '毛皮上的部分電子跑到塑膠尺上',
          '塑膠尺上的電子跑到毛皮上',
          '摩擦生熱創造出全新的正負電荷'
        ],
        answer: 1,
        explain: '固體起電時「質子不會移動」，只有外層電子會轉移！塑膠尺帶負電，代表它獲得了電子，這些電子是從毛皮轉移過來的。'
      },
      {
        q: '欲利用「感應起電」使原本電中性的孤立金屬球帶「正電」，下列步驟順序何者正確？\n甲：用手碰觸金屬球（接地）\n乙：將帶負電的塑膠棒靠近金屬球（不接觸）\n丙：移開帶負電的塑膠棒\n丁：移開接地用的手',
        options: ['乙→甲→丙→丁', '乙→甲→丁→丙', '甲→乙→丙→丁', '乙→丙→甲→丁'],
        answer: 1,
        explain: '先靠近負電棒（乙）使電子被趕到遠端 → 再接地（甲）讓多餘電子流走 → 必須「先斷開接地（丁）」避免電子流回 → 最後才移走負電棒（丙）！'
      },
      {
        q: '兩個帶電小球相距 r 時彼此間的靜電力為 F；若把甲球電量增為 2 倍、乙球電量不變，同時將兩球距離縮短為 ½r，則靜電力變為多少？',
        options: ['4F', '8F', '2F', '½F'],
        answer: 1,
        explain: '由庫侖定律 F ∝ q₁q₂ / r²：電量乘積變為 2 倍，距離變成 ½ 倍故 r² 變成 ¼ 倍，因此 F\' ＝ 2 ÷ (¼) ＝ 8 倍，即 8F！'
      }
    ]
  });
})();
