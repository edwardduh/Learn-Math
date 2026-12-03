/* ==========================================================================
   國九上理化綜合會考挑戰：8 題跨單元素養與壓軸精選
   涵蓋直線運動圖形、牛頓定律、功與能量守恆、簡單機械與串並聯電路
   ========================================================================== */
(function () {
  'use strict';

  var SK = window.ScienceKit;

  var sciChallenges = [
    {
      year: '會考跨單元精選 ①',
      topics: 'v-t 圖面積位移 ＋ 牛頓第二定律 F＝ma',
      q: '質量 2 kg 的滑車原本靜止在光滑水平面上，受到水平定力推拉的 v-t 圖如右所示（0~4秒速度由 0 線性增至 8 m/s，4~6秒維持 8 m/s）。請問 0~4 秒滑車所受推力大小與 0~6 秒總位移各為何？',
      draw: function (svg) {
        var g = SK.drawGraph(svg, {
          x: 55, y: 28, w: 260, h: 155, xMin: 0, xMax: 6, yMin: 0, yMax: 10,
          xTicks: 6, yTicks: 5, xLabel: 't(s)', yLabel: 'v(m/s)'
        });
        var pts = [{ x: 0, y: 0 }, { x: 4, y: 8 }, { x: 6, y: 8 }];
        g.plotArea(pts, 'rgba(13,148,136,0.2)');
        g.plotLine(pts, '#0d9488', 3);
      },
      options: ['推力 4 N，位移 32 m', '推力 2 N，位移 32 m', '推力 4 N，位移 48 m', '推力 8 N，位移 16 m'],
      answer: 0,
      explain: '0~4 秒加速度 a ＝ (8 − 0) ÷ 4 ＝ 2 m/s²，由 F ＝ ma 得推力 F ＝ 2 × 2 ＝ 4 N。總位移看 v-t 圖梯形面積 ＝ (2 ＋ 6) × 8 ÷ 2 ＝ 32 公尺！'
    },
    {
      year: '會考跨單元精選 ②',
      topics: '牛頓第二定律 ＋ 功與能（W＝F⋅S＝ΔEk）',
      q: '在光滑水平桌面上，質量 3 kg 的靜止木塊受到 6 N 水平定力向右推了 4 秒鐘。請問這 4 秒內該定力對木塊共作功多少焦耳？',
      options: ['48 J', '72 J', '96 J', '144 J'],
      answer: 2,
      explain: '方法一（先求加速度與位移）：a ＝ 6 ÷ 3 ＝ 2 m/s²，4 秒後末速 v ＝ 2 × 4 ＝ 8 m/s，位移 S ＝ ½ × 2 × 4² ＝ 16 m，作功 W ＝ F × S ＝ 6 × 16 ＝ 96 J。方法二（功能定理）：W ＝ ΔEk ＝ ½ × 3 × 8² ＝ 96 J！'
    },
    {
      year: '會考跨單元精選 ③',
      topics: '自由落體 ＋ 力學能守恆 ＋ 功率估算',
      q: '質量 1 kg 的小球從離地 45 公尺高的大樓頂端靜止自由落下（不計空氣阻力，取 g ＝ 10 m/s²），請問小球落地前瞬間的速度大小，以及落下過程中重力作功的平均功率各為多少？',
      options: ['30 m/s，150 W', '30 m/s，450 W', '15 m/s，150 W', '30 m/s，300 W'],
      answer: 0,
      explain: '由位能全轉動能：mgh ＝ ½mv² → 10 × 45 ＝ ½v² → v² ＝ 900 → v ＝ 30 m/s。由 v ＝ gt 得落地時間 t ＝ 30 ÷ 10 ＝ 3 秒。重力作功 W ＝ mgh ＝ 1 × 10 × 45 ＝ 450 J，故平均功率 P ＝ 450 ÷ 3 ＝ 150 W！'
    },
    {
      year: '會考跨單元精選 ④',
      topics: '力矩平衡 ＋ 動滑輪省力組合',
      q: '如圖所示，一輕質均勻槓桿支點在 O，左側距離支點 2 公尺處掛著重 80 N 的物體；右側距離支點 4 公尺處透過一個光滑「動滑輪」向上拉住槓桿（動滑輪下端掛一重物 W 使整個系統恰呈水平平衡）。若不計槓桿與滑輪重，請問動滑輪下懸吊的物重 W 應為多少牛頓？',
      draw: function (svg, SVG) {
        SVG.line(svg, { x: 55, y: 115 }, { x: 295, y: 115 }, { stroke: '#0f172a', 'stroke-width': 5 });
        SVG.polygon(svg, [{ x: 135, y: 118 }, { x: 122, y: 145 }, { x: 148, y: 145 }], { fill: '#475569', stroke: '#1e293b', 'stroke-width': 1.5 });
        SVG.text(svg, 135, 160, 'O', { fill: '#1e293b', 'font-size': 13, 'font-weight': 800 });
        SK.drawWeight(svg, 75, 120, '80N', { w: 36, h: 30, color: '#2563eb' });
        SVG.text(svg, 105, 100, '2m', { fill: '#2563eb', 'font-size': 12 });
        SVG.text(svg, 200, 100, '4m', { fill: '#0d9488', 'font-size': 12 });
        // 右端接動滑輪
        SVG.circle(svg, { x: 265, y: 72 }, 15, { fill: '#f8fafc', stroke: '#0d9488', 'stroke-width': 2.5 });
        SVG.line(svg, { x: 250, y: 72 }, { x: 250, y: 115 }, { stroke: '#334155', 'stroke-width': 2 });
        SVG.line(svg, { x: 280, y: 72 }, { x: 280, y: 25 }, { stroke: '#334155', 'stroke-width': 2 });
        SVG.line(svg, { x: 265, y: 87 }, { x: 265, y: 122 }, { stroke: '#334155', 'stroke-width': 2 });
        SK.drawWeight(svg, 265, 122, 'W', { w: 34, h: 28, color: '#ea580c' });
      },
      options: ['20 N', '40 N', '80 N', '160 N'],
      answer: 2,
      explain: '先由槓桿平衡：80 × 2 ＝ F右 × 4 → 槓桿右端受到向上的拉力 F右 ＝ 40 N（同一條繞過動滑輪的繩子張力皆為 40 N）。因為動滑輪由左右兩段繩子一起撐住重物 W，故 W ＝ 40 ＋ 40 ＝ 80 N！'
    },
    {
      year: '會考跨單元精選 ⑤',
      topics: '滑車砝碼系統 ＋ 能量轉換',
      q: '光滑水平桌面上放著質量 3 kg 的滑車 A，以輕繩跨過定滑輪連接質量 1 kg 的懸吊砝碼 B（離地 2 m，取 g ＝ 10 m/s²）。由靜止釋放後直到砝碼落地前瞬間，下列敘述何者正確？',
      options: [
        '系統加速度為 3.3 m/s²',
        '砝碼減少的位能 20 J 全數轉為砝碼自己的動能',
        '滑車與砝碼落地瞬間的速度大小為 √10 m/s',
        '滑車所受繩子拉力等於 10 N'
      ],
      answer: 2,
      explain: '系統合力 ＝ 1 × 10 ＝ 10 N，總質量 ＝ 3 ＋ 1 ＝ 4 kg → 加速度 a ＝ 10 ÷ 4 ＝ 2.5 m/s²。砝碼減少位能 1×10×2 ＝ 20 J，會分配給 A 與 B 兩者動能：20 ＝ ½(3+1)v² ＝ 2v² → v² ＝ 10 → v ＝ √10 m/s！'
    },
    {
      year: '會考跨單元精選 ⑥',
      topics: '靜電感應 ＋ 庫侖靜電力與平衡',
      q: '兩個完全相同的金屬球甲（帶 +6Q 電量）與乙（帶 −2Q 電量）相距 r 時，彼此吸引的靜電力大小為 F。若將兩球互相接觸後再放回原本相距 r 的位置，則兩球之間的作用力變為如何？',
      options: [
        '吸引，大小為 F/3',
        '排斥，大小為 F/3',
        '排斥，大小為 2F/3',
        '吸引，大小為 4F/3'
      ],
      answer: 1,
      explain: '相同金屬球接觸後電量會先中和再平分！總電量 ＝ (+6Q) ＋ (−2Q) ＝ +4Q，平分後甲、乙各帶 +2Q（同為正電，變為「排斥」）。原本電量乘積為 |6 × (−2)| ＝ 12；接觸後為 |2 × 2| ＝ 4。距離 r 不變，故電力變為 4/12 ＝ 1/3 倍，即「排斥，F/3」！'
    },
    {
      year: '會考跨單元精選 ⑦',
      topics: '歐姆定律 ＋ 串並聯混合電路開關判斷',
      q: '如圖電路中，三個規格完全相同的燈泡（各電阻為 R）與開關 S 接在固定電壓 V 的電池上。原本開關 S 是斷開的，當把開關 S 「按下接通」後，燈泡 L₁ 與 L₂ 的亮度會如何變化？',
      draw: function (svg, SVG) {
        SVG.el('rect', { x: 55, y: 35, width: 250, height: 145, rx: 8, fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }, svg);
        SVG.el('rect', { x: 140, y: 20, width: 80, height: 30, fill: '#fff', stroke: 'none' }, svg);
        SK.drawBattery(svg, 180, 35, 'V');
        // 下方 L1, L2 串聯，且 L3 與 S 並聯在 L2 兩端
        SVG.el('rect', { x: 75, y: 162, width: 65, height: 34, fill: '#fff', stroke: 'none' }, svg);
        SK.drawBulb(svg, 108, 180, 0.5, 'L₁');
        SVG.el('rect', { x: 200, y: 162, width: 65, height: 34, fill: '#fff', stroke: 'none' }, svg);
        SK.drawBulb(svg, 232, 180, 0.5, 'L₂');
        SVG.path(svg, 'M 172 180 L 172 118 L 285 118 L 285 180', { stroke: '#334155', 'stroke-width': 2 });
        SVG.el('rect', { x: 202, y: 103, width: 58, height: 28, fill: '#fff', stroke: 'none' }, svg);
        SK.drawSwitch(svg, 232, 118, false, 'S (與L₃)');
      },
      options: [
        'L₁ 變亮，L₂ 變暗',
        'L₁ 變暗，L₂ 變亮',
        'L₁ 與 L₂ 皆變亮',
        'L₁ 與 L₂ 亮度皆不變'
      ],
      answer: 0,
      explain: '開關 S 接通後，右半部變成「L₂ 與 L₃ 並聯」，並聯後的等效電阻（R/2）比原本單一 L₂（R）更小！因此電路總電阻下降（1.5R ＜ 2R），總電流上升 → 通過幹道 L₁ 的電流變大，L₁ 變亮！同時 L₁ 分走的電壓變大（2/3 V），使得右半部 L₂ 分到的電壓只剩 1/3 V（原本為 1/2 V），故 L₂ 變暗！'
    },
    {
      year: '會考跨單元精選 ⑧',
      topics: '安培計與伏特計判讀 ＋ 串聯電路分析',
      q: '將 4 Ω 與 8 Ω 兩電阻串聯後接於 24 V 電源上，電路中串聯一個安培計 A，並在 8 Ω 電阻兩端並聯一個伏特計 V。則安培計與伏特計的讀數各為多少？',
      options: ['2 A，16 V', '3 A，16 V', '2 A，8 V', '6 A，24 V'],
      answer: 0,
      explain: '串聯總電阻 ＝ 4 ＋ 8 ＝ 12 Ω。總電流（安培計讀數）I ＝ 24 ÷ 12 ＝ 2 A。8 Ω 電阻兩端的電壓（伏特計讀數）V ＝ I × R ＝ 2 × 8 ＝ 16 V！'
    }
  ];

  var mountEl = document.getElementById('sci-challenge-mount');
  if (mountEl && window.MathCourse && window.MathCourse.renderQuizSection) {
    window.MathCourse.renderQuizSection(sciChallenges, {
      id: 'sci-cap-challenge-section',
      sectionClass: 'challenge-section sci-challenge-section',
      mountEl: mountEl,
      title: '🧪 國九理化綜合會考挑戰（8 題跨單元實戰）',
      subtitle: '結合運動圖形、牛頓力學、能量守恆、槓桿滑輪與串並聯電路的會考風格壓軸題，皆附圖解與語音詳解。'
    });
  }
})();
