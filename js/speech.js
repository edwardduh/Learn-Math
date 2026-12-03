/* ==========================================================================
   跨平台國語語音導覽模組 (Web Speech API)
   相容性處理：
   1. iPad / iOS Safari 必須在使用者點擊事件內觸發 speak() 才能解鎖音訊
   2. 自動挑選 zh-TW 語音，若無則降級至 zh-HK / zh 或靜音字幕模式
   ========================================================================== */
(function (global) {
  'use strict';

  var supported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  var enabled = true;
  var rate = 1.0;
  var cachedVoice = null;
  var unlocked = false;

  function pickChineseVoice() {
    if (!supported) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var priorities = ['zh-TW', 'zh_TW', 'cmn-Hant-TW', 'zh-HK', 'zh-CN', 'zh'];
    for (var i = 0; i < priorities.length; i++) {
      var prefix = priorities[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) {
        var lang = (voices[j].lang || '').toLowerCase();
        if (lang === prefix || lang.indexOf(prefix) === 0) {
          return voices[j];
        }
      }
    }
    return null;
  }

  if (supported) {
    cachedVoice = pickChineseVoice();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = function () {
        cachedVoice = pickChineseVoice();
      };
    }
  }

  function unlock() {
    if (!supported || unlocked) return;
    unlocked = true;
    try {
      // 在 iOS Safari 上先送出一個空字串喚醒語音引擎
      var u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    } catch (e) {
      // 忽略解鎖例外
    }
  }

  function stop() {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      // 忽略部分瀏覽器 cancel 例外
    }
  }

  function speak(text, onEnd) {
    stop();
    if (!supported || !enabled || !text) {
      if (typeof onEnd === 'function') onEnd();
      return;
    }

    // 清理數學與理化符號以便語音自然朗讀
    var cleanText = String(text)
      .replace(/△/g, '三角形 ')
      .replace(/Δ/g, '變化量 ')
      .replace(/∠/g, '角 ')
      .replace(/∥/g, ' 平行 ')
      .replace(/⊥/g, ' 垂直 ')
      .replace(/≅/g, ' 全等於 ')
      .replace(/∼/g, ' 相似於 ')
      .replace(/∝/g, ' 正比於 ')
      .replace(/→/g, ' 變成 ')
      .replace(/m\/s²/gi, ' 公尺每平方秒 ')
      .replace(/m\/s/gi, ' 公尺每秒 ')
      .replace(/km\/h/gi, ' 公里每小時 ')
      .replace(/cm\/s/gi, ' 公分每秒 ')
      .replace(/g\/cm³/gi, ' 公克每立方公分 ')
      .replace(/Ω/g, ' 歐姆 ')
      .replace(/°/g, '度')
      .replace(/π/g, '拍')
      .replace(/½/g, '二分之一 ')
      .replace(/²/g, '平方')
      .replace(/³/g, '立方')
      .replace(/×/g, ' 乘以 ')
      .replace(/÷/g, ' 除以 ')
      .replace(/＝/g, ' 等於 ');

    try {
      var utter = new SpeechSynthesisUtterance(cleanText);
      if (!cachedVoice) cachedVoice = pickChineseVoice();
      if (cachedVoice) utter.voice = cachedVoice;
      utter.lang = (cachedVoice && cachedVoice.lang) || 'zh-TW';
      utter.rate = rate;
      utter.pitch = 1.0;

      if (typeof onEnd === 'function') {
        utter.onend = onEnd;
        utter.onerror = onEnd;
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {
      if (typeof onEnd === 'function') onEnd();
    }
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (!enabled) stop();
  }

  function isEnabled() {
    return enabled;
  }

  function setRate(val) {
    var num = parseFloat(val);
    if (!isNaN(num) && num >= 0.5 && num <= 2.0) {
      rate = num;
    }
  }

  function getRate() {
    return rate;
  }

  global.MathSpeech = {
    supported: supported,
    unlock: unlock,
    speak: speak,
    stop: stop,
    setEnabled: setEnabled,
    isEnabled: isEnabled,
    setRate: setRate,
    getRate: getRate
  };
})(window);
