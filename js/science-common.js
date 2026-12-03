/* ==========================================================================
   國中九年級理化動態教學 - 理化專用 SVG 實驗元件與圖表繪製庫
   相容性：純 Vanilla JS (IIFE)，支援 file:// 與跨平台觸控
   ========================================================================== */
(function (global) {
  'use strict';

  var SVG = global.MathCourse.SVG;
  var Geo = global.MathCourse.Geo;

  /* ---------- 向量箭頭（力、速度、加速度、電流、光線） ---------- */
  function arrow(parent, p1, p2, opts) {
    var o = opts || {};
    var color = o.color || '#ea580c';
    var width = o.width || 3;
    var headLen = o.headLen || 11;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.hypot(dx, dy);
    if (len < 2) return null;

    var g = SVG.el('g', {}, parent);
    var ux = dx / len;
    var uy = dy / len;
    var shaftEnd = { x: p2.x - ux * (headLen * 0.65), y: p2.y - uy * (headLen * 0.65) };

    var lineAttrs = { stroke: color, 'stroke-width': width };
    if (o.dash) lineAttrs['stroke-dasharray'] = o.dash;
    SVG.line(g, p1, shaftEnd, lineAttrs);

    var px = -uy;
    var py = ux;
    var h1 = { x: p2.x - ux * headLen + px * (headLen * 0.48), y: p2.y - uy * headLen + py * (headLen * 0.48) };
    var h2 = { x: p2.x - ux * headLen - px * (headLen * 0.48), y: p2.y - uy * headLen - py * (headLen * 0.48) };
    SVG.polygon(g, [p2, h1, h2], { fill: color, stroke: color, 'stroke-width': 1 });

    if (o.label) {
      var lx = (p1.x + p2.x) / 2 + (o.labelOffset ? o.labelOffset.x : 0);
      var ly = (p1.y + p2.y) / 2 + (o.labelOffset ? o.labelOffset.y : -14);
      SVG.text(g, lx, ly, o.label, { fill: color, 'font-size': o.fontSize || 14, 'font-weight': 800 });
    }
    return g;
  }

  /* ---------- 函數座標圖（x-t, v-t, F-a, V-I 等） ---------- */
  function drawGraph(parent, cfg) {
    var x = cfg.x, y = cfg.y, w = cfg.w, h = cfg.h;
    var xMin = cfg.xMin != null ? cfg.xMin : 0;
    var xMax = cfg.xMax != null ? cfg.xMax : 10;
    var yMin = cfg.yMin != null ? cfg.yMin : 0;
    var yMax = cfg.yMax != null ? cfg.yMax : 10;
    var g = SVG.el('g', {}, parent);

    SVG.el('rect', {
      x: x, y: y, width: w, height: h, rx: 8,
      fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, g);

    function mapX(vx) {
      return x + ((vx - xMin) / (xMax - xMin || 1)) * w;
    }
    function mapY(vy) {
      return y + h - ((vy - yMin) / (yMax - yMin || 1)) * h;
    }

    // 網格線
    var xSteps = cfg.xTicks || 5;
    var ySteps = cfg.yTicks || 5;
    var i;
    for (i = 0; i <= xSteps; i++) {
      var xv = xMin + ((xMax - xMin) * i) / xSteps;
      var xp = mapX(xv);
      SVG.line(g, { x: xp, y: y }, { x: xp, y: y + h }, { stroke: '#f1f5f9', 'stroke-width': 1 });
      if (i > 0 || yMin === 0) {
        SVG.text(g, xp, y + h + 14, String(Geo.round(xv, 1)), {
          fill: '#64748b', 'font-size': 11, 'font-weight': 600
        });
      }
    }
    for (i = 0; i <= ySteps; i++) {
      var yv = yMin + ((yMax - yMin) * i) / ySteps;
      var yp = mapY(yv);
      SVG.line(g, { x: x, y: yp }, { x: x + w, y: yp }, { stroke: '#f1f5f9', 'stroke-width': 1 });
      SVG.text(g, x - 16, yp, String(Geo.round(yv, 1)), {
        fill: '#64748b', 'font-size': 11, 'font-weight': 600
      });
    }

    // 零點軸線
    var axisY = yMin <= 0 && yMax >= 0 ? mapY(0) : y + h;
    var axisX = xMin <= 0 && xMax >= 0 ? mapX(0) : x;
    SVG.line(g, { x: x, y: axisY }, { x: x + w, y: axisY }, { stroke: '#334155', 'stroke-width': 1.8 });
    SVG.line(g, { x: axisX, y: y }, { x: axisX, y: y + h }, { stroke: '#334155', 'stroke-width': 1.8 });

    if (cfg.xLabel) {
      SVG.text(g, x + w - 4, axisY - 12, cfg.xLabel, {
        fill: '#334155', 'font-size': 12, 'font-weight': 700, 'text-anchor': 'end'
      });
    }
    if (cfg.yLabel) {
      SVG.text(g, axisX + 8, y + 14, cfg.yLabel, {
        fill: '#334155', 'font-size': 12, 'font-weight': 700, 'text-anchor': 'start'
      });
    }
    if (cfg.title) {
      SVG.text(g, x + w / 2, y - 14, cfg.title, {
        fill: '#0f172a', 'font-size': 14, 'font-weight': 800
      });
    }

    return {
      group: g,
      mapX: mapX,
      mapY: mapY,
      plotLine: function (pts, color, width, dash) {
        if (!pts.length) return null;
        var d = pts.map(function (p, idx) {
          return (idx === 0 ? 'M ' : 'L ') + mapX(p.x).toFixed(1) + ' ' + mapY(p.y).toFixed(1);
        }).join(' ');
        var attrs = { stroke: color || '#2563eb', 'stroke-width': width || 3 };
        if (dash) attrs['stroke-dasharray'] = dash;
        return SVG.path(g, d, attrs);
      },
      plotArea: function (pts, fillColor) {
        if (!pts.length) return null;
        var base = mapY(0);
        var mapped = [{ x: mapX(pts[0].x), y: base }];
        pts.forEach(function (p) {
          mapped.push({ x: mapX(p.x), y: mapY(p.y) });
        });
        mapped.push({ x: mapX(pts[pts.length - 1].x), y: base });
        return SVG.polygon(g, mapped, { fill: fillColor || 'rgba(37,99,235,0.16)', stroke: 'none' });
      },
      plotDot: function (vx, vy, color, r) {
        return SVG.circle(g, { x: mapX(vx), y: mapY(vy) }, r || 5, {
          fill: color || '#ea580c', stroke: '#ffffff', 'stroke-width': 2
        });
      }
    };
  }

  /* ---------- 實驗室小車 / 滑車 ---------- */
  function drawCart(parent, x, y, label, opts) {
    var o = opts || {};
    var w = o.w || 68;
    var h = o.h || 32;
    var color = o.color || '#2563eb';
    var g = SVG.el('g', {}, parent);
    // 車身
    SVG.el('rect', {
      x: x - w / 2, y: y - h - 10, width: w, height: h, rx: 7,
      fill: color, stroke: '#1e293b', 'stroke-width': 2
    }, g);
    // 輪子
    SVG.circle(g, { x: x - w * 0.28, y: y - 7 }, 7, { fill: '#334155', stroke: '#ffffff', 'stroke-width': 2 });
    SVG.circle(g, { x: x + w * 0.28, y: y - 7 }, 7, { fill: '#334155', stroke: '#ffffff', 'stroke-width': 2 });
    if (label) {
      SVG.text(g, x, y - h / 2 - 10, label, { fill: '#ffffff', 'font-size': 13, 'font-weight': 800 });
    }
    return g;
  }

  /* ---------- 砝碼 / 重物 ---------- */
  function drawWeight(parent, x, y, label, opts) {
    var o = opts || {};
    var w = o.w || 38;
    var h = o.h || 32;
    var color = o.color || '#475569';
    var g = SVG.el('g', {}, parent);
    SVG.el('rect', {
      x: x - w / 2, y: y, width: w, height: h, rx: 4,
      fill: color, stroke: '#1e293b', 'stroke-width': 2
    }, g);
    SVG.el('circle', {
      cx: x, cy: y - 4, r: 4, fill: 'none', stroke: '#1e293b', 'stroke-width': 2
    }, g);
    if (label) {
      SVG.text(g, x, y + h / 2, label, { fill: '#ffffff', 'font-size': 12, 'font-weight': 800 });
    }
    return g;
  }

  /* ---------- 彈簧 ---------- */
  function drawSpring(parent, p1, p2, coils, color) {
    var n = coils || 8;
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.hypot(dx, dy) || 1;
    var ux = dx / len, uy = dy / len;
    var px = -uy, py = ux;
    var amp = 9;
    var d = 'M ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1);
    for (var i = 1; i < n * 2; i++) {
      var t = i / (n * 2);
      var side = i % 2 === 1 ? 1 : -1;
      var cx = p1.x + dx * t + px * amp * side;
      var cy = p1.y + dy * t + py * amp * side;
      d += ' L ' + cx.toFixed(1) + ' ' + cy.toFixed(1);
    }
    d += ' L ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    return SVG.path(parent, d, { stroke: color || '#475569', 'stroke-width': 2.4 });
  }

  /* ---------- 電路元件：電池、燈泡、電阻、電表、開關 ---------- */
  function drawBattery(parent, x, y, label, opts) {
    var o = opts || {};
    var g = SVG.el('g', {}, parent);
    // 長線正極(+) 短粗線負極(-)
    SVG.line(g, { x: x - 8, y: y - 20 }, { x: x - 8, y: y + 20 }, { stroke: '#dc2626', 'stroke-width': 3 });
    SVG.line(g, { x: x + 8, y: y - 11 }, { x: x + 8, y: y + 11 }, { stroke: '#1e293b', 'stroke-width': 5 });
    SVG.text(g, x - 18, y - 18, '+', { fill: '#dc2626', 'font-size': 15, 'font-weight': 900 });
    SVG.text(g, x + 18, y - 18, '−', { fill: '#1e293b', 'font-size': 15, 'font-weight': 900 });
    if (label) {
      SVG.text(g, x, y + 34, label, { fill: '#0f172a', 'font-size': 13, 'font-weight': 800 });
    }
    if (o.connectLeft) SVG.line(g, o.connectLeft, { x: x - 8, y: y }, { stroke: '#334155', 'stroke-width': 3 });
    if (o.connectRight) SVG.line(g, { x: x + 8, y: y }, o.connectRight, { stroke: '#334155', 'stroke-width': 3 });
    return g;
  }

  function drawBulb(parent, x, y, brightness, label) {
    var b = Geo.clamp(brightness || 0, 0, 1.5);
    var g = SVG.el('g', {}, parent);
    if (b > 0.05) {
      var glowR = 26 + b * 24;
      SVG.circle(g, { x: x, y: y }, glowR, {
        fill: 'rgba(250, 204, 21, ' + Math.min(0.45, b * 0.35).toFixed(2) + ')',
        stroke: 'none'
      });
      // 發散光芒
      var rays = 8;
      for (var i = 0; i < rays; i++) {
        var ang = (i * Math.PI * 2) / rays;
        var r1 = 22, r2 = 25 + b * 12;
        SVG.line(g,
          { x: x + r1 * Math.cos(ang), y: y + r1 * Math.sin(ang) },
          { x: x + r2 * Math.cos(ang), y: y + r2 * Math.sin(ang) },
          { stroke: '#eab308', 'stroke-width': 2.2, opacity: Math.min(1, b) }
        );
      }
    }
    SVG.circle(g, { x: x, y: y }, 18, {
      fill: b > 0.05 ? 'rgba(254, 240, 138, ' + Math.min(0.95, 0.25 + b * 0.65).toFixed(2) + ')' : '#f8fafc',
      stroke: '#1e293b',
      'stroke-width': 2.5
    });
    // 燈絲
    SVG.path(g, 'M ' + (x - 9) + ' ' + y + ' L ' + (x - 4) + ' ' + (y - 6) + ' L ' + x + ' ' + (y + 4) + ' L ' + (x + 4) + ' ' + (y - 6) + ' L ' + (x + 9) + ' ' + y, {
      stroke: b > 0.1 ? '#ea580c' : '#64748b',
      'stroke-width': 2
    });
    if (label) {
      SVG.text(g, x, y + 32, label, { fill: '#0f172a', 'font-size': 13, 'font-weight': 800 });
    }
    return g;
  }

  function drawResistor(parent, x, y, label) {
    var g = SVG.el('g', {}, parent);
    var d = 'M ' + (x - 28) + ' ' + y +
      ' L ' + (x - 20) + ' ' + (y - 9) +
      ' L ' + (x - 10) + ' ' + (y + 9) +
      ' L ' + x + ' ' + (y - 9) +
      ' L ' + (x + 10) + ' ' + (y + 9) +
      ' L ' + (x + 20) + ' ' + (y - 9) +
      ' L ' + (x + 28) + ' ' + y;
    SVG.path(g, d, { stroke: '#0f766e', 'stroke-width': 3 });
    if (label) {
      SVG.text(g, x, y - 22, label, { fill: '#0f766e', 'font-size': 13, 'font-weight': 800 });
    }
    return g;
  }

  function drawMeter(parent, x, y, type, valueText, color) {
    var c = color || (type === 'A' ? '#2563eb' : '#7c3aed');
    var g = SVG.el('g', {}, parent);
    SVG.circle(g, { x: x, y: y }, 18, { fill: '#ffffff', stroke: c, 'stroke-width': 2.5 });
    SVG.text(g, x, y, type, { fill: c, 'font-size': 16, 'font-weight': 900 });
    if (valueText) {
      SVG.badge(g, x, y + 30, valueText, '#f8fafc', c);
    }
    return g;
  }

  function drawSwitch(parent, x, y, closed, label) {
    var g = SVG.el('g', {}, parent);
    SVG.circle(g, { x: x - 18, y: y }, 4, { fill: '#1e293b', stroke: 'none' });
    SVG.circle(g, { x: x + 18, y: y }, 4, { fill: '#1e293b', stroke: 'none' });
    if (closed) {
      SVG.line(g, { x: x - 18, y: y }, { x: x + 18, y: y }, { stroke: '#059669', 'stroke-width': 3.5 });
    } else {
      SVG.line(g, { x: x - 18, y: y }, { x: x + 14, y: y - 18 }, { stroke: '#dc2626', 'stroke-width': 3.5 });
    }
    if (label) {
      SVG.text(g, x, y - 26, label, { fill: closed ? '#059669' : '#dc2626', 'font-size': 12, 'font-weight': 800 });
    }
    return g;
  }

  /* ---------- 控制項工廠函式（避免各單元重複） ---------- */
  function createSlider(panel, cfg) {
    var wrap = document.createElement('div');
    wrap.className = 'slider-group';
    var labelSpan = document.createElement('span');
    labelSpan.textContent = cfg.label;
    var input = document.createElement('input');
    input.type = 'range';
    input.min = cfg.min;
    input.max = cfg.max;
    input.step = cfg.step;
    input.value = cfg.value;
    var valStrong = document.createElement('strong');
    valStrong.textContent = cfg.format ? cfg.format(cfg.value) : String(cfg.value);

    input.addEventListener('input', function () {
      var v = parseFloat(input.value);
      valStrong.textContent = cfg.format ? cfg.format(v) : String(v);
      cfg.onChange(v);
    });

    wrap.appendChild(labelSpan);
    wrap.appendChild(input);
    wrap.appendChild(valStrong);
    panel.appendChild(wrap);
    return { input: input, valueEl: valStrong };
  }

  function createButtonGroup(panel, items, initialVal, onSelect) {
    var wrap = document.createElement('div');
    wrap.className = 'sci-btn-group';
    var btns = [];
    items.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sci-toggle-btn' + (item.value === initialVal ? ' active' : '');
      btn.textContent = item.label;
      btn.addEventListener('click', function () {
        btns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        onSelect(item.value);
      });
      btns.push(btn);
      wrap.appendChild(btn);
    });
    panel.appendChild(wrap);
    return wrap;
  }

  global.ScienceKit = {
    arrow: arrow,
    drawGraph: drawGraph,
    drawCart: drawCart,
    drawWeight: drawWeight,
    drawSpring: drawSpring,
    drawBattery: drawBattery,
    drawBulb: drawBulb,
    drawResistor: drawResistor,
    drawMeter: drawMeter,
    drawSwitch: drawSwitch,
    createSlider: createSlider,
    createButtonGroup: createButtonGroup
  };
})(window);
