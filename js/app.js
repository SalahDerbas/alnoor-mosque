import { light } from './light.js';
import { compose } from './compose.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], set = (s, h) => { const e = $(s); if (e) e.innerHTML = h };
const root = document.documentElement, page = document.body.dataset.page, p2 = n => String(n).padStart(2, '0');
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICO = {
    pin: svg('M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z'),
    phone: svg('M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z'),
    whatsapp: svg('M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z'),
    facebook: svg('M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-1 .4-1.7 1.8-1.7h1.5V4c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3V14H10v8z'),
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
    youtube: svg('M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.700 12 4.700s-6.800 0-8.500.500a2.800 2.800 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .500 4.800 2.800 2.800 0 0 0 2 2c1.700.500 8.500.500 8.500.500s6.800 0 8.500-.500a2.800 2.800 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.500-4.800zM9.800 15.200V8.800l5.700 3.200z')
};
const ext = 'target="_blank" rel="noopener"';

// ===== الوضع الليلي/النهاري =====
const setTheme = t => { root.dataset.theme = t; const b = $('#theme'); if (b) { b.setAttribute('aria-pressed', t == 'dark') } };

// ===== الظهور: العناوين تنكتب بالنور والصور تضيء عند الوصول إليها =====
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .2 });
const watch = () => $$('h2, .lit, .nuqat, .week').forEach(e => io.observe(e));

try { await main() } catch (e) {
    console.error(e);
    $('.hero')?.insertAdjacentHTML('afterend', `<section class="wrap"><h2 class="in">تعذّر تحميل محتوى الصفحة</h2><p>حدّث الصفحة، أو راسل الجامع مباشرة على واتساب.</p><p><a class="btn wa" href="https://wa.me/963944354157">واتساب <bdi dir="ltr">+963 944 354 157</bdi></a></p></section>`);
}

async function main() {
    const json = async (f, d) => { try { const r = await fetch(`content/${f}.json`); if (!r.ok) throw Error(f + ' ' + r.status); return await r.json() } catch (e) { if (d === undefined) throw e; return d } };
    const S = await json('site');
    const tel = 'tel:' + S.phone.replace(/\s/g, ''), waUrl = `https://wa.me/${S.whatsapp}`;
    const st = t => { const n = Date.now(); return n < +new Date(t.start) ? ['قادمة', 'soon'] : n > +new Date(t.end) + 864e5 ? ['منتهية', 'end'] : ['جارية الآن', 'on'] };
    const reg = S.terms.find(t => t.open && st(t)[1] != 'end');
    const now = () => new Date(Date.now() + S.prayer.utcOffset * 36e5); // توقيت دمشق عبر دوال getUTC مهما كانت ساعة الزائر
    const social = [['whatsapp', 'واتساب', waUrl], ['youtube', 'يوتيوب', S.youtube], ['instagram', 'انستغرام', S.instagram], ['facebook', 'فيسبوك', S.facebook]].filter(x => x[2]);

    // ===== الهيدر والفوتر =====
    const P = [['index', 'الرئيسية'], ['about', 'عن الجامع'], ['courses', 'الدورات'], ['achievements', 'الإنجازات'], ['honor', 'لوحة الشرف'], ['gallery', 'المعرض'], ['contact', 'تواصل']];
    const links = P.map(([k, t]) => `<a href="${k}.html"${k == page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
    set('#hdr', `<a class="brand" href="index.html" aria-label="جامع النور، الصفحة الرئيسية"><i class="mark"></i><span>جامع النور</span></a><nav id="menu" aria-label="صفحات الموقع">${links}</nav><button id="theme" class="ib" aria-label="الوضع الليلي">${svg('M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z')}</button><a class="btn sm lamp-b" href="register.html">سجّل بالدورة</a><button id="burger" class="ib" aria-label="القائمة" aria-expanded="false" aria-controls="menu"><i></i></button>`);
    setTheme(root.dataset.theme);
    $('#theme').onclick = () => { const t = root.dataset.theme == 'dark' ? 'light' : 'dark'; setTheme(t); try { localStorage.setItem('jn-theme', t) } catch { } };
    const menu = o => { root.classList.toggle('menu', o); $('#burger').setAttribute('aria-expanded', o) };
    $('#burger').onclick = () => menu(!root.classList.contains('menu')); addEventListener('keydown', e => e.key == 'Escape' && menu(false));
    const stick = () => root.classList.toggle('scrolled', scrollY > 40); stick(); addEventListener('scroll', stick, { passive: true });

    set('#ftr', `<div class="ft"><div class="ft-b"><i class="mark"></i><p><b>جامع النور</b><br>${S.tagline}</p></div>
<nav aria-label="روابط الموقع">${links}<a href="register.html">التسجيل بالدورة</a></nav>
<div class="ft-c"><a href="${tel}"><bdi dir="ltr">${S.phone}</bdi></a><a href="${S.mapUrl}" ${ext}>${S.address}</a><div class="soc">${social.map(([k, t, u]) => `<a href="${u}" ${ext} aria-label="${t}">${ICO[k]}</a>`).join('')}</div></div></div>
<p class="ft-e">© ${now().getUTCFullYear()} جامع النور، كفربطنا</p>`);

    // ===== زر التواصل السريع =====
    if (!['contact', 'register'].includes(page)) {
        document.body.insertAdjacentHTML('beforeend', `<button class="fab" aria-haspopup="dialog">${ICO.whatsapp}<span>تواصل معنا</span></button><dialog class="sheet" aria-labelledby="shT"><button class="ib x" aria-label="إغلاق">✕</button><h3 id="shT">شو بدك تعمل؟</h3>${reg ? `<a class="go1" href="register.html">تسجيل طالب في ${reg.title}</a>` : ''}${S.topics.map(t => `<a href="contact.html?topic=${t.id}">${t.title}</a>`).join('')}<a href="${tel}">اتصال هاتفي <bdi dir="ltr">${S.phone}</bdi></a></dialog>`);
        const d = $('.sheet'); $('.fab').onclick = () => d.showModal(); d.onclick = e => { if (e.target == d || e.target.closest('.x')) d.close() };
    }

    // ===== مشهد النور في رأس كل صفحة =====
    const hero = $('.hero');
    if (page == 'index') {
        let seen = false; try { seen = !!sessionStorage.getItem('jn-seen'); sessionStorage.setItem('jn-seen', 1) } catch { }
        const L = light(hero, { photos: S.slides.map(s => s.img), long: !seen }), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let i = 0, tm;
        set('#verse', `<blockquote></blockquote><cite></cite><div class="dots">${S.slides.map((s, k) => `<button aria-label="${s.ref}"></button>`).join('')}</div>`);
        const go = k => {
            i = k % S.slides.length; const s = S.slides[i], q = $('#verse blockquote'); $('#verse cite').textContent = s.ref; q.textContent = s.text;
            q.classList.remove('wr'); void q.offsetWidth; q.classList.add('wr'); $$('.dots button').forEach((b, j) => b.setAttribute('aria-current', j == i)); if (k) L.show(s.img)
        };
        go(0); if (!still) tm = setInterval(() => !document.hidden && go(i + 1), 11000);
        $$('.dots button').forEach((b, k) => b.onclick = () => { clearInterval(tm); go(k || S.slides.length) });
        set('#news', (await json('news', [])).map(n => `<li>${n}</li>`).join('')); $('#news').hidden = !$('#news').children.length;
    } else light(hero, { photos: [hero.dataset.photo] });

    // ===== الرئيسية: التسجيل أو مراسلة المشرفين =====
    set('#pReg', reg ? `<h2>${reg.title}</h2><p>${reg.range}</p><ul class="nq">${reg.topics.slice(0, 4).map(x => `<li>${x.t}</li>`).join('')}</ul><a class="btn lamp-b" href="register.html">سجّل بالدورة الحالية</a>` : `<h2>الدورات</h2><p>لا يوجد تسجيل مفتوح حالياً. راسلنا لنخبرك بموعد الدورة القادمة.</p><a class="btn lamp-b" href="courses.html">تصفّح الدورات</a>`);
    set('#pTopics', S.topics.map(t => `<li><a href="contact.html?topic=${t.id}">${t.title}</a></li>`).join(''));

    // ===== كل نقطة نور = شخص =====
    const plus = s => `<b>${s.n}${s.plus ? '<small>+</small>' : ''}</b>`;
    set('#nuqat', S.achievements.items.map(s => `<div class="nuqat"><p>${plus(s)}<span>${s.label}</span></p><div aria-hidden="true">${Array.from({ length: s.n }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div></div>`).join(''));
    set('#period', S.achievements.period); set('#achNote', S.achievements.note);

    // ===== الدورات =====
    const today = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][now().getUTCDay()];
    const week = t => `<ol class="week">${t.week.map((d, i) => { const on = st(t)[1] == 'on' && d.day == today; return `<li style="--i:${i}" class="${on ? 'today' : ''}"><h4>${d.day}${on ? '<em>اليوم</em>' : ''}</h4><div>${d.events.map(e => `<p class="ev ${e.type}"><b>${e.title}</b>${[e.who, e.time].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>`).join('') || '<p class="rest">لا يوجد برنامج</p>'}</div></li>` }).join('')}</ol>`;
    const daily = t => `<p>${t.daily.note}.</p><dl class="daily">${t.daily.slots.map(x => `<div><dt>${x.name}</dt><dd>${x.time}</dd></div>`).join('')}</dl>`;
    set('#terms', S.terms.map(t => {
        const [s, c] = st(t), open = t == reg;
        return `<section class="wrap term" id="${t.id}"><div class="split"><div><h2>${t.title}</h2><p class="meta"><span class="st ${c}">${s}</span>${t.range}</p><p>${t.intro}</p><h3>محاور الدورة</h3><ul class="nq two">${t.topics.map(x => `<li>${x.t}</li>`).join('')}</ul>${open ? `<p class="row"><a class="btn lamp-b" href="register.html">سجّل بهذه الدورة</a><a class="btn line" href="contact.html?topic=schedule">اسأل عن المواعيد</a></p>` : ''}</div><img class="lit" src="${t.img}" alt="من أجواء ${t.title}" loading="lazy"></div><h3>المواعيد</h3>${t.week ? week(t) : daily(t)}</section>`
    }).join(''));
    set('#termSum', S.terms.map(t => `<li><h3>${t.title}</h3><p>${t.summary}</p><a href="courses.html#${t.id}">تفاصيل الدورة</a></li>`).join(''));

    // ===== عن الجامع =====
    const items = a => a.map(x => `<div><dt>${x.title}</dt><dd>${x.text}</dd></div>`).join('');
    set('#aboutText', S.about.text); set('#history', S.about.history); set('#mission', S.about.mission.text); set('#pillars', items(S.about.mission.pillars)); set('#services', items(S.about.services));
    set('#why', S.about.why.map(w => `<li>${w}</li>`).join('')); set('#staffText', S.staff.text); set('#roles', items(S.staff.roles));
    set('#people', S.staff.people.map(p => `<li>${p.photo ? `<img src="${p.photo}" alt="" loading="lazy">` : ''}<b>${p.name}</b><span>${[p.role, p.degree].filter(Boolean).join('، ')}</span></li>`).join(''));

    // ===== التسجيل =====
    if (page == 'register') {
        set('#info', S.info.map(i => `<li>${i}</li>`).join(''));
        if (reg) { set('#rTitle', reg.title); set('#rRange', `${reg.range}. تسجيل واحد يشمل كل محاور الدورة.`); compose($('.compose'), S, { intro: `السلام عليكم ورحمة الله،\nأرغب بتسجيل طالب في ${reg.title} في جامع النور، كفربطنا:`, fields: ['student', 'age', 'grade', 'hifz', 'parent', 'note'], send: 'جهّز طلب التسجيل على واتساب' }) }
        else { set('#rTitle', 'التسجيل مغلق حالياً'); set('#rRange', 'راسل المشرفين لتعرف موعد الدورة القادمة.'); $('.compose').innerHTML = '<p><a class="btn wa" href="contact.html?topic=schedule">اسأل عن الدورة القادمة</a></p>' }
    }

    // ===== التواصل: الموضوع أولاً ثم الرسالة =====
    if (page == 'contact') {
        set('#topics', `${reg ? `<a class="tp" href="register.html">تسجيل طالب بالدورة</a>` : ''}${S.topics.map(t => `<button class="tp" type="button" data-t="${t.id}" aria-pressed="false">${t.title}</button>`).join('')}`);
        const pick = (id, move) => {
            const t = S.topics.find(x => x.id == id); if (!t) return;
            $$('.tp[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t == id)); history.replaceState(null, '', '?topic=' + id);
            const own = t.fields.includes('subject');
            compose($('.compose'), S, { intro: `السلام عليكم ورحمة الله،\nرسالة إلى مشرفي جامع النور، كفربطنا${own ? '' : `\nالموضوع: ${t.title}`}`, fields: ['name', ...t.fields.map(f => f == 'msg' ? { id: 'msg', label: t.msgLabel, line: t.id == 'absence' ? 'سبب الغياب' : 'الرسالة' } : f == 'grade' ? { id: f, half: 0 } : f)], send: 'جهّز الرسالة على واتساب' });
            if (move) { $('.compose').scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#f-name').focus({ preventScroll: true }) }
        };
        $('#topics').onclick = e => e.target.dataset.t && pick(e.target.dataset.t, true);
        const q = new URLSearchParams(location.search).get('topic'); if (q) { pick(q); requestAnimationFrame(() => $('#topics').scrollIntoView({ block: 'start' })) }
        const { lat, lng } = S.location; $('#map').src = `https://maps.google.com/maps?q=${lat},${lng}&z=17&hl=ar&output=embed`;
        set('#addr', S.address); set('#mapBtns', `<a class="btn lamp-b" href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" ${ext}>اتجاهات الوصول</a><a class="btn line" href="${S.mapUrl}" ${ext}>افتح في خرائط جوجل</a>`);
    }
    set('#channels', `<li><a href="${tel}">${ICO.phone}<b>اتصال</b><bdi dir="ltr">${S.phone}</bdi></a></li>` + social.map(([k, t, u]) => `<li><a href="${u}" ${ext}>${ICO[k]}<b>${t}</b><span>${{ whatsapp: 'محادثة مباشرة', youtube: 'قناة الجامع', instagram: 'حساب الجامع', facebook: 'صفحة الجامع' }[k]}</span></a></li>`).join(''));

    // ===== لوحة الشرف =====
    if (page == 'honor') {
        const { title = '', students = [] } = await json('honor', {}); set('#honorTitle', title);
        set('#honor', students.map(h => `<li>${h.photo ? `<img src="${h.photo}" alt="" loading="lazy">` : ''}<b>${h.name}</b><span>${h.amount}</span>${h.note ? `<em>${h.note}</em>` : ''}</li>`).join(''));
    }

    // ===== المعرض =====
    if (page == 'gallery') {
        const G = await json('gallery', []), lb = $('#lb'); let c = [], ix = 0;
        const show = a => {
            c = G[a].items; set('#photos', c.map((x, i) => `<button data-i="${i}" aria-label="فتح ${x.type == 'video' ? 'الفيديو' : 'الصورة'} ${i + 1}">${x.type == 'video' ? `<video class="lit" src="${x.src}#t=0.1" preload="metadata" muted playsinline></video>` : `<img class="lit" loading="lazy" src="${x.src}" alt="">`}</button>`).join(''));
            set('#tabs', G.length > 1 ? G.map((g, i) => `<button class="tp" data-a="${i}" aria-pressed="${i == a}">${g.name}</button>`).join('') : ''); set('#album', G[a].name); watch()
        };
        const op = i => { ix = (i + c.length) % c.length; const x = c[ix]; set('#lbc', x.type == 'video' ? `<video src="${x.src}" controls autoplay playsinline></video>` : `<img src="${x.src}" alt="">`); if (!lb.open) lb.showModal() };
        if (!G.length) set('#photos', '<p>لم تُرفع صور بعد.</p>'); else show(0);
        $('#tabs').onclick = e => e.target.dataset.a && show(+e.target.dataset.a); $('#photos').onclick = e => { const b = e.target.closest('[data-i]'); if (b) op(+b.dataset.i) };
        $('#lbp').onclick = () => op(ix - 1); $('#lbn').onclick = () => op(ix + 1); $('#lbx').onclick = () => lb.close(); lb.onclick = e => e.target == lb && lb.close(); lb.onclose = () => set('#lbc', '');
        lb.onkeydown = e => { if (e.key == 'ArrowLeft') op(ix + 1); if (e.key == 'ArrowRight') op(ix - 1) };
    }

    if ($('#sky')) prayers(S.prayer, now);
    watch(); root.classList.add('ready');
    if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

// ===== مواقيت الصلاة: تُحسب فوراً في المتصفح ثم تُحدَّث من aladhan إن توفّر =====
async function prayers(cfg, now) {
    const { PrayerTimes, Coordinates, CalculationMethod: CM } = await import('./vendor/adhan.js');
    const L = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' }, K = Object.keys(L);
    const f12 = m => { m = Math.round(m); const h = Math.floor(m / 60); return `${h % 12 || 12}:${p2(m % 60)}<small>${h < 12 ? 'ص' : 'م'}</small>` };
    const calc = n => { const m = { 2: CM.NorthAmerica, 4: CM.UmmAlQura, 5: CM.Egyptian, 13: CM.Turkey }[cfg.method] || CM.MuslimWorldLeague, t = new PrayerTimes(new Coordinates(cfg.lat, cfg.lng), new Date(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()), m()); return K.map(k => { const d = new Date(+t[k] + cfg.utcOffset * 36e5); return d.getUTCHours() * 60 + d.getUTCMinutes() }) };
    // المنحنى: ارتفاع الشمس عند كل وقت، والأوقات موزعة بالتساوي من اليمين لليسار
    const Y = [.1, .34, 1, .7, .34, .1], at = u => { u = Math.max(0, Math.min(5, u)); const i = Math.min(4, u | 0), f = u - i, a = Y[Math.max(0, i - 1)], b = Y[i], c = Y[i + 1], d = Y[Math.min(5, i + 2)]; return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))) };
    const pt = u => [600 - (u + .5) * 100, 150 - at(u) * 125], line = (a, b) => { let d = ''; for (let k = 0; k <= 60; k++) { const [x, y] = pt(a + (b - a) * k / 60); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) } return d };
    set('#sky', `<svg viewBox="0 0 600 170" preserveAspectRatio="none" aria-hidden="true"><path class="way" d="${line(0, 5)}"/><path class="done"/></svg><i class="sun"></i>`);
    const gf = new Intl.DateTimeFormat('ar-SY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn', timeZone: 'UTC' }), hf = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', numberingSystem: 'latn', timeZone: 'UTC' });
    let T, day, cur;
    const rows = () => { cur = null; set('#times', K.map((k, i) => `<li data-i="${i}"><b>${L[k]}</b><span>${f12(T[i])}</span></li>`).join('')) };
    const remote = async n => {
        const d = n.getUTCDate();
        try {
            const r = await (await fetch(`https://api.aladhan.com/v1/timings/${p2(d)}-${p2(n.getUTCMonth() + 1)}-${n.getUTCFullYear()}?latitude=${cfg.lat}&longitude=${cfg.lng}&method=${cfg.method}`)).json();
            const v = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map(k => { const [h, m] = r.data.timings[k].split(':'); return +h * 60 + parseInt(m) });
            if (day == d && v.every(x => x >= 0)) { T = v; rows(); const h = r.data.date.hijri; set('#hj', `${h.day} ${h.month.ar} ${h.year} هـ`) }
        } catch { }
    };
    const tick = () => {
        const n = now(); if (n.getUTCDate() != day) { day = n.getUTCDate(); T = calc(n); rows(); set('#gr', gf.format(n)); set('#hj', hf.format(n)); remote(n) }
        const m = n.getUTCHours() * 60 + n.getUTCMinutes() + n.getUTCSeconds() / 60, k = T.findIndex(t => t > m), i = k < 0 ? 0 : k, left = Math.round(((T[i] - m + 1440) % 1440) * 60);
        if (cur !== i) { cur = i; $$('#times li').forEach((e, j) => e.classList.toggle('next', j == i)); set('#nxN', L[K[i]]) }
        set('#nxT', `${p2(Math.floor(left / 3600))}:${p2(Math.floor(left % 3600 / 60))}:${p2(left % 60)}`);
        const u = k < 0 ? 5 : k == 0 ? 0 : k - 1 + (m - T[k - 1]) / (T[k] - T[k - 1]), [x, y] = pt(u), s = $('.sun'); s.style.left = x / 6 + '%'; s.style.top = y / 1.7 + '%'; s.classList.toggle('night', k <= 0); $('.done').setAttribute('d', line(0, u));
    };
    tick(); setInterval(tick, 1000);
}
