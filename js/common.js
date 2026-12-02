/* ==========================================================================
   國中九年級上學期數學動態教學 - 共用繪圖引擎、觸控拖曳與播放器框架
   ========================================================================== */
(function (global) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var STORAGE_KEY = 'jr9a_math_progress_v1';

  /* ---------- 進度追蹤 ---------- */
  var Progress = {
    getAll: function () {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      } catch (e) {
        return {};
      }
    },
    markDone: function (lessonId) {
      if (!lessonId) return;
      try {
        var data = this.getAll();
        data[lessonId] = true;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        // 忽略隱私瀏覽模式儲存限制
      }
    },
    isDone: function (lessonId) {
      return Boolean(this.getAll()[lessonId]);
    }
  };

  /* ---------- 幾何計算工具 ---------- */
  var Geo = {
    dist: function (a, b) {
      return Math.hypot(b.x - a.x, b.y - a.y);
    },
    mid: function (a, b) {
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    },
    lerp: function (a, b, t) {
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    },
    clamp: function (val, min, max) {
      return Math.max(min, Math.min(max, val));
    },
    round: function (val, digits) {
      var f = Math.pow(10, digits == null ? 1 : digits);
      return Math.round(val * f) / f;
    },
    easeOut: function (t) {
      return 1 - Math.pow(1 - t, 3);
    },
    perpFoot: function (p, a, b) {
      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var len2 = dx * dx + dy * dy;
      if (len2 === 0) return { x: a.x, y: a.y };
      var t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
      return { x: a.x + t * dx, y: a.y + t * dy };
    },
    area: function (a, b, c) {
      return Math.abs((a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y)) / 2);
    },
    angleDeg: function (a, vertex, b) {
      var v1 = { x: a.x - vertex.x, y: a.y - vertex.y };
      var v2 = { x: b.x - vertex.x, y: b.y - vertex.y };
      var dot = v1.x * v2.x + v1.y * v2.y;
      var m = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
      if (m === 0) return 0;
      var cos = Math.max(-1, Math.min(1, dot / m));
      return (Math.acos(cos) * 180) / Math.PI;
    },
    circumcenter: function (a, b, c) {
      var d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
      if (Math.abs(d) < 1e-6) return null;
      var a2 = a.x * a.x + a.y * a.y;
      var b2 = b.x * b.x + b.y * b.y;
      var c2 = c.x * c.x + c.y * c.y;
      var ux = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
      var uy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
      return { x: ux, y: uy, r: Math.hypot(ux - a.x, uy - a.y) };
    },
    incenter: function (a, b, c) {
      var la = Geo.dist(b, c);
      var lb = Geo.dist(a, c);
      var lc = Geo.dist(a, b);
      var p = la + lb + lc;
      if (p < 1e-6) return null;
      var ix = (la * a.x + lb * b.x + lc * c.x) / p;
      var iy = (la * a.y + lb * b.y + lc * c.y) / p;
      var r = (2 * Geo.area(a, b, c)) / p;
      return { x: ix, y: iy, r: r };
    },
    centroid: function (a, b, c) {
      return { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 };
    }
  };

  /* ---------- SVG 繪圖輔助 ---------- */
  var SVG = {
    el: function (tag, attrs, parent) {
      var node = document.createElementNS(SVG_NS, tag);
      if (attrs) {
        for (var k in attrs) {
          if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] != null) {
            node.setAttribute(k, String(attrs[k]));
          }
        }
      }
      if (parent) parent.appendChild(node);
      return node;
    },
    clear: function (svg) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
    },
    line: function (parent, p1, p2, attrs) {
      var opt = Object.assign({
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: '#1e293b', 'stroke-width': 2.5, 'stroke-linecap': 'round'
      }, attrs || {});
      return this.el('line', opt, parent);
    },
    circle: function (parent, c, r, attrs) {
      var opt = Object.assign({
        cx: c.x, cy: c.y, r: r,
        fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5
      }, attrs || {});
      return this.el('circle', opt, parent);
    },
    polygon: function (parent, pts, attrs) {
      var str = pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
      var opt = Object.assign({
        points: str, fill: 'rgba(37, 99, 235, 0.08)',
        stroke: '#1e293b', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      }, attrs || {});
      return this.el('polygon', opt, parent);
    },
    path: function (parent, d, attrs) {
      var opt = Object.assign({
        d: d, fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5, 'stroke-linecap': 'round'
      }, attrs || {});
      return this.el('path', opt, parent);
    },
    text: function (parent, x, y, content, attrs) {
      var opt = Object.assign({
        x: x, y: y, fill: '#1e293b',
        'font-size': 16, 'font-weight': 700,
        'text-anchor': 'middle', 'dominant-baseline': 'central',
        'font-family': 'Noto Sans TC, PingFang TC, Microsoft JhengHei, sans-serif'
      }, attrs || {});
      var node = this.el('text', opt, parent);
      node.textContent = content;
      return node;
    },
    point: function (parent, p, label, offset, color) {
      var c = color || '#1e293b';
      var g = this.el('g', {}, parent);
      this.el('circle', { cx: p.x, cy: p.y, r: 5, fill: c, stroke: '#ffffff', 'stroke-width': 2 }, g);
      if (label) {
        var ox = (offset && offset.x) || 0;
        var oy = (offset && offset.y) || -16;
        this.text(g, p.x + ox, p.y + oy, label, { fill: c, 'font-size': 16, 'font-weight': 800 });
      }
      return g;
    },
    handle: function (parent, p, label, color) {
      var c = color || '#ea580c';
      var g = this.el('g', { class: 'drag-handle' }, parent);
      // 透明大觸控熱區 (半徑 24px 符合手機與 iPad 觸控標準)
      this.el('circle', { cx: p.x, cy: p.y, r: 24, fill: 'transparent' }, g);
      this.el('circle', { cx: p.x, cy: p.y, r: 11, fill: c, opacity: 0.2 }, g);
      this.el('circle', { cx: p.x, cy: p.y, r: 6.5, fill: c, stroke: '#ffffff', 'stroke-width': 2.5 }, g);
      if (label) {
        this.text(g, p.x, p.y - 18, label, { fill: c, 'font-size': 15, 'font-weight': 800 });
      }
      return g;
    },
    rightAngle: function (parent, vertex, p1, p2, size, color) {
      var s = size || 12;
      var u1 = Math.hypot(p1.x - vertex.x, p1.y - vertex.y) || 1;
      var u2 = Math.hypot(p2.x - vertex.x, p2.y - vertex.y) || 1;
      var v1 = { x: ((p1.x - vertex.x) / u1) * s, y: ((p1.y - vertex.y) / u1) * s };
      var v2 = { x: ((p2.x - vertex.x) / u2) * s, y: ((p2.y - vertex.y) / u2) * s };
      var a = { x: vertex.x + v1.x, y: vertex.y + v1.y };
      var b = { x: vertex.x + v1.x + v2.x, y: vertex.y + v1.y + v2.y };
      var c = { x: vertex.x + v2.x, y: vertex.y + v2.y };
      var d = 'M ' + a.x + ' ' + a.y + ' L ' + b.x + ' ' + b.y + ' L ' + c.x + ' ' + c.y;
      return this.path(parent, d, { stroke: color || '#059669', 'stroke-width': 2 });
    },
    angleArc: function (parent, vertex, p1, p2, radius, color, fill) {
      var a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
      var a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
      var diff = a2 - a1;
      while (diff <= -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      var sweep = diff >= 0 ? 1 : 0;
      var x1 = vertex.x + radius * Math.cos(a1);
      var y1 = vertex.y + radius * Math.sin(a1);
      var x2 = vertex.x + radius * Math.cos(a2);
      var y2 = vertex.y + radius * Math.sin(a2);
      var d = fill
        ? 'M ' + vertex.x + ' ' + vertex.y + ' L ' + x1 + ' ' + y1 + ' A ' + radius + ' ' + radius + ' 0 0 ' + sweep + ' ' + x2 + ' ' + y2 + ' Z'
        : 'M ' + x1 + ' ' + y1 + ' A ' + radius + ' ' + radius + ' 0 0 ' + sweep + ' ' + x2 + ' ' + y2;
      return this.path(parent, d, {
        stroke: color || '#ea580c',
        'stroke-width': 2,
        fill: fill || 'none'
      });
    },
    badge: function (parent, x, y, label, bg, fg) {
      var g = this.el('g', {}, parent);
      var w = Math.max(54, label.length * 11 + 18);
      this.el('rect', {
        x: x - w / 2, y: y - 13, width: w, height: 26, rx: 13,
        fill: bg || '#eff6ff', stroke: fg || '#2563eb', 'stroke-width': 1.5
      }, g);
      this.text(g, x, y, label, { fill: fg || '#1d4ed8', 'font-size': 13, 'font-weight': 700 });
      return g;
    }
  };

  /* ---------- 跨平台 Pointer 拖曳（滑鼠 / Android 觸控 / iPad 觸控） ---------- */
  function clientToSvg(svg, clientX, clientY) {
    var ctm = svg.getScreenCTM();
    if (ctm) {
      var pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      var inv = pt.matrixTransform(ctm.inverse());
      return { x: inv.x, y: inv.y };
    }
    var rect = svg.getBoundingClientRect();
    var vb = svg.viewBox.baseVal;
    return {
      x: ((clientX - rect.left) / rect.width) * vb.width,
      y: ((clientY - rect.top) / rect.height) * vb.height
    };
  }

  function bindDrag(svg, targetEl, onMove) {
    var activeId = null;
    targetEl.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      activeId = e.pointerId;
      if (targetEl.setPointerCapture) {
        try { targetEl.setPointerCapture(activeId); } catch (err) {}
      }
      onMove(clientToSvg(svg, e.clientX, e.clientY));
    });
    targetEl.addEventListener('pointermove', function (e) {
      if (activeId !== e.pointerId) return;
      e.preventDefault();
      onMove(clientToSvg(svg, e.clientX, e.clientY));
    });
    var end = function (e) {
      if (activeId === e.pointerId) activeId = null;
    };
    targetEl.addEventListener('pointerup', end);
    targetEl.addEventListener('pointercancel', end);
  }

  /* ---------- 隨堂練習 / 綜合挑戰渲染引擎 ---------- */
  function renderQuizSection(quizList, options) {
    if (!quizList || !quizList.length) return;
    var opts = options || {};
    var section = document.createElement('section');
    section.className = 'quiz-section' + (opts.sectionClass ? ' ' + opts.sectionClass : '');
    section.id = opts.id || 'quiz-section';

    var container = document.createElement('div');
    container.className = 'quiz-container';
    section.appendChild(container);

    var header = document.createElement('div');
    header.className = 'quiz-header';
    var headerLeft = document.createElement('div');
    headerLeft.innerHTML = '<h2 class="quiz-title">' + (opts.title || '📝 隨堂練習（點選答案立刻看解說）') + '</h2>' +
      (opts.subtitle ? '<p class="quiz-subtitle">' + opts.subtitle + '</p>' : '');
    header.appendChild(headerLeft);

    var scoreBar = document.createElement('div');
    scoreBar.className = 'quiz-score-bar';
    var scorePill = document.createElement('span');
    scorePill.className = 'quiz-score-pill';
    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'ctrl-btn';
    resetBtn.textContent = '🔄 重新作答';
    scoreBar.appendChild(scorePill);
    scoreBar.appendChild(resetBtn);
    header.appendChild(scoreBar);
    container.appendChild(header);

    var grid = document.createElement('div');
    grid.className = 'quiz-grid';
    container.appendChild(grid);

    var answered = {};
    var correctCount = 0;

    function updateScore() {
      var doneCount = Object.keys(answered).length;
      scorePill.textContent = '已作答 ' + doneCount + ' / ' + quizList.length + ' 題 ・ 答對 ' + correctCount + ' 題';
    }

    function buildCards() {
      grid.innerHTML = '';
      answered = {};
      correctCount = 0;
      updateScore();

      var labels = ['A', 'B', 'C', 'D'];
      quizList.forEach(function (item, qIdx) {
        var card = document.createElement('article');
        card.className = 'quiz-card';

        if (item.year || item.topics) {
          var metaRow = document.createElement('div');
          metaRow.className = 'quiz-meta-row';
          if (item.year) {
            var yBadge = document.createElement('span');
            yBadge.className = 'quiz-year-badge';
            yBadge.textContent = item.year;
            metaRow.appendChild(yBadge);
          }
          if (item.topics) {
            var tBadge = document.createElement('span');
            tBadge.className = 'quiz-topic-badge';
            tBadge.textContent = item.topics;
            metaRow.appendChild(tBadge);
          }
          card.appendChild(metaRow);
        }

        var title = document.createElement('p');
        title.className = 'quiz-q-title';
        title.innerHTML = '<span class="quiz-q-num">第 ' + (qIdx + 1) + ' 題</span>' + item.q;
        card.appendChild(title);

        if (typeof item.draw === 'function') {
          var figWrap = document.createElement('div');
          figWrap.className = 'quiz-figure';
          var figSvg = SVG.el('svg', { viewBox: '0 0 360 220', preserveAspectRatio: 'xMidYMid meet' }, figWrap);
          item.draw(figSvg, SVG, Geo);
          card.appendChild(figWrap);
        }

        var optWrap = document.createElement('div');
        optWrap.className = 'quiz-options';

        var expBox = document.createElement('div');
        expBox.className = 'quiz-explanation';

        var buttons = [];
        item.options.forEach(function (optText, oIdx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-opt-btn';
          btn.innerHTML = '<strong>(' + labels[oIdx] + ')</strong> <span>' + optText + '</span>';

          btn.addEventListener('click', function () {
            if (answered[qIdx] !== undefined) return;
            if (global.MathSpeech) global.MathSpeech.unlock();

            answered[qIdx] = oIdx;
            var isRight = oIdx === item.answer;
            if (isRight) correctCount++;
            updateScore();

            buttons.forEach(function (b, bIdx) {
              b.disabled = true;
              if (bIdx === item.answer) {
                b.classList.add(isRight ? 'correct' : 'reveal-correct');
              }
            });
            if (!isRight) btn.classList.add('wrong');

            expBox.classList.toggle('is-wrong', !isRight);
            expBox.classList.add('visible');
            expBox.innerHTML =
              '<div class="quiz-exp-head">' +
                '<span>' + (isRight ? '✓ 答對了！' : '✗ 答錯了，正確答案是 (' + labels[item.answer] + ')') + '</span>' +
                '<button type="button" class="quiz-speak-btn">🔊 朗讀解說</button>' +
              '</div>' +
              '<div>' + item.explain + '</div>';

            var speakBtn = expBox.querySelector('.quiz-speak-btn');
            if (speakBtn) {
              speakBtn.addEventListener('click', function () {
                if (global.MathSpeech) {
                  global.MathSpeech.unlock();
                  global.MathSpeech.speak(item.explain);
                }
              });
            }
          });

          buttons.push(btn);
          optWrap.appendChild(btn);
        });

        card.appendChild(optWrap);
        card.appendChild(expBox);
        grid.appendChild(card);
      });
    }

    resetBtn.addEventListener('click', function () {
      if (global.MathSpeech) global.MathSpeech.stop();
      buildCards();
    });

    buildCards();
    var targetMount = opts.mountEl || document.body;
    targetMount.appendChild(section);
  }

  /* ---------- 教學頁面主播放器 ---------- */
  function createLessonApp(config) {
    var svg = document.getElementById('lesson-svg');
    var modeTabsEl = document.getElementById('mode-tabs');
    var interactHintEl = document.getElementById('interact-hint');
    var interactivePanelEl = document.getElementById('interactive-panel');
    var playBtn = document.getElementById('btn-play');
    var prevBtn = document.getElementById('btn-prev');
    var nextBtn = document.getElementById('btn-next');
    var replayBtn = document.getElementById('btn-replay');
    var stepDotsEl = document.getElementById('step-dots');
    var stepBadgeEl = document.getElementById('step-badge');
    var stepHeadingEl = document.getElementById('step-heading');
    var captionBoxEl = document.getElementById('caption-box');
    var formulaCardEl = document.getElementById('formula-card');
    var formulaContentEl = document.getElementById('formula-content');
    var stepListEl = document.getElementById('step-list');
    var voiceToggleBtn = document.getElementById('btn-voice');
    var speedSelect = document.getElementById('select-speed');

    var state = {
      modeIndex: 0,
      stepIndex: 0,
      playing: false,
      rafId: null,
      autoTimer: null,
      data: {}
    };

    function currentMode() {
      return config.modes[state.modeIndex];
    }

    function currentStep() {
      return currentMode().steps[state.stepIndex];
    }

    function stopPlayback() {
      state.playing = false;
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (state.autoTimer) {
        clearTimeout(state.autoTimer);
        state.autoTimer = null;
      }
      if (global.MathSpeech) global.MathSpeech.stop();
      updatePlayButton();
    }

    function updatePlayButton() {
      if (!playBtn) return;
      playBtn.innerHTML = state.playing ? '⏸ 暫停' : '▶ 播放教學';
    }

    function renderUI() {
      var mode = currentMode();
      var steps = mode.steps;
      var step = steps[state.stepIndex];

      // 步驟資訊與字幕
      stepBadgeEl.textContent = '步驟 ' + (state.stepIndex + 1) + ' / ' + steps.length;
      stepHeadingEl.textContent = step.title;
      captionBoxEl.innerHTML = step.caption || step.speech;

      if (step.formula) {
        formulaCardEl.style.display = 'block';
        formulaContentEl.innerHTML = step.formula;
      } else {
        formulaCardEl.style.display = 'none';
      }

      // 互動提示
      if (mode.interactiveHint) {
        interactHintEl.style.display = 'inline-block';
        interactHintEl.textContent = mode.interactiveHint;
      } else {
        interactHintEl.style.display = 'none';
      }

      // 圓點進度
      stepDotsEl.innerHTML = '';
      steps.forEach(function (_, idx) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'step-dot' + (idx === state.stepIndex ? ' active' : idx < state.stepIndex ? ' done' : '');
        dot.setAttribute('aria-label', '跳至步驟 ' + (idx + 1));
        dot.addEventListener('click', function () {
          if (global.MathSpeech) global.MathSpeech.unlock();
          goToStep(idx, true);
        });
        stepDotsEl.appendChild(dot);
      });

      // 右側步驟清單
      stepListEl.innerHTML = '';
      steps.forEach(function (s, idx) {
        var li = document.createElement('li');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'step-list-item' + (idx === state.stepIndex ? ' active' : '');
        btn.innerHTML = '<span class="step-num">' + (idx + 1) + '</span><span>' + s.title + '</span>';
        btn.addEventListener('click', function () {
          if (global.MathSpeech) global.MathSpeech.unlock();
          goToStep(idx, true);
        });
        li.appendChild(btn);
        stepListEl.appendChild(li);
      });

      prevBtn.disabled = state.stepIndex === 0;
      nextBtn.disabled = state.stepIndex >= steps.length - 1;

      if (state.stepIndex === steps.length - 1) {
        Progress.markDone(config.id);
      }
    }

    function runStepAnimation(speakNow, autoAdvance) {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (state.autoTimer) {
        clearTimeout(state.autoTimer);
        state.autoTimer = null;
      }

      var mode = currentMode();
      var step = currentStep();
      var duration = step.durationMs || 1100;
      var start = performance.now();
      var speechDone = !speakNow || !global.MathSpeech || !global.MathSpeech.isEnabled();
      var animDone = false;

      function maybeAdvance() {
        if (!autoAdvance || !state.playing) return;
        if (animDone && speechDone) {
          if (state.stepIndex < mode.steps.length - 1) {
            state.autoTimer = setTimeout(function () {
              if (state.playing) {
                state.stepIndex++;
                renderUI();
                runStepAnimation(true, true);
              }
            }, 650);
          } else {
            state.playing = false;
            updatePlayButton();
          }
        }
      }

      if (speakNow && global.MathSpeech && global.MathSpeech.isEnabled()) {
        global.MathSpeech.speak(step.speech, function () {
          speechDone = true;
          maybeAdvance();
        });
      }

      function frame(now) {
        var raw = (now - start) / duration;
        var t = raw >= 1 ? 1 : Geo.easeOut(raw);
        SVG.clear(svg);
        step.render(svg, t, state.data, {
          bindDrag: function (el, fn) { bindDrag(svg, el, fn); },
          redraw: redrawStatic
        });
        if (raw < 1) {
          state.rafId = requestAnimationFrame(frame);
        } else {
          state.rafId = null;
          animDone = true;
          maybeAdvance();
        }
      }
      state.rafId = requestAnimationFrame(frame);
    }

    function redrawStatic() {
      var step = currentStep();
      SVG.clear(svg);
      step.render(svg, 1, state.data, {
        bindDrag: function (el, fn) { bindDrag(svg, el, fn); },
        redraw: redrawStatic
      });
    }

    function goToStep(idx, speakNow) {
      stopPlayback();
      state.stepIndex = Geo.clamp(idx, 0, currentMode().steps.length - 1);
      renderUI();
      runStepAnimation(Boolean(speakNow), false);
    }

    function selectMode(idx) {
      stopPlayback();
      state.modeIndex = idx;
      state.stepIndex = 0;
      state.data = {};
      var mode = currentMode();
      if (mode.onInit) mode.onInit(state.data);

      // 分頁按鈕狀態
      var tabs = modeTabsEl.querySelectorAll('.mode-tab');
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle('active', i === idx);
      }

      // 互動滑桿區
      if (mode.buildControls) {
        interactivePanelEl.style.display = 'flex';
        interactivePanelEl.innerHTML = '';
        mode.buildControls(interactivePanelEl, state.data, redrawStatic);
      } else {
        interactivePanelEl.style.display = 'none';
        interactivePanelEl.innerHTML = '';
      }

      renderUI();
      runStepAnimation(false, false);
    }

    // 建立模式分頁
    modeTabsEl.innerHTML = '';
    config.modes.forEach(function (m, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-tab' + (idx === 0 ? ' active' : '');
      btn.textContent = m.label;
      btn.addEventListener('click', function () {
        if (global.MathSpeech) global.MathSpeech.unlock();
        selectMode(idx);
      });
      modeTabsEl.appendChild(btn);
    });

    // 綁定控制按鈕
    playBtn.addEventListener('click', function () {
      if (global.MathSpeech) global.MathSpeech.unlock();
      if (state.playing) {
        stopPlayback();
      } else {
        if (state.stepIndex >= currentMode().steps.length - 1) {
          state.stepIndex = 0;
          renderUI();
        }
        state.playing = true;
        updatePlayButton();
        runStepAnimation(true, true);
      }
    });

    prevBtn.addEventListener('click', function () {
      if (global.MathSpeech) global.MathSpeech.unlock();
      if (state.stepIndex > 0) goToStep(state.stepIndex - 1, true);
    });

    nextBtn.addEventListener('click', function () {
      if (global.MathSpeech) global.MathSpeech.unlock();
      if (state.stepIndex < currentMode().steps.length - 1) goToStep(state.stepIndex + 1, true);
    });

    replayBtn.addEventListener('click', function () {
      if (global.MathSpeech) global.MathSpeech.unlock();
      goToStep(state.stepIndex, true);
    });

    if (voiceToggleBtn && global.MathSpeech) {
      voiceToggleBtn.addEventListener('click', function () {
        global.MathSpeech.unlock();
        var nextVal = !global.MathSpeech.isEnabled();
        global.MathSpeech.setEnabled(nextVal);
        voiceToggleBtn.classList.toggle('active', nextVal);
        voiceToggleBtn.innerHTML = nextVal ? '🔊 <span class="label-text">語音開啟</span>' : '🔇 <span class="label-text">語音靜音</span>';
      });
    }

    if (speedSelect && global.MathSpeech) {
      speedSelect.addEventListener('change', function () {
        global.MathSpeech.setRate(speedSelect.value);
      });
    }

    // 初始化第一個模式
    selectMode(0);
    renderQuizSection(config.quiz);

    return {
      redraw: redrawStatic,
      goToStep: goToStep
    };
  }

  global.MathCourse = {
    SVG: SVG,
    Geo: Geo,
    Progress: Progress,
    bindDrag: bindDrag,
    renderQuizSection: renderQuizSection,
    createLessonApp: createLessonApp
  };
})(window);
