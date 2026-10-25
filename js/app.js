const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], set = (s, h) => { const e = $(s); if (e) e.innerHTML = h };
const card = (ic, t, p, x = '') => `<div class="card rv"><div class="ic">${ic || ''}</div><h4>${t}</h4><p>${p || ''}</p>${x}</div>`;
const num = (n, p) => `<b data-n="${n}" data-p="${p ? '+' : ''}">0</b>`, soon = '<span class="badge">قريباً</span>';
const ICO = { pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>', phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>', wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>', fb: '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-1 .4-1.7 1.8-1.7h1.5V4c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3V14H10v8z"/></svg>' };
(async () => {
    const S = await (await fetch('content/site.json')).json();
    let G = []; try { G = await (await fetch('content/gallery.json')).json() } catch { }
    const wa = t => `https://wa.me/${S.whatsapp}${t ? '?text=' + encodeURIComponent(t) : ''}`, tel = S.phone.replace(/\s/g, '');
    const st = t => { const n = Date.now(); return n < +new Date(t.start) ? ['قادمة', 'soon'] : n > +new Date(t.end) + 864e5 ? ['منتهية', 'end'] : ['جارية الآن', 'on'] };
    const curT = S.terms.find(t => st(t)[1] == 'on') || S.terms[S.terms.length - 1];
    // ===== الهيدر =====
    const P = [['index', 'الرئيسية'], ['about', 'عن الجامع'], ['courses', 'الدورات', 1], ['achievements', 'الإنجازات', 1], ['gallery', 'المعرض'], ['contact', 'تواصل']], cur = document.body.dataset.page;
    set('#hdr', `<a class="brand" href="index.html"><img src="assets/logo.png" alt="شعار جامع النور"><span>جامع النور</span></a><button id="burger" aria-label="القائمة">☰</button><nav id="menu">${P.map(([k, t, d]) => d ? `<div class="dd"><a href="${k}.html" class="${k == cur ? 'act' : ''}">${t}</a><button class="car" aria-label="القائمة الفرعية">▾</button><div class="dd-m">${S.terms.map(x => `<a href="${k}.html#${x.id}">${x.title}</a>`).join('')}</div></div>` : `<a href="${k}.html" class="${k == cur ? 'act' : ''}">${t}</a>`).join('')}<a class="nav-cta" href="register.html">سجّل الآن</a></nav>`);
    $('#burger').onclick = () => $('#menu').classList.toggle('open');
    { const pg = document.createElement('div'); pg.id = 'prog'; document.body.append(pg); addEventListener('scroll', () => { const h = document.documentElement; pg.style.width = h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100 + '%' }, { passive: true }) }
    $$('.car').forEach(b => b.onclick = e => { e.stopPropagation(); b.parentElement.classList.toggle('open') });
    document.addEventListener('click', e => { if (!e.target.closest('.dd')) $$('.dd.open').forEach(d => d.classList.remove('open')) });
    $$('.dd-m a').forEach(a => a.onclick = () => $('#menu').classList.remove('open'));
    // ===== الفوتر =====
    set('#ftr', `<div class="ft"><div><div class="fb"><img src="assets/logo.png" alt=""><b>جامع النور<br>كفربطنا</b></div><p>${S.tagline}</p><div class="soc"><a href="${S.facebook}" target="_blank" rel="noopener" aria-label="فيسبوك">${ICO.fb}</a><a href="${wa()}" target="_blank" rel="noopener" aria-label="واتساب">${ICO.wa}</a><a href="tel:${tel}" aria-label="اتصال">${ICO.phone}</a></div></div>
<div><h5>الموقع</h5>${P.map(([k, t]) => `<a href="${k}.html">${t}</a>`).join('')}</div>
<div><h5>الدورات</h5>${S.terms.map(x => `<a href="courses.html#${x.id}">${x.title}</a>`).join('')}<a href="register.html">التسجيل في الدورة</a><a href="achievements.html">الإنجازات</a></div>
<div><h5>تواصل معنا</h5><a class="ci" href="${S.mapUrl}" target="_blank" rel="noopener"><i>${ICO.pin}</i><span>${S.address}</span></a><a class="ci" href="tel:${tel}"><i>${ICO.phone}</i><span dir="ltr">${S.phone}</span></a><a class="ci" href="${wa()}" target="_blank" rel="noopener"><i>${ICO.wa}</i><span>واتساب مباشر</span></a><a class="ci" href="${S.facebook}" target="_blank" rel="noopener"><i>${ICO.fb}</i><span>صفحتنا على فيسبوك</span></a></div></div>
<div class="ft-bot"><p>© ${new Date().getFullYear()} جامع النور – كفربطنا</p><span>﴿ اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ﴾</span></div>`);
    document.body.insertAdjacentHTML('beforeend', `<a class="fab" href="${wa('السلام عليكم')}" target="_blank" rel="noopener">${ICO.wa}<span>واتساب</span></a>`);
    // ===== السلايدر =====
    if ($('#slider')) {
        const n = S.slides.length; let i = 0, tm;
        set('#slider', `${S.slides.map((s, k) => `<figure class="sl ${k ? '' : 'on'}"><img src="${s.img}" alt="" ${k ? 'loading="lazy"' : ''}><figcaption><p class="v">${s.text}</p><span>${s.ref}</span></figcaption></figure>`).join('')}<div class="rays"></div><div class="sl-top"><img src="assets/logo.png" alt=""><h1><span>جامع النور</span><small>كفربطنا</small></h1></div><button class="sl-a p" aria-label="السابق">›</button><button class="sl-a n" aria-label="التالي">‹</button><div class="sl-dots">${S.slides.map((_, k) => `<button aria-label="شريحة ${k + 1}"></button>`).join('')}</div>`);
        const go = k => { i = (k + n) % n; $$('.sl').forEach((e, j) => e.classList.toggle('on', j == i)); $$('.sl-dots button').forEach((e, j) => e.classList.toggle('on', j == i)) }, play = () => { clearInterval(tm); tm = setInterval(() => go(i + 1), 7000) };
        go(0); play(); $('.sl-a.p').onclick = () => { go(i - 1); play() }; $('.sl-a.n').onclick = () => { go(i + 1); play() }; $$('.sl-dots button').forEach((b, k) => b.onclick = () => { go(k); play() });
        let x0; $('#slider').addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); $('#slider').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { go(d > 0 ? i - 1 : i + 1); play() } });
        $('#slider').onmouseenter = () => clearInterval(tm); $('#slider').onmouseleave = play
    }
    const regT = S.terms.find(t => t.open && st(t)[1] != 'end') || curT; const btns = `<a class="btn" href="register.html">التسجيل في الدورة الحالية</a><a class="btn wa" href="${wa('السلام عليكم، أريد الاستفسار عن دورات جامع النور')}" target="_blank" rel="noopener">تواصل عبر واتساب</a>`;
    set('#slCta', btns); set('#ctaB', btns + `<a class="btn ghost" href="courses.html">تصفّح الدورات</a>`);
    // ===== المحتوى =====
    const stat = s => `<div class="stat rv"><i>${s.icon || ''}</i>${num(s.n, s.plus)}<span>${s.label}</span></div>`; set('#stats', S.stats.map(stat).join(''));
    set('#aboutText', S.about.text); if (S.about.mission) { set('#mission', `<span>رسالتنا</span><p>${S.about.mission.text}</p>`); set('#pillars', S.about.mission.pillars.map(x => card(x.icon, x.title, x.text)).join('')) } set('#why', (S.about.why || []).map(w => `<li class="rv">${w}</li>`).join(''));
    set('#services', S.about.services.map(x => card(x.icon, x.title, x.text)).join(''));
    set('#history', S.about.history ? `<h3>نبذة تاريخية</h3><p class="big">${S.about.history}</p>` : '');
    set('#staffText', S.staff.text); set('#roles', S.staff.roles.map(x => card(x.icon, x.title, x.text)).join(''));
    set('#people', S.staff.people.map(p => `<div class="card rv">${p.photo ? `<img src="${p.photo}" alt="">` : ''}<h4>${p.name}</h4><p>${p.role || ''}<br>${p.degree || ''}</p></div>`).join(''));
    set('#info', S.info.map(i => `<span class="chip on">✔ ${i}</span>`).join(''));
    const head = t => { const [s, c] = st(t); return `<div class="th rv"><span class="badge ${c}">${s}</span><h2>${t.title}</h2><p>${t.range}</p></div>` };
    const DN = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], td = DN[new Date().getDay()];
    const week = t => { const on = st(t)[1] == 'on'; return `<div class="legend"><span class="lg sci">اليوم العلمي</span><span class="lg quran">تسميع القرآن</span><span class="lg ijaza">إقراء الإجازات</span></div><div class="week">${t.week.map(d => `<div class="day rv ${on && d.day == td ? 'today' : ''}"><h5>${d.day}${on && d.day == td ? '<em>اليوم</em>' : ''}</h5>${d.events.length ? d.events.map(e => `<div class="ev ${e.type}"><b>${e.title}</b>${e.who ? `<span>${e.who}</span>` : ''}${e.time ? `<time>${e.time}</time>` : ''}</div>`).join('') : '<p class="rest">لا برنامج</p>'}</div>`).join('')}</div>` };
    const daily = t => `<p class="big">${t.daily.note}</p><div class="daily">${t.daily.slots.map(x => `<div class="slot rv"><i>${x.icon}</i><b>${x.name}</b><span>${x.time}</span></div>`).join('')}</div>`;
    set('#termSections', S.terms.map((t, k) => { const [s, c] = st(t); return `<section class="wrap term ${c} ${k % 2 ? 'alt' : ''}" id="${t.id}"><div class="tbanner rv" style="--img:url(${t.img})"><span class="badge ${c}">${s}</span><h2>${t.title}</h2><p>${t.range}</p></div><p class="big">${t.intro}</p><h3>محاور الدورة</h3><div class="tgrid">${t.topics.map(x => `<div class="top rv"><i>${x.icon}</i><b>${x.t}</b></div>`).join('')}</div><h3>المواعيد</h3>${t.week ? week(t) : daily(t)}${t.open && c != 'end' ? `<p style="text-align:center;margin-top:2rem"><a class="btn wa" href="register.html">التسجيل في ${t.title}</a></p>` : `<p class="note">انتهت الدورة، نسأل الله أن يتقبّل.</p>`}</section>` }).join(''));
    set('#period', S.achievements.period); set('#statsP', S.achievements.period); set('#ach', S.achievements.items.map(stat).join('')); set('#achNote', S.achievements.note);
    set('#termAch', S.terms.map((t, k) => `<section class="wrap ${k % 2 ? '' : 'alt'}" id="${t.id}">${head(t)}<p class="big">${t.summary}</p>${t.items.length ? `<div class="grid ach">${t.items.map(a => `<div class="card rv">${num(a.n, a.plus)}${a.label}</div>`).join('')}</div>` : ''}<p style="text-align:center"><a class="btn" href="gallery.html">شاهد صور الدورة</a></p></section>`).join(''));
    const cc = (ic, t, v, h, x) => `<a class="cc rv" href="${h}" ${x ? 'target="_blank" rel="noopener"' : ''}><i>${ICO[ic]}</i><div><small>${t}</small><b>${v}</b></div></a>`;
    set('#contactBox', cc('pin', 'العنوان', S.address, S.mapUrl, 1) + cc('phone', 'الهاتف', `<span dir="ltr">${S.phone}</span>`, 'tel:' + tel) + cc('wa', 'واتساب', 'راسلنا مباشرة', wa('السلام عليكم'), 1) + cc('fb', 'فيسبوك', 'صفحة الجامع', S.facebook, 1));
    if ($('#map')) { const { lat, lng } = S.location; $('#map').src = `https://maps.google.com/maps?q=${lat},${lng}&z=17&hl=ar&output=embed`; set('#mapBtns', `<a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" target="_blank" rel="noopener">اتجاهات الوصول</a><a class="btn outline" href="${S.mapUrl}" target="_blank" rel="noopener">افتح في خرائط جوجل</a>`) }
    // ===== التسجيل =====
    if ($('#reg')) {
        const rt = S.terms.find(t => t.open) || curT; set('#rinfo', `التسجيل في <b>${rt.title}</b> – تسجيل واحد يشمل جميع محاور الدورة.`);
        set('#rg', S.grades.map(s => `<option>${s}</option>`).join('')); set('#rh', S.hifz.map(s => `<option>${s}</option>`).join(''));
        $('#reg').onsubmit = e => {
            e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
            open(wa(`السلام عليكم ورحمة الله،\nأرغب بتسجيل طالب في ${rt.title} – جامع النور كفربطنا:\n\n▪️ الاسم الثلاثي: ${f.n}\n▪️ العمر: ${f.a}\n▪️ الصف الدراسي: ${f.g}\n▪️ محفوظه من القرآن: ${f.h}\n▪️ رقم تواصل ولي الأمر: ${f.p}${f.m ? '\n▪️ ملاحظات: ' + f.m : ''}`), '_blank')
        }
    }
    // ===== المعرض =====
    if ($('#photos')) {
        if (!G.length) set('#photos', '<p class="empty">سيتم رفع الصور قريباً.</p>');
        else {
            let c = [], ix = 0; const show = a => {
                c = G[a].items; set('#photos', c.map((x, i) => x.type == 'video' ? `<video src="${x.src}#t=0.1" preload="metadata" data-i="${i}" muted></video>` : `<img loading="lazy" src="${x.src}" data-i="${i}" alt="">`).join(''));
                set('#tabs', G.map((g, i) => `<button class="chip ${i == a ? 'on' : ''}" data-a="${i}">${g.name} (${g.items.length})</button>`).join(''))
            };
            show(0); $('#tabs').onclick = e => e.target.dataset.a && show(+e.target.dataset.a);
            const op = i => { ix = (i + c.length) % c.length; const x = c[ix]; set('#lbc', x.type == 'video' ? `<video src="${x.src}" controls autoplay></video>` : `<img src="${x.src}">`); $('#lb').hidden = false };
            $('#photos').onclick = e => e.target.dataset.i && op(+e.target.dataset.i);
            $('#lbp').onclick = () => op(ix - 1); $('#lbn').onclick = () => op(ix + 1); $('#lbx').onclick = () => { $('#lb').hidden = true; set('#lbc', '') };
            addEventListener('keydown', e => { if ($('#lb').hidden) return; e.key == 'Escape' ? $('#lbx').click() : e.key == 'ArrowLeft' ? op(ix + 1) : e.key == 'ArrowRight' && op(ix - 1) })
        }
    }
    // ===== حركة =====
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); const b = e.target.querySelector('[data-n]'); if (b && !b.done) { b.done = 1; const n = +b.dataset.n; let c = 0; const t = setInterval(() => { c += Math.ceil(n / 40); if (c >= n) { c = n; clearInterval(t) } b.textContent = c + (c == n ? b.dataset.p : '') }, 30) } io.unobserve(e.target) }), { threshold: .15 });
    $$('.rv').forEach(e => io.observe(e));
    if (location.hash && $(location.hash)) setTimeout(() => $(location.hash).scrollIntoView(), 50);
    // ===== لوحة المواقيت =====
    if ($('#times')) {
        const L = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' }, K = Object.keys(L), p2 = n => String(n).padStart(2, '0');
        const f12 = v => { let [a, b] = v.slice(0, 5).split(':'); a = +a; return `${a % 12 || 12}:${b}<small>${a < 12 ? 'ص' : 'م'}</small>` }, sec = v => { const [a, b] = v.split(':'); return a * 3600 + b * 60 };
        const gf = new Intl.DateTimeFormat('ar-SY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' }), hf = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn' });
        let T = null, day = -1, nxk = '';
        const load = async () => {
            try {
                const d = new Date(), r = await (await fetch(`https://api.aladhan.com/v1/timings/${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}?latitude=${S.prayer.lat}&longitude=${S.prayer.lng}&method=${S.prayer.method}`)).json(); T = r.data.timings; const h = r.data.date.hijri; set('#hj', `${h.weekday.ar} ${h.day} ${h.month.ar} ${h.year} هـ`);
                set('#times', K.map(k => `<div class="t" data-k="${k}"><b>${L[k]}</b><span>${f12(T[k])}</span></div>`).join('')); nxk = ''
            } catch { set('#hj', hf.format(new Date())) }
        };
        const tick = () => {
            const d = new Date(); if (d.getDate() != day) { day = d.getDate(); set('#gr', gf.format(d)); set('#hj', hf.format(d)); load() }
            set('#clk', `${p2(d.getHours() % 12 || 12)}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`); if (!T) return;
            const n = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(), k = K.find(k => sec(T[k]) > n) || 'Fajr', df = (sec(T[k]) - n + 86400) % 86400;
            if (k != nxk) { nxk = k; $$('.t').forEach(e => e.classList.toggle('cur', e.dataset.k == k)) }
            set('#nxt', `الصلاة القادمة: ${L[k]} بعد ${p2(Math.floor(df / 3600))}:${p2(Math.floor(df % 3600 / 60))}:${p2(df % 60)}`)
        };
        tick(); setInterval(tick, 1000)
    }
})();
