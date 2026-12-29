// يفحص ملفات content قبل النشر: أي خطأ يوقف البناء ويبقى الموقع المنشور كما هو.
import { existsSync, readFileSync } from 'fs';
const errors = [], text = v => typeof v == 'string' && v.trim() != '';
const read = f => {
    try { return JSON.parse(readFileSync(`content/${f}`, 'utf8')) }
    catch (e) { errors.push(`${f}: الملف غير مقروء، تأكد من الفواصل وعلامات الاقتباس (${e.message})`) }
};
const list = (f, v, check) => {
    if (v === undefined) return;
    if (!Array.isArray(v)) return errors.push(`${f}: لازم يكون قائمة بين [ ]`);
    v.forEach((x, i) => { const m = check(x ?? {}); if (m) errors.push(`${f}: العنصر رقم ${i + 1} ${m}`) });
};
const isDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);

const site = read('site.json');
if (site) {
    for (const k of ['whatsapp', 'phone', 'address', 'mapUrl']) if (!text(site[k])) errors.push(`site.json: الحقل ${k} ناقص`);
    list('site.json (terms)', site.terms ?? null, t => !text(t.title) ? 'بدون title' : !isDate(t.start) || !isDate(t.end) ? 'تاريخ start أو end غير صحيح' : !existsSync(t.img ?? '') ? `الصورة غير موجودة: ${t.img}` : '');
    if (!/^\d{10,15}$/.test(site.whatsapp)) errors.push('site.json: الحقل whatsapp لازم يكون أرقام فقط مع رمز الدولة، مثال: 963944354157');
    const F = ['student', 'age', 'grade', 'hifz', 'parent', 'date', 'subject', 'msg', 'note'];
    list('site.json (topics)', site.topics ?? null, t => !text(t.id) || !text(t.title) ? 'بدون id أو title' : !Array.isArray(t.fields) || t.fields.some(f => !F.includes(f)) ? `فيه حقل غير معروف، المسموح: ${F.join(', ')}` : t.fields.includes('msg') && !text(t.msgLabel) ? 'بدون msgLabel' : '');
    list('site.json (slides)', site.slides ?? null, s => !text(s.text) || !text(s.ref) ? 'بدون text أو ref' : !existsSync(s.img ?? '') ? `الصورة غير موجودة: ${s.img}` : '');
}
list('news.json', read('news.json'), n => text(n) ? '' : 'لازم يكون نصاً');
const honor = read('honor.json');
if (honor) list('honor.json (students)', honor.students ?? null, h => !text(h.name) ? 'بدون name' : !text(h.amount) ? 'بدون amount' : h.photo && !existsSync(h.photo) ? `الصورة غير موجودة: ${h.photo}` : '');

if (errors.length) { console.error('أخطاء في المحتوى:\n- ' + errors.join('\n- ')); process.exit(1) }
console.log('content: ok');
