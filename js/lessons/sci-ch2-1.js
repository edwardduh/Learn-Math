(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch2-1',
    modes: [
      {
        label: '動畫 1：伽利略斜面與慣性定律',
        interactiveHint: '💡 提示：點擊「播放教學」看摩擦力變小時球滾動的距離',
        steps: [
          {
            title: '伽利略雙斜面實驗的推理',
            speech: '伽利略發現，小球從左邊斜面滾下來，如果右邊斜面越平滑，球就會滾到越接近原本的高度。如果右邊放平而且完全沒有摩擦力，球就會永遠作等速度直線運動！',
            caption: '當右側斜面傾角變小且沒有摩擦力時，小球為了到達原本高度，必須在水平面上<strong>等速度直線運動</strong>永遠不停止。',
            formula: '不受外力（或合力＝0）→ 維持原運動狀態（靜者恆靜、動者恆等速）',
            durationMs: 2000,
            render: function (svg, t) {
              // 雙斜面軌道
              SVG.path(svg, 'M 90 140 L 260 350 L 710 350', { stroke: '#334155', 'stroke-width': 4 });
              SVG.path(svg, 'M 260 350 L 500 140', { stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
              SVG.line(svg, { x: 80, y: 140 }, { x: 720, y: 140 }, { stroke: '#e2e8f0', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' });
              SVG.text(svg, 70, 140, 'h', { fill: '#64748b', 'font-size': 14, 'font-weight': 800 });

              var ball;
              if (t < 0.35) {
                var u = t / 0.35;
                ball = Geo.lerp({ x: 110, y: 140 }, { x: 260, y: 336 }, u);
              } else {
                var u2 = (t - 0.35) / 0.65;
                ball = Geo.lerp({ x: 260, y: 336 }, { x: 690, y: 336 }, u2);
              }
              SVG.circle(svg, ball, 14, { fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 });
              SVG.badge(svg, 400, 85, '無摩擦力水平面：合力 ＝ 0 → 等速度直線前進', '#ecfdf5', '#047857');
            }
          },
          {
            title: '公車急煞與啟動：生活中的慣性',
            speech: '站在公車上時，如果公車突然向前加速，你的腳被地板帶著往前，身體卻因為慣性想留在原地，所以會往後傾；急煞車時，身體想繼續往前衝，所以會往前傾！',
            caption: '物體維持原本運動狀態的特性稱為<strong>慣性</strong>；<strong>質量越大，慣性越大</strong>（越不容易改變運動狀態）。',
            formula: '慣性大小只與「質量」有關（質量↑ → 慣性↑）',
            durationMs: 2200,
            render: function (svg, t) {
              // 畫兩台對比：左側突然加速、右側突然煞車
              var leanAcc = -18 * Math.sin(t * Math.PI);
              var leanBrk = 20 * Math.sin(t * Math.PI);

              // 左：突然向前加速
              SVG.el('rect', { x: 80, y: 170, width: 280, height: 150, rx: 14, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2.5 }, svg);
              SVG.circle(svg, { x: 140, y: 330 }, 18, { fill: '#334155', stroke: '#fff', 'stroke-width': 2 });
              SVG.circle(svg, { x: 300, y: 330 }, 18, { fill: '#334155', stroke: '#fff', 'stroke-width': 2 });
              // 乘客
              SVG.line(svg, { x: 220, y: 315 }, { x: 220 + leanAcc, y: 245 }, { stroke: '#0f172a', 'stroke-width': 6 });
              SVG.circle(svg, { x: 220 + leanAcc * 1.15, y: 228 }, 14, { fill: '#ea580c', stroke: '#1e293b', 'stroke-width': 2 });
              SK.arrow(svg, { x: 140, y: 140 }, { x: 280, y: 140 }, { color: '#2563eb', width: 4, label: '車突然向前加速' });
              SVG.badge(svg, 220, 385, '人因慣性想留原地 → 向後傾', '#eff6ff', '#1d4ed8');

              // 右：行駛中突然煞車
              SVG.el('rect', { x: 440, y: 170, width: 280, height: 150, rx: 14, fill: '#fff7ed', stroke: '#ea580c', 'stroke-width': 2.5 }, svg);
              SVG.circle(svg, { x: 500, y: 330 }, 18, { fill: '#334155', stroke: '#fff', 'stroke-width': 2 });
              SVG.circle(svg, { x: 660, y: 330 }, 18, { fill: '#334155', stroke: '#fff', 'stroke-width': 2 });
              SVG.line(svg, { x: 580, y: 315 }, { x: 580 + leanBrk, y: 245 }, { stroke: '#0f172a', 'stroke-width': 6 });
              SVG.circle(svg, { x: 580 + leanBrk * 1.15, y: 228 }, 14, { fill: '#2563eb', stroke: '#1e293b', 'stroke-width': 2 });
              SK.arrow(svg, { x: 650, y: 140 }, { x: 510, y: 140 }, { color: '#dc2626', width: 4, label: '車突然煞車減速' });
              SVG.badge(svg, 580, 385, '人因慣性想繼續往前 → 向前傾', '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '互動實驗：不同地面摩擦力的滑行距離',
        interactiveHint: '🖐️ 切換地面材質並調整初速度，觀察滑車受合力影響的減速距離',
        onInit: function (data) {
          data.surface = 'ice';
          data.v0 = 6;
        },
        buildControls: function (panel, data, redraw) {
          SK.createButtonGroup(panel, [
            { label: '理想無摩擦 (f=0)', value: 'ideal' },
            { label: '光滑冰面 (f小)', value: 'ice' },
            { label: '木板桌面 (f中)', value: 'wood' },
            { label: '粗糙砂紙 (f大)', value: 'sand' }
          ], data.surface, function (v) {
            data.surface = v;
            redraw();
          });
          SK.createSlider(panel, {
            label: '推出初速：', min: 2, max: 10, step: 1, value: data.v0,
            format: function (v) { return v + ' m/s'; },
            onChange: function (v) { data.v0 = v; redraw(); }
          });
        },
        steps: [
          {
            title: '摩擦力越接近零，滑行距離越遠',
            speech: '切換不同地面材質，觀察滑車推出後的滑行距離與速度變化。當摩擦力為零時，滑車將永遠等速前進！',
            caption: '滑車質量固定時，阻力越小減速越慢；若<strong>完全無阻力（合力＝0）</strong>，則維持<strong>等速度運動</strong>。',
            formula: '合力 ＝ 0 ⟺ 靜止 或 等速度直線運動（平衡狀態）',
            render: function (svg, t, data) {
              var decelMap = { ideal: 0, ice: 0.8, wood: 2.2, sand: 4.5 };
              var colorMap = { ideal: '#0ea5e9', ice: '#bae6fd', wood: '#fde68a', sand: '#d6d3d1' };
              var nameMap = { ideal: '理想無摩擦平面', ice: '光滑冰面', wood: '木板桌面', sand: '粗糙砂紙' };
              var decel = decelMap[data.surface];
              SVG.el('rect', { x: 70, y: 315, width: 660, height: 22, rx: 4, fill: colorMap[data.surface], stroke: '#475569', 'stroke-width': 2 }, svg);

              var distText, endX;
              if (decel === 0) {
                endX = 680;
                distText = '∞（永遠等速前進，不會停下！）';
              } else {
                var stopDist = (data.v0 * data.v0) / (2 * decel);
                endX = Math.min(690, 120 + stopDist * 10);
                distText = Geo.round(stopDist, 1) + ' m 后停下';
              }
              SK.drawCart(svg, 120, 311, '起點', { color: '#94a3b8' });
              SK.drawCart(svg, endX, 311, decel === 0 ? '等速中' : '停止', { color: '#0d9488' });
              SK.arrow(svg, { x: 120, y: 245 }, { x: endX, y: 245 }, {
                color: '#ea580c', width: 4, label: '滑行軌跡', labelOffset: { x: 0, y: -14 }
              });
              if (decel > 0) {
                SK.arrow(svg, { x: endX, y: 280 }, { x: endX - 40 - decel * 12, y: 280 }, {
                  color: '#dc2626', width: 3.5, label: '摩擦力 f', labelOffset: { x: 0, y: -14 }
                });
              }
              SVG.badge(svg, 230, 95, '目前材質：' + nameMap[data.surface], '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 560, 95, '滑行結果：' + distText, decel === 0 ? '#ecfdf5' : '#fff7ed', decel === 0 ? '#047857' : '#c2410c');
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '下列哪一個生活現象「不是」因為物體具有慣性所造成的？',
        options: [
          '拍打棉被時，灰塵會脫離棉被掉落',
          '公車突然往前加速時，乘客身體向後傾',
          '火箭向後噴出高速氣體，使火箭向前推進',
          '急踩腳踏車前輪煞車，人會向前飛出'
        ],
        answer: 2,
        explain: '火箭向後噴氣獲得向前的推力，是「牛頓第三運動定律（作用力與反作用力）」；其餘三項皆為物體維持原運動狀態的「慣性現象」。'
      },
      {
        q: '在水平桌面上，用 5 牛頓的力推一個 2 公斤的木塊，使木塊以 3 m/s 的等速度向東移動，則木塊所受的摩擦力大小為何？',
        options: ['0 N', '2 N', '5 N', '6 N'],
        answer: 2,
        explain: '關鍵字「等速度移動」！由牛頓第一運動定律可知，等速度運動代表物體所受「合力為 0」，因此向西的摩擦力必須恰好抵銷向東 5 N 的推力，大小為 5 N。'
      },
      {
        q: '兩顆體積相同的實心鐵球與保麗龍球同時以相同速度滾動，哪一顆比較不容易被攔停？原因為何？',
        options: [
          '鐵球；因為鐵球質量較大，慣性較大',
          '保麗龍球；因為密度較小，慣性較大',
          '兩者一樣容易；因為速度相同',
          '鐵球；因為鐵球體積較大'
        ],
        answer: 0,
        explain: '慣性的大小只與物體的「質量」成正比。鐵球質量遠大於保麗龍球，因此慣性較大，運動狀態越不容易被改變，較難攔停！'
      }
    ]
  });
})();
