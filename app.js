/* 京都家庭伴游 · 最小 PWA
 * 纯前端、无依赖。菜单识别目前是「演示模式」：用 data.js 里的示例菜单。
 * 接真实 AI：在下方 AI_ENDPOINT 填你自己的服务端地址（不要把 API Key 写进前端）。
 */
(function () {
  'use strict';

  var AI_ENDPOINT = ''; // 留空 = 演示模式
  var FALLBACK_RATE = 0.047; // 100 JPY ≈ 4.7 CNY，离线兜底

  var view = document.getElementById('view');
  var state = {
    tab: 'trip',
    rate: {
      cny: FALLBACK_RATE,
      note: '离线参考汇率',
      live: false,
    },
    photo: null,       // 选中的菜单图片 dataURL
    photoName: '',
    analyzing: false,
    result: null,      // { dishes: [...] }
  };

  /* ---------------- helpers ---------------- */

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function yen(n) {
    return '¥' + Number(n).toLocaleString('ja-JP');
  }

  function cny(jpy) {
    return '≈ ¥' + (Number(jpy) * state.rate.cny).toFixed(1) + ' 元';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ---------------- 汇率 ---------------- */

  function loadRate() {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 4500);
    fetch('https://open.er-api.com/v6/latest/JPY', { signal: ctrl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(timer);
        var v = j && j.rates && j.rates.CNY;
        if (v && v > 0) {
          state.rate = { cny: v, note: '实时汇率', live: true };
          if (state.tab === 'menu') render();
        }
      })
      .catch(function () {
        clearTimeout(timer);
        // 保持离线兜底
      });
  }

  /* ---------------- 行程 ---------------- */

  function renderTrip() {
    var html = '<section class="tab-panel" aria-label="行程">';
    window.TRIP.days.forEach(function (d) {
      html +=
        '<article class="day-card" style="--accent:' + d.color + '">' +
          '<div class="day-head">' +
            '<div class="day-badge">' + esc(d.date.split('/')[1]) + '<small>日</small></div>' +
            '<div class="day-title">' +
              '<h2>' + esc(d.date) + ' · ' + esc(d.weekday) + '</h2>' +
              '<p>' + esc(d.theme) + '</p>' +
            '</div>' +
          '</div>' +
          '<ol class="spots">';
      d.spots.forEach(function (s) {
        html +=
            '<li class="spot">' +
              '<span class="spot-time">' + esc(s.time) + '</span>' +
              '<span class="spot-dot" aria-hidden="true"></span>' +
              '<div>' +
                '<div class="spot-name">' + esc(s.name) +
                  (s.kana ? '<span class="spot-kana">' + esc(s.kana) + '</span>' : '') +
                '</div>' +
                '<p class="spot-note">' + esc(s.note) + '</p>' +
                '<div class="chips">' +
                  (s.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') +
                '</div>' +
              '</div>' +
            '</li>';
      });
      html += '</ol></article>';
    });
    html += '</section>';
    return html;
  }

  /* ---------------- 导览卡 ---------------- */

  function renderCards() {
    var html = '<section class="tab-panel" aria-label="导览卡">' +
      '<p class="hint-line">每日一张，出发前给爸妈看一眼。</p>';
    window.TRIP.cards.forEach(function (c) {
      html +=
        '<article class="guide-card">' +
          '<div class="guide-visual" style="--bg:' + c.bg + '">' +
            '<span class="guide-day">DAY ' + c.day + '</span>' +
            '<span class="guide-date">' + esc(c.date) + '</span>' +
            '<span class="guide-emoji" role="img" aria-label="' + esc(c.cn) + '">' + c.emoji + '</span>' +
            '<span class="guide-watermark">' + esc(c.jp) + '</span>' +
          '</div>' +
          '<div class="guide-body">' +
            '<h2>' + esc(c.cn) + '</h2>' +
            '<p class="guide-jp">' + esc(c.jp) + '</p>' +
            '<p class="guide-tip">' + esc(c.tip) + '</p>' +
          '</div>' +
        '</article>';
    });
    html += '</section>';
    return html;
  }

  /* ---------------- 拍菜单 ---------------- */

  function analyzeByDemo() {
    state.analyzing = true;
    state.result = null;
    render();
    setTimeout(function () {
      state.analyzing = false;
      state.result = { dishes: window.TRIP.menu.slice() };
      render();
    }, 700);
  }

  function analyzeByApi(dataUrl) {
    state.analyzing = true;
    state.result = null;
    render();
    fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl }),
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var dishes = Array.isArray(j && j.dishes) ? j.dishes : [];
        state.analyzing = false;
        state.result = { dishes: dishes };
        render();
      })
      .catch(function () {
        state.analyzing = false;
        state.result = { dishes: [], error: '识别服务没连上，先用演示菜单顶上。' };
        render();
      });
  }

  function renderMenu() {
    var forbidden = window.TRIP.forbidden;
    var html = '<section class="tab-panel menu-panel" aria-label="拍菜单">' +
      '<div class="camera-area">' +
        '<p>在餐厅拍下菜单，标出中文菜名、换算人民币，<br>并高亮爸妈忌口（' + forbidden.join(' / ') + '）。</p>' +
        '<label class="btn-camera" for="menu-input">📷 拍菜单</label>' +
        '<input id="menu-input" type="file" accept="image/*" capture="environment">' +
      '</div>';

    html += '<div class="rate-line">' +
      '<span><strong>1 JPY = ' + state.rate.cny.toFixed(4) + ' CNY</strong> · ' + state.rate.note + '</span>' +
      '<span>价格已换算成人民币</span>' +
      '</div>';

    if (state.photo) {
      html += '<div class="preview-wrap">' +
        '<img src="' + state.photo + '" alt="刚拍的菜单照片">' +
        '</div>';

      if (AI_ENDPOINT) {
        html += '<button type="button" class="btn-ghost" id="btn-analyze"' + (state.analyzing ? ' disabled' : '') + '>' +
          (state.analyzing ? '识别中…' : '重新识别这张菜单') + '</button>';
      } else {
        html += '<button type="button" class="btn-ghost" id="btn-analyze"' + (state.analyzing ? ' disabled' : '') + '>' +
          (state.analyzing ? '正在读菜单…' : '🔍 识别这张菜单（演示）') + '</button>';
      }
    }

    if (state.result) {
      var dishes = state.result.dishes || [];
      var danger = dishes.filter(function (d) {
        return (d.allergens || []).some(function (a) { return forbidden.indexOf(a) >= 0; });
      });
      var dangerTypes = {};
      danger.forEach(function (d) {
        (d.allergens || []).forEach(function (a) { if (forbidden.indexOf(a) >= 0) dangerTypes[a] = true; });
      });

      if (dishes.length) {
        if (danger.length) {
          html += '<div class="alert-summary has-warn">⚠️ 注意：' +
            esc(Object.keys(dangerTypes).join('、')) + ' 出现在 ' + danger.length + ' 道菜里，点单时避开。</div>';
        } else {
          html += '<div class="alert-summary">✓ 这几道菜没碰到 ' + esc(forbidden.join(' / ')) + '。</div>';
        }
      }

      html += '<ul class="dish-list">';
      dishes.forEach(function (d) {
        var hit = (d.allergens || []).filter(function (a) { return forbidden.indexOf(a) >= 0; });
        var warn = hit.length > 0;
        html +=
          '<li class="dish' + (warn ? ' warn' : '') + '">' +
            '<div class="dish-top">' +
              '<div>' +
                '<div class="dish-name">' + esc(d.cn) + '</div>' +
                '<div class="dish-jp">' + esc(d.jp) + '</div>' +
              '</div>' +
              '<div class="dish-price">' +
                '<span class="dish-jpy">' + yen(d.price) + '</span>' +
                '<span class="dish-cny">' + cny(d.price) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="dish-badges">' +
              (warn
                ? hit.map(function (a) {
                    return '<span class="badge badge-danger">⚠️ 含' + esc(a) + ' · 爸妈忌口</span>';
                  }).join('')
                : '<span class="badge badge-safe">✓ 无忌口</span>') +
            '</div>' +
          '</li>';
      });
      html += '</ul>';
    }

    if (!AI_ENDPOINT) {
      html += '<p class="demo-note">演示模式：识别结果来自示例菜单，不是真的读图。' +
        '接上你自己的视觉模型接口后，把 app.js 顶部的 AI_ENDPOINT 指向你的服务端即可（API Key 只放服务端）。</p>';
    }
    html += '</section>';
    return html;
  }

  /* ---------------- 渲染与事件 ---------------- */

  function render() {
    var html;
    if (state.tab === 'trip') html = renderTrip();
    else if (state.tab === 'cards') html = renderCards();
    else html = renderMenu();

    view.innerHTML = html;

    var input = document.getElementById('menu-input');
    if (input) {
      input.addEventListener('change', function () {
        var f = input.files && input.files[0];
        if (!f) return;
        state.photoName = f.name;
        var reader = new FileReader();
        reader.onload = function () {
          state.photo = reader.result;
          state.result = null;
          if (AI_ENDPOINT) analyzeByApi(state.photo);
          else analyzeByDemo();
        };
        reader.readAsDataURL(f);
      });
    }

    var btn = document.getElementById('btn-analyze');
    if (btn) {
      btn.addEventListener('click', function () {
        if (state.analyzing) return;
        if (AI_ENDPOINT) analyzeByApi(state.photo);
        else analyzeByDemo();
      });
    }
  }

  document.querySelectorAll('.tabbar button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.tab = b.getAttribute('data-tab');
      document.querySelectorAll('.tabbar button').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
      });
      render();
      window.scrollTo({ top: 0 });
    });
  });

  render();
  loadRate();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* 本地 file:// 打开时忽略 */ });
    });
  }
})();
