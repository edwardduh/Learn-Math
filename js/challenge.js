/* ==========================================================================
   綜合會考挑戰：10 題歷屆國中教育會考跨單元壓軸精選
   皆整合兩個以上九上核心觀念，附帶精準幾何 SVG 圖形與詳解
   ========================================================================== */
(function () {
  'use strict';

  var challenges = [
    {
      year: '113年國中教育會考 第22題',
      topics: '重心面積三等分 ＋ 同底等高判別平行',
      q: '如圖，△ABC 內部有一點 D，且 △DAB、△DBC、△DCA 的面積分別為 5、4、3。若 △ABC 的重心為 G，則下列敘述何者正確？',
      draw: function (svg, SVG) {
        var A = { x: 165, y: 24 }, B = { x: 65, y: 188 }, C = { x: 295, y: 188 };
        // 面積比 5:4:3 -> D 的重心座標權重 (DBC:DCA:DAB) = (4:3:5)/12
        var D = {
          x: (4 * A.x + 3 * B.x + 5 * C.x) / 12,
          y: (4 * A.y + 3 * B.y + 5 * C.y) / 12
        };
        var G = {
          x: (A.x + B.x + C.x) / 3,
          y: (A.y + B.y + C.y) / 3
        };
        SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, D, A, { stroke: '#64748b', 'stroke-width': 1.5 });
        SVG.line(svg, D, B, { stroke: '#64748b', 'stroke-width': 1.5 });
        SVG.line(svg, D, C, { stroke: '#64748b', 'stroke-width': 1.5 });
        SVG.line(svg, D, G, { stroke: '#059669', 'stroke-width': 2, 'stroke-dasharray': '4 3' });
        SVG.text(svg, 128, 125, '5', { fill: '#2563eb', 'font-size': 14 });
        SVG.text(svg, 190, 166, '4', { fill: '#ea580c', 'font-size': 14 });
        SVG.text(svg, 215, 110, '3', { fill: '#7c3aed', 'font-size': 14 });
        SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: 14, y: -6 }, '#ea580c');
        SVG.point(svg, G, 'G', { x: -14, y: -6 }, '#059669');
      },
      options: [
        '△GBC 與 △DBC 的面積相同，且 DG 與 BC 平行',
        '△GBC 與 △DBC 的面積相同，且 DG 與 BC 不平行',
        '△GCA 與 △DCA 的面積相同，且 DG 與 AC 平行',
        '△GCA 與 △DCA 的面積相同，且 DG 與 AC 不平行'
      ],
      answer: 0,
      explain: '△ABC 總面積 ＝ 5 ＋ 4 ＋ 3 ＝ 12。由重心性質，△GBC ＝ △GCA ＝ △GAB ＝ 12 ÷ 3 ＝ 4。因為 △GBC 面積(4) ＝ △DBC 面積(4)，且兩者共用底邊 BC，故兩三角形對 BC 的高相等，因此 DG ∥ BC！'
    },
    {
      year: '112年國中教育會考 第22題',
      topics: '正方形性質 ＋ 同高面積比 ＋ 平行線截比例',
      q: '如圖，正方形 ABCD 與 △EBC 中，AD 分別與 EB、EC 相交於 F 點、G 點。若 △EBG 的面積為 6，正方形 ABCD 的面積為 16，則 FG 與 BC 的長度比為何？',
      draw: function (svg, SVG) {
        var A = { x: 110, y: 98 }, D = { x: 222, y: 98 }, B = { x: 110, y: 204 }, C = { x: 222, y: 204 };
        // 比例 h : (h+4) = 3 : 7 => h = 3/4 * 106 ≈ 79.5
        var E = { x: 152, y: 20 };
        var t = 78 / 184;
        var F = { x: E.x + (B.x - E.x) * t, y: 98 };
        var G = { x: E.x + (C.x - E.x) * t, y: 98 };
        SVG.polygon(svg, [A, D, C, B], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.polygon(svg, [E, B, G], { fill: 'rgba(234,88,12,0.16)', stroke: '#ea580c', 'stroke-width': 1.8 });
        SVG.line(svg, E, C, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, E, B, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, F, G, { stroke: '#059669', 'stroke-width': 3 });
        SVG.point(svg, E, 'E', { x: 0, y: -11 }, '#1e293b');
        SVG.point(svg, A, 'A', { x: -12, y: -4 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: 12, y: -4 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, F, 'F', { x: -8, y: -12 }, '#059669');
        SVG.point(svg, G, 'G', { x: 10, y: -12 }, '#059669');
      },
      options: ['3 : 5', '3 : 6', '3 : 7', '3 : 8'],
      answer: 2,
      explain: '正方形邊長 ＝ √16 ＝ 4。因 AD ∥ BC，△GBC 以 BC(＝4) 為底、高為正方形邊長 4，故 △GBC 面積 ＝ ½×4×4 ＝ 8。觀察 △EBG 與 △GBC 同高（共頂點 B，底邊 EG、GC 在 EC 上），所以 EG : GC ＝ 面積比 ＝ 6 : 8 ＝ 3 : 4。因此 EG : EC ＝ 3 : 7，由 △EFG ∼ △EBC 得 FG : BC ＝ 3 : 7！'
    },
    {
      year: '112年國中教育會考 第19題',
      topics: '直徑與圓周角 ＋ 摺疊對稱 ＋ 弧度計算',
      q: '如圖為一圓形紙片，A、B、C 為圓周上三點，其中 AC 為直徑。今以 AB 為摺線將紙片向右摺後，紙片蓋住部分的 AC，而弧 AB 上與 AC 重疊的點為 D。若 弧BC ＝ 35°，則 弧AD 的度數為何？',
      draw: function (svg, SVG) {
        var O = { x: 180, y: 112 }, r = 82;
        var A = { x: O.x - r, y: O.y }, C = { x: O.x + r, y: O.y };
        var radB = (35 * Math.PI) / 180;
        var B = { x: O.x + r * Math.cos(radB), y: O.y + r * Math.sin(radB) };
        var radD = (70 * Math.PI) / 180;
        var D = { x: O.x + r * Math.cos(radD), y: O.y + r * Math.sin(radD) };
        // 摺疊後 D 落於 AC 上的對應點 D' (AD' = AD)
        var adLen = Math.hypot(D.x - A.x, D.y - A.y);
        var Dp = { x: A.x + adLen, y: O.y };
        SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
        SVG.line(svg, A, C, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, A, B, { stroke: '#ea580c', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' });
        SVG.line(svg, A, D, { stroke: '#059669', 'stroke-width': 1.8 });
        SVG.point(svg, A, 'A', { x: -13, y: 0 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 13, y: 0 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: 13, y: 8 }, '#ea580c');
        SVG.point(svg, D, 'D', { x: 6, y: 14 }, '#059669');
        SVG.point(svg, Dp, "D'(摺疊落點)", { x: 0, y: -14 }, '#7c3aed');
      },
      options: ['105°', '110°', '120°', '145°'],
      answer: 1,
      explain: '因 AC 為直徑，半圓弧 ABC ＝ 180°，故 弧AB ＝ 180° − 35° ＝ 145°。圓周角 ∠CAB ＝ ½ 弧BC ＝ 17.5°。沿 AB 將弧 AB 摺疊後，點 D 落在 AC 上（設為 D\'），由對稱性質得 ∠DAB ＝ ∠D\'AB ＝ 17.5°。圓周角 ∠DAB 所對為 弧BD，故 弧BD ＝ 2 × 17.5° ＝ 35°，因此 弧AD ＝ 145° − 35° ＝ 110°！'
    },
    {
      year: '111年國中教育會考 第20題',
      topics: '正三角形 ＋ 摺紙全等 ＋ 對頂角 AA 相似',
      q: '如圖，正三角形紙片 ABC 中，D 在 AB 上、E 在 BC 上。以 DE 為摺線將 B 點往右摺後，BD、BE 分別與 AC 交於 F、G。若 AD＝10，AF＝16，DF＝14，BF＝8，則 CG ＝ ？',
      draw: function (svg, SVG) {
        var A = { x: 75, y: 186 }, C = { x: 255, y: 186 }, Btop = { x: 165, y: 30 };
        var D = { x: 103, y: 137 }, E = { x: 205, y: 99 }, Bp = { x: 280, y: 135 };
        var F = { x: 158, y: 186 }, G = { x: 208, y: 186 };
        SVG.polygon(svg, [A, Btop, C], { fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
        SVG.line(svg, A, C, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, A, D, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, E, C, { stroke: '#1e293b', 'stroke-width': 2 });
        SVG.polygon(svg, [D, Bp, E], { fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb', 'stroke-width': 2 });
        SVG.line(svg, D, E, { stroke: '#ea580c', 'stroke-width': 2 });
        SVG.point(svg, A, 'A', { x: -12, y: 8 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 8 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: -12, y: -4 }, '#ea580c');
        SVG.point(svg, E, 'E', { x: 12, y: -8 }, '#ea580c');
        SVG.point(svg, F, 'F', { x: -4, y: 14 }, '#2563eb');
        SVG.point(svg, G, 'G', { x: 4, y: 14 }, '#2563eb');
        SVG.point(svg, Bp, 'B(摺後)', { x: 18, y: 0 }, '#2563eb');
      },
      options: ['7', '8', '9', '10'],
      answer: 2,
      explain: '摺疊後長度不變，故原 DB ＝ DF＋FB ＝ 14＋8 ＝ 22，正三角形邊長 AB ＝ AC ＝ 10＋22 ＝ 32，因此 FC ＝ 32 − 16 ＝ 16。接著看 △ADF 與 △BGF：因 ∠A ＝ ∠B ＝ 60° 且對頂角 ∠AFD ＝ ∠BFG，故 △ADF ∼ △BGF (AA 相似)。由對應邊比例 DF : GF ＝ AF : BF → 14 : GF ＝ 16 : 8 → GF ＝ 7，所以 CG ＝ 16 − 7 ＝ 9！'
    },
    {
      year: '110年國中教育會考 第26題',
      topics: '內心性質 ＋ 等腰三線合一 ＋ 角平分線比例 ＋ 相似截距',
      q: '如圖，I 為 △ABC 的內心，有一直線通過 I 點且分別與 AB、AC 相交於 D、E 點。若 AD＝DE＝5，AE＝6，則 I 點到 BC 的距離為何？',
      draw: function (svg, SVG, Geo) {
        var A = { x: 180, y: 24 }, B = { x: 65, y: 192 }, C = { x: 295, y: 192 };
        var I = Geo.incenter(A, B, C);
        // 讓 D 在 AB 上，且直線 DI 與 AC 相交於 E
        var D = Geo.lerp(A, B, 0.44);
        // 求射線 DI 與線段 AC 的交點 E
        var dx1 = I.x - D.x, dy1 = I.y - D.y;
        var dx2 = C.x - A.x, dy2 = C.y - A.y;
        var denom = dx1 * dy2 - dy1 * dx2;
        var u = ((A.x - D.x) * dy1 - (A.y - D.y) * dx1) / denom;
        var E = { x: A.x + u * dx2, y: A.y + u * dy2 };
        SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, D, E, { stroke: '#059669', 'stroke-width': 2.2 });
        SVG.line(svg, A, I, { stroke: '#ea580c', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' });
        SVG.line(svg, I, { x: I.x, y: 192 }, { stroke: '#7c3aed', 'stroke-width': 2 });
        SVG.rightAngle(svg, { x: I.x, y: 192 }, I, C, 9, '#7c3aed');
        SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: -14, y: -2 }, '#059669');
        SVG.point(svg, E, 'E', { x: 14, y: -2 }, '#059669');
        SVG.point(svg, I, 'I', { x: -12, y: -12 }, '#ea580c');
      },
      options: ['24/11', '30/11', '2', '3'],
      answer: 0,
      explain: '① △ADE 中 AD＝DE＝5、AE＝6，作高 DP ⊥ AE，得 AP＝3，由畢氏定理得高 DP ＝ 4。② 因 I 為內心，AI 平分 ∠DAE，由內角平分線性質得 ID : IE ＝ AD : AE ＝ 5 : 6。③ I 到 BC 的距離即內切圓半徑 r（亦等於 I 到 AC 即 AE 的距離）。利用垂直線平行 (IQ ∥ DP)，△IEQ ∼ △DEP，故 r : DP ＝ IE : DE → r : 4 ＝ 6 : (5＋6) → r ＝ 24/11！'
    },
    {
      year: '110年國中教育會考 第17題',
      topics: '圓切線與弦切角 ＋ 平行線內錯角 ＋ 圓周角與弧',
      q: '如圖，梯形 ABCD 中，AD ∥ BC，有一圓 O 通過 A、B、C 三點，且 AD 與圓 O 相切於 A 點。若 ∠B ＝ 58°，則 弧BC 的度數為何？',
      draw: function (svg, SVG) {
        var O = { x: 155, y: 118 }, r = 74;
        var A = { x: O.x, y: O.y - r };
        var bRad = (154 * Math.PI) / 180, cRad = (26 * Math.PI) / 180;
        var B = { x: O.x + r * Math.cos(bRad), y: O.y + r * Math.sin(bRad) };
        var C = { x: O.x + r * Math.cos(cRad), y: O.y + r * Math.sin(cRad) };
        var D = { x: 280, y: A.y };
        SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.05)', stroke: '#2563eb', 'stroke-width': 2 });
        SVG.polygon(svg, [A, D, C, B], { fill: 'rgba(234,88,12,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.line(svg, A, C, { stroke: '#059669', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' });
        SVG.point(svg, O, 'O', { x: 0, y: -12 }, '#2563eb');
        SVG.point(svg, A, 'A', { x: -10, y: -12 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -14, y: 8 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: 12, y: -10 }, '#1e293b');
      },
      options: ['116°', '120°', '122°', '128°'],
      answer: 3,
      explain: '連接弦 AC。因 AD 切圓 O 於 A，弦切角 ∠DAC 與圓周角 ∠B 皆對應 弧AC，故 ∠DAC ＝ ∠B ＝ 58°。又因 AD ∥ BC，內錯角 ∠ACB ＝ ∠DAC ＝ 58°。在 △ABC 中，∠BAC ＝ 180° − 58° − 58° ＝ 64°。因為 ∠BAC 是對著 弧BC 的圓周角，所以 弧BC ＝ 2 × 64° ＝ 128°！'
    },
    {
      year: '109年國中教育會考 第24題',
      topics: '平行線截比例 ＋ 相似形面積比與平方根估計',
      q: '如圖，△ABC 紙片中，D、E 將 AB 分成三等分，F 為 DE 中點。若從 AB 上一點 P 沿著平行 BC 的方向剪開後，剪下的小三角形（含頂點 A）面積為 △ABC 的 ⅓，則 P 點位於何處？',
      draw: function (svg, SVG) {
        var A = { x: 180, y: 22 }, B = { x: 75, y: 196 }, C = { x: 285, y: 196 };
        var D = { x: 145, y: 80 }, E = { x: 110, y: 138 }, F = { x: 127.5, y: 109 };
        var P = { x: 119.5, y: 122.4 }; // 1/sqrt(3) ≈ 0.577
        var Q = { x: 240.5, y: 122.4 };
        SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.polygon(svg, [A, P, Q], { fill: 'rgba(234,88,12,0.12)', stroke: '#ea580c', 'stroke-width': 2, 'stroke-dasharray': '5 3' });
        SVG.point(svg, A, 'A', { x: 0, y: -11 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: -14, y: -2 }, '#2563eb');
        SVG.point(svg, F, 'F', { x: -14, y: -2 }, '#2563eb');
        SVG.point(svg, E, 'E', { x: -14, y: 2 }, '#2563eb');
        SVG.point(svg, P, 'P?', { x: 16, y: -6 }, '#ea580c');
      },
      options: [
        '與 D 點重合',
        '與 E 點重合',
        '在 DF 上（不與 D、F 重合）',
        '在 FE 上（不與 F、E 重合）'
      ],
      answer: 3,
      explain: '因剪開線平行 BC，小三角形與 △ABC 相似。面積比 ＝ 1 : 3，故邊長比 AP : AB ＝ 1 : √3 ≈ 1 : 1.732 ≈ 0.577。比較各分點比例：AD/AB ＝ 1/3 ≈ 0.333，AF/AB ＝ 1/2 ＝ 0.5，AE/AB ＝ 2/3 ≈ 0.667。因為 0.5 ＜ 0.577 ＜ 0.667，所以 P 點落在 FE 之間（不與 F、E 重合）！'
    },
    {
      year: '108年國中教育會考 第24題',
      topics: '半圓與等弧性質 ＋ 鈍角圓周角反推弧度位置',
      q: '如圖，A、B、C、D 四點在圓 O 上，其中 弧AD ＝ 180°，且 弧AB ＝ 弧BD，弧BC ＝ 弧CD。若在 弧AB 上取一點 P，在 弧BD 上取一點 Q，使得 ∠APQ ＝ 130°，則 Q 點位置為何？',
      draw: function (svg, SVG) {
        var O = { x: 180, y: 112 }, r = 80;
        var A = { x: 100, y: 112 }, D = { x: 260, y: 112 }, B = { x: 180, y: 32 };
        var C = { x: 180 + r * Math.cos(-Math.PI / 4), y: 112 + r * Math.sin(-Math.PI / 4) };
        var P = { x: 180 + r * Math.cos((-135 * Math.PI) / 180), y: 112 + r * Math.sin((-135 * Math.PI) / 180) };
        var Q = { x: 180 + r * Math.cos((-80 * Math.PI) / 180), y: 112 + r * Math.sin((-80 * Math.PI) / 180) };
        SVG.circle(svg, O, r, { fill: 'rgba(37,99,235,0.04)', stroke: '#2563eb', 'stroke-width': 2 });
        SVG.line(svg, A, D, { stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
        SVG.line(svg, P, A, { stroke: '#ea580c', 'stroke-width': 2.2 });
        SVG.line(svg, P, Q, { stroke: '#ea580c', 'stroke-width': 2.2 });
        SVG.point(svg, A, 'A', { x: -13, y: 0 }, '#1e293b');
        SVG.point(svg, D, 'D', { x: 13, y: 0 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -10, y: -12 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 13, y: -8 }, '#1e293b');
        SVG.point(svg, P, 'P', { x: -12, y: -10 }, '#ea580c');
        SVG.point(svg, Q, 'Q?', { x: 10, y: -12 }, '#059669');
      },
      options: [
        'Q 在 弧BC 上，且 弧BQ ＞ 弧QC',
        'Q 在 弧BC 上，且 弧BQ ＜ 弧QC',
        'Q 在 弧CD 上，且 弧DQ ＞ 弧QC',
        'Q 在 弧CD 上，且 弧DQ ＜ 弧QC'
      ],
      answer: 1,
      explain: '因上半圓 弧AD ＝ 180° 且 弧AB ＝ 弧BD，故 弧AB ＝ 弧BD ＝ 90°；又 弧BC ＝ 弧CD，故 弧BC ＝ 弧CD ＝ 45°。圓周角 ∠APQ ＝ 130° 所對的「優弧 ADQ」度數為 2 × 130° ＝ 260°。扣掉下半圓 弧AD(180°)，得 弧DQ ＝ 260° − 180° ＝ 80°。因為 45° ＜ 80° ＜ 90°，Q 落在 弧BC 上！且 弧QC ＝ 80° − 45° ＝ 35°，弧BQ ＝ 45° − 35° ＝ 10°，故 弧BQ ＜ 弧QC！'
    },
    {
      year: '106年國中教育會考 第18題',
      topics: '三角形外心等距性質 ＋ 正方形邊長與對角線推理',
      q: '如圖，O 為銳角 △ABC 的外心，四邊形 OCDE 為正方形，其中 E 點在 △ABC 的外部。判斷下列敘述何者正確？',
      draw: function (svg, SVG, Geo) {
        var A = { x: 155, y: 30 }, B = { x: 75, y: 175 }, C = { x: 222, y: 168 };
        var O = Geo.circumcenter(A, B, C);
        var vx = C.x - O.x, vy = C.y - O.y;
        // 逆時針轉 90 度 (螢幕座標: (vy, -vx)) 使 E 在 △ABC 外部
        var E = { x: O.x + vy, y: O.y - vx };
        var D = { x: C.x + vy, y: C.y - vx };
        SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.06)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.polygon(svg, [O, C, D, E], { fill: 'rgba(5,150,105,0.1)', stroke: '#059669', 'stroke-width': 2 });
        SVG.point(svg, O, 'O', { x: -12, y: 0 }, '#ea580c');
        SVG.point(svg, A, 'A', { x: 0, y: -12 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: -12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: 0, y: 14 }, '#1e293b');
        SVG.point(svg, E, 'E', { x: 4, y: -12 }, '#059669');
        SVG.point(svg, D, 'D', { x: 12, y: 4 }, '#059669');
      },
      options: [
        'O 是 △AEB 的外心，O 是 △AED 的外心',
        'O 是 △AEB 的外心，O 不是 △AED 的外心',
        'O 不是 △AEB 的外心，O 是 △AED 的外心',
        'O 不是 △AEB 的外心，O 不是 △AED 的外心'
      ],
      answer: 1,
      explain: '因為 O 是 △ABC 的外心，所以 OA ＝ OB ＝ OC。又因為 OCDE 是正方形，邊長 OC ＝ OE，但對角線 OD ＝ √2 OC ≠ OC。因此：OA ＝ OB ＝ OE（O 到 △AEB 三頂點等距 → O 是 △AEB 外心）；但 OD ≠ OA（O 到 △AED 三頂點不等距 → O 不是 △AED 外心）！'
    },
    {
      year: '103年國中教育會考 第21題',
      topics: '重心面積三等分 ＋ 圓與直線相切／相交距離比較',
      q: '如圖，G 為 △ABC 的重心。若圓 G 分別與 AC、BC 相切，且與 AB 相交於兩點，則關於 △ABC 三邊長的大小關係，下列何者正確？',
      draw: function (svg, SVG) {
        var A = { x: 100, y: 42 }, B = { x: 226, y: 168 }, C = { x: 100, y: 168 };
        var G = { x: 142, y: 126 };
        var r = 42;
        SVG.polygon(svg, [A, B, C], { fill: 'rgba(37,99,235,0.05)', stroke: '#1e293b', 'stroke-width': 2 });
        SVG.circle(svg, G, r, { fill: 'rgba(234,88,12,0.08)', stroke: '#ea580c', 'stroke-width': 2 });
        SVG.point(svg, G, 'G', { x: 12, y: 0 }, '#ea580c');
        SVG.point(svg, A, 'A', { x: -12, y: -8 }, '#1e293b');
        SVG.point(svg, B, 'B', { x: 12, y: 10 }, '#1e293b');
        SVG.point(svg, C, 'C', { x: -12, y: 10 }, '#1e293b');
      },
      options: ['BC ＜ AC', 'BC ＞ AC', 'AB ＜ AC', 'AB ＞ AC'],
      answer: 3,
      explain: '由重心性質，△GAB ＝ △GBC ＝ △GCA ＝ ⅓ △ABC（三塊面積相等）。設 G 到三邊的距離（高）分別為 d(AB)、d(BC)、d(AC)，而圓 G 半徑為 r。因為圓 G 與 AC、BC 相切，故 d(AC) ＝ d(BC) ＝ r；與 AB 相交兩點，故 d(AB) ＜ r。在「底×高÷2」相等的前提下，高越短、底邊就越長！所以 BC ＝ AC，且 AB ＞ AC！'
    }
  ];

  var mountEl = document.getElementById('challenge-mount');
  if (mountEl && window.MathCourse && window.MathCourse.renderQuizSection) {
    window.MathCourse.renderQuizSection(challenges, {
      id: 'cap-challenge-section',
      sectionClass: 'challenge-section',
      mountEl: mountEl,
      title: '🏆 綜合會考挑戰（10 題歷屆跨單元壓軸實戰）',
      subtitle: '精選 103～113 年國中教育會考跨章節綜合幾何題，每題整合 2 個以上核心觀念並附圖形與詳解。'
    });
  }
})();
