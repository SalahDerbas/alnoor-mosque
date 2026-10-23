// يقرأ مجلد gallery: كل مجلد فرعي = ألبوم. يضاف أي صورة/فيديو تلقائياً.
import { readdirSync, statSync, writeFileSync } from 'fs'; import { join, extname } from 'path';
const IMG = ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'], VID = ['.mp4', '.webm', '.mov'];
const albums = [];
const scan = (dir, name) => {
    const items = [];
    for (const f of readdirSync(dir).sort((a, b) => a.localeCompare(b, 'ar', { numeric: true }))) {
        const p = join(dir, f), s = statSync(p);
        if (s.isDirectory()) { scan(p, f); continue }
        const e = extname(f).toLowerCase(), src = '/' + p.split('\\').join('/').split('/').map(encodeURIComponent).join('/');
        if (IMG.includes(e)) items.push({ src, type: 'image' }); else if (VID.includes(e)) items.push({ src, type: 'video' })
    }
    if (items.length) albums.push({ name, items })
};
scan('gallery', 'عام');
writeFileSync('content/gallery.json', JSON.stringify(albums));
console.log('gallery:', albums.map(a => a.name + ' ' + a.items.length).join(' | ') || 'empty');
