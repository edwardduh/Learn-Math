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
        q: '【會考精選】在代數推理中，若 a 為任意整數，則「連續兩個奇數的平方差」 (2a＋3)² − (2a＋1)² 化簡後，一定是下列哪一個數的倍數？',
        options: ['6', '8', '12', '16'],
        answer: 1,
        explain: '展開化簡：(4a²＋12a＋9) − (4a²＋4a＋1) ＝ 8a＋8 ＝ 8(a＋1)。因為 a＋1 為整數，所以結果一定是 8 的倍數！'
      },
      {
        q: '【會考精選】設 n 為大於 1 的整數，將三個連續整數 (n−1)、n、(n＋1) 相乘，其乘積「一定」能被下列哪一個數整除？',
        options: ['4', '6', '8', '9'],
        answer: 1,
        explain: '三個連續整數中，至少會有一個偶數（2 的倍數），而且一定恰好有一個 3 的倍數，因此乘積必定同時有因數 2 與 3，也就是一定能被 6 整除！'
      },
      {
        q: '【會考精選】如圖，以 △ABC 的兩邊 AB、AC 向外各作正三角形 △ABD 與 △ACE，連接 BE 與 CD。欲證明 BE ＝ CD，可利用下列哪一組全等性質？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 100 }, B = { x: 130, y: 180 }, C = { x: 240, y: 180 };
          var D = { x: 86, y: 95 }, E = { x: 280, y: 88 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.08)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.polygon(svg, [A, B, D], { fill: 'rgba(5,150,105,0.08)', stroke: '#059669', 'stroke-width': 1.8 });
          SVG.polygon(svg, [A, C, E], { fill: 'rgba(5,150,105,0.08)', stroke: '#059669', 'stroke-width': 1.8 });
          SVG.line(svg, B, E, { stroke: '#ea580c', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
          SVG.line(svg, C, D, { stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
          SVG.point(svg, A, 'A', { x: 0, y: -14 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 12 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 12 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: -12, y: -4 }, '#059669');
          SVG.point(svg, E, 'E', { x: 12, y: -4 }, '#059669');
        },
        options: ['△DAC ≅ △BAE (SAS)', '△ABD ≅ △ACE (SSS)', '△DAC ≅ △BAE (ASA)', '△ABC ≅ △ADE (SAS)'],
        answer: 0,
        explain: '由正三角形性質得 AD＝AB、AC＝AE，且 ∠DAC ＝ 60°＋∠BAC ＝ ∠BAE，故 △DAC ≅ △BAE (SAS 全等)，因此對應邊 CD ＝ BE！'
      },
      {
        q: '【會考精選】如圖，長方形 ABCD 中，AB＝6，BC＝8。將 △BCD 沿對角線 BD 摺疊至 △BC\'D，若 BC\' 交 AD 於 E，則 ED ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 90, y: 65 }, B = { x: 90, y: 175 }, C = { x: 260, y: 175 }, D = { x: 260, y: 65 };
          var E = { x: 145, y: 65 }, Cp = { x: 185, y: 24 };
          SVG.polygon(svg, [A, B, C, D], { fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.polygon(svg, [B, D, Cp], { fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb', 'stroke-width': 2 });
          SVG.line(svg, A, D, { stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, A, B, { stroke: '#1e293b', 'stroke-width': 2 });
          SVG.point(svg, A, 'A', { x: -12, y: -6 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, D, 'D', { x: 12, y: -6 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: -10, y: -12 }, '#ea580c');
          SVG.point(svg, Cp, "C'", { x: 12, y: -6 }, '#2563eb');
        },
        options: ['5', '25/4', '6', '20/3'],
        answer: 1,
        explain: '由摺疊與平行內錯角得 ∠EBD＝∠DBC＝∠EDB，故 EB＝ED。設 ED＝x，則 AE＝8−x。在直角 △ABE 中由畢氏定理：6²＋(8−x)² ＝ x² → 36＋64−16x＋x² ＝ x² → 16x ＝ 100 → x ＝ 25/4。'
      },
      {
        q: '【會考精選】如圖，等腰 △ABC 中，AB＝AC＝10，且 △ABC 面積為 40。若 P 為底邊 BC 上任一點，PE ⊥ AB、PF ⊥ AC，則 PE ＋ PF ＝ ？',
        draw: function (svg, SVG) {
          var A = { x: 180, y: 28 }, B = { x: 95, y: 185 }, C = { x: 265, y: 185 }, P = { x: 150, y: 185 };
          var E = { x: 120, y: 138 }, F = { x: 224, y: 110 };
          SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
          SVG.line(svg, P, E, { stroke: '#ea580c', 'stroke-width': 2 });
          SVG.line(svg, P, F, { stroke: '#059669', 'stroke-width': 2 });
          SVG.line(svg, A, P, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
          SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
          SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
          SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
          SVG.point(svg, P, 'P', { x: 0, y: 14 }, '#1e293b');
          SVG.point(svg, E, 'E', { x: -12, y: -4 }, '#ea580c');
          SVG.point(svg, F, 'F', { x: 12, y: -4 }, '#059669');
        },
        options: ['4', '6', '8', '10'],
        answer: 2,
        explain: '連接輔助線 AP，把面積拆成兩塊：△ABC ＝ △ABP ＋ △ACP ＝ ½×10×PE ＋ ½×10×PF ＝ 5(PE＋PF) ＝ 40，因此 PE ＋ PF ＝ 8！'
      }
    ]
  });
})();
