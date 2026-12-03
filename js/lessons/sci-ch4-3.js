(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch4-3',
    modes: [
      {
        label: '動畫 1：串聯電路 vs 並聯電路特性',
        interactiveHint: '💡 提示：記住口訣「串聯電流同、電壓加；並聯電壓同、電流加」',
        steps: [
          {
            title: '串聯電路：一條路走到底（分壓、等流）',
            speech: '兩個燈泡串聯時，所有電流只有一條路可以走，所以每一點的電流都一樣大！電池的總電壓會分給兩個燈泡，總電阻則是兩個電阻相加，變得比較大，所以燈泡比較暗；只要拔掉一顆燈泡，整個電路就斷路全滅了！',
            caption: '<strong>串聯電路</strong>：<strong>I總 ＝ I₁ ＝ I₂</strong>（電流處處相等）；<strong>V總 ＝ V₁ ＋ V₂</strong>；<strong>R總 ＝ R₁ ＋ R₂</strong>。',
            formula: '串聯：I 等、V 加、R總 ＝ R₁ ＋ R₂ （一斷全斷）',
            render: function (svg, t) {
              SVG.el('rect', { x: 160, y: 120, width: 480, height: 230, rx: 14, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
              SVG.el('rect', { x: 350, y: 98, width: 100, height: 42, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBattery(svg, 400, 120, 'V總 = 6 V');

              SVG.el('rect', { x: 245, y: 325, width: 90, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 290, 350, 0.45, 'L₁ (3V)');
              SVG.el('rect', { x: 465, y: 325, width: 90, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 510, 350, 0.45, 'L₂ (3V)');

              // 電流粒子
              for (var i = 0; i < 4; i++) {
                var f = (t + i * 0.25) % 1;
                var px, py;
                if (f < 0.25) { px = 160; py = 120 + (f / 0.25) * 230; }
                else if (f < 0.5) { px = 160 + ((f - 0.25) / 0.25) * 480; py = 350; }
                else if (f < 0.75) { px = 640; py = 350 - ((f - 0.5) / 0.25) * 230; }
                else { px = 640 - ((f - 0.75) / 0.25) * 480; py = 120; }
                SVG.circle(svg, { x: px, y: py }, 6, { fill: '#ea580c', stroke: '#fff', 'stroke-width': 1.5 });
              }
              SVG.badge(svg, 400, 225, '只有一條路徑 → 各處電流 I 相同，各分一半電壓 (3V + 3V = 6V)', '#fff7ed', '#c2410c');
              SVG.badge(svg, 400, 440, '缺點：燈泡分壓變暗，且任一顆燒壞就全部熄滅', '#fef2f2', '#dc2626');
            }
          },
          {
            title: '並聯電路：各自獨立分岔路（等壓、分流）',
            speech: '並聯電路就像開了兩條平行車道，每個燈泡兩端都直接連到電池，所以分到的電壓都等於電池電壓六伏特！總電流等於各支路電流相加，總電阻反而比單一電阻還小，而且拔掉一顆燈泡，另一顆照樣一樣亮！家中電器都是並聯接法喔！',
            caption: '<strong>並聯電路</strong>：<strong>V總 ＝ V₁ ＝ V₂</strong>（電壓處處相等）；<strong>I總 ＝ I₁ ＋ I₂</strong>；<strong>1/R總 ＝ 1/R₁ ＋ 1/R₂</strong>（總電阻變小！）。',
            formula: '並聯：V 等、I 加、1/R總 ＝ 1/R₁ ＋ 1/R₂ （互不影響）',
            render: function (svg, t) {
              // 主幹線與兩支路
              SVG.el('rect', { x: 160, y: 110, width: 480, height: 150, rx: 10, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
              SVG.path(svg, 'M 160 260 L 160 365 L 640 365 L 640 260', { stroke: '#334155', 'stroke-width': 3.5 });

              SVG.el('rect', { x: 350, y: 88, width: 100, height: 42, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBattery(svg, 400, 110, 'V總 = 6 V');

              SVG.el('rect', { x: 350, y: 235, width: 100, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 400, 260, 0.95, 'L₁ (6V, 滿亮!)');

              SVG.el('rect', { x: 350, y: 340, width: 100, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
              SK.drawBulb(svg, 400, 365, 0.95, 'L₂ (6V, 滿亮!)');

              SK.arrow(svg, { x: 130, y: 155 }, { x: 130, y: 220 }, { color: '#2563eb', width: 4, label: '總電流 I₁+I₂', labelOffset: { x: -58, y: 0 } });
              SVG.badge(svg, 215, 225, '支路 1：I₁', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 215, 330, '支路 2：I₂', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 400, 440, '家用電器皆為並聯：電壓相同、開關互不干擾！', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：雙燈泡串並聯＆開關斷路模擬',
        interactiveHint: '🖐️ 切換串聯／並聯模式，並嘗試拔掉燈泡 L₂ 看看發生什麼事！',
        onInit: function (data) {
          data.circuit = 'series';
          data.l2Closed = true;
          data.R1 = 2;
          data.R2 = 2;
        },
        buildControls: function (panel, data, redraw) {
          SK.createButtonGroup(panel, [
            { label: '串聯電路', value: 'series' },
            { label: '並聯電路', value: 'parallel' }
          ], data.circuit, function (v) {
            data.circuit = v;
            redraw();
          });
          SK.createButtonGroup(panel, [
            { label: 'L₂ 開關接通', value: true },
            { label: '❌ 拔掉/斷開 L₂', value: false }
          ], data.l2Closed, function (v) {
            data.l2Closed = v;
            redraw();
          });
          SK.createSlider(panel, {
            label: 'R₂ 電阻：', min: 1, max: 6, step: 1, value: data.R2,
            format: function (v) { return v + ' Ω (R₁=2Ω)'; },
            onChange: function (v) { data.R2 = v; redraw(); }
          });
        },
        steps: [
          {
            title: '自由切換串／並聯與開關，觀察電流、電壓與亮度變化',
            speech: '在串聯與並聯之間切換，試著把二號燈泡斷開，看看一號燈泡還亮不亮？在並聯時改變二號電阻，一號燈泡的亮度會改變嗎？',
            caption: '電源固定為 <strong>V ＝ 6 V</strong>，R₁ 固定為 <strong>2 Ω</strong>。比較斷開 L₂ 或調整 R₂ 時，L₁ 的亮度變化！',
            formula: '燈泡亮度看實際消耗電功率 P ＝ I × V ＝ V² / R ＝ I² R',
            render: function (svg, t, data) {
              var V = 6, R1 = 2, R2 = data.R2;
              if (data.circuit === 'series') {
                SVG.el('rect', { x: 160, y: 115, width: 480, height: 225, rx: 14, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
                SVG.el('rect', { x: 350, y: 95, width: 100, height: 40, fill: '#f8fafc', stroke: 'none' }, svg);
                SK.drawBattery(svg, 400, 115, '6 V 電源');

                var Itot = data.l2Closed ? V / (R1 + R2) : 0;
                var V1 = Itot * R1;
                var V2 = Itot * R2;

                SVG.el('rect', { x: 245, y: 315, width: 90, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
                SK.drawBulb(svg, 290, 340, Geo.clamp(V1 / 5, 0, 1.2), 'L₁ (' + R1 + 'Ω)');
                SVG.el('rect', { x: 465, y: 315, width: 90, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
                if (data.l2Closed) {
                  SK.drawBulb(svg, 510, 340, Geo.clamp(V2 / 5, 0, 1.2), 'L₂ (' + R2 + 'Ω)');
                } else {
                  SK.drawSwitch(svg, 510, 340, false, 'L₂ 已斷開！');
                }
                SK.drawMeter(svg, 160, 225, 'A', Geo.round(Itot, 2) + ' A', '#2563eb');
                SVG.badge(svg, 400, 220, data.l2Closed ? '串聯總電阻 = ' + (R1 + R2) + ' Ω → L₁ 分壓 ' + Geo.round(V1, 1) + 'V, L₂ 分壓 ' + Geo.round(V2, 1) + 'V' : '串聯斷路：電流為 0 A，兩燈泡皆熄滅！', data.l2Closed ? '#eff6ff' : '#fef2f2', data.l2Closed ? '#1d4ed8' : '#dc2626');
              } else {
                SVG.el('rect', { x: 160, y: 105, width: 480, height: 145, rx: 10, fill: 'none', stroke: '#334155', 'stroke-width': 3.5 }, svg);
                SVG.path(svg, 'M 160 250 L 160 360 L 640 360 L 640 250', { stroke: '#334155', 'stroke-width': 3.5 });
                SVG.el('rect', { x: 350, y: 85, width: 100, height: 40, fill: '#f8fafc', stroke: 'none' }, svg);
                SK.drawBattery(svg, 400, 105, '6 V 電源');

                var I1 = V / R1;
                var I2 = data.l2Closed ? V / R2 : 0;
                var ItotP = I1 + I2;

                SVG.el('rect', { x: 350, y: 225, width: 100, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
                SK.drawBulb(svg, 400, 250, 1.0, 'L₁ (' + R1 + 'Ω, I₁=' + I1 + 'A)');

                SVG.el('rect', { x: 350, y: 335, width: 100, height: 45, fill: '#f8fafc', stroke: 'none' }, svg);
                if (data.l2Closed) {
                  SK.drawBulb(svg, 400, 360, Geo.clamp((V * I2) / 18, 0.25, 1.2), 'L₂ (' + R2 + 'Ω, I₂=' + Geo.round(I2, 2) + 'A)');
                } else {
                  SK.drawSwitch(svg, 400, 360, false, 'L₂ 斷開');
                }
                SK.drawMeter(svg, 160, 180, 'A', '總 ' + Geo.round(ItotP, 2) + ' A', '#2563eb');
                SVG.badge(svg, 400, 440, '並聯時 L₁ 電壓永遠是 6 V（亮度完全不受 L₂ 影響！）', '#ecfdf5', '#047857');
              }
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '將一個 3 Ω 和一個 6 Ω 的電阻「串聯」後接上 18 V 電池，請問 6 Ω 電阻兩端的電壓為多少伏特？',
        options: ['6 V', '9 V', '12 V', '18 V'],
        answer: 2,
        explain: '串聯總電阻 R總 ＝ 3 ＋ 6 ＝ 9 Ω。總電流 I ＝ 18 ÷ 9 ＝ 2 A（串聯處處電流相等）。因此 6 Ω 電阻兩端電壓 V ＝ 2 × 6 ＝ 12 V！'
      },
      {
        q: '承上題，若改將 3 Ω 和 6 Ω 兩個電阻「並聯」後接上 18 V 電池，請問電池流出的「總電流」為多少安培？',
        options: ['2 A', '3 A', '6 A', '9 A'],
        answer: 3,
        explain: '並聯時每個電阻兩端電壓皆等於電池電壓 18 V！支路電流 I₁ ＝ 18 ÷ 3 ＝ 6 A；I₂ ＝ 18 ÷ 6 ＝ 3 A；總電流 I總 ＝ 6 ＋ 3 ＝ 9 A（此時等效總電阻為 2 Ω，比單一電阻還小！）。'
      },
      {
        q: '家裡客廳的電燈與電視機是使用何種方式連接在電源上？為什麼？',
        options: [
          '串聯；因為每個電器獲得的電流相同',
          '並聯；因為電壓相同且電器開關彼此獨立不受影響',
          '串聯；因為總電阻較大比較省電',
          '並聯；因為可以把電壓平分減半比較安全'
        ],
        answer: 1,
        explain: '家庭配電全部採用「並聯」設計！這樣每個插座都是相同的 110 V 電壓，而且關掉電燈不會讓電視一起斷電。'
      }
    ]
  });
})();
