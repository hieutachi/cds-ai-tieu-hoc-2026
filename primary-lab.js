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
      title: 'Phân công 5 tổ khối để cải thiện mức chuyển đổi số',
      why: '76,3% trường trong lớp đang ở Mức 2 QĐ 4725 và 63,2% Hiệu trưởng muốn mang bảng tự đánh giá + RACI về áp dụng ngay.',
      scenario: 'Trường TH Chu Văn An Xanh (40 lớp, 1.480 HS, 100% bán trú) hiện đạt Mức 2. Ba tiêu chí còn yếu: (1) Kho học liệu số dùng chung của 5 tổ khối còn rời rạc, (2) Chưa có bảng theo dõi tiến độ Học bạ số & HS cần phụ đạo, (3) GV lớn tuổi ngại ký số.',
      term: 'Theo Quyết định 4725, cần minh chứng để đánh giá. RACI là bảng ghi ai làm (R), ai chịu trách nhiệm cuối cùng (A), ai góp ý (C) và ai nhận thông tin (I).',
      task: 'Đọc từng dòng và khoanh đúng một người chịu trách nhiệm cuối cùng.',
      example: [
        'Tuần 2: năm tổ trưởng (R) gom học liệu. Phó hiệu trưởng chuyên môn (A) duyệt danh mục, cán bộ công nghệ thông tin (C) góp ý cách lưu, hiệu trưởng và phó hiệu trưởng bán trú (I) nhận báo cáo.',
        'Tuần 6: tổ trưởng cập nhật bảng tiến độ học bạ, phó hiệu trưởng chuyên môn duyệt. Cuối kỳ: cán bộ kỹ thuật hướng dẫn ký thử, hiệu trưởng kiểm tra số người làm được.'
      ],
      retry: 'Nếu một việc có hai người cùng duyệt, hãy giữ một A và chuyển người góp ý sang C. Không tự cho điểm khi thiếu minh chứng.',
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập quy mô 40 lớp, 100% bán trú, hiện đạt Mức độ 2 theo QĐ 4725/QĐ-BGDĐT.\nBối cảnh: Trường còn yếu 3 điểm để lên Mức độ 3: (1) Kho học liệu số 5 tổ khối rời rạc, (2) Chưa có bảng theo dõi tiến độ Học bạ số & HS cần hỗ trợ Toán–Tiếng Việt, (3) Một bộ phận GV lớn tuổi còn ngại thao tác số.\nNhiệm vụ: Đề xuất kế hoạch khắc phục 3 điểm yếu trong 1 học kỳ kèm Ma trận RACI rõ ràng cho 5 vai trò (Hiệu trưởng, Phó HT CM, Phó HT CSVC–Bán trú, 5 Tổ trưởng khối, Cán bộ CNTT).\nHướng dẫn: Mỗi dòng chỉ có đúng 1 chữ A; thực tế, không hình thức.\nĐịnh dạng: Bảng RACI + 3 mốc kiểm tra của Hiệu trưởng.',
      check: 'Đã kiểm tra: mỗi đầu việc chỉ có 1 chữ A, không đổ lỗi/đẩy việc chuyên môn cho CNTT.'
    },
    {
      id: 'bai-2',
      num: 'Bài 02',
      tag: 'Nỗi đau #1 (57,9%) · Luật 91/2025',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Cảnh báo cuộc gọi giả mạo và soạn quy tắc bảo vệ học sinh',
      why: '57,9% Hiệu trưởng chọn rủi ro Zalo/lộ dữ liệu là nỗi đau số 1; 60,5% trường chưa ban hành Quy chế chính thức theo Luật 91/2025/QH15.',
      scenario: 'Trường có 40 nhóm Zalo lớp hoạt động tự phát. Tuần trước một phụ huynh khối 3 nhận cuộc gọi lạ đọc đúng tên con và tên lớp, báo "lỗi học bạ số cần bấm link cập nhật". Hiệu trưởng cần ban hành ngay Quy chế bảo vệ dữ liệu và thông báo 1 kênh chính thức.',
      term: 'GVCN là giáo viên chủ nhiệm. Kênh chính thức là nơi trường đã công bố để phụ huynh kiểm tra thông báo.',
      task: 'Đọc thông báo như một phụ huynh: mình cần tránh việc gì và xác minh ở đâu?',
      example: [
        'Kính gửi quý phụ huynh, trường chỉ đăng thông báo tại [kênh chính thức]. Nếu có người gọi báo lỗi học bạ, xin không mở đường dẫn lạ, không đọc mã xác thực hoặc chuyển tiền. Vui lòng gọi số văn phòng đã công bố để kiểm tra.',
        'Năm quy tắc dự thảo: 1. Chỉ thu dữ liệu cần thiết. 2. Giới hạn người được xem. 3. Không đăng ảnh hoặc số điện thoại vào nhóm chung. 4. Không gửi hồ sơ thật cho AI. 5. Báo ngay sự cố cho người phụ trách.'
      ],
      retry: 'Bỏ mọi số điện thoại, đường dẫn và điều khoản chưa xác minh. Dùng [cần kiểm tra] thay thế, giữ thông báo dưới 150 từ.',
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập (40 lớp).\nBối cảnh: Có đối tượng giả mạo gọi điện cho phụ huynh đọc đúng tên con và lớp, báo lỗi học bạ số để lừa bấm link lạ. Trường cần chấn chỉnh ngay các nhóm Zalo lớp và ban hành Quy chế bảo vệ dữ liệu theo Luật 91/2025/QH15.\nNhiệm vụ: Soạn 2 sản phẩm:\n(1) Thông báo khẩn dưới 150 chữ gửi phụ huynh khẳng định 1 kênh phát ngôn chính thức duy nhất và cảnh báo không bấm link lạ/chuyển tiền.\n(2) Khung Quy chế nội bộ 5 điều cốt lõi cho GVCN về bảo vệ ảnh, SĐT, dữ liệu HS Tiểu học trên Zalo và AI.\nHướng dẫn: Ngắn gọn, dễ đọc trên điện thoại; ghi rõ hiệu lực Luật 91/2025/QH15 từ 01/01/2026.\nĐịnh dạng: Chia 2 phần tách biệt để copy gửi ngay.',
      check: 'Đã kiểm chứng đúng căn cứ Luật 91/2025/QH15 (không còn ghi nhầm NĐ 13/2023) và chốt 1 đầu mối phát ngôn.'
    },
    {
      id: 'bai-3',
      num: 'Bài 03',
      tag: 'Ý kiến trực tiếp Hiệu trưởng · Văn bản & Đảng bộ',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Tách báo cáo khẩn và dự thảo nghị quyết',
      why: 'Nhiều Hiệu trưởng chia sẻ báo cáo lúc nào cũng khẩn, văn phòng quá tải, cần trợ lý hỗ trợ điều hành và công tác Đảng bộ/Chi bộ nhà trường.',
      scenario: '10h sáng nhận công văn yêu cầu nộp báo cáo nhanh tình hình triển khai CĐS & bán trú trước 16h chiều; đồng thời cuối tuần họp Đảng bộ trường với các chi bộ trực thuộc.',
      term: 'CĐS là chuyển đổi số. [CẦN ĐIỀN] đánh dấu thông tin còn thiếu để người phụ trách kiểm tra trước khi ký.',
      task: 'Đọc riêng từng bản. Gạch dưới các số liệu rồi tìm nguồn cho từng số trong đề bài.',
      example: [
        'Báo cáo trước 16 giờ: Trường có 40 lớp. Số lớp đã hoàn tất học bạ số: [CẦN ĐIỀN]. Số suất ăn hôm nay: [CẦN ĐIỀN]. Đề nghị bộ phận chuyên môn và bán trú xác nhận trước 15 giờ.',
        'Dự thảo nghị quyết tháng [CẦN ĐIỀN]: Đề nghị đối chiếu thu chi bán trú hằng tháng, tổ chức hướng dẫn AI theo cặp và phổ biến cách xác minh cuộc gọi lạ tới phụ huynh.'
      ],
      retry: 'Tách thành hai dự thảo. Thay mọi số liệu không có trong đề bài bằng [CẦN ĐIỀN], ghi rõ đâu là thời hạn đề xuất.',
      prompt: 'Hãy đóng vai Trợ lý Hành chính & Công tác Đảng chuyên nghiệp cho Hiệu trưởng (kiêm Bí thư Đảng bộ) trường Tiểu học công lập 40 lớp.\nQuy tắc bắt buộc khi hỗ trợ tôi:\n1. Luôn tuân thủ thể thức văn bản hành chính (NĐ 30/2020) hoặc văn phong chuẩn mực văn bản Đảng.\n2. Tuyệt đối KHÔNG tự bịa số liệu, ngày tháng hoặc số hiệu văn bản; chỗ nào thiếu ghi rõ [CẦN ĐIỀN].\n3. Trình bày cô đọng trong 1–1,5 trang A4 để lãnh đạo duyệt nhanh.\n\nSoạn riêng báo cáo nhanh về học bạ số và bán trú cần nộp trước 16 giờ hôm nay.\nVăn bản thứ hai: Dựa trên 3 ý sau, hãy dựng dự thảo Nghị quyết sinh hoạt Đảng bộ tháng tới: (a) Nâng cao chất lượng bán trú và thu chi minh bạch, (b) Triển khai bồi dưỡng đồng đẳng AI cho GV lớn tuổi, (c) Bảo đảm an toàn thông tin & chống lừa đảo phụ huynh.',
      check: 'AI không bịa số liệu, để rõ chỗ [CẦN ĐIỀN], văn phong đúng chuẩn mực lãnh đạo.'
    },
    {
      id: 'bai-4',
      num: 'Bài 04',
      tag: 'Nỗi đau #3 & #4 · 5 Tổ khối & Bán trú',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Gộp báo cáo tuần và kiểm tra thu chi bán trú',
      why: '100% trường trong lớp có bán trú; 52,6% chọn nỗi đau bán trú và 50% chọn quá tải tổng hợp báo cáo từ 5 tổ khối.',
      scenario: 'Chiều thứ Sáu nào Hiệu trưởng và Phó HT cũng mất 2 tiếng ghép báo cáo Word từ 5 tổ khối; đầu tuần lại lo chốt suất ăn bán trú cho 1.480 HS và kiểm tra chứng từ thu chi cuối tháng.',
      term: 'Form là phiếu để điền. Checklist là danh sách việc cần kiểm tra và đánh dấu sau khi đối chiếu.',
      task: 'Điền thử một dòng cho khối 3 rồi đếm số ô. Kiểm tra riêng cách tính số suất ăn.',
      example: [
        'Phiếu sáu ô: Khối 3 | Tuần 4 | Đã xong: kiểm tra đọc | Vướng: thiếu sách | Cần hỗ trợ: 10 cuốn | Hạn: thứ Sáu.',
        'Sáu bước: chốt số đăng ký, trừ suất báo nghỉ, so phiếu giao, kiểm hóa đơn, ghi chênh lệch, công khai tổng thu chi đã duyệt.',
        'Ví dụ: 1.480 đăng ký − 12 báo nghỉ = 1.468 suất. Phiếu giao ghi 1.470 thì phải làm rõ 2 suất trước khi duyệt.'
      ],
      retry: 'Rút phiếu còn sáu ô. Tách riêng sáu bước kiểm tra, ghi rõ ai so phiếu giao với hóa đơn và xử lý chênh lệch.',
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập 40 lớp, 1.480 HS ăn bán trú.\nBối cảnh: Muốn giảm tải việc ghép báo cáo Word thủ công từ 5 tổ khối và chuẩn hóa việc kiểm tra thu chi tài chính bán trú cuối tháng đúng quy định.\nNhiệm vụ:\n(1) Thiết kế mẫu Form báo cáo tuần cho 5 Tổ trưởng khối chỉ gồm 6 câu hỏi ngắn (điền trong 3 phút chiều thứ Sáu).\n(2) Lập Bảng Checklist 6 bước để Hiệu trưởng kiểm tra chéo hồ sơ bán trú và chứng từ thu chi hàng tháng với Kế toán & Phó HT Bán trú.\nĐịnh dạng: 2 bảng rõ ràng, ngắn gọn, áp dụng được ngay.',
      check: 'Form báo cáo gọn dưới 7 trường; Checklist thu chi có đối chiếu chứng từ và công khai minh bạch.'
    },
    {
      id: 'bai-5',
      num: 'Bài 05',
      tag: 'TT 27/2020 & TT 02/2025 · Chuyên môn Tiểu học',
      duration: '15 phút · Làm được trên điện thoại',
      title: 'Viết nhận xét cho ba học sinh và lập phiếu dự giờ',
      why: 'Hiệu trưởng quan tâm sâu việc hướng dẫn GV nhận xét chính xác không trùng lặp và định hướng HS dùng AI không ảnh hưởng tư duy.',
      scenario: 'Giáo viên khối 3–5 phản ánh mất nhiều đêm viết nhận xét giữa kỳ cho 38–40 HS/lớp nên dễ bị lặp câu; đồng thời một số GV mới lạm dụng chiếu video AI quá nhiều trong tiết dạy.',
      term: 'Ẩn danh là bỏ thông tin có thể nhận ra học sinh. HS01–HS03 là ba trường hợp giả lập, không phải mã học sinh thật.',
      task: 'Đọc lần lượt từng nhận xét. Tìm một điểm mạnh và một việc em có thể tập ngay.',
      example: [
        'HS01: Em tính nhẩm nhanh và tích cực chia sẻ cách làm. Khi viết bài, em thử chậm lại một chút để từng con số rõ nét hơn nhé.',
        'HS02: Cô rất thích giọng đọc diễn cảm của em. Tuần này, em hãy thử giơ tay chia sẻ một câu văn mình yêu thích với cả lớp nhé.',
        'HS03: Em khéo tay và hòa đồng với các bạn. Khi nghe hướng dẫn, em thử nhắc lại việc đầu tiên cần làm trước khi bắt đầu nhé.',
        'Dự giờ: học liệu đúng mục tiêu, giáo viên kiểm tra nội dung, có lúc nghỉ mắt, học sinh tự làm trước và giải thích bằng lời của mình.'
      ],
      retry: 'Viết lại mỗi lời trong 25–35 từ, bám sát điểm mạnh riêng, không so sánh các em. Thêm một việc cụ thể để em luyện tập.',
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học am hiểu Thông tư 27/2020/TT-BGDĐT và Thông tư 02/2025/TT-BGDĐT.\nNhiệm vụ 1: Viết 3 lời nhận xét giữa kỳ khác nhau hoàn toàn về cách diễn đạt (mỗi lời 25–35 từ, mang tính khích lệ) cho 3 học sinh ĐÃ ẨN DANH:\n- HS01: Tính nhẩm nhanh, sôi nổi, chữ viết cần nắn nót hơn.\n- HS02: Chăm chỉ, đọc diễn cảm tốt, còn ngại giơ tay phát biểu.\n- HS03: Khéo tay, hòa đồng, cần rèn thêm tập trung khi nghe giảng.\nNhiệm vụ 2: Đề xuất 5 tiêu chí cốt lõi trong Phiếu dự giờ tiết dạy Tiểu học ứng dụng AI (đảm bảo không lạm dụng màn hình và giữ tư duy độc lập cho học sinh).\nĐịnh dạng: Bảng nhận xét + Bảng 5 tiêu chí dự giờ.',
      check: 'Không chứa tên thật học sinh; lời nhận xét mang tính khích lệ; tiêu chí dự giờ bảo vệ thị giác & tư duy trẻ.'
    },
    {
      id: 'bai-6',
      num: 'Bài 06',
      tag: 'Ưu tiên #1 (4.26/5 — 86,8%) · Sản phẩm thu hoạch',
      duration: '20 phút · Làm được trên điện thoại',
      title: 'Lập đề án trường học thông minh 2026–2030',
      why: 'Đây là nội dung có điểm ưu tiên học sâu CAO NHẤT toàn lớp (4.26/5) và 68,4% Hiệu trưởng muốn mang khung dự thảo về trường ngay.',
      scenario: 'Hiệu trưởng cần trình Hội đồng trường và Phòng/Sở GD&ĐT bản phác thảo Đề án CĐS & Trường Tiểu học Thông minh 2026–2030 (đi từ Mức 2 hiện tại lên Mức 3 bền vững, không chạy theo mua sắm thiết bị đắt tiền).',
      term: 'KPI là chỉ số đo kết quả. Ví dụ: số lớp hoàn thành học bạ đúng hạn chia cho tổng số lớp, tính theo phần trăm.',
      task: 'Chọn một mục tiêu, thử tính bằng số giả lập rồi ghi ai sẽ kiểm tra và khi nào.',
      example: [
        '1. Hiện trạng: 40 lớp, mức 2. 2. Mục tiêu: giảm nhập liệu lặp, hướng tới mức 3. 3. Bốn trụ cột: con người, học liệu, hạ tầng, quản trị dữ liệu.',
        '4. Đo tiến độ: tỷ lệ lớp hoàn tất học bạ đúng hạn, số tháng đối soát bán trú, tỷ lệ giáo viên đạt chuẩn số, số đợt kiểm tra dữ liệu và mức chuyển đổi số có minh chứng.',
        '5. Lộ trình: 2026–2027 thử ở một khối, 2027–2028 mở rộng cả trường, 2029–2030 đánh giá lại. 6. Nguồn lực: dùng thiết bị sẵn có và hướng dẫn theo cặp.',
        'Ví dụ cuối kỳ: phó hiệu trưởng đối chiếu sổ ký, 36/40 lớp đúng hạn = 90%. Muốn đạt 95% cần 38 lớp, tức thêm 2 lớp.'
      ],
      retry: 'Với từng chỉ số, thêm cách tính, nguồn kiểm chứng, người phụ trách và hạn kiểm tra. Tách mục tiêu dự kiến khỏi kết quả đã đo.',
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập quy mô 40 lớp, 100% bán trú, hiện đạt Mức độ 2 theo QĐ 4725/QĐ-BGDĐT.\nBối cảnh: Cần xây dựng Đề án Chuyển đổi số & Trường Tiểu học Thông minh giai đoạn 2026–2030 hướng tới Mức độ 3 bền vững, lấy con người và giảm tải giáo viên làm trung tâm.\nNhiệm vụ: Phác thảo Đề án 1–2 trang theo sáu phần: hiện trạng, mục tiêu, trụ cột, chỉ số, lộ trình, nguồn lực. Yêu cầu:\n1. Mục tiêu tổng quát & 5 chỉ số KPI đo được (Học bạ số, bán trú minh bạch, 100% GV đạt chuẩn năng lực số TT 18/2026, tuân thủ Luật 91/2025, đạt Mức 3 QĐ 4725).\n2. 4 Trụ cột triển khai cân bằng.\n3. Lộ trình 3 giai đoạn (2026–2027 · 2027–2028 · 2029–2030) và giải pháp nguồn lực tiết kiệm, khả thi.\nĐịnh dạng: Đề cương rõ ràng + Bảng lộ trình 3 giai đoạn.',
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
          <div class="actions"><a class="btn" href="#primary-lab">← Danh sách bài</a><a class="btn primary" href="#huong-dan">Thử ngay không cần đăng nhập →</a></div>
          <article class="panel stack">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <span class="th-badge-hot">${H.esc(active.num)} · ${H.esc(active.tag)}</span>
              <span class="pill">${H.esc(active.duration)}</span>
            </div>
            <h1>${H.esc(active.title)}</h1>
            <div>
              <h2>1. Đọc tình huống giả lập</h2>
              <p>${H.esc(active.scenario)}</p>
              <p><strong>Giải thích:</strong> ${H.esc(active.term)}</p>
            </div>
            <div class="stack">
              <h2>2. Gửi yêu cầu cho AI</h2>
              <p>Sao chép câu lệnh, rồi mở một công cụ bên dưới. Nhấn giữ ô trò chuyện → Dán (máy tính: Ctrl + V) → Gửi. Chỉ dùng dữ liệu mẫu, không gửi hồ sơ thật.</p>
              <div class="actions">
                <button type="button" class="btn primary" id="lab-copy">Sao chép câu lệnh</button>
                <a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Mở ChatGPT ↗</a>
                <a class="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Mở Gemini ↗</a>
              </div>
              <details><summary>Xem câu lệnh hoặc chọn chữ để sao chép thủ công</summary>
                <div class="th-prompt-box">${H.esc(active.prompt)}</div>
              </details>
            </div>
            <div>
              <h2>3. Đối chiếu với bài làm mẫu</h2>
              <p>${H.esc(active.task)}</p>
              <div class="callout info">${active.example.map(line => `<p>${H.esc(line)}</p>`).join('')}</div>
              <p><strong>Nếu kết quả chưa đúng, gửi tiếp:</strong> “${H.esc(active.retry)}”</p>
              <button type="button" class="btn" id="lab-retry">Sao chép yêu cầu sửa</button>
            </div>
            <div class="callout"><strong>4. Kiểm tra trước khi lưu bản nháp:</strong> ${H.esc(active.check)}</div>
            <div class="actions">
              <button type="button" class="btn primary" id="lab-toggle-done" aria-pressed="${isDone}">${isDone ? '✓ Đã hoàn thành · Bấm để bỏ đánh dấu' : 'Đánh dấu hoàn thành bài này'}</button>
            </div>
          </article>
        </section>
      `;

      root.querySelector('#lab-retry').onclick = () => H.copyText(active.retry);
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
          <p>Chọn một việc cần làm. Mỗi bài có câu lệnh và bài mẫu để tự đối chiếu, dùng dữ liệu giả lập của Trường Tiểu học Chu Văn An Xanh.</p>
          <div class="actions"><a class="btn primary" href="#huong-dan">Thử ngay không cần đăng nhập →</a></div>
          <div class="grid">
            <div class="callout info">Đã hoàn thành: <strong>${doneList.length} / ${LABS.length} bài</strong></div>
            <div class="callout info">Thời gian: <strong>15–20 phút/bài</strong></div>
            <div class="callout info">Thiết bị: <strong>Điện thoại hoặc máy tính</strong></div>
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
