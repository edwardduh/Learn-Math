(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  function drawIncenterScene(svg, A, B, C, opts) {
    var I = Geo.incenter(A, B, C);
    if (!I) return;
    if (opts.splitArea) {
      SVG.polygon(svg, [I, B, C], { fill: 'rgba(37, 99, 235, 0.16)', stroke: '#2563eb', 'stroke-width': 2 });
      SVG.polygon(svg, [I, A, B], { fill: 'rgba(234, 88, 12, 0.16)', stroke: '#ea580c', 'stroke-width': 2 });
      SVG.polygon(svg, [I, A, C], { fill: 'rgba(5, 150, 105, 0.16)', stroke: '#059669', 'stroke-width': 2 });
    } else {
      SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
    }

    if (opts.bisectors) {
      SVG.line(svg, A, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      SVG.line(svg, B, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      SVG.line(svg, C, I, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
    }

    if (opts.radii) {
      var f1 = Geo.perpFoot(I, B, C), f2 = Geo.perpFoot(I, A, C), f3 = Geo.perpFoot(I, A, B);
      SVG.line(svg, I, f1, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.line(svg, I, f2, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.line(svg, I, f3, { stroke: '#059669', 'stroke-width': 2.5 });
      SVG.rightAngle(svg, f1, I, B, 10, '#059669');
      SVG.rightAngle(svg, f2, I, A, 10, '#059669');
      SVG.rightAngle(svg, f3, I, A, 10, '#059669');
    }

    if (opts.circleScale > 0) {
      SVG.circle(svg, I, I.r * opts.circleScale, { stroke: '#ea580c', 'stroke-width': 2.5, fill: 'rgba(234,88,12,0.08)' });
    }

    SVG.point(svg, I, '內心 I', { x: 0, y: -18 }, '#ea580c');
    SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
    SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
    SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
  }

  window.MathCourse.createLessonApp({
    id: 'ch3-3',
    modes: [
      {
        label: '動畫：內切圓與面積公式 rs',
        interactiveHint: '💡 點擊「播放教學」看內心如何推導出面積 ＝ rs',
        steps: [
          {
            title: '三條內角平分線的交點',
            speech: '把三角形的三個內角各自平分，三條角平分線一定會交於三角形內部同一點，這就是內心 I！因為在角平分線上，所以 I 到三條邊的垂直距離都一樣長。',
            caption: '內心 I ＝ <strong>三個內角平分線</strong>的交點，必在三角形內部，且<strong>到三邊等距離</strong>。',
            formula: '內心 I ＝ 三角平分線交點（到三邊等距 ＝ r）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { bisectors: true, radii: t > 0.5, circleScale: 0 });
            }
          },
          {
            title: '畫出最大的「內切圓」',
            speech: '以內心 I 為圓心，到三邊的垂直距離 r 為半徑畫圓，剛好會同時跟三條邊相切，這就叫做三角形的內切圓！',
            caption: '以 I 為圓心、到三邊距離 <strong>r</strong> 為半徑，可畫出與三邊皆相切的<strong>內切圓</strong>。',
            formula: '內切圓半徑 ＝ r（垂直於三邊）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { bisectors: false, radii: true, circleScale: t });
            }
          },
          {
            title: '切開算面積：為什麼 △ABC 面積 ＝ r × s？',
            speech: '連接 IA、IB、IC，把大三角形切成三塊小三角形，它們的高剛好都是內切圓半徑 r！把三塊加起來，就能推導出超好用的面積公式：半周長 s 乘以內切圓半徑 r！',
            caption: '切成三塊高皆為 <strong>r</strong> 的小三角形：面積 ＝ ½ar + ½br + ½cr ＝ <strong>½(a+b+c)r ＝ rs</strong>。',
            formula: '△ABC 面積 ＝ r × s （其中 s ＝ ½ 周長）',
            render: function (svg, t) {
              var A = { x: 380, y: 80 }, B = { x: 160, y: 400 }, C = { x: 640, y: 400 };
              drawIncenterScene(svg, A, B, C, { splitArea: true, radii: true, circleScale: 1 });
              SVG.badge(svg, 400, 40, '藍 + 橘 + 綠 ＝ ½(a + b + c) × r ＝ rs', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：拖曳頂點看內切圓',
        interactiveHint: '🖐️ 拖曳橘色頂點 A，觀察內心 I 永遠躲在三角形裡面',
        onInit: function (data) {
          data.A = { x: 380, y: 90 };
        },
        steps: [
          {
            title: '內心永遠在三角形內部',
            speech: '試著隨意拖曳頂點 A，不管三角形變成銳角、直角還是鈍角，內心 I 和內切圓永遠都在三角形裡面喔！',
            caption: '拖曳頂點 <strong>A</strong>，觀察內心 I 恆在內部，以及直角三角形時的內切圓半徑變化。',
            formula: '內心 I 恆在三角形內部',
            render: function (svg, t, data, helpers) {
              var B = { x: 180, y: 400 }, C = { x: 620, y: 400 };
              drawIncenterScene(svg, data.A, B, C, { radii: true, circleScale: 1 });
              var h = SVG.handle(svg, data.A, '拖曳 A', '#ea580c');
              helpers.bindDrag(h, function (pt) {
                data.A.x = Geo.clamp(pt.x, 120, 680);
                data.A.y = Geo.clamp(pt.y, 60, 310);
                helpers.redraw();
              });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '【會考精選】如圖，I 為 △ABC 的內心，若 ∠BIC ＝ 125°，則 ∠A ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 28 }, B = { x: 80, y: 185 }, C = { x: 280, y: 185 }, I = { x: 180, y: 135 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, B, I, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.line(svg, C, I, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, I, 'I', { x: 0, y: -14 }, '#ea580c');
        },
        options: ['55°', '62.5°', '70°', '80°'],
        answer: 2,
        explain: '在 △BIC 中，∠IBC＋∠ICB ＝ 180°−125° ＝ 55°。因為 BI、CI 平分 ∠B 與 ∠C，所以 ∠B＋∠C ＝ 55°×2 ＝ 110°，故 ∠A ＝ 180° − 110° ＝ 70°！（公式：∠BIC ＝ 90° ＋ ½∠A）'
      },
      {
        q: '【會考精選】I 為 △ABC 的內心，若 AB＝7、BC＝9、AC＝8，則 △AIB : △BIC : △AIC 的面積比為何？',
        draw: function (svg, SVG) {
          var A = { x: 170, y: 28 }, B = { x: 75, y: 185 }, C = { x: 285, y: 185 }, I = { x: 174, y: 132 };
          SVG.polygon(svg, [A, B, C], { fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, I, { stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.line(svg, B, I, { stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.line(svg, C, I, { stroke: '#2563eb', 'stroke-width': 1.8 });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, I, 'I', { x: 12, y: -6 }, '#ea580c');
        },
        options: ['1 : 1 : 1', '7 : 9 : 8', '49 : 81 : 64', '8 : 9 : 7'],
        answer: 1,
        explain: '內心 I 到三邊等距離（高皆為內切圓半徑 r）。同高三角形的面積比等於底邊比，所以 △AIB : △BIC : △AIC ＝ AB : BC : AC ＝ 7 : 9 : 8！'
      },
      {
        q: '【會考精選】如圖，I 為 △ABC 的內心，過 I 作 DE ∥ BC 分別交 AB、AC 於 D、E。若 AB＝10、AC＝12、BC＝14，則 △ADE 的周長為何？',
        draw: function (svg, SVG) {
          var A = { x: 175, y: 26 }, B = { x: 75, y: 185 }, C = { x: 290, y: 185 };
          var D = { x: 112, y: 126 }, E = { x: 247, y: 126 }, I = { x: 178, y: 126 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 2.5 });
          SVG.line(svg, B, I, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.line(svg, C, I, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -14, y: 0 }, '#059669');
          SVG.point(svg, E, 'E', { x: 14, y: 0 }, '#059669');
          SVG.point(svg, I, 'I', { x: 0, y: -12 }, '#ea580c');
        },
        options: ['18', '22', '24', '26'],
        answer: 1,
        explain: '因 DE ∥ BC 且 BI、CI 為角平分線，內錯角相等得 DI ＝ DB、EI ＝ EC。因此 △ADE 周長 ＝ AD＋DI＋IE＋AE ＝ (AD＋DB)＋(AE＋EC) ＝ AB＋AC ＝ 10＋12 ＝ 22！'
      },
      {
        q: '【會考精選】直角 △ABC 的三邊長分別為 5、12、13，若外接圓半徑為 R、內切圓半徑為 r，則 R ＋ r ＝ ？',
        options: ['6.5', '8.5', '9', '10.5'],
        answer: 1,
        explain: '直角三角形外接圓半徑 R ＝ 斜邊÷2 ＝ 13÷2 ＝ 6.5；內切圓半徑 r ＝ (兩股和−斜邊)÷2 ＝ (5＋12−13)÷2 ＝ 2。故 R＋r ＝ 6.5＋2 ＝ 8.5。'
      },
      {
        q: '【會考精選】已知 △ABC 的面積為 60，內切圓半徑 r ＝ 4，則 △ABC 的周長為多少？',
        options: ['15', '24', '30', '45'],
        answer: 2,
        explain: '利用內心面積公式：面積 ＝ ½ × 周長 × r → 60 ＝ ½ × 周長 × 4 → 60 ＝ 2 × 周長 → 周長 ＝ 30。'
      }
    ]
  });
})();
