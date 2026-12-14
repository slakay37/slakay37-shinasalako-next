"""Build a private 1:1 Founder Coaching plan page for one applicant.

usage: python3 build.py intake/<slug>.json   ->  out/<slug>/index.html
Shina's constants (who he is, the offer, the roadmap shape) live here.
Everything about the applicant comes from the intake file.
"""
import base64, html, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
I = json.load(open(sys.argv[1]))
E = lambda s: html.escape(str(s), quote=False)
PRICE = "₦750,000"

def font(name, fam, weight):
    b = base64.b64encode(open(os.path.join(HERE, name), "rb").read()).decode()
    return f"@font-face{{font-family:'{fam}';src:url(data:font/woff;base64,{b}) format('woff');font-weight:{weight};font-style:normal;font-display:swap}}"

head = open(os.path.join(HERE, "head.html")).read()
tail = open(os.path.join(HERE, "tail.html")).read()

# ---- brand: navy darks, orange accent, Outfit headlines, Inter body
for a, b in [("--accent:#7cd4ff;", "--accent:#FF6B00;"), ("--accent-deep:#4fc1f5;", "--accent-deep:#E05E00;"),
             ("--accent-ink:#0b4f8a;", "--accent-ink:#A34400;"), ("--accent-rgb:124,212,255;", "--accent-rgb:255,107,0;"),
             ("--dark:#0a0a0a;", "--dark:#0B1830;"), ("--dark-2:#111311;", "--dark-2:#0E1E38;"),
             ("--dark-card:#161816;", "--dark-card:#102545;"), ("--ink:#0e0e0e;", "--ink:#13294B;"),
             ("--ink-soft:#4b4b50;", "--ink-soft:#4A5A6E;"), ("--soft-on-dark:#b8b8bd;", "--soft-on-dark:#C4D2E3;")]:
    assert a in head, a
    head = head.replace(a, b)
for a, b in [("#161816", "#102545"), ("#0a0a0a", "#0B1830"), ("#0f110e", "#0E1E38"), ("#0c0e0b", "#0B1830"),
             ("#080808", "#0A1629"), ("#2a2c27", "#13294B"), ("#4b4e45", "#3D5A80"), ("#8a8d82", "#8FA3BD"), ("color:#7a7a80", "color:#A9BBD3"), ("color:#8f8f96", "color:#A9BBD3")]:
    head = head.replace(a, b)
fonts = font("outfit.woff", "Outfit", "100 900") + font("inter-r.woff", "Inter", 400) + font("inter-b.woff", "Inter", 600)
head = head.replace("<style>", "<style>\n" + fonts + "\nbody{font-family:Inter,\"Helvetica Neue\",Arial,sans-serif}"
                    "h1,h2,h3,h4,.display,.statement,.big-line,.n,.amt,.ap,.big,.pn{font-family:Outfit,Inter,Arial,sans-serif}"
                    ".sample-flag{position:fixed;left:24px;right:24px;bottom:12px;border-radius:999px;z-index:99;background:#FF6B00;color:#0E1E38;"
                    "font:600 13px Inter,Arial;text-align:center;padding:8px 24px}\n", 1)
p = I["prospect"]; first = p["first_name"]
head = (head.replace("[YOUR COMPANY] × [PROSPECT NAME] · The plan</title>", f"Shina Salako × {E(p['name'])} · Your 90-day plan</title>\n<meta name=\"claude:search\" content=\"A private coaching plan page for one founder: their situation, a before and after diagram of who runs what, a 90-day plan, a weekly rhythm, the economics and one price for 1:1 Founder Coaching. A scrolling proposal, like a one-page pitch.\">")
            .replace("[ONE SENTENCE ON WHAT THIS PLAN DOES FOR THEM]", E(I["hero"]["sub"]))
            .replace("[YOUR COMPANY] × [PROSPECT NAME]", f"Shina Salako × {E(p['name'])}")
            .replace("[THE HERO HEADLINE, ONE LINE]", E(I["hero"]["l1"] + " " + I["hero"]["l2"]))
            .replace("[YOUR DECK URL]", E(I.get("url", "https://shinasalako.com"))))

H, S, D = I["hero"], I["situation"], I["diagnosis"]
out = []
w = out.append
w('<body>\n<script>document.documentElement.className+=" js"</script>\n<div class="progress" id="progress"></div>')
if I.get("sample"):
    w('<div class="sample-flag">Sample page for review · the founder on this page is fictional</div>')
w(f'<nav id="nav"><span class="brand"><span class="bl">Shina Salako</span><span class="bs">SS</span> <b>×</b> {E(first)}<span class="bl"> {E(p["last_name"])}</span></span>'
  f'<span class="navwhere">Private plan page · {E(I["year"])}</span></nav>')

# HERO
w(f'''<header><div class="bg"><div class="grid-lines"></div></div><div class="inner wrap">
<div class="overline">Private plan page<span class="sep"> · </span><br class="mbr">Prepared for {E(p["name"])}</div>
<h1 class="display">{E(H["l1"])}<br>{E(H["l2"])}<br><em>{E(H["turn"])}</em></h1>
<p class="sub">{E(H["sub"])}</p>
<div class="actions"><a class="btn btn-accent" href="#situation">See the plan <span class="arw">&rarr;</span></a><a class="btn btn-ghost" href="#offer">The coaching <span class="arw">&rarr;</span></a></div>
<div class="meta">
<div><span class="k">Prepared for</span><span class="v">{E(p["name"])} · {E(p["title"])}, {E(p["company"])}</span></div>
<div><span class="k">From</span><span class="v">Shina Salako · Author, The Entrepreneur Operating System</span></div>
<div><span class="k">Coaching</span><span class="v">3 months · 1:1 Founder Coaching</span></div>
<div><span class="k">The end state</span><span class="v">{E(H["end_state"])}</span></div>
</div></div></header>''')

def stat(i, n, l, cnt=True):
    return f'<div class="st fa d{i}"><div class="n{" cnt" if cnt else ""}">{E(n)}</div><div class="l">{E(l)}</div></div>'

sec = [0]
def num():
    sec[0] += 1
    return f"{sec[0]:02d}"

# 01 SITUATION
w(f'''<section class="dark reframe" id="situation"><span class="secnum">{num()}</span><div class="wrap">
<div class="label rv">Where {E(first)} is today</div>
<p class="statement rv" style="margin-top:28px">“{E(S["quote"])}” <em>{E(S["reframe"])}</em></p>
<div class="cols"><div class="rv"><p><strong>{E(S["built_head"])}</strong> {E(S["built"])}</p><p>{E(S["depends"])}</p></div>
<div class="rv"><p><strong>{E(S["next_head"])}</strong> {E(S["next"])}</p><p>{E(S["three_moves"])}</p></div></div>
<div class="stat-strip rv" style="margin-top:clamp(48px,6vw,80px)">{"".join(stat(i+1, n, l, c) for i, (n, l, c) in enumerate(S["stats"]))}</div>
</div></section>''')

# 02 WHO
w(f'''<section><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">Who you’d work with</div>
<h2 class="display rv" style="margin-top:26px">I was the bottleneck in my own business.</h2>
<p class="lede rv">I started SALCOMMS in 2009 with ₦30,000 borrowed from a neighbour, and for years every call, payment and installation ran through me. The five systems in the book are how I built my way out, one system at a time.</p></div>
<div class="stat-strip light-strip rv">{stat(1,"17","years building SALCOMMS")}{stat(2,"25","people on the team today")}{stat(3,"2","books on running a business")}{stat(4,"5","systems you work through")}</div>
<p class="op-negline rv"><b>I won’t run your business for you.</b> I’ll sit with you every other week while you put your plan in place, ask the questions you’d rather avoid, and hold you to what you said you’d do.</p>
</div></section>''')

# 03 DIAGNOSIS diagram
T = D["today"] + [""] * 7; R = D["roles"] + [""] * 7
pos = [(225,97,175,78),(350,161,300,142),(368,295,318,276),(290,397,240,378),(160,397,110,378),(82,295,32,276),(100,161,50,142)]
tasks = "".join(f'<rect x="{rx}" y="{ry}" width="100" height="30" rx="15" fill="#102545" stroke="rgba(255,255,255,.3)"/><text x="{x}" y="{y}">{E(T[i])}</text>' for i, (x, y, rx, ry) in enumerate(pos))
rpos = [(580,186,120,640,205),(770,186,120,830,205),(548,296,104,600,315),(683,296,104,735,315),(818,296,104,870,315),(612,386,112,668,405),(746,386,112,802,405)]
roles = "".join(f'<rect x="{rx}" y="{ry}" width="{rw}" height="30" rx="15" fill="#102545" style="stroke:rgba(var(--accent-rgb),.5)"/><text x="{tx}" y="{ty}">{E(R[i])}</text>' for i, (rx, ry, rw, tx, ty) in enumerate(rpos))
w(f'''<section class="dark dark-2"><span class="secnum">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">The diagnosis · {E(D["weakest"])}</div>
<h2 class="display rv" style="margin-top:26px">{E(D["headline"])}</h2><p class="lede rv">{E(D["lede"])}</p></div>
<div class="net-wrap rv"><div class="net-grid">
<svg viewBox="20 0 420 470" role="img" aria-label="Today: seven kinds of work that all run through {E(first)}"><defs><radialGradient id="glowA" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-opacity=".3" style="stop-color:var(--accent)"/><stop offset="100%" stop-opacity="0" style="stop-color:var(--accent)"/></radialGradient></defs><g font-family="Inter,Arial" text-anchor="middle"><text class="fa d1" x="225" y="34" fill="#C4D2E3" font-size="11.5" font-weight="700" letter-spacing="2.5">TODAY</text></g>
<g stroke="rgba(255,255,255,.55)" stroke-width="1.6" fill="none"><path class="dr" pathLength="1" d="M225 240 L225 108"/><path class="dr" pathLength="1" d="M225 240 L350 172"/><path class="dr" pathLength="1" d="M225 240 L368 291"/><path class="dr" pathLength="1" d="M225 240 L290 378"/><path class="dr" pathLength="1" d="M225 240 L160 378"/><path class="dr" pathLength="1" d="M225 240 L82 291"/><path class="dr" pathLength="1" d="M225 240 L100 172"/></g>
<circle cx="225" cy="240" r="100" fill="url(#glowA)"/>
<g class="fa d1" font-family="Inter,Arial" text-anchor="middle"><circle cx="225" cy="240" r="58" fill="#0E1E38" stroke-width="2.5" style="stroke:var(--accent)"/><text x="225" y="245" fill="#fff" font-size="14" font-weight="700">{E(first)}</text></g>
<g class="fa d2" font-family="Inter,Arial" text-anchor="middle" font-size="11" font-weight="700" fill="#fafafa">{tasks}</g>
<text class="fa d3" x="225" y="448" text-anchor="middle" fill="#C4D2E3" font-family="Inter,Arial" font-size="11.5">{E(D["today_caption"])}</text></svg>
<div class="net-arrow fa d4" aria-hidden="true"><svg class="na-h" viewBox="0 0 100 40"><path class="flow" d="M10 26 H80" stroke-width="2" fill="none" style="stroke:var(--accent)"/><path d="M78 19 L92 26 L78 33 z" style="fill:var(--accent)"/><text x="50" y="12" text-anchor="middle" font-family="Inter,Arial" font-size="10.5" font-weight="700" letter-spacing="2" style="fill:var(--accent)">90 DAYS</text></svg><svg class="na-v" viewBox="0 0 220 70"><path class="flow" d="M110 4 V52" stroke-width="2" fill="none" style="stroke:var(--accent)"/><path d="M103 50 L110 64 L117 50 z" style="fill:var(--accent)"/><text x="126" y="38" font-family="Inter,Arial" font-size="10.5" font-weight="700" letter-spacing="2" style="fill:var(--accent)">90 DAYS</text></svg></div>
<svg viewBox="525 0 420 470" role="img" aria-label="After: named people own the work, and {E(first)} leads them"><defs><radialGradient id="glowB" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-opacity=".3" style="stop-color:var(--accent)"/><stop offset="100%" stop-opacity="0" style="stop-color:var(--accent)"/></radialGradient></defs><g font-family="Inter,Arial" text-anchor="middle"><text class="fa d1" x="735" y="34" font-size="11.5" font-weight="700" letter-spacing="2.5" style="fill:var(--accent)">AFTER</text></g>
<g class="late" stroke-width="1.4" fill="none" style="stroke:rgba(var(--accent-rgb),.55)"><path class="dr" pathLength="1" d="M735 138 L640 186"/><path class="dr" pathLength="1" d="M735 138 L830 186"/><path class="dr" pathLength="1" d="M700 201 L770 201"/><path class="dr" pathLength="1" d="M640 216 L600 296"/><path class="dr" pathLength="1" d="M640 216 L735 296"/><path class="dr" pathLength="1" d="M830 216 L735 296"/><path class="dr" pathLength="1" d="M830 216 L870 296"/><path class="dr" pathLength="1" d="M652 311 L683 311"/><path class="dr" pathLength="1" d="M787 311 L818 311"/><path class="dr" pathLength="1" d="M600 326 L668 386"/><path class="dr" pathLength="1" d="M735 326 L668 386"/><path class="dr" pathLength="1" d="M735 326 L802 386"/><path class="dr" pathLength="1" d="M870 326 L802 386"/></g>
<circle cx="735" cy="112" r="70" fill="url(#glowB)"/>
<g class="fa d2" font-family="Inter,Arial" text-anchor="middle"><rect x="670" y="86" width="130" height="52" rx="14" fill="#0E1E38" stroke-width="2.5" style="stroke:var(--accent)"/><text x="735" y="109" fill="#fff" font-size="14" font-weight="700">{E(first)}</text><text x="735" y="127" font-size="10" font-weight="700" letter-spacing="1.5" style="fill:var(--accent)">CEO</text></g>
<g class="fa d3" font-family="Inter,Arial" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fafafa">{roles}</g>
<text class="fa d4" x="735" y="448" text-anchor="middle" fill="#C4D2E3" font-family="Inter,Arial" font-size="11.5">{E(D["after_caption"])}</text></svg>
</div></div>
<div class="wf-note">{"".join(f'<div class="wn rv"><h4>{E(h)}</h4><p>{E(t)}</p></div>' for h, t in D["notes"])}</div>
</div></section>''')

# 04 THE PLAN (their three moves + weekly review)
P = I["plan"]
w(f'''<section><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">Your 90-day plan</div><h2 class="display rv" style="margin-top:26px">{E(P["headline"])}</h2><p class="lede rv">{E(P["lede"])}</p></div>
<div class="steps">{"".join(f'<div class="step-card rv"><div class="pill">{E(m["pill"])}</div><h4>{E(m["title"])}</h4><p>{E(m["text"])}</p><div class="metric">{E(m["metric"])}</div></div>' for m in P["moves"])}</div>
</div></section>''')

# 05 REBALANCE
B = I["week"]
segs = B["segments"]
def row(t, s, key):
    return (f'<div class="alloc-row rv"><div class="ah"><span class="t">{t}</span><span class="s">{E(s)}</span></div><div class="bar">'
            + "".join(f'<div class="seg s{i+1}" style="--w:{g[key]}%">{E(g["name"]) if g[key] >= 12 else ""}</div>' for i, g in enumerate(segs)) + '</div></div>')
keys = ["#13294B", "#3D5A80", "#8FA3BD", "var(--accent-deep)", "rgba(var(--accent-rgb),.35);border:1px solid var(--hair)"]
w(f'''<section><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">Your week</div><h2 class="display rv" style="margin-top:26px">{E(B["headline"])}</h2><p class="lede rv">{E(B["lede"])}</p></div>
<div class="alloc">{row("Your week today", B["today"], "now")}{row("Your week by month three", B["after"], "after")}
<div class="alloc-key rv">{"".join(f'<span><i style="background:{keys[i]}"></i>{E(g["name"])}</span>' for i, g in enumerate(segs))}</div></div>
<p class="alloc-note rv">{E(B["note"])}</p></div></section>''')

# 06 RHYTHM
RH = I["rhythm"]
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
cells = "".join(f'<div class="hd">{d}<span class="sub2">{E(RH["who"][i])}</span></div>' for i, d in enumerate(days))
cells += '<div class="hd offd">Sat<span class="sub2">Off</span></div><div class="hd offd">Sun<span class="sub2">Off</span></div>'
cells += "".join(f'<div class="tk">{E(t)}</div>' for t in RH["team"]) + '<div class="tk offd">Family and rest</div><div class="tk offd">Church and family</div>'
cells += '<div class="rowlab2"><span>Your time that day, in minutes</span></div>'
for i, (m, why) in enumerate(RH["minutes"]):
    hot = " hot" if m else ""
    u = f"min · {E(why)}" if why else "min"
    cells += f'<div class="mn{hot} fa d{i+1}"><span class="v">{m}</span><span class="u">{u}</span></div>'
cells += '<div class="mn offd fa d6"><span class="v">0</span><span class="u">min</span></div><div class="mn offd fa d7"><span class="v">0</span><span class="u">min</span></div>'
w(f'''<section class="dark dark-2"><span class="secnum">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">The operating rhythm</div><h2 class="display rv" style="margin-top:26px">{E(RH["headline"])}</h2><p class="lede rv">{E(RH["lede"])}</p></div>
<div class="rb rv"><div class="rb-grid">{cells}</div></div><p class="rb-hint">Swipe to see the full week &rarr;</p>
<div class="meta-metric rv rb-sum"><div class="mm-l">What it asks of you</div><h3>About an hour a week on your own numbers.<br><b>One hour with me</b>, every other week.</h3>
<p>The minutes on this board are the weekly CEO review and the check-ins your team brings to you, nothing else. The first month asks more: expect two or three extra hours writing things down and handing the first decisions over. After that, the hours start coming back.</p></div>
</div></section>''')

# 07 SCOREBOARD
M = I["scoreboard"]
w(f'''<section class="dark"><span class="secnum">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">The weekly CEO review</div><h2 class="display rv" style="margin-top:26px">One page of numbers, every week.</h2><p class="lede rv">{E(M["lede"])}</p></div>
<div class="dash">{"".join(f'<div class="dcard rv"><div class="dp">{E(c["area"])}</div><ul>' + "".join(f"<li>{E(x)}</li>" for x in c["metrics"]) + f'<li class="star">{E(c["star"])}</li></ul></div>' for c in M["cards"])}</div>
<div class="meta-metric rv"><div class="mm-l">The number we watch together</div><h3>{E(M["meta"])}, <b>every week</b>.</h3><p>{E(M["meta_why"])}</p></div>
</div></section>''')

# 08 ROADMAP
RM = I["roadmap"]
w(f'''<section class="dark dark-2"><span class="secnum">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">Three months · six sessions</div><h2 class="display rv" style="margin-top:26px">Something ships in the first fortnight.</h2><p class="lede rv">{E(RM["lede"])}</p></div>
<div class="phases">{"".join(f'<div class="phase{" first" if i == 0 else ""} rv"><div class="pn">{E(ph["name"])}</div><div class="wk">{E(ph["when"])}</div><h4>{E(ph["title"])}</h4><ul>' + "".join(f"<li>{E(o)}</li>" for o in ph["outcomes"]) + "</ul></div>" for i, ph in enumerate(RM["phases"]))}</div>
</div></section>''')

# 09 WHAT THIS IS
W = I["what"]
w(f'''<section><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">The coaching · What this is</div><h2 class="display rv" style="margin-top:26px">Not another seminar.</h2><p class="lede rv">{E(W["lede"])}</p></div>
<div class="what-cols">
<div class="what-card rv"><div class="et">What 1:1 Founder Coaching is not</div><h3>Not a course.<br>Not a manager for hire.</h3><p>{E(W["tried"])}</p><p>At your stage the gap isn’t knowledge. It’s putting what you already know in place, week after week, while the business keeps running.</p></div>
<div class="what-card rv"><div class="et">What 1:1 Founder Coaching is</div><h3>Your plan, run with me<br><b>one move at a time.</b></h3><p>Every other week we sit for an hour with your plan and your numbers. You bring what moved and what didn’t. We decide the next move together, and you leave with one or two things to do before we meet again.</p><p><strong>You do the work, and you keep it.</strong> At the end of three months the systems are written down, your team runs them, and the weekly review is a habit, not a session with me.</p></div>
</div></div></section>''')

# 10 ECONOMICS
EC = I["economics"]
w(f'''<section class="dark"><span class="secnum">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">The economics</div><h2 class="display rv" style="margin-top:26px">{E(EC["headline"])}</h2></div>
<div class="math-open rv"><p class="big-line"><b>{E(EC["at_stake"])}</b><br>{E(EC["depends"])}</p><p>{E(EC["staying_put"])}</p></div>
<div class="alt-cards">{"".join(f'<div class="alt rv"><div class="an">{E(a["name"])}</div><div class="ap">{E(a["price"])}</div><div class="aper">{E(a["per"])}</div><p>{E(a["why"])}</p></div>' for a in EC["alternatives"])}</div>
<div class="payback rv"><h3>It pays back on <b>{E(EC["pays_back"])}</b>.</h3><p><strong>About ₦8,300 a day for the three months.</strong> {E(EC["unit"])}</p><p>{E(EC["payback_math"])}</p></div>
<div class="negs">
<div class="neg rv"><h4>The first month is work</h4><p>Writing things down and handing decisions over takes your time before it gives any back. Expect two or three extra hours a week in month one.</p></div>
<div class="neg rv"><h4>Some handovers will wobble</h4><p>A decision you hand over will sometimes come back wrong. That’s why every handover has a limit and a check, so a mistake stays small while your person learns.</p></div>
<div class="neg rv"><h4>I can’t do it for you</h4><p>If the moves don’t happen between sessions, the sessions become conversations. The plan works when you work it.</p></div>
</div>
<p class="closeline rv">If running the plan alone feels right, it works, and your check-in partners will help. <b>If you want someone to hold you to it, this is that.</b></p>
<p class="fineprint rv">{E(EC["fineprint"])}</p>
</div></section>''')

# 11 OFFER (the price appears exactly once, here)
w(f'''<section class="offer" id="offer"><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap"><div class="box rv">
<div class="label">The coaching</div>
<div class="badges fa d1"><span>For founders with a written plan</span><span>A short call before anyone pays</span><span class="ghostb">1:1 Founder Coaching</span></div>
<div class="price"><span class="amt"><b>{PRICE}</b></span><span class="term">Three months · six one-to-one sessions · or in two payments of ₦400,000</span></div>
<div class="pr-chips"><span class="fa d2"><b>About ₦8,300</b> a day</span><span class="fa d3">Pays back on <b>{E(EC["pays_back"])}</b></span><span class="fa d4">Ends in three months. <b>You keep the systems.</b></span></div>
<p class="subprice">Six sessions built around the 90-day plan you already wrote. Not a course, and not someone to run the business for you.</p>
<div class="incl">
<div class="inc fa d1"><div><h4>Six 1:1 sessions</h4><p>An hour each, every other week, online, around your plan.</p></div></div>
<div class="inc fa d2"><div><h4>Accountability between sessions</h4><p>A short WhatsApp check-in on the move you committed to.</p></div></div>
<div class="inc fa d3"><div><h4>Your weekly CEO review</h4><p>One page of numbers, set up in the first fortnight and read together.</p></div></div>
<div class="inc fa d4"><div><h4>Decision Map and handovers</h4><p>We grow your map and hand decisions over, each with a limit and a check.</p></div></div>
<div class="inc fa d5"><div><h4>Your written processes</h4><p>Reviewed against the SOP template until your team can run them without you.</p></div></div>
<div class="inc fa d6"><div><h4>The Founder Diagnostic, three times</h4><p>At the start, at six weeks and at the end, so you can see what changed.</p></div></div>
<div class="inc fa d7"><div><h4>A place on the next Beyond You</h4><p>For you, or a manager you want to bring up alongside you.</p></div></div>
<div class="inc fa d8"><div><h4>Your next 90 days</h4><p>The last session writes the plan you run on your own after we finish.</p></div></div>
</div>
<p class="valnote"><b>The comparison that matters.</b> Set it against another quarter of every call, payment and complaint coming to you, and the contracts you can’t take on while that’s true.</p>
<div class="cta-row2"><a class="btn btn-accent" href="mailto:hello@shinasalako.com?subject={E(I["email_subject"])}">Reply to start <span class="arw">&rarr;</span></a><p class="quiet">There’s no rush and no countdown. If the timing isn’t right, say so and keep running your plan.</p></div>
</div></div></section>''')

# 12 PROOF
PR = I["proof"]
w(f'''<section><span class="secnum" style="color:var(--accent-deep)">{num()}</span><div class="wrap">
<div class="sec-head"><div class="label rv">What we have to go on</div><h2 class="display rv" style="margin-top:26px">{E(PR["headline"])}</h2></div>
<div class="rcards">{"".join(f'<div class="rcard rv"><div class="avatar">{E(c["initials"])}</div><div class="big">{E(c["result"])}</div><div class="who">{E(c["name"])}</div><div class="rrole">{E(c["context"])}</div></div>' for c in PR["cards"])}</div>
<p class="r-fine rv">{E(PR["fine"])}</p></div></section>''')

# CLOSE + FOOTER
C = I["close"]
w(f'''<div class="horizon"><div class="bg"></div><div class="inner wrap"><div class="label rv">The horizon</div>
<h2 class="display rv" style="font-size:clamp(34px,5.4vw,84px)">{E(C["line"])}<br><em>{E(C["turn"])}</em></h2>
<p class="rv">{E(C["where"])}</p>
<div class="actions rv"><a class="btn btn-accent" href="mailto:hello@shinasalako.com?subject={E(I["email_subject"])}">Reply to start <span class="arw">&rarr;</span></a></div></div></div>
<footer><div class="wrap"><div class="cta-row"><h2 class="rv">One system at a time.<br><em>Starting with yours.</em></h2>
<div class="who rv"><div><div class="name">Shina Salako</div><div class="role">Author, The Entrepreneur Operating System</div><a href="mailto:hello@shinasalako.com">hello@shinasalako.com</a></div>
<div><div class="name">Prepared for</div><div class="role">{E(p["name"])} · {E(p["company"])}</div></div></div></div>
<div class="base"><span>© {E(I["year"])} Shina Salako · shinasalako.com</span><span>Private · Prepared for {E(p["name"])}</span></div></div></footer>''')

slug = os.path.splitext(os.path.basename(sys.argv[1]))[0]
od = os.path.join(HERE, "out", slug); os.makedirs(od, exist_ok=True)
open(os.path.join(od, "index.html"), "w").write(head + "\n".join(out) + "\n" + tail)
print(os.path.join(od, "index.html"))
