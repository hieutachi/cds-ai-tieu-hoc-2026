/* Executive Home Dashboard & Catalog — Optimized for Primary School Principals (38-response survey) */
(() => {
  'use strict';
  const H = window.Hub;

  const PRIORITY_MAP = {
    smart: ['b08', 'b07', 'b01'],
    admin: ['b03', 'b05', 'b08'],
    ai: ['b05', 'b06', 'b07'],
    security: ['b04', 'b05', 'b02'],
    hr: ['b02', 'b01', 'b08'],
    academic: ['b06', 'b07', 'b05'],
    data: ['b04', 'b06', 'b01'],
    quality: ['b06', 'b07', 'b08']
  };

  function cardHTML(session, profile) {
    const done = H.state.done.includes(session.id);
    const saved = H.state.bookmarks.includes(session.id);
    const num = String(session.session).padStart(2, '0');
    return `
      <article class="card${done ? ' is-done' : ''}">
        <div class="card-head">
          <span class="num-badge">${done ? '✓' : num}</span>
          <span class="card-meta">Ngày ${session.day} · Buổi ${session.session} · ${session.minutes}′</span>
        </div>
        <h3><a href="#${session.id}">${H.esc(session.title)}</a></h3>
        <p class="muted">${H.esc(session.intro)}</p>
        <div class="pill-row">
          ${done ? '<span class="pill done">Hoàn thành</span>' : ''}
          ${saved ? '<span class="pill warn">Xem lại sau</span>' : ''}
          ${profile ? `<span class="pill">${H.esc(H.levels[profile.level])}</span>` : ''}
        </div>
        <div class="actions">
          <a class="btn primary" href="#${session.id}">Vào học &amp; thực hành →</a>
        </div>
      </article>
    `;
  }

  H.home = function (root) {
    const p = H.state.profile || { level: 'th', role: 'ht', readiness: 'basic', priority: 'smart', name: '', goal: '' };
    const doneCount = H.state.done.length;
    const pct = H.sessions.length ? Math.round((doneCount / H.sessions.length) * 100) : 0;
    const pfTotal = (H.portfolio?.length || 7) + 1;
    const pfDone = H.state.portfolioDone?.length || 0;
    const recIds = PRIORITY_MAP[p.priority] || ['b08', 'b03', 'b05'];
    const recommended = H.sessions.filter(s => recIds.includes(s.id));
    const nextSession = H.sessions.find(s => !H.state.done.includes(s.id)) || H.sessions[0];

    root.innerHTML = `
      <section class="hero-panel stack">
        <p class="eyebrow">Bàn học điều hành · ${H.esc(H.levels[p.level])} · ${H.esc(H.roles[p.role])}</p>
        <h1>${p.name ? `Xin chào, ${H.esc(p.name)}` : 'Sổ tay Hiệu trưởng Tiểu học · CĐS & AI'}</h1>
        <p class="muted">Thiết kế riêng cho <strong>Hiệu trưởng các trường Tiểu học</strong> (quy mô lớn &gt;35 lớp, tổ chức bán trú, 5 tổ khối, đang ở Mức 2 QĐ 4725 phấn đấu lên Mức 3). Tối ưu sao chép 1 chạm dùng ngay trên <strong>điện thoại và laptop</strong>.</p>

        <div class="hero-kpis">
          <div class="hero-kpi">
            <small>Tiến độ 08 buổi học</small>
            <strong>${doneCount} / ${H.sessions.length} buổi (${pct}%)</strong>
            <div class="progress-bar" aria-label="Tiến độ học tập ${pct}%"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="hero-kpi">
            <small>Hồ sơ minh chứng</small>
            <strong>${pfDone} / ${pfTotal} sản phẩm</strong>
          </div>
          <div class="hero-kpi">
            <small>Trọng tâm ưu tiên</small>
            <strong>${H.esc(H.priorities[p.priority])}</strong>
          </div>
        </div>

        ${p.goal ? `<div class="callout info"><strong>Mục tiêu của bạn:</strong> ${H.esc(p.goal)}</div>` : ''}

        <div class="actions">
          <a class="btn primary" href="#huong-dan">Tôi chưa dùng AI · Làm thử ngay →</a>
          <a class="btn" href="#module-3">✨ Module 3: AI Quản trị sau sắp xếp (DEMO + AI Skills) →</a>
          <a class="btn" href="#demo-zip">📦 Tải 6 Khối DEMO ZIP</a>
          <a class="btn" href="#assistant/prompts">12 Prompt Hiệu trưởng TH</a>
          <a class="btn" href="#assistant">Trợ lý HT (7 ngăn)</a>
        </div>
      </section>

      <section class="survey-banner stack" aria-label="Tối ưu theo khảo sát 38 Hiệu trưởng Tiểu học">
        <div>
          <span class="th-badge-safe">Cá nhân hóa theo 38 phiếu khảo sát đầu vào lớp Hiệu trưởng Tiểu học</span>
          <h2 style="margin-top:8px">4 Trọng tâm thực chiến được Hiệu trưởng Tiểu học chọn nhiều nhất</h2>
          <p class="muted" style="margin:0">97,4% là Hiệu trưởng · 100% có bán trú · 92,1% quy mô &gt;35 lớp · 76,3% đang ở Mức 2 QĐ 4725 · 36,8% thực hành trực tiếp trên điện thoại.</p>
          <div class="survey-chips">
            <a class="survey-chip" href="#primary-lab/bai-6">🏛️ <strong>#1 (4.26/5):</strong> Khung Đề án Tiểu học Thông minh 2026–2030</a>
            <a class="survey-chip" href="#assistant/prompts">⚡ <strong>#1 Sản phẩm (73,7%):</strong> 12 Prompt Văn bản, Đảng bộ, TT 27 &amp; Bán trú</a>
            <a class="survey-chip" href="#assistant/sops">🛡️ <strong>#1 Nỗi đau (57,9%):</strong> Quy chế Luật 91/2025 &amp; 1 kênh Zalo phụ huynh</a>
            <a class="survey-chip" href="#primary-lab/bai-4">🍱 <strong>52,6% quan tâm:</strong> Tinh gọn 5 Tổ khối &amp; Minh bạch Bán trú</a>
          </div>
        </div>
      </section>

      <section class="bento-strip" aria-label="Truy cập nhanh công cụ Hiệu trưởng Tiểu học">
        <a class="bento-tile" href="#module-3">
          <span class="bento-icon" aria-hidden="true">✨</span>
          <strong>Module 3 · Quản trị sau sắp xếp</strong>
          <span>4 Gói DEMO ZIP (NotebookLM, 2 tuyến, Dashboard 2 cơ sở) &amp; Xưởng đóng gói 4 AI Skills</span>
        </a>
        <a class="bento-tile" href="#demo-zip">
          <span class="bento-icon" aria-hidden="true">📦</span>
          <strong>Kho DEMO Trợ lý số (6 ZIP)</strong>
          <span>Tải từng Khối nhiệm vụ (DOCX, XLSX, CSV, Dashboard HTML) thả vào AI DEMO ngay</span>
        </a>
        <a class="bento-tile" href="#assistant/prompts">
          <span class="bento-icon" aria-hidden="true">📋</span>
          <strong>12 Prompt Hiệu trưởng TH</strong>
          <span>Báo cáo khẩn, Nghị quyết Đảng bộ/Chi bộ, Nhận xét TT 27/2020, Thu chi bán trú, Đề án 2026–2030</span>
        </a>
        <a class="bento-tile" href="#assistant/tools">
          <span class="bento-icon" aria-hidden="true">🛠️</span>
          <strong>Trợ lý &amp; 3 Công cụ dùng ngay</strong>
          <span>Ẩn danh HS Luật 91/2025 · Sổ báo cáo khẩn &amp; Đảng bộ · Tính nhanh suất ăn Bán trú</span>
        </a>
      </section>

      <section class="stack">
        <div class="section-head">
          <div>
            <p class="eyebrow" style="margin:0 0 .2rem">Đề xuất theo nhu cầu khảo sát của bạn</p>
            <h2>Buổi học trọng tâm cho "${H.esc(H.priorities[p.priority])}"</h2>
          </div>
          <a class="btn ghost" href="#catalog">Xem tất cả 8 buổi →</a>
        </div>
        <div class="grid">${recommended.map(s => cardHTML(s, p)).join('')}</div>
      </section>

      <section class="stack">
        <div class="section-head">
          <div>
            <p class="eyebrow" style="margin:0 0 .2rem">Chương trình bồi dưỡng 04 ngày · 08 buổi</p>
            <h2>Toàn bộ lộ trình 08 buổi học &amp; thực hành</h2>
          </div>
        </div>
        <div class="grid">${H.sessions.map(s => cardHTML(s, p)).join('')}</div>
      </section>
    `;
  };

  H.catalog = function (root) {
    const p = H.state.profile || { level: 'th', role: 'ht' };
    root.innerHTML = `
      <section class="stack">
        <p class="eyebrow">Danh mục chương trình · Cấp Tiểu học</p>
        <h1>Lộ trình 08 buổi học &amp; thực hành</h1>
        <p class="muted">Tìm nhanh theo từ khóa (ví dụ: TT 27, bán trú, RACI, Kanban, NotebookLM, Dashboard, Luật 91, đề án) hoặc lọc theo ngày học.</p>
        <div class="toolbar">
          <input id="cat-q" type="search" placeholder="Tìm chủ đề, sản phẩm, từ khóa..." aria-label="Tìm kiếm buổi học">
          <select id="cat-day" aria-label="Lọc theo ngày">
            <option value="">Tất cả 4 ngày</option>
            <option value="1">Ngày 1 (Buổi 1–2)</option>
            <option value="2">Ngày 2 (Buổi 3–4)</option>
            <option value="3">Ngày 3 (Buổi 5–6)</option>
            <option value="4">Ngày 4 (Buổi 7–8)</option>
          </select>
          <select id="cat-filter" aria-label="Lọc theo trạng thái">
            <option value="all">Tất cả trạng thái</option>
            <option value="todo">Chưa hoàn thành</option>
            <option value="done">Đã hoàn thành</option>
            <option value="bookmarked">Đã đánh dấu ★</option>
          </select>
        </div>
        <div id="cat-grid" class="grid"></div>
      </section>
    `;

    const qEl = root.querySelector('#cat-q');
    const dayEl = root.querySelector('#cat-day');
    const filterEl = root.querySelector('#cat-filter');
    const grid = root.querySelector('#cat-grid');

    function draw() {
      const q = qEl.value.trim().toLowerCase();
      const day = dayEl.value;
      const flt = filterEl.value;
      const list = H.sessions.filter(s => {
        if (day && String(s.day) !== day) return false;
        if (flt === 'done' && !H.state.done.includes(s.id)) return false;
        if (flt === 'todo' && H.state.done.includes(s.id)) return false;
        if (flt === 'bookmarked' && !H.state.bookmarks.includes(s.id)) return false;
        if (q) {
          const hay = (s.title + ' ' + s.intro + ' ' + (s.tags || []).join(' ')).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      grid.innerHTML = list.length
        ? list.map(s => cardHTML(s, p)).join('')
        : '<div class="panel"><p class="muted">Không tìm thấy buổi học phù hợp. Hãy xóa bộ lọc để xem toàn bộ 8 buổi.</p></div>';
    }

    qEl.oninput = draw;
    dayEl.onchange = draw;
    filterEl.onchange = draw;
    draw();
  };
})();
