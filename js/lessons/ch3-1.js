(function () {
  var SVG = window.MathCourse.SVG;
  var Geo = window.MathCourse.Geo;

  window.MathCourse.createLessonApp({
    id: 'ch3-1',
    modes: [
      {
        label: '動畫 1：幾何證明三部曲',
        interactiveHint: '💡 點擊「播放教學」看如何拆解幾何證明題',
        steps: [
          {
            title: '認識證明的結構：已知 → 求證 → 證明',
            speech: '做幾何證明就像當偵探！第一步要找出題目給的線索「已知」，第二步看清楚目標「求證」，第三步再用全等或相似性質把邏輯串起來！',
            caption: '幾何證明的標準流程：<strong>① 已知條件</strong> → <strong>② 求證目標</strong> → <strong>③ 推理證明</strong>。',
            formula: '例題：已知 AB＝AC，AD 平分 ∠BAC，求證 BD＝CD',
            render: function (svg, t) {
              var A = { x: 400, y: 75 }, B = { x: 210, y: 400 }, C = { x: 590, y: 400 }, D = { x: 400, y: 400 };
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              SVG.line(svg, A, D, { stroke: '#7c3aed', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
              SVG.point(svg, D, 'D', { x: 0, y: 18 }, '#7c3aed');
              SVG.badge(svg, 400, 44, '偵探任務：證明 BD ＝ CD', '#eff6ff', '#1d4ed8');
            }
          },
          {
            title: '步驟一：標記「已知」線索（SAS 條件）',
            speech: '題目告訴我們 AB 等於 AC，而且 AD 平分頂角，所以 ∠1 等於 ∠2。再加上中間的 AD 是兩個三角形共用的邊，三個線索集齊了！',
            caption: '在圖上標出線索：<strong>AB ＝ AC (S)</strong>、<strong>∠1 ＝ ∠2 (A)</strong>、<strong>AD ＝ AD 共用邊 (S)</strong>。',
            formula: '線索集齊：S（AB=AC）、A（∠1=∠2）、S（AD=AD）',
            render: function (svg, t) {
              var A = { x: 400, y: 75 }, B = { x: 210, y: 400 }, C = { x: 590, y: 400 }, D = { x: 400, y: 400 };
              SVG.polygon(svg, [A, B, C], { fill: 'rgba(37, 99, 235, 0.06)', stroke: '#1e293b', 'stroke-width': 2.5 });
              SVG.line(svg, A, B, { stroke: '#2563eb', 'stroke-width': 5 });
              SVG.line(svg, A, C, { stroke: '#2563eb', 'stroke-width': 5 });
              SVG.line(svg, A, D, { stroke: '#059669', 'stroke-width': 4 });
              SVG.angleArc(svg, A, B, D, 34, '#ea580c', 'rgba(234,88,12,0.25)');
              SVG.angleArc(svg, A, D, C, 34, '#ea580c', 'rgba(234,88,12,0.25)');
              SVG.text(svg, 378, 145, '∠1', { fill: '#c2410c', 'font-size': 15 });
              SVG.text(svg, 422, 145, '∠2', { fill: '#c2410c', 'font-size': 15 });
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
              SVG.point(svg, D, 'D', { x: 0, y: 18 }, '#059669');
              SVG.badge(svg, 150, 75, 'S: AB = AC', '#eff6ff', '#1d4ed8');
              SVG.badge(svg, 150, 112, 'A: ∠1 = ∠2', '#fff7ed', '#c2410c');
              SVG.badge(svg, 150, 149, 'S: AD = AD (共用)', '#ecfdf5', '#047857');
            }
          },
          {
            title: '步驟二：完成 SAS 全等 → 推得結論',
            speech: '因為符合 SAS 全等性質，左邊的 △ABD 全等於右邊的 △ACD，所以對應邊 BD 就等於 CD，證明完成！',
            caption: '由 <strong>SAS 全等</strong>得 △ABD ≅ △ACD，因此對應邊 <strong>BD ＝ CD</strong>（得證！）。',
            formula: '△ABD ≅ △ACD (SAS) ⇒ BD ＝ CD',
            render: function (svg, t) {
              var A = { x: 400, y: 75 }, B = { x: 210, y: 400 }, C = { x: 590, y: 400 }, D = { x: 400, y: 400 };
              SVG.polygon(svg, [A, B, D], { fill: 'rgba(37, 99, 235, ' + (0.18 * t) + ')', stroke: '#2563eb', 'stroke-width': 2.5 });
              SVG.polygon(svg, [A, D, C], { fill: 'rgba(234, 88, 12, ' + (0.18 * t) + ')', stroke: '#ea580c', 'stroke-width': 2.5 });
              SVG.line(svg, B, D, { stroke: '#059669', 'stroke-width': 5 });
              SVG.line(svg, D, C, { stroke: '#059669', 'stroke-width': 5 });
              SVG.point(svg, A, 'A', { x: 0, y: -16 }, '#1e293b');
              SVG.point(svg, B, 'B', { x: -16, y: 12 }, '#1e293b');
              SVG.point(svg, C, 'C', { x: 16, y: 12 }, '#1e293b');
              SVG.point(svg, D, 'D', { x: 0, y: 18 }, '#059669');
              SVG.badge(svg, 400, 44, '✓ △ABD ≅ △ACD (SAS) ⇒ BD ＝ CD', '#ecfdf5', '#047857');
            }
          }
        ]
      },
      {
        label: '動畫 2：圖解代數證明（奇數與偶數）',
        interactiveHint: '💡 用積木方塊看懂「兩個奇數相加必為偶數」',
        steps: [
          {
            title: '為什麼奇數可以寫成 2n + 1？',
            speech: '在代數證明裡，偶數是 2 的倍數，可以寫成 2a，代表每一排都有兩個積木剛好配對；而奇數則是 2a 加 1，永遠會多出一個單獨的積木！',
            caption: '偶數 ＝ <strong>2k</strong>（剛好兩兩配對）；奇數 ＝ <strong>2k + 1</strong>（永遠多出 1 塊）。',
            formula: '設兩奇數為 2a＋1 與 2b＋1（a, b 為整數）',
            render: function (svg, t) {
              SVG.badge(svg, 220, 65, '奇數 A = 2a + 1', '#eff6ff', '#1d4ed8');
              for (var i = 0; i < 3; i++) {
                SVG.el('rect', { x: 120 + i * 52, y: 120, width: 44, height: 44, rx: 6, fill: '#3b82f6' }, svg);
                SVG.el('rect', { x: 120 + i * 52, y: 170, width: 44, height: 44, rx: 6, fill: '#3b82f6' }, svg);
              }
              SVG.el('rect', { x: 120 + 3 * 52, y: 145, width: 44, height: 44, rx: 6, fill: '#f59e0b' }, svg);

              SVG.badge(svg, 560, 65, '奇數 B = 2b + 1', '#fff7ed', '#c2410c');
              for (var j = 0; j < 2; j++) {
                SVG.el('rect', { x: 480 + j * 52, y: 120, width: 44, height: 44, rx: 6, fill: '#ea580c' }, svg);
                SVG.el('rect', { x: 480 + j * 52, y: 170, width: 44, height: 44, rx: 6, fill: '#ea580c' }, svg);
              }
              SVG.el('rect', { x: 480 + 2 * 52, y: 145, width: 44, height: 44, rx: 6, fill: '#f59e0b' }, svg);
            }
          },
          {
            title: '把兩個單獨的「1」合在一起配對！',
            speech: '當兩個奇數相加時，左邊多出來的 1 塊，剛好跟右邊多出來的 1 塊湊成一對！所以總和可以提出公因數 2，變成 2 乘以 (a+b+1)，證明一定是偶數！',
            caption: '(2a + 1) + (2b + 1) ＝ 2a + 2b + 2 ＝ <strong>2(a + b + 1)</strong>，必為 2 的倍數（偶數）！',
            formula: '(2a＋1) ＋ (2b＋1) ＝ 2(a＋b＋1) ＝ 偶數',
            render: function (svg, t) {
              SVG.badge(svg, 400, 55, '兩奇數相加：兩塊落單的「+1」成功配對！', '#ecfdf5', '#047857');
              for (var i = 0; i < 5; i++) {
                var color = i < 3 ? '#3b82f6' : '#ea580c';
                SVG.el('rect', { x: 180 + i * 54, y: 160, width: 46, height: 46, rx: 6, fill: color }, svg);
                SVG.el('rect', { x: 180 + i * 54, y: 214, width: 46, height: 46, rx: 6, fill: color }, svg);
              }
              var targetX = 180 + 5 * 54;
              var y1 = 160 + (1 - t) * -40;
              var y2 = 214 + (1 - t) * 40;
              SVG.el('rect', { x: targetX, y: y1, width: 46, height: 46, rx: 6, fill: '#10b981' }, svg);
              SVG.el('rect', { x: targetX, y: y2, width: 46, height: 46, rx: 6, fill: '#10b981' }, svg);
              SVG.text(svg, 400, 340, '全部兩兩配對整齊 ＝ 2(a + b + 1)', { fill: '#047857', 'font-size': 20 });
            }
          }
        ]
      }
    ],
    quiz: [
      {
        q: '在代數推理證明中，若 n 為整數，下列哪一個式子「一定」代表奇數？',
        options: ['2n', 'n + 1', '2n + 1', '3n'],
        answer: 2,
        explain: '2n 一定是 2 的倍數（偶數），偶數再加 1（2n + 1）就永遠是奇數！而 n+1 或 3n 會隨著 n 是奇數或偶數而改變。'
      },
      {
        q: '若 a、b 皆為奇數，下列哪一個算式的結果「一定」是奇數？',
        options: ['a + b', 'a − b', 'a × b', '2a + 2b'],
        answer: 2,
        explain: '設 a＝2m+1，b＝2n+1。相乘 a×b ＝ (2m+1)(2n+1) ＝ 4mn + 2m + 2n + 1 ＝ 2(2mn+m+n) + 1，所以奇數 × 奇數 必為奇數！'
      },
      {
        q: '已知 △ABC 中，AB ＝ AC，AD 平分 ∠BAC 交 BC 於 D。欲證明 △ABD ≅ △ACD，最適合用哪一個全等性質？',
        options: ['SSS', 'SAS', 'ASA', 'AAS'],
        answer: 1,
        explain: '已知 AB＝AC (S)、∠BAD＝∠CAD (A)，加上共用邊 AD＝AD (S)，剛好符合兩邊及其夾角相等的 SAS 全等性質！'
      },
      {
        q: '進行幾何證明時，下列哪一個步驟順序是正確的？',
        options: ['先寫結論再找已知', '先看已知條件 → 確認求證目標 → 邏輯推理', '直接用尺量圖形大小當作證明', '只舉一個數字例子就代表全部成立'],
        answer: 1,
        explain: '幾何證明必須從「已知條件」出發，利用公理、定義或全等／相似性質進行嚴謹的邏輯推理，才能推得「求證目標」（不能只靠量測或舉單一特例）。'
      }
    ]
  });
})();
