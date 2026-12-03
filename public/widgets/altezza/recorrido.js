/* Preston Gris · Estudio 3D · Suites Estepona · Recorrido guiado (tipo historias).
   Una idea por pantalla: bienvenida → vídeo → vuestro plano → maqueta 3D → salón → estilos → terraza → WhatsApp → acción.
   Toque a la derecha o «Siguiente» avanza; a la izquierda, atrás. «Saltar» deja la portada.
   El vídeo: VIDEO (cambiar por el de HyperFrames). ?intro=0 entra sin recorrido. window.altezzaTour.open(n) lo reabre.
   © 2026 Preston Gris. */
(function () {
  var VIDEO = {en: '/__l5e/assets-v1/514a47b4-a191-4cd8-9d38-f087f0434165/altezza-presentaciones-altezza-film-sophia.mp4', es: '/__l5e/assets-v1/514a47b4-a191-4cd8-9d38-f087f0434165/altezza-presentaciones-altezza-film-sophia.mp4'}, POSTER = '/__l5e/assets-v1/f43f15bb-fdff-4f8c-af96-dd3d3ea802f0/altezza-presentaciones-altezza-film-sophia.jpg';
  var L = function () { return document.documentElement.lang === 'es' ? 'es' : 'en'; };
  var S = [
    {k: 'intro', bg: '/__l5e/assets-v1/67f1b457-14fb-446f-95ae-8b2da9fce655/altezza-presentaciones-altezza-img-portada.jpg',
      es: {k: 'Suites Estepona · La Resina, Estepona', h: 'Una casa que aún no existe.', p: 'Os la enseñamos en un minuto.', b: '▶ Empezar'},
      en: {k: 'Suites Estepona · La Resina, Estepona', h: 'A home that doesn’t exist yet.', p: 'Let us show it to you in a minute.', b: '▶ Start'}},
    {k: 'video'},
    {k: 'img', img: '/__l5e/assets-v1/23400e7d-8526-4316-a8df-1919eab4a478/altezza-presentaciones-altezza-film-plan.jpg', phone: true,
      es: {k: 'Paso 1', h: 'Este es vuestro plano.', p: 'La vivienda de 3 dormitorios, con las medidas oficiales: 113 m² interiores.'},
      en: {k: 'Step 1', h: 'This is your floor plan.', p: 'The 3-bedroom home, with the official measurements: 113 m² indoors.'}},
    {k: 'morph', img: '/__l5e/assets-v1/23400e7d-8526-4316-a8df-1919eab4a478/altezza-presentaciones-altezza-film-plan.jpg', img2: '/__l5e/assets-v1/9bd0c150-849b-40bc-b680-cd4f9676c786/altezza-presentaciones-altezza-film-model.jpg', phone: true,
      es: {k: 'Paso 2', h: 'Ahora, levántalo.', p: 'Cada pared y cada estancia, en 3D. Con muebles o vacía, para ver el tamaño real.'},
      en: {k: 'Step 2', h: 'Now, raise it.', p: 'Every wall and every room, in 3D. Furnished or empty, to see the real size.'}},
    {k: 'img', img: '/__l5e/assets-v1/8cb7f944-246c-4eec-ba4d-808182c7a249/altezza-presentaciones-altezza-film-sala.jpg', kb: true,
      es: {k: 'Paso 3', h: 'Y entra.', p: 'El salón, con el mar al fondo. Como si ya estuviera terminado.', n: 'Ambientación IA, orientativa'},
      en: {k: 'Step 3', h: 'And step inside.', p: 'The living room, with the sea beyond. As if it were already finished.', n: 'AI staging, for illustration'}},
    {k: 'styles', imgs: ['/__l5e/assets-v1/8cb7f944-246c-4eec-ba4d-808182c7a249/altezza-presentaciones-altezza-film-sala.jpg', '/__l5e/assets-v1/a5fbf561-23b5-4580-a59c-c149aa7242d4/altezza-presentaciones-altezza-film-sala-estilo1.jpg', '/__l5e/assets-v1/c57b0299-1a68-4099-9b69-509be51deb69/altezza-presentaciones-altezza-film-sala-estilo2.jpg'],
      es: {k: 'Paso 4', h: '¿Otro estilo? Un toque.', p: 'El comprador la decora a su gusto.', t: ['Original', 'Nórdico', 'Moderno'], n: 'Ambientación IA, orientativa'},
      en: {k: 'Step 4', h: 'Another style? One tap.', p: 'Buyers decorate it to their taste.', t: ['Original', 'Nordic', 'Modern'], n: 'AI staging, for illustration'}},
    {k: 'img', img: '/__l5e/assets-v1/bb784274-7fb6-49f7-b042-769665b52a9e/altezza-presentaciones-altezza-film-a.jpg', kb: true,
      es: {k: 'Paso 5', h: 'Lo que más vende: la terraza.', p: '54 m² cubiertos, mirando al Mediterráneo.', n: 'Ambientación IA, orientativa'},
      en: {k: 'Step 5', h: 'What sells it: the terrace.', p: '54 m² covered, facing the Mediterranean.', n: 'AI staging, for illustration'}},
    {k: 'wa', bg: '/__l5e/assets-v1/bb784274-7fb6-49f7-b042-769665b52a9e/altezza-presentaciones-altezza-film-a.jpg',
      es: {k: 'Paso 6', h: 'Y reserva sin viajar.', p: 'Vuestro comercial le manda un enlace. El comprador recorre su vivienda desde su país, sobre plano, y pide la reserva.'},
      en: {k: 'Step 6', h: 'And reserves without travelling.', p: 'Your agent sends one link. The buyer walks through their off-plan home from their own country, and asks to reserve.'}},
    {k: 'end', bg: '/__l5e/assets-v1/67f1b457-14fb-446f-95ae-8b2da9fce655/altezza-presentaciones-altezza-img-portada.jpg',
      es: {k: 'Suites Estepona, en 3D', h: 'Ahora, pruébalo tú.', a: 'Recórrela tú', al: 'La maqueta 3D, en el móvil', w: 'Hablamos 10 minutos', wl: 'WhatsApp con Preston', r: 'Ver el resumen'},
      en: {k: 'Suites Estepona, in 3D', h: 'Now, try it yourself.', a: 'Explore it yourself', al: 'The 3D model, on your phone', w: 'Let’s talk for 10 minutes', wl: 'WhatsApp with Preston', r: 'See the summary'}}
  ];
  var UI = {es: {next: 'Siguiente', back: 'Atrás', skip: 'Saltar ›', snd: '🔊 Activar sonido', tap: 'Toca para seguir', fs: '⤢ Verlo en grande', demo: 'Vídeo de muestra, con otra vivienda. El de Suites Estepona, con vuestro plano real, lo hacemos en el piloto.'}, en: {next: 'Next', back: 'Back', skip: 'Skip ›', snd: '🔊 Sound on', tap: 'Tap to continue', fs: '⤢ Watch full screen', demo: 'Sample video, featuring another home. The Suites Estepona version, with your real floor plan, comes with the pilot.'}};

  var css = '' +
    '.tour{position:fixed;inset:0;z-index:70;background:#f4f7f8;color:#fff;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}' +
    '.tour[hidden]{display:none}html.tour-on,html.tour-on body{overflow:hidden}' +
    '.tour .col{position:absolute;inset:0;margin:0 auto;max-width:520px;overflow:hidden}' +
    '@media(min-aspect-ratio:3/4){.tour .col{top:50%;bottom:auto;height:min(92vh,900px);aspect-ratio:9/16;transform:translateY(-50%);border-radius:32px;box-shadow:0 40px 100px -30px #000}}' +
    '@media(min-aspect-ratio:3/4){.tour .col.wide{max-width:none;width:min(94vw,calc(88vh*16/9));height:auto;aspect-ratio:16/9}.tour .col.wide .vwrap{top:0;bottom:0;transform:none;aspect-ratio:auto}.tour .col.wide .shade{display:none}}' +
    '.tour .blurbg{position:absolute;inset:-10%;background:center/cover no-repeat;filter:blur(26px) brightness(.45)}' +
    '.tour .sl{position:absolute;inset:0;opacity:0;transition:opacity .6s ease;pointer-events:none}' +
    '.tour .sl.on{opacity:1;pointer-events:auto}' +
    '.tour .bg{position:absolute;inset:0;background:center/cover no-repeat}' +
    '.tour .sl.on .bg.kb{animation:tkb 9s ease-out both}@keyframes tkb{from{transform:scale(1.02)}to{transform:scale(1.14)}}' +
    '.tour .shade{position:absolute;inset:0;background:linear-gradient(180deg,#0f2d3a59 0%,#0f2d3a00 16%)}' +
    '.tour .txt{position:absolute;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom));padding:16px 18px 18px;text-align:left;background:#ffffffd9;-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);border-radius:22px;box-shadow:0 18px 44px -22px #0f2d3a99}' +
    '.tour .txt.top{bottom:auto;top:calc(64px + env(safe-area-inset-top))}' +
    '.tour .k{font:700 11px/1 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#e9b872}' +
    '.tour h2{font:500 clamp(26px,7.4vw,40px)/1.08 "Iowan Old Style","Palatino Linotype",Georgia,serif;margin:10px 0 0;text-shadow:0 4px 24px #0008}' +
    '.tour .p{margin:10px 0 0;font-size:16.5px;line-height:1.45;color:#e6f0f3;max-width:34ch}' +
    '.tour .n{display:inline-block;margin-top:12px;font:600 11px Inter,system-ui,sans-serif;background:#0008;padding:4px 9px;border-radius:99px;color:#d6ebf2}' +
    '.tour .sl.on .txt>*{animation:trise .8s cubic-bezier(.2,.8,.2,1) both}.tour .sl.on .txt>*:nth-child(2){animation-delay:.12s}.tour .sl.on .txt>*:nth-child(3){animation-delay:.24s}' +
    '@keyframes trise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '.tour .ph{position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top));height:52%;aspect-ratio:780/1688;transform:translateX(-50%);border-radius:28px;border:6px solid #0f2d3a;background:#eef3f5;overflow:hidden;box-shadow:0 30px 70px -20px #000c}' +
    '.tour .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 1.6s ease}' +
    '.tour .ph img.b{opacity:0}.tour .sl.on .ph img.b.go{opacity:1}' +
    '.tour .ph.big{height:58%}' +
    '.tour .wipe{position:absolute;inset:0;background:center/cover no-repeat;clip-path:inset(0 0 0 100%)}' +
    '.tour .wipe.go{transition:clip-path 1.4s cubic-bezier(.6,0,.2,1);clip-path:inset(0 0 0 0)}' +
    '.tour .stag{position:absolute;left:50%;top:calc(62px + env(safe-area-inset-top));transform:translateX(-50%);background:#ffffffeb;color:#0f2d3a;font:700 14px Inter,system-ui,sans-serif;padding:7px 16px;border-radius:99px}' +
    '.tour .vwrap{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);aspect-ratio:16/9;background:#000;box-shadow:0 30px 70px -20px #000d}.tour video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}.tour .vfs{position:absolute;z-index:4;left:50%;top:calc(50% + 28vw + 22px);transform:translateX(-50%);border:1px solid #ffffff66;background:#0006;color:#fff;font:600 14px Inter,system-ui,sans-serif;padding:10px 16px;border-radius:99px;cursor:pointer;white-space:nowrap}@media(min-aspect-ratio:3/4){.tour .vfs{top:auto;bottom:calc(92px + env(safe-area-inset-bottom))}}' +
    '.tour .vsnd{position:absolute;z-index:4;left:50%;top:calc(50% - 28vw - 70px);bottom:auto;transform:translateX(-50%);border:0;border-radius:99px;padding:13px 20px;background:#fff;color:#0f2d3a;font:700 16px Inter,system-ui,sans-serif;box-shadow:0 14px 36px -10px #000c;cursor:pointer;white-space:nowrap}' +
    '.tour .vdemo{position:absolute;z-index:4;left:20px;right:20px;bottom:calc(96px + env(safe-area-inset-bottom));text-align:center;font:500 14px/1.4 Inter,system-ui,sans-serif;color:#e6f0f3;text-shadow:0 1px 8px #000}' +
    '@media(min-aspect-ratio:3/4){.tour .vdemo{left:auto;right:18px;bottom:auto;top:58px;max-width:320px;text-align:right;font-size:12.5px;background:#0008;padding:8px 12px;border-radius:12px}}' +
    '.tour .vsnd[hidden]{display:none}' +
    '.tour .bar{position:absolute;z-index:5;left:10px;right:10px;top:calc(8px + env(safe-area-inset-top));display:flex;gap:4px}' +
    '.tour .bar i{flex:1;height:3px;border-radius:3px;background:#ffffff40;overflow:hidden}.tour .bar i b{display:block;height:100%;width:0;background:#fff}' +
    '.tour .hd{position:absolute;z-index:5;left:14px;right:14px;top:calc(20px + env(safe-area-inset-top));display:flex;align-items:center;gap:8px}' +
    '.tour .hd .br{font:500 14px "Iowan Old Style",Georgia,serif}.tour .hd .br small{display:block;font:700 8px Inter,system-ui,sans-serif;letter-spacing:.18em;color:#e9b872;text-transform:uppercase}' +
    '.tour .hd .lg{margin-left:auto;display:flex;background:#ffffff1f;border-radius:99px;padding:2px}.tour .hd .lg button{border:0;background:none;color:#fffc;font:600 12px Inter,system-ui,sans-serif;padding:5px 9px;border-radius:99px;cursor:pointer}.tour .hd .lg button[aria-pressed=true]{background:#fff;color:#0f2d3a}' +
    '.tour .hd .sk{border:1px solid #ffffff55;background:#0000004d;color:#fff;font:600 12px Inter,system-ui,sans-serif;padding:6px 11px;border-radius:99px;cursor:pointer}' +
    '.tour .nav[hidden]{display:none}.tour .nav{position:absolute;z-index:4;left:0;right:0;bottom:calc(26px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:10px}.tour .nav button[hidden]{display:none}.tour .bk{border:0;border-radius:99px;padding:14px 20px;background:#ffffffe6;color:#0f2d3a;font:700 16px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 36px -14px #0f2d3a99}' +
    '.tour .nx{border:0;border-radius:99px;padding:14px 26px;background:#1f6f8b;color:#fff;font:700 16px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 36px -12px #000c}' +
    '.tour .nx.w{background:#fff;color:#0f2d3a}' +
    '.tour .tapL{position:absolute;z-index:3;left:0;top:0;bottom:0;width:28%}.tour .tapR{position:absolute;z-index:3;right:0;top:0;bottom:0;width:72%}' +
    '.tour .wa{position:absolute;left:50%;top:calc(70px + env(safe-area-inset-top));width:min(86%,360px);transform:translateX(-50%);background:#e8ddd3;border-radius:22px;padding:14px 12px 16px;box-shadow:0 30px 70px -24px #000d;color:#111}' +
    '.tour .wa .wh{display:flex;align-items:center;gap:8px;font:600 13px Inter,system-ui,sans-serif;color:#0b3d2e;padding:0 4px 10px;border-bottom:1px solid #0000001a}' +
    '.tour .wa .av{width:30px;height:30px;border-radius:50%;background:#25a36b;color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px}' +
    '.tour .wa .bub{margin:12px 0 0 auto;max-width:86%;background:#d9fdd3;border-radius:12px 12px 2px 12px;padding:7px;font-size:13.5px;line-height:1.35;box-shadow:0 1px 1px #0002;opacity:0;transform:translateY(10px)}' +
    '.tour .sl.on .wa .bub{animation:tbub .6s .5s ease-out both}.tour .sl.on .wa .bub.two{animation-delay:1.6s}' +
    '@keyframes tbub{to{opacity:1;transform:none}}' +
    '.tour .wa .card{border-radius:8px;overflow:hidden;background:#fff;margin-bottom:6px}.tour .wa .card img{display:block;width:100%;height:110px;object-fit:cover}.tour .wa .card div{padding:6px 8px;font-size:12px;color:#444}.tour .wa .card b{display:block;color:#111;font-size:12.5px}' +
    '.tour .wa .tm{display:block;text-align:right;font-size:10px;color:#667;margin-top:2px}' +
    '.tour .acts{display:grid;gap:10px;margin-top:20px}' +
    '.tour .act{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;border:0;box-shadow:0 14px 36px -14px #000c;border-radius:18px;padding:14px 16px;background:#1f6f8b}.tour .act.wa2{background:#25a36b}' +
    '.tour .act b{display:block;font:600 17px/1.2 Inter,system-ui,sans-serif}.tour .act span.l{display:block;font-size:13.5px;color:#e6f6fb;margin-top:2px}.tour .act .go{margin-left:auto;font-size:20px;color:#fff}' +
    '.tour .rs{margin-top:12px;background:none;border:0;color:#fffd;font:600 14px Inter,system-ui,sans-serif;text-decoration:underline;cursor:pointer;padding:6px 0}' +
    /* Tema claro «mar y cal» */
    '.tour{color:#0f2d3a}.tour .blurbg{filter:blur(26px) brightness(1.12) saturate(.9)}.tour .k{color:#9a6b25}.tour h2{text-shadow:none;color:#0f2d3a}.tour .p{color:#33505b}.tour .n{background:#0f2d3a;color:#fff}' +
    '.tour .bar i{background:#0f2d3a22}.tour .bar i b{background:#1f6f8b}.tour .hd .br{color:#fff;text-shadow:0 1px 8px #0f2d3a99}.tour .hd .br small{color:#f3d9a8}.tour .hd .lg{background:#ffffffc4}.tour .hd .lg button{color:#0f2d3a}.tour .hd .lg button[aria-pressed=true]{background:#0f2d3a;color:#fff}' +
    '.tour .hd .sk{border-color:#0f2d3a33;background:#ffffffc4;color:#0f2d3a}.tour .vfs{background:#0f2d3a;border-color:#0f2d3a;color:#fff}.tour .vdemo{color:#33505b;text-shadow:none}.tour .rs{color:#0f2d3a}.tour .nx.w{background:#0f2d3a;color:#fff}' +
    '.tour .col.wide .hd .br{color:#0f2d3a;text-shadow:none}.tour .col.wide .hd .br small{color:#9a6b25}' +
    '@media(min-aspect-ratio:3/4){.tour .vdemo{background:#ffffffe0;color:#0f2d3a}.tour .col{box-shadow:0 40px 100px -40px #0f2d3a66}.tour .col.wide .hd .br{color:#fff;text-shadow:0 1px 6px #000}}' +
    '@media(prefers-reduced-motion:reduce){.tour *{animation:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box, cur = 0, vid, timers = [];
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function later(f, ms) { timers.push(setTimeout(f, ms)); }
  function txt(t, top) { return '<div class="txt' + (top ? ' top' : '') + '"><div class="k">' + esc(t.k) + '</div><h2>' + esc(t.h) + '</h2>' + (t.p ? '<p class="p">' + esc(t.p) + '</p>' : '') + (t.n ? '<span class="n">' + esc(t.n) + '</span>' : '') + '</div>'; }

  function slideHTML(s, l) {
    var t = s[l] || {};
    if (s.k === 'intro') return '<div class="bg kb" style="background-image:url(' + s.bg + ')"></div><div class="shade"></div>' + txt(t);
    if (s.k === 'video') return '<div class="blurbg" style="background:#f4f7f8;filter:none"></div><div class="vwrap"><video playsinline preload="auto" poster="' + POSTER + '"></video></div><button type="button" class="vsnd" hidden>' + UI[l].snd + '</button><button type="button" class="vfs">' + UI[l].fs + '</button><div class="vdemo">' + esc(UI[l].demo) + '</div>';
    if (s.k === 'img' && s.phone) return '<div class="blurbg" style="background-image:url(' + s.img + ')"></div><div class="ph"><img src="' + s.img + '" alt=""></div><div class="shade"></div>' + txt(t);
    if (s.k === 'morph') return '<div class="blurbg" style="background-image:url(' + s.img2 + ')"></div><div class="ph"><img src="' + s.img + '" alt=""><img class="b" src="' + s.img2 + '" alt=""></div><div class="shade"></div>' + txt(t);
    if (s.k === 'img') return '<div class="bg' + (s.kb ? ' kb' : '') + '" style="background-image:url(' + s.img + ')"></div><div class="shade"></div>' + txt(t);
    if (s.k === 'styles') return '<div class="bg" style="background-image:url(' + s.imgs[0] + ')"></div><div class="wipe w1" style="background-image:url(' + s.imgs[1] + ')"></div><div class="wipe w2" style="background-image:url(' + s.imgs[2] + ')"></div><div class="shade"></div><div class="stag">' + esc(t.t[0]) + '</div>' + txt(t);
    if (s.k === 'wa') {
      var m1 = l === 'es' ? 'Hola Mark, como te dije: la vivienda de 3 dormitorios de Suites Estepona, con el plano oficial. Recórrela en 3D 👇' : 'Hi Mark, as promised: the 3-bedroom home at Suites Estepona, built from the official plan. Walk through it in 3D 👇';
      var m2 = l === 'es' ? 'La he recorrido con mi mujer desde Londres. Esa terraza es justo lo que buscábamos. ¿Cómo hacemos la reserva?' : 'Just walked through it with my wife from London. That terrace is exactly what we wanted. How do we reserve it?';
      return '<div class="blurbg" style="background-image:url(' + s.bg + ')"></div><div class="wa"><div class="wh"><span class="av">A</span>Suites Estepona · ' + (l === 'es' ? 'Ventas' : 'Sales') + '</div>' +
        '<div class="bub">' + esc(m1) + '<div class="card" style="margin-top:6px"><img src="/__l5e/assets-v1/9bd0c150-849b-40bc-b680-cd4f9676c786/altezza-presentaciones-altezza-film-model.jpg" alt="" style="object-position:50% 55%"><div><b>Suites Estepona · 3D</b>estudio3d.prestongris.com</div></div><span class="tm">17:42 ✓✓</span></div>' +
        '<div class="bub two" style="margin-left:0;margin-right:auto;background:#fff;border-radius:12px 12px 12px 2px">' + esc(m2) + '<span class="tm">17:49</span></div></div>' +
        '<div class="shade"></div>' + txt(t);
    }
    if (s.k === 'end') {
      var ml = l === 'en' ? '?lang=en' : '';
      var wt = 'https://wa.me/34694233652?text=' + encodeURIComponent(l === 'en' ? 'Hi Preston, I have seen the Suites Estepona presentation' : 'Hola Preston, he visto la presentación de Suites Estepona');
      return '<div class="bg kb" style="background-image:url(' + s.bg + ')"></div><div class="shade"></div><div class="txt"><div class="k">' + esc(t.k) + '</div><h2>' + esc(t.h) + '</h2>' +
        '<div class="acts"><a class="act" href="maqueta/' + ml + '"><span><b>🏠 ' + esc(t.a) + '</b><span class="l">' + esc(t.al) + '</span></span><span class="go">›</span></a>' +
        '<a class="act wa2" href="' + wt + '" target="_blank" rel="noopener"><span><b>💬 ' + esc(t.w) + '</b><span class="l">' + esc(t.wl) + '</span></span><span class="go">›</span></a></div>' +
        '<button type="button" class="rs">' + esc(t.r) + '</button></div>';
    }
    return '';
  }

  function build() {
    var l = L();
    box = el('<div class="tour" role="dialog" aria-label="Suites Estepona"><div class="blurbg" style="background-image:url(/__l5e/assets-v1/67f1b457-14fb-446f-95ae-8b2da9fce655/altezza-presentaciones-altezza-img-portada.jpg)"></div><div class="col"></div></div>');
    var col = box.querySelector('.col');
    S.forEach(function (s, i) { var d = document.createElement('div'); d.className = 'sl'; d.dataset.i = i; d.innerHTML = slideHTML(s, l); col.appendChild(d); });
    var bar = '<div class="bar">' + S.map(function () { return '<i><b></b></i>'; }).join('') + '</div>';
    col.insertAdjacentHTML('beforeend', bar + '<div class="hd"><div class="br">Preston Gris<small>Estudio 3D</small></div><div class="lg"><button type="button" data-l="en">EN</button><button type="button" data-l="es">ES</button></div><button type="button" class="sk">' + UI[l].skip + '</button></div>' +
      '<div class="tapL"></div><div class="tapR"></div><div class="nav"><button type="button" class="bk"></button><button type="button" class="nx"></button></div>');
    document.body.appendChild(box);
    vid = col.querySelector('video');
    vid.src = VIDEO[l] || VIDEO.en;
    vid.addEventListener('ended', function () { if (cur === 1) go(2); });
    vid.addEventListener('timeupdate', function () { if (cur === 1 && vid.duration) fill(1, vid.currentTime / vid.duration); });
    var vs = col.querySelector('.vsnd');
    col.querySelector('.vfs').addEventListener('click', function (e) { e.stopPropagation(); vid.muted = false; vs.hidden = true; var p = vid.play(); if (p && p.catch) p.catch(function () {}); try { if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); else if (vid.requestFullscreen) vid.requestFullscreen(); } catch (x) {} });
    vs.addEventListener('click', function (e) { e.stopPropagation(); vid.muted = false; vid.currentTime = 0; vid.play().catch(function () {}); vs.hidden = true; });
    col.querySelector('.tapL').addEventListener('click', function () { if (cur > 0) go(cur - 1); });
    col.querySelector('.tapR').addEventListener('click', function () { if (cur < S.length - 1) go(cur + 1); });
    col.querySelector('.bk').addEventListener('click', function (e) { e.stopPropagation(); if (cur > 0) go(cur - 1); });
    col.querySelector('.nx').addEventListener('click', function (e) { e.stopPropagation(); if (cur < S.length - 1) go(cur + 1); });
    col.querySelector('.sk').addEventListener('click', function () { if (cur === S.length - 1) close(); else go(S.length - 1); });
    col.querySelector('.rs').addEventListener('click', close);
    col.querySelectorAll('.lg button').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); setLang(b.dataset.l); }); });
    markLang();
  }
  function markLang() { box.querySelectorAll('.lg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L())); }); }
  function setLang(l) {
    var b = document.querySelector('.page .lang button[data-l="' + l + '"]'); if (b) b.click(); else document.documentElement.lang = l;
    var at = cur, t = vid.currentTime, muted = vid.muted;
    box.remove(); box = null; build(); go(at, true);
    if (at === 1) { vid.muted = muted; try { vid.currentTime = t; } catch (e) {} }
  }
  function fill(i, f) { var bs = box.querySelectorAll('.bar i b'); bs.forEach(function (b, j) { b.style.width = j < i ? '100%' : j > i ? '0' : Math.round(f * 100) + '%'; }); }
  function go(i, keep) {
    timers.forEach(clearTimeout); timers = []; cur = i;
    var l = L(), s = S[i], sl = box.querySelectorAll('.sl');
    sl.forEach(function (d, j) {
      var on = j === i; d.classList.toggle('on', on);
      if (on) d.querySelectorAll('.bg.kb,.txt>*').forEach(function (e) { e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; });
    });
    fill(i, i === 1 ? 0 : 1);
    box.querySelector('.col').classList.toggle('wide', s.k === 'video');
    var nx = box.querySelector('.nx'), nav = box.querySelector('.nav');
    nav.hidden = false; var bk = box.querySelector('.bk'); bk.hidden = i === 0; bk.textContent = '‹ ' + UI[l].back; nx.hidden = s.k === 'end';
    nx.className = 'nx' + (i === 0 ? ' w' : '');
    nx.textContent = i === 0 ? s[l].b : UI[l].next + ' ›';
    box.querySelector('.tapR').style.display = s.k === 'end' ? 'none' : '';
    if (s.k !== 'video') { try { vid.pause(); } catch (e) {} }
    var d = sl[i];
    if (s.k === 'video' && !keep) {
      var vs = d.querySelector('.vsnd'); vid.currentTime = 0; vid.muted = false;
      var p = vid.play(); if (p && p.catch) p.catch(function () { vid.muted = true; vid.play().catch(function () {}); vs.hidden = false; });
      later(function () { if (vid.muted) vs.hidden = false; }, 600);
    }
    if (s.k === 'morph') { var b = d.querySelector('img.b'); b.classList.remove('go'); later(function () { b.classList.add('go'); }, 1100); }
    if (s.k === 'styles') {
      var tag = d.querySelector('.stag'), w1 = d.querySelector('.w1'), w2 = d.querySelector('.w2'), T = s[l].t;
      w1.classList.remove('go'); w2.classList.remove('go'); tag.textContent = T[0];
      later(function () { w1.classList.add('go'); tag.textContent = T[1]; }, 1500);
      later(function () { w2.classList.add('go'); tag.textContent = T[2]; }, 3600);
    }
    // Precarga de la siguiente pantalla.
    var nxt = S[i + 1]; if (nxt) [nxt.img, nxt.img2, nxt.bg].concat(nxt.imgs || []).forEach(function (u) { if (u) { var im = new Image(); im.src = u; } });
  }
  function open(n) {
    if (!box) build();
    box.hidden = false; document.documentElement.classList.add('tour-on'); go(n || 0);
  }
  function close() {
    timers.forEach(clearTimeout); try { vid.pause(); } catch (e) {}
    if (box) box.hidden = true; document.documentElement.classList.remove('tour-on');
    try { var u = new URL(location.href); u.searchParams.set('intro', '0'); history.replaceState(null, '', u); } catch (e) {}
    window.scrollTo(0, 0);
  }
  window.altezzaTour = {open: open, close: close};
  document.addEventListener('visibilitychange', function () { if (document.hidden && vid) vid.pause(); });
  if (new URLSearchParams(location.search).get('intro') !== '0') open(0);
})();
