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
      size: '~103 KB',
      why: 'Giải quyết cảnh báo cáo lúc nào cũng khẩn, văn phòng quá tải và hỗ trợ soạn dự thảo Báo cáo / Nghị quyết Đảng bộ – Chi bộ chuẩn mực.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_01.md (Kịch bản & 3 Prompt)',
        '01_Ho_So_Truong_TH_Chu_Van_An_Xanh_2025_2026.docx',
        '02_CV_KHAN_PGD_BaoCao_CDS_BanTru_HK1.docx',
        '03_So_Lieu_Tho_5_To_Khoi_Gui_Khan.csv',
        '04_Du_Thao_Bao_Cao_Dang_Bo_Thang_12_CO_LOI.docx (Cài 4 lỗi để AI soát)',
        '05_Can_Cu_Phap_Ly_Da_Xac_Minh_2026.md'
      ],
      prompt: 'Đóng vai Trợ lý Văn phòng cho Hiệu trưởng Trường Tiểu học Chu Văn An Xanh. Hãy đọc các tệp trong gói Khối 01: (1) Tổng hợp số liệu 5 tổ khối từ file CSV để viết dự thảo Báo cáo khẩn chuẩn thể thức NĐ 30/2020 trả lời Công văn 412 (tối đa 1,5 trang A4); (2) Rà soát 4 lỗi sai trong dự thảo Báo cáo Đảng bộ tháng 12 và viết lại Nghị quyết tháng tới phân công rõ 3 Chi bộ. Chỉ dùng căn cứ pháp lý trong tệp 05, chỗ thiếu ghi [CẦN ĐIỀN].'
    },
    {
      num: 'Khối 02',
      badge: '100% trường có bán trú · 92,1% >35 lớp',
      title: 'Quản lý Bán trú, Dinh dưỡng & Đối chiếu Thu chi Tài chính minh bạch',
      zip: './resources/demo-tro-ly-so/KHOI_02_BAN_TRU_DINH_DUONG_THU_CHI_MINH_BACH.zip',
      size: '~47 KB',
      why: 'Phát hiện nhanh ngày lệch suất ăn giữa GVCN và bếp nấu, rà soát điểm bất thường trong bảng kê thu chi bán trú và công khai thực đơn cho phụ huynh.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_02.md (Kịch bản & 3 Prompt)',
        '01_So_Chot_Suat_An_Ban_Tru_Thang_11_12.xlsx (Cài sẵn 3 ngày lệch suất)',
        '02_Bang_Ke_Thu_Chi_Ban_Tru_Thang_11_CO_DIEM_CAN_RA_SOAT.xlsx',
        '03_Thuc_Don_Tuan_Va_Dinh_Luong_Mau.docx',
        '04_Quy_Dinh_Thu_Chi_Khong_Tien_Mat_Va_Cong_Khai.md'
      ],
      prompt: 'Đóng vai Trợ lý Quản trị Bán trú & Tài chính cho Hiệu trưởng. Từ các tệp Khối 02: (1) Tìm tất cả các ngày lệch suất ăn trong file Excel và tính tổng số tiền chênh lệch (35.000đ/suất); (2) Chỉ ra 3 hạng mục thu chi bán trú tháng 11 thiếu chứng từ hoặc thiếu thỏa thuận cần Hiệu trưởng đối chiếu ngay với Kế toán; (3) Lập Checklist 8 điểm ký duyệt thu chi hàng tháng.'
    },
    {
      num: 'Khối 03',
      badge: 'Nỗi đau #1 (57,9%) · Luật 91/2025/QH15',
      title: 'An toàn dữ liệu HS (Luật 91/2025), 1 kênh Zalo & Ứng phó lừa đảo',
      zip: './resources/demo-tro-ly-so/KHOI_03_ZALO_PHU_HUYNH_AN_TOAN_DU_LIEU_LUAT_91.zip',
      size: '~70 KB',
      why: 'Nâng cấp Quy chế bảo mật cũ (còn ghi NĐ 13/2023) lên chuẩn Luật 91/2025/QH15, xử lý tình huống giả mạo gọi điện phụ huynh và rà soát phân quyền dữ liệu.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_03.md (Kịch bản & 3 Prompt)',
        '01_Tinh_Huong_Gia_Mao_Goi_Dien_Phu_Huynh_Khoi_3.docx',
        '02_Du_Thao_Quy_Che_Bao_Mat_CU_CON_GHI_ND13.docx (Bản cũ cần nâng cấp)',
        '03_Ma_Tran_Phan_Quyen_Du_Lieu_Truong_Tieu_Hoc.csv',
        '04_Mau_Danh_Sach_HS_CHUA_AN_DANH_GIA_LAP.csv (Mẫu minh họa Đèn Đỏ)'
      ],
      prompt: 'Đóng vai Chuyên gia An toàn thông tin & Pháp lý giáo dục. Đọc các tệp Khối 03 (KHÔNG đưa dữ liệu thật): (1) Chỉ ra các điểm lỗi thời trong Quy chế cũ và nâng cấp thành Quy chế Bảo vệ dữ liệu HS & An toàn AI gọn 2 trang chuẩn Luật 91/2025/QH15 (hiệu lực 01/01/2026); (2) Soạn thông báo khẩn dưới 150 chữ cho phụ huynh ứng phó cuộc gọi giả mạo và 5 quy tắc quản trị nhóm Zalo lớp.'
    },
    {
      num: 'Khối 04',
      badge: '5 Tổ khối · TT 27/2020 · Dự giờ AI (TT 02)',
      title: 'Giao ban 5 Tổ khối, Nhận xét TT 27/2020 không trùng lặp & Dự giờ AI',
      zip: './resources/demo-tro-ly-so/KHOI_04_CHUYEN_MON_5_TO_KHOI_HOC_BA_TT27.zip',
      size: '~42 KB',
      why: 'Tổng hợp báo cáo tuần 6 tổ thành Bản tin giao ban 1 trang, gợi ý 15 lời nhận xét TT 27/2020 cá thể hóa (ẩn danh) và góp ý dự giờ theo quy tắc 30–70.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_04.md (Kịch bản & 3 Prompt)',
        '01_Bao_Cao_Tuan_5_To_Khoi_Va_To_Chuyen_Biet.xlsx',
        '02_Du_Lieu_An_Danh_Nhan_Xet_TT27_Lop_4A1.csv (15 mã HS ẩn danh)',
        '03_Bien_Ban_Du_Gio_Tiet_Day_Co_AI_Khoi_4.docx (Màn hình 65% tiết)',
        '04_Khung_Dinh_Huong_HS_Dung_AI_An_Toan_TT02.md'
      ],
      prompt: 'Đóng vai Trợ lý Chuyên môn Tiểu học. Từ các tệp Khối 04: (1) Tổng hợp file báo cáo 6 tổ thành Bản tin Giao ban 1 trang cho BGH; (2) Dựa trên bảng ẩn danh 15 mã HS, viết 15 lời nhận xét TT 27/2020 khích lệ, mỗi lời 25–35 từ, KHÔNG lặp cấu trúc câu; (3) Đọc biên bản dự giờ khối 4 và viết kịch bản góp ý 3 phút điều chỉnh tỷ lệ màn hình 65% về đúng quy tắc 30–70.'
    },
    {
      num: 'Khối 05',
      badge: 'Nỗi đau #2 (57,9%) · GV lớn tuổi · TT 18/2026',
      title: 'Quản trị Thay đổi, Ma trận RACI & Bồi dưỡng GV lớn tuổi (TT 18/2026)',
      zip: './resources/demo-tro-ly-so/KHOI_05_DOI_NGU_GV_LON_TUOI_RACI_TT18.zip',
      size: '~42 KB',
      why: 'Phân tầng 72 CBGVNV thành 3 nhóm để ghép cặp "Bạn đồng hành số" 15 phút/tuần, chuẩn hóa Ma trận RACI 1 chữ A và kịch bản đối thoại đồng cảm với GV lớn tuổi.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_05.md (Kịch bản & 3 Prompt)',
        '01_Khao_Sat_Nang_Luc_So_72_CBGVNV_An_Danh.xlsx',
        '02_Tinh_Huong_GV_Lon_Tuoi_Ngai_Ky_Hoc_Ba_So.docx',
        '03_Bang_Phan_Cong_Hien_Tai_BI_CHONG_CHEO_RACI.csv (Cài sẵn 3 lỗi RACI)'
      ],
      prompt: 'Đóng vai Chuyên gia Quản trị Thay đổi giáo dục. Đọc các tệp Khối 05: (1) Thống kê tỷ lệ 3 nhóm năng lực số theo tổ khối từ 72 CBGVNV ẩn danh và lập kế hoạch "Bồi dưỡng đồng đẳng 15 phút/tuần" (4 tuần) theo TT 18/2026; (2) Sửa 3 lỗi chồng chéo trong bảng RACI cũ bảo đảm mỗi hàng đúng 1 chữ A; (3) Viết kịch bản đối thoại 3 phút của Hiệu trưởng với cô giáo 54 tuổi.'
    },
    {
      num: 'Khối 06',
      badge: 'Ưu tiên #1 (4.26/5 — 86,8%) · Mức 2 → Mức 3',
      title: 'Tự chấm QĐ 4725, Dashboard Hiệu trưởng & Đề án Tiểu học Thông minh 2026–2030',
      zip: './resources/demo-tro-ly-so/KHOI_06_DASHBOARD_QD4725_DE_AN_2026_2030.zip',
      size: '~45 KB',
      why: 'Xác định 3 nút thắt kéo trường ở Mức 2 QĐ 4725, mở ngay Dashboard điều hành chạy offline và hoàn thiện Dự thảo Đề án 2026–2030 mang về trường dùng ngay.',
      files: [
        '00_HUONG_DAN_DEMO_KHOI_06.md (Kịch bản & 3 Prompt)',
        '01_Bang_Tu_Cham_QD4725_TH_Chu_Van_An_Xanh.xlsx (78/100 điểm — Mức 2)',
        '02_Du_Lieu_Tong_Hop_Dashboard_Hieu_Truong.csv',
        '03_Dashboard_Hieu_Truong_TH_Chu_Van_An_Xanh.html (Mở chạy ngay)',
        '04_Mau_Khung_De_An_Truong_Tieu_Hoc_Thong_Minh_2026_2030.docx'
      ],
      prompt: 'Đóng vai Cố vấn Chiến lược CĐS Tiểu học. Đọc các tệp Khối 06: (1) Chỉ rõ 3 tiêu chí yếu nhất trong bảng chấm QĐ 4725 và lập lộ trình 90 ngày chi phí thấp để lên Mức 3; (2) Rút ra 3 quyết định điều hành sáng thứ Hai từ dữ liệu Dashboard 5 tổ khối; (3) Hoàn thiện Dự thảo Đề án Trường Tiểu học Thông minh 2026–2030 (6 phần + bảng lộ trình 3 giai đoạn).'
    }
  ];

  H.demoZip = function (root) {
    root.innerHTML = `
      <section class="stack">
        <div class="hero-panel stack">
          <p class="eyebrow">Folder DEMO Trợ lý số toàn năng · Chia theo 6 Khối nhiệm vụ lớn</p>
          <h1>Tải ZIP từng Khối nhiệm vụ để DEMO Trợ lý AI ngay</h1>
          <p class="muted">Trọn bộ hồ sơ giả lập thống nhất của <strong>Trường Tiểu học Chu Văn An Xanh</strong> (40 lớp · 1.480 HS · 72 CBGVNV · 100% bán trú · Mức 2 QĐ 4725 → Mức 3). Mỗi khối là <strong>1 tệp ZIP độc lập</strong> gồm đủ tệp <code>.docx</code>, <code>.xlsx</code>, <code>.csv</code>, <code>.md</code> và kịch bản câu lệnh để thầy/cô giải nén, tải thẳng lên ChatGPT / Gemini / NotebookLM và chạy DEMO trong 5 phút.</p>
          <div class="callout info">
            <strong>An toàn dữ liệu 100%:</strong> Mọi tên trường, tên người, số điện thoại và số liệu đều là dữ liệu giả lập phục vụ tập huấn — thầy/cô yên tâm thực hành trực tiếp trên lớp.
          </div>
          <div class="actions">
            <a class="btn primary" href="./resources/demo-tro-ly-so/DEMO_TRO_LY_SO_TIEU_HOC_FULL.zip" download>⬇ Tải TRỌN BỘ 6 Khối (FULL.zip · ~351 KB)</a>
            <a class="btn" href="./resources/demo-tro-ly-so/dashboard-th-chu-van-an-xanh.html" target="_blank" rel="noopener">📊 Mở xem trước Dashboard Hiệu trưởng (Live)</a>
          </div>
        </div>

        <div class="panel stack">
          <h2 style="margin:0">Hướng dẫn DEMO siêu nhanh (3 bước)</h2>
          <ol style="margin:0; padding-left:20px;">
            <li><strong>Bước 1 — Tải ZIP:</strong> Chọn 1 trong 6 Khối nhiệm vụ bên dưới (hoặc bấm tải trọn bộ FULL.zip ở trên) rồi giải nén.</li>
            <li><strong>Bước 2 — Đưa hồ sơ vào Trợ lý AI:</strong> Mở ChatGPT, Gemini, Claude hoặc NotebookLM → bấm dấu <code>+</code> tải các tệp <code>.docx / .xlsx / .csv / .md</code> trong thư mục khối vừa giải nén lên.</li>
            <li><strong>Bước 3 — Dán câu lệnh 1 chạm:</strong> Bấm nút <strong>📋 Copy Prompt DEMO</strong> trên thẻ tương ứng (hoặc mở tệp <code>00_HUONG_DAN_DEMO_KHOI_XX.md</code>) rồi dán vào AI để xem kết quả tức thì!</li>
          </ol>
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
                  <summary style="cursor:pointer; font-weight:600; font-size:0.9rem; color:#0f3d5e;">Xem ${p.files.length} tệp bên trong gói ZIP (${H.esc(p.size)})</summary>
                  <ul style="margin:8px 0 0; padding-left:18px; font-size:0.86rem; color:#334155;">
                    ${p.files.map(f => `<li style="margin-bottom:4px"><code>${H.esc(f)}</code></li>`).join('')}
                  </ul>
                </details>
              </div>
              <div class="actions" style="margin-top:12px;">
                <a class="btn primary" href="${p.zip}" download>⬇ Tải ZIP ${H.esc(p.num)} (${H.esc(p.size)})</a>
                <button type="button" class="btn" data-demo-prompt="${idx}">📋 Copy Prompt DEMO</button>
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;

    root.querySelectorAll('[data-demo-prompt]').forEach(btn => {
      btn.onclick = () => {
        const pack = PACKS[Number(btn.dataset.demoPrompt)];
        H.copyText(pack.prompt, `Đã sao chép Prompt DEMO ${pack.num}! Tải tệp ZIP lên AI rồi dán lệnh.`);
      };
    });
  };
})();
