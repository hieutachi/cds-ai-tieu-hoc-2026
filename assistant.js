/* Trợ lý quản trị số chuyên sâu dành cho Hiệu trưởng Tiểu học (7 ngăn tác nghiệp)
 * Tối ưu 100% từ kết quả 38 phiếu khảo sát CBQL Tiểu học (97,4% Hiệu trưởng, 100% bán trú, 92,1% >35 lớp).
 */
(() => {
  'use strict';
  const H = window.Hub;
  const STORE_KEY = 'hn2026.tieuhoc.assistant.v1';

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      calDone: [],
      docsDone: [],
      dispatches: [
        { id: 1, code: 'BC-KHẨN/PGD', title: 'Tổng hợp số liệu CSDL ngành & tiến độ Học bạ số 5 tổ khối', owner: 'Phó HT CM + 5 Tổ trưởng', due: '2026-12-20', done: false },
        { id: 2, code: 'ĐU-08/NQ', title: 'Chuẩn bị dự thảo Nghị quyết sinh hoạt Đảng bộ / Chi bộ tháng', owner: 'Bí thư Đảng bộ (HT) + Văn phòng', due: '2026-12-25', done: false },
        { id: 3, code: 'BT-12/TH', title: 'Công khai thực đơn bán trú & đối chiếu chứng từ thu chi tháng', owner: 'Phó HT CSVC–Bán trú + Kế toán', due: '2026-12-28', done: false },
        { id: 4, code: 'QC-91/TH', title: 'Ban hành Quy chế Bảo vệ dữ liệu cá nhân HS (Luật 91/2025) & 1 kênh Zalo', owner: 'Hiệu trưởng + Tổ CNTT', due: '2027-01-05', done: false }
      ],
      grades: [
        { name: 'Khối 1', classes: 8, avgSize: 37, boardingPct: 96 },
        { name: 'Khối 2', classes: 8, avgSize: 38, boardingPct: 95 },
        { name: 'Khối 3', classes: 8, avgSize: 37, boardingPct: 94 },
        { name: 'Khối 4', classes: 8, avgSize: 36, boardingPct: 92 },
        { name: 'Khối 5', classes: 8, avgSize: 37, boardingPct: 90 }
      ],
      mealPrice: 35000
    };
  }

  let local = loadLocal();
  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(local)); } catch {}
  }

  const SOPS = [
    {
      id: 'zalo-luat-91',
      tag: 'Nỗi đau #1 (57,9%) · An toàn dữ liệu',
      title: 'Quy hoạch 1 kênh Zalo phụ huynh an toàn & Ứng phó lừa đảo (Luật 91/2025/QH15)',
      summary: 'Chấm dứt tình trạng phát ngôn rời rạc trên 40 nhóm Zalo lớp, bảo vệ ảnh/thông tin HS Tiểu học và ngăn lừa đảo giả mạo.',
      steps: [
        'Thống nhất nguyên tắc "1 kênh chính thức (Cổng TTĐT / Zalo OA trường) – 1 đầu mối phát ngôn (Hiệu trưởng) – 1 khung giờ nhắn tin (tránh sau 21h)".',
        'Cài đặt nhóm Zalo lớp ở chế độ "Chỉ trưởng/phó nhóm gửi thông báo" trong khung giờ hành chính; cấm đăng danh sách có đủ Họ tên + SĐT + CCCD + Địa chỉ lên nhóm.',
        'Ban hành Quy chế Bảo vệ dữ liệu cá nhân HS theo Luật 91/2025/QH15 (thay NĐ 13/2023 từ 01/01/2026) và thu phiếu đồng thuận chụp/đăng ảnh hoạt động trẻ.',
        'Khi có tin giả mạo/lừa đảo: Thu hồi link lộ trong 15 phút, Hiệu trưởng phát 01 thông báo chuẩn duy nhất trong 2 giờ để GVCN chuyển tiếp nguyên văn.'
      ],
      docs: ['Quy chế Bảo vệ dữ liệu cá nhân HS Tiểu học (Luật 91/2025)', 'Nội quy sử dụng nhóm Zalo lớp cho GVCN & Phụ huynh', 'Mẫu thông báo cảnh báo lừa đảo 1 chạm'],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học công lập quy mô 40 lớp.\nBối cảnh: Hiện có nhiều nhóm Zalo lớp hoạt động tự phát, phụ huynh lo ngại lộ thông tin học sinh và lừa đảo giả mạo nhà trường.\nNhiệm vụ: Soạn Nội quy sử dụng nhóm Zalo lớp an toàn và Thông báo gửi phụ huynh tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15.\nHướng dẫn: Ngắn gọn, dễ đọc trên điện thoại, nhấn mạnh nguyên tắc KHÔNG bấm link lạ, KHÔNG chuyển tiền qua tài khoản cá nhân; không tự bịa số hiệu văn bản.\nĐịnh dạng: 2 phần rõ ràng (Phần 1: 5 quy tắc cho GVCN; Phần 2: Thông báo 1 trang gửi phụ huynh).'
    },
    {
      id: 'ban-tru-tai-chinh',
      tag: 'Nỗi đau #3 (52,6%) · 100% trường có bán trú',
      title: 'Quản lý Bán trú (>35 lớp) & Minh bạch Thu chi không tiền mặt',
      summary: 'Giảm sai sót chốt suất ăn buổi sáng, công khai thực đơn dinh dưỡng và đối chiếu chứng từ thu chi đúng quy định pháp luật.',
      steps: [
        'Chuẩn hóa chốt sĩ số ăn bán trú trước 08:15 hằng ngày qua 01 Form/App duy nhất (GVCN tích vắng → tự động tổng hợp cho Bếp ăn & Phó HT Bán trú).',
        'Công khai thực đơn tuần, định lượng khẩu phần và quy trình lưu mẫu thực phẩm 24 giờ trên kênh chính thức.',
        'Thu tiền ăn/bán trú 100% không tiền mặt (QR định danh học sinh), xuất biên lai điện tử tự động.',
        'Cuối tháng: Dùng danh mục kiểm tra (Checklist) đối chiếu chứng từ mua thực phẩm, hóa đơn điện tử và quy định thu chi hiện hành trước khi công khai.'
      ],
      docs: ['Form chốt suất ăn bán trú 08:15 hằng ngày', 'Bảng công khai thực đơn & định lượng dinh dưỡng tuần', 'Checklist đối chiếu chứng từ thu chi bán trú cuối tháng'],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học có 40 lớp tổ chức bán trú.\nBối cảnh: Cần chuẩn hóa quy trình chốt suất ăn hằng ngày và kiểm tra đối chiếu chứng từ thu chi bán trú cuối tháng đúng quy định.\nNhiệm vụ: Thiết kế Quy trình vận hành bán trú 4 bước (từ 07:30 đến cuối tháng) và Bảng checklist 8 điểm kiểm tra thu chi minh bạch.\nHướng dẫn: Thực tế, dễ giao việc cho Phó HT Bán trú, Kế toán, Y tế và Tổ bếp; KHÔNG dùng tên thật học sinh/nhà cung cấp.\nĐịnh dạng: Bảng Ma trận RACI (Bước việc | Người làm R | Người chịu trách nhiệm A | Thời hạn) + Checklist 8 mục.'
    },
    {
      id: 'bao-cao-khan-dang-bo',
      tag: 'Nỗi đau #4 (50%) + Ý kiến thực tế Hiệu trưởng',
      title: 'Tinh gọn Báo cáo 5 Tổ khối & Trợ lý Văn bản Hiệu trưởng / Đảng bộ–Chi bộ',
      summary: 'Giải quyết cảnh báo cáo khẩn dồn dập, văn phòng quá tải và hỗ trợ chuẩn hóa văn bản Đảng bộ/Chi bộ nhà trường.',
      steps: [
        'Tạo 01 Google Form báo cáo tuần chuẩn (chỉ 6 trường cốt lõi) cho 5 Tổ khối + Tổ chuyên biệt → đổ thẳng về 1 Google Sheet tổng hợp tự động.',
        'Tạo 01 Sổ tay NotebookLM riêng cho Hiệu trưởng: tải Điều lệ Đảng, Hướng dẫn sinh hoạt Chi bộ, Điều lệ trường Tiểu học (TT 28/2020) và các Thông tư cốt lõi để tra cứu & soạn thảo không sai thể thức.',
        'Áp dụng mẫu câu lệnh R-C-T-I-F cho các báo cáo khẩn: nhập số liệu gạch đầu dòng (đã ẩn danh) → AI dựng khung văn bản hành chính NĐ 30/2020 trong 2 phút.',
        'Hiệu trưởng kiểm chứng 100% số liệu, căn cứ pháp lý và ký số eOffice theo 2 khung giờ cố định.'
      ],
      docs: ['Form báo cáo tuần 5 tổ khối (6 trường chuẩn)', 'Kho NotebookLM văn bản Điều hành & Đảng bộ/Chi bộ', 'Bộ 3 mẫu Prompt báo cáo khẩn & Nghị quyết Chi bộ'],
      prompt: 'Vai trò: Bí thư Đảng bộ kiêm Hiệu trưởng trường Tiểu học công lập.\nBối cảnh: Cuối tháng cần chuẩn bị nhanh Dự thảo Báo cáo đánh giá công tác tháng và Nghị quyết lãnh đạo tháng tới của Đảng bộ/Chi bộ nhà trường.\nNhiệm vụ: Dựng khung Dự thảo báo cáo & Nghị quyết gồm: (1) Tư tưởng chính trị, (2) Lãnh đạo chuyên môn & bán trú, (3) Chuyển đổi số & an toàn trường học, (4) Nhiệm vụ trọng tâm tháng tới.\nHướng dẫn: Văn phong chuẩn mực văn bản Đảng, ngắn gọn, rõ chỉ tiêu; để ngoặc vuông [số liệu/ngày] ở chỗ cần điền thật, không tự bịa số liệu.\nĐịnh dạng: Văn bản cấu trúc 4 mục sẵn sàng rà soát.'
    },
    {
      id: 'gv-lon-tuoi-raci',
      tag: 'Nỗi đau #2 (57,9%) · 60,5% phân hóa đội ngũ',
      title: 'Bồi dưỡng đồng đẳng 15 phút/tuần & Đồng hành cùng GV lớn tuổi (TT 18/2026)',
      summary: 'Giữ nhiệt phong trào chuyển đổi số, không để GV lớn tuổi bị bỏ lại phía sau hay ngại thao tác công nghệ.',
      steps: [
        'Phân tầng đội ngũ thành 3 nhóm (Nòng cốt dẫn dắt – Cơ bản cần mẫu sẵn – Cần kèm cặp 1–1), tuyệt đối không xếp hạng phê bình.',
        'Mỗi Tổ khối chọn 01 GV trẻ làm "Bạn đồng hành số", dành đúng 15 phút trong buổi sinh hoạt chuyên môn tuần hướng dẫn 01 thao tác nhỏ (ví dụ: dùng 1 prompt nhận xét TT 27, ký số học bạ).',
        'Áp dụng nguyên tắc "Số hóa phải giảm việc thật": có văn bản bãi bỏ sổ giấy trùng lặp để GV lớn tuổi thấy rõ lợi ích.',
        'Ghi nhận và khen thưởng kịp thời các tổ khối có cách làm giảm tải hiệu quả.'
      ],
      docs: ['Kế hoạch bồi dưỡng đồng đẳng 15 phút/tuần theo TT 18/2026', 'Danh sách phân công cặp đôi "Bạn đồng hành số" tại 5 tổ khối'],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học có 65 giáo viên, trong đó 30% là giáo viên trên 48 tuổi còn ngại công nghệ.\nBối cảnh: Cần triển khai bồi dưỡng năng lực số theo Thông tư 18/2026/TT-BGDĐT mà không tạo áp lực hay hình thức.\nNhiệm vụ: Lập Kế hoạch "Bồi dưỡng đồng đẳng 15 phút/tuần" trong 4 tuần liên tiếp (mỗi tuần chỉ học đúng 1 kỹ năng thiết thực giúp giảm việc cho GV).\nHướng dẫn: Giọng điệu động viên, tôn trọng kinh nghiệm sư phạm của GV lớn tuổi.\nĐịnh dạng: Bảng 4 tuần (Tuần | 1 kỹ năng thực tế | Cách kèm cặp 1-1 | Sản phẩm giảm tải ngay).'
    },
    {
      id: 'hoc-ba-tt27',
      tag: 'Chuyên môn Tiểu học · TT 27/2020',
      title: 'Kiểm soát Học bạ số & Nhận xét HS theo TT 27/2020 không sao chép máy móc',
      summary: 'Hỗ trợ giáo viên viết nhận xét giữa kỳ/cuối kỳ chính xác, cá thể hóa từng học sinh mà vẫn bảo mật tuyệt đối dữ liệu cá nhân.',
      steps: [
        'Quy định nghiêm ngặt: Tuyệt đối KHÔNG nhập họ tên thật học sinh vào ChatGPT/Gemini; chỉ nhập mã HS (HS01, HS02...) kèm 3 gạch đầu dòng đặc điểm thực tế.',
        'Cung cấp bộ khung từ khóa nhận xét tích cực, khích lệ đúng tinh thần Thông tư 27/2020/TT-BGDĐT (nêu ưu điểm trước, gợi ý rèn luyện nhẹ nhàng sau).',
        'Tổ trưởng chuyên môn kiểm tra xác suất 10% lời nhận xét mỗi lớp để tránh tình trạng copy-paste giống hệt nhau giữa các em.',
        'Ký số Học bạ điện tử theo Ma trận RACI 5 bước, không giao USB Token/OTP cho người khác.'
      ],
      docs: ['Hướng dẫn ẩn danh khi dùng AI gợi ý nhận xét TT 27/2020', 'Ma trận RACI ký số Học bạ điện tử Tiểu học'],
      prompt: 'Vai trò: Giáo viên chủ nhiệm Tiểu học am hiểu Thông tư 27/2020/TT-BGDĐT.\nBối cảnh: Cần viết lời nhận xét cuối học kỳ cho 3 học sinh (đã ẩn danh bằng mã) sao cho chân thực, khích lệ, không trùng lặp câu chữ.\nDữ liệu ẩn danh:\n- HS01: Đọc to rõ, làm Toán nhanh, hay giúp bạn, đôi khi viết chữ còn vội.\n- HS02: Ngoan, lễ phép, tính toán cẩn thận, còn rụt rè khi phát biểu trước lớp.\n- HS03: Năng động, giỏi vẽ/thể thao, cần rèn thêm chính tả và tập trung trong giờ.\nNhiệm vụ: Viết 03 lời nhận xét khác nhau hoàn toàn về cấu trúc câu (mỗi lời 25–35 từ).\nĐịnh dạng: Bảng 2 cột (Mã HS | Lời nhận xét gợi ý theo TT 27/2020).'
    },
    {
      id: 'du-gio-ai-tt02',
      tag: 'Năng lực số HS · TT 02/2025 & Sư phạm',
      title: 'Dự giờ tiết dạy Tiểu học có AI & Định hướng HS dùng AI không lệ thuộc',
      summary: 'Đánh giá đúng thực chất sư phạm, bảo vệ thị giác trẻ Tiểu học và giữ vững tư duy độc lập của học sinh (TT 02/2025).',
      steps: [
        'Áp dụng quy tắc "30–70" ở bậc Tiểu học: Thời lượng chiếu màn hình/công cụ số không quá 30% tiết học; ưu tiên 70% tương tác trực tiếp, đọc – viết – thao tác thật.',
        'Đánh giá tiết dạy có AI theo 4 tiêu chí: Đúng mục tiêu bài học · Phù hợp tâm lý lứa tuổi Tiểu học · An toàn thông tin & thị giác · Không biến giờ học thành buổi "trình diễn công nghệ".',
        'Hướng dẫn HS Tiểu học & phụ huynh quy tắc "AI là bạn gợi ý, không làm bài hộ" (học sinh phải tự đọc, tự kể lại, tự giải thích bằng lời của mình).',
        'Góp ý dự giờ mang tính xây dựng, chọn nhân rộng các học liệu tương tác ngắn 3–5 phút hiệu quả thật.'
      ],
      docs: ['Phiếu dự giờ tiết dạy Tiểu học ứng dụng CNTT/AI', 'Cẩm nang 5 quy tắc cho phụ huynh đồng hành cùng con dùng AI an toàn'],
      prompt: 'Vai trò: Hiệu trưởng trường Tiểu học.\nBối cảnh: Một số phụ huynh và học sinh khối 4–5 bắt đầu dùng AI hỗ trợ học tập, nhà trường lo ngại các em lệ thuộc và giảm tư duy độc lập.\nNhiệm vụ: Soạn bản "5 Quy tắc Vàng cùng con làm quen AI an toàn ở bậc Tiểu học" (theo tinh thần Thông tư 02/2025/TT-BGDĐT).\nHướng dẫn: Ngôn ngữ ấm áp, dễ hiểu, có ví dụ cụ thể việc NÊN làm và KHÔNG NÊN làm để phụ huynh đọc trong 2 phút trên Zalo.\nĐịnh dạng: 5 gạch đầu dòng ngắn gọn + 1 bảng so sánh Nên / Không nên.'
    }
  ];

  const PROMPTS = [
    {
      cat: 'Văn bản & Đảng bộ',
      hot: true,
      title: '1. Soạn nhanh Báo cáo khẩn gửi Phòng/Sở trong 2 phút',
      desc: 'Giải quyết tình trạng báo cáo khẩn liên tục khi văn phòng quá tải.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học công lập ({school}, {classes} lớp).\nBối cảnh: Cần gửi gấp báo cáo nhanh về chủ đề: [nhập chủ đề báo cáo] trước [giờ/ngày].\nDữ liệu cốt lõi (đã ẩn danh):\n- [Gạch đầu dòng số liệu 1]\n- [Gạch đầu dòng số liệu 2]\n- [Khó khăn / Kiến nghị chính]\nNhiệm vụ: Soạn dự thảo Báo cáo chuẩn thể thức hành chính (NĐ 30/2020/NĐ-CP), ngắn gọn 1–1,5 trang A4.\nHướng dẫn: Không tự bịa số liệu hay số hiệu văn bản; chỗ nào thiếu ghi rõ [CẦN ĐIỀN].\nĐịnh dạng: Quốc hiệu, Tiêu ngữ, 3 mục chính (I. Kết quả, II. Tồn tại, III. Đề xuất).'
    },
    {
      cat: 'Văn bản & Đảng bộ',
      hot: true,
      title: '2. Trợ lý Công tác Đảng bộ / Chi bộ trường Tiểu học',
      desc: 'Dựng khung Báo cáo & Nghị quyết sinh hoạt Đảng bộ / Chi bộ hằng tháng chuẩn mực.',
      template: 'Vai trò: Bí thư Đảng bộ kiêm Hiệu trưởng trường Tiểu học ({school}).\nBối cảnh: Chuẩn bị kỳ sinh hoạt Đảng bộ / Chi bộ tháng [tháng/năm] với các chi bộ trực thuộc.\nNội dung trọng tâm tháng này: [ví dụ: sơ kết học kỳ, kiểm tra bán trú, chuyển đổi số, kết nạp Đảng viên mới].\nNhiệm vụ: Soạn dự thảo Báo cáo đánh giá tháng và Nghị quyết lãnh đạo tháng tới.\nHướng dẫn: Văn phong chuẩn mực, rõ vai trò lãnh đạo của cấp ủy, bám sát nhiệm vụ chính trị trường Tiểu học; để [số liệu] cho tôi tự điền.\nĐịnh dạng: 2 phần (Phần A: Đánh giá kết quả; Phần B: Nghị quyết & phân công chi bộ thực hiện).'
    },
    {
      cat: 'An toàn & Zalo',
      hot: true,
      title: '3. Dự thảo Quy chế Bảo vệ dữ liệu HS (Luật 91/2025/QH15)',
      desc: 'Dành cho 60,5% trường đang dự thảo hoặc chưa ban hành Quy chế chính thức.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}, {classes} lớp).\nBối cảnh: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 đã có hiệu lực từ 01/01/2026 (thay thế NĐ 13/2023/NĐ-CP).\nNhiệm vụ: Soạn dự thảo Quy chế nội bộ (ngắn gọn 2 trang) về Bảo vệ dữ liệu cá nhân học sinh và sử dụng AI an toàn trong nhà trường.\nHướng dẫn: Nêu rõ 5 điều cấm (không đưa họ tên/SĐT/ảnh cận mặt HS lên AI công khai, không chia sẻ link Drive mở, không dùng chung USB Token) và quy trình xử lý sự cố trong 24 giờ.\nĐịnh dạng: Quyết định + Quy chế gồm 4 Chương ngắn.'
    },
    {
      cat: 'An toàn & Zalo',
      hot: true,
      title: '4. Quy hoạch 1 kênh Zalo phụ huynh & Cảnh báo lừa đảo',
      desc: 'Giải quyết nỗi đau #1 (57,9% Hiệu trưởng chọn).',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}).\nBối cảnh: Cần chuẩn hóa các nhóm Zalo lớp để tránh rối thông tin và phòng chống lừa đảo giả mạo nhà trường gọi điện cho phụ huynh.\nNhiệm vụ: Soạn 01 Thông báo ngắn gửi toàn thể phụ huynh về "Kênh liên lạc chính thức duy nhất" và 4 dấu hiệu nhận biết cuộc gọi giả mạo.\nHướng dẫn: Ngắn gọn dưới 200 từ, trình bày rõ ràng để đọc ngay trên màn hình điện thoại.\nĐịnh dạng: Thông báo kèm 4 gạch đầu dòng cảnh giác.'
    },
    {
      cat: 'Bán trú & Tài chính',
      hot: true,
      title: '5. Checklist kiểm tra Thu chi Tài chính & Bán trú đúng luật',
      desc: 'Đáp ứng trực tiếp nhu cầu kiểm tra thu chi đối chiếu quy định pháp luật.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}, {classes} lớp, có tổ chức bán trú).\nBối cảnh: Cần rà soát định kỳ công tác thu chi bán trú, quỹ hoạt động và chứng từ mua thực phẩm để bảo đảm đúng quy định, công khai, minh bạch.\nNhiệm vụ: Lập Bảng Checklist kiểm tra nội bộ hàng tháng dành cho Hiệu trưởng khi đối chiếu với Kế toán và Phó HT Bán trú.\nHướng dẫn: Tập trung vào tính hợp pháp của khoản thu, thỏa thuận phụ huynh, hóa đơn chứng từ, thu không tiền mặt và công khai tài chính; không tự bịa số hiệu thông tư nếu không chắc.\nĐịnh dạng: Bảng 4 cột (Hạng mục kiểm tra | Hồ sơ đối chiếu | Rủi ro cần tránh | Người chịu trách nhiệm).'
    },
    {
      cat: 'Tổ khối & Tinh gọn',
      hot: false,
      title: '6. Thiết kế Form báo cáo tuần tự động cho 5 Tổ khối',
      desc: 'Thay thế việc ghép tay báo cáo Word từ 5 tổ khối và tổ chuyên biệt.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}, {classes} lớp).\nBối cảnh: Cuối tuần BGH mất nhiều giờ tổng hợp báo cáo rời rạc từ 5 Tổ khối và Tổ chuyên biệt.\nNhiệm vụ: Thiết kế cấu trúc 01 Google Form báo cáo tuần cực gọn (chỉ tối đa 7 câu hỏi) để Tổ trưởng điền trong 3 phút vào chiều thứ Sáu, tự động đổ vào Google Sheet.\nHướng dẫn: Chỉ giữ các trường thực sự cần để Hiệu trưởng ra quyết định (tiến độ chương trình, HS cần hỗ trợ, sự cố bán trú/CSVC, đề xuất cần BGH tháo gỡ ngay).\nĐịnh dạng: Danh sách 7 trường + loại câu hỏi (Trắc nghiệm / Số / Ngắn) + quy tắc khóa lỗi nhập liệu.'
    },
    {
      cat: 'Chuyên môn TT 27',
      hot: true,
      title: '7. Gợi ý Nhận xét HS theo TT 27/2020 không trùng lặp (Ẩn danh)',
      desc: 'Giải quyết nỗi ngại viết nhận xét chi tiết giữa kỳ/cuối kỳ cho từng học sinh.',
      template: 'Vai trò: Chuyên gia đánh giá học sinh Tiểu học theo Thông tư 27/2020/TT-BGDĐT.\nBối cảnh: Giáo viên cần viết lời nhận xét giữa kỳ/cuối kỳ sát từng học sinh, mang tính động viên, không bị lặp câu chữ máy móc.\nDữ liệu học sinh ĐÃ ẨN DANH:\n- HS01: [ghi 2 ưu điểm + 1 điểm cần rèn]\n- HS02: [ghi 2 ưu điểm + 1 điểm cần rèn]\n- HS03: [ghi 2 ưu điểm + 1 điểm cần rèn]\nNhiệm vụ: Viết lời nhận xét riêng biệt cho từng mã HS (25–35 từ/em), giọng ấm áp, cụ thể.\nĐịnh dạng: Bảng 2 cột (Mã HS | Lời nhận xét gợi ý).'
    },
    {
      cat: 'Đội ngũ & RACI',
      hot: false,
      title: '8. Kế hoạch Bồi dưỡng đồng đẳng 15 phút/tuần cho GV lớn tuổi',
      desc: 'Thu hẹp khoảng cách năng lực số giữa GV trẻ và GV lớn tuổi (TT 18/2026).',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}).\nBối cảnh: Đội ngũ giáo viên phân hóa rõ giữa GV trẻ nhanh công nghệ và GV lớn tuổi còn ngại thao tác.\nNhiệm vụ: Xây dựng kế hoạch "15 phút số hóa giảm việc" mỗi tuần trong 1 tháng theo mô hình GV trẻ kèm cặp 1–1 GV lớn tuổi ngay tại tổ khối.\nHướng dẫn: Mỗi tuần chỉ chọn 1 việc thiết thực nhất (lập lời nhận xét TT 27, tạo phiếu bài tập, ký số học bạ, dùng Form điểm danh).\nĐịnh dạng: Bảng 4 tuần + thông điệp động viên của Hiệu trưởng đầu cuộc họp.'
    },
    {
      cat: 'Đội ngũ & RACI',
      hot: false,
      title: '9. Lập Ma trận RACI giao việc rõ người chịu trách nhiệm',
      desc: 'Đảm bảo mỗi đầu việc đúng 1 chữ A (chịu trách nhiệm cuối cùng), không đẩy việc cho CNTT.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}, {classes} lớp).\nBối cảnh: Cần phân công rạch ròi nhiệm vụ triển khai [nhập nhiệm vụ: Học bạ số / Chấm điểm QĐ 4725 / Tổ chức bán trú].\nNhiệm vụ: Lập Ma trận RACI cho 6 đầu việc chính với 5 vai trò: Hiệu trưởng, Phó HT CM, Phó HT CSVC–Bán trú, 5 Tổ trưởng khối, Cán bộ CNTT.\nHướng dẫn: Mỗi hàng chỉ có ĐÚNG 1 chữ A (Accountable); nêu rõ không đẩy trách nhiệm chuyên môn sang cán bộ CNTT.\nĐịnh dạng: Bảng RACI + 3 lưu ý điều hành.'
    },
    {
      cat: 'Dự giờ & HS dùng AI',
      hot: false,
      title: '10. Bộ tiêu chí Dự giờ tiết dạy Tiểu học ứng dụng AI',
      desc: 'Phân biệt ứng dụng thực chất với hình thức, bảo vệ thị giác trẻ nhỏ.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}).\nBối cảnh: Giáo viên bắt đầu đưa hình ảnh/video/trò chơi tạo bằng AI vào tiết dạy Tiểu học.\nNhiệm vụ: Xây dựng Phiếu dự giờ gọn 1 trang (6 tiêu chí) đánh giá tiết dạy Tiểu học có ứng dụng CNTT/AI.\nHướng dẫn: Nhấn mạnh tỷ lệ dùng màn hình hợp lý (không lạm dụng), tính chính xác kiến thức, an toàn hình ảnh và mức độ học sinh được tự tư duy, tương tác trực tiếp.\nĐịnh dạng: Bảng 6 tiêu chí kèm mức đánh giá (Tốt / Đạt / Cần điều chỉnh).'
    },
    {
      cat: 'Dự giờ & HS dùng AI',
      hot: false,
      title: '11. Hướng dẫn HS Tiểu học & Phụ huynh dùng AI không lệ thuộc',
      desc: 'Đáp ứng trực tiếp câu hỏi của Hiệu trưởng về giữ gìn tư duy độc lập cho HS.',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học ({school}).\nBối cảnh: Cần định hướng học sinh Tiểu học tiếp cận năng lực số an toàn (theo TT 02/2025/TT-BGDĐT) mà không lạm dụng AI làm mất khả năng tự suy nghĩ.\nNhiệm vụ: Viết Thư ngỏ gửi phụ huynh kèm "5 nguyên tắc vàng khi trẻ Tiểu học tiếp xúc AI tại nhà".\nHướng dẫn: Gần gũi, tích cực, không cấm đoán cực đoan nhưng đặt ranh giới rõ (có người lớn đồng hành, không để AI làm hộ bài tập, bảo vệ mắt và thông tin cá nhân).\nĐịnh dạng: Thư ngỏ 1 trang A4.'
    },
    {
      cat: 'Đề án 2026–2030',
      hot: true,
      title: '12. Phác thảo Khung Đề án Trường Tiểu học Thông minh 2026–2030',
      desc: 'Nội dung ưu tiên học sâu #1 của lớp (4.26/5 — 86,8% Hiệu trưởng chọn).',
      template: 'Vai trò: Hiệu trưởng trường Tiểu học công lập ({school}, {classes} lớp, có bán trú, hiện đạt Mức độ 2 theo QĐ 4725/QĐ-BGDĐT).\nBối cảnh: Xây dựng Đề án Chuyển đổi số & Trường Tiểu học Thông minh giai đoạn 2026–2030 hướng tới Mức độ 3.\nNhiệm vụ: Phác thảo Đề cương Đề án 6 phần cân bằng 4 trụ cột (Hạ tầng & An toàn · Dữ liệu & Quản trị tinh gọn · Dạy học & Năng lực số GV/HS · Bán trú & Kết nối phụ huynh).\nHướng dẫn: Chia rõ lộ trình 3 giai đoạn (2026–2027 Củng cố & Chuẩn hóa; 2027–2028 Đạt Mức 3; 2029–2030 Trường Tiểu học Thông minh), kèm 5 chỉ số KPI đo được.\nĐịnh dạng: Đề cương 6 mục + Bảng lộ trình 3 giai đoạn.'
    }
  ];

  const CALENDAR = [
    { m: 'Tháng 8', t: 'Chuẩn hóa CSDL ngành (Đề án 06), tuyển sinh lớp 1, chốt danh sách bán trú & quy hoạch 1 kênh Zalo lớp.' },
    { m: 'Tháng 9', t: 'Khai giảng, ban hành Quy chế Bảo vệ dữ liệu (Luật 91/2025), ký cam kết phối hợp phụ huynh & Ma trận RACI năm học.' },
    { m: 'Tháng 10', t: 'Vận hành Form báo cáo tuần 5 tổ khối; khởi động "Bồi dưỡng đồng đẳng 15 phút/tuần" (TT 18/2026).' },
    { m: 'Tháng 11', t: 'Hội giảng 20/11 áp dụng Phiếu dự giờ tiết dạy Tiểu học có AI (không lạm dụng màn hình); kiểm tra giữa kỳ.' },
    { m: 'Tháng 12', t: 'Rà soát tiến độ Học bạ số, kiểm tra đối chiếu thu chi bán trú HK I & sinh hoạt Đảng bộ cuối năm.' },
    { m: 'Tháng 1', t: 'Sơ kết học kỳ I bằng Dashboard ẩn danh (nhận diện HS cần phụ đạo Toán–Tiếng Việt), ký số nhận xét TT 27/2020.' },
    { m: 'Tháng 2', t: 'Điều chỉnh kế hoạch hỗ trợ HS yếu sau sơ kết; rà soát chứng thư số toàn bộ GV chuẩn bị cho HK II.' },
    { m: 'Tháng 3', t: 'Chuyên đề "Năng lực số an toàn cho HS Tiểu học" (TT 02/2025); đánh giá giữa kỳ II.' },
    { m: 'Tháng 4', t: 'Tự đánh giá Mức độ CĐS theo QĐ 4725/QĐ-BGDĐT; đối soát 100% dữ liệu hoàn thành chương trình Tiểu học khối 5.' },
    { m: 'Tháng 5', t: 'Hoàn thiện nhận xét TT 27/2020, phát hành 100% Học bạ số cuối năm, tổng kết & công khai tài chính bán trú.' },
    { m: 'Tháng 6', t: 'Bàn giao dữ liệu Học bạ số khối 5 lên THCS; sao lưu dữ liệu năm học theo quy tắc 3-2-1.' },
    { m: 'Tháng 7', t: 'Cập nhật Đề án CĐS 2026–2030, chuẩn bị hạ tầng Wi-Fi/thiết bị và tập huấn AI cho đội ngũ trước năm học mới.' }
  ];

  const RECORDS = [
    { name: 'Học bạ học sinh Tiểu học (TT 27/2020)', status: 'Số hóa 100% (Học bạ số + Ký số)', note: 'Không in bản giấy song song khi đã ký số hợp lệ trên CSDL ngành.' },
    { name: 'Sổ đăng bộ & Sổ theo dõi phổ cập', status: 'Quản lý trên CSDL ngành', note: 'Đối soát định danh Đề án 06 theo chuẩn Đúng – Đủ – Sạch – Sống.' },
    { name: 'Kế hoạch bài dạy (Giáo án) của GV', status: 'Duyệt & lưu kho số theo 5 tổ khối', note: 'Phó HT / Tổ trưởng duyệt trực tuyến, bãi bỏ yêu cầu in giấy đóng quyển.' },
    { name: 'Báo cáo tuần / tháng của 5 Tổ khối', status: 'Thu qua 01 Google Form chuẩn', note: 'Bỏ cảnh ghép tay 5–6 tệp Word rời mỗi chiều thứ Sáu.' },
    { name: 'Hồ sơ Bán trú (Sĩ số ăn, Thực đơn, Lưu mẫu)', status: 'Số hóa chốt suất + Chứng từ chuẩn', note: 'Thu tiền không tiền mặt 100%, lưu chứng từ tài chính đúng quy định.' },
    { name: 'Sổ Nghị quyết Đảng bộ / Chi bộ & Hội đồng', status: 'Soạn thảo chuẩn hóa + Lưu trữ an toàn', note: 'Chỉ lưu dữ liệu công việc không mật trên công cụ AI; văn bản mật giữ ngoại tuyến.' }
  ];

  const LAWS = [
    { code: 'Luật 91/2025/QH15 & NĐ 356/2025', area: 'Bảo vệ dữ liệu cá nhân', summary: 'Hiệu lực từ 01/01/2026, thay thế Nghị định 13/2023/NĐ-CP. Bắt buộc bảo vệ dữ liệu trẻ em, ảnh/thông tin HS Tiểu học và có sự đồng ý của phụ huynh.' },
    { code: 'Thông tư 27/2020/TT-BGDĐT', area: 'Đánh giá học sinh Tiểu học', summary: 'Quy định đánh giá thường xuyên bằng nhận xét khích lệ và đánh giá định kỳ; làm chuẩn cho Học bạ số Tiểu học.' },
    { code: 'Thông tư 28/2020/TT-BGDĐT', area: 'Điều lệ Trường Tiểu học', summary: 'Quy định tổ chức 5 tổ khối, danh mục hồ sơ quản lý trường Tiểu học và thẩm quyền tinh giản sổ sách.' },
    { code: 'Quyết định 4725/QĐ-BGDĐT (2022)', area: 'Bộ chỉ số Mức độ CĐS', summary: 'Khung tự đánh giá CĐS Mức 1 – Mức 2 – Mức 3 áp dụng cho Tiểu học, THCS, THPT (2 nhóm tiêu chí: Dạy học & Quản trị).' },
    { code: 'Thông tư 18/2026/TT-BGDĐT', area: 'Khung năng lực số GV & CBQL', summary: 'Hiệu lực từ 12/05/2026, chuẩn hóa năng lực số cho giáo viên và cán bộ quản lý cơ sở giáo dục.' },
    { code: 'Thông tư 02/2025/TT-BGDĐT', area: 'Khung năng lực số cho người học', summary: 'Định hướng hình thành năng lực số cơ bản, an toàn, có đạo đức cho học sinh Tiểu học (không lạm dụng màn hình).' },
    { code: 'Nghị định 30/2020/NĐ-CP', area: 'Công tác văn thư & eOffice', summary: 'Quy định thể thức văn bản hành chính, ký số điện tử và giá trị pháp lý của văn bản điện tử.' },
    { code: 'Đề án 06/CP', area: 'Định danh & CSDL ngành', summary: 'Đồng bộ mã định danh cá nhân học sinh/giáo viên trên CSDL ngành theo nguyên tắc Đúng – Đủ – Sạch – Sống.' }
  ];

  function anonymizeText(raw) {
    let out = raw;
    let count = 0;
    const rep = (regex, token) => {
      out = out.replace(regex, () => { count++; return token; });
    };
    rep(/\b0\d{9,10}\b/g, '[SĐT_ẨN]');
    rep(/\b\d{12}\b/g, '[CCCD_ẨN]');
    rep(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[EMAIL_ẨN]');
    rep(/(Họ\s*(?:và\s*)?tên|Học sinh|HS|Em|Cháu|Phụ huynh|Ông|Bà)\s*[:\-]?\s*([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+){1,4})/g, (m, p1) => {
      count++;
      return `${p1}: [TÊN_ẨN_${count}]`;
    });
    return { out, count };
  }

  H.assistant = function (root, initialTab) {
    let activeTab = ['tools', 'sops', 'prompts', 'calendar', 'records', 'safety', 'laws'].includes(initialTab) ? initialTab : 'tools';
    let promptSchool = 'Trường TH ...';
    let promptClasses = '40';
    let promptCat = 'Tất cả';

    const tabs = [
      { id: 'tools', label: '🛠️ 3 Công cụ dùng ngay' },
      { id: 'prompts', label: '📋 12 Prompt Hiệu trưởng TH' },
      { id: 'sops', label: '📌 6 Quy trình Tiểu học' },
      { id: 'calendar', label: '📅 Lịch việc 12 tháng' },
      { id: 'records', label: '🗂️ Hồ sơ & Bỏ sổ giấy' },
      { id: 'safety', label: '🚦 Đèn An toàn AI' },
      { id: 'laws', label: '⚖️ Pháp lý Tiểu học 2026' }
    ];

    function render() {
      root.innerHTML = `
        <section class="stack">
          <div class="panel stack">
            <p class="eyebrow">Trợ lý tác nghiệp quanh năm · Dành riêng Hiệu trưởng Tiểu học</p>
            <h1>Trợ lý số Hiệu trưởng Tiểu học (7 ngăn)</h1>
            <p class="muted">Thiết kế trực tiếp từ 38 phiếu khảo sát: Ẩn danh dữ liệu HS, Sổ báo cáo khẩn &amp; Đảng bộ, Tính nhanh Bán trú &gt;35 lớp, 12 Prompt sao chép 1 chạm và 6 Quy trình chuẩn Tiểu học.</p>
            <div class="th-tabs" role="tablist">
              ${tabs.map(t => `<button type="button" class="th-tab${t.id === activeTab ? ' active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
            </div>
          </div>
          <div id="th-assist-body" class="stack"></div>
        </section>
      `;

      root.querySelectorAll('.th-tab').forEach(btn => {
        btn.onclick = () => {
          activeTab = btn.dataset.tab;
          render();
        };
      });

      const body = root.querySelector('#th-assist-body');
      if (activeTab === 'tools') renderTools(body);
      else if (activeTab === 'prompts') renderPrompts(body);
      else if (activeTab === 'sops') renderSops(body);
      else if (activeTab === 'calendar') renderCalendar(body);
      else if (activeTab === 'records') renderRecords(body);
      else if (activeTab === 'safety') renderSafety(body);
      else renderLaws(body);
    }

    function renderTools(el) {
      const totalClasses = local.grades.reduce((s, g) => s + Number(g.classes || 0), 0);
      const totalStudents = local.grades.reduce((s, g) => s + Math.round((g.classes || 0) * (g.avgSize || 0)), 0);
      const totalMeals = local.grades.reduce((s, g) => s + Math.round((g.classes || 0) * (g.avgSize || 0) * (g.boardingPct || 0) / 100), 0);
      const dailyBudget = totalMeals * (local.mealPrice || 35000);

      el.innerHTML = `
        <div class="panel stack">
          <span class="th-badge-safe">Công cụ 1 · Tuân thủ Luật 91/2025/QH15</span>
          <h2>Bộ lọc Ẩn danh nhanh trước khi dán vào ChatGPT / Gemini</h2>
          <p class="muted">Dán đoạn văn bản có tên học sinh, phụ huynh, SĐT hoặc CCCD vào đây. Công cụ tự che thông tin nhạy cảm ngay trên máy thầy/cô (không gửi lên mạng).</p>
          <textarea id="anon-in" rows="4" placeholder="Ví dụ: Học sinh: Nguyễn Minh Anh, lớp 4A1, Phụ huynh: Trần Văn Bình, SĐT 0912345678, CCCD 001205012345. Em học Toán nhanh nhưng cần rèn thêm chữ viết..."></textarea>
          <div class="actions">
            <button type="button" class="btn primary" id="anon-run">🔒 Ẩn danh ngay</button>
            <button type="button" class="btn" id="anon-copy">📋 Sao chép bản đã ẩn danh</button>
          </div>
          <div id="anon-out" class="th-prompt-box" style="display:none"></div>
        </div>

        <div class="panel stack">
          <span class="th-badge-hot">Công cụ 2 · Giải quyết Báo cáo khẩn &amp; Công tác Đảng bộ</span>
          <h2>Sổ theo dõi Báo cáo khẩn, eOffice &amp; Công tác Đảng bộ / Chi bộ</h2>
          <p class="muted">Lưu tự động trên trình duyệt của thầy/cô. Tích hoàn thành hoặc thêm nhanh đầu việc mới.</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:8px;">
            <input id="disp-code" type="text" placeholder="Mã (VD: BC-KHẨN)">
            <input id="disp-title" type="text" placeholder="Nội dung công việc / báo cáo">
            <input id="disp-owner" type="text" placeholder="Người phụ trách (R)">
            <input id="disp-due" type="date">
          </div>
          <div class="actions"><button type="button" class="btn primary" id="disp-add">+ Thêm đầu việc</button></div>
          <div class="stack" id="disp-list">
            ${local.dispatches.map(d => `
              <label class="card" style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 14px; cursor:pointer;">
                <span style="display:flex; align-items:flex-start; gap:10px;">
                  <input type="checkbox" data-disp-id="${d.id}" ${d.done ? 'checked' : ''} style="margin-top:4px; width:18px; height:18px;">
                  <span style="${d.done ? 'text-decoration:line-through; opacity:0.65;' : ''}">
                    <strong>[${H.esc(d.code)}]</strong> ${H.esc(d.title)}<br>
                    <small class="muted">Phụ trách: ${H.esc(d.owner)} · Hạn: ${H.esc(d.due || 'Chưa đặt')}</small>
                  </span>
                </span>
                <button type="button" class="btn ghost" data-disp-del="${d.id}" style="min-height:34px; padding:4px 10px;">✕</button>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="panel stack">
          <span class="th-badge-safe">Công cụ 3 · 100% trường có bán trú (92,1% &gt;35 lớp)</span>
          <h2>Bảng tính nhanh Quy mô 5 Tổ khối &amp; Suất ăn Bán trú</h2>
          <p class="muted">Điều chỉnh số lớp và tỷ lệ ăn bán trú để dự toán nhanh suất ăn hằng ngày và kiểm soát định mức.</p>
          <div style="overflow-x:auto">
            <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
              <thead>
                <tr style="border-bottom:2px solid #cbd5e1; text-align:left;">
                  <th style="padding:8px">Tổ khối</th>
                  <th style="padding:8px">Số lớp</th>
                  <th style="padding:8px">Sĩ số TB/lớp</th>
                  <th style="padding:8px">% Bán trú</th>
                  <th style="padding:8px">Dự kiến suất ăn</th>
                </tr>
              </thead>
              <tbody>
                ${local.grades.map((g, i) => `
                  <tr style="border-bottom:1px solid #e2e8f0;">
                    <td style="padding:8px"><strong>${H.esc(g.name)}</strong></td>
                    <td style="padding:8px"><input type="number" min="0" max="30" data-gi="${i}" data-gk="classes" value="${g.classes}" style="width:72px"></td>
                    <td style="padding:8px"><input type="number" min="10" max="60" data-gi="${i}" data-gk="avgSize" value="${g.avgSize}" style="width:72px"></td>
                    <td style="padding:8px"><input type="number" min="0" max="100" data-gi="${i}" data-gk="boardingPct" value="${g.boardingPct}" style="width:72px"> %</td>
                    <td style="padding:8px"><strong>${Math.round(g.classes * g.avgSize * g.boardingPct / 100)}</strong> suất</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="hero-kpis" style="margin-top:8px">
            <div class="hero-kpi"><small>Tổng quy mô</small><strong>${totalClasses} lớp · ${totalStudents.toLocaleString('vi-VN')} HS</strong></div>
            <div class="hero-kpi"><small>Tổng suất ăn/ngày</small><strong>${totalMeals.toLocaleString('vi-VN')} suất</strong></div>
            <div class="hero-kpi"><small>Ước tính tiền ăn/ngày (${(local.mealPrice || 35000).toLocaleString('vi-VN')}đ)</small><strong>${dailyBudget.toLocaleString('vi-VN')} đ</strong></div>
          </div>
        </div>
      `;

      const anonOut = el.querySelector('#anon-out');
      el.querySelector('#anon-run').onclick = () => {
        const raw = el.querySelector('#anon-in').value.trim();
        if (!raw) return H.toast('Hãy dán đoạn văn bản cần ẩn danh trước.');
        const res = anonymizeText(raw);
        anonOut.style.display = 'block';
        anonOut.textContent = res.out;
        H.toast(`Đã ẩn danh ${res.count} mục nhạy cảm!`);
      };
      el.querySelector('#anon-copy').onclick = () => {
        if (!anonOut.textContent) return H.toast('Hãy bấm "Ẩn danh ngay" trước khi sao chép.');
        H.copyText(anonOut.textContent, 'Đã sao chép văn bản đã ẩn danh an toàn!');
      };

      el.querySelector('#disp-add').onclick = () => {
        const title = el.querySelector('#disp-title').value.trim();
        if (!title) return H.toast('Nhập nội dung công việc trước khi thêm.');
        local.dispatches.unshift({
          id: Date.now(),
          code: el.querySelector('#disp-code').value.trim() || 'CV-MỚI',
          title,
          owner: el.querySelector('#disp-owner').value.trim() || 'BGH / Tổ trưởng',
          due: el.querySelector('#disp-due').value,
          done: false
        });
        saveLocal();
        renderTools(el);
      };

      el.querySelectorAll('[data-disp-id]').forEach(chk => {
        chk.onchange = () => {
          const item = local.dispatches.find(x => String(x.id) === chk.dataset.dispId);
          if (item) { item.done = chk.checked; saveLocal(); renderTools(el); }
        };
      });
      el.querySelectorAll('[data-disp-del]').forEach(btn => {
        btn.onclick = (e) => {
          e.preventDefault();
          local.dispatches = local.dispatches.filter(x => String(x.id) !== btn.dataset.dispDel);
          saveLocal();
          renderTools(el);
        };
      });
      el.querySelectorAll('[data-gi]').forEach(inp => {
        inp.onchange = () => {
          local.grades[Number(inp.dataset.gi)][inp.dataset.gk] = Number(inp.value) || 0;
          saveLocal();
          renderTools(el);
        };
      });
    }

    function renderPrompts(el) {
      const cats = ['Tất cả', ...new Set(PROMPTS.map(p => p.cat))];
      const list = promptCat === 'Tất cả' ? PROMPTS : PROMPTS.filter(p => p.cat === promptCat);
      el.innerHTML = `
        <div class="panel stack">
          <span class="th-badge-hot">Sản phẩm được 73,7% Hiệu trưởng chọn mang về trường ngay</span>
          <h2>Thư viện 12 Câu lệnh AI R-C-T-I-F dành riêng Hiệu trưởng Tiểu học</h2>
          <p class="muted">Điền nhanh tên trường &amp; số lớp một lần — toàn bộ 12 câu lệnh tự động lắp ghép sẵn để thầy/cô bấm <strong>Sao chép 1 chạm</strong> ngay trên điện thoại.</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:10px;">
            <label class="stack"><span>Tên trường của thầy/cô</span><input id="p-school" type="text" value="${H.esc(promptSchool)}"></label>
            <label class="stack"><span>Quy mô số lớp</span><input id="p-classes" type="text" value="${H.esc(promptClasses)}"></label>
          </div>
          <div class="th-tabs" style="margin:6px 0 0;">
            ${cats.map(c => `<button type="button" class="th-tab${c === promptCat ? ' active' : ''}" data-pcat="${H.esc(c)}">${H.esc(c)}</button>`).join('')}
          </div>
        </div>
        <div class="stack">
          ${list.map((p, idx) => {
            const filled = p.template.replaceAll('{school}', promptSchool || 'Trường TH ...').replaceAll('{classes}', promptClasses || '40');
            return `
              <article class="panel stack">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                  <span class="pill">${H.esc(p.cat)}</span>
                  ${p.hot ? '<span class="th-badge-hot">Ưu tiên cao từ khảo sát</span>' : ''}
                </div>
                <h3 style="margin:0">${H.esc(p.title)}</h3>
                <p class="muted" style="margin:0">${H.esc(p.desc)}</p>
                <div class="th-prompt-box">${H.esc(filled)}</div>
                <div class="actions">
                  <button type="button" class="btn primary" data-copy-idx="${idx}">📋 Sao chép câu lệnh (1 chạm)</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;

      el.querySelector('#p-school').oninput = (e) => { promptSchool = e.target.value; renderPrompts(el); };
      el.querySelector('#p-classes').oninput = (e) => { promptClasses = e.target.value; renderPrompts(el); };
      el.querySelectorAll('[data-pcat]').forEach(b => {
        b.onclick = () => { promptCat = b.dataset.pcat; renderPrompts(el); };
      });
      el.querySelectorAll('[data-copy-idx]').forEach(b => {
        b.onclick = () => {
          const item = list[Number(b.dataset.copyIdx)];
          const filled = item.template.replaceAll('{school}', promptSchool || 'Trường TH ...').replaceAll('{classes}', promptClasses || '40');
          H.copyText(filled);
        };
      });
    }

    function renderSops(el) {
      el.innerHTML = SOPS.map((s, idx) => `
        <article class="panel stack">
          <div><span class="th-badge-safe">${H.esc(s.tag)}</span></div>
          <h2 style="margin:0">${H.esc(s.title)}</h2>
          <p class="muted" style="margin:0">${H.esc(s.summary)}</p>
          <ol style="margin:0; padding-left:20px;">
            ${s.steps.map(st => `<li style="margin-bottom:6px">${H.esc(st)}</li>`).join('')}
          </ol>
          <div class="callout info"><strong>Hồ sơ đầu ra cần có:</strong> ${s.docs.map(d => H.esc(d)).join(' · ')}</div>
          <div class="th-prompt-box">${H.esc(s.prompt)}</div>
          <div class="actions">
            <button type="button" class="btn primary" data-sop-copy="${idx}">📋 Sao chép câu lệnh mẫu</button>
          </div>
        </article>
      `).join('');

      el.querySelectorAll('[data-sop-copy]').forEach(b => {
        b.onclick = () => H.copyText(SOPS[Number(b.dataset.sopCopy)].prompt);
      });
    }

    function renderCalendar(el) {
      el.innerHTML = `
        <div class="panel stack">
          <h2>Lịch việc Chuyển đổi số 12 tháng — Trường Tiểu học</h2>
          <p class="muted">Tích chọn các mốc đã hoàn thành (tự động lưu trên trình duyệt của thầy/cô).</p>
          <div class="stack">
            ${CALENDAR.map((c, i) => {
              const checked = local.calDone.includes(i);
              return `
                <label class="card" style="display:flex; gap:12px; align-items:flex-start; padding:12px 14px; cursor:pointer;">
                  <input type="checkbox" data-cal="${i}" ${checked ? 'checked' : ''} style="margin-top:4px; width:18px; height:18px;">
                  <span style="${checked ? 'text-decoration:line-through; opacity:0.65;' : ''}"><strong>${H.esc(c.m)}:</strong> ${H.esc(c.t)}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
      el.querySelectorAll('[data-cal]').forEach(chk => {
        chk.onchange = () => {
          const id = Number(chk.dataset.cal);
          if (chk.checked && !local.calDone.includes(id)) local.calDone.push(id);
          if (!chk.checked) local.calDone = local.calDone.filter(x => x !== id);
          saveLocal();
          renderCalendar(el);
        };
      });
    }

    function renderRecords(el) {
      el.innerHTML = `
        <div class="panel stack">
          <h2>Danh mục Hồ sơ quản lý Tiểu học &amp; Lộ trình bãi bỏ sổ giấy trùng lặp</h2>
          <p class="muted">Căn cứ Thông tư 28/2020/TT-BGDĐT &amp; Thông tư 27/2020/TT-BGDĐT — số hóa để giảm tải thật cho giáo viên.</p>
          <div class="stack">
            ${RECORDS.map((r, i) => {
              const done = local.docsDone.includes(i);
              return `
                <label class="card" style="display:flex; gap:12px; align-items:flex-start; padding:12px 14px; cursor:pointer;">
                  <input type="checkbox" data-rec="${i}" ${done ? 'checked' : ''} style="margin-top:4px; width:18px; height:18px;">
                  <span>
                    <strong>${H.esc(r.name)}</strong> · <span class="pill">${H.esc(r.status)}</span><br>
                    <small class="muted">${H.esc(r.note)}</small>
                  </span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
      el.querySelectorAll('[data-rec]').forEach(chk => {
        chk.onchange = () => {
          const id = Number(chk.dataset.rec);
          if (chk.checked && !local.docsDone.includes(id)) local.docsDone.push(id);
          if (!chk.checked) local.docsDone = local.docsDone.filter(x => x !== id);
          saveLocal();
          renderRecords(el);
        };
      });
    }

    function renderSafety(el) {
      el.innerHTML = `
        <div class="panel stack">
          <h2>Đèn giao thông An toàn AI cho Hiệu trưởng Tiểu học (Luật 91/2025/QH15)</h2>
          <div class="card" style="border-left:5px solid #0f766e;">
            <h3>🟢 ĐÈN XANH — Được dùng ngay với ChatGPT / Gemini / NotebookLM</h3>
            <ul>
              <li>Dựng khung kế hoạch năm học, thông báo phụ huynh, thư ngỏ, nghị quyết sinh hoạt chuyên môn/Chi bộ (không có nội dung mật).</li>
              <li>Gợi ý lời nhận xét TT 27/2020 với dữ liệu <strong>đã ẩn danh hoàn toàn</strong> (chỉ dùng mã HS01, HS02...).</li>
              <li>Tra cứu Thông tư, Điều lệ trường Tiểu học, QĐ 4725 bằng NotebookLM.</li>
            </ul>
          </div>
          <div class="card" style="border-left:5px solid #d97706;">
            <h3>🟡 ĐÈN VÀNG — Bắt buộc ẩn danh &amp; Hiệu trưởng kiểm chứng 100%</h3>
            <ul>
              <li>Phân tích bảng điểm / tỷ lệ hoàn thành Toán–Tiếng Việt 5 tổ khối (xóa cột Họ tên, ngày sinh, địa chỉ trước khi tải lên).</li>
              <li>Dự thảo báo cáo khẩn, đối chiếu quy định thu chi bán trú (kiểm tra lại từng con số và số hiệu văn bản pháp luật).</li>
              <li>Tạo hình ảnh/học liệu minh họa cho tiết dạy Tiểu học (kiểm tra kỹ tính sư phạm, văn hóa, không gây rối mắt trẻ).</li>
            </ul>
          </div>
          <div class="card" style="border-left:5px solid #b91c1c;">
            <h3>🔴 ĐÈN ĐỎ — TUYỆT ĐỐI CẤM đưa lên công cụ AI công cộng</h3>
            <ul>
              <li>Danh sách học sinh kèm Họ tên + Ngày sinh + Mã định danh/CCCD + SĐT phụ huynh + Địa chỉ nhà.</li>
              <li>Ảnh cận mặt trẻ Tiểu học, hồ sơ sức khỏe/bệnh lý, hoàn cảnh gia đình nhạy cảm của học sinh.</li>
              <li>Tài khoản CSDL ngành, mã OTP, USB Token chữ ký số, văn bản có độ mật.</li>
            </ul>
          </div>
        </div>
      `;
    }

    function renderLaws(el) {
      el.innerHTML = `
        <div class="panel stack">
          <h2>Tra cứu nhanh Văn bản pháp quy Tiểu học (Cập nhật 2026)</h2>
          <input id="law-q" type="search" placeholder="Gõ để tìm nhanh: 91/2025, TT 27, 4725, 18/2026, bán trú...">
          <div id="law-list" class="stack"></div>
        </div>
      `;
      const qEl = el.querySelector('#law-q');
      const listEl = el.querySelector('#law-list');
      function draw() {
        const q = qEl.value.trim().toLowerCase();
        const items = LAWS.filter(l => !q || (l.code + ' ' + l.area + ' ' + l.summary).toLowerCase().includes(q));
        listEl.innerHTML = items.map(l => `
          <div class="card">
            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <strong>${H.esc(l.code)}</strong>
              <span class="pill">${H.esc(l.area)}</span>
            </div>
            <p class="muted" style="margin:6px 0 0">${H.esc(l.summary)}</p>
          </div>
        `).join('') || '<p class="muted">Không tìm thấy văn bản phù hợp.</p>';
      }
      qEl.oninput = draw;
      draw();
    }

    render();
  };
})();
