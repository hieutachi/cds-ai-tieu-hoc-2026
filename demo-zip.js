/* Kho DEMO Trợ lý số Toàn năng — 6 Khối nhiệm vụ (Tải trực tiếp ZIP & Copy Prompt 1 chạm) */
(() => {
  'use strict';
  const H = window.Hub;

  const PACKS = [
    {
      num: 'Khối 01',
      badge: 'Văn bản · Báo cáo khẩn · Đảng bộ / Chi bộ',
      title: 'Xử lý Văn bản đi/đến, Báo cáo khẩn & Công tác Đảng bộ / Chi bộ',
      zip: './resources/demo-tro-ly-so/KHOI_01_VAN_BAN_BAO_CAO_KHAN_DANG_BO.zip',
      why: 'Giải quyết cảnh báo cáo lúc nào cũng khẩn, văn phòng quá tải và hỗ trợ soạn dự thảo Báo cáo / Nghị quyết Đảng bộ – Chi bộ chuẩn mực.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_Ho_So_Truong_TH_Chu_Van_An_Xanh_2025_2026.docx",
        "01_DAU_VAO/02_CV_KHAN_PGD_BaoCao_CDS_BanTru_HK1.docx",
        "01_DAU_VAO/03_So_Lieu_Tho_5_To_Khoi_Gui_Khan.csv",
        "01_DAU_VAO/04_Du_Thao_Bao_Cao_Dang_Bo_Thang_12_CO_LOI.docx",
        "01_DAU_VAO/05_Noi_dung_can_xac_minh.md",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Trợ lý Văn phòng cho Hiệu trưởng Trường Tiểu học Chu Văn An Xanh. Hãy đọc các tệp trong gói Khối 01: (1) Tổng hợp số liệu 5 tổ khối từ file CSV để viết dự thảo Báo cáo khẩn chuẩn thể thức NĐ 30/2020 trả lời Công văn 412 (tối đa 1,5 trang A4); (2) Rà soát 4 lỗi sai trong dự thảo Báo cáo Đảng bộ tháng 12 và viết lại Nghị quyết tháng tới phân công rõ 3 Chi bộ. Chỉ dùng căn cứ pháp lý trong tệp 05, chỗ thiếu ghi [CẦN ĐIỀN].'
    },
    {
      num: 'Khối 02',
      badge: '100% trường có bán trú · 92,1% >35 lớp',
      title: 'Quản lý Bán trú, Dinh dưỡng & Đối chiếu Thu chi Tài chính minh bạch',
      zip: './resources/demo-tro-ly-so/KHOI_02_BAN_TRU_DINH_DUONG_THU_CHI_MINH_BACH.zip',
      why: 'Phát hiện nhanh ngày lệch suất ăn giữa GVCN và bếp nấu, rà soát điểm bất thường trong bảng kê thu chi bán trú và công khai thực đơn cho phụ huynh.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_So_Chot_Suat_An_Ban_Tru_Thang_11_12.xlsx",
        "01_DAU_VAO/02_Bang_Ke_Thu_Chi_Ban_Tru_Thang_11_CO_DIEM_CAN_RA_SOAT.xlsx",
        "01_DAU_VAO/03_Thuc_Don_Tuan_Va_Dinh_Luong_Mau.docx",
        "01_DAU_VAO/04_Noi_dung_can_xac_minh.md",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Trợ lý Quản trị Bán trú & Tài chính cho Hiệu trưởng. Từ các tệp Khối 02: (1) Tìm tất cả các ngày lệch suất ăn trong file Excel và tính tổng số tiền chênh lệch (35.000đ/suất); (2) Chỉ ra 3 hạng mục thu chi bán trú tháng 11 thiếu chứng từ hoặc thiếu thỏa thuận cần Hiệu trưởng đối chiếu ngay với Kế toán; (3) Lập Checklist 8 điểm ký duyệt thu chi hàng tháng.'
    },
    {
      num: 'Khối 03',
      badge: 'Nỗi đau #1 (57,9%) · Luật 91/2025/QH15',
      title: 'An toàn dữ liệu HS (Luật 91/2025), 1 kênh Zalo & Ứng phó lừa đảo',
      zip: './resources/demo-tro-ly-so/KHOI_03_ZALO_PHU_HUYNH_AN_TOAN_DU_LIEU_LUAT_91.zip',
      why: 'Nâng cấp Quy chế bảo mật cũ (còn ghi NĐ 13/2023) lên chuẩn Luật 91/2025/QH15, xử lý tình huống giả mạo gọi điện phụ huynh và rà soát phân quyền dữ liệu.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_Tinh_Huong_Gia_Mao_Goi_Dien_Phu_Huynh_Khoi_3.docx",
        "01_DAU_VAO/02_Du_Thao_Quy_Che_Bao_Mat_CU_CON_GHI_ND13.docx",
        "01_DAU_VAO/03_Ma_Tran_Phan_Quyen_Du_Lieu_Truong_Tieu_Hoc.csv",
        "01_DAU_VAO/04_Bai_tap_loai_bo_dinh_danh.csv",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Chuyên gia An toàn thông tin & Pháp lý giáo dục. Đọc các tệp Khối 03 (KHÔNG đưa dữ liệu thật): (1) Chỉ ra các điểm lỗi thời trong Quy chế cũ và nâng cấp thành Quy chế Bảo vệ dữ liệu HS & An toàn AI gọn 2 trang chuẩn Luật 91/2025/QH15 (hiệu lực 01/01/2026); (2) Soạn thông báo khẩn dưới 150 chữ cho phụ huynh ứng phó cuộc gọi giả mạo và 5 quy tắc quản trị nhóm Zalo lớp.'
    },
    {
      num: 'Khối 04',
      badge: '5 Tổ khối · TT 27/2020 · Dự giờ AI (TT 02)',
      title: 'Giao ban 5 Tổ khối, Nhận xét TT 27/2020 không trùng lặp & Dự giờ AI',
      zip: './resources/demo-tro-ly-so/KHOI_04_CHUYEN_MON_5_TO_KHOI_HOC_BA_TT27.zip',
      why: 'Tổng hợp báo cáo tuần 6 tổ thành Bản tin giao ban 1 trang, gợi ý 15 lời nhận xét TT 27/2020 cá thể hóa (ẩn danh) và góp ý dự giờ theo quy tắc 30–70.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_Bao_Cao_Tuan_5_To_Khoi_Va_To_Chuyen_Biet.xlsx",
        "01_DAU_VAO/02_Du_Lieu_An_Danh_Nhan_Xet_TT27_Lop_4A1.csv",
        "01_DAU_VAO/03_Bien_Ban_Du_Gio_Tiet_Day_Co_AI_Khoi_4.docx",
        "01_DAU_VAO/04_Noi_dung_can_xac_minh.md",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Trợ lý Chuyên môn Tiểu học. Từ các tệp Khối 04: (1) Tổng hợp file báo cáo 6 tổ thành Bản tin Giao ban 1 trang cho BGH; (2) Dựa trên bảng ẩn danh 15 mã HS, viết 15 lời nhận xét TT 27/2020 khích lệ, mỗi lời 25–35 từ, KHÔNG lặp cấu trúc câu; (3) Đọc biên bản dự giờ khối 4 và viết kịch bản góp ý 3 phút điều chỉnh tỷ lệ màn hình 65% về đúng quy tắc 30–70.'
    },
    {
      num: 'Khối 05',
      badge: 'Nỗi đau #2 (57,9%) · GV lớn tuổi · TT 18/2026',
      title: 'Quản trị Thay đổi, Ma trận RACI & Bồi dưỡng GV lớn tuổi (TT 18/2026)',
      zip: './resources/demo-tro-ly-so/KHOI_05_DOI_NGU_GV_LON_TUOI_RACI_TT18.zip',
      why: 'Phân tầng 72 CBGVNV thành 3 nhóm để ghép cặp "Bạn đồng hành số" 15 phút/tuần, chuẩn hóa Ma trận RACI 1 chữ A và kịch bản đối thoại đồng cảm với GV lớn tuổi.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_Khao_Sat_Nang_Luc_So_72_CBGVNV_An_Danh.xlsx",
        "01_DAU_VAO/02_Tinh_Huong_GV_Lon_Tuoi_Ngai_Ky_Hoc_Ba_So.docx",
        "01_DAU_VAO/03_Bang_Phan_Cong_Hien_Tai_BI_CHONG_CHEO_RACI.csv",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Chuyên gia Quản trị Thay đổi giáo dục. Đọc các tệp Khối 05: (1) Thống kê tỷ lệ 3 nhóm năng lực số theo tổ khối từ 72 CBGVNV ẩn danh và lập kế hoạch "Bồi dưỡng đồng đẳng 15 phút/tuần" (4 tuần) theo TT 18/2026; (2) Sửa 3 lỗi chồng chéo trong bảng RACI cũ bảo đảm mỗi hàng đúng 1 chữ A; (3) Viết kịch bản đối thoại 3 phút của Hiệu trưởng với cô giáo 54 tuổi.'
    },
    {
      num: 'Khối 06',
      badge: 'Ưu tiên #1 (4.26/5 — 86,8%) · Mức 2 → Mức 3',
      title: 'Tự chấm QĐ 4725, Dashboard Hiệu trưởng & Đề án Tiểu học Thông minh 2026–2030',
      zip: './resources/demo-tro-ly-so/KHOI_06_DASHBOARD_QD4725_DE_AN_2026_2030.zip',
      why: 'Xác định 3 nút thắt kéo trường ở Mức 2 QĐ 4725, mở ngay Dashboard điều hành chạy offline và hoàn thiện Dự thảo Đề án 2026–2030 mang về trường dùng ngay.',
      files: [
        "00_BAT_DAU.html",
        "01_DAU_VAO/01_Bang_Tu_Cham_QD4725_TH_Chu_Van_An_Xanh.xlsx",
        "01_DAU_VAO/02_Du_Lieu_Tong_Hop_Dashboard_Hieu_Truong.csv",
        "01_DAU_VAO/03_Dashboard_Hieu_Truong_TH_Chu_Van_An_Xanh.html",
        "01_DAU_VAO/04_Mau_Khung_De_An_Truong_Tieu_Hoc_Thong_Minh_2026_2030.docx",
        "02_MAU/Khung.md",
        "04_KIEM_TRA/Phieu.md",
        "AGENTS.md",
        "CLAUDE.md",
        "README.md"
      ],
      prompt: 'Đóng vai Cố vấn Chiến lược CĐS Tiểu học. Đọc các tệp Khối 06: (1) Chỉ rõ 3 tiêu chí yếu nhất trong bảng chấm QĐ 4725 và lập lộ trình 90 ngày chi phí thấp để lên Mức 3; (2) Rút ra 3 quyết định điều hành sáng thứ Hai từ dữ liệu Dashboard 5 tổ khối; (3) Hoàn thiện Dự thảo Đề án Trường Tiểu học Thông minh 2026–2030 (6 phần + bảng lộ trình 3 giai đoạn).'
    }
  ];

  H.projectDownloads = PACKS.map(p => p.zip);
  H.demoZip = function (root) {
    root.innerHTML = `
      <section class="stack">
        <div class="hero-panel stack">
          <p class="eyebrow">Trường Tiểu học Chu Văn An Xanh · Hồ sơ giả lập</p>
          <h1>Thực hành với 6 bộ hồ sơ mẫu</h1>
          <p>Chọn một nhiệm vụ bên dưới để tải riêng. ZIP là tệp nén chứa nhiều tài liệu. Chỉ dùng dữ liệu giả lập, không gửi hồ sơ thật cho AI.</p>
          <div class="actions"><a class="btn" href="#huong-dan">Thử ngay không cần đăng nhập →</a></div>
          <div class="actions">
            <a class="btn primary" href="./resources/demo-tro-ly-so/DEMO_TRO_LY_SO_TIEU_HOC_FULL.zip" download>⬇ Tải TRỌN BỘ 6 Khối</a>
            <a class="btn" href="./resources/demo-tro-ly-so/dashboard-th-chu-van-an-xanh.html" target="_blank" rel="noopener">📊 Mở xem trước bảng theo dõi của hiệu trưởng</a>
          </div>
        </div>

        <div class="panel stack">
          <h2>Máy tính hoặc điện thoại: làm theo 4 bước</h2>
          <ol>
            <li><strong>Giải nén.</strong> Trong thư mục tải về, bấm chuột phải → Giải nén tất cả, hoặc chạm tệp ZIP trong ứng dụng Tệp. Nếu tải trọn bộ, chọn một khối.</li>
            <li><strong>Đọc hướng dẫn.</strong> Mở trang bắt đầu (.html) bằng trình duyệt hoặc đọc <code>README.md</code> bằng ứng dụng văn bản. <code>CLAUDE.md</code> và <code>AGENTS.md</code> hướng dẫn trợ lý AI làm việc với thư mục; nếu dùng trò chuyện thông thường, có thể bỏ qua.</li>
            <li><strong>Gửi yêu cầu.</strong> Trong <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a> hoặc <a href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Gemini ↗</a>, bấm + để chọn các tệp cần thiết trong <code>01_DAU_VAO</code> và biểu mẫu trong <code>02_MAU</code>. Không gửi cả ZIP. Bấm “Sao chép câu lệnh” ở đúng khối, dán vào ô trò chuyện rồi gửi.</li>
            <li><strong>Lưu và kiểm tra.</strong> Lưu bản nháp vào <code>03_KET_QUA</code>, dùng <code>04_KIEM_TRA</code> để đối chiếu số liệu và căn cứ trước khi duyệt. <code>90_TAM</code> chỉ dành cho tệp tạm.</li>
          </ol>
          <p class="callout info">Không thấy thư mục? Nếu dùng gói cũ, mở tệp hướng dẫn bắt đầu bằng 00_ và chọn trực tiếp tài liệu trong khối. Nếu AI không đọc được tệp, dán phần dữ liệu mẫu cần dùng vào ô trò chuyện.</p>
        </div>

        <div class="grid">
          ${PACKS.map((p, idx) => `
            <article class="card stack" style="justify-content:space-between;">
              <div class="stack" style="gap:10px;">
                <div class="card-head">
                  <span class="num-badge">${H.esc(p.num.replace('Khối ', '0').replace('00', '0'))}</span>
                  <span class="th-badge-safe">${H.esc(p.badge)}</span>
                </div>
                <h3 style="margin:0">${H.esc(p.num)}: ${H.esc(p.title)}</h3>
                <p class="muted" style="margin:0">${H.esc(p.why)}</p>
                <details>
                  <summary style="cursor:pointer; font-weight:600; font-size:0.9rem; color:#0f3d5e;">Xem ví dụ tài liệu trong khối</summary>
                  <ul style="margin:8px 0 0; padding-left:18px; font-size:0.86rem; color:#334155;">
                    ${p.files.map(f => `<li style="margin-bottom:4px;overflow-wrap:anywhere"><code>${H.esc(f)}</code></li>`).join('')}
                  </ul>
                </details>
              </div>
              <div class="actions" style="margin-top:12px;">
                <a class="btn primary" href="${p.zip}" download>⬇ Tải ZIP ${H.esc(p.num)}</a>
                <button type="button" class="btn" data-demo-prompt="${idx}">📋 Sao chép câu lệnh</button>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;

    root.querySelectorAll('[data-demo-prompt]').forEach(btn => {
      btn.onclick = () => {
        const pack = PACKS[Number(btn.dataset.demoPrompt)];
        H.copyText(pack.prompt, `Đã sao chép câu lệnh ${pack.num}. Đính kèm tài liệu đã giải nén rồi dán lệnh.`);
      };
    });
  };
})();
