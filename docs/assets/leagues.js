/* 联赛 logo 映射（docs/assets/leagues/*.png） */
(function () {
  var BASE = 'assets/leagues/';
  var MAP = {
    '英超': BASE + 'premierleague.png',
    '西甲': BASE + 'laliga.png',
    '意甲': BASE + 'seriea.png',
    '德甲': BASE + 'bundesliga.png',
    '德乙': BASE + 'bundesliga2.png',
    '英冠': BASE + 'championship.png',
    '荷甲': BASE + 'eredivisie.png',
    '荷乙': BASE + 'eerste.png',
    '法国杯': BASE + 'france-cup.png',
    '美职': BASE + 'mls.png',
    '日职': BASE + 'j1.png',
    '澳超': BASE + 'aleague.png'
  };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  window.LEAGUE_LOGOS = MAP;
  window.LeagueLogo = {
    url: function (name) { return MAP[name] || 'assets/logo.png'; },
    html: function (name, cls) {
      return '<img class="' + (cls || 'lg-logo') + '" src="' + MAP[name] + '" alt="' + esc(name) + ' 联赛 logo" loading="lazy">';
    }
  };
})();