import datetime
import html
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE_URL = "https://giasulaptrinh.io.vn"
TODAY = datetime.date.today().isoformat()


def node_eval_js(js_files, expr):
    reqs = "; ".join(
        f"require({json.dumps(str(ROOT / f))})" for f in js_files
    )
    script = f"globalThis.window = globalThis; globalThis.document = {{getElementById: () => null}}; {reqs}; console.log(JSON.stringify({expr}));"
    out = subprocess.check_output(["node", "-e", script], text=True, encoding="utf-8")
    return json.loads(out)


def extract_index_data():
    src = (ROOT / "index.html").read_text(encoding="utf-8")
    # Extract COURSES, TEACHERS, FAQ via node vm
    m_c = re.search(r"const COURSES=\[(.*?)\n\];", src, re.S)
    m_t = re.search(r"const TEACHERS=\[(.*?)\n\];", src, re.S)
    m_f = re.search(r"const FAQ=\[(.*?)\];", src, re.S)
    assert m_c and m_t and m_f, "Missing COURSES/TEACHERS/FAQ in index.html"
    js = (
        f"const COURSES=[{m_c.group(1)}\n];\n"
        f"const TEACHERS=[{m_t.group(1)}\n];\n"
        f"const FAQ=[{m_f.group(1)}];\n"
        "console.log(JSON.stringify({COURSES, TEACHERS, FAQ}));"
    )
    out = subprocess.check_output(["node", "-e", js], text=True, encoding="utf-8")
    return json.loads(out)


def fit_title(t, suffix=" | Gia Sư Lập Trình"):
    t = re.sub(r"\s+", " ", t).strip()
    if len(t) + len(suffix) <= 60:
        return t + suffix
    if len(t) <= 60:
        return t
    return t[:57].rstrip() + "..."


def fit_desc(d):
    d = re.sub(r"<[^>]+>", " ", d)
    d = re.sub(r"\s+", " ", d).strip()
    pad = " Học lập trình C++ và thuật toán thi đấu HSG Tin cùng giảng viên đạt giải Quốc gia."
    while len(d) < 120:
        d = d.rstrip(".") + "." + pad
    if len(d) > 150:
        cut = d[:147]
        if " " in cut:
            cut = cut.rsplit(" ", 1)[0]
        d = cut.rstrip(".,;:") + "..."
    return d


def e(s):
    return html.escape(str(s), quote=True)


def render_page(rel_url, title, desc, h1, lead, interactive_hash, body_html, crumb_html="", ld_objs=None):
    canonical = f"{BASE_URL}{rel_url}"
    t_fit = fit_title(title)
    d_fit = fit_desc(desc)
    assert len(t_fit) <= 60, f"Title too long ({len(t_fit)}): {t_fit}"
    assert 120 <= len(d_fit) <= 155, f"Desc len {len(d_fit)}: {d_fit}"

    ld_scripts = ""
    for obj in (ld_objs or []):
        ld_scripts += f'<script type="application/ld+json">{json.dumps(obj, ensure_ascii=False)}</script>\n'

    def nav_lnk(href, label):
        cur = ' aria-current="page"' if rel_url == href or (href == "/wiki/" and rel_url.startswith("/wiki/")) else ""
        return f'<a href="{href}"{cur}>{label}</a>'

    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t_fit)}</title>
<meta name="description" content="{e(d_fit)}">
<link rel="canonical" href="{e(canonical)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="{e(t_fit)}">
<meta property="og:description" content="{e(d_fit)}">
<meta property="og:url" content="{e(canonical)}">
<meta property="og:image" content="{BASE_URL}/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(t_fit)}">
<meta name="twitter:description" content="{e(d_fit)}">
<meta name="twitter:image" content="{BASE_URL}/img/og.png">
<link rel="icon" type="image/png" href="/img/favicon.png">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/seo.css">
{ld_scripts}</head>
<body>
<nav class="s-nav" aria-label="Điều hướng chính">
  <div class="s-wrap s-nav__in">
    <a class="s-brand" href="/"><img src="/img/logo.jpg" alt="Logo Gia Sư Lập Trình" width="36" height="36">GIA SƯ LẬP TRÌNH</a>
    <div class="s-links">
      {nav_lnk("/khoa-hoc/", "Khoá học")}
      <div class="s-grp">
        <button type="button" class="s-gbtn" aria-expanded="false" aria-controls="s-hoc">Học tập <span aria-hidden="true">▾</span></button>
        <div class="s-sub" id="s-hoc">
          {nav_lnk("/wiki/", "Wiki")}
          {nav_lnk("/bai-tap/", "Bài tập")}
          <a href="/#de-thi">Contest</a>
          <a href="/#xep-hang">Bảng xếp hạng</a>
        </div>
      </div>
      <div class="s-grp">
        <button type="button" class="s-gbtn" aria-expanded="false" aria-controls="s-kp">Khám phá <span aria-hidden="true">▾</span></button>
        <div class="s-sub" id="s-kp">
          {nav_lnk("/reels/", "Reels kiến thức")}
          {nav_lnk("/tro-choi/", "Trò chơi")}
          {nav_lnk("/tu-dien/", "Từ điển hàm C++")}
          {nav_lnk("/thong-ke-de-thi/", "Thống kê đề thi")}
        </div>
      </div>
      {nav_lnk("/giang-vien/", "Giảng viên")}
      {nav_lnk("/tao-bai/", "Tạo bài")}
      <a class="s-btn" href="/{e(interactive_hash)}">Mở bản tương tác</a>
    </div>
  </div>
</nav>
<script>
(()=>{{const gs=[...document.querySelectorAll('.s-grp')];const set=(g,o)=>{{g.classList.toggle('is-open',o);g.querySelector('.s-gbtn')?.setAttribute('aria-expanded',o)}};
gs.forEach(g=>g.querySelector('.s-gbtn')?.addEventListener('click',()=>{{const nxt=!g.classList.contains('is-open');gs.forEach(x=>x!==g&&set(x,false));set(g,nxt)}}));
document.addEventListener('click',e=>{{if(!e.target.closest('.s-grp'))gs.forEach(g=>set(g,false))}});
document.addEventListener('keydown',e=>{{if(e.key==='Escape'){{const op=gs.find(g=>g.classList.contains('is-open'));if(op){{set(op,false);op.querySelector('.s-gbtn')?.focus()}}}}}});}})();
</script>
<main class="s-main">
  <div class="s-wrap">
    {f'<div class="s-crumb">{crumb_html}</div>' if crumb_html else ''}
    <h1 class="s-h1">{e(h1)}</h1>
    <p class="s-lead">{e(lead)}</p>
    <div class="s-cta">
      <a class="s-btn" href="/{e(interactive_hash)}">Mở bản tương tác →</a>
      <a class="s-btn s-btn--ghost" href="/dang-ky/">Đăng ký học</a>
    </div>
    {body_html}
  </div>
</main>
<footer class="s-foot">
  <div class="s-wrap s-foot__in">
    <div><strong>GIA SƯ LẬP TRÌNH</strong> · Email: trinhvanson0807@gmail.com · Zalo: 0889 083 645</div>
    <div><a href="/">Trang chủ</a> · <a href="/giang-vien/">Giảng viên</a> · <a href="/thong-ke-de-thi/">Thống kê đề thi</a> · <a href="/tao-bai/">Tạo bài</a></div>
  </div>
</footer>
</body>
</html>
"""


def write_static(rel_url, content, urls):
    rel_clean = rel_url.strip("/")
    out_dir = ROOT / rel_clean if rel_clean else ROOT
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "index.html").write_text(content, encoding="utf-8")
    urls.append(f"{BASE_URL}{rel_url}")


def main():
    idx_data = extract_index_data()
    courses = idx_data["COURSES"]
    teachers = idx_data["TEACHERS"]
    faqs = idx_data["FAQ"]
    wiki = node_eval_js(["wiki.js"], "window.WIKI_DATA")
    tudien = node_eval_js(["tudien.js"], "window.TUDIEN")
    reels = node_eval_js(["reels-data.js"], "window.REELS")
    games = node_eval_js(["game-data.js"], "window.GAME_DATA")

    urls = [f"{BASE_URL}/"]
    seen_titles = set()
    seen_descs = set()

    def emit(rel_url, title, desc, h1, lead, interactive_hash, body_html, crumb_html="", ld_objs=None):
        t_fit = fit_title(title)
        d_fit = fit_desc(desc)
        assert t_fit not in seen_titles, f"Dup title: {t_fit}"
        assert d_fit not in seen_descs, f"Dup desc: {d_fit}"
        seen_titles.add(t_fit)
        seen_descs.add(d_fit)
        html_str = render_page(rel_url, title, desc, h1, lead, interactive_hash, body_html, crumb_html, ld_objs)
        write_static(rel_url, html_str, urls)

    # 1. /khoa-hoc/ & each course
    c_cards = "".join(
        f'<article class="s-card"><span class="s-tag">{e(c["tag"])}</span>'
        f'<h2><a href="/khoa-hoc/{e(c["id"])}/">{e(c["title"])}</a></h2>'
        f'<p>{e(c["short"])}</p><p><b>{c["fee"]:,}đ</b>/buổi · {e(c["sessions"])}</p></article>'
        for c in courses
    )
    emit(
        "/khoa-hoc/",
        "Khoá học lập trình C++ & Thuật toán",
        "Các khoá học lập trình C++ từ cơ bản đến đội tuyển HSG Quốc gia, học phí từ 125.000đ/buổi, luyện tập trên máy chấm tự động 24/7.",
        "Khoá học lập trình C++",
        "Lộ trình 3 cấp độ từ nhập môn C++ đến ôn thi chuyên Tin và đội tuyển HSG Quốc gia.",
        "#khoa-hoc",
        f'<div class="s-grid">{c_cards}</div>',
        '<a href="/">Trang chủ</a> / Khoá học',
    )

    for c in courses:
        road_html = "".join(f"<li><b>{e(r[0])}:</b> {e(r[1])}</li>" for r in c["road"])
        for_who = "".join(f"<li>{e(x)}</li>" for x in c["forWho"])
        outcome = "".join(f"<li>{e(x)}</li>" for x in c["outcome"])
        body = (
            f'<div class="s-sec"><h2>Giới thiệu</h2><p>{e(c["desc"])}</p>'
            f'<p><b>Học phí:</b> {c["fee"]:,}đ/buổi (2 giờ) · <b>Thời lượng:</b> {e(c["sessions"])}</p></div>'
            f'<div class="s-sec"><h2>Phù hợp với ai</h2><ul>{for_who}</ul></div>'
            f'<div class="s-sec"><h2>Kết quả đạt được</h2><ul>{outcome}</ul></div>'
            f'<div class="s-sec"><h2>Lộ trình chi tiết</h2><ol>{road_html}</ol></div>'
        )
        ld_course = {
            "@context": "https://schema.org",
            "@type": "Course",
            "name": c["title"],
            "description": c["desc"],
            "provider": {"@type": "EducationalOrganization", "name": "GIA SƯ LẬP TRÌNH", "sameAs": BASE_URL},
            "offers": {
                "@type": "Offer",
                "category": c["level"],
                "price": str(c["fee"]),
                "priceCurrency": "VND",
            },
        }
        emit(
            f"/khoa-hoc/{c['id']}/",
            c["title"],
            f"{c['title']}: {c['short'].rstrip('. ')}. Học phí {c['fee']:,}đ/buổi 2 giờ.",
            c["title"],
            c["short"],
            f"#{c['id']}",
            body,
            '<a href="/">Trang chủ</a> / <a href="/khoa-hoc/">Khoá học</a> / ' + e(c["title"]),
            [ld_course],
        )

    # 2. /wiki/ & each wiki article
    w_cards = "".join(
        f'<article class="s-card"><span class="s-tag">Cấp {w["cap"]}</span>'
        f'<h2><a href="/wiki/{e(w["id"])}/">{e(w["t"])}</a></h2>'
        f'<p>{e(w["s"])}</p></article>'
        for w in wiki
    )
    ld_wk_bc = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Trang chủ", "item": f"{BASE_URL}/"},
            {"@type": "ListItem", "position": 2, "name": "Wiki Thuật toán", "item": f"{BASE_URL}/wiki/"},
        ],
    }
    emit(
        "/wiki/",
        "Wiki C++ & Thuật toán miễn phí",
        f"Thư viện {len(wiki)} bài giảng C++ và thuật toán miễn phí có minh hoạ Bé VOI, code mẫu và bài tập chấm tự động 24/7.",
        "Wiki Thuật toán C++",
        f"Tổng hợp {len(wiki)} chuyên đề từ nhập môn C++ đến cấu trúc dữ liệu nâng cao, kèm minh hoạ trực quan.",
        "#wiki",
        f'<div class="s-grid">{w_cards}</div>',
        '<a href="/">Trang chủ</a> / Wiki',
        [ld_wk_bc],
    )

    for w in wiki:
        secs_html = ""
        for sec in w.get("sec", []):
            if isinstance(sec, list) and len(sec) >= 2:
                secs_html += f'<section class="s-sec"><h2>{e(sec[0])}</h2>{sec[1]}</section>'
        ld_art_bc = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Trang chủ", "item": f"{BASE_URL}/"},
                {"@type": "ListItem", "position": 2, "name": "Wiki", "item": f"{BASE_URL}/wiki/"},
                {"@type": "ListItem", "position": 3, "name": w["t"], "item": f"{BASE_URL}/wiki/{w['id']}/"},
            ],
        }
        emit(
            f"/wiki/{w['id']}/",
            f"{w['t']} – Wiki C++",
            f"{w['t']}: {w['s'].rstrip('. ')}. Bài giảng C++ kèm ví dụ và bài luyện tập chấm tự động.",
            w["t"],
            w["s"],
            f"#w-{w['id']}",
            secs_html,
            f'<a href="/">Trang chủ</a> / <a href="/wiki/">Wiki</a> / {e(w["t"])}',
            [ld_art_bc],
        )

    # 3. /tu-dien/
    td_cards = "".join(
        f'<article class="s-card"><span class="s-tag">{e(x["c"])}</span>'
        f'<h2><code>{e(x["n"])}</code></h2><p>{e(x["d"])}</p></article>'
        for x in tudien[:30]
    )
    emit(
        "/tu-dien/",
        "Từ điển hàm C++ thi HSG",
        f"Tra cứu nhanh {len(tudien)} hàm và cấu trúc dữ liệu STL C++ hay dùng trong thi HSG Tin học, kèm cú pháp, ví dụ và lỗi hay gặp.",
        "Từ điển hàm C++",
        f"{len(tudien)} hàm và cấu trúc dữ liệu C++ thường gặp trong đề thi HSG, kèm ví dụ chạy thử.",
        "#tu-dien",
        f'<div class="s-grid">{td_cards}</div>',
        '<a href="/">Trang chủ</a> / Từ điển hàm C++',
    )

    # 4. /thong-ke-de-thi/
    emit(
        "/thong-ke-de-thi/",
        "Thống kê đề thi HSG & chuyên Tin",
        "Phân tích tần suất xuất hiện các dạng bài trong đề thi HSG Tin học và tuyển sinh lớp 10 chuyên Tin để ôn tập đúng trọng tâm.",
        "Thống kê đề thi HSG Tin học",
        "Tổng hợp xu hướng ra đề HSG các cấp và gợi ý thứ tự chuyên đề nên ôn trước.",
        "#thong-ke",
        '<div class="s-sec"><h2>Nội dung chính</h2><p>Hệ thống thống kê phân loại các dạng bài: Số học, Mảng đánh dấu, Tổng tiền tố, Hai con trỏ, Tìm kiếm nhị phân, Quy hoạch động, Đồ thị và Cây phân đoạn dựa trên kho đề luyện tập của trung tâm.</p></div>',
        '<a href="/">Trang chủ</a> / Thống kê đề thi',
    )

    # 5. /giang-vien/
    t_cards = "".join(
        f'<article class="s-card"><h2>{e(t["name"])}</h2><p><b>{e(t["role"])}</b></p>'
        f'<ul>{"".join(f"<li>{e(it)}</li>" for it in t["items"])}</ul></article>'
        for t in teachers
    )
    emit(
        "/giang-vien/",
        "Đội ngũ giảng viên HSG Quốc gia",
        "Đội ngũ gia sư là sinh viên IT1 Đại học Bách khoa Hà Nội, đạt giải Nhì, giải Ba HSG Quốc gia môn Tin học, trực tiếp chữa code từng buổi.",
        "Đội ngũ giảng viên",
        "Các gia sư đều từng đạt giải HSG Quốc gia môn Tin học, trực tiếp giảng dạy và chữa bài cho từng học viên.",
        "#giang-vien",
        f'<div class="s-grid">{t_cards}</div>',
        '<a href="/">Trang chủ</a> / Giảng viên',
    )

    # 6. /hoi-dap/
    faq_html = "".join(
        f'<div class="s-sec"><h2>{e(q)}</h2><p>{e(a)}</p></div>' for q, a in faqs
    )
    ld_faq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in faqs
        ],
    }
    emit(
        "/hoi-dap/",
        "Câu hỏi thường gặp về lớp học C++",
        "Giải đáp thắc mắc về học phí (125k–175k/buổi), lịch học online, hoàn tiền khi báo nghỉ trước 2 giờ và hệ thống chấm bài tự động.",
        "Câu hỏi thường gặp",
        "Thông tin chi tiết về hình thức học, học phí theo buổi, test trình độ và chính sách hỗ trợ học viên.",
        "#hoi-dap",
        faq_html,
        '<a href="/">Trang chủ</a> / Hỏi đáp',
        [ld_faq],
    )

    # 7. /bai-tap/
    emit(
        "/bai-tap/",
        "Kho bài tập C++ chấm tự động 24/7",
        "Hơn 140 bài tập C++ từ nhập môn đến đội tuyển HSG Quốc gia, chấm tự động theo từng subtask, có gợi ý thuật toán và bảng xếp hạng.",
        "Bài tập chấm tự động",
        "Luyện tập hơn 140 bài toán phân loại theo độ khó 1–4 sao, chủ đề Wiki và đề thi chính thức.",
        "#bai-tap",
        '<div class="s-sec"><h2>Tính năng luyện tập</h2><p>Lọc bài theo chủ đề, độ khó sao, thuật toán; theo dõi tiến độ từng chuyên đề và tạo contest luyện tập miễn phí.</p></div>',
        '<a href="/">Trang chủ</a> / Bài tập',
    )

    # 8. /reels/
    r_cards = "".join(
        f'<article class="s-card"><span class="s-tag">{e(r["topic"])}</span>'
        f'<h2>{e(r["title"])}</h2><p>{e(r["cap"])}</p></article>'
        for r in reels if r.get("type") == "html"
    )
    emit(
        "/reels/",
        "Reels kiến thức C++ & Thuật toán",
        f"Học nhanh qua {sum(1 for r in reels if r.get('type')=='html')} video minh hoạ tương tác Bé VOI và mẹo tránh lỗi C++ kèm câu hỏi kiểm tra nhanh.",
        "Reels kiến thức",
        "Lướt nhanh các minh hoạ thuật toán trực quan và 6 mẹo C++ thực chiến trong phòng thi HSG.",
        "#reels",
        f'<div class="s-grid">{r_cards}</div>',
        '<a href="/">Trang chủ</a> / Reels kiến thức',
    )

    # 9. /tro-choi/
    emit(
        "/tro-choi/",
        "Trò chơi học lập trình C++",
        f"Rèn tư duy lập trình qua {len(games['doan-output'])} câu Đoán kết quả, {len(games['xep-code'])} màn Xếp dòng code và {len(games['robot-voi'])} màn Robot Bé VOI.",
        "Trò chơi học lập trình",
        "Vừa chơi vừa nắm chắc cú pháp C++, vòng lặp, đệ quy và các thuật toán nền tảng.",
        "#tro-choi",
        f'<div class="s-grid">'
        f'<article class="s-card"><h2>Đoán kết quả</h2><p>{len(games["doan-output"])} câu đọc code C++ và bảng trace từng bước.</p></article>'
        f'<article class="s-card"><h2>Xếp dòng code</h2><p>{len(games["xep-code"])} màn sắp xếp chương trình C++ hoàn chỉnh.</p></article>'
        f'<article class="s-card"><h2>Robot Bé VOI</h2><p>{len(games["robot-voi"])} màn điều khiển Bé VOI dùng Tiến, Quay, Lặp và Hàm F().</p></article>'
        f'</div>',
        '<a href="/">Trang chủ</a> / Trò chơi',
    )

    # 10. /tao-bai/
    emit(
        "/tao-bai/",
        "Tạo bài tập & Contest cho giáo viên",
        "Công cụ giúp giáo viên tạo bài chấm tự động, sinh bộ test và tổ chức contest riêng cho lớp học lập trình C++ miễn phí.",
        "Tạo bài cho giáo viên",
        "Soạn đề, cấu hình giới hạn thời gian/bộ nhớ và mở contest luyện tập cho học sinh ngay trên web.",
        "#tao-bai",
        '<div class="s-sec"><h2>Dành cho giáo viên & học viên</h2><p>Hỗ trợ tạo bài riêng, quản lý test và theo dõi kết quả nộp bài của lớp học.</p></div>',
        '<a href="/">Trang chủ</a> / Tạo bài',
    )

    # 11. /dang-ky/
    emit(
        "/dang-ky/",
        "Đăng ký học gia sư lập trình C++",
        "Đăng ký học thử hoặc test trình độ C++ miễn phí. Học phí theo buổi 2 giờ: Cơ bản 125.000đ, Thi đấu 150.000đ, Nâng cao 175.000đ.",
        "Đăng ký học C++",
        "Điền thông tin để được xếp lớp phù hợp hoặc liên hệ trực tiếp qua Zalo 0889 083 645 (hỗ trợ 20h – 23h hằng ngày).",
        "#dang-ky",
        '<div class="s-sec"><h2>Thông tin liên hệ</h2><p>Điện thoại / Zalo: <b>0889 083 645</b> · Email: <b>trinhvanson0807@gmail.com</b></p></div>',
        '<a href="/">Trang chủ</a> / Đăng ký học',
    )

    # Write sitemap.xml
    sm_items = "\n".join(
        f"  <url><loc>{html.escape(u)}</loc><lastmod>{TODAY}</lastmod></url>" for u in urls
    )
    (ROOT / "sitemap.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{sm_items}\n</urlset>\n",
        encoding="utf-8",
    )

    # Write robots.txt
    (ROOT / "robots.txt").write_text(
        "User-agent: *\nAllow: /\nDisallow: /quan-tri.html\nDisallow: /tools/\n\n"
        f"Sitemap: {BASE_URL}/sitemap.xml\n",
        encoding="utf-8",
    )

    print(f"Generated {len(urls)} URLs (incl. /), sitemap.xml, robots.txt")


if __name__ == "__main__":
    main()
