// نماذج التسجيل والتواصل: تجمع المعلومات وتجهّزها كنص رسالة واتساب.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const latin = s => s.replace(/[٠-٩۰-۹]/g, d => d.charCodeAt(0) & 15); // الأرقام العربية ← 0-9
const opt = a => `<option value="">اختر</option>` + a.map(x => `<option>${esc(x)}</option>`).join('');

const FIELDS = S => ({
    student: { label: 'اسم الطالب الثلاثي', line: 'اسم الطالب', req: 'اكتب اسم الطالب', html: a => `<input ${a} autocomplete="off">` },
    age: { label: 'العمر', line: 'العمر', half: 1, req: 'اكتب عمر الطالب بالأرقام', ok: v => +v >= 3 && +v <= 90, html: a => `<input ${a} inputmode="numeric" maxlength="2">` },
    grade: { label: 'الصف الدراسي', line: 'الصف الدراسي', half: 1, req: 'اختر الصف', html: a => `<select ${a}>${opt(S.grades)}</select>` },
    hifz: { label: 'كم يحفظ من القرآن الكريم؟', line: 'محفوظه من القرآن', req: 'اختر مقدار الحفظ', html: a => `<select ${a}>${opt(S.hifz)}</select>` },
    parent: { label: 'رقم الأب أو الأم', line: 'رقم ولي الأمر', req: 'اكتب رقماً صحيحاً، مثل 0944123456', ok: v => /^\+?\d{8,15}$/.test(v.replace(/[\s-]/g, '')), html: a => `<input ${a} type="tel" dir="ltr" autocomplete="tel" placeholder="09xxxxxxxx">` },
    date: { label: 'يوم الغياب', line: 'يوم الغياب', req: 'اختر يوم الغياب', html: a => `<input ${a} type="date">` },
    name: { label: 'اسمك', line: 'الاسم', req: 'اكتب اسمك', html: a => `<input ${a} autocomplete="name">` },
    subject: { label: 'عن شو الموضوع؟', line: 'الموضوع', req: 'اكتب عنوان الموضوع بكلمتين', html: a => `<input ${a} maxlength="80">` },
    msg: { label: 'رسالتك', line: 'الرسالة', req: 'اكتب رسالتك', html: a => `<textarea ${a} rows="3" maxlength="900"></textarea>` },
    note: { label: 'ملاحظات (اختياري)', line: 'ملاحظات', html: a => `<textarea ${a} rows="2" maxlength="500"></textarea>` }
});

// box: عنصر فيه .c-form و .c-chat | cfg: { intro, fields:[اسم أو {id,label}], send }
export function compose(box, S, cfg) {
    const F = FIELDS(S), list = cfg.fields.map(f => typeof f == 'string' ? { id: f, ...F[f] } : { ...F[f.id], ...f });
    const form = box.querySelector('.c-form'), chat = box.querySelector('.c-chat');
    form.innerHTML = list.map(f => `<div class="f ${f.half ? 'half' : ''}"><label for="f-${f.id}">${esc(f.label)}</label>${f.html(`id="f-${f.id}" name="${f.id}" aria-describedby="e-${f.id}"`)}<p class="err" id="e-${f.id}" hidden></p></div>`).join('')
        + `<button class="btn wa" type="submit">${cfg.send}</button><p class="hint">بينفتح واتساب والرسالة جاهزة، وما عليك إلا تضغط إرسال.</p>`;
    chat.innerHTML = `<div class="bubble"><p>${esc(cfg.intro).replace(/\n/g, '<br>')}</p>${list.map(f => `<p class="ln" data-f="${f.id}"${f.req ? '' : ' hidden'}><b>${esc(f.line)}:</b> <span></span></p>`).join('')}</div><div class="sent" hidden role="status"></div>`;
    form.hidden = chat.hidden = false;
    const val = f => { const v = form.elements[f.id].value.trim(); return f.id == 'date' && v ? new Intl.DateTimeFormat('ar-SY', { weekday: 'long', day: 'numeric', month: 'long', numberingSystem: 'latn', timeZone: 'UTC' }).format(new Date(v)) : v };
    const text = () => cfg.intro + '\n\n' + list.filter(val).map(f => `▪️ ${f.line}: ${val(f)}`).join('\n');
    const bad = f => { const v = val(f), b = f.req && (!v || f.ok && !f.ok(v)), e = form.querySelector('#e-' + f.id), i = form.elements[f.id]; e.hidden = !b; e.textContent = b ? f.req : ''; i.setAttribute('aria-invalid', !!b); return b };
    form.oninput = e => {
        const f = list.find(x => x.id == e.target.name); if (!f) return;
        if (f.id == 'age' || f.id == 'parent') e.target.value = latin(e.target.value);
        const ln = chat.querySelector(`[data-f="${f.id}"]`), v = val(f); ln.querySelector('span').textContent = v; ln.classList.toggle('full', !!v); if (!f.req) ln.hidden = !v;
        if (e.target.getAttribute('aria-invalid') == 'true') bad(f);
    };
    const d = form.elements.date; if (d) { const n = new Date(); d.value = new Date(n - n.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); d.dispatchEvent(new Event('input', { bubbles: true })) }
    form.onsubmit = e => {
        e.preventDefault(); const wrong = list.filter(bad);
        if (wrong.length) return form.elements[wrong[0].id].focus();
        const t = text(), url = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`; open(url, '_blank', 'noopener');
        const s = chat.querySelector('.sent'); s.hidden = false; chat.classList.add('go');
        s.innerHTML = `<b>الرسالة جاهزة بواتساب</b><p>اضغط إرسال هناك حتى توصلنا. إذا ما انفتح واتساب:</p><div class="row"><a class="btn sm wa" href="${esc(url)}" target="_blank" rel="noopener">افتح واتساب</a><button class="btn sm line" type="button">انسخ الرسالة</button></div>`;
        s.querySelector('button').onclick = async ev => { try { await navigator.clipboard.writeText(t); ev.target.textContent = 'انتسخت الرسالة' } catch { ev.target.textContent = 'تعذّر النسخ' } };
        s.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
}
