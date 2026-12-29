// مشهد النور: النور ينزل من هلال اللوغو، يكتب "جامع النور"، ثم يضيء صورة الجامع خلفه.
// assets/logo-map.webp مستخرجة من اللوغو نفسه: النصف الأيسر (حدود الخط، ترتيب الكتابة)، والأيمن (ميل السطح للإضاءة).
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = steps => `precision highp float;
uniform vec2 R,P;uniform vec4 L,FA,FB;uniform float T,I,X,H,S;uniform sampler2D M,A,B;
vec4 map(vec2 q){vec2 c=clamp(q,.004,.996);vec4 m=texture2D(M,vec2(c.x*.5,c.y));vec2 o=abs(q-c);m.r-=(o.x+o.y)*8.;return m;}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=(p-L.xy)/L.zw,lq=(P-L.xy)/L.zw;
 float d=distance(p,P),n=hash(p),U=min(R.x,R.y);
 // أشعة تمر من بين الحروف
 float s=0.,w=1.,sw=0.;vec2 g=(lq-q)/float(${steps})*.92,r=q+g*n;
 for(int i=0;i<${steps};i++){r+=g;vec4 m=map(r);float o=smoothstep(.49,.53,m.r)*step(m.g,T);s+=(1.-o)*w;sw+=w;w*=.965;}
 s/=sw;s*=s;s=mix(1.,s*s,.9);
 // الصورة: معتمة بالليل وتضيء حول النور
 vec3 pa=texture2D(A,p/R*FA.xy+FA.zw).rgb,pb=texture2D(B,p/R*FB.xy+FB.zw).rgb;
 vec3 ph=mix(pa,pb,smoothstep(0.,1.,X*1.6-d/length(R)*.6-.0))*S;
 float lum=dot(ph,vec3(.3,.59,.11));
 vec3 warm=vec3(1.,.84,.58);
 float fall=I/(1.+pow(d/(U*.52),2.2));
 vec3 c=vec3(.014,.045,.145)*(.7+1.2*lum);
 c+=pow(ph,vec3(1.5))*vec3(1.,.87,.66)*fall*1.75*mix(.22,1.,s);
 c+=warm*s*I*(.62/(1.+pow(d/(U*.10),2.))+.17/(1.+pow(d/(U*.42),2.)));
 // اللوغو
 vec4 m=map(q);float px=.55*446./(160./4.)/L.z;
 float a=smoothstep(.5-px*.5,.5+px*.5,m.r),on=smoothstep(0.,.012,T-m.g);
 vec2 k=(texture2D(M,vec2(.5+clamp(q.x,.004,.996)*.5,clamp(q.y,.004,.996))).rg-.5)*2.;
 vec3 N=normalize(vec3(-k*1.25,.75)),V=normalize(vec3(P-p,L.w*.3));
 float df=max(dot(N,V),0.),sp=pow(max(dot(N,normalize(V+vec3(0.,0.,1.))),0.),26.);
 vec3 b=mix(vec3(.035,.13,.42),vec3(.13,.36,.92),smoothstep(.05,.62,df));
 b=mix(b,vec3(.56,.83,1.),smoothstep(.6,1.,df));b+=warm*sp*.55*I;
 float sh=smoothstep(.34,.56,map(q+(lq-q)*.035).r)*step(m.g,T);
 c*=1.-.45*sh*(1.-a);
 c=mix(c,b,a*on);
 // رأس القلم المضيء
 float e=abs(T-m.g),f=exp(-e*70.)*smoothstep(1.04,.98,T)*step(.001,T);
 c+=(warm*1.5*a+vec3(1.,.72,.38)*.75*smoothstep(.12,.5,m.r)*(1.-a))*f;
 c*=mix(1.,smoothstep(0.,.35,1.-p.y/R.y)*.75+.25,H);
 gl_FragColor=vec4(c+(n-.5)/160.,1.);}`;

export function light(hero, { photos, long = false }) {
    const lamp = hero.querySelector('.lamp'), cv = document.createElement('canvas');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
    cv.setAttribute('aria-hidden', 'true');
    hero.style.setProperty('--photo', `url("${new URL(photos[0], document.baseURI).href}")`);
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    const none = { show() { } };
    if (!gl || gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision < 16) return none;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS(touch ? 14 : 26))); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return none }
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const u = {}; for (const k of 'R P L FA FB T I X H S M A B'.split(' ')) u[k] = gl.getUniformLocation(pr, k);
    const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0])); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t };
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    const img = async s => { const i = new Image(); i.src = s; await i.decode(); return i };
    const up = async (t, s) => { const i = await img(s); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); t.r = i.width / i.height; return t };
    const cache = {}, photo = s => cache[s] ??= up(tex(), s);
    const M = tex(); let A = tex(), B = A, mix = 1, seen = 0, q = 1, W = 0, Hh = 0, D = 1, t0 = 0, raf = 0, vis = true, last = 0, slow = 0;
    let px = null, lx, ly, ready = false;
    const DUR = long ? 4200 : 1700;
    const size = () => { D = Math.min(devicePixelRatio || 1, touch ? 1.6 : 1.5) * q; W = cv.width = Math.round(hero.clientWidth * D); Hh = cv.height = Math.round(hero.clientHeight * D); gl.viewport(0, 0, W, Hh) };
    // object-fit: cover للصورة داخل الخامة
    const fit = t => { const c = W / Hh, r = t.r || 1; return r > c ? [c / r, 1, (1 - c / r) / 2, 0] : [1, r / c, 0, (1 - r / c) * .45] };
    const ease = x => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
    const draw = now => {
        const h = hero.getBoundingClientRect(), l = lamp.getBoundingClientRect(), L = [(l.left - h.left) * D, (l.top - h.top) * D, l.width * D, l.height * D];
        const k = still ? 1 : Math.min(1, (now - t0) / DUR), T = ease(k) * 1.06;
        // مسار النور: الهلال ثم الكرتين ثم قلب اللوغو، وبعدها يتبع المؤشر أو يتهادى
        const path = [[.46, .09], [.46, .25], [.52, .42], [.55, .6]], f = Math.min(2.999, T * 3.2), i = f | 0, m = f - i;
        let gx = path[i][0] + (path[i + 1][0] - path[i][0]) * m, gy = path[i][1] + (path[i + 1][1] - path[i][1]) * m;
        gx = L[0] + gx * L[2]; gy = L[1] + gy * L[3];
        if (k == 1 && !still) { const s = (now - t0 - DUR) / 1000, r = Math.min(1, s / 3); gx += Math.sin(s * .42) * L[2] * .34 * r; gy += Math.sin(s * .61) * L[3] * .2 * r; if (px) { gx = px[0] * D; gy = px[1] * D } }
        const c = still || lx == null ? 1 : k < 1 ? .3 : .045; lx = lx == null ? gx : lx + (gx - lx) * c; ly = ly == null ? gy : ly + (gy - ly) * c;
        seen = still ? 1 : Math.min(1, seen + .02); if (mix < 1) mix = still ? 1 : Math.min(1, mix + .012);
        gl.uniform2f(u.R, W, Hh); gl.uniform2f(u.P, lx, ly); gl.uniform4fv(u.L, L); gl.uniform1f(u.T, T); gl.uniform1f(u.I, .3 + .7 * ease(k)); gl.uniform1f(u.X, mix); gl.uniform1f(u.H, 1); gl.uniform1f(u.S, A.r || B.r ? 1 : 0);
        gl.uniform4fv(u.FA, fit(A)); gl.uniform4fv(u.FB, fit(B));
        [[M, u.M], [A, u.A], [B, u.B]].forEach(([t, loc], n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc, n) }); gl.activeTexture(gl.TEXTURE0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = now => {
        raf = 0; if (!vis || !ready) return;
        const dt = now - last;
        if (touch && now - t0 > DUR + 2500 && dt < 30) { raf = requestAnimationFrame(loop); return } // يوفّر البطارية بعد انتهاء الكتابة
        last = now; draw(now); if (still) return;
        // إذا كان الجهاز بطيئاً نخفّض الدقة بدل تقطيع الحركة
        if (dt > 42 && dt < 400) { if (++slow > 10 && q > .6) { q -= .15; slow = 0; size() } } else slow = Math.max(0, slow - 1);
        raf = requestAnimationFrame(loop);
    };
    const go = () => { if (!raf && ready) { last = performance.now(); raf = requestAnimationFrame(loop) } };
    cv.addEventListener('webglcontextlost', () => { ready = false; hero.classList.remove('gl') });
    new ResizeObserver(() => { size(); if (still) go() }).observe(hero);
    new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) go() }).observe(hero);
    if (!touch) { hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); px = [e.clientX - r.left, e.clientY - r.top] }); hero.addEventListener('pointerleave', () => px = null) }
    const show = async s => { try { const t = await photo(s); if (t == B) return; A = B.r ? B : t; B = t; mix = A == B ? 1 : 0; if (A == B) seen = 0; if (still) go() } catch { } };
    up(M, 'assets/logo-map.webp').then(() => { hero.prepend(cv); size(); hero.classList.add('gl'); ready = true; t0 = performance.now(); go() }).catch(() => { });
    show(photos[0]);
    return { show };
}
