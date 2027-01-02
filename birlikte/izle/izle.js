/* eslint-disable no-var -- eski telefon tarayicilari icin derlenmeden yazildi */
/* global maplibregl */
/* The page behind a watch link: one driver's position and arrival time, without the app (migration 0055, watch_trip).
   Plain JavaScript on purpose: it has to run on a relative's old phone. The text works without the map. */
(function () {
  'use strict';
  // title, arrival, last position, waiting, break, over, over (note), arrived, no such link, no such link (note), no connection, centre, privacy, without a name
  var TEXTS = {
    tr: ['{name} yolda', 'Varış', 'Son konum: {ago}', 'Konum bekleniyor', 'Mola verdi', 'Yolculuk bitti', 'Bu bağlantı artık konum göstermiyor.', '{name} vardı', 'Bağlantı açılamadı', 'Yolculuk bitmiş ya da bağlantı eksik kopyalanmış olabilir.', 'Bağlantı yok, yeniden deneniyor', 'Haritayı ortala', 'Gizlilik', 'Arkadaşın'],
    en: ['{name} is on the road', 'Arrival', 'Last position: {ago}', 'Waiting for a position', 'Taking a break', 'The trip is over', 'This link no longer shows a position.', '{name} has arrived', 'The link doesn’t work', 'The trip may be over, or the link wasn’t copied completely.', 'No connection, trying again', 'Centre the map', 'Privacy', 'Your friend'],
    de: ['{name} ist unterwegs', 'Ankunft', 'Letzter Standort: {ago}', 'Warten auf den Standort', 'Macht Pause', 'Die Fahrt ist beendet', 'Dieser Link zeigt keinen Standort mehr.', '{name} ist angekommen', 'Der Link funktioniert nicht', 'Die Fahrt ist vielleicht beendet, oder der Link wurde unvollständig kopiert.', 'Keine Verbindung, neuer Versuch', 'Karte zentrieren', 'Datenschutz', 'Dein Kontakt'],
    fr: ['{name} est en route', 'Arrivée', 'Dernière position : {ago}', 'En attente de la position', 'Fait une pause', 'Le trajet est terminé', 'Ce lien n’affiche plus de position.', '{name} : bien arrivé à destination', 'Le lien ne fonctionne pas', 'Le trajet est peut-être terminé, ou le lien a été mal copié.', 'Pas de connexion, nouvel essai', 'Centrer la carte', 'Confidentialité', 'Ton contact'],
    it: ['{name} è in viaggio', 'Arrivo', 'Ultima posizione: {ago}', 'In attesa della posizione', 'In pausa', 'Il viaggio è finito', 'Questo link non mostra più la posizione.', '{name}: viaggio concluso all’arrivo', 'Il link non funziona', 'Il viaggio potrebbe essere finito o il link non è stato copiato per intero.', 'Nessuna connessione, nuovo tentativo', 'Centra la mappa', 'Privacy', 'Il tuo contatto'],
    es: ['{name} está en camino', 'Llegada', 'Última posición: {ago}', 'Esperando la posición', 'Está en una pausa', 'El viaje ha terminado', 'Este enlace ya no muestra la posición.', '{name} ha llegado', 'El enlace no funciona', 'Puede que el viaje haya terminado o que el enlace no se haya copiado entero.', 'Sin conexión, reintentando', 'Centrar el mapa', 'Privacidad', 'Tu contacto'],
    pt: ['{name} está a caminho', 'Chegada', 'Última posição: {ago}', 'Aguardando a posição', 'Está em uma pausa', 'A viagem terminou', 'Este link não mostra mais a posição.', '{name} chegou', 'O link não funciona', 'A viagem pode ter terminado ou o link não foi copiado por inteiro.', 'Sem conexão, tentando de novo', 'Centralizar o mapa', 'Privacidade', 'Seu contato'],
    nl: ['{name} is onderweg', 'Aankomst', 'Laatste positie: {ago}', 'Wachten op een positie', 'Heeft pauze', 'De rit is voorbij', 'Deze link toont geen positie meer.', '{name} is aangekomen', 'De link werkt niet', 'De rit is misschien voorbij, of de link is niet volledig gekopieerd.', 'Geen verbinding, opnieuw proberen', 'Kaart centreren', 'Privacy', 'Je contact'],
    da: ['{name} er på vej', 'Ankomst', 'Seneste position: {ago}', 'Venter på en position', 'Holder pause', 'Turen er slut', 'Dette link viser ikke længere en position.', '{name} er ankommet', 'Linket virker ikke', 'Turen er måske slut, eller linket blev ikke kopieret helt.', 'Ingen forbindelse, prøver igen', 'Centrér kortet', 'Privatliv', 'Din kontakt'],
    sv: ['{name} är på väg', 'Ankomst', 'Senaste position: {ago}', 'Väntar på en position', 'Har paus', 'Resan är slut', 'Den här länken visar inte längre någon position.', '{name} är framme', 'Länken fungerar inte', 'Resan kan vara slut, eller så kopierades inte hela länken.', 'Ingen anslutning, försöker igen', 'Centrera kartan', 'Integritet', 'Din kontakt'],
    hu: ['{name} úton van', 'Érkezés', 'Utolsó helyzet: {ago}', 'Várakozás a helyzetre', 'Szünetet tart', 'Az út véget ért', 'Ez a link már nem mutat helyzetet.', '{name} megérkezett', 'A link nem működik', 'Lehet, hogy az út véget ért, vagy a link nem lett teljesen kimásolva.', 'Nincs kapcsolat, újrapróbálás', 'Térkép középre', 'Adatvédelem', 'Az ismerősöd'],
    az: ['{name} yoldadır', 'Çatma', 'Son məkan: {ago}', 'Məkan gözlənilir', 'Fasilə verib', 'Səfər bitdi', 'Bu link artıq məkanı göstərmir.', '{name} çatdı', 'Link açılmadı', 'Səfər bitmiş və ya link tam kopyalanmamış ola bilər.', 'Bağlantı yoxdur, yenidən cəhd edilir', 'Xəritəni mərkəzə gətir', 'Məxfilik', 'Dostun'],
    ru: ['{name} в пути', 'Прибытие', 'Последнее положение: {ago}', 'Ожидаем местоположение', 'Остановка на отдых', 'Поездка окончена', 'Эта ссылка больше не показывает местоположение.', '{name}: поездка завершена, место назначения достигнуто', 'Ссылка не работает', 'Возможно, поездка окончена или ссылка скопирована не полностью.', 'Нет связи, пробуем снова', 'Центрировать карту', 'Конфиденциальность', 'Твой контакт'],
    ar: ['{name} في الطريق', 'الوصول', 'آخر موقع: {ago}', 'في انتظار الموقع', 'في استراحة', 'انتهت الرحلة', 'لم يعد هذا الرابط يعرض الموقع.', 'تم الوصول: {name}', 'الرابط لا يعمل', 'ربما انتهت الرحلة أو لم يُنسخ الرابط كاملًا.', 'لا يوجد اتصال، نحاول مجددًا', 'توسيط الخريطة', 'الخصوصية', 'صديقك'],
    zh: ['{name} 在路上', '到达', '最后位置：{ago}', '正在等待位置', '正在休息', '行程已结束', '此链接不再显示位置。', '{name} 已到达', '链接无法打开', '行程可能已结束，或链接未完整复制。', '没有网络连接，正在重试', '地图居中', '隐私', '你的朋友'],
    ja: ['{name}さんは移動中です', '到着', '最終位置：{ago}', '位置情報を待っています', '休憩中です', '移動は終了しました', 'このリンクでは位置情報は表示されなくなりました。', '{name}さんが到着しました', 'リンクを開けません', '移動が終了したか、リンクが最後までコピーされていない可能性があります。', '接続がありません。再試行しています', '地図を中央に戻す', 'プライバシー', 'お知り合い'],
  };
  var wanted = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']).map(function (t) { return t.toLowerCase().split('-')[0]; });
  var lang = wanted.filter(function (l) { return TEXTS[l]; })[0] || 'en';
  var T = TEXTS[lang];
  // times as this phone writes them
  var locale = (navigator.languages || []).filter(function (t) { return t.toLowerCase().split('-')[0] === lang; })[0] || lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  var el = function (id) { return document.getElementById(id); };
  var say = function (id, text) { if (el(id).textContent !== text) el(id).textContent = text; };
  say('privacy', T[12]);
  say('arrivalLabel', T[1]);
  el('center').setAttribute('aria-label', T[11]);

  var server = document.body.getAttribute('data-server');
  var key = document.body.getAttribute('data-key');
  var code = location.hash.slice(1);

  /* ---------- what is said ---------- */

  var EVERY = 10000, OLD = 120, GLIDE = 1200;
  var got = null, gotAt = 0, fails = 0, over = false;

  function unit(n, u) {
    try { return new Intl.NumberFormat(locale, { style: 'unit', unit: u, unitDisplay: 'short' }).format(n); } catch (e) { return n + (u === 'hour' ? ' h' : ' min'); }
  }
  function ago(s) {
    try {
      var f = new Intl.RelativeTimeFormat(locale, { numeric: 'always' });
      return s < 60 ? f.format(-Math.max(1, Math.round(s)), 'second') : s < 3600 ? f.format(-Math.round(s / 60), 'minute') : f.format(-Math.round(s / 3600), 'hour');
    } catch (e) { return s < 60 ? Math.round(s) + ' s' : Math.round(s / 60) + ' min'; }
  }
  function clock(ms) { return new Date(ms).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }); }
  function named(text) { return text.replace('{name}', (got && got.name) || T[13]); }
  function show(title, note) {
    say('title', title);
    say('note', note || '');
    document.title = title;
  }

  function draw() {
    var waited = (Date.now() - gotAt) / 1000;
    el('arrival').hidden = true;
    if (!got) return show(fails ? T[10] : '…');
    if (got.state === 'gone') return show(T[8], T[9]);
    if (got.state === 'ended') return show(T[5], T[6]);
    if (got.state === 'arrived') return show(named(T[7]) + (got.at ? ' · ' + clock(Date.parse(got.at)) : ''), T[6]);
    var age = got.age == null ? null : got.age + waited;
    var notes = [];
    if (got.resting) notes.push(T[4]);
    if (age === null) notes.push(T[3]);
    else if (age > 30) notes.push(T[2].replace('{ago}', ago(age)));
    if (fails > 2) notes.push(T[10]);
    show(named(T[0]), notes.join(' · '));
    if (got.arrive_at) {
      // by the server's clock, in case this phone's is wrong
      var left = (Date.parse(got.arrive_at) - Date.parse(got.now)) / 1000 - waited;
      var min = Math.max(1, Math.round(left / 60));
      el('arrival').hidden = false;
      say('arrivalTime', clock(Date.now() + left * 1000));
      say('left', min < 60 ? unit(min, 'minute') : unit(Math.floor(min / 60), 'hour') + (min % 60 ? ' ' + unit(min % 60, 'minute') : ''));
    }
    place(age > OLD);
  }

  /* ---------- the map ---------- */

  var map = null, marker = null, car = null, follow = true, at = null, glide = 0;
  function startMap() {
    if (map || over || !window.maplibregl || !got || got.lat == null) return;
    map = 'loading';
    fetch('https://tiles.openfreemap.org/styles/liberty').then(function (r) { return r.json(); }).then(function (style) {
      if (over) return;
      // names in the viewer's language, or as people there write them; joined Arabic letters would need another library
      style.layers.forEach(function (l) {
        var f = l.layout && l.layout['text-field'];
        if (f && JSON.stringify(f).indexOf('name') > 0) l.layout['text-field'] = lang === 'ar' ? ['get', 'name'] : ['coalesce', ['get', 'name:' + lang], ['get', 'name']];
      });
      map = new maplibregl.Map({ container: 'map', style: style, center: [got.lng, got.lat], zoom: 14, attributionControl: false, dragRotate: false, pitchWithRotate: false });
      map.touchZoomRotate.disableRotation();
      map.addControl(new maplibregl.AttributionControl({ compact: false }), 'top-left');
      map.on('dragstart', function () { follow = false; el('center').hidden = false; });
      car = document.createElement('div');
      car.className = 'car';
      marker = new maplibregl.Marker({ element: car, rotationAlignment: 'map' });
      pad();
      draw();
    }).catch(function () { map = null; /* again with the next answer */ });
  }
  function pad() { if (marker) map.setPadding({ top: 40, bottom: el('card').offsetHeight + 16, left: 0, right: 0 }); }
  window.addEventListener('resize', pad);
  el('center').addEventListener('click', function () {
    follow = true;
    el('center').hidden = true;
    if (marker && at) map.easeTo({ center: at, duration: 500 });
  });
  var ARROW = '<svg viewBox="0 0 44 44" width="44" height="44"><circle cx="22" cy="22" r="20" fill="#2563eb" stroke="#fff" stroke-width="3"/><path d="M22 9l9 23-9-5-9 5z" fill="#fff"/></svg>';
  var DOT = '<svg viewBox="0 0 44 44" width="44" height="44"><circle cx="22" cy="22" r="14" fill="#2563eb" stroke="#fff" stroke-width="4"/></svg>';
  function place(old) {
    if (!marker || got.lat == null) return;
    var look = got.heading == null || got.heading < 0 ? DOT : ARROW;
    if (car.look !== look) car.innerHTML = car.look = look;
    car.classList.toggle('old', old);
    marker.setRotation(look === ARROW ? got.heading : 0);
    var to = [got.lng, got.lat];
    if (!at) {
      at = to;
      marker.setLngLat(at).addTo(map);
      map.jumpTo({ center: at });
      return;
    }
    if (at.goal ? at.goal[0] === to[0] && at.goal[1] === to[1] : at[0] === to[0] && at[1] === to[1]) return;
    var from = [at[0], at[1]], began = performance.now(), mine = ++glide;
    at.goal = to;
    (function step(t) {
      if (mine !== glide || over) return;
      var k = Math.min(1, Math.max(0, (t - began) / GLIDE));
      at = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
      at.goal = to;
      marker.setLngLat([at[0], at[1]]);
      if (k < 1) requestAnimationFrame(step);
    })(began);
    if (follow) map.easeTo({ center: to, duration: GLIDE });
  }
  el('maplib').addEventListener('load', startMap);

  /* ---------- asking ---------- */

  var timer = null, asking = false;
  function ask() {
    clearTimeout(timer);
    if (over || asking || document.hidden) return;
    asking = true;
    var stop = window.AbortController ? new AbortController() : null;
    var late = setTimeout(function () { if (stop) stop.abort(); }, 15000);
    fetch(server + '/rest/v1/rpc/watch_trip', {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code }),
      signal: stop ? stop.signal : undefined,
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (answer) {
      fails = 0;
      got = answer || { state: 'gone' };
      gotAt = Date.now();
      if (got.state !== 'open') end();
      draw();
      startMap();
    }).catch(function () { fails++; draw(); }).then(function () {
      clearTimeout(late);
      asking = false;
      // nothing has come from the phone for a while: asked less often
      if (!over) timer = setTimeout(ask, got && got.age > OLD ? EVERY * 3 : EVERY);
    });
  }
  /** Over: the last position goes from the screen too. */
  function end() {
    over = true;
    if (marker) marker.remove();
    if (map && map.remove) map.remove();
    map = marker = null;
    el('center').hidden = true;
  }
  document.addEventListener('visibilitychange', ask);
  window.addEventListener('online', ask);
  window.addEventListener('hashchange', function () { location.reload(); });
  setInterval(function () { if (!over && !document.hidden) draw(); }, 5000);

  if (!/^[0-9a-f]{64}$/.test(code)) {
    got = { state: 'gone' };
    over = true;
    draw();
  } else ask();
})();
