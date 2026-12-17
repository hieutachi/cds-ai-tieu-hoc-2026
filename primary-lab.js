/* Phòng Thực hành AI Hiệu trưởng Tiểu học (6 Bài cầm tay chỉ việc)
 * Case Study chuẩn: Trường Tiểu học Chu Văn An Xanh (40 lớp, 1.480 HS, 100% bán trú, Mức 2 QĐ 4725 -> Mức 3)
 * Tối ưu thao tác trên cả Điện thoại (36,8% lớp) và Laptop (57,9% lớp).
 */
(() => {
  'use strict';
  const H = window.Hub;
  const LAB_KEY = 'hn2026.tieuhoc.labdone.v1';

  function getDone() {
    try { return JSON.parse(localStorage.getItem(LAB_KEY) || '[]'); } catch { return []; }
  }
  function saveDone(arr) {
    try { localStorage.setItem(LAB_KEY, JSON.stringify(arr)); } catch {}
  }

  const LABS = [
    {
      id: 'bai-1',
      num: 'Bài 01',
      tag: 'QĐ 4725 & Ma trận RACI',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Tự chấm điểm QĐ 4725 (Mức 2 → Mức 3) & Lập Ma trận RACI 5 tổ khối',
      why: '76,3% trường trong lớp đang ở Mức 2 QĐ 4725 và 63,2% Hiệu trưởng muốn mang bảng tự đánh giá + RACI về áp dụng ngay.',
      scenario: 'Trường TH Chu Văn An Xanh (40 lớp, 1.480 HS, 100% bán trú) hiện đạt Mức 2. Ba tiêu chí còn yếu: (1) Kho học liệu số dùng chung của 5 tổ khối còn rời rạc, (2) Chưa có Dashboard theo dõi tiến độ Học bạ số & HS cần phụ đạo, (3) GV lớn tuổi ngại ký số.',
      steps: [
        'Bấm nút "Sao chép câu lệnh" bên dưới.',
        'Mở ứng dụng ChatGPT hoặc Gemini trên điện thoại/laptop và dán vào.',
        'Đọc bảng Ma trận RACI AI trả về, kiểm tra quy tắc vàng: mỗi hàng chỉ có ĐÚNG 1 chữ A (người chịu trách nhiệm cuối cùng), KHÔNG đẩy chữ A chuyên môn cho cán bộ CNTT.'
      ],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập quy mô 40 lớp, 100% bán trú, hiện đạt Mức độ 2 theo QĐ 4725/QĐ-BGDĐT.\nBối cảnh: Trường còn yếu 3 điểm để lên Mức độ 3: (1) Kho học liệu số 5 tổ khối rời rạc, (2) Chưa có bảng theo dõi tiến độ Học bạ số & HS cần hỗ trợ Toán–Tiếng Việt, (3) Một bộ phận GV lớn tuổi còn ngại thao tác số.\nNhiệm vụ: Đề xuất kế hoạch khắc phục 3 điểm yếu trong 1 học kỳ kèm Ma trận RACI rõ ràng cho 5 vai trò (Hiệu trưởng, Phó HT CM, Phó HT CSVC–Bán trú, 5 Tổ trưởng khối, Cán bộ CNTT).\nHướng dẫn: Mỗi dòng chỉ có đúng 1 chữ A; thực tế, không hình thức.\nĐịnh dạng: Bảng RACI + 3 mốc kiểm tra của Hiệu trưởng.',
      check: 'Đã kiểm tra: mỗi đầu việc chỉ có 1 chữ A, không đổ lỗi/đẩy việc chuyên môn cho CNTT.'
    },
    {
      id: 'bai-2',
      num: 'Bài 02',
      tag: 'Nỗi đau #1 (57,9%) · Luật 91/2025',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Ban hành Quy chế Bảo vệ dữ liệu HS (Luật 91/2025) & Quy hoạch 1 kênh Zalo',
      why: '57,9% Hiệu trưởng chọn rủi ro Zalo/lộ dữ liệu là nỗi đau số 1; 60,5% trường chưa ban hành Quy chế chính thức theo Luật 91/2025/QH15.',
      scenario: 'Trường có 40 nhóm Zalo lớp hoạt động tự phát. Tuần trước một phụ huynh khối 3 nhận cuộc gọi lạ đọc đúng tên con và tên lớp, báo "lỗi học bạ số cần bấm link cập nhật". Hiệu trưởng cần ban hành ngay Quy chế bảo vệ dữ liệu và thông báo 1 kênh chính thức.',
      steps: [
        'Sao chép câu lệnh mẫu bên dưới và dán vào ChatGPT hoặc Gemini.',
        'Rà soát kỹ: văn bản đã cập nhật đúng Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (thay thế NĐ 13/2023 từ 01/01/2026) chưa?',
        'Lưu lại phần "Thông báo 150 chữ cho phụ huynh" để sẵn sàng gửi trên kênh chính thức của trường.'
      ],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập (40 lớp).\nBối cảnh: Có đối tượng giả mạo gọi điện cho phụ huynh đọc đúng tên con và lớp, báo lỗi học bạ số để lừa bấm link lạ. Trường cần chấn chỉnh ngay các nhóm Zalo lớp và ban hành Quy chế bảo vệ dữ liệu theo Luật 91/2025/QH15.\nNhiệm vụ: Soạn 2 sản phẩm:\n(1) Thông báo khẩn dưới 150 chữ gửi phụ huynh khẳng định 1 kênh phát ngôn chính thức duy nhất và cảnh báo không bấm link lạ/chuyển tiền.\n(2) Khung Quy chế nội bộ 5 điều cốt lõi cho GVCN về bảo vệ ảnh, SĐT, dữ liệu HS Tiểu học trên Zalo và AI.\nHướng dẫn: Ngắn gọn, dễ đọc trên điện thoại; ghi rõ hiệu lực Luật 91/2025/QH15 từ 01/01/2026.\nĐịnh dạng: Chia 2 phần tách biệt để copy gửi ngay.',
      check: 'Đã kiểm chứng đúng căn cứ Luật 91/2025/QH15 (không còn ghi nhầm NĐ 13/2023) và chốt 1 đầu mối phát ngôn.'
    },
    {
      id: 'bai-3',
      num: 'Bài 03',
      tag: 'Ý kiến trực tiếp Hiệu trưởng · Văn bản & Đảng bộ',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Tạo Trợ lý AI xử lý Báo cáo khẩn & Văn bản Đảng bộ / Chi bộ',
      why: 'Nhiều Hiệu trưởng chia sẻ báo cáo lúc nào cũng khẩn, văn phòng quá tải, cần trợ lý hỗ trợ điều hành và công tác Đảng bộ/Chi bộ nhà trường.',
      scenario: '10h sáng nhận công văn yêu cầu nộp báo cáo nhanh tình hình triển khai CĐS & bán trú trước 16h chiều; đồng thời cuối tuần họp Đảng bộ trường với các chi bộ trực thuộc.',
      steps: [
        'Dùng câu lệnh bên dưới để thử tạo "Trợ lý Văn bản & Đảng bộ" cho Hiệu trưởng.',
        'Thay các cụm trong ngoặc vuông [...] bằng 2–3 gạch đầu dòng số liệu giả lập của trường.',
        'Lưu lại bộ câu lệnh này thành ghi chú (hoặc Gem trong Gemini / Custom GPT trong ChatGPT) để tái sử dụng quanh năm.'
      ],
      prompt: 'Hãy đóng vai Trợ lý Hành chính & Công tác Đảng chuyên nghiệp cho Hiệu trưởng (kiêm Bí thư Đảng bộ) trường Tiểu học công lập 40 lớp.\nQuy tắc bắt buộc khi hỗ trợ tôi:\n1. Luôn tuân thủ thể thức văn bản hành chính (NĐ 30/2020) hoặc văn phong chuẩn mực văn bản Đảng.\n2. Tuyệt đối KHÔNG tự bịa số liệu, ngày tháng hoặc số hiệu văn bản; chỗ nào thiếu ghi rõ [CẦN ĐIỀN].\n3. Trình bày cô đọng trong 1–1,5 trang A4 để lãnh đạo duyệt nhanh.\n\nNhiệm vụ thử nghiệm đầu tiên: Dựa trên 3 ý sau, hãy dựng dự thảo Nghị quyết sinh hoạt Đảng bộ tháng tới: (a) Nâng cao chất lượng bán trú và thu chi minh bạch, (b) Triển khai bồi dưỡng đồng đẳng AI cho GV lớn tuổi, (c) Bảo đảm an toàn thông tin & chống lừa đảo phụ huynh.',
      check: 'AI không bịa số liệu, để rõ chỗ [CẦN ĐIỀN], văn phong đúng chuẩn mực lãnh đạo.'
    },
    {
      id: 'bai-4',
      num: 'Bài 04',
      tag: 'Nỗi đau #3 & #4 · 5 Tổ khối & Bán trú',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Tinh gọn Báo cáo 5 Tổ khối & Checklist kiểm soát Bán trú – Thu chi',
      why: '100% trường trong lớp có bán trú; 52,6% chọn nỗi đau bán trú và 50% chọn quá tải tổng hợp báo cáo từ 5 tổ khối.',
      scenario: 'Chiều thứ Sáu nào Hiệu trưởng và Phó HT cũng mất 2 tiếng ghép báo cáo Word từ 5 tổ khối; đầu tuần lại lo chốt suất ăn bán trú cho 1.400 HS và kiểm tra chứng từ thu chi cuối tháng.',
      steps: [
        'Sao chép câu lệnh bên dưới để AI thiết kế bộ 6 trường chuẩn cho Form báo cáo tuần 5 tổ khối + Checklist kiểm tra thu chi bán trú.',
        'Mở thêm ngăn "3 Công cụ dùng ngay" → Công cụ 3 (Bảng tính Bán trú) để thử thay đổi số lớp/tỷ lệ bán trú của chính trường thầy/cô.',
        'Chọn ra 01 loại báo cáo giấy trùng lặp mà thầy/cô có thể cắt bỏ ngay trong học kỳ này.'
      ],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập 40 lớp, 1.400 HS ăn bán trú.\nBối cảnh: Muốn giảm tải việc ghép báo cáo Word thủ công từ 5 tổ khối và chuẩn hóa việc kiểm tra thu chi tài chính bán trú cuối tháng đúng quy định.\nNhiệm vụ:\n(1) Thiết kế mẫu Form báo cáo tuần cho 5 Tổ trưởng khối chỉ gồm 6 câu hỏi ngắn (điền trong 3 phút chiều thứ Sáu).\n(2) Lập Bảng Checklist 6 bước để Hiệu trưởng kiểm tra chéo hồ sơ bán trú và chứng từ thu chi hàng tháng với Kế toán & Phó HT Bán trú.\nĐịnh dạng: 2 bảng rõ ràng, ngắn gọn, áp dụng được ngay.',
      check: 'Form báo cáo gọn dưới 7 trường; Checklist thu chi có đối chiếu chứng từ và công khai minh bạch.'
    },
    {
      id: 'bai-5',
      num: 'Bài 05',
      tag: 'TT 27/2020 & TT 02/2025 · Chuyên môn Tiểu học',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Gợi ý Nhận xét TT 27/2020 ẩn danh & Dự giờ tiết dạy Tiểu học có AI',
      why: 'Hiệu trưởng quan tâm sâu việc hướng dẫn GV nhận xét chính xác không trùng lặp và định hướng HS dùng AI không ảnh hưởng tư duy.',
      scenario: 'Giáo viên khối 3–5 phản ánh mất nhiều đêm viết nhận xét giữa kỳ cho 38–40 HS/lớp nên dễ bị lặp câu; đồng thời một số GV mới lạm dụng chiếu video AI quá nhiều trong tiết dạy.',
      steps: [
        'Thử dán 1 đoạn văn bản mẫu vào "Bộ lọc Ẩn danh" ở mục Trợ lý Hiệu trưởng TH để xem cách che tên HS.',
        'Sao chép câu lệnh bên dưới dán vào ChatGPT/Gemini để tạo 3 lời nhận xét mẫu khác biệt hoàn toàn theo TT 27/2020 và bộ tiêu chí dự giờ 30–70.',
        'Đối chiếu: lời nhận xét có tích cực, khích lệ đúng tinh thần TT 27/2020 không?'
      ],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học am hiểu Thông tư 27/2020/TT-BGDĐT và Thông tư 02/2025/TT-BGDĐT.\nNhiệm vụ 1: Viết 3 lời nhận xét giữa kỳ khác nhau hoàn toàn về cách diễn đạt (mỗi lời 25–35 từ, mang tính khích lệ) cho 3 học sinh ĐÃ ẨN DANH:\n- HS01: Tính nhẩm nhanh, sôi nổi, chữ viết cần nắn nót hơn.\n- HS02: Chăm chỉ, đọc diễn cảm tốt, còn ngại giơ tay phát biểu.\n- HS03: Khéo tay, hòa đồng, cần rèn thêm tập trung khi nghe giảng.\nNhiệm vụ 2: Đề xuất 5 tiêu chí cốt lõi trong Phiếu dự giờ tiết dạy Tiểu học ứng dụng AI (đảm bảo không lạm dụng màn hình và giữ tư duy độc lập cho học sinh).\nĐịnh dạng: Bảng nhận xét + Bảng 5 tiêu chí dự giờ.',
      check: 'Không chứa tên thật học sinh; lời nhận xét mang tính khích lệ; tiêu chí dự giờ bảo vệ thị giác & tư duy trẻ.'
    },
    {
      id: 'bai-6',
      num: 'Bài 06',
      tag: 'Ưu tiên #1 (4.26/5 — 86,8%) · Sản phẩm thu hoạch',
      duration: '20 phút · Làm được trên điện thoại',
      title: 'Phác thảo Khung Đề án CĐS & Trường Tiểu học Thông minh 2026–2030',
      why: 'Đây là nội dung có điểm ưu tiên học sâu CAO NHẤT toàn lớp (4.26/5) và 68,4% Hiệu trưởng muốn mang khung dự thảo về trường ngay.',
      scenario: 'Hiệu trưởng cần trình Hội đồng trường và Phòng/Sở GD&ĐT bản phác thảo Đề án CĐS & Trường Tiểu học Thông minh 2026–2030 (đi từ Mức 2 hiện tại lên Mức 3 bền vững, không chạy theo mua sắm thiết bị đắt tiền).',
      steps: [
        'Sao chép câu lệnh bên dưới và sửa 2 thông số: tên trường & số lớp thực tế của thầy/cô.',
        'Chạy trên ChatGPT hoặc Gemini để lấy Khung Đề án 6 phần + Bảng lộ trình 3 giai đoạn.',
        'Tải thêm mẫu chi tiết trong mục "Kho biểu mẫu" (mau-de-an-2026-2030.md) để hoàn thiện sau khóa học.'
      ],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập quy mô 40 lớp, 100% bán trú, hiện đạt Mức độ 2 theo QĐ 4725/QĐ-BGDĐT.\nBối cảnh: Cần xây dựng Đề án Chuyển đổi số & Trường Tiểu học Thông minh giai đoạn 2026–2030 hướng tới Mức độ 3 bền vững, lấy con người và giảm tải giáo viên làm trung tâm.\nNhiệm vụ: Phác thảo Đề án 1–2 trang gồm:\n1. Mục tiêu tổng quát & 5 chỉ số KPI đo được (Học bạ số, bán trú minh bạch, 100% GV đạt chuẩn năng lực số TT 18/2026, tuân thủ Luật 91/2025, đạt Mức 3 QĐ 4725).\n2. 4 Trụ cột triển khai cân bằng.\n3. Lộ trình 3 giai đoạn (2026–2027 · 2027–2028 · 2029–2030) và giải pháp nguồn lực tiết kiệm, khả thi.\nĐịnh dạng: Đề cương rõ ràng + Bảng lộ trình 3 giai đoạn.',
      check: 'Cân bằng cả 4 trụ cột (không chỉ mua thiết bị), có KPI đo lường cụ thể và khả thi với trường công lập.'
    }
  ];

  H.primaryLab = function (root, subId) {
    const doneList = getDone();
    const active = LABS.find(l => l.id === subId) || null;

    if (active) {
      const isDone = doneList.includes(active.id);
      root.innerHTML = `
        <section class="stack">
          <div class="actions"><a class="btn ghost" href="#primary-lab">← Quay lại danh sách 6 Bài thực hành</a></div>
          <article class="panel stack">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <span class="th-badge-hot">${H.esc(active.num)} · ${H.esc(active.tag)}</span>
              <span class="pill">${H.esc(active.duration)}</span>
            </div>
            <h1>${H.esc(active.title)}</h1>
            <div class="callout info"><strong>Vì sao lớp mình ưu tiên bài này:</strong> ${H.esc(active.why)}</div>
            <div>
              <h3>1. Tình huống thực tế (Trường TH Chu Văn An Xanh — 40 lớp, bán trú)</h3>
              <p>${H.esc(active.scenario)}</p>
            </div>
            <div>
              <h3>2. Thao tác "Cầm tay chỉ việc" (3 bước)</h3>
              <ol style="padding-left:20px;">
                ${active.steps.map(s => `<li style="margin-bottom:6px">${H.esc(s)}</li>`).join('')}
              </ol>
            </div>
            <div>
              <h3>3. Câu lệnh chuẩn (Copy 1 chạm dán vào ChatGPT / Gemini)</h3>
              <div class="th-prompt-box">${H.esc(active.prompt)}</div>
              <div class="actions" style="margin-top:10px">
                <button type="button" class="btn primary" id="lab-copy">📋 Sao chép câu lệnh (1 chạm)</button>
                <button type="button" class="btn" id="lab-toggle-done">${isDone ? '✓ Đã hoàn thành bài này' : 'Đánh dấu hoàn thành bài này'}</button>
              </div>
            </div>
            <div class="callout" style="border-left:4px solid #0f766e; background:#f0fdfa;">
              <strong>4. Tự kiểm chứng chất lượng đầu ra:</strong> ${H.esc(active.check)}
            </div>
          </article>
        </section>
      `;

      root.querySelector('#lab-copy').onclick = () => H.copyText(active.prompt);
      root.querySelector('#lab-toggle-done').onclick = () => {
        let arr = getDone();
        if (arr.includes(active.id)) arr = arr.filter(x => x !== active.id);
        else arr.push(active.id);
        saveDone(arr);
        H.primaryLab(root, active.id);
      };
      return;
    }

    root.innerHTML = `
      <section class="stack">
        <div class="panel stack">
          <p class="eyebrow">Phòng Thực hành Cầm tay chỉ việc · Cấp Tiểu học</p>
          <h1>6 Bài Thực hành AI cho Hiệu trưởng Tiểu học</h1>
          <p class="muted">Xây dựng trên bộ hồ sơ giả lập <strong>Trường Tiểu học Chu Văn An Xanh</strong> (40 lớp, 1.480 HS, 100% bán trú, Mức 2 QĐ 4725 → Mức 3). Thiết kế tối ưu để <strong>36,8% Hiệu trưởng dùng điện thoại</strong> và <strong>57,9% dùng laptop</strong> đều thực hành mượt trong 15 phút/bài.</p>
          <div class="hero-kpis">
            <div class="hero-kpi"><small>Tiến độ thực hành</small><strong>${doneList.length} / ${LABS.length} bài hoàn thành</strong></div>
            <div class="hero-kpi"><small>Case Study chuẩn</small><strong>TH Chu Văn An Xanh (40 lớp · Bán trú)</strong></div>
            <div class="hero-kpi"><small>Thiết bị hỗ trợ</small><strong>Điện thoại &amp; Laptop (Copy 1 chạm)</strong></div>
          </div>
        </div>
        <div class="grid">
          ${LABS.map(l => {
            const done = doneList.includes(l.id);
            return `
              <article class="card${done ? ' is-done' : ''}">
                <div class="card-head">
                  <span class="num-badge">${done ? '✓' : l.num.replace('Bài ', '')}</span>
                  <span class="card-meta">${H.esc(l.duration)}</span>
                </div>
                <h3><a href="#primary-lab/${l.id}">${H.esc(l.title)}</a></h3>
                <p class="muted">${H.esc(l.why)}</p>
                <div class="pill-row">
                  <span class="pill">${H.esc(l.tag)}</span>
                  ${done ? '<span class="pill done">Hoàn thành</span>' : ''}
                </div>
                <div class="actions">
                  <a class="btn primary" href="#primary-lab/${l.id}">Mở bài thực hành →</a>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  };
})();
