(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch3-1',
    modes: [
      {
        label: '動畫 1：作功的條件與不作功三情境',
        interactiveHint: '💡 提示：分辨「有效作功」與「作功為 0」的關鍵',
        steps: [
          {
            title: '什麼是物理學上的「作功」？',
            speech: '在物理學中，要讓力量有作功，必須同時滿足兩個條件：第一要有施力，第二物體要沿著力的方向有移動距離！功等於有效分力乘以位移，單位是焦耳。',
            caption: '當施力 F 與位移 S 同方向時，<strong>作功 W ＝ F × S</strong>（單位：<strong>焦耳 J ＝ N⋅m</strong>）。',
            formula: 'W ＝ F<sub>平行位移</sub> × S （1 焦耳 ＝ 1 牛頓 × 1 公尺）',
            render: function (svg, t) {
              var boxX = 150 + 360 * t;
              SVG.line(svg, { x: 60, y: 340 }, { x: 740, y: 340 }, { stroke: '#475569', 'stroke-width': 3 });
              SVG.el('rect', { x: boxX - 35, y: 270, width: 70, height: 68, rx: 6, fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 }, svg);
              SVG.text(svg, boxX, 304, '木塊', { fill: '#ffffff', 'font-size': 15, 'font-weight': 800 });
              SK.arrow(svg, { x: boxX + 35, y: 304 }, { x: boxX + 125, y: 304 }, { color: '#ea580c', width: 4, label: 'F = 10 N' });
              SK.arrow(svg, { x: 150, y: 380 }, { x: boxX, y: 380 }, { color: '#2563eb', width: 3.5, label: '位移 S = ' + Geo.round(5 * t, 1) + ' m', labelOffset: { x: 0, y: 22 } });
              SVG.badge(svg, 400, 100, '作功 W ＝ 10 × ' + Geo.round(5 * t, 1) + ' ＝ ' + Geo.round(50 * t, 0) + ' J', '#ecfdf5', '#047857');
            }
          },
          {
            title: '不作功的三種經典情況（W ＝ 0）',
            speech: '即使累得滿頭大汗，以下三種情況作功都是零：第一，用力推牆壁但牆沒動，位移是零；第二，提書包在平地走，力向上而位移向前，兩者垂直不作功；第三，滑車在光滑平面等速滑行，沒有水平施力！',
            caption: '<strong>W ＝ 0 三大情況</strong>：① <strong>S ＝ 0</strong>（推牆不動）；② <strong>F ⊥ S</strong>（提重物水平走、向心力）；③ <strong>F ＝ 0</strong>（光滑面等速滑行）。',
            formula: 'S＝0 或 F⊥S 或 F＝0 → 作功 W ＝ 0',
            render: function (svg, t) {
              // 1. 推牆不動
              SVG.el('rect', { x: 185, y: 120, width: 28, height: 180, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 2 }, svg);
              SK.arrow(svg, { x: 95, y: 210 }, { x: 180, y: 210 }, { color: '#ea580c', width: 4, label: 'F = 50 N' });
              SVG.badge(svg, 145, 340, '① 推牆不動 (S = 0)', '#fef2f2', '#dc2626');

              // 2. 提水桶水平走 (F ⊥ S)
              SVG.el('rect', { x: 370, y: 225, width: 54, height: 60, rx: 6, fill: '#38bdf8', stroke: '#0284c7', 'stroke-width': 2 }, svg);
              SK.arrow(svg, { x: 397, y: 225 }, { x: 397, y: 135 }, { color: '#059669', width: 4, label: '提力 F ↑', labelOffset: { x: 0, y: -14 } });
              SK.arrow(svg, { x: 430, y: 255 }, { x: 515, y: 255 }, { color: '#2563eb', width: 4, label: '位移 S →', labelOffset: { x: 0, y: 22 } });
              SVG.rightAngle(svg, { x: 397, y: 255 }, { x: 397, y: 210 }, { x: 440, y: 255 }, 14, '#dc2626');
              SVG.badge(svg, 425, 340, '② 提物水平走 (F ⊥ S)', '#fef2f2', '#dc2626');

              // 3. 光滑面等速滑行
              SVG.line(svg, { x: 560, y: 288 }, { x: 745, y: 288 }, { stroke: '#0ea5e9', 'stroke-width': 3 });
              SK.drawCart(svg, 610 + 70 * t, 284, 'F = 0', { color: '#64748b' });
              SVG.badge(svg, 650, 340, '③ 靠慣性滑行 (F = 0)', '#fef2f2', '#dc2626');

              SVG.badge(svg, 400, 72, '以上三種情況，物理作功通通等於 0 焦耳！', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '功率：作功的快慢（P ＝ W / t）',
            speech: '搬同樣重的箱子上三樓，兩台起重機作的功一樣多，但甲機只花五秒、乙機花了十秒，甲機比較有效率、功率比較大！功率的單位是瓦特，一瓦特就是每秒作功一焦耳。',
            caption: '作功一樣多時，<strong>時間越短 → 功率越大</strong>！功率 <strong>P ＝ W ÷ t</strong>（單位：<strong>瓦特 W ＝ J/s</strong>）。',
            formula: '功率 P ＝ W / t ＝ F × v （1 W ＝ 1 J/s）',
            render: function (svg, t) {
              // 起重機 A (快) vs B (慢)
              var yA = 350 - 200 * Math.min(1, t * 2);
              var yB = 350 - 200 * t;
              SVG.line(svg, { x: 240, y: 95 }, { x: 240, y: yA }, { stroke: '#334155', 'stroke-width': 2.5 });
              SK.drawWeight(svg, 240, yA, '100 J', { color: '#059669', w: 58, h: 40 });
              SVG.badge(svg, 240, 425, '甲機：5 秒完成 → P = 100÷5 = 20 W', '#ecfdf5', '#047857');

              SVG.line(svg, { x: 560, y: 95 }, { x: 560, y: yB }, { stroke: '#334155', 'stroke-width': 2.5 });
              SK.drawWeight(svg, 560, yB, '100 J', { color: '#2563eb', w: 58, h: 40 });
              SVG.badge(svg, 560, 425, '乙機：10 秒完成 → P = 100÷10 = 10 W', '#eff6ff', '#1d4ed8');

              SVG.badge(svg, 400, 58, '作功相同 (100 J)，花時越短，功率越大！', '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '互動實驗：斜拉施力角度與作功計算',
        interactiveHint: '🖐️ 調整拉力 F、仰角 θ 與位移 S，觀察平行分力如何決定作功',
        onInit: function (data) {
          data.F = 20;
          data.angle = 30;
          data.S = 5;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '拉力 F：', min: 10, max: 50, step: 5, value: data.F,
            format: function (v) { return v + ' N'; },
            onChange: function (v) { data.F = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '施力仰角 θ：', min: 0, max: 90, step: 15, value: data.angle,
            format: function (v) { return v + '°'; },
            onChange: function (v) { data.angle = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '水平位移 S：', min: 1, max: 10, step: 1, value: data.S,
            format: function (v) { return v + ' m'; },
            onChange: function (v) { data.S = v; redraw(); }
          });
        },
        steps: [
          {
            title: '把斜向力拆解成「水平有效分力」與「垂直無效分力」',
            speech: '拉動角度滑桿看看！當角度變成九十度完全垂直地面時，水平分力變成零，就算拉得再大力，對水平移動作功也是零喔！',
            caption: '只有<strong>平行位移方向的水平分力 F∥</strong> 才會作功；垂直分力 F⊥ 與位移垂直，作功為 0。',
            formula: 'W ＝ F∥ × S ＝ (F cosθ) × S',
            render: function (svg, t, data) {
              var rad = (data.angle * Math.PI) / 180;
              var Fx = data.F * Math.cos(rad);
              var Fy = data.F * Math.sin(rad);
              var W = Fx * data.S;

              SVG.line(svg, { x: 60, y: 345 }, { x: 740, y: 345 }, { stroke: '#475569', 'stroke-width': 3 });
              var boxX = 160 + data.S * 38;
              SVG.el('rect', { x: 130, y: 280, width: 60, height: 62, rx: 6, fill: 'none', stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg);
              SVG.el('rect', { x: boxX - 30, y: 280, width: 60, height: 62, rx: 6, fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 }, svg);

              var len = 60 + data.F * 2.2;
              var endF = { x: boxX + len * Math.cos(rad), y: 310 - len * Math.sin(rad) };
              // 水平分力 & 垂直分力
              if (Fx > 0.1) {
                SK.arrow(svg, { x: boxX, y: 310 }, { x: endF.x, y: 310 }, {
                  color: '#059669', width: 3.5, label: '有效分力 ' + Geo.round(Fx, 1) + ' N', labelOffset: { x: 0, y: 20 }
                });
              }
              if (Fy > 0.1) {
                SK.arrow(svg, { x: boxX, y: 310 }, { x: boxX, y: endF.y }, {
                  color: '#94a3b8', width: 2.5, dash: '4 3', label: '垂直分力(不作功)', labelOffset: { x: -75, y: 0 }
                });
              }
              SK.arrow(svg, { x: boxX, y: 310 }, endF, { color: '#ea580c', width: 4, label: 'F=' + data.F + 'N' });
              SK.arrow(svg, { x: 160, y: 390 }, { x: boxX, y: 390 }, { color: '#2563eb', width: 3.5, label: 'S = ' + data.S + ' m', labelOffset: { x: 0, y: 20 } });

              SVG.badge(svg, 400, 85, '對木塊總作功 W ＝ ' + Geo.round(Fx, 1) + ' × ' + data.S + ' ＝ ' + Geo.round(W, 1) + ' J', W < 0.1 ? '#fef2f2' : '#ecfdf5', W < 0.1 ? '#dc2626' : '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '小明提著 10 公斤重的書包，沿著「水平走廊」等速走了 20 公尺（取 g ＝ 10 m/s²），請問小明提書包的力對書包作功多少？',
        options: ['0 焦耳', '200 焦耳', '2000 焦耳', '100 焦耳'],
        answer: 0,
        explain: '小明給書包的提力方向「向上」，書包的位移方向「水平向前」，力與位移互相垂直（F ⊥ S），因此提力作功為 0 焦耳！'
      },
      {
        q: '將質量 5 公斤的物體，以固定大小的力量等速垂直抬高 4 公尺，歷時 5 秒（取 g ＝ 10 m/s²），請問此過程的平均功率為多少瓦特？',
        options: ['20 W', '40 W', '50 W', '200 W'],
        answer: 1,
        explain: '物體重量 ＝ 5 × 10 ＝ 50 N，作功 W ＝ F × S ＝ 50 × 4 ＝ 200 焦耳。平均功率 P ＝ W ÷ t ＝ 200 ÷ 5 ＝ 40 瓦特(W)。'
      },
      {
        q: '以 30 N 的水平推力推著 10 kg 的木箱在水平地板前進 6 公尺，同時地板給木箱向後的摩擦力為 10 N，請問「合力」對木箱作功多少？',
        options: ['180 J', '60 J', '120 J', '240 J'],
        answer: 2,
        explain: '推力作正功 +30 × 6 ＝ +180 J；摩擦力作負功 −10 × 6 ＝ −60 J。合力作功 ＝ (30 − 10) × 6 ＝ 120 焦耳（即各力作功的總和）。'
      }
    ]
  });
})();
