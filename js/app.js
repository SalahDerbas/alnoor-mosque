const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], set = (s, h) => { const e = $(s); if (e) e.innerHTML = h };
const card = (ic, t, p, x = '') => `<div class="card rv"><div class="ic">${ic || ''}</div><h4>${t}</h4><p>${p || ''}</p>${x}</div>`;
const num = (n, p) => `<b data-n="${n}" data-p="${p ? '+' : ''}">0</b>`, soon = '<span class="badge">قريباً</span>';
const ICO = { pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>', phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>', wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>', fb: '<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-1 .4-1.7 1.8-1.7h1.5V4c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3V14H10v8z"/></svg>' };
/* ===== محتوى احتياطي: يُستخدم فقط إذا تعذّر تحميل content/site.json ===== */
const FALLBACK = {
    whatsapp: '963900000000', phone: '+963 900 000 000', facebook: 'https://facebook.com', mapUrl: 'https://maps.google.com',
    address: 'كفربطنا – الغوطة الشرقية', tagline: 'صرح قرآني وتعليمي لخدمة كتاب الله وسنّة نبيّه ﷺ',
    location: { lat: 33.5167, lng: 36.3667 }, prayer: { lat: 33.5167, lng: 36.3667, method: 3 },
    announcements: ['انطلقت الدورة الحالية – التسجيل مفتوح عبر الموقع أو واتساب', 'حلقات التحفيظ النموذجية يومي الأحد والأربعاء', 'تقبل الله طاعتكم وبلّغنا رمضان'],
    slides: [
        { img: 'assets/slide1.jpg', text: '﴿ اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ﴾', ref: 'سورة النور – الآية 35' },
        { img: 'assets/slide2.jpg', text: '﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾', ref: 'سورة المزمل – الآية 4' },
        { img: 'assets/slide3.jpg', text: 'خيركم مَن تعلَّم القرآنَ وعلَّمه', ref: 'حديث شريف' }
    ],
    stats: [
        { n: 120, plus: 1, icon: '📖', label: 'طالب في حلقات التحفيظ' },
        { n: 15, icon: '🏅', label: 'خاتم للقرآن الكريم' },
        { n: 8, icon: '👨‍🏫', label: 'معلّم ومقرئ مجاز' },
        { n: 4, icon: '🕌', label: 'دورات علمية سنوياً' }
    ],
    about: { text: 'جامع النور في كفربطنا...', mission: null },
    terms: [
        {
            id: 'current', title: 'الدورة الحالية', range: 'مستمرة', start: '2026-01-01', end: '2026-12-31', open: true, img: 'assets/t1.jpg',
            intro: 'دورة تحفيظ ومراجعة القرآن الكريم مع الحلقات الشرعية.', summary: '', items: [], topics: [{ icon: '📖', t: 'تحفيظ' }, { icon: '🔁', t: 'مراجعة' }, { icon: '📜', t: 'متن تحفة الأطفال' }, { icon: '🕌', t: 'أحكام تجويد' }],
            daily: { note: 'البرنامج اليومي للدورة', slots: [{ icon: '📖', name: 'تحفيظ جديد', time: '4:00 – 5:30 عصراً' }, { icon: '🔁', name: 'مراجعة', time: '5:30 – 6:00 مساءً' }] },
            week: null
        }
    ],
    grades: ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'البريفيه', 'البكالوريا'],
    hifz: ['جزء عمّ', 'الأجزاء الثلاثة الأخيرة', 'خمسة أجزاء', 'عشرة أجزاء', 'خمسة عشر جزءاً', 'عشرون جزءاً', 'ختمة كاملة'],
    info: [], staff: { text: '', roles: [], people: [] },
    achievements: { period: '', items: [], note: '' },
    events: [
        { date: '2026-11-06', title: 'اختبار التسميع الشهري', time: '4:00 عصراً', desc: 'تقييم مستوى الحفظ والمراجعة لجميع الحلقات' },
        { date: '2026-11-13', title: 'اليوم العلمي', time: 'بعد صلاة العصر', desc: 'محاضرة موجزة ومسابقة ثقافية بجوائز قيّمة' },
        { date: '2026-11-20', title: 'حفل تكريم الحفّاظ', time: '5:00 مساءً', desc: 'تكريم الطلاب المتقنين بحضور أولياء الأمور' },
        { date: '2026-11-27', title: 'رحلة علمية ترفيهية', time: '9:00 صباحاً', desc: 'للطلاب المتميزين في الحفظ والحضور' }
    ],
    honor: [
        { name: 'محمد زاهر غبيس', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 98/100' },
        { name: 'تيم عروة نجيب', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 97/100' },
        { name: 'براء عادل درويش', amount: 'الجزء 29', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 96/100' },
        { name: 'زكريا زياد مصطفى', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 96/100' },
        { name: 'ماجد طلحت الحريري', amount: 'الأجزاء 1–2، 29–30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 96/100' },
        { name: 'محمد عبدالله عطايا', amount: 'الجزء 29', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 96/100' },
        { name: 'محمد عدنان محمد عرفان شعبان', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 96/100' },
        { name: 'محمد احمد العبد الاحمد', amount: 'الأجزاء 29–30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'ممتاز – 95/100' },
        { name: 'يوسف عبد الله عنتر', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 94/100' },
        { name: 'عبد الخالق زياد النمر', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 93/100' },
        { name: 'عبد الهادي محمد عسل', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 93/100' },
        { name: 'محمد عبد الله عنتر', amount: 'الأجزاء 1، 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 92/100' },
        { name: 'ناصر سامر سويد', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 92/100' },
        { name: 'يزن طاهر الطحان', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 92/100' },
        { name: 'إبراهيم علاء الدين محروس', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 91/100' },
        { name: 'براء محمود زينو', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 91/100' },
        { name: 'ريان زاهر السمان', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 91/100' },
        { name: 'عبد المؤمن محمد حمادة', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 91/100' },
        { name: 'أحمد وسيم حبيب', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد جداً – 90/100' },
        { name: 'محمد عمار خربوطلي', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 89/100' },
        { name: 'يامن أحمد زينو', amount: 'الأجزاء 1–3', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 89/100' },
        { name: 'حسن حسن حسن', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 88/100' },
        { name: 'عبد السلام نور الدين خربطلي', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 88/100' },
        { name: 'علاء أيمن محمد علي', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 88/100' },
        { name: 'محمد تامر المدني', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 88/100' },
        { name: 'علي أنس عبيد', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 87/100' },
        { name: 'عمر فاروق الطحان', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 87/100' },
        { name: 'يحيى عصام القاضي', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 87/100' },
        { name: 'يزن عبد الرحمن شعبان', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 87/100' },
        { name: 'مرهف محمد انس قصار', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 86/100' },
        { name: 'نور الدين بسام الحافظ', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 86/100' },
        { name: 'يحيى سليمان محمد علي', amount: 'الأجزاء 29–30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 86/100' },
        { name: 'خالد معن خربوطلي', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 85/100' },
        { name: 'مصعب فايز اللبان', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 85/100' },
        { name: 'يحيى مجد قلعجي', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 85/100' },
        { name: 'أحمد زياد النمر', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 84/100' },
        { name: 'زيد حسان الخطيب', amount: 'الجزء 1', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 82/100' },
        { name: 'عمر علاء محروس', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 82/100' },
        { name: 'خالد سليمان معتوق', amount: 'الجزء 30', date: 'الاختبار الأوقاف المرحلي – 31-10-2026', note: 'جيد – 81/100' }
    ]
};
(async () => {
    let S;
    try { S = await (await fetch('content/site.json')).json(); }
    catch { S = FALLBACK; }
    let G = []; try { G = await (await fetch('content/gallery.json')).json() } catch { }
    const wa = t => `https://wa.me/${S.whatsapp}${t ? '?text=' + encodeURIComponent(t) : ''}`, tel = S.phone.replace(/\s/g, '');
    const st = t => { const n = Date.now(); return n < +new Date(t.start) ? ['قادمة', 'soon'] : n > +new Date(t.end) + 864e5 ? ['منتهية', 'end'] : ['جارية الآن', 'on'] };
    const curT = S.terms.find(t => st(t)[1] == 'on') || S.terms[S.terms.length - 1];
    // ===== الهيدر =====
    const P = [['index', 'الرئيسية'], ['about', 'عن الجامع'], ['courses', 'الدورات', 1], ['achievements', 'الإنجازات', 1], ['events', 'الفعاليات'], ['honor', 'لوحة الشرف'], ['gallery', 'المعرض'], ['contact', 'تواصل']], cur = document.body.dataset.page;
    set('#hdr', `<a class="brand" href="index.html"><img src="assets/logo.png" alt="شعار جامع النور"><span>جامع النور</span></a><button id="burger" aria-label="القائمة">☰</button><nav id="menu">${P.map(([k, t, d]) => d ? `<div class="dd"><a href="${k}.html" class="${k == cur ? 'act' : ''}">${t}</a><button class="car" aria-label="القائمة الفرعية">▾</button><div class="dd-m">${S.terms.map(x => `<a href="${k}.html#${x.id}">${x.title}</a>`).join('')}</div></div>` : `<a href="${k}.html" class="${k == cur ? 'act' : ''}">${t}</a>`).join('')}<a class="nav-cta" href="register.html">سجّل الآن</a><button id="themeBtn" aria-label="تبديل الوضع الليلي والنهاري">🌙</button></nav>`);
    $('#burger').onclick = () => $('#menu').classList.toggle('open');
    // ===== الوضع الليلي/النهاري =====
    {
        const root = document.documentElement; root.dataset.theme = localStorage.getItem('jn-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        const tb = $('#themeBtn'); const ic = () => tb.textContent = root.dataset.theme == 'dark' ? '☀️' : '🌙'; ic();
        tb.onclick = () => { root.dataset.theme = root.dataset.theme == 'dark' ? 'light' : 'dark'; localStorage.setItem('jn-theme', root.dataset.theme); ic() }
    }
    { const pg = document.createElement('div'); pg.id = 'prog'; document.body.append(pg); addEventListener('scroll', () => { const h = document.documentElement; pg.style.width = h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100 + '%' }, { passive: true }) }
    $$('.car').forEach(b => b.onclick = e => { e.stopPropagation(); b.parentElement.classList.toggle('open') });
    document.addEventListener('click', e => { if (!e.target.closest('.dd')) $$('.dd.open').forEach(d => d.classList.remove('open')) });
    $$('.dd-m a').forEach(a => a.onclick = () => $('#menu').classList.remove('open'));
    // ===== شريط الإعلانات =====
    if ($('#tick') && S.announcements && S.announcements.length) {
        const it = S.announcements.map(a => `<span><i>✦</i>${a}</span>`).join('');
        set('#tick', `<div class="trun">${it}${it}</div>`); $('#tickBar').hidden = false;
    }
    // ===== الفوتر =====
    set('#ftr', `<div class="ft"><div><div class="fb"><img src="assets/logo.png" alt=""><b>جامع النور<br>كفربطنا</b></div><p>${S.tagline}</p><div class="soc"><a href="${S.facebook}" target="_blank" rel="noopener" aria-label="فيسبوك">${ICO.fb}</a><a href="${wa()}" target="_blank" rel="noopener" aria-label="واتساب">${ICO.wa}</a><a href="tel:${tel}" aria-label="اتصال">${ICO.phone}</a></div></div>
<div><h5>الموقع</h5>${P.map(([k, t]) => `<a href="${k}.html">${t}</a>`).join('')}</div>
<div><h5>الدورات</h5>${S.terms.map(x => `<a href="courses.html#${x.id}">${x.title}</a>`).join('')}<a href="register.html">التسجيل في الدورة</a><a href="achievements.html">الإنجازات</a></div>
<div><h5>تواصل معنا</h5><a class="ci" href="${S.mapUrl}" target="_blank" rel="noopener"><i>${ICO.pin}</i><span>${S.address}</span></a><a class="ci" href="tel:${tel}"><i>${ICO.phone}</i><span dir="ltr">${S.phone}</span></a><a class="ci" href="${wa()}" target="_blank" rel="noopener"><i>${ICO.wa}</i><span>واتساب مباشر</span></a><a class="ci" href="${S.facebook}" target="_blank" rel="noopener"><i>${ICO.fb}</i><span>صفحتنا على فيسبوك</span></a></div></div>
<div class="ft-bot"><p>© ${new Date().getFullYear()} جامع النور – كفربطنا</p><span>﴿ اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ ﴾</span></div>`);
    document.body.insertAdjacentHTML('beforeend', `<a class="fab" href="${wa('السلام عليكم')}" target="_blank" rel="noopener">${ICO.wa}<span>واتساب</span></a><button class="totop" id="totop" aria-label="العودة للأعلى">↑</button>`);
    const totop = $('#totop'); addEventListener('scroll', () => totop.classList.toggle('show', scrollY > 600), { passive: true }); totop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
    // ===== السلايدر مع تأثير الكتابة =====
    if ($('#slider')) {
        const n = S.slides.length; let i = 0, tm, ty;
        set('#slider', `${S.slides.map((s, k) => `<figure class="sl ${k ? '' : 'on'}"><img src="${s.img}" alt="" ${k ? 'loading="lazy"' : ''}><figcaption><p class="v" data-v="${s.text.replace(/"/g, '&quot;')}"></p><span>${s.ref}</span></figcaption></figure>`).join('')}<div class="rays"></div><div class="sl-top"><img src="assets/logo.png" alt=""><h1><span>جامع النور</span><small>كفربطنا</small></h1></div><button class="sl-a p" aria-label="السابق">›</button><button class="sl-a n" aria-label="التالي">‹</button><div class="sl-dots">${S.slides.map((_, k) => `<button aria-label="شريحة ${k + 1}"></button>`).join('')}</div>`);
        const type = k => { clearInterval(ty); const el = $$('.sl')[k].querySelector('.v'), txt = el.dataset.v; el.innerHTML = '<span class="tw"></span><span class="caret"></span>'; const tw = el.querySelector('.tw'); let c = 0; ty = setInterval(() => { tw.textContent = txt.slice(0, ++c); if (c >= txt.length) clearInterval(ty) }, 65) };
        const go = k => { i = (k + n) % n; $$('.sl').forEach((e, j) => e.classList.toggle('on', j == i)); $$('.sl-dots button').forEach((e, j) => e.classList.toggle('on', j == i)); type(i) }, play = () => { clearInterval(tm); tm = setInterval(() => go(i + 1), 9000) };
        go(0); play(); $('.sl-a.p').onclick = () => { go(i - 1); play() }; $('.sl-a.n').onclick = () => { go(i + 1); play() }; $$('.sl-dots button').forEach((b, k) => b.onclick = () => { go(k); play() });
        let x0; $('#slider').addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); $('#slider').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { go(d > 0 ? i - 1 : i + 1); play() } });
        $('#slider').onmouseenter = () => clearInterval(tm); $('#slider').onmouseleave = play
    }
    const regT = S.terms.find(t => t.open && st(t)[1] != 'end') || curT; const btns = `<a class="btn" href="register.html">التسجيل في الدورة الحالية</a><a class="btn wa" href="${wa('السلام عليكم، أريد الاستفسار عن دورات جامع النور')}" target="_blank" rel="noopener">تواصل عبر واتساب</a>`;
    set('#slCta', btns); set('#ctaB', btns + `<a class="btn ghost" href="courses.html">تصفّح الدورات</a>`);
    // ===== العداد التنازلي للدورة القادمة =====
    if ($('#cdown')) {
        const nxt = S.terms.filter(t => st(t)[1] == 'soon').sort((a, b) => +new Date(a.start) - +new Date(b.start))[0];
        if (nxt) {
            $('#cdSec').hidden = false;
            const tgt = +new Date(nxt.start);
            const render = () => {
                let df = Math.max(0, tgt - Date.now()) / 1000;
                const d = Math.floor(df / 86400); df %= 86400, h = Math.floor(df / 3600), m = Math.floor(df % 3600 / 60), s = Math.floor(df % 60);
                set('#cdown', `<h3>انطلاق ${nxt.title}</h3><p>${nxt.range} – سارع بالتسجيل قبل اكتمال المقاعد</p><div class="cd-cells"><div class="cd-cell"><b>${String(d).padStart(2, '0')}</b><span>يوم</span></div><div class="cd-cell"><b>${String(h).padStart(2, '0')}</b><span>ساعة</span></div><div class="cd-cell"><b>${String(m).padStart(2, '0')}</b><span>دقيقة</span></div><div class="cd-cell"><b>${String(s).padStart(2, '0')}</b><span>ثانية</span></div></div><p style="margin:1.4rem 0 0"><a class="btn" href="register.html">احجز مقعد ابنك الآن</a></p>`);
            };
            render(); setInterval(render, 1000);
        }
    }
    // ===== المحتوى =====
    const stat = s => `<div class="stat rv"><i>${s.icon || ''}</i>${num(s.n, s.plus)}<span>${s.label}</span></div>`; set('#stats', S.stats.map(stat).join(''));
    set('#aboutText', S.about.text); if (S.about.mission) { set('#mission', `<span>رسالتنا</span><p>${S.about.mission.text}</p>`); set('#pillars', S.about.mission.pillars.map(x => card(x.icon, x.title, x.text)).join('')) } set('#why', (S.about.why || []).map(w => `<li class="rv">${w}</li>`).join(''));
    set('#services', (S.about.services || []).map(x => card(x.icon, x.title, x.text)).join(''));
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
    // ===== روزنامة الفعاليات =====
    if ($('#evBoard')) {
        const EV = (S.events && S.events.length) ? S.events : FALLBACK.events;
        const MF = new Intl.DateTimeFormat('ar-SY', { month: 'long', year: 'numeric' });
        const pad = n => String(n).padStart(2, '0');
        let cm = new Date(); cm.setDate(1);
        const render = () => {
            const y = cm.getFullYear(), m = cm.getMonth();
            const first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate();
            const t = new Date(), key = d => `${y}-${pad(m + 1)}-${pad(d)}`;
            let cells = '';
            for (let i = 0; i < first; i++) cells += '<span class="cal-d off"></span>';
            for (let d = 1; d <= dim; d++) {
                const has = EV.some(e => e.date === key(d));
                const isT = d == t.getDate() && m == t.getMonth() && y == t.getFullYear();
                cells += `<span class="cal-d ${has ? 'ev' : ''} ${isT ? 'today' : ''}">${d}</span>`;
            }
            const ups = EV.filter(e => +new Date(e.date) >= +new Date(key(1))).sort((a, b) => +new Date(a.date) - +new Date(b.date)).slice(0, 6);
            set('#evBoard', `<div class="cal-wrap"><div class="cal rv"><div class="cal-h"><button id="calP" aria-label="الشهر السابق">›</button><b>${MF.format(cm)}</b><button id="calN" aria-label="الشهر التالي">‹</button></div><div class="cal-g"><span class="dn">أحد</span><span class="dn">اثنين</span><span class="dn">ثلاثاء</span><span class="dn">أربعاء</span><span class="dn">خميس</span><span class="dn">جمعة</span><span class="dn">سبت</span>${cells}</div></div><div class="ev-list">${ups.length ? ups.map(e => { const d = new Date(e.date); return `<div class="ev-card"><div class="ev-date"><b>${d.getDate()}</b><span>${d.toLocaleDateString('ar-SY', { month: 'long' })}</span></div><div><h4>${e.title}</h4><p>${e.desc || ''}</p><time>${e.time || ''}</time></div></div>` }).join('') : '<p class="empty">لا فعاليات مجدولة هذا الشهر.</p>'}</div></div>`);
            $('#calP').onclick = () => { cm.setMonth(cm.getMonth() - 1); render() };
            $('#calN').onclick = () => { cm.setMonth(cm.getMonth() + 1); render() };
        };
        render();
    }
    // ===== لوحة شرف الحفّاظ =====
    if ($('#honorGrid')) {
        const H = (S.honor && S.honor.length) ? S.honor : FALLBACK.honor;
        set('#honorGrid', `<div class="honor-grid">${H.map(h => `<div class="h-card rv"><span class="h-medal">🏅</span>${h.photo ? `<img class="h-photo" src="${h.photo}" alt="${h.name}" loading="lazy">` : `<span class="h-avatar">${h.name.trim()[0]}</span>`}<h4>${h.name}</h4><span class="h-amt">${h.amount}</span><small>${h.date || ''}</small>${h.note ? `<div class="h-seal">✔ ${h.note}</div>` : ''}</div>`).join('')}</div>`);
    }
    // ===== حركة الظهور + العدادات =====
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