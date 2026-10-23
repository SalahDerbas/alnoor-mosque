# موقع جامع النور – كفربطنا

موقع static بالكامل (HTML/CSS/JS) – عربي RTL.

- **المحتوى**: `content/site.json` (نصوص، أرقام، دورات، مواعيد، تواصل). عدّل هناك فقط.
- **الصور والفيديو**: ضعها في `gallery/<اسم الألبوم>/`. يتم اكتشافها تلقائياً عند البناء (`node scripts/gallery.mjs`) – على Vercel يعمل تلقائياً.
- **الموقع على Vercel**: Import من GitHub، بدون Framework (Other). الإعدادات في `vercel.json`.
- **محلياً**: `npm run dev`
- **مواقيت الصلاة**: إحداثيات وطريقة الحساب في `site.json` → `prayer`.
