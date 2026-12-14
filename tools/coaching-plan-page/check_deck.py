#!/usr/bin/env python3
"""Verify an offer deck before it goes live.

Usage: check_deck.py <index.html> --price '$48K' [--name 'Dana Whitfield']... [--orphans] [--allow-placeholders]
Tier 1 (always, stdlib only): source checks. Tier 2 (if Playwright is installed): layout, contrast and
animation end states at 1440/768/500. Exit 1 on any failure.
"""
import argparse
import re
import sys
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("page")
ap.add_argument("--price", required=True)
ap.add_argument("--name", action="append", default=[])
ap.add_argument("--orphans", action="store_true", help="also flag single short words stranded on a headline's last line")
ap.add_argument("--allow-placeholders", action="store_true", help="template mode: bracketed placeholders are expected")
A = ap.parse_args()
PAGE = Path(A.page).resolve()
SRC = PAGE.read_text(encoding="utf-8")
WIDTHS = [1440, 768, 500]
BANNED = ["unlock", "unleash", "game-changing", "ever-evolving", "revolutionary", "skyrocket", "!"]
PLACEHOLDER = re.compile(r"\[[A-Z][A-Z0-9 ,'/-]{2,}\]")
fails = []


def source_checks():
    text = re.sub(r"<style>.*?</style>|<script>.*?</script>", "", SRC, flags=re.S)
    if chr(0x2014) in SRC:
        fails.append("em dash present")
    if SRC.count(A.price) != 1:
        fails.append("price %r appears %d times, must be exactly once" % (A.price, SRC.count(A.price)))
    if '<span class="amt"><b>%s</b></span>' % A.price not in SRC:
        fails.append("price is not inside <span class=\"amt\"><b>...</b></span>")
    for n in A.name:
        pat = r"\s*".join(map(re.escape, n.split()))
        for m in re.finditer(pat, text, flags=re.I):
            if m.group(0) not in (n, n.upper()):
                fails.append("name spelling: %r (expected %r)" % (m.group(0), n))
    if 'name="robots" content="noindex"' not in SRC:
        fails.append("noindex missing")
    nums = [int(x) for x in re.findall(r'<span class="secnum"[^>]*>(\d+)</span>', SRC)]
    if nums != list(range(1, len(nums) + 1)):
        fails.append("secnum sequence broken: %s" % nums)
    for h in re.findall(r"<h[123][^>]*>(.*?)</h[123]>", SRC, flags=re.S):
        plain = re.sub(r"<[^>]+>", "", h).lower()
        for b in BANNED:
            if b in plain:
                fails.append("banned headline token %r in: %s" % (b, plain.strip()[:60]))
    for s in re.findall(r'\bsrc="([^"]+)"', SRC):
        if not re.match(r"(https?:)?//|data:", s) and not (PAGE.parent / s).exists():
            fails.append("missing file: src=%s" % s)
    if not A.allow_placeholders:
        left = [m.group(0) for m in PLACEHOLDER.finditer(text)]
        if left:
            fails.append("%d placeholders left, first: %s" % (len(left), ", ".join(left[:5])))
    if re.search(r'<link[^>]+href="http', SRC) or re.search(r"<script[^>]+\bsrc=", SRC) or "@import" in SRC:
        fails.append("external stylesheet, script or @import: the page must be self-contained")


FORCE = (".js .rv{opacity:1!important;transform:none!important}header{min-height:760px!important}"
         ".js .dr{stroke-dashoffset:0!important}.js .fa{opacity:1!important}.js .win rect{opacity:1!important}"
         ".js .lane .to{opacity:1!important;transform:none!important}.js .alloc-row .seg{flex-basis:var(--w)!important}"
         "*{animation:none!important;transition:none!important}")
GRIDS = ".stat-strip,.steps,.rcards,.dash,.alt-cards,.phases,.negs,.lanes,.wf-note,.seats,.incl,.what-cols"
DOM_JS = r"""(orphans) => { const out = []; const W = document.documentElement.clientWidth;
const inScroller = el => { for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
document.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect(); if (!r.width || (el.closest('svg') && el.tagName !== 'svg')) return;
  if ((r.right > W + 1 || r.left < -1) && !inScroller(el) && !el.classList.contains('secnum') && !el.closest('header .bg,.horizon .bg') && getComputedStyle(el).position !== 'fixed') out.push('overflows viewport: ' + el.tagName + '.' + el.className + ' right=' + Math.round(r.right));
  if (!el.closest('svg,nav') && !el.classList.contains('secnum') && !inScroller(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && (r.left < 16 || r.right > W - 16)) out.push('gutter under 16px: ' + el.tagName + '.' + el.className + ' "' + el.textContent.trim().slice(0, 30) + '"');
  const o = getComputedStyle(el).overflowX; if ((o === 'auto' || o === 'scroll') && el.scrollWidth > el.clientWidth + 2 && !el.classList.contains('rb')) out.push('hidden horizontal scroll inside .' + el.className); });
document.querySelectorAll('svg text').forEach(t => { const sv = t.ownerSVGElement; if (!sv.getBoundingClientRect().width) return; const vb = sv.viewBox.baseVal; if (!vb || !vb.width) return; const b = t.getBBox(); if (b.x < vb.x - 1 || b.x + b.width > vb.x + vb.width + 1 || b.y < vb.y - 1 || b.y + b.height > vb.y + vb.height + 1) out.push('svg text outside viewBox: "' + t.textContent + '"'); });
const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(Number); return {r:p[0], g:p[1], b:p[2], a:p.length > 3 ? p[3] : 1}; };
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
const bgOf = el => { let stack = []; for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); const c = parse(s.backgroundColor); if (s.backgroundImage !== 'none' && (!c || c.a === 0)) { if (p.closest('header,.horizon,.offer .box')) return {r:10,g:10,b:10,a:1}; } if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let base = {r:250,g:249,b:246}; for (let i = stack.length - 1; i >= 0; i--) { const c = stack[i]; base = {r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a), b: c.b * c.a + base.b * (1 - c.a)}; } return base; };
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const seen = new Set();
while (walker.nextNode()) { const n = walker.currentNode; if (!n.nodeValue.trim()) continue; const el = n.parentElement; if (seen.has(el) || el.closest('svg,script,nav') || !el.getClientRects().length || el.classList.contains('secnum')) continue; seen.add(el);
  const s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none') continue; const fg = parse(s.color); if (!fg) continue; const bg = bgOf(el);
  const fgc = {r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a)}; const L1 = lum(fgc), L2 = lum(bg); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
  const size = parseFloat(s.fontSize), need = (size >= 24 || (size >= 18.66 && parseInt(s.fontWeight) >= 700)) ? 3 : 4.5;
  if (ratio < need) out.push('contrast ' + ratio.toFixed(2) + ' < ' + need + ': "' + n.nodeValue.trim().slice(0, 40) + '" (' + el.tagName + '.' + el.className + ')'); }
document.querySelectorAll('.dark [class]').forEach(el => { const s = getComputedStyle(el); const bg = parse(s.backgroundColor), fg = parse(s.color); if (bg && bg.a > .9 && lum(bg) > .8 && fg && lum(fg) > .8) out.push('white on white in .dark: ' + el.className); });
document.querySelectorAll('GRIDS').forEach(g => { const kids = [...g.children].filter(k => k.getBoundingClientRect().width > 0); if (kids.length < 3) return; const rows = {}; kids.forEach(k => { const t = Math.round(k.getBoundingClientRect().top); rows[t] = (rows[t] || 0) + 1; }); const c = Object.keys(rows).map(Number).sort((a, b) => a - b).map(t => rows[t]); if (c.length > 1 && c[0] >= 3 && c[c.length - 1] === 1) out.push('grid widow in .' + g.className.split(' ')[0] + ' rows=' + c.join('/')); });
if (orphans) document.querySelectorAll('h1,h2,h3,h4,.statement,.big-line,.lede').forEach(h => { const words = []; const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const t = tw.currentNode, re = /\S+/g; let m; while ((m = re.exec(t.nodeValue))) { const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); const rs = [...r.getClientRects()].filter(x => x.width); if (rs.length) words.push({w: m[0], top: Math.round(rs[rs.length - 1].top)}); } }
  const tops = [...new Set(words.map(x => x.top))].sort((a, b) => a - b); if (tops.length < 2) return; const last = words.filter(x => x.top === tops[tops.length - 1]); if (last.length === 1 && last[0].w.replace(/[^A-Za-z0-9$]/g, '').length < 12) out.push('orphan "' + last[0].w + '" ending "' + h.textContent.trim().slice(0, 50) + '"'); });
return out; }""".replace("GRIDS", GRIDS)
END_JS = r"""(allow) => { const bad = []; const ph = t => allow && /\[/.test(t);
document.querySelectorAll('.rv').forEach(el => { if (el.getClientRects().length && !el.classList.contains('in')) bad.push('.rv never revealed: ' + el.className + ' "' + el.textContent.trim().slice(0, 30) + '"'); });
document.querySelectorAll('.fa').forEach(el => { if (!el.getClientRects().length || (el.ownerSVGElement && !el.ownerSVGElement.getClientRects().length)) return; if (parseFloat(getComputedStyle(el).opacity) < .99) bad.push('.fa still faded: ' + (el.textContent || '').trim().slice(0, 30)); });
document.querySelectorAll('.dr').forEach(el => { if (el.ownerSVGElement.getClientRects().length && Math.abs(parseFloat(getComputedStyle(el).strokeDashoffset)) > .01) bad.push('.dr path not drawn'); });
const amt = document.querySelector('.offer .amt b'); if (amt && !/\d/.test(amt.textContent) && !ph(amt.textContent)) bad.push('.amt end state: ' + amt.textContent);
document.querySelectorAll('.cnt').forEach(el => { if (!/\d/.test(el.textContent) && !ph(el.textContent)) bad.push('.cnt end state: ' + el.textContent); });
return bad; }"""


def layout_checks(sync_playwright):
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome", headless=True)
        except Exception:
            browser = p.chromium.launch(headless=True)
        for w in WIDTHS:
            page = browser.new_page(viewport={"width": w, "height": 900})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(PAGE.as_uri())
            page.add_style_tag(content=FORCE)
            page.wait_for_timeout(300)
            for item in dict.fromkeys(page.evaluate(DOM_JS, A.orphans)):
                fails.append("[%d] %s" % (w, item))
            fails.extend("[%d] page js error: %s" % (w, e) for e in errors)
            page.close()
            page = browser.new_page(viewport={"width": w, "height": 900})
            page.goto(PAGE.as_uri())
            total, y = page.evaluate("document.documentElement.scrollHeight"), 0
            while y < total:
                page.evaluate("window.scrollTo(0,%d)" % y)
                page.wait_for_timeout(120)
                y += 500
            page.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)")
            page.wait_for_timeout(3500)
            fails.extend("[%d] end state: %s" % (w, item) for item in page.evaluate(END_JS, A.allow_placeholders))
            page.close()
        browser.close()


source_checks()
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None
if sync_playwright:
    layout_checks(sync_playwright)
else:
    print("WARN layout checks skipped: pip install playwright && playwright install chromium")
if fails:
    print("FAIL (%d)" % len(fails))
    for f in fails:
        print(" -", f)
    sys.exit(1)
print("PASS" if sync_playwright else "PASS (source only)")
