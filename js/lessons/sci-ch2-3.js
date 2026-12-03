(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;
  var SK = window.ScienceKit;

  window.MathCourse.createLessonApp({
    id: 'sci-ch2-3',
    modes: [
      {
        label: '動畫 1：牛頓第三定律（作用力與反作用力）',
        interactiveHint: '💡 提示：分辨「兩力平衡」與「作用力與反作用力」的最大差異',
        steps: [
          {
            title: '滑板互推：同時出現、大小相等、方向相反',
            speech: '兩個站在滑板上的人互推，甲給乙向右的推力，同時乙也會給甲向左、大小完全相同的反作用力！所以兩個人都會往反方向退開。',
            caption: '<strong>牛頓第三運動定律</strong>：作用力與反作用力<strong>大小相等、方向相反、同時發生且作用在不同物體上，不可抵銷</strong>！',
            formula: 'F<sub>甲對乙</sub> ＝ −F<sub>乙對甲</sub> （作用在不同物體 → 不能抵銷）',
            durationMs: 1800,
            render: function (svg, t) {
              var xA = 330 - 150 * t;
              var xB = 470 + 100 * t;
              SVG.line(svg, { x: 60, y: 340 }, { x: 740, y: 340 }, { stroke: '#475569', 'stroke-width': 3 });
              SK.drawCart(svg, xA, 336, '甲 (40kg)', { color: '#2563eb', w: 78 });
              SK.drawCart(svg, xB, 336, '乙 (60kg)', { color: '#0d9488', w: 86 });
              SK.arrow(svg, { x: xA - 40, y: 265 }, { x: xA - 120, y: 265 }, {
                color: '#ea580c', width: 4, label: '乙推甲 (-F)', labelOffset: { x: 0, y: -16 }
              });
              SK.arrow(svg, { x: xB + 44, y: 265 }, { x: xB + 124, y: 265 }, {
                color: '#dc2626', width: 4, label: '甲推乙 (+F)', labelOffset: { x: 0, y: -16 }
              });
              SVG.badge(svg, 400, 95, '兩力大小永遠相等！但甲較輕 → 甲退比較快 (a甲 > a乙)', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '必考比較：兩力平衡 vs 作用力與反作用力',
            speech: '放在桌上的書本受重力向下，桌面對書本有向上的支撐力，這兩個力都作用在同一本書上，所以叫做兩力平衡，可以抵銷！但書壓桌面與桌撐書，才是作用在不同物體的作用力與反作用力。',
            caption: '判斷口訣：<strong>作用在「同一物體」→ 兩力平衡（可抵銷）</strong>；<strong>作用在「甲、乙兩物體」→ 作用力與反作用力（不可抵銷）</strong>。',
            formula: '平衡力（同物體可抵銷）≠ 作用力與反作用力（異物體不可抵銷）',
            render: function (svg, t) {
              SVG.el('rect', { x: 140, y: 280, width: 520, height: 24, rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }, svg);
              SVG.el('rect', { x: 345, y: 218, width: 110, height: 62, rx: 6, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.5 }, svg);
              SVG.text(svg, 400, 249, '書本', { fill: '#92400e', 'font-size': 16, 'font-weight': 800 });

              // 書本受重力 & 桌撐書
              SK.arrow(svg, { x: 375, y: 249 }, { x: 375, y: 365 }, {
                color: '#2563eb', width: 3.5, label: '重力(地拉書)', labelOffset: { x: -75, y: 25 }
              });
              SK.arrow(svg, { x: 425, y: 249 }, { x: 425, y: 135 }, {
                color: '#059669', width: 3.5, label: '支撐力(桌撐書)', labelOffset: { x: 75, y: -15 }
              });
              // 書壓桌
              SK.arrow(svg, { x: 455, y: 280 }, { x: 455, y: 385 }, {
                color: '#ea580c', width: 3.5, dash: '5 3', label: '書壓桌(與桌撐書互為反作用力)', labelOffset: { x: 115, y: 20 }
              });
              SVG.badge(svg, 210, 95, '地拉書 ＆ 桌撐書 ＝ 平衡力(都在書上)', '#ecfdf5', '#047857');
              SVG.badge(svg, 595, 95, '桌撐書 ＆ 書壓桌 ＝ 作用力/反作用力', '#fff7ed', '#c2410c');
            }
          }
        ]
      },
      {
        label: '動畫 2：圓周運動、向心力與萬有引力',
        interactiveHint: '💡 提示：觀察圓周運動的速度方向（切線）與向心力方向（指向圓心）',
        steps: [
          {
            title: '圓周運動需要持續指向圓心的「向心力」',
            speech: '繞圈圈作圓周運動時，速度方向每一刻都在沿著切線改變，所以它一定是加速度運動！需要一條細繩不斷提供指向圓心的向心力，一旦剪斷繩子，小球就會沿著切線飛出去！',
            caption: '等速率圓周運動：速度大小不變但<strong>方向不斷改變</strong>（屬於<strong>變速度 / 加速度運動</strong>），合力即為指向圓心的<strong>向心力</strong>。',
            formula: '向心力方向：指向圓心 ； 瞬時速度方向：沿圓周切線',
            durationMs: 2400,
            render: function (svg, t) {
              var O = { x: 400, y: 245 }, R = 140;
              SVG.circle(svg, O, R, { stroke: '#cbd5e1', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' });
              SVG.point(svg, O, '圓心 O', { x: 0, y: 22 }, '#334155');
              var ang = -Math.PI / 2 + t * Math.PI * 1.65;
              var ball = { x: O.x + R * Math.cos(ang), y: O.y + R * Math.sin(ang) };
              SVG.line(svg, O, ball, { stroke: '#475569', 'stroke-width': 2.5 });
              // 向心力 (指向圓心)
              var toCenter = Geo.lerp(ball, O, 0.55);
              SK.arrow(svg, ball, toCenter, { color: '#dc2626', width: 4, label: '向心力 F', labelOffset: { x: -30, y: 12 } });
              // 切線速度
              var tx = -Math.sin(ang), ty = Math.cos(ang);
              SK.arrow(svg, ball, { x: ball.x + tx * 85, y: ball.y + ty * 85 }, {
                color: '#2563eb', width: 4, label: '速度 v (切線)', labelOffset: { x: 18, y: -14 }
              });
              SVG.circle(svg, ball, 13, { fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2.5 });
              SVG.badge(svg, 400, 55, '繩子一斷（向心力消失）→ 依慣性沿切線方向直線飛出！', '#fff7ed', '#c2410c');
            }
          },
          {
            title: '萬有引力與星球繞行',
            speech: '任何兩個有質量的物體之間都有互相吸引的萬有引力，距離越遠引力就越小（距離變兩倍、引力變四分之一）。月球能繞地球轉，就是靠萬有引力當作向心力喔！',
            caption: '<strong>萬有引力定律</strong>：引力大小與兩物體<strong>質量乘積成正比</strong>，與<strong>距離平方成反比</strong>（F ∝ Mm / r²）。',
            formula: 'F ＝ G ⋅ M ⋅ m / r² （距離變 2 倍 → 引力變 1/4）',
            render: function (svg, t) {
              var E = { x: 310, y: 250 };
              SVG.circle(svg, { x: E.x, y: E.y }, 155, { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
              SVG.circle(svg, E, 42, { fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 3 });
              SVG.text(svg, E.x, E.y, '地球 M', { fill: '#ffffff', 'font-size': 14, 'font-weight': 800 });

              var ang = t * Math.PI * 2;
              var M = { x: E.x + 155 * Math.cos(ang), y: E.y + 155 * Math.sin(ang) };
              SK.arrow(svg, M, Geo.lerp(M, E, 0.45), { color: '#ea580c', width: 3.5, label: '萬有引力', labelOffset: { x: 0, y: -14 } });
              SVG.circle(svg, M, 16, { fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 });
              SVG.text(svg, M.x, M.y - 26, '月球 m', { fill: '#334155', 'font-size': 13, 'font-weight': 800 });
              SVG.badge(svg, 635, 160, '距離 r 變 2 倍 → F 變 1/4', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 635, 220, '地球吸月球 ＝ 月球吸地球', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '互動實驗：互推滑板與萬有引力計算機',
        interactiveHint: '🖐️ 調整兩人質量比或切斷繩子，觀察運動變化',
        onInit: function (data) {
          data.mA = 40;
          data.mB = 80;
          data.cut = false;
        },
        buildControls: function (panel, data, redraw) {
          SK.createSlider(panel, {
            label: '甲質量：', min: 30, max: 90, step: 10, value: data.mA,
            format: function (v) { return v + ' kg'; },
            onChange: function (v) { data.mA = v; redraw(); }
          });
          SK.createSlider(panel, {
            label: '乙質量：', min: 30, max: 90, step: 10, value: data.mB,
            format: function (v) { return v + ' kg'; },
            onChange: function (v) { data.mB = v; redraw(); }
          });
          SK.createButtonGroup(panel, [
            { label: '圓周繩連著', value: false },
            { label: '✂️ 剪斷圓周繩！', value: true }
          ], data.cut, function (v) {
            data.cut = v;
            redraw();
          });
        },
        steps: [
          {
            title: '觀察質量比與加速度比的反比關係（及斷繩切線飛出）',
            speech: '試著改變甲和乙的體重，看看兩個人互推時誰的加速度比較大；也可以切換右側按鈕模擬剪斷圓周運動的細繩！',
            caption: '左區：甲、乙互推（受力相同，故 <strong>a甲 : a乙 ＝ m乙 : m甲</strong>）；右區：<strong>剪斷細繩</strong>後沿切線飛出。',
            formula: '互推加速度比 a甲 : a乙 ＝ m乙 : m甲',
            render: function (svg, t, data) {
              // 左區：互推對比
              SVG.line(svg, { x: 45, y: 315 }, { x: 410, y: 315 }, { stroke: '#475569', 'stroke-width': 2.5 });
              var ratioA = data.mB / (data.mA + data.mB);
              var ratioB = data.mA / (data.mA + data.mB);
              SK.drawCart(svg, 175 - ratioA * 75, 311, '甲 ' + data.mA + 'kg', { color: '#2563eb', w: 68 });
              SK.drawCart(svg, 275 + ratioB * 75, 311, '乙 ' + data.mB + 'kg', { color: '#0d9488', w: 68 });
              SVG.badge(svg, 225, 95, '推力皆為 F（1:1）', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 225, 375, '加速度比 a甲 : a乙 ＝ ' + data.mB + ' : ' + data.mA, '#ecfdf5', '#047857');

              // 分隔線
              SVG.line(svg, { x: 440, y: 50 }, { x: 440, y: 430 }, { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 5' });

              // 右區：斷繩模擬
              var O = { x: 615, y: 245 }, R = 105;
              SVG.circle(svg, O, R, { stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '5 4' });
              SVG.point(svg, O, 'O', { x: 0, y: 20 }, '#334155');
              var ball = { x: O.x, y: O.y - R };
              if (!data.cut) {
                SVG.line(svg, O, ball, { stroke: '#475569', 'stroke-width': 2.5 });
                SK.arrow(svg, ball, { x: O.x, y: O.y - 40 }, { color: '#dc2626', width: 3.5, label: '向心力', labelOffset: { x: 35, y: 0 } });
                SK.arrow(svg, ball, { x: ball.x + 70, y: ball.y }, { color: '#2563eb', width: 3.5, label: 'v', labelOffset: { x: 0, y: -14 } });
                SVG.circle(svg, ball, 12, { fill: '#0d9488', stroke: '#134e4a', 'stroke-width': 2 });
                SVG.badge(svg, 615, 405, '繩子緊繃：沿圓周繞行', '#ecfdf5', '#047857');
              } else {
                var flown = { x: ball.x + 95, y: ball.y };
                SVG.line(svg, ball, flown, { stroke: '#ea580c', 'stroke-width': 3, 'stroke-dasharray': '5 4' });
                SK.arrow(svg, flown, { x: flown.x + 45, y: flown.y }, { color: '#ea580c', width: 4, label: '切線飛出' });
                SVG.circle(svg, flown, 12, { fill: '#ea580c', stroke: '#9a3412', 'stroke-width': 2 });
                SVG.badge(svg, 615, 405, '剪斷瞬間：沿切線直線飛出！', '#fff7ed', '#c2410c');
              }
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '體重 60 kg 的大人與體重 30 kg 的小孩站在光滑溜冰場上互相推開，當大人推小孩的力為 120 N 時，下列敘述何者正確？',
        options: [
          '小孩推大人的力為 60 N',
          '小孩推大人的力為 120 N，且小孩獲得的加速度是大人的 2 倍',
          '兩人的推力互相抵銷，所以兩人都留在原地',
          '大人的加速度是小孩的 2 倍'
        ],
        answer: 1,
        explain: '作用力與反作用力大小相等（皆為 120 N）且作用在不同人身上不會抵銷！由 a ＝ F/m，推力相同時，小孩質量(30 kg)是大人的 1/2，所以加速度是大人(60 kg)的 2 倍。'
      },
      {
        q: '手握細繩甩動綁著橡皮擦作水平等速率圓周運動，若橡皮擦轉到最北邊且正往「東」移動的瞬間，細繩突然斷裂（忽略重力），橡皮擦會往哪個方向飛去？',
        options: ['往圓心（向南）', '背離圓心（向北）', '沿切線方向（向東）', '原地掉落'],
        answer: 2,
        explain: '細繩斷裂時向心力立刻消失，物體依照牛頓第一運動定律（慣性），會沿著斷裂瞬間的切線速度方向（向東）作直線飛出！'
      },
      {
        q: '兩質點相距 r 時，彼此間的萬有引力大小為 F；若將兩質點之間的距離拉遠變成 3r（質量不變），則萬有引力會變成多少？',
        options: ['F / 3', 'F / 9', '3F', '9F'],
        answer: 1,
        explain: '萬有引力大小與距離的「平方」成反比（F ∝ 1/r²）。距離變為 3 倍時，引力變為原來的 1 / 3² ＝ 1/9 倍，即 F / 9。'
      }
    ]
  });
})();
