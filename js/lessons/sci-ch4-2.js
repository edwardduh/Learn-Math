(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch4-2',
    modes: [
      {
        label: '動畫 1：電流、電壓與電表接法',
        interactiveHint: '💡 提示：分辨「電子流(−→＋)」與「傳統電流(＋→−)」方向',
        steps: [
          {
            title: '電子流 vs 傳統電流，以及電量 Q ＝ I × t',
            speech: '在金屬導線中，真正移動的是帶負電的電子，從電池負極流向正極，叫做電子流；但早期的科學家習慣定義電流從正極流向負極，兩者方向剛好相反！電流單位是安培，一安培就是每秒通過一庫侖的電量。',
            caption: '<strong>電子流</strong>：由電池 <strong>負極 → 正極</strong>（實際移動）；<strong>電流</strong>：由 <strong>正極 → 負極</strong>。電量 <strong>Q ＝ I × t</strong>（1 庫侖 ≈ 6.25×10¹⁸ 個電子）。',
            formula: 'I ＝ Q / t ⟺ Q ＝ I × t （1 安培 A ＝ 1 庫侖 C / 秒 s）',
            durationMs: 2200,
            render: function (svg, t) {
              // 迴路導線
              SVG.el('rect', { x: 170, y: 130, width: 460, height: 220, rx: 14, fill: 'none', stroke: '#334155', 'stroke-width': 4 }, svg);
              SVG.el('rect', { x: 350, y: 106, width: 100, height: 48, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBattery(svg, 400, 130, '電池 (V)');
              SVG.el('rect', { x: 355, y: 325, width: 90, height: 50, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 400, 350, 0.85, '燈泡');

              // 傳統電流箭頭 (左邊往下：正極在左)
              SK.arrow(svg, { x: 140, y: 200 }, { x: 140, y: 290 }, { color: '#dc2626', width: 3.5, label: '電流 I (＋→−)', labelOffset: { x: -62, y: 0 } });
              // 電子流箭頭 (右邊往下：負極在右)
              SK.arrow(svg, { x: 660, y: 200 }, { x: 660, y: 290 }, { color: '#2563eb', width: 3.5, label: '電子流 e⁻ (−→＋)', labelOffset: { x: 75, y: 0 } });

              // 移動電子點 (順時針：右→下→左→上)
              for (var i = 0; i < 4; i++) {
                var f = (t + i * 0.25) % 1;
                var ex, ey;
                if (f < 0.25) { ex = 630; ey = 130 + (f / 0.25) * 220; }
                else if (f < 0.5) { ex = 630 - ((f - 0.25) / 0.25) * 460; ey = 350; }
                else if (f < 0.75) { ex = 170; ey = 350 - ((f - 0.5) / 0.25) * 220; }
                else { ex = 170 + ((f - 0.75) / 0.25) * 460; ey = 130; }
                SVG.circle(svg, { x: ex, y: ey }, 7, { fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 1.5 });
              }
              SVG.badge(svg, 400, 445, '記住：電流與電子流方向剛好相反！', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '安培計（串聯）與伏特計（並聯）的正確接法',
            speech: '測量電流的安培計電阻極小，必須和待測電器串聯在一起；測量電壓的伏特計電阻極大，必須跨接在電器兩端作並聯測量。千萬不能把安培計直接跨接電池兩端，會燒壞電表喔！',
            caption: '<strong>安培計 (A)</strong>：<strong>串聯</strong>入電路，正極接電源正極端；<strong>伏特計 (V)</strong>：<strong>並聯</strong>在待測物兩端。',
            formula: '安培計 → 串聯（不可直接並聯電池） ； 伏特計 → 並聯',
            render: function (svg, t) {
              SVG.el('rect', { x: 180, y: 120, width: 440, height: 220, rx: 12, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
              SVG.el('rect', { x: 350, y: 100, width: 100, height: 40, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBattery(svg, 400, 120, '6 V 電池');
              SVG.el('rect', { x: 350, y: 315, width: 100, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawResistor(svg, 400, 340, '電阻 R');

              // 串聯安培計在左線
              SK.drawMeter(svg, 180, 230, 'A', '串聯測 I', '#2563eb');
              // 並聯伏特計跨接電阻兩端
              SVG.path(svg, 'M 310 340 L 310 420 L 490 420 L 490 340', { stroke: '#7c3aed', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' });
              SK.drawMeter(svg, 400, 420, 'V', '並聯測 V', '#7c3aed');

              SVG.badge(svg, 620, 230, '正極端子接電池＋端，先用最大檔位！', '#eff6ff', '#1d4ed8');
            }
          }
        ]
      },
      {
        label: '互動實驗：歐姆定律 (V ＝ I × R) 與 V-I 圖',
        interactiveHint: '🖐️ 調整電源電壓 V 與電阻 R，觀察電流 I、燈泡亮度與 V-I 斜率變化',
        onInit: function (data) {
          data.V = 6;
          data.R = 3;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '電壓 V：', min: 1.5, max: 12, step: 1.5, value: data.V,
            format: function (v) { return v + ' V'; },
            onChange: function (v) { data.V = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '電阻 R：', min: 1, max: 6, step: 1, value: data.R,
            format: function (v) { return v + ' Ω'; },
            onChange: function (v) { data.R = v; redraw(); }
          });
        },
        steps: [
          {
            title: '探索 V ＝ I × R 與 V-I 圖斜率代表電阻大小',
            speech: '試著改變電壓或電阻，看看電流怎麼跟著變！在左邊的 V-I 圖中，電阻越大，斜直線就會越陡喔！',
            caption: '<strong>歐姆定律</strong>：對定值電阻而言，電流與電壓成正比，<strong>R ＝ V / I</strong>。V-I 圖（縱軸 V、橫軸 I）斜率越大代表<strong>電阻越大</strong>！',
            formula: 'V ＝ I × R （伏特 V ＝ 安培 A × 歐姆 Ω）',
            render: function (svg, t, data) {
              var I = data.V / data.R;
              // 左側 V-I 座標圖
              var g = SK.drawGraph(svg, {
                x: 65, y: 80, w: 280, h: 270, xMin: 0, xMax: 6, yMin: 0, yMax: 12,
                xTicks: 6, yTicks: 4, xLabel: '電流 I (A)', yLabel: '電壓 V (V)', title: 'V-I 圖（斜率 = 電阻 R）'
              });
              var maxI = Math.min(6, 12 / data.R);
              g.plotLine([{ x: 0, y: 0 }, { x: maxI, y: maxI * data.R }], '#0d9488', 3.5);
              if (I <= 6) g.plotDot(I, data.V, '#ea580c', 6);

              // 右側電路實驗
              SVG.el('rect', { x: 430, y: 120, width: 310, height: 220, rx: 12, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
              SVG.el('rect', { x: 540, y: 100, width: 90, height: 40, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBattery(svg, 585, 120, 'V = ' + data.V + ' V');
              SVG.el('rect', { x: 545, y: 315, width: 80, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 585, 340, Geo.clamp(I / 3, 0.05, 1.3), 'R = ' + data.R + ' Ω');
              SK.drawMeter(svg, 430, 230, 'A', Geo.round(I, 2) + ' A', '#2563eb');
              SK.drawMeter(svg, 740, 230, 'V', data.V + ' V', '#7c3aed');

              SVG.badge(svg, 585, 430, '電流 I ＝ ' + data.V + ' ÷ ' + data.R + ' ＝ ' + Geo.round(I, 2) + ' A', '#ecfdf5', '#047857');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '導線中有 2 安培的穩定電流通過，請問 1 分鐘內通過導線某一截面的總電量為多少庫侖？',
        options: ['2 庫侖', '30 庫侖', '120 庫侖', '200 庫侖'],
        answer: 2,
        explain: '時間必須換算成「秒」！1 分鐘 ＝ 60 秒。總電量 Q ＝ I × t ＝ 2 A × 60 s ＝ 120 庫侖。'
      },
      {
        q: '某歐姆式電阻兩端接上 6 V 電壓時，測得通過電流為 1.5 A；若將電源改接為 12 V 的電池，則此電阻的「電阻值」與「電流」各變為多少？',
        options: ['電阻 4 Ω，電流 3 A', '電阻 8 Ω，電流 1.5 A', '電阻 4 Ω，電流 1.5 A', '電阻 2 Ω，電流 6 A'],
        answer: 0,
        explain: '電阻值是導體本身材質與幾何決定，不隨電壓改變！R ＝ 6 ÷ 1.5 ＝ 4 Ω。改接 12 V 後，R 仍為 4 Ω，新電流 I ＝ 12 ÷ 4 ＝ 3 A！'
      },
      {
        q: '附圖為甲、乙兩電阻的電壓(V)對電流(I)關係圖，由圖判斷兩者電阻大小關係為何？',
        draw: function (svg, SVG) {
          var g = SK.drawGraph(svg, {
            x: 55, y: 30, w: 250, h: 155, xMin: 0, xMax: 4, yMin: 0, yMax: 12,
            xTicks: 4, yTicks: 3, xLabel: 'I (A)', yLabel: 'V (V)'
          });
          g.plotLine([{ x: 0, y: 0 }, { x: 2, y: 12 }], '#ea580c', 3);
          g.plotLine([{ x: 0, y: 0 }, { x: 4, y: 8 }], '#2563eb', 3);
          SVG.text(svg, 195, 52, '甲', { fill: '#ea580c', 'font-size': 14, 'font-weight': 800 });
          SVG.text(svg, 285, 92, '乙', { fill: '#2563eb', 'font-size': 14, 'font-weight': 800 });
        },
        options: ['甲電阻 ＞ 乙電阻', '甲電阻 ＜ 乙電阻', '甲電阻 ＝ 乙電阻', '無法比較'],
        answer: 0,
        explain: '縱軸為 V、橫軸為 I 時，斜率 V/I 就是電阻 R。圖中甲直線較陡，或看相同電流 I＝2 A 時甲所需電壓(12 V)高於乙(4 V)，故 甲電阻(6 Ω) ＞ 乙電阻(2 Ω)。'
      }
    ]
  });
})();
